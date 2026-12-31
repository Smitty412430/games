var cp=0,su=1,hp=2;var Ds=1,up=2,Dr=3,fi=0,nn=1,_e=2,Us=0,Ur=1,ru=2,au=3,ou=4,fp=5;var Fs=100,dp=101,pp=102,mp=103,gp=104,xp=200,_p=201,vp=202,yp=203,lu=204,cu=205,Mp=206,Sp=207,bp=208,wp=209,Tp=210,Ep=211,Ap=212,Rp=213,Cp=214,hl=0,ul=1,fl=2,pr=3,dl=4,pl=5,ml=6,gl=7,Nl=0,Ip=1,Pp=2,Zn=0,hu=1,uu=2,fu=3,du=4,pu=5,mu=6,gu=7,Vh="attached",Lp="detached",xu=300,Os=301,Fr=302,Or=303,Dl=304,Bn=1e3,qn=1001,mr=1002,Oe=1003,Ul=1004;var Bs=1005;var Me=1006,Br=1007;var In=1008;var Pn=1009,_u=1010,vu=1011,zr=1012,Fl=1013,Hn=1014,Gn=1015,Ye=1016,Ol=1017,Bl=1018,zs=1020,yu=35902,Mu=35899,Su=1021,bu=1022,Ln=1023,Ci=1026,Ui=1027,zl=1028,kl=1029,rs=1030,Hl=1031;var Gl=1033,qa=33776,Ya=33777,Ka=33778,Za=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Kl=37492,Zl=37496,Jl=37488,$l=37489,Ja=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,$a=36285,_c=36286;var Ts=2300,Es=2301,ll=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402,Np=2500;var wu=0,ja=1,kr=2,Dp=3200,Tu=3201;var Qa=0,Up=1,Fi="",ge="srgb",en="srgb-linear",ya="linear",ae="srgb";var cl=7680;var Fp=519,Op=512,Bp=513,zp=514,Eu=515,kp=516,Hp=517,Au=518,Ru=519,Cu=35044,to=35048;var Iu="300 es",Yn=2e3,gr=2001;function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=xr("canvas");return i.style.display="block",i}var yd={},_r=null;function Ma(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function Vp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){i=Vp(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Vp(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ws(...i){let t=i.join(" ");t in yd||(yd[t]=!0,Ct(...i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xp={[hl]:hl,[fl]:ml,[dl]:dl,[pr]:pl,[ul]:ul,[ml]:fl,[gl]:gl,[pl]:pr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,_a=Math.PI/180,As=180/Math.PI;function di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function h0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function u0(i,t,e){return i!==t?(e-i)/(t-i):0}function va(i,t,e){return(1-e)*i+e*t}function f0(i,t,e,n){return va(i,t,1-Math.exp(-e*n))}function d0(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function p0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function g0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function x0(i,t){return i+Math.random()*(t-i)}function _0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(Md=i);let t=Md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function y0(i){return i*_a}function M0(i){return i*As}function S0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(i,t){if(t.constructor===Float32Array)return i;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Du(i,t){if(t.constructor===Float32Array)return i;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yc={DEG2RAD:_a,RAD2DEG:As,generateUUID:di,clamp:Jt,euclideanModulo:Pu,mapLinear:h0,inverseLerp:u0,lerp:va,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:_0,seededRandom:v0,degToRad:y0,radToDeg:M0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:w0,normalize:Du,denormalize:Nu},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new W,Sd=new De,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],S=s[4],y=s[7],w=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+c*w,r[3]=a*g+o*S+c*M,r[6]=a*m+o*y+c*x,r[1]=l*_+h*v+u*w,r[4]=l*g+h*S+u*M,r[7]=l*m+h*y+u*x,r[2]=d*_+f*v+p*w,r[5]=d*g+f*S+p*M,r[8]=d*m+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yh=new kt,bd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),i}var Yt=T0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=xr("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mh(s[a].image)):r.push(Mh(s[a]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var A0=0,Sh=new W,qe=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Me,a=In,o=Ln,c=Pn,l=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=di(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case mr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case mr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=xu;qe.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(f+1)/2,w=(m+1)/2,M=(h+d)/4,x=(u+_)/4,b=(p+g)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,_,g)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(n,Fn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(n,Fn)),Yi.normalize(),Uo.crossVectors(Fn,Yi),s[0]=Yi.x,s[4]=Uo.x,s[8]=Fn.x,s[1]=Yi.y,s[5]=Uo.y,s[9]=Fn.y,s[2]=Yi.z,s[6]=Uo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],S=n[7],y=n[11],w=n[15],M=s[0],x=s[4],b=s[8],C=s[12],T=s[1],L=s[5],I=s[9],D=s[13],R=s[2],F=s[6],O=s[10],z=s[14],H=s[3],G=s[7],B=s[11],X=s[15];return r[0]=a*M+o*T+c*R+l*H,r[4]=a*x+o*L+c*F+l*G,r[8]=a*b+o*I+c*O+l*B,r[12]=a*C+o*D+c*z+l*X,r[1]=h*M+u*T+d*R+f*H,r[5]=h*x+u*L+d*F+f*G,r[9]=h*b+u*I+d*O+f*B,r[13]=h*C+u*D+d*z+f*X,r[2]=p*M+_*T+g*R+m*H,r[6]=p*x+_*L+g*F+m*G,r[10]=p*b+_*I+g*O+m*B,r[14]=p*C+_*D+g*z+m*X,r[3]=v*M+S*T+y*R+w*H,r[7]=v*x+S*L+y*F+w*G,r[11]=v*b+S*I+y*O+w*B,r[15]=v*C+S*D+y*z+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=c*f-l*d,S=o*f-l*u,y=o*d-c*u,w=a*f-l*h,M=a*d-c*h,x=a*u-o*h;return e*(_*v-g*S+m*y)-n*(p*v-g*w+m*M)+s*(p*S-_*w+m*x)-r*(p*y-_*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*a,S=e*c-s*a,y=e*l-r*a,w=n*c-s*o,M=n*l-r*o,x=s*l-r*c,b=h*_-u*p,C=h*g-d*p,T=h*m-f*p,L=u*g-d*_,I=u*m-f*_,D=d*m-f*g,R=v*D-S*I+y*L+w*T-M*C+x*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(o*D-c*I+l*L)*F,t[1]=(s*I-n*D-r*L)*F,t[2]=(_*x-g*M+m*w)*F,t[3]=(d*M-u*x-f*w)*F,t[4]=(c*T-a*D-l*C)*F,t[5]=(e*D-s*T+r*C)*F,t[6]=(g*y-p*x-m*S)*F,t[7]=(h*x-d*y+f*S)*F,t[8]=(a*I-o*T+l*b)*F,t[9]=(n*T-e*I-r*b)*F,t[10]=(p*M-_*y+m*v)*F,t[11]=(u*y-h*M-f*v)*F,t[12]=(o*C-a*L-c*b)*F,t[13]=(e*L-n*C+s*b)*F,t[14]=(_*S-p*w-g*v)*F,t[15]=(h*w-u*S+d*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=c*l,S=c*h,y=c*u,w=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+y)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+S)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),c=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let l=1/a,h=1/o,u=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Yn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===gr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Yn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===gr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new W,Qn=new It,R0=new W(0,0,0),C0=new W(1,1,1),Yi=new W,Uo=new W,Fn=new W,Td=new It,Ed=new De,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Ad=new W,er=new De,Si=new It,Fo=new W,la=new W,P0=new W,L0=new De,Rd=new W(1,0,0),Cd=new W(0,1,0),Id=new W(0,0,1),Pd={type:"added"},N0={type:"removed"},nr={type:"childadded",child:null},bh={type:"childremoved",child:null},we=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new un,n=new De,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new kt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(la,Fo,this.up):Si.lookAt(Fo,la,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Si),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),nr.child=t,this.dispatchEvent(nr),nr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,P0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new W(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Pu(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return Yt.workingToColorSpace(hn.copy(this),t),Math.round(Jt(hn.r*255,0,255))*65536+Math.round(Jt(hn.g*255,0,255))*256+Math.round(Jt(hn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=ge){Yt.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Oo);let n=va(Ki.h,Oo.h,e),s=va(Ki.s,Oo.s,e),r=va(Ki.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new vt;vt.NAMES=qp;var wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ts=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new W,bi=new W,Th=new W,wi=new W,ir=new W,sr=new W,Ld=new W,Eh=new W,Ah=new W,Rh=new W,Ch=new ce,Ih=new ce,Ph=new ce,Qi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),bi.subVectors(n,e),Th.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(bi),c=ti.dot(Th),l=bi.dot(bi),h=bi.dot(Th),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ih,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),bi.subVectors(t,e),ti.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ti.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),Eh.subVectors(t,n);let c=ir.dot(Eh),l=sr.dot(Eh);if(c<=0&&l<=0)return e.copy(n);Ah.subVectors(t,s);let h=ir.dot(Ah),u=sr.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ir,a);Rh.subVectors(t,r);let f=ir.dot(Rh),p=sr.dot(Rh);if(p>=0&&f<=p)return e.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(sr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ld.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Ld,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),zo.subVectors(this.max,ca),rr.subVectors(t.a,ca),ar.subVectors(t.b,ca),or.subVectors(t.c,ca),Zi.subVectors(ar,rr),Ji.subVectors(or,ar),ys.subVectors(rr,or);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ys.z,ys.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ys.z,0,-ys.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ys.y,ys.x,0];return!Lh(e,rr,ar,or,zo)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,rr,ar,or,zo))?!1:(ko.crossVectors(Zi,Ji),e=[ko.x,ko.y,ko.z],Lh(e,rr,ar,or,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new W,new W,new W,new W,new W,new W,new W,new W],ei=new W,Bo=new zn,rr=new W,ar=new W,or=new W,Zi=new W,Ji=new W,ys=new W,ca=new W,zo=new W,ko=new W,Ms=new W;function Lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ve=new W,Ho=new Ut,U0=0,de=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.array)}};var Ta=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ea=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},F0=new zn,ha=new W,Nh=new W,fn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);let e=ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(Nh)),this.expandByPoint(ha.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},O0=0,Xn=new It,Dh=new we,lr=new W,On=new zn,ua=new zn,je=new W,Se=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?Ea:Ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(On.min,ua.min),On.expandByPoint(je),je.addVectors(On.max,ua.max),On.expandByPoint(je)):(On.expandByPoint(ua.min),On.expandByPoint(ua.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)je.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(t,l),je.add(lr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new W,c[C]=new W;let h=new W,u=new W,d=new W,f=new Ut,p=new Ut,_=new Ut,g=new W,m=new W;function v(C,T,L){l[C]=l[T]=l[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[C].add(g),o[T].add(g),o[L].add(g),c[C].add(m),c[T].add(m),c[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,T=S.length;C<T;++C){let L=S[C],I=L.start,D=L.count;for(let R=I,F=I+D;R<F;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new W,w=new W,M=new W,x=new W;function b(C){M.fromBufferAttribute(s,C),x.copy(M);let T=o[C];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),w.crossVectors(x,T);let I=w.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,T=n.count;C<T;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new de(d,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new W,Sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.data.array)}},Uh=new W,B0=new W,z0=new kt,ni=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||z0.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},k0=0,vn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Ur,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new W,Fh=new W,Go=new W,Vo=new W,Rs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Vo.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Go),o=Vo.dot(this.direction),c=-Vo.dot(Go),l=Vo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(Go,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(c),w=Math.abs(l),M=Math.abs(h),x,b,C,T,L,I,D,R,F,O,z,H;if(y>=w&&y>=M?(C=c,I=u,F=p,H=m,c>=0?(x=l,b=h,T=d,L=f,D=_,R=g,O=v,z=S):(x=h,b=l,T=f,L=d,D=g,R=_,O=S,z=v)):w>=M?(C=l,I=d,F=_,H=v,l>=0?(x=h,b=c,T=f,L=u,D=g,R=p,O=S,z=m):(x=c,b=h,T=u,L=f,D=p,R=g,O=m,z=S)):(C=h,I=f,F=g,H=S,h>=0?(x=c,b=l,T=u,L=d,D=p,R=_,O=m,z=v):(x=l,b=c,T=d,L=u,D=_,R=p,O=v,z=m)),C===0)return null;let G=x/C,B=b/C,X=1/C,tt=T-G*I,ot=L-B*I,q=D-G*F,it=R-B*F,ct=O-G*H,St=z-B*H,lt=ct*it-St*q,Lt=tt*St-ot*ct,Ee=q*ot-it*tt;if(s){if(lt<0||Lt<0||Ee<0)return null}else if((lt<0||Lt<0||Ee<0)&&(lt>0||Lt>0||Ee>0))return null;let Ft=lt+Lt+Ee;if(Ft===0)return null;let se=X*(lt*I+Lt*F+Ee*H);return(Ft>0?se<0:se>0)?null:this.at(se/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new It,Ss=new Rs,Wo=new fn,Ud=new W,Xo=new W,qo=new W,Yo=new W,Oh=new W,Ko=new W,Fd=new W,Zo=new W,Vt=class extends we{constructor(t=new Se,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Oh.fromBufferAttribute(u,t),a?Ko.addScaledVector(Oh,h):Ko.addScaledVector(Oh.sub(e),h))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Wo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Wo,Ud)===null||Ss.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=S;y<w;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Jo(this,m,t,n,l,h,u,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=Jo(this,a,t,n,l,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=S;y<w;y+=3){let M=y,x=y+1,b=y+2;s=Jo(this,m,t,n,l,h,u,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,S=g+1,y=g+2;s=Jo(this,a,t,n,l,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function H0(i,t,e,n,s,r,a,o){let c;if(t.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===fi,o),c===null)return null;Zo.copy(o),Zo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:i}}function Jo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Xo),i.getVertexPosition(c,qo),i.getVertexPosition(l,Yo);let h=H0(i,t,e,n,Xo,qo,Yo,Fd);if(h){let u=new W;Qi.getBarycoord(Fd,Xo,qo,Yo,u),s&&(h.uv=Qi.getInterpolatedAttribute(s,o,c,l,u,new Ut)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,o,c,l,u,new Ut)),a&&(h.normal=Qi.getInterpolatedAttribute(a,o,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new W,materialIndex:0};Qi.getNormal(Xo,qo,Yo,d.normal),h.face=d,h.barycoord=u}return h}var fa=new ce,Od=new ce,Bd=new ce,G0=new ce,zd=new It,$o=new W,Bh=new fn,kd=new It,zh=new Rs,Aa=class extends Vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&(kd.copy(s).invert(),zh.copy(t.ray).applyMatrix4(kd),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Od.fromBufferAttribute(s.attributes.skinIndex,t),Bd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fa.copy(e),e.set(0,0,0,0)):(fa.set(e.x,e.y,e.z,1),e.set(0,0,0)),fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bd.getComponent(r);if(a!==0){let o=Od.getComponent(r);zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(G0.copy(fa).applyMatrix4(zd),a)}}return e.isVector4&&(e.w=fa.w),e.applyMatrix4(this.bindMatrixInverse)}},br=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Oe,h=Oe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new It,V0=new It,Ra=class i{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:V0;Hd.multiplyMatrices(o,e[r]),Hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new es(e,t,t,Ln,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ct("Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},We=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new It,Gd=new It,jo=[],Vd=new zn,W0=new It,da=new Vt,pa=new fn,yn=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new We(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Vd.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),pa.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Gd.multiplyMatrices(n,cr),da.matrixWorld=Gd,da.raycast(t,jo);for(let a=0,o=jo.length;a<o;a++){let c=jo[a];c.instanceId=r,c.object=this,e.push(c)}jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new We(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,zl,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new fn,X0=new Ut(.5,.5),Qo=new W,ns=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,m-p,w-v).normalize(),s[1].setComponents(l+a,f+h,m+p,w+v).normalize(),s[2].setComponents(l+o,f+u,m+_,w+S).normalize(),s[3].setComponents(l-o,f-u,m-_,w-S).normalize(),n)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,m-g,w-y).normalize();else if(s[4].setComponents(l-c,f-d,m-g,w-y).normalize(),e===Yn)s[5].setComponents(l+c,f+d,m+g,w+y).normalize();else if(e===gr)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=X0.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new It,yl=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wr=class extends vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ml=new W,Sl=new W,Xd=new It,ma=new Rs,tl=new fn,kh=new W,qd=new W,Cs=class extends we{constructor(t=new Se,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ml.fromBufferAttribute(e,s-1),Sl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(Sl);t.setAttribute("lineDistance",new ne(n,1))}else Ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,t.ray.intersectsSphere(tl)===!1)return;Xd.copy(s).invert(),ma.copy(t.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=l){let m=h.getX(_),v=h.getX(_+1),S=el(this,t,ma,c,m,v,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=el(this,t,ma,c,_,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=l){let m=el(this,t,ma,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=el(this,t,ma,c,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function el(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ml.fromBufferAttribute(o,s),Sl.fromBufferAttribute(o,r),e.distanceSqToSegment(Ml,Sl,kh,qd)>n)return;kh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:qd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yd=new W,Kd=new W,Ca=class extends Cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo(Kd);t.setAttribute("lineDistance",new ne(n,1))}else Ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends Cs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Tr=class extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zd=new It,Kh=new Rs,nl=new fn,il=new W,Pa=class extends we{constructor(t=new Se,e=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Zd.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=l.getX(p);il.fromBufferAttribute(u,g),Jd(il,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)il.fromBufferAttribute(u,p),Jd(il,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jd(i,t,e,n,s,r,a){let o=Kh.distanceSqToPoint(i);if(o<e){let c=new W;Kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends qe{constructor(t=[],e=Os,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends qe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends qe{constructor(t,e,n=Hn,s,r,a,o=Oe,c=Oe,l,h=Ci,u=1){if(h!==Ci&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends ii{constructor(t,e=Hn,n=Os,s,r,a=Oe,o=Oe,c,l=Ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Da=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Er=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function p(_,g,m,v,S,y,w,M,x,b,C){let T=y/x,L=w/b,I=y/2,D=w/2,R=M/2,F=x+1,O=b+1,z=0,H=0,G=new W;for(let B=0;B<O;B++){let X=B*L-D;for(let tt=0;tt<F;tt++){let ot=tt*T-I;G[_]=ot*v,G[g]=X*S,G[m]=R,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(tt/x),u.push(1-B/b),z+=1}}for(let B=0;B<b;B++)for(let X=0;X<x;X++){let tt=d+X+F*B,ot=d+X+F*(B+1),q=d+(X+1)+F*(B+1),it=d+(X+1)+F*B;c.push(tt,ot,it),c.push(ot,q,it),H+=6}o.addGroup(f,H,C),f+=H,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ua=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new W,h=new Ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fa=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function v(){let y=new W,w=new W,M=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],T=b/r,L=T*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,R=D*c+o,F=Math.sin(R),O=Math.cos(R);w.x=L*F,w.y=-T*n+g,w.z=L*O,u.push(w.x,w.y,w.z),y.set(F,x,O).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-T),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let T=_[C][b],L=_[C+1][b],I=_[C+1][b+1],D=_[C][b+1];(t>0||C!==0)&&(h.push(T,L,D),M+=3),(e>0||C!==r-1)&&(h.push(L,I,D),M+=3)}l.addGroup(m,M,0),m+=M}function S(y){let w=p,M=new Ut,x=new W,b=0,C=y===!0?t:e,T=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let L=p;for(let I=0;I<=s;I++){let R=I/s*c+o,F=Math.cos(R),O=Math.sin(R);x.x=C*O,x.y=g*T,x.z=C*F,u.push(x.x,x.y,x.z),d.push(0,T,0),M.x=F*.5+.5,M.y=O*.5*T+.5,f.push(M.x,M.y),p++}for(let I=0;I<s;I++){let D=w+I,R=L+I;y===!0?h.push(R,R+1,D):h.push(R+1,R,D),b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=$0(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,u=c;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Oa(r,a,e,o,c,l,0),a}function Yp(i,t,e,n,s){let r;if(s===lx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$d(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$d(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(za(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||Ie(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&nx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?K0(i,n,s,r):Y0(i)){t.push(c.i,i.i,l.i),za(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Z0(Is(i),t),Oa(i,t,e,n,s,r,2)):a===2&&J0(i,t,e,n,s,r):Oa(Is(i),t,e,n,s,r,1);break}}}function Y0(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ga(s,o,r,c,a,l,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function K0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),_=Math.max(o,c,l),g=Math.max(h,u,d),m=Zh(f,p,t,e,n),v=Zh(_,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&ga(o,h,c,u,l,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ga(o,h,c,u,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&ga(o,h,c,u,l,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&ga(o,h,c,u,l,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ar(n,s)&&Zp(n,e,e.next,s)&&Ba(n,s)&&Ba(s,n)&&(t.push(n.i,e.i,s.i),za(e),za(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function J0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let c=Jp(a,o);a=Is(a,a.next),c=Is(c,c.next),Oa(a,t,e,n,s,r,0),Oa(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Yp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sx(l))}s.sort(j0);for(let r=0;r<s.length;r++)e=Q0(s[r],e);return e}function j0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Q0(i,t){let e=tx(i,t);if(!e)return t;let n=Jp(e,i);return Is(n,n.next),Is(e,e.next)}function tx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,e))return e;do{if(Ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ba(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ex(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ex(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function nx(i,t,e,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ga(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Kp(i,t,e,n,s,r,a,o)}function rx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ax(i,t)&&(Ba(i,t)&&Ba(t,i)&&ox(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Ar(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function Zp(i,t,e,n){let s=rl(Ie(i,t,e)),r=rl(Ie(i,t,n)),a=rl(Ie(e,n,i)),o=rl(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&sl(i,e,t)||r===0&&sl(i,n,t)||a===0&&sl(e,i,n)||o===0&&sl(e,t,n))}function sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rl(i){return i>0?1:i<0?-1:0}function ax(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ba(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jp(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $d(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $h=class{static triangulate(t,e,n=2){return q0(t,e,n)}},ka=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jd(t),Qd(n,t);let a=t.length;e.forEach(jd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Qd(n,e[c]);let o=$h.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mn=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let S=0;S<l;S++){let y=S*u-r;p.push(y,-v,0),_.push(0,0,1),g.push(S/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let S=v+l*m,y=v+l*(m+1),w=v+1+l*(m+1),M=v+1+l*m;f.push(S,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new W,d=new W,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,T=s+C*r;u.x=-M*Math.cos(T),u.y=w,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(C+x,1-S),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let S=h[m][v+1],y=h[m][v],w=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&f.push(S,y,M),(m!==n-1||c<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Mc={clone:ks,merge:dn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ke=class extends kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var he=class extends vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rr=class extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function ep(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function dx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-n;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,c=2*n-e;break;case Yh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[l+w]+S*a[c+w]+y*a[u+w];return r}},El=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Al=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[l+p],g=a[c+p],m=f*d+p*2,v=u[m],S=u[m+1],y=t*d+p*2,w=h[y],M=h[y+1],x=mx(n,e,v,w,s);r[p]=$p(x,_,S,M,g)}return r}};function $p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function px(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$p(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=px(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ji(e,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ji(t.times,Array),values:ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xa(t.settings)&&(n.settings={inTangents:ji(t.settings.inTangents,Array),outTangents:ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Es:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xa(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xa(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&c0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ip(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Es;var Ii=class extends Cn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ts;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Pi=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Pi.prototype.ValueTypeName="number";var Cl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)De.slerpFlat(r,0,a,l-o,a,l,c);return r}},hi=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Cn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ts;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ni.prototype.ValueTypeName="vector";var Cr=class{constructor(t="",e=-1,n=[],s=Np){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(xx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=fx(c);c=ep(c,1,h),l=ep(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Pi(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function gx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return Ha;case"quaternion":return hi;case"bool":case"boolean":return Ii;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=gx(i.type);if(i.times===void 0){let n=[],s=[];dx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),xa(i.settings)&&(e.settings={inTangents:ji(i.settings.inTangents,Float32Array),outTangents:ji(i.settings.outTangents,Float32Array)}),e}var oi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(sp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!sp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sc=new Il,ui=class{constructor(t){this.manager=t!==void 0?t:Sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},jh=class extends Error{constructor(t,e){super(t),this.response=e}},Ir=class extends ui{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=oi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ai[t]!==void 0){Ai[t].push({onLoad:e,onProgress:n,onError:s});return}Ai[t]=[],Ai[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ai[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:S,value:y})=>{if(S)m.close();else{_+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let M=0,x=h.length;M<x;M++){let b=h[M];b.onProgress&&b.onProgress(w)}m.enqueue(y),v()}},S=>{m.error(S)})}}});return new Response(g)}else throw new jh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{oi.add(`file:${t}`,l);let h=Ai[t];delete Ai[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ai[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ai[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Pl=class extends ui{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=hr.get(a);u===void 0&&(u=[],hr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=xr("img");function c(){h(),e&&e(this);let u=hr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),oi.remove(`image:${t}`);let d=hr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ps=class extends ui{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new Pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ls=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pr=class extends Ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hh=new It,rp=new W,ap=new W,Lr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new W,ol=new De,ai=new W,Ga=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ol,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(al,ol,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new W,op=new Ut,lp=new Ut,Fe=class extends Ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,op,lp),e.subVectors(lp,op)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Lr{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=As*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Va=class extends Ls{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},tu=class extends Lr{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0}},Wa=class extends Ls{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},si=class extends Ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Lr{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Di=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ss=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gh=new WeakMap,Xa=class extends ui{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=oi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{Gh.has(a)===!0?(s&&s(Gh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Gh.set(c,l),oi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});oi.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=-90,fr=1,Nr=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new Fe(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new Fe(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new Fe(ur,fr,t,e);o.layers=this.layers,this.add(o);let c=new Fe(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new Fe(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ll=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fu="\\[\\]\\.:\\/",_x=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",vx="[^"+Fu.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",Ou),Mx=/(WCOD+)?/.source.replace("WCOD",vx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),wx=new RegExp("^"+yx+Mx+Sx+bx+"$"),Tx=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=nu;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nb=new Float32Array(1);var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Bu(i,t,e,n){let s=Ex(n);switch(e){case Su:return i*t;case zl:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Kl:case Jl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Ja:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $a:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(i){switch(i){case Pn:case _u:return{byteLength:1,components:1};case zr:case vu:case Ye:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Hn:case Fl:case Gn:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ix(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Xx=`#ifdef USE_BUMPMAP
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t_=`#define PI 3.141592653589793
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
} // validated`,e_=`vec3 transformedNormal = objectNormal;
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
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a_="gl_FragColor = linearToOutputTexel( gl_FragColor );",o_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,__=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A_=`PhysicalMaterial material;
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
#endif`,R_=`uniform sampler2D dfgLUT;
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
}`,C_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k_=`#if defined( USE_POINTS_UV )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W_=`#if defined( USE_MORPHCOLORS )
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
#endif`,X_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`#ifdef USE_MORPHTARGETS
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
#endif`,Y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q_=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform float backgroundBlurriness;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Ov=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ny=`#define TOON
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
}`,iy=`#define TOON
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
}`,sy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Px,alphahash_pars_fragment:Lx,alphamap_fragment:Nx,alphamap_pars_fragment:Dx,alphatest_fragment:Ux,alphatest_pars_fragment:Fx,aomap_fragment:Ox,aomap_pars_fragment:Bx,batching_pars_vertex:zx,batching_vertex:kx,begin_vertex:Hx,beginnormal_vertex:Gx,bsdfs:Vx,iridescence_fragment:Wx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:qx,clipping_planes_pars_fragment:Yx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:Zx,color_fragment:Jx,color_pars_fragment:$x,color_pars_vertex:jx,color_vertex:Qx,common:t_,defaultnormal_vertex:e_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:a_,colorspace_pars_fragment:o_,envmap_fragment:l_,envmap_common_pars_fragment:c_,envmap_pars_fragment:h_,envmap_pars_vertex:u_,envmap_physical_pars_fragment:S_,envmap_vertex:f_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:__,lights_lambert_fragment:v_,lights_lambert_pars_fragment:y_,lights_pars_begin:M_,lights_toon_fragment:b_,lights_toon_pars_fragment:w_,lights_phong_fragment:T_,lights_phong_pars_fragment:E_,lights_physical_fragment:A_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:I_,lights_fragment_end:P_,lightprobes_pars_fragment:L_,logdepthbuf_fragment:N_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:F_,map_fragment:O_,map_pars_fragment:B_,map_particle_fragment:z_,map_particle_pars_fragment:k_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:G_,morphinstance_vertex:V_,morphcolor_vertex:W_,morphnormal_vertex:X_,morphtarget_pars_vertex:q_,morphtarget_vertex:Y_,normal_fragment_begin:K_,normal_fragment_maps:Z_,normal_pars_fragment:J_,normal_pars_vertex:$_,normal_vertex:j_,normalmap_pars_fragment:Q_,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:vv,specularmap_fragment:yv,specularmap_pars_fragment:Mv,tonemapping_fragment:Sv,tonemapping_pars_fragment:bv,transmission_fragment:wv,transmission_pars_fragment:Tv,uv_pars_fragment:Ev,uv_pars_vertex:Av,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Iv,background_frag:Pv,backgroundCube_vert:Lv,backgroundCube_frag:Nv,cube_vert:Dv,cube_frag:Uv,depth_vert:Fv,depth_frag:Ov,distance_vert:Bv,distance_frag:zv,equirect_vert:kv,equirect_frag:Hv,linedashed_vert:Gv,linedashed_frag:Vv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:qv,meshlambert_frag:Yv,meshmatcap_vert:Kv,meshmatcap_frag:Zv,meshnormal_vert:Jv,meshnormal_frag:$v,meshphong_vert:jv,meshphong_frag:Qv,meshphysical_vert:ty,meshphysical_frag:ey,meshtoon_vert:ny,meshtoon_frag:iy,points_vert:sy,points_frag:ry,shadow_vert:ay,shadow_frag:oy,sprite_vert:ly,sprite_frag:cy},yt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},mi={basic:{uniforms:dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:dn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:dn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new vt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:dn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:dn([yt.points,yt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:dn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:dn([yt.common,yt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:dn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:dn([yt.sprite,yt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:dn([yt.common,yt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:dn([yt.lights,yt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};mi.physical={uniforms:dn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var bc={r:0,b:0,g:0},hy=new It,ym=new kt;ym.set(-1,0,0,0,1,0,0,0,1);function uy(i,t,e,n,s,r){let a=new vt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=t.get(S,y)}return S}function p(v){let S=!1,y=f(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let y=f(S);y&&y.isCubeTexture?(l===void 0&&(l=new Vt(new Er(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ks(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ym),l.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ae,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Vt(new Mn(2,2),new Qe({name:"BackgroundMaterial",uniforms:ks(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,S){v.getRGB(bc,Uu(i)),e.buffers.color.setClear(bc.r,bc.g,bc.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:_,dispose:m}}function fy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,I,D,R,F){let O=!1,z=u(L,R,D,I);r!==z&&(r=z,l(r.object)),O=f(L,R,D,F),O&&p(L,R,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(L,I,D,R),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,I,D,R){let F=R.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let z=L.isInstancedMesh===!0?L.id:0,H=O[z];H===void 0&&(H={},O[z]=H);let G=H[D.id];G===void 0&&(G={},H[D.id]=G);let B=G[F];return B===void 0&&(B=d(c()),G[F]=B),B}function d(L){let I=[],D=[],R=[];for(let F=0;F<e;F++)I[F]=0,D[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,I,D,R){let F=r.attributes,O=I.attributes,z=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let X=F[G],tt=O[G];if(tt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),X===void 0||X.attribute!==tt||tt&&X.data!==tt.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function p(L,I,D,R){let F={},O=I.attributes,z=0,H=D.getAttributes();for(let G in H)if(H[G].location>=0){let X=O[G];X===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let tt={};tt.attribute=X,X&&X.data&&(tt.data=X.data),F[G]=tt,z++}r.attributes=F,r.attributesNum=z,r.index=R}function _(){let L=r.newAttributes;for(let I=0,D=L.length;I<D;I++)L[I]=0}function g(L){m(L,0)}function m(L,I){let D=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;D[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),F[L]!==I&&(i.vertexAttribDivisor(L,I),F[L]=I)}function v(){let L=r.newAttributes,I=r.enabledAttributes;for(let D=0,R=I.length;D<R;D++)I[D]!==L[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function S(L,I,D,R,F,O,z){z===!0?i.vertexAttribIPointer(L,I,D,F,O):i.vertexAttribPointer(L,I,D,R,F,O)}function y(L,I,D,R){_();let F=R.attributes,O=D.getAttributes(),z=I.defaultAttributeValues;for(let H in O){let G=O[H];if(G.location>=0){let B=F[H];if(B===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let X=B.normalized,tt=B.itemSize,ot=t.get(B);if(ot===void 0)continue;let q=ot.buffer,it=ot.type,ct=ot.bytesPerElement,St=it===i.INT||it===i.UNSIGNED_INT||B.gpuType===Fl;if(B.isInterleavedBufferAttribute){let lt=B.data,Lt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Ee=B.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft,lt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ft=0;Ft<G.locationSize;Ft++)S(G.location+Ft,tt/G.locationSize,it,X,Lt*ct,(Ee+tt/G.locationSize*Ft)*ct,St)}else{if(B.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt,B.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let lt=0;lt<G.locationSize;lt++)S(G.location+lt,tt/G.locationSize,it,X,tt*ct,tt/G.locationSize*lt*ct,St)}}else if(z!==void 0){let X=z[H];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(G.location,X);break;case 3:i.vertexAttrib3fv(G.location,X);break;case 4:i.vertexAttrib4fv(G.location,X);break;default:i.vertexAttrib1fv(G.location,X)}}}}v()}function w(){C();for(let L in n){let I=n[L];for(let D in I){let R=I[D];for(let F in R){let O=R[F];for(let z in O)h(O[z].object),delete O[z];delete R[F]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let I=n[L.id];for(let D in I){let R=I[D];for(let F in R){let O=R[F];for(let z in O)h(O[z].object),delete O[z];delete R[F]}}delete n[L.id]}function x(L){for(let I in n){let D=n[I];for(let R in D){let F=D[R];if(F[L.id]===void 0)continue;let O=F[L.id];for(let z in O)h(O[z].object),delete O[z];delete F[L.id]}}}function b(L){for(let I in n){let D=n[I],R=L.isInstancedMesh===!0?L.id:0,F=D[R];if(F!==void 0){for(let O in F){let z=F[O];for(let H in z)h(z[H].object),delete z[H];delete F[O]}delete D[R],Object.keys(D).length===0&&delete n[I]}}}function C(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function dy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function py(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Gn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ct("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function my(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ni,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,S=v*4,y=m.clippingState||null;c.value=y,y=h(p,d,S,f);for(let w=0;w!==S;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=f;S!==_;++S,y+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var io=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Us});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=Me),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jp=256,gy=3,xy=20,Mm=256,Sm=16,_y=3,vy=new W,yy=new vt,Gr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Vt(new Er(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(yy));let g=new Nr(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jp,Lu(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===Fr?this._setSize(t.image.length===0?jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qp(t,!1,!1),n=Math.log2(t)-gy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=em()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=My(),this._integrationMaterial=Sy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_y)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Mm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=by());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qp(i,t,e){return new io(i,{minFilter:In,generateMipmaps:t,type:Ye,colorSpace:en,depthBuffer:e})}function so(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:nn,blending:Us,depthTest:!1,depthWrite:!1})}function My(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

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
	`)}function Sy(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function by(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xy}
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
	`)}function tm(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Or||f===Dl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new io(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Or||f===Dl,_=f===Os||f===Fr;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Gr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Or?d.mapping=Os:f===Dl&&(d.mapping=Fr),d}function c(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ty(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.array.length:g.array.length/3-1,S=g.count>=65535?Ea:Ta,y=new S(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,C=0;b<v;b+=3){let T=x[b+0],L=x[b+1],I=x[b+2];w[C++]=T,w[C++]=L,w[C++]=L,w[C++]=I,w[C++]=I,w[C++]=T}}else{m=g.version;for(let x=0,b=0;x<v;x+=3){let C=x+0,T=x+1,L=x+2;w[b++]=C,w[b++]=T,w[b++]=T,w[b++]=L,w[b++]=L,w[b++]=C}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Ay(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ry(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cy(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),x=new Sa(M,y,w,u);x.type=Gn,x.needsUpdate=!0;let b=S*4;for(let T=0;T<u;T++){let L=g[T],I=m[T],D=v[T],R=y*w*4*T;for(let F=0;F<L.count;F++){let O=F*b;f===!0&&(s.fromBufferAttribute(L,F),M[R+O+0]=s.x,M[R+O+1]=s.y,M[R+O+2]=s.z,M[R+O+3]=0),p===!0&&(s.fromBufferAttribute(I,F),M[R+O+4]=s.x,M[R+O+5]=s.y,M[R+O+6]=s.z,M[R+O+7]=0),_===!0&&(s.fromBufferAttribute(D,F),M[R+O+8]=s.x,M[R+O+9]=s.y,M[R+O+10]=s.z,M[R+O+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ut(y,w)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Iy(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Py={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Ly(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Se;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,u),f=new si(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,S=[],y=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),c!==null&&c.setSize(w,M);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(w,M)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let M=a.width,x=a.height;S.length>0&&o===null&&(o=new Be(M,x,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),c=new Be(M,x,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ii(M,x),r===!0&&(l.format=Ui,l.type=zs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<S.length;C++){let T=S[C];T.setSize&&T.setSize(M,x),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(w,M){if(g||w.toneMapping===Zn&&S.length===0)return!1;if(v=M,M!==null){let x=M.width,b=M.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return y},this.end=function(w,M){w.toneMapping=m,g=!0;let x=a,b=o;for(let C=0;C<S.length;C++){let T=S[C];T.enabled!==!1&&(T.render(w,b,x,M),T.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},Yt.getTransfer(p)===ae&&(u.defines.SRGB_TRANSFER="");let C=Py[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var bm=new qe,wm=new ii(1,1),Tm=new Na(1),Em=new Sa,Am=new vl,Rm=new La,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),am=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),Ze(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;rm.set(n),i.uniformMatrix3fv(this.addr,!1,rm),Ze(e,n)}}function zy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,n))return;sm.set(n),i.uniformMatrix4fv(this.addr,!1,sm),Ze(e,n)}}function ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Ac(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function Ky(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(wm):r=bm,e.setTexture2D(t||r,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Am,s)}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(Tm):r=Rm,e.setTextureCube(t||r,s)}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Em,s)}function jy(i){switch(i){case 5126:return Ny;case 35664:return Dy;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return By;case 35676:return zy;case 5124:case 35670:return ky;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return $y}}function Qy(i,t){i.uniform1fv(this.addr,t)}function tM(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function eM(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function nM(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function iM(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sM(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rM(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function aM(i,t){i.uniform1iv(this.addr,t)}function oM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function cM(i,t){i.uniform4iv(this.addr,t)}function hM(i,t){i.uniform1uiv(this.addr,t)}function uM(i,t){i.uniform2uiv(this.addr,t)}function fM(i,t){i.uniform3uiv(this.addr,t)}function dM(i,t){i.uniform4uiv(this.addr,t)}function pM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ac(wm):a=bm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Am,r[a])}function gM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ac(Tm):a=Rm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xM(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Em,r[a])}function _M(i){switch(i){case 5126:return Qy;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jy(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_M(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function om(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let r=zu.exec(n),a=zu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){om(e,l===void 0?new Hu(o,i,t):new Gu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vu(o),om(e,u)),e=u}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);vM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yM=37297,MM=0;function SM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cm=new kt;function bM(i){Yt._getMatrix(cm,Yt.workingColorSpace,i);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+SM(i.getShaderSource(t),o)}else return r}function wM(i,t){let e=bM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TM={[hu]:"Linear",[uu]:"Reinhard",[fu]:"Cineon",[du]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function EM(i,t){let e=TM[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new W;function AM(){Yt.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function CM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function IM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function no(i){return i!==""}function um(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(PM,LM)}function LM(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(i){return i.replace(NM,DM)}function DM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var UM={[Ds]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function FM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OM={[Fr]:"ENVMAP_MODE_REFRACTION"};function BM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zM={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Pp]:"ENVMAP_BLENDING_ADD"};function kM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zM[i.combine]||"ENVMAP_BLENDING_NONE"}function HM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=FM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=BM(e),u=kM(e),d=RM(e),f=CM(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),g.length>0&&(g+=`
`)):(_=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?EM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,wM("linearToOutputTexel",e.outputColorSpace),AM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=Wu(a),a=um(a,e),a=fm(a,e),o=Wu(o),o=um(o,e),o=fm(o,e),a=dm(a),o=dm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,S=m+g+o,y=lm(s,s.VERTEX_SHADER,v),w=lm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",R=L.trim(),F=I.trim(),O=D.trim(),z=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let G=hm(s,y,"vertex"),B=hm(s,w,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+G+`
`+B)}else R!==""?Ct("WebGLProgram: Program Info Log:",R):(F===""||O==="")&&(H=!1);H&&(T.diagnostics={runnable:z,programLog:R,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:g}})}s.deleteShader(y),s.deleteShader(w),x=new Hr(s,p),b=IM(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,yM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var GM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};function VM(i){return i===rs||i===Ja||i===$a}function WM(i,t,e,n,s,r){let a=new ba,o=new Xu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,T,L,I){let D=T.fog,R=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||F,O),H=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ct("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let B=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,X=B!==void 0?B.length:0,tt=0;R.morphAttributes.position!==void 0&&(tt=1),R.morphAttributes.normal!==void 0&&(tt=2),R.morphAttributes.color!==void 0&&(tt=3);let ot,q,it,ct;if(H){let Mt=mi[H];ot=Mt.vertexShader,q=Mt.fragmentShader}else{ot=x.vertexShader,q=x.fragmentShader;let Mt=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,Mt,le),it=Mt.id,ct=le.id}let St=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,Ee=L.isBatchedMesh===!0,Ft=!!x.map,se=!!x.matcap,ie=!!z,Gt=ie&&z.isPMREMTexture===!0,Ae=!!x.aoMap,Ne=!!x.lightMap,an=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,En=!!x.displacementMap,be=!!x.emissiveMap,He=!!x.metalnessMap,An=!!x.roughnessMap,gn=x.anisotropy>0,V=x.clearcoat>0,Rn=x.diffuseRoughness>0,ve=x.dispersion>0,oe=x.retroreflectivity>0,gt=x.iridescence>0,Re=x.sheen>0,Nt=x.transmission>0,Bt=gn&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,K=V&&!!x.clearcoatRoughnessMap,at=Rn&&!!x.diffuseRoughnessMap,nt=gt&&!!x.iridescenceMap,rt=gt&&!!x.iridescenceThicknessMap,ft=Re&&!!x.sheenColorMap,Q=Re&&!!x.sheenRoughnessMap,$=!!x.specularMap,ut=!!x.specularColorMap,U=!!x.specularIntensityMap,et=Nt&&!!x.transmissionMap,j=Nt&&!!x.thicknessMap,mt=!!x.gradientMap,dt=!!x.alphaMap,pt=x.alphaTest>0,Pt=!!x.alphaHash,qt=!!x.extensions,ht=Zn;x.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Dt=Gt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:q,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ee,batchingColor:Ee&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ft,matcap:se,envMap:ie,envMapMode:ie&&z.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:Ae,lightMap:Ne,bumpMap:an,normalMap:fe,displacementMap:En,emissiveMap:be,normalMapObjectSpace:fe&&x.normalMapType===Up,normalMapTangentSpace:fe&&x.normalMapType===Qa,packedNormalMap:fe&&x.normalMapType===Qa&&VM(x.normalMap.format),metalnessMap:He,roughnessMap:An,anisotropy:gn,anisotropyMap:Bt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:Rn,diffuseRoughnessMap:at,dispersion:ve,retroreflection:oe,iridescence:gt,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:ft,sheenRoughnessMap:Q,specularMap:$,specularColorMap:ut,specularIntensityMap:U,transmission:Nt,transmissionMap:et,thicknessMap:j,gradientMap:mt,opaque:x.transparent===!1&&x.blending===Ur&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:Pt,combine:x.combine,mapUv:Ft&&f(x.map.channel),aoMapUv:Ae&&f(x.aoMap.channel),lightMapUv:Ne&&f(x.lightMap.channel),bumpMapUv:an&&f(x.bumpMap.channel),normalMapUv:fe&&f(x.normalMap.channel),displacementMapUv:En&&f(x.displacementMap.channel),emissiveMapUv:be&&f(x.emissiveMap.channel),metalnessMapUv:He&&f(x.metalnessMap.channel),roughnessMapUv:An&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:ut&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(fe||gn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ft||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ft&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_e,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],C;if(b){let T=mi[b];C=Mc.clone(T.uniforms)}else C=x.uniforms;return C}function S(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new HM(i,b,x,s),l.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:M}}function XM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function c(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let S=o(d,f,p,_,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(d,f,p,_,g,m){let v=o(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||qM),n.length>1&&n.sort(f||mm),s.length>1&&s.sort(f||mm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function YM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gm,i.set(n,[a])):s>=r.length?(a=new gm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function KM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new vt};break;case"SpotLight":e={position:new W,direction:new W,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var JM=0;function $M(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jM(i){let t=new KM,e=ZM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new It,a=new It;function o(l){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,v=0,S=0,y=0,w=0,M=0,x=0,b=0,C=0,T=0;l.sort($M);for(let I=0,D=l.length;I<D;I++){let R=l[I],F=R.color,O=R.intensity,z=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===rs?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],O);T++}else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,X=e.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=H;let tt=B.getViewportCount();for(let ot=0;ot<tt;ot++)n.sunShadowMatrix[_+ot]=B.getMatrix(ot),n.sunShadowCascade[_+ot]=B._cascadeData[ot];_+=tt,p++}n.sun[f]=G,f++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,X=e.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=G,g++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(F).multiplyScalar(O),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[v]=G;let B=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,B.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=B.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=H,x++}v++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(F).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=G,S++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let B=R.shadow,X=e.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=G,m++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[y]=G,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=T,n.version=JM++)}function c(l,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let y=l[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function xm(i){let t=new jM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function QM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xm(i),t.set(s,[o])):r>=a.length?(o=new xm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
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
}`,nS=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],iS=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],_m=new It,eo=new W,ku=new W;function sS(i,t,e){let n=new ns,s=new Ut,r=new Ut,a=new ce,o=new Rr,c=new wl,l={},h=e.maxTextureSize,u={[fi]:nn,[nn]:fi,[_e]:_e},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let m=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===up&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Us),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=M.length;R<F;R++){let O=M[R],z=O.shadow;if(z===void 0){Ct("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Dr){if(O.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Be(s.x,s.y,{format:rs,type:Ye,minFilter:Me,magFilter:Me,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new ii(s.x,s.y,Gn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe}else O.isPointLight?(z.map=new io(s.x),z.map.depthTexture=new Na(s.x,Hn)):(z.map=new Be(s.x,s.y),z.map.depthTexture=new ii(s.x,s.y,Hn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===Ds?(z.map.depthTexture.compareFunction=G?Au:Eu,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,b);let X=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let tt=0;tt<B;tt++){let ot=z.getCamera(tt);if(O.isPointLight){let q=z.camera,it=z.matrix,ct=O.distance||q.far;ct!==q.far&&(q.far=ct,q.updateProjectionMatrix()),eo.setFromMatrixPosition(O.matrixWorld),q.position.copy(eo),ku.copy(q.position),ku.add(nS[tt]),q.up.copy(iS[tt]),q.lookAt(ku),q.updateMatrixWorld(),it.makeTranslation(-eo.x,-eo.y,-eo.z),_m.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_m,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(tt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}n=z.getFrustum(tt),y(x,b,ot,O,X,this.type)}z.isPointLightShadow!==!0&&this.type===Dr&&v(z,b),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,L)};function v(M,x){let b=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Be(s.x,s.y,{format:rs,type:Ye}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function S(M,x,b,C){let T=null,L=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)T=L;else if(T=b.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,D=x.uuid,R=l[I];R===void 0&&(R={},l[I]=R);let F=R[D];F===void 0&&(F=T.clone(),R[D]=F,x.addEventListener("dispose",w)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Dr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=b}return T}function y(M,x,b,C,T,L){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let R=t.update(M),F=M.material;if(Array.isArray(F)){let O=R.groups;for(let z=0,H=O.length;z<H;z++){let G=O[z],B=F[G.materialIndex];if(B&&B.visible){let X=S(M,B,C,L);M.onBeforeShadow(i,M,x,b,R,X,G),i.renderBufferDirect(b,null,R,X,M,G),M.onAfterShadow(i,M,x,b,R,X,G)}}}else if(F.visible){let O=S(M,F,C,L);M.onBeforeShadow(i,M,x,b,R,O,null),i.renderBufferDirect(b,null,R,O,M,null),M.onAfterShadow(i,M,x,b,R,O,null)}}let D=M.children;for(let R=0,F=D.length;R<F;R++)y(D[R],x,b,C,T,L)}function w(M){M.target.removeEventListener("dispose",w);for(let b in l){let C=l[b],T=M.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function rS(i,t){function e(){let U=!1,et=new ce,j=null,mt=new ce(0,0,0,0);return{setMask:function(dt){j!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){U=dt},setClear:function(dt,pt,Pt,qt,ht){ht===!0&&(dt*=qt,pt*=qt,Pt*=qt),et.set(dt,pt,Pt,qt),mt.equals(et)===!1&&(i.clearColor(dt,pt,Pt,qt),mt.copy(et))},reset:function(){U=!1,j=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,et=!1,j=null,mt=null,dt=null;return{setReversed:function(pt){if(et!==pt){let Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;let qt=dt;dt=null,this.setClear(qt)}},getReversed:function(){return et},setTest:function(pt){pt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(pt){j!==pt&&!U&&(i.depthMask(pt),j=pt)},setFunc:function(pt){if(et&&(pt=Xp[pt]),mt!==pt){switch(pt){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){dt!==pt&&(dt=pt,et&&(pt=1-pt),i.clearDepth(pt))},reset:function(){U=!1,j=null,mt=null,dt=null,et=!1}}}function s(){let U=!1,et=null,j=null,mt=null,dt=null,pt=null,Pt=null,qt=null,ht=null;return{setTest:function(Dt){U||(Dt?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!U&&(i.stencilMask(Dt),et=Dt)},setFunc:function(Dt,Xt,Mt){(j!==Dt||mt!==Xt||dt!==Mt)&&(i.stencilFunc(Dt,Xt,Mt),j=Dt,mt=Xt,dt=Mt)},setOp:function(Dt,Xt,Mt){(pt!==Dt||Pt!==Xt||qt!==Mt)&&(i.stencilOp(Dt,Xt,Mt),pt=Dt,Pt=Xt,qt=Mt)},setLocked:function(Dt){U=Dt},setClear:function(Dt){ht!==Dt&&(i.clearStencil(Dt),ht=Dt)},reset:function(){U=!1,et=null,j=null,mt=null,dt=null,pt=null,Pt=null,qt=null,ht=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,w=null,M=null,x=null,b=new vt(0,0,0),C=0,T=!1,L=null,I=null,D=null,R=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=H>=2);let B=null,X={},tt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),q=new ce().fromArray(tt),it=new ce().fromArray(ot);function ct(U,et,j,mt){let dt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<j;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(et+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return pt}let St={};St[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(pr),an(!1),fe(su),lt(i.CULL_FACE),Ae(Us);function lt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,et){return d[U]!==et?(i.bindFramebuffer(U,et),d[U]=et,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=et),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Ft(U,et){let j=p,mt=!1;if(U){j=f.get(et),j===void 0&&(j=[],f.set(et,j));let dt=U.textures;if(j.length!==dt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Pt=dt.length;pt<Pt;pt++)j[pt]=i.COLOR_ATTACHMENT0+pt;j.length=dt.length,mt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,mt=!0);mt&&i.drawBuffers(j)}function se(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let ie={[Fs]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};ie[mp]=i.MIN,ie[gp]=i.MAX;let Gt={[xp]:i.ZERO,[_p]:i.ONE,[vp]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[Ep]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(U,et,j,mt,dt,pt,Pt,qt,ht,Dt){if(U===Us){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),U!==fp){if(U!==m||Dt!==T){if((v!==Fs||w!==Fs)&&(i.blendEquation(i.FUNC_ADD),v=Fs,w=Fs),Dt)switch(U){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",U);break}S=null,y=null,M=null,x=null,b.set(0,0,0),C=0,m=U,T=Dt}return}dt=dt||et,pt=pt||j,Pt=Pt||mt,(et!==v||dt!==w)&&(i.blendEquationSeparate(ie[et],ie[dt]),v=et,w=dt),(j!==S||mt!==y||pt!==M||Pt!==x)&&(i.blendFuncSeparate(Gt[j],Gt[mt],Gt[pt],Gt[Pt]),S=j,y=mt,M=pt,x=Pt),(qt.equals(b)===!1||ht!==C)&&(i.blendColor(qt.r,qt.g,qt.b,ht),b.copy(qt),C=ht),m=U,T=!1}function Ne(U,et){U.side===_e?Lt(i.CULL_FACE):lt(i.CULL_FACE);let j=U.side===nn;et&&(j=!j),an(j),U.blending===Ur&&U.transparent===!1?Ae(Us):Ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function an(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function fe(U){U!==cp?(lt(i.CULL_FACE),U!==I&&(U===su?i.cullFace(i.BACK):U===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=U}function En(U){U!==D&&(z&&i.lineWidth(U),D=U)}function be(U,et,j){U?(lt(i.POLYGON_OFFSET_FILL),(R!==et||F!==j)&&(R=et,F=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):Lt(i.POLYGON_OFFSET_FILL)}function He(U){U?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function An(U){U===void 0&&(U=i.TEXTURE0+O-1),B!==U&&(i.activeTexture(U),B=U)}function gn(U,et,j){j===void 0&&(B===null?j=i.TEXTURE0+O-1:j=B);let mt=X[j];mt===void 0&&(mt={type:void 0,texture:void 0},X[j]=mt),(mt.type!==U||mt.texture!==et)&&(B!==j&&(i.activeTexture(j),B=j),i.bindTexture(U,et||St[U]),mt.type=U,mt.texture=et)}function V(){let U=X[B];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Rn(){try{i.compressedTexImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function oe(){try{i.texSubImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function gt(){try{i.texSubImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function Bt(){try{i.texStorage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function N(){try{i.texStorage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function E(){try{i.texImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function at(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function nt(U,et){u[U]!==et&&(i.pixelStorei(U,et),u[U]=et)}function rt(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function ft(U){it.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function Q(U,et){let j=l.get(et);j===void 0&&(j=new WeakMap,l.set(et,j));let mt=j.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(et,U.name),i.uniformBlockBinding(et,mt,mt),j.set(U,mt))}function $(U,et,j){let dt=l.get(et).get(U);c[dt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,j),c[dt]=j)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,X={},d={},c={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,S=null,y=null,w=null,M=null,x=null,b=new vt(0,0,0),C=0,T=!1,L=null,I=null,D=null,R=null,F=null,q.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Ee,drawBuffers:Ft,useProgram:se,setBlending:Ae,setMaterial:Ne,setFlipSided:an,setCullFace:fe,setLineWidth:En,setPolygonOffset:be,setScissorTest:He,activeTexture:An,bindTexture:gn,unbindTexture:V,compressedTexImage2D:Rn,compressedTexImage3D:ve,texImage2D:E,texImage3D:K,pixelStorei:nt,getParameter:at,updateUBOMapping:Q,uniformBlockBinding:$,texStorage2D:Bt,texStorage3D:N,texSubImage2D:oe,texSubImage3D:gt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Nt,scissor:rt,viewport:ft,reset:ut}}function aS(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):xr("canvas")}function v(N,E,K){let at=1,nt=Bt(N);if((nt.width>K||nt.height>K)&&(at=K/Math.max(nt.width,nt.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let rt=Math.floor(at*nt.width),ft=Math.floor(at*nt.height);d===void 0&&(d=m(rt,ft));let Q=E?m(rt,ft):d;return Q.width=rt,Q.height=ft,Q.getContext("2d").drawImage(N,0,0,rt,ft),Ct("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+rt+"x"+ft+")."),Q}else return"data"in N&&Ct("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,E,K,at,nt,rt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft;at&&(ft=t.get("EXT_texture_norm16"),ft||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(K===i.FLOAT&&(Q=i.R32F),K===i.HALF_FLOAT&&(Q=i.R16F),K===i.UNSIGNED_BYTE&&(Q=i.R8),K===i.UNSIGNED_SHORT&&ft&&(Q=ft.R16_EXT),K===i.SHORT&&ft&&(Q=ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.R8UI),K===i.UNSIGNED_SHORT&&(Q=i.R16UI),K===i.UNSIGNED_INT&&(Q=i.R32UI),K===i.BYTE&&(Q=i.R8I),K===i.SHORT&&(Q=i.R16I),K===i.INT&&(Q=i.R32I)),E===i.RG&&(K===i.FLOAT&&(Q=i.RG32F),K===i.HALF_FLOAT&&(Q=i.RG16F),K===i.UNSIGNED_BYTE&&(Q=i.RG8),K===i.UNSIGNED_SHORT&&ft&&(Q=ft.RG16_EXT),K===i.SHORT&&ft&&(Q=ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RG8UI),K===i.UNSIGNED_SHORT&&(Q=i.RG16UI),K===i.UNSIGNED_INT&&(Q=i.RG32UI),K===i.BYTE&&(Q=i.RG8I),K===i.SHORT&&(Q=i.RG16I),K===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),K===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),K===i.UNSIGNED_INT&&(Q=i.RGB32UI),K===i.BYTE&&(Q=i.RGB8I),K===i.SHORT&&(Q=i.RGB16I),K===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),K===i.UNSIGNED_INT&&(Q=i.RGBA32UI),K===i.BYTE&&(Q=i.RGBA8I),K===i.SHORT&&(Q=i.RGBA16I),K===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&ft&&(Q=ft.RGB16_EXT),K===i.SHORT&&ft&&(Q=ft.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let $=rt?ya:Yt.getTransfer(nt);K===i.FLOAT&&(Q=i.RGBA32F),K===i.HALF_FLOAT&&(Q=i.RGBA16F),K===i.UNSIGNED_BYTE&&(Q=$===ae?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ft&&(Q=ft.RGBA16_EXT),K===i.SHORT&&ft&&(Q=ft.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(N,E){let K;return N?E===null||E===Hn||E===zs?K=i.DEPTH24_STENCIL8:E===Gn?K=i.DEPTH32F_STENCIL8:E===zr&&(K=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===zs?K=i.DEPTH_COMPONENT24:E===Gn?K=i.DEPTH_COMPONENT32F:E===zr&&(K=i.DEPTH_COMPONENT16),K}function b(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Oe&&N.minFilter!==Me?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function C(N){let E=new WeakRef(N);n.get(N).__ref=E,p.add(E),_.register(N,E,E)}function T(N){let E=n.get(N).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function L(N){D(N.target)}function I(N){R(N.target)}function D(N){N.removeEventListener("dispose",L),T(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function R(N){N.removeEventListener("dispose",I),T(N),H(N)}function F(){for(let N of p){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):D(E))}p.clear(),u.clear()}function O(N){let E=n.get(N);if(E.__webglInit===void 0)return;let K=N.source,at=f.get(K);if(at){let nt=at[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(N),Object.keys(at).length===0&&f.delete(K)}n.remove(N)}function z(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let K=N.source,at=f.get(K);delete at[E.__cacheKey],a.memory.textures--}function H(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&D(K),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let rt=0;rt<E.__webglFramebuffer[nt].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=N.textures;for(let nt=0,rt=at.length;nt<rt;nt++){let ft=n.get(at[nt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(at[nt])}n.remove(N)}let G=0;function B(){G=0}function X(){return G}function tt(N){G=N}function ot(){let N=G;return N>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function q(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function it(N,E){let K=n.get(N);if(N.isVideoTexture&&Re(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let at=N.image;if(at===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(K,N,E);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function ct(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Ne(K,N,E);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function St(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Ne(K,N,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function lt(N,E){let K=n.get(N);if(N.version>0&&K.__version!==N.version){an(K,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let Lt={[Bn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},Ee={[Oe]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[Me]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Ft={[Op]:i.NEVER,[Ru]:i.ALWAYS,[Bp]:i.LESS,[Eu]:i.LEQUAL,[zp]:i.EQUAL,[Au]:i.GEQUAL,[kp]:i.GREATER,[Hp]:i.NOTEQUAL};function se(N,E){if(E.type===Gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Me||E.magFilter===Br||E.magFilter===Bs||E.magFilter===In||E.minFilter===Me||E.minFilter===Br||E.minFilter===Bs||E.minFilter===In)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Lt[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Lt[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Lt[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ee[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ee[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Oe||E.minFilter!==Bs&&E.minFilter!==In||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(N,E){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",L),C(E));let at=E.source,nt=f.get(at);nt===void 0&&(nt={},f.set(at,nt));let rt=q(E);if(rt!==N.__cacheKey){nt[rt]===void 0&&(nt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),nt[rt].usedTimes++;let ft=nt[N.__cacheKey];ft!==void 0&&(nt[N.__cacheKey].usedTimes--,ft.usedTimes===0&&z(E)),N.__cacheKey=rt,N.__webglTexture=nt[rt].texture}return K}function Gt(N,E,K){return Math.floor(Math.floor(N/K)/E)}function Ae(N,E,K,at){let rt=N.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,at,E.data);else{rt.sort((U,et)=>U.start-et.start);let ft=0;for(let U=1;U<rt.length;U++){let et=rt[ft],j=rt[U],mt=et.start+et.count,dt=Gt(j.start,E.width,4),pt=Gt(et.start,E.width,4);j.start<=mt+1&&dt===pt&&Gt(j.start+j.count-1,E.width,4)===dt?et.count=Math.max(et.count,j.start+j.count-et.start):(++ft,rt[ft]=j)}rt.length=ft+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let U=0,et=rt.length;U<et;U++){let j=rt[U],mt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),pt=mt%E.width,Pt=Math.floor(mt/E.width),qt=dt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,pt,Pt,qt,ht,K,at,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Ne(N,E,K){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let nt=ie(N,E),rt=E.source;e.bindTexture(at,N.__webglTexture,i.TEXTURE0+K);let ft=n.get(rt);if(rt.version!==ft.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ht=Yt.getPrimaries(Yt.workingColorSpace),Dt=E.colorSpace===Fi?null:Yt.getPrimaries(E.colorSpace),Xt=E.colorSpace===Fi||ht===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=v(E.image,!1,s.maxTextureSize);$=Nt(E,$);let ut=r.convert(E.format,E.colorSpace),U=r.convert(E.type),et=M(E.internalFormat,ut,U,E.normalized,E.colorSpace,E.isVideoTexture);se(at,E);let j,mt=E.mipmaps,dt=E.isVideoTexture!==!0,pt=ft.__version===void 0||nt===!0,Pt=rt.dataReady,qt=b(E,$);if(E.isDepthTexture)et=x(E.format===Ui,E.type),pt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,et,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,et,$.width,$.height,0,ut,U,null));else if(E.isDataTexture)if(mt.length>0){dt&&pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,mt[0].width,mt[0].height);for(let ht=0,Dt=mt.length;ht<Dt;ht++)j=mt[ht],dt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ut,U,j.data):e.texImage2D(i.TEXTURE_2D,ht,et,j.width,j.height,0,ut,U,j.data);E.generateMipmaps=!1}else dt?(pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,$.width,$.height),Pt&&Ae(E,$,ut,U)):e.texImage2D(i.TEXTURE_2D,0,et,$.width,$.height,0,ut,U,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,et,mt[0].width,mt[0].height,$.depth);for(let ht=0,Dt=mt.length;ht<Dt;ht++)if(j=mt[ht],E.format!==Ln)if(ut!==null)if(dt){if(Pt)if(E.layerUpdates.size>0){let Xt=Bu(j.width,j.height,E.format,E.type);for(let Mt of E.layerUpdates){let le=j.data.subarray(Mt*Xt/j.data.BYTES_PER_ELEMENT,(Mt+1)*Xt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Mt,j.width,j.height,1,ut,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,$.depth,ut,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,et,j.width,j.height,$.depth,0,j.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,$.depth,ut,U,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,et,j.width,j.height,$.depth,0,ut,U,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&pt&&e.texStorage2D(i.TEXTURE_2D,qt,et,mt[0].width,mt[0].height);for(let ht=0,Dt=mt.length;ht<Dt;ht++)j=mt[ht],E.format!==Ln?ut!==null?dt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ut,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,et,j.width,j.height,0,j.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ut,U,j.data):e.texImage2D(i.TEXTURE_2D,ht,et,j.width,j.height,0,ut,U,j.data)}else if(E.isDataArrayTexture)if(dt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,et,$.width,$.height,$.depth),Pt)if(E.layerUpdates.size>0){let ht=Bu($.width,$.height,E.format,E.type);for(let Dt of E.layerUpdates){let Xt=$.data.subarray(Dt*ht/$.data.BYTES_PER_ELEMENT,(Dt+1)*ht/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,$.width,$.height,1,ut,U,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,U,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,ut,U,$.data);else if(E.isData3DTexture)dt?(pt&&e.texStorage3D(i.TEXTURE_3D,qt,et,$.width,$.height,$.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,U,$.data)):e.texImage3D(i.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,ut,U,$.data);else if(E.isFramebufferTexture){if(pt)if(dt)e.texStorage2D(i.TEXTURE_2D,qt,et,$.width,$.height);else{let ht=$.width,Dt=$.height;for(let Xt=0;Xt<qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,et,ht,Dt,0,ut,U,null),ht>>=1,Dt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),$.parentNode!==ht){ht.appendChild($),u.add(E),ht.onpaint=Dt=>{let Xt=Dt.changedElements;for(let Mt of u)Xt.includes(Mt.image)&&(Mt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Xt=i.RGBA,Mt=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xt,Mt,le,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(dt&&pt){let ht=Bt(mt[0]);e.texStorage2D(i.TEXTURE_2D,qt,et,ht.width,ht.height)}for(let ht=0,Dt=mt.length;ht<Dt;ht++)j=mt[ht],dt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ut,U,j):e.texImage2D(i.TEXTURE_2D,ht,et,ut,U,j);E.generateMipmaps=!1}else if(dt){if(pt){let ht=Bt($);e.texStorage2D(i.TEXTURE_2D,qt,et,ht.width,ht.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,U,$)}else e.texImage2D(i.TEXTURE_2D,0,et,ut,U,$);S(E)&&E.mipmapsAutoUpdate===!0&&y(at),ft.__version=rt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function an(N,E,K){if(E.image.length!==6)return;let at=ie(N,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let rt=n.get(nt);if(nt.version!==rt.__version||at===!0){e.activeTexture(i.TEXTURE0+K);let ft=Yt.getPrimaries(Yt.workingColorSpace),Q=E.colorSpace===Fi?null:Yt.getPrimaries(E.colorSpace),$=E.colorSpace===Fi||ft===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ut=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,et=[];for(let Mt=0;Mt<6;Mt++)!ut&&!U?et[Mt]=v(E.image[Mt],!0,s.maxCubemapSize):et[Mt]=U?E.image[Mt].image:E.image[Mt],et[Mt]=Nt(E,et[Mt]);let j=et[0],mt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),pt=M(E.internalFormat,mt,dt,E.normalized,E.colorSpace),Pt=E.isVideoTexture!==!0,qt=rt.__version===void 0||at===!0,ht=nt.dataReady,Dt=b(E,j);se(i.TEXTURE_CUBE_MAP,E);let Xt;if(E.isDepthTexture){if(pt=x(E.format===Ui,E.type),qt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,j.width,j.height,0,mt,dt,null)}else if(ut){Pt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,pt,j.width,j.height);for(let Mt=0;Mt<6;Mt++){Xt=et[Mt].mipmaps;for(let le=0;le<Xt.length;le++){let Je=Xt[le];E.format!==Ln?mt!==null?Pt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,Je.width,Je.height,mt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,pt,Je.width,Je.height,0,Je.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,Je.width,Je.height,mt,dt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,pt,Je.width,Je.height,0,mt,dt,Je.data)}}}else{if(Xt=E.mipmaps,Pt&&qt){Xt.length>0&&Dt++;let Mt=Bt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,pt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(U){Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et[Mt].width,et[Mt].height,mt,dt,et[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,et[Mt].width,et[Mt].height,0,mt,dt,et[Mt].data);for(let le=0;le<Xt.length;le++){let Xi=Xt[le].image[Mt].image;Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,Xi.width,Xi.height,mt,dt,Xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,pt,Xi.width,Xi.height,0,mt,dt,Xi.data)}}else{Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,mt,dt,et[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,mt,dt,et[Mt]);for(let le=0;le<Xt.length;le++){let Je=Xt[le];Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,mt,dt,Je.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,pt,mt,dt,Je.image[Mt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),rt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function fe(N,E,K,at,nt,rt){let ft=r.convert(K.format,K.colorSpace),Q=r.convert(K.type),$=M(K.internalFormat,ft,Q,K.normalized,K.colorSpace),ut=n.get(E),U=n.get(K);if(U.__renderTarget=E,!ut.__hasExternalTextures){let et=Math.max(1,E.width>>rt),j=Math.max(1,E.height>>rt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,rt,$,et,j,E.depth,0,ft,Q,null):e.texImage2D(nt,rt,$,et,j,0,ft,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,nt,U.__webglTexture,0,oe(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,nt,U.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(N,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let at=E.depthTexture,nt=at&&at.isDepthTexture?at.type:null,rt=x(E.stencilBuffer,nt),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),rt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),rt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,rt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,N)}else{let at=E.textures;for(let nt=0;nt<at.length;nt++){let rt=at[nt],ft=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),$=M(rt.internalFormat,ft,Q,rt.normalized,rt.colorSpace);gt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(E),$,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(N,E,K){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let rt=at?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||rt.width!==E.width||rt.height!==E.height)&&(rt.width=E.width,rt.height=E.height,E.depthTexture.needsUpdate=!0),at?lt(E.depthTexture,0):it(E.depthTexture,0);let ft=nt.__webglTexture,Q=oe(E),$=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ut=E.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ci)gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,ft,0);else if(E.depthTexture.format===Ui)gt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(N){let E=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let at=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",nt)};at.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=at}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let at=0;at<6;at++)be(E.__webglFramebuffer[at],N,at);else N.texture.mipmaps.length>0?be(E.__webglFramebuffer[0],N,0):be(E.__webglFramebuffer,N,0);else if(K){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),En(E.__webglDepthbuffer[at],N,!1);else{let nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,rt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),En(E.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function An(N,E,K){let at=n.get(N);E!==void 0&&fe(at.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&He(N)}function gn(N){let E=N.texture,K=n.get(N),at=n.get(E);N.addEventListener("dispose",I),C(N);let nt=N.textures,rt=N.isWebGLCubeRenderTarget===!0,ft=nt.length>1;if(ft||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,a.memory.textures++),rt){K.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){K.__webglFramebuffer[Q]=[];for(let $=0;$<E.mipmaps.length;$++)K.__webglFramebuffer[Q][$]=i.createFramebuffer()}else K.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)K.__webglFramebuffer[Q]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Q=0,$=nt.length;Q<$;Q++){let ut=n.get(nt[Q]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&gt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let $=nt[Q];K.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Q]);let ut=r.convert($.format,$.colorSpace),U=r.convert($.type),et=M($.internalFormat,ut,U,$.normalized,$.colorSpace,N.isXRRenderTarget===!0),j=oe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,K.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),En(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)fe(K.__webglFramebuffer[Q][$],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else fe(K.__webglFramebuffer[Q],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Q=0,$=nt.length;Q<$;Q++){let ut=nt[Q],U=n.get(ut),et=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),se(et,ut),fe(K.__webglFramebuffer,N,ut,i.COLOR_ATTACHMENT0+Q,et,0),S(ut)&&y(et)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),se(Q,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)fe(K.__webglFramebuffer[$],N,E,i.COLOR_ATTACHMENT0,Q,$);else fe(K.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Q,0);S(E)?y(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&He(N)}function V(N){let E=N.textures;for(let K=0,at=E.length;K<at;K++){let nt=E[K];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let rt=w(N),ft=n.get(nt).__webglTexture;e.bindTexture(rt,ft),y(rt),e.unbindTexture()}}}let Rn=[];function ve(N){if(N.samples>0){if(gt(N)===!1){let E=N.textures,K=N.width,at=N.height,nt=i.COLOR_BUFFER_BIT,rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(N),Q=E.length>1;if(Q)for(let ut=0;ut<E.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<E.length;ut++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let U=n.get(E[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,at,0,0,K,at,nt,i.NEAREST),c===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+ut),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Rn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ut=0;ut<E.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let U=n.get(E[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function oe(N){return Math.min(s.maxSamples,N.samples)}function gt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Nt(N,E){let K=N.colorSpace,at=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==en&&K!==Fi&&(Yt.getTransfer(K)===ae?(at!==Ln||nt!==Pn)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",K)),E}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ot,this.resetTextureUnits=B,this.getTextureUnits=X,this.setTextureUnits=tt,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=St,this.setTextureCube=lt,this.rebindTextures=An,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=gt,this.dispose=F}function oS(i,t){function e(n,s=Fi){let r,a=Yt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===vu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===Ln)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Ka||n===Za)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Kl||n===Zl||n===Jl||n===$l||n===Ja||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Kl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===$a||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Yu,m={},v=e.getContextAttributes(),S=null,y=null,w=[],M=[],x=new Ut,b=null,C=null,T=new Fe;T.viewport=new ce;let L=new Fe;L.viewport=new ce;let I=[T,L],D=new Ll,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=w[q];return it===void 0&&(it=new yr,w[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=w[q];return it===void 0&&(it=new yr,w[q]=it),it.getGripSpace()},this.getHand=function(q){let it=w[q];return it===void 0&&(it=new yr,w[q]=it),it.getHandSpace()};function O(q){let it=M.indexOf(q.inputSource);if(it===-1)return;let ct=w[it];ct!==void 0&&(ct.update(q.inputSource,q.frame,l||a),ct.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let q=0;q<w.length;q++){let it=M[q];it!==null&&(M[q]=null,w[q].disconnect(it))}R=null,F=null,g.reset();for(let q in m)delete m[q];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,y=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,St=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?Ui:Ci,St=v.stencil?zs:Hn);let Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Be(d.textureWidth,d.textureHeight,{format:Ln,type:Pn,depthTexture:new ii(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Be(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(q){for(let it=0;it<q.removed.length;it++){let ct=q.removed[it],St=M.indexOf(ct);St>=0&&(M[St]=null,w[St].disconnect(ct))}for(let it=0;it<q.added.length;it++){let ct=q.added[it],St=M.indexOf(ct);if(St===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=M.length){M.push(ct),St=Lt;break}else if(M[Lt]===null){M[Lt]=ct,St=Lt;break}if(St===-1)break}let lt=w[St];lt&&lt.connect(ct)}}function G(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,ct=q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),D.near=L.near=T.near=it,D.far=L.far=T.far=ct,(R!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,F=D.far),D.layers.mask=q.layers.mask|6,T.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let St=q.parent,lt=D.cameras;G(D,St);for(let Lt=0;Lt<lt.length;Lt++)G(lt[Lt],St);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),B(q,D,St)};function B(q,it,ct){ct===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=As*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return m[q]};let X=null;function tt(q,it){if(h=it.getViewerPose(l||a),p=it,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let St=!1;ct.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let Ft=0;Ft<ct.length;Ft++){let se=ct[Ft],ie=null;if(f!==null)ie=f.getViewport(se);else{let Ae=u.getViewSubImage(d,se);ie=Ae.viewport,Ft===0&&(t.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(y))}let Gt=I[Ft];Gt===void 0&&(Gt=new Fe,Gt.layers.enable(Ft),Gt.viewport=new ce,I[Ft]=Gt),Gt.matrix.fromArray(se.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(se.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ft===0&&(D.matrix.copy(Gt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(Gt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ft=u.getDepthInformation(ct[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<ct.length;Ft++){let se=ct[Ft].camera;if(se){let ie=m[se];ie||(ie=new Da,m[se]=ie);let Gt=u.getCameraImage(se);ie.sourceTexture=Gt}}}}for(let ct=0;ct<w.length;ct++){let St=M[ct],lt=w[ct];St!==null&&lt!==void 0&&lt.update(St,it,l||a)}X&&X(q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let ot=new vm;ot.setAnimationLoop(tt),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},hS=new It,Cm=new kt;Cm.set(-1,0,0,0,1,0,0,0,1);function uS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Uu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(hS.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fS(i,t,e,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let S=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)h(b[C],M,C,w);else h(b,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,w){if(d(v,S,y,w)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let T=x[C],L=_(T,!0);u(T,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,w){let M=v.value,x=S+"_"+y;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let b=w[x],C=!1;for(let T=0;T<M.length;T++)f(M[T],b,T)===!0&&(C=!0);return C}return f(M,w,x)}function f(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let w=S[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,w=16;for(let x=0,b=S.length;x<b;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,L=C.length;T<L;T++){let I=C[T],D=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(S[x])||Array.isArray(I.value),F=y;for(let z=0,H=D.length;z<H;z++){let G=D[z],B=_(G,R),X=y%w,tt=X%B.boundary,ot=X+tt;y+=tt,ot!==0&&w-ot<B.storage&&(y+=w-ot),z===0&&(F=y),y+=B.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((y-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var dS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function pS(){return pi===null&&(pi=new es(dS,16,16,rs,Ye),pi.name="DFG_LUT",pi.minFilter=Me,pi.magFilter=Me,pi.wrapS=qn,pi.wrapT=qn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Tc=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Gl,Hl,kl]),m=new Set([Pn,Hn,zr,zs,Ol,Bl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,M=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,I=null,D=null,R=null,F=null;this._outputColorSpace=ge;let O=0,z=0,H=null,G=-1,B=null,X=new ce,tt=new ce,ot=null,q=new vt(0),it=0,ct=e.width,St=e.height,lt=1,Lt=null,Ee=null,Ft=new ce(0,0,ct,St),se=new ce(0,0,ct,St),ie=!1,Gt=new ns,Ae=new yl,Ne=!1,an=!1,fe=new It,En=new W,be=new ce,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function gn(){return H===null?lt:1}let V=n;function Rn(A,k){return e.getContext(A,k)}let ve,oe,gt,Re,Nt,Bt,N,E,K,at,nt,rt,ft,Q,$,ut,U,et,j,mt,dt,pt,Pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),V===null){let k="webgl2";if(V=Rn(k,A),V===null)throw Rn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),zt("WebGLRenderer: "+A.message),A}function qt(){ve=new Ty(V),ve.init(),dt=new oS(V,ve),oe=new py(V,ve,t,dt),gt=new rS(V,ve),oe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),D=V.createFramebuffer(),R=V.createFramebuffer(),F=V.createFramebuffer(),Re=new Ry(V),Nt=new XM,Bt=new aS(V,ve,gt,Nt,oe,dt,Re),N=new wy(T),E=new Ix(V),pt=new fy(V,E),K=new Ey(V,E,Re,pt),at=new Iy(V,K,E,pt,Re),et=new Cy(V,oe,Bt),$=new my(Nt),nt=new WM(T,N,ve,oe,pt,$),rt=new uS(T,Nt),ft=new YM,Q=new QM(ve),U=new uy(T,N,gt,at,p,c),ut=new sS(T,at,oe),Pt=new fS(V,Re,oe,gt),j=new dy(V,ve,Re),mt=new Ay(V,ve,Re),Re.programs=nt.programs,T.capabilities=oe,T.extensions=ve,T.properties=Nt,T.renderLists=ft,T.shadowMap=ut,T.state=gt,T.info=Re}_!==Pn&&(C=new Ly(_,e.width,e.height,o,s,r));let ht=new Ku(T,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(A){A!==void 0&&(lt=A,this.setSize(ct,St,!1))},this.getSize=function(A){return A.set(ct,St)},this.setSize=function(A,k,J=!0){if(ht.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=A,St=k,e.width=Math.floor(A*lt),e.height=Math.floor(k*lt),J===!0&&(e.style.width=A+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ct*lt,St*lt).floor()},this.setDrawingBufferSize=function(A,k,J){ct=A,St=k,lt=J,e.width=Math.floor(A*J),e.height=Math.floor(k*J),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===Pn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,k,J,Y){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,k,J,Y),gt.viewport(X.copy(Ft).multiplyScalar(gn()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,k,J,Y){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,k,J,Y),gt.scissor(tt.copy(se).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){gt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Lt=A},this.setTransparentSort=function(A){Ee=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,J=!0){let Y=0;if(A){let Z=!1;if(H!==null){let _t=H.texture.format;Z=g.has(_t)}if(Z){let _t=H.texture.type,Tt=m.has(_t),xt=U.getClearColor(),bt=U.getClearAlpha(),Rt=xt.r,Ht=xt.g,$t=xt.b;Tt?(v[0]=Rt,v[1]=Ht,v[2]=$t,v[3]=bt,V.clearBufferuiv(V.COLOR,0,v)):(S[0]=Rt,S[1]=Ht,S[2]=$t,S[3]=bt,V.clearBufferiv(V.COLOR,0,S))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),U.dispose(),ft.dispose(),Q.dispose(),Bt.dispose(),Nt.dispose(),N.dispose(),at.dispose(),K.dispose(),pt.dispose(),Pt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",hd),ht.removeEventListener("sessionend",ud),xs.stop()};function Dt(A){A.preventDefault(),Ma("WebGLRenderer: Context Lost."),L=!0}function Xt(){Ma("WebGLRenderer: Context Restored."),L=!1;let A=Re.autoReset,k=ut.enabled,J=ut.autoUpdate,Y=ut.needsUpdate,Z=ut.type;qt(),Re.autoReset=A,ut.enabled=k,ut.autoUpdate=J,ut.needsUpdate=Y,ut.type=Z}function Mt(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let k=A.target;k.removeEventListener("dispose",le),Je(k)}function Je(A){Xi(A),Nt.remove(A)}function Xi(A){let k=Nt.get(A).programs;k!==void 0&&(k.forEach(function(J){nt.releaseProgram(J)}),A.isShaderMaterial&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,J,Y,Z,_t){k===null&&(k=He);let Tt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,xt=r0(A,k,J,Y,Z);gt.setMaterial(Y,Tt);let bt=J.index,Rt=1;if(Y.wireframe===!0){if(bt=K.getWireframeAttribute(J),bt===void 0)return;Rt=2}let Ht=J.drawRange,$t=J.attributes.position,Et=Ht.start*Rt,jt=(Ht.start+Ht.count)*Rt;_t!==null&&(Et=Math.max(Et,_t.start*Rt),jt=Math.min(jt,(_t.start+_t.count)*Rt)),bt!==null?(Et=Math.max(Et,0),jt=Math.min(jt,bt.count)):$t!=null&&(Et=Math.max(Et,0),jt=Math.min(jt,$t.count));let Ge=jt-Et;if(Ge<0||Ge===1/0)return;pt.setup(Z,Y,xt,J,bt);let ye,pe=j;if(bt!==null&&(ye=E.get(bt),pe=mt,pe.setIndex(ye)),Z.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*gn()),pe.setMode(V.LINES)):pe.setMode(V.TRIANGLES);else if(Z.isLine){let on=Y.linewidth;on===void 0&&(on=1),gt.setLineWidth(on*gn()),Z.isLineSegments?pe.setMode(V.LINES):Z.isLineLoop?pe.setMode(V.LINE_LOOP):pe.setMode(V.LINE_STRIP)}else Z.isPoints?pe.setMode(V.POINTS):Z.isSprite&&pe.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let on=Z._multiDrawStarts,At=Z._multiDrawCounts,xn=Z._multiDrawCount,re=bt?E.get(bt).bytesPerElement:1,_s=Nt.get(Y).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)_s.setValue(V,"_gl_DrawID",ln),pe.render(on[ln]/re,At[ln])}else if(Z.isInstancedMesh)pe.renderInstances(Et,Ge,Z.count);else if(J.isInstancedBufferGeometry){let on=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,At=Math.min(J.instanceCount,on);pe.renderInstances(Et,Ge,At)}else pe.render(Et,Ge)};function cd(A,k,J,Y){I!==null&&A.isNodeMaterial&&I.setObject(Y,A),Ne===!0&&$.setState(A,J,!1),A.transparent===!0&&A.side===_e&&A.forceSinglePass===!1?(A.side=nn,A.needsUpdate=!0,oa(A,k,Y),A.side=fi,A.needsUpdate=!0,oa(A,k,Y),A.side=_e):oa(A,k,Y)}this.compile=function(A,k,J=null){J===null&&(J=A),I!==null&&I.renderStart(A,k,J),M=Q.get(J),M.init(k),b.push(M),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),an=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,an),Ne===!0&&$.setGlobalState(this.clippingPlanes,k),I!==null&&ut.render(M.state.shadowsArray,J,k);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){let xt=_t[Tt];cd(xt,J,k,Z),Y.add(xt)}else cd(_t,J,k,Z),Y.add(_t)}),M=b.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(A,k,J=null){let Y=this.compile(A,k,J);return new Promise(Z=>{function _t(){if(Y.forEach(function(Tt){let bt=Nt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&Y.delete(Tt)}),Y.size===0){Z(A);return}setTimeout(_t,10)}ve.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let xh=null;function i0(A){xh&&xh(A)}function hd(){xs.stop()}function ud(){xs.start()}let xs=new vm;xs.setAnimationLoop(i0),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(A){xh=A,ht.setAnimationLoop(A),A===null?xs.stop():xs.start()},ht.addEventListener("sessionstart",hd),ht.addEventListener("sessionend",ud),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,k);let J=ht.enabled===!0&&ht.isPresenting===!0,Y=C!==null&&(H===null||J)&&C.begin(T,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(k),k=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,k,H),M=Q.get(A,b.length),M.init(k),M.state.textureUnits=Bt.getTextureUnits(),b.push(M),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ae.setFromArrayCamera(k):Gt.setFromProjectionMatrix(fe,Yn,k.reversedDepth),an=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,an),w=ft.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&_h(Tt,k,-1/0,T.sortObjects)}_h(A,k,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&w.sort(Lt,Ee),An=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,An&&U.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&$.beginShadows();let Z=M.state.shadowsArray;if(ut.render(Z,A,k),Ne===!0&&$.endShadows(),(Y&&C.hasRenderPass())===!1){let Tt=w.opaque,xt=w.transmissive;if(M.setupLights(),k.isArrayCamera){let bt=k.cameras;if(xt.length>0)for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let $t=bt[Rt];dd(Tt,xt,A,$t)}An&&U.render(A);for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let $t=bt[Rt];fd(w,A,$t,$t.viewport)}}else xt.length>0&&dd(Tt,xt,A,k),An&&U.render(A),fd(w,A,k)}H!==null&&z===0&&(Bt.updateMultisampleRenderTarget(H),Bt.updateRenderTargetMipmap(H)),Y&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,k),pt.resetDefaultState(),G=-1,B=null,b.pop(),b.length>0?(M=b[b.length-1],Bt.setTextureUnits(M.state.textureUnits),Ne===!0&&$.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function _h(A,k,J,Y){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Tt=k.isArrayCamera?Ae:Gt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){Y&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let xt=at.update(A),bt=A.material;bt.visible&&w.push(A,xt,bt,J,be.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=k.isArrayCamera?Ae:Gt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let xt=at.update(A),bt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),be.copy(xt.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(bt)){let Rt=xt.groups;for(let Ht=0,$t=Rt.length;Ht<$t;Ht++){let Et=Rt[Ht],jt=bt[Et.materialIndex];jt&&jt.visible&&w.push(A,xt,jt,J,be.z,Et,k)}}else bt.visible&&w.push(A,xt,bt,J,be.z,null,k)}}}let _t=A.children;for(let Tt=0,xt=_t.length;Tt<xt;Tt++)_h(_t[Tt],k,J,Y)}function fd(A,k,J,Y){let{opaque:Z,transmissive:_t,transparent:Tt}=A;M.setupLightsView(J),Ne===!0&&$.setGlobalState(T.clippingPlanes,J),Y&&gt.viewport(X.copy(Y)),Z.length>0&&No(Z,k,J),_t.length>0&&No(_t,k,J),Tt.length>0&&No(Tt,k,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function dd(A,k,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Et=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Be(1,1,{generateMipmaps:!0,type:Et?Ye:Pn,minFilter:In,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let _t=M.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||X;_t.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),bt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(_t),T.getClearColor(q),it=T.getClearAlpha(),it<1&&T.setClearColor(16777215,.5),T.clear(),An&&U.render(J);let Ht=T.toneMapping;T.toneMapping=Zn;let $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),Ne===!0&&$.setGlobalState(T.clippingPlanes,Y),No(A,J,Y),Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let jt=0,Ge=k.length;jt<Ge;jt++){let ye=k[jt],{object:pe,geometry:on,material:At,group:xn}=ye;if(At.side===_e&&pe.layers.test(Y.layers)){let re=At.side;At.side=nn,At.needsUpdate=!0,pd(pe,J,Y,on,At,xn),At.side=re,At.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t))}T.setRenderTarget(xt,bt,Rt),T.setClearColor(q,it),$t!==void 0&&(Y.viewport=$t),T.toneMapping=Ht}function No(A,k,J){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,_t=A.length;Z<_t;Z++){let Tt=A[Z],{object:xt,geometry:bt,group:Rt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&Y!==null&&(Ht=Y),xt.layers.test(J.layers)&&pd(xt,k,J,bt,Ht,Rt)}}function pd(A,k,J,Y,Z,_t){I!==null&&Z.isNodeMaterial&&I.setObject(A,Z),A.onBeforeRender(T,k,J,Y,Z,_t),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(T,k,J,Y,A,_t),Z.transparent===!0&&Z.side===_e&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,T.renderBufferDirect(J,k,Y,Z,A,_t),Z.side=fi,Z.needsUpdate=!0,T.renderBufferDirect(J,k,Y,Z,A,_t),Z.side=_e):T.renderBufferDirect(J,k,Y,Z,A,_t),A.onAfterRender(T,k,J,Y,Z,_t)}function md(A){let k=0;for(let J of A)J.texture!==null&&k++;return k}function oa(A,k,J){k.isScene!==!0&&(k=He);let Y=Nt.get(A),Z=M.state.lights,_t=M.state.shadowsArray,Tt=Z.state.version,xt=nt.getParameters(A,Z.state,_t,k,J,M.state.lightProbeGridArray),bt=nt.getProgramCacheKey(xt),Rt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=N.get(A.envMap||Y.environment,Ht),Y.envMapRotation=Y.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",le),Rt=new Map,Y.programs=Rt,Y.programVariants=new Map);let $t=Rt.get(bt);if($t!==void 0){if(Y.currentProgram===$t&&Y.lightsStateVersion===Tt)return xd(A,xt),$t}else xt.uniforms=nt.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,J,xt),A.onBeforeCompile(xt,T),$t=nt.acquireProgram(xt,bt),Rt.set(bt,$t),Y.uniforms=xt.uniforms;let Et=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=$.uniform),xd(A,xt),Y.needsLights=o0(A),Y.lightsStateVersion=Tt,Y.needsLights&&(Et.ambientLightColor.value=Z.state.ambient,Et.lightProbe.value=Z.state.probe,Et.sunLights.value=Z.state.sun,Et.sunLightShadows.value=Z.state.sunShadow,Et.directionalLights.value=Z.state.directional,Et.directionalLightShadows.value=Z.state.directionalShadow,Et.spotLights.value=Z.state.spot,Et.spotLightShadows.value=Z.state.spotShadow,Et.rectAreaLights.value=Z.state.rectArea,Et.ltc_1.value=Z.state.rectAreaLTC1,Et.ltc_2.value=Z.state.rectAreaLTC2,Et.pointLights.value=Z.state.point,Et.pointLightShadows.value=Z.state.pointShadow,Et.hemisphereLights.value=Z.state.hemi,Et.sunShadowMatrix.value=Z.state.sunShadowMatrix,Et.sunShadowCascade.value=Z.state.sunShadowCascade,Et.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Et.spotLightMatrix.value=Z.state.spotLightMatrix,Et.spotLightMap.value=Z.state.spotLightMap,Et.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=md(M.state.lightProbeGridArray),Y.currentProgram=$t,Y.uniformsList=null,$t}function s0(A,k,J,Y,Z){let _t=Nt.get(A),Tt=_t.currentProgram.id+","+Y+","+Z,xt=_t.programVariants.get(Tt);return xt===void 0?(xt=oa(A,k,J),_t.programVariants.set(Tt,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=Y,_t.toneMapping=Z),xt}function gd(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Hr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function xd(A,k){let J=Nt.get(A);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function r0(A,k,J,Y,Z){k.isScene!==!0&&(k=He),Bt.resetTextureUnits();let _t=k.fog,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,xt=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Yt.workingColorSpace,bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Rt=N.get(Y.envMap||Tt,bt),Ht=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$t=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,Ge=!!J.morphAttributes.color,ye=Zn;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ye=T.toneMapping);let pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,on=pe!==void 0?pe.length:0,At=Nt.get(Y),xn=M.state.lights;if(Ne===!0&&(an===!0||A!==B)){let Ce=A===B&&Y.id===G;$.setState(Y,A,Ce)}let re=!1,_s=!1;Y.version===At.__version?At.needsLights&&At.lightsStateVersion!==xn.state.version||Z.isBatchedMesh&&At.batching===!1||!Z.isBatchedMesh&&At.batching===!0||Z.isBatchedMesh&&At.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&At.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&At.instancing===!1||!Z.isInstancedMesh&&At.instancing===!0||Z.isSkinnedMesh&&At.skinning===!1||!Z.isSkinnedMesh&&At.skinning===!0||Z.isInstancedMesh&&At.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&At.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&At.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&At.instancingMorph===!1&&Z.morphTexture!==null||At.envMap!==Rt||Y.fog===!0&&At.fog!==_t||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==$.numPlanes||At.numIntersection!==$.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==$t||At.morphTargets!==Et||At.morphNormals!==jt||At.morphColors!==Ge||At.morphTargetsCount!==on||At.numLightProbeGrids!==md(M.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==xt||At.toneMapping!==ye)&&(_s=!0):(re=!0,At.__version=Y.version);let ln=At.currentProgram;(re===!0||_s===!0)&&(ln=_s===!0?s0(Y,k,Z,xt,ye):oa(Y,k,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,ln,At));let Do=!1,qi=!1,vs=!1,ee=ln.getUniforms(),tn=At.uniforms;if(gt.useProgram(ln.program)&&(Do=!0,qi=!0,vs=!0),Y.id!==G&&(G=Y.id,qi=!0),Do||B!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ee.setValue(V,"projectionMatrix",A.projectionMatrix),ee.setValue(V,"viewMatrix",A.matrixWorldInverse);let $e=ee.map.cameraPosition;$e!==void 0&&$e.setValue(V,En.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&ee.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ee.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,qi=!0,vs=!0)}if(At.needsLights&&(xn.state.sunShadowMap.length>0&&ee.setValue(V,"sunShadowMap",xn.state.sunShadowMap,Bt),xn.state.directionalShadowMap.length>0&&ee.setValue(V,"directionalShadowMap",xn.state.directionalShadowMap,Bt),xn.state.spotShadowMap.length>0&&ee.setValue(V,"spotShadowMap",xn.state.spotShadowMap,Bt),xn.state.pointShadowMap.length>0&&ee.setValue(V,"pointShadowMap",xn.state.pointShadowMap,Bt)),Z.isSkinnedMesh){ee.setOptional(V,Z,"bindMatrix"),ee.setOptional(V,Z,"bindMatrixInverse");let Ce=Z.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ee.setValue(V,"boneTexture",Ce.boneTexture,Bt))}Z.isBatchedMesh&&(ee.setOptional(V,Z,"batchingTexture"),ee.setValue(V,"batchingTexture",Z._matricesTexture,Bt),ee.setOptional(V,Z,"batchingIdTexture"),ee.setValue(V,"batchingIdTexture",Z._indirectTexture,Bt),ee.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ee.setValue(V,"batchingColorTexture",Z._colorsTexture,Bt));let jn=J.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&et.update(Z,J,ln),(qi||At.receiveShadow!==Z.receiveShadow)&&(At.receiveShadow=Z.receiveShadow,ee.setValue(V,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(tn.envMapIntensity.value=k.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=pS()),qi){if(ee.setValue(V,"toneMappingExposure",T.toneMappingExposure),At.needsLights&&a0(tn,vs),_t&&Y.fog===!0&&rt.refreshFogUniforms(tn,_t),rt.refreshMaterialUniforms(tn,Y,lt,St,M.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Ce=y,$e=0;for(let Mi of M.state.lightProbeGridArray)Mi.texture!==null&&(Ce.textures[$e]=Mi.texture,Ce.min[$e]=Mi.boundingBox.min,Ce.max[$e]=Mi.boundingBox.max,Ce.resolution[$e]=Mi.resolution,$e++);for(let Mi in Ce)Ce[Mi].length=$e;tn.probesSH.value=Ce.textures,tn.probesMin.value=Ce.min,tn.probesMax.value=Ce.max,tn.probesResolution.value=Ce.resolution}Hr.upload(V,gd(At),tn,Bt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hr.upload(V,gd(At),tn,Bt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ee.setValue(V,"center",Z.center),ee.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ee.setValue(V,"normalMatrix",Z.normalMatrix),ee.setValue(V,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ce=Y.uniformsGroups;for(let $e=0,Mi=Ce.length;$e<Mi;$e++){let vd=Ce[$e];Pt.update(vd,ln),Pt.bind(vd,ln)}}return ln}function a0(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function o0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,k,J){let Y=Nt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=k,Nt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let J=Nt.get(A);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,J=0){H=A,O=k,z=J;let Y=null,Z=!1,_t=!1;if(A){let xt=Nt.get(A);if(xt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(V.FRAMEBUFFER,xt.__webglFramebuffer),X.copy(A.viewport),tt.copy(A.scissor),ot=A.scissorTest,gt.viewport(X),gt.scissor(tt),gt.setScissorTest(ot),G=-1;return}else if(xt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Bt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&Nt.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let bt=A.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(_t=!0);let Rt=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Rt[k])?Y=Rt[k][J]:Y=Rt[k],Z=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?Y=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Rt)?Y=Rt[J]:Y=Rt,X.copy(A.viewport),tt.copy(A.scissor),ot=A.scissorTest}else X.copy(Ft).multiplyScalar(lt).floor(),tt.copy(se).multiplyScalar(lt).floor(),ot=ie;if(J!==0&&(Y=D),gt.bindFramebuffer(V.FRAMEBUFFER,Y)&&gt.drawBuffers(A,Y),gt.viewport(X),gt.scissor(tt),gt.setScissorTest(ot),Z){let xt=Nt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,J)}else if(_t){let xt=k;for(let bt=0;bt<A.textures.length;bt++){let Rt=Nt.get(A.textures[bt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,J,xt)}}else if(A!==null&&J!==0){let xt=Nt.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,J)}G=-1};function _d(A){let k=Nt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=oe.textureFormatReadable(A.format),k.__typeReadable=oe.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,J,Y,Z,_t,Tt,xt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt){gt.bindFramebuffer(V.FRAMEBUFFER,bt);try{let Rt=A.textures[xt],Ht=Rt.format,$t=Rt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Et=_d(Rt);if(Et.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Y&&J>=0&&J<=A.height-Z&&V.readPixels(k,J,Y,Z,dt.convert(Ht),dt.convert($t),_t)}finally{let Rt=H!==null?Nt.get(H).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,k,J,Y,Z,_t,Tt,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt)if(k>=0&&k<=A.width-Y&&J>=0&&J<=A.height-Z){gt.bindFramebuffer(V.FRAMEBUFFER,bt);let Rt=A.textures[xt],Ht=Rt.format,$t=Rt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+xt);let Et=_d(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(k,J,Y,Z,dt.convert(Ht),dt.convert($t),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ge=H!==null?Nt.get(H).__webglFramebuffer:null;gt.bindFramebuffer(V.FRAMEBUFFER,Ge);let ye=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Wp(V,ye,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(jt),V.deleteSync(ye),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(A.image.width*Y),_t=Math.floor(A.image.height*Y),Tt=k!==null?k.x:0,xt=k!==null?k.y:0;Bt.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Tt,xt,Z,_t),gt.unbindTexture()},this.copyTextureToTexture=function(A,k,J=null,Y=null,Z=0,_t=0){let Tt,xt,bt,Rt,Ht,$t,Et,jt,Ge,ye=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(J!==null)Tt=J.max.x-J.min.x,xt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Rt=J.min.x,Ht=J.min.y,$t=J.isBox3?J.min.z:0;else{let ee=Math.pow(2,-Z);Tt=Math.floor(ye.width*ee),xt=Math.floor(ye.height*ee),A.isDataArrayTexture?bt=ye.depth:A.isData3DTexture?bt=Math.floor(ye.depth*ee):bt=1,Rt=0,Ht=0,$t=0}Y!==null?(Et=Y.x,jt=Y.y,Ge=Y.z):(Et=0,jt=0,Ge=0);let pe=dt.convert(k.format),on=dt.convert(k.type),At;k.isData3DTexture?(Bt.setTexture3D(k,0),At=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Bt.setTexture2DArray(k,0),At=V.TEXTURE_2D_ARRAY):(Bt.setTexture2D(k,0),At=V.TEXTURE_2D),gt.activeTexture(V.TEXTURE0),gt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),gt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),gt.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let xn=gt.getParameter(V.UNPACK_ROW_LENGTH),re=gt.getParameter(V.UNPACK_IMAGE_HEIGHT),_s=gt.getParameter(V.UNPACK_SKIP_PIXELS),ln=gt.getParameter(V.UNPACK_SKIP_ROWS),Do=gt.getParameter(V.UNPACK_SKIP_IMAGES);gt.pixelStorei(V.UNPACK_ROW_LENGTH,ye.width),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ye.height),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(V.UNPACK_SKIP_ROWS,Ht),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,$t);let qi=A.isDataArrayTexture||A.isData3DTexture,vs=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ee=Nt.get(A),tn=Nt.get(k),jn=Nt.get(ee.__renderTarget),Ce=Nt.get(tn.__renderTarget);gt.bindFramebuffer(V.READ_FRAMEBUFFER,jn.__webglFramebuffer),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let $e=0;$e<bt;$e++)qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,Z,$t+$e),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(k).__webglTexture,_t,Ge+$e)),V.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,Et,jt,Et+Tt,jt+xt,V.DEPTH_BUFFER_BIT,V.NEAREST);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Nt.has(A)){let ee=Nt.get(A),tn=Nt.get(k);gt.bindFramebuffer(V.READ_FRAMEBUFFER,R),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let jn=0;jn<bt;jn++)qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.__webglTexture,Z,$t+jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ee.__webglTexture,Z),vs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,_t,Ge+jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,_t),Z!==0?V.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,Et,jt,Et+Tt,jt+xt,V.COLOR_BUFFER_BIT,V.NEAREST):vs?V.copyTexSubImage3D(At,_t,Et,jt,Ge+jn,Rt,Ht,Tt,xt):V.copyTexSubImage2D(At,_t,Et,jt,Rt,Ht,Tt,xt);gt.bindFramebuffer(V.READ_FRAMEBUFFER,null),gt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else vs?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(At,_t,Et,jt,Ge,Tt,xt,bt,pe,on,ye.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(At,_t,Et,jt,Ge,Tt,xt,bt,pe,ye.data):V.texSubImage3D(At,_t,Et,jt,Ge,Tt,xt,bt,pe,on,ye):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Et,jt,Tt,xt,pe,on,ye.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Et,jt,ye.width,ye.height,pe,ye.data):V.texSubImage2D(V.TEXTURE_2D,_t,Et,jt,Tt,xt,pe,on,ye);gt.pixelStorei(V.UNPACK_ROW_LENGTH,xn),gt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,re),gt.pixelStorei(V.UNPACK_SKIP_PIXELS,_s),gt.pixelStorei(V.UNPACK_SKIP_ROWS,ln),gt.pixelStorei(V.UNPACK_SKIP_IMAGES,Do),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){O=0,z=0,H=null,gt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Rc=class{constructor(t,e){this.d=t,this.n=t.n,this.ds=t.ds,this.length=t.length;for(let o of["x","z","y","k","hw","wl","wr","yl","yr","c","line"])this[o]=Float32Array.from(t[o]);let n=this.n,s=this.tx=new Float32Array(n),r=this.tz=new Float32Array(n),a=this.g=new Float32Array(n);for(let o=0;o<n;o++){let c=(o+n-1)%n,l=(o+1)%n,h=this.x[l]-this.x[c],u=this.z[l]-this.z[c],d=Math.hypot(h,u);s[o]=h/d,r[o]=u/d,a[o]=(this.y[l]-this.y[c])/d}this.t=t.terrain,this.hgt=new Float32Array(e.length);for(let o=0;o<e.length;o++)this.hgt[o]=e[o]/100-60;this.out={i:0,f:0,s:0,u:0},this.sf={y:0,type:0,edge:0,slope:0}}wrap(t){return(t%this.n+this.n)%this.n}at(t,e){let n=e/this.ds,s=Math.floor(n),r=n-s,a=t[this.wrap(s)];return a+(t[this.wrap(s+1)]-a)*r}pos(t,e,n={}){let s=t/this.ds,r=Math.floor(s),a=s-r,o=this.wrap(r),c=this.wrap(r+1),l=this.tx[o]+(this.tx[c]-this.tx[o])*a,h=this.tz[o]+(this.tz[c]-this.tz[o])*a,u=Math.hypot(l,h);return l/=u,h/=u,n.x=this.x[o]+(this.x[c]-this.x[o])*a+h*e,n.z=this.z[o]+(this.z[c]-this.z[o])*a-l*e,n.tx=l,n.tz=h,n.y=this.surface(t,e).y,n}locate(t,e,n=-1,s=this.out){let r=this.n,a=1e18,o=0,c=n<0?0:n-14,l=n<0?r:n+15;for(let M=c;M<l;M++){let x=this.wrap(M),b=this.x[x]-t,C=this.z[x]-e,T=b*b+C*C;T<a&&(a=T,o=x)}let h=(t-this.x[o])*this.tx[o]+(e-this.z[o])*this.tz[o],u=o;h<0&&(u=this.wrap(o-1));let d=this.wrap(u+1),f=this.x[d]-this.x[u],p=this.z[d]-this.z[u],_=f*f+p*p,g=Math.max(0,Math.min(1,((t-this.x[u])*f+(e-this.z[u])*p)/_)),m=this.x[u]+f*g,v=this.z[u]+p*g,S=this.tx[u]+(this.tx[d]-this.tx[u])*g,y=this.tz[u]+(this.tz[d]-this.tz[u])*g,w=Math.hypot(S,y);return s.i=u,s.f=g,s.s=(u+g)*this.ds,s.u=((t-m)*y-(e-v)*S)/w,s}surface(t,e,n=this.sf){let s=t/this.ds,r=Math.floor(s),a=s-r,o=this.wrap(r),c=this.wrap(r+1),l=w=>w[o]+(w[c]-w[o])*a,h=l(this.hw),u=l(this.y),d=l(this.c),f=Math.abs(e),p=e>0;if(n.edge=f-h,f<=h)return n.y=u+d*e,n.type=0,n.slope=d,n;let _=l(p?this.wl:this.wr),g=l(p?this.yl:this.yr),m=u+d*(p?h:-h),v=Math.min(1.2,(f-h)/Math.max(.3,_-h));n.y=m+(g-m)*v,n.slope=(g-m)/Math.max(.3,_-h)*(p?1:-1);let S=p?this.d.kl:this.d.kr,y=p?this.d.sl:this.d.sr;return n.edge<1&&(S[o]||S[c])?(n.type=1,n):(n.type=y[0][o]>0&&f>=y[0][o]-.5&&f<=y[1][o]+1?3:2,n)}ground(t,e){let n=this.t,s=Math.max(0,Math.min(n.nx-1.001,(t-n.x0)/n.cell)),r=Math.max(0,Math.min(n.nz-1.001,(e-n.z0)/n.cell)),a=s|0,o=r|0,c=s-a,l=r-o,h=this.hgt,u=o*n.nx+a;return(h[u]*(1-c)+h[u+1]*c)*(1-l)+(h[u+n.nx]*(1-c)+h[u+n.nx+1]*c)*l}section(t){return this.d.names[this.d.sec[this.wrap(Math.floor(t/this.ds))]]}};var mn={mass:1390,iz:2150,a:1.33,b:1.49,h:.44,mu:1.56,muR:1.72,Bf:13.5,Br:16.5,C:1.42,cla:3.3,cda:1.24,power:462e3,redline:7600,idle:1100,brake:27e3,bias:.66,rate:1,lockK:1,tail:.16,help:1,gears:[23.5,34,45.5,58,71.5,85.5]},ri=Object.freeze({...mn,gears:Object.freeze([...mn.gears])}),gi=9.81,pn=(i,t,e)=>i<t?t:i>e?e:i,Zu=1/240,mS=[1,.97,.6,.5],gS=[0,.1,1.5,6.5],xi=class{constructor(t,e=mn){this.S=e,this.t=t,this.loc={i:0,f:0,s:0,u:0},this.sf={y:0,type:0,edge:0,slope:0},this.P={},this.lp={i:0,f:0,s:0,u:0},this.input={steer:0,throttle:0,brake:0,hand:0},this.auto=!0,this.wheels=[0,1,2,3].map(()=>({y:0,type:0,slip:0})),this.place(0,0)}place(t,e=0){let n=this.t,s=n.length;t=(t%s+s)%s;let r=n.pos(t,e,this.P);this.x=r.x,this.z=r.z,this.y=r.y,this.yaw=Math.atan2(r.tx,r.tz),this.vx=this.vy=this.r=this.vh=0,this.steer=0,this.sIn=0,this.ax=this.ay=0,this.gear=1,this.rpm=this.S.idle,this.cut=0,this.pitch=Math.atan(n.at(n.g,t)),this.roll=0,this.pv=this.rv=0,this.load=1,this.hit=0,this.air=0,this.acc=0,this.slipF=this.slipR=0,this.spin=0,this.lock=0,this.wheelA=0,this.shiftT=0,this.rev=!1,this.scrape=0,this.lean=this.dive=0,this.yg0=void 0,this.vgs=0,n.locate(this.x,this.z,-1,this.loc)}get speed(){return Math.hypot(this.vx,this.vy)}get kmh(){return this.vx*3.6}step(t){this.tAcc=(this.tAcc||0)+Math.min(t,.1);let e=0;for(;this.tAcc>=Zu&&e<30;)this.sub(Zu),this.tAcc-=Zu,e++}sub(t){let e=this.S,n=this.t,s=this.input,r=e.mass,a=e.a+e.b,{vx:o,vy:c,r:l}=this,h=Math.hypot(o,c),u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=0,p=0,_=0,g=0,m=0,v=0,S=0;for(let rt=0;rt<4;rt++){let ft=rt<2?e.a:-e.b,Q=rt&1?-.82:.82,$=this.wheels[rt],ut=n.locate(this.x+u*ft+d*Q,this.z+d*ft-u*Q,this.loc.i,this.lp),U=n.surface(ut.s,ut.u,this.sf);$.y=U.y+(U.type===1?.045*Math.min(1,U.edge*4)*(1-.5*((ut.s*1.6|0)&1)):U.type>1?.025*Math.sin(ut.s*2.1+rt)+.018*Math.sin(ut.s*5.3+rt*2):0),$.type=U.type,$.s=ut.s,$.u=ut.u;let et=mS[U.type];_+=gS[U.type]*.25,rt<2?(f+=et*.5,g+=$.y*.5):(p+=et*.5,m+=$.y*.5),rt&1?S+=$.y*.5:v+=$.y*.5}let y=(g*e.b+m*e.a)/a,w=(y-(this.yg0??y))/t;this.yg0=y,this.vgs=(this.vgs??0)+(pn(w,-20,20)-(this.vgs??0))*.2;let M=.5*1.2*e.cla*h*h,x=pn(260*(y-this.y)+24*(this.vgs-this.vh),-gi-M/r,32);this.vh+=x*t,this.y+=this.vh*t,this.y<y-.09&&(this.y=y-.09,this.vh=Math.max(this.vh,this.vgs)),this.load+=(pn((gi+x)/gi,-M/r/gi,2.2)-this.load)*Math.min(1,t*22),this.air=this.y-y>.06?this.air+t:0;let b=Math.atan2(g-m,a),C=Math.atan2(v-S,1.64);this.pv+=((b-this.pitch)*420-this.pv*34)*t,this.pitch+=this.pv*t,this.rv+=((C-this.roll)*420-this.rv*34)*t,this.roll+=this.rv*t;let T=e.mu*(gi*r+.5*1.2*e.cla*h*h)/r,L=pn(a*T/Math.max(h*h,20)+.125,.05,.56),I=pn(s.steer,-1,1)*L*e.lockK,D=h>6?Math.atan2(c,Math.abs(o)):0,R=Math.abs(D)>.05?(D-Math.sign(D)*.05)*.75*e.help:0,F=I*R<0&&Math.abs(I)>.01?Math.sign(I)*Math.max(Math.abs(I)*.25,Math.abs(I)-Math.abs(R)):I+R;this.steer+=pn(F-this.steer,-t*3.4*e.rate,t*3.4*e.rate),this.steer=pn(this.steer,-.6,.6);let O=Math.max(0,r*gi*this.load+M),z=pn(this.ax,-18,14)*r*e.h/a,H=Math.max(80,O*e.b/a*.985-z),G=Math.max(80,O*e.a/a*1.015+z),B=e.gears[this.gear-1],X=Math.abs(o);this.cut=Math.max(0,this.cut-t),this.shiftT=Math.max(0,this.shiftT-t);let tt=X/B*e.redline,ot=s.throttle*3600*pn(1-X/13,0,1);tt=Math.max(e.idle+ot,tt),this.rpm+=(tt-this.rpm)*Math.min(1,t*26),this.auto&&!this.rev&&(this.shiftT<=0&&this.gear<6&&X>B*.975?this.shift(1):this.shiftT<=0&&this.gear>1&&X<e.gears[this.gear-2]*(s.brake>.1?.84:s.throttle>.8?.8:.66)&&this.shift(-1));let q=pn(this.rpm/e.redline,.12,1.03),it=Math.max(0,q*(1.9-.9*q*q)*(q>1?.2:1)),ct=0;this.rev?ct=-s.brake*5200*(o>-9?1:0):this.cut<=0&&(ct=s.throttle*e.power*Math.min(1,it)/Math.max(X,13.5)),s.throttle<.05&&!this.rev&&(ct-=Math.sign(o)*Math.min(X*300,1500+500*(7-this.gear)*q)),!this.rev&&s.brake>.5&&Math.abs(o)<.6&&s.throttle<.1?(this.stopT=(this.stopT||0)+t,this.stopT>.35&&(this.rev=!0)):this.rev||(this.stopT=0),this.rev&&(s.throttle>.1||o>1.5)&&(this.rev=!1,this.gear=1,this.stopT=0);let St=Math.max(Math.abs(o),4),lt=o<-.5?-1:1,Lt=this.steer*lt-Math.atan2(c+l*e.a,St),Ee=-Math.atan2(c-l*e.b,St),Ft=e.mu*f*(1-12e-6*Math.max(0,H-7e3)),se=e.muR*p*(1-12e-6*Math.max(0,G-7e3)),ie=Ft*H,Gt=se*G,Ae=this.rev?s.throttle>.1?.5:0:s.brake,Ne=Ae*e.brake*e.bias*(1+M/(r*gi)*.8),an=Ae*e.brake*(1-e.bias)*(1+M/(r*gi)*.8),fe=Math.abs(o)<.15?0:Math.sign(o),En=this.rev?0:Math.abs(pn(s.steer,-1,1)),be=-fe*Math.min(Ne,ie*(.96-.34*En)),He=ct-fe*Math.min(an,Gt*.9);this.lock=Ae>.9&&Ne>ie*.96?1:0;let An=Math.max(Math.abs(pn(s.steer,-1,1)),Math.min(1,Math.abs(l)*h/T)),gn=Gt*(s.hand?.99:.93-.38*An*e.help);this.spin=Math.max(0,Math.abs(He)/Math.max(1,Gt)-.93),He=pn(He,-gn,gn),s.hand&&fe&&(He=-fe*Gt*.75);let V=(rt,ft)=>Math.sin(e.C*Math.atan(rt*ft)),Rn=Math.sqrt(Math.max(.08,1-(be/ie)**2)),ve=Math.sqrt(Math.max(.06,1-(He/Gt)**2))*(s.hand?.55:1)*(1-e.tail*Ae*En),oe=ie*Rn*V(e.Bf,Lt),gt=Gt*ve*V(e.Br,Ee);this.slipF=Math.abs(Lt)*e.Bf/1.9,this.slipR=Math.abs(Ee)*e.Br/1.9+this.spin*1.5;let Re=Math.cos(this.steer),Nt=Math.sin(this.steer),Bt=-gi*Math.sin(this.pitch),N=-gi*Math.sin(this.roll),E=.5*1.2*e.cda*o*Math.abs(o)+Math.sign(o)*(h>.3?190+_*r*Math.min(1,h/5):0),K=this.scrape,at=(He+be*Re-oe*Nt-E)/r+Bt,nt=(oe*Re+gt+be*Nt)/r+N;if(h<.4&&s.throttle<.02&&!this.rev&&(at=-o*8,nt=-c*8),this.ax+=((He+be-E)/r-this.ax)*Math.min(1,t*12),this.ay+=((oe+gt)/r-this.ay)*Math.min(1,t*12),o+=(at+c*l)*t,c+=(nt-o*l)*t,l+=((e.a*(oe*Re+be*Nt)-e.b*gt)/e.iz-l*(.5+(h<3?4:0)))*t,h<3&&(c*=1-5*t),h>7&&o>0&&!s.hand){let rt=Math.abs(D)-(.075+.04*Ae*En),ft=T*Math.min(1,p+.1)/h*1.12;if(rt>0){let Q=l;l+=Math.sign(D)*Math.min(rt,.5)*34*e.help*t,s.steer*l<0&&s.steer*Q>=0&&(l=0)}Math.abs(l)>ft&&(l+=(Math.sign(l)*ft-l)*Math.min(1,t*9))}this.yaw+=l*t,this.x+=(u*o+d*c)*t,this.z+=(d*o-u*c)*t,this.vx=o,this.vy=c,this.r=l,this.wheelA+=o*t/.335,this.dive+=(this.ax*-.0022-this.dive)*Math.min(1,t*9),this.lean+=(this.ay*.0026-this.lean)*Math.min(1,t*9),this.walls(t),n.locate(this.x,this.z,this.loc.i,this.loc)}shift(t){let e=pn(this.gear+t,1,6);e!==this.gear&&(t<0&&Math.abs(this.vx)>this.S.gears[e-1]*1.03||(this.gear=e,this.cut=t>0?.055:.02,this.shiftT=t>0?.22:.12,this.shifted=t))}walls(t){let e=this.t;this.scrape=Math.max(0,this.scrape-t*5);for(let n=0;n<4;n++){let s=n<2?2.38:-2.38,r=n&1?-.93:.93,a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=a*s+o*r,l=o*s-a*r,h=e.locate(this.x+c,this.z+l,this.loc.i,this.lp),u=h.u>0,d=(u?e.at(e.wl,h.s):e.at(e.wr,h.s))-.08,f=Math.abs(h.u)-d;if(f<=0)continue;let p=h.i,_=u?e.wl:e.wr,g=(_[e.wrap(p+2)]-_[e.wrap(p-2)])/(4*e.ds)*(u?1:-1),m=e.tx[p],v=e.tz[p],S=-v,y=m;u||(S=v,y=-m);let w=m+v*g,M=v-m*g,x=Math.hypot(w,M);w/=x,M/=x;let b=M,C=-w;b*S+C*y<0&&(b=-b,C=-C),this.x+=b*f,this.z+=C*f;let T=a*this.vx+o*this.vy,L=o*this.vx-a*this.vy,I=T+this.r*l,D=L-this.r*c,R=I*b+D*C;if(R>=0)continue;let F=c*C-l*b,O=-1.18*R/(1+F*F*this.S.mass/this.S.iz),z=T*w+L*M,H=Math.min(Math.abs(z),O*.16)*Math.sign(z);T+=b*O-w*H,L+=C*O-M*H;let G=this.r,B=.12+Math.max(0,-R-6)*.11;this.r-=F*O*this.S.mass/this.S.iz*.8,this.r=pn(this.r,Math.min(G,-B),Math.max(G,B)),this.r=pn(this.r,-2.2,2.2);let X=Math.atan2(Math.sin(Math.atan2(w,M)-this.yaw),Math.cos(Math.atan2(w,M)-this.yaw));-R<9&&Math.abs(X)<.6&&(this.yaw+=X*Math.min(1,t*2.5)),this.vx=a*T+o*L,this.vy=o*T-a*L,this.hit=Math.max(this.hit,-R),this.scrape=1,this.hitSide=u?1:-1}}};var Wr=class{constructor(t,e=.84,n=mn){this.t=t,this.pace=e,this.spec=n,this.v=this.profile(t.line),this.x=new Float32Array(t.n),this.z=new Float32Array(t.n);for(let s=0;s<t.n;s++)this.x[s]=t.x[s]+t.tz[s]*t.line[s],this.z[s]=t.z[s]-t.tx[s]*t.line[s]}profile(t){let e=this.t,n=e.n,s=this.spec,r=this.pace,a=new Float32Array(n),o=new Float32Array(n),c=new Float32Array(n),l=new Float32Array(n);for(let h=0;h<n;h++)a[h]=e.x[h]+e.tz[h]*t[h],o[h]=e.z[h]-e.tx[h]*t[h];for(let h=0;h<n;h++){let u=0;for(let d=-3;d<=3;d++)u+=(e.g[(h+d+1+n)%n]-e.g[(h+d-1+n)%n])/(2*e.ds)/7;l[h]=u}for(let h=0;h<n;h++){let u=(h-6+n)%n,d=(h+6)%n,f=a[u],p=o[u],_=a[h],g=o[h],m=a[d],v=o[d],S=Math.abs((_-f)*(v-p)-(m-f)*(g-p)),y=2*S/(Math.hypot(_-f,g-p)*Math.hypot(m-_,v-g)*Math.hypot(m-f,v-p)+1e-6),w=l[h];for(let b=-5;b<=5;b++)w=Math.min(w,l[(h+b+n)%n]);let M=s.mu*.95*r,x=y-M*(w*1.15+.5*1.2*s.cla/s.mass);c[h]=x<=1e-5?90:Math.min(90,Math.sqrt(9.81*M/x))}for(let h=0;h<2;h++)for(let u=n-1;u>=0;u--){let d=(u+1)%n,f=c[d],p=(10.2+.0021*f*f+9.81*e.g[u])*r*.92;c[u]=Math.min(c[u],Math.sqrt(f*f+2*p*e.ds))}return c}drive(t){this.steerTo(t,0,this.v[this.t.wrap(Math.floor((t.loc.s+Math.max(3,t.vx)*.1)/this.t.ds))])}steerTo(t,e,n){let s=this.t,r=Math.max(3,t.vx),a=5.5+r*.24,o=s.wrap(Math.floor((t.loc.s+a)/s.ds)),c=e?Math.max(1.1-s.hw[o],Math.min(s.hw[o]-1.1,s.line[o]+e))-s.line[o]:0,l=this.x[o]+s.tz[o]*c-t.x,h=this.z[o]-s.tx[o]*c-t.z,u=Math.sin(t.yaw),d=Math.cos(t.yaw),f=l*d-h*u,p=l*u+h*d,_=f*f+p*p,g=2*f/_,m=t.S,v=m.a+m.b,S=m.mu*(9.81+.5*1.2*m.cla*r*r/m.mass),y=Math.max(.05,Math.min(.56,v*S/Math.max(r*r,20)+.125)),w=g*v+g*r*r*.0012+(g*r-t.r)*.09;t.input.steer=Math.max(-1,Math.min(1,w/y));let M=n-t.vx,x=Math.max(.12,1-Math.pow(Math.abs(t.ay)/(S*Math.min(1,t.load+.1)),3));t.input.throttle=M>0?Math.min(1,.25+M*.5)*Math.min(1,x*1.5):0,t.input.brake=M<-.5?Math.min(1,-M*.35):0,t.input.hand=0}};var sn=new W(.5,0,-.866).multiplyScalar(Math.cos(.8)).setY(Math.sin(.8)).normalize(),Ju=new vt(.5,.575,.7),Xr=Wt;Xr.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogW;
#endif`;Xr.fog_vertex=`#ifdef USE_FOG
vFogW = ( vec4( mvPosition.xyz, 0. ) * viewMatrix ).xyz;
#endif`;var xS=`vec3(${sn.x.toFixed(4)},${sn.y.toFixed(4)},${sn.z.toFixed(4)})`,$u=`vec3 hazeCol(vec3 d,vec3 c){ float s=max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),${xS}),0.); return c*mix(vec3(1.),vec3(1.22,1.10,.94),s*s*s); }
float hazeAmt(float d,float up){ float h=clamp(1.-up/900.,.25,1.); return (1.-exp(-d*h/6200.))*.96; }`;Xr.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogW; uniform float fogNear; uniform float fogFar;
`+$u+`
#endif`;Xr.fog_fragment=`#ifdef USE_FOG
{ float fd=length(vFogW); gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeCol(vFogW/max(fd,.001),fogColor),hazeAmt(fd,vFogW.y)); }
#endif`;Xr.shadowmap_pars_fragment=Xr.shadowmap_pars_fragment.replace(/if \( frustumTest \) \{/,`vec2 eF=abs(shadowCoord.xy*2.-1.); float edgeFade=1.-smoothstep(.80,.98,max(eF.x,eF.y));
 if ( frustumTest ) {`).replace(/return mix\( 1\.0, shadow, shadowIntensity \);/,"return mix( 1.0, shadow, shadowIntensity*edgeFade );");var ju="float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }",ro=`float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.1)*.25+vn(p*4.1+3.3)*.125+vn(p*8.3)*.0625; }`;function Oi(i,t,e,n={}){let s=i.onBeforeCompile,r=(i.customProgramCacheKey?.()||"")+`fade${t}_${e}_${JSON.stringify(n)}`;return i.onBeforeCompile=(a,o)=>{s?.call(i,a,o),a.fragmentShader=a.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+(a.fragmentShader.includes("float ign(")?"":ju)).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{ float fd=length(vFogW); if(ign(gl_FragCoord.xy)${n.invert?">":"<"}smoothstep(${t.toFixed(1)},${e.toFixed(1)},fd)) discard; }`)},i.customProgramCacheKey=()=>r,i}var _S=new Ps,Qu={v:8};function Zt(i,t=!0,e=!0){let n=_S.load(i.replace("../","")+"?v=20261231b");return t&&(n.colorSpace=ge),e&&(n.wrapS=n.wrapT=Bn),n.anisotropy=Qu.v,n}var te=class{constructor(t={}){this.p=[],this.nn=[],this.uv=[],this.ix=[],this.extra=t,this.ex=Object.fromEntries(Object.keys(t).map(e=>[e,[]]))}get count(){return this.p.length/3}strip(t,e,n=!1,s){let r=this.count,a=t[0].length;for(let o=0;o<t.length;o++)for(let c=0;c<a;c++){let l=t[Math.max(0,o-1)][c],h=t[Math.min(t.length-1,o+1)][c],u=t[o][Math.max(0,c-1)],d=t[o][Math.min(a-1,c+1)],f=t[o][c];this.p.push(...f);let p=h[0]-l[0],_=h[1]-l[1],g=h[2]-l[2],m=d[0]-u[0],v=d[1]-u[1],S=d[2]-u[2],y=v*g-S*_,w=S*p-m*g,M=m*_-v*p,x=(Math.hypot(y,w,M)||1)*(n?-1:1);if(this.nn.push(y/x,w/x,M/x),this.uv.push(...e(o,c)),s)for(let b in this.ex)this.ex[b].push(...s[b](o,c));else for(let b in this.ex)this.ex[b].push(...new Array(this.extra[b]).fill(0))}for(let o=0;o<t.length-1;o++)for(let c=0;c<a-1;c++){let l=r+o*a+c,h=l+a;n?this.ix.push(l,h,l+1,l+1,h,h+1):this.ix.push(l,l+1,h,l+1,h+1,h)}}quad(t,e,n,s,r=[0,0,1,0,1,1,0,1]){let a=this.count,o=e[0]-t[0],c=e[1]-t[1],l=e[2]-t[2],h=s[0]-t[0],u=s[1]-t[1],d=s[2]-t[2],f=c*d-l*u,p=l*h-o*d,_=o*u-c*h,g=Math.hypot(f,p,_)||1;for(let m of[t,e,n,s])this.p.push(...m),this.nn.push(f/g,p/g,_/g);this.uv.push(...r);for(let m in this.ex)this.ex[m].push(...new Array(4*this.extra[m]).fill(0));this.ix.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,n,s,r,a,o=0,c){let l=Math.cos(o),h=Math.sin(o),u=(y,w,M)=>[t+y*s/2*l+M*a/2*h,e+w*r,n-y*s/2*h+M*a/2*l],d=u(-1,0,1),f=u(1,0,1),p=u(1,0,-1),_=u(-1,0,-1),g=u(-1,1,1),m=u(1,1,1),v=u(1,1,-1),S=u(-1,1,-1);this.quad(d,f,m,g,c),this.quad(f,p,v,m,c),this.quad(p,_,S,v,c),this.quad(_,d,g,S,c),this.quad(g,m,v,S,c)}build(){let t=new Se;t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.nn,3)),t.setAttribute("uv",new ne(this.uv,2));for(let e in this.ex)t.setAttribute(e,new ne(this.ex[e],this.extra[e]));return t.setIndex(this.ix),t}};function as(i){let t=i*7919+13;return()=>(t=(t*16807+11)%2147483647,t/2147483647)}var os=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)},i);var qr=(i,t,e)=>i+(t-i)*e,ue=W,tf=32,vS={high:{near:125,grass:72,ribbon:420,fence:420},medium:{near:95,grass:52,ribbon:320,fence:300},low:{near:65,grass:0,ribbon:220,fence:200}},Cc=class{constructor(t,e,n,s){this.t=t,this.q=vS[n],this.qn=n,this.scene=new ts,this.scene.fog=new wa(Ju,1,2),this.bins=e,this.stats={};let r=this.scene;this.sun=new Ns(new vt(1,.93,.82),4.6),this.sun.castShadow=!0;let a=this.sun.shadow;a.mapSize.set(n==="low"?1024:2048,n==="low"?1024:2048);let o=this.shR=n==="low"?60:85;Object.assign(a.camera,{left:-o,right:o,top:o,bottom:-o,near:10,far:520}),a.bias=-4e-4,a.normalBias=.06,a.radius=1.6,r.add(this.sun,this.sun.target),r.add(new Pr(new vt(.62,.74,1),new vt(.42,.37,.24),1.55)),r.environment=s,r.environmentIntensity=.55,this.sky(),this.ribbons(),this.terrain(),this.far(),this.buildings(),this.trackside(),this.trees(),this.q.grass&&this.grass(),this.crowd(),this.letters()}sky(){let t=new Qe({side:nn,depthWrite:!1,uniforms:{t:{value:Zt("sky.jpg",!1)},h:{value:Ju}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform vec3 h; ${$u}
      void main(){ vec3 n=normalize(d); float a=atan(n.z,n.x)+${1.6441025991093934.toFixed(5)}; float u=a/6.2831853+.5; float v=acos(clamp(n.y,-1.,1.))/3.14159265; vec2 uv=vec2(u,1.-v*2048./1056.); vec3 c=pow(textureGrad(t,uv,vec2(dFdx(v)),vec2(dFdy(v))).rgb,vec3(2.2)); c=c/max(1.-c,.03); float s=max(dot(n,vec3(${sn.x},${sn.y},${sn.z})),0.);
      c+=vec3(0.)+(c*0.); c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,.84)*vec3(1.,1.02,1.02)+vec3(1.,.9,.72)*(pow(s,900.)*6.+pow(s,60.)*.25); vec3 hz=hazeCol(n,h); c=mix(c,hz,exp(-max(n.y,0.)*13.)); if(n.y<.0) c=hz; gl_FragColor=vec4(c,1.); }`});t.uniforms.t.value.generateMipmaps=!1,t.uniforms.t.value.minFilter=Me;let e=this.skyMesh=new Vt(new is(1,48,32),t);e.frustumCulled=!1,e.renderOrder=10,this.scene.add(e)}roadMat(){let t=new kn({roughness:.86,map:Zt("road.jpg")}),e={tN:Zt("road_n.jpg",!1),tDry:Zt("dry.jpg"),tGreen:Zt("green.jpg"),tSand:Zt("sand.jpg")};return t.envMapIntensity=.7,t.onBeforeCompile=n=>{for(let s in e)n.uniforms[s]={value:e[s]};n.uniforms.uLen={value:this.t.length},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aU; attribute vec3 aL; varying vec4 vU; varying vec3 vL; varying vec3 vW; varying vec3 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU; vL=aL; vW=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vU; varying vec3 vL; varying vec3 vW; uniform sampler2D tN,tDry,tGreen,tSand; uniform float uLen; float gRoad; vec2 gN; ${ro}`).replace("#include <map_fragment>",`
        float u=vU.x, hw=vU.y, S=vL.z, e=abs(u)-hw, big=fbm(vW.xz*.045), mid=fbm(vW.xz*.35), fine=vn(vW.xz*3.1); vec2 ruv=vec2(u,S)/3.1; gRoad=1.-smoothstep(-.02,.05,e+(mid-.45)*.10);
        vec3 far=vec3(.170,.172,.176), r0=texture2D(map,ruv).rgb, r=r0*.62*vec3(.93,.92,.885); r*=.86+.30*big+.10*mid; 
        float lane=exp(-pow(vL.x/1.55,2.)); float str=vn(vec2(u*3.3,S*.02))*.6+vn(vec2(u*9.,S*.05))*.4; r*=1.-lane*(.22+.16*str); r*=1.-vL.y*smoothstep(.45,.75,vn(vec2(u*2.6,S*.012)))*exp(-pow(vL.x/2.2,2.))*.42;
        float seam=abs(u+.15*sin(S*.004)); r*=1.-.35*(1.-smoothstep(.012,.03+fwidth(u),seam))*step(.35,vn(vec2(S*.02,3.)));        // paving joint
        float pt=step(.86,vn(vec2(floor(S/23.),floor((u+20.)/3.6))*17.3)); r*=1.-.13*pt; float ck=vn(vec2(u*1.4+mid*3.,S*.35)); r*=1.-.30*(1.-smoothstep(.0,.018,abs(ck-.5)))*step(.66,big+.10)*.6;        // patches and sealed cracks
        float w=fwidth(u), ln=smoothstep(.10+w,.10,abs(abs(u)-hw+.28)); float wear=.62+.38*smoothstep(.25,.6,vn(vW.xz*2.3)); r=mix(r,vec3(.74,.74,.71),ln*wear*.92);
        float sf=min(S,uLen-S); if(sf<.9){ vec2 c=floor(vec2(u,S+100.)/.45); r=mix(r,mod(c.x+c.y,2.)<.5?vec3(.8):vec3(.03),.93); }
        float gS=uLen-S; if(gS>10.&&gS<150.){ float row=mod(gS-10.,8.), sd=mod(floor((gS-10.)/8.),2.)<.5?1.:-1.; float gu=u*sd-1.9; if(gu>-1.15&&gu<1.15&&(row<.14||(row<1.5&&abs(gu)>1.02))) r=mix(r,vec3(.78),.85); }
        vec2 g1=vW.xz/3.7,g2=vW.xz/2.9; vec3 dry=texture2D(tDry,g1).rgb, grn=texture2D(tGreen,g2).rgb, snd=texture2D(tSand,vW.xz/2.3).rgb;
        vec3 v=mix(grn*vec3(.66,.66,.55),dry*vec3(.68,.655,.47),smoothstep(.34,.62,big+(mid-.5)*.5)); v*=.72+.55*mid; float dirt=(1.-smoothstep(.05,1.15+mid*1.3,e)); v=mix(v,snd*vec3(.62,.50,.37)*(.8+.4*fine),dirt*.80); float foot=1.-smoothstep(.0,.9,vU.w); v*=1.-.34*foot; 
        v=mix(v,snd*vec3(.92,.80,.60)*(.84+.22*vn(vW.xz*vec2(.9,.9)))*(1.-.10*sin(e*7.+mid*5.)*.5),smoothstep(.3,.7,vU.z+(mid-.5)*.5));
        diffuseColor.rgb*=mix(v,r,gRoad); gN=(texture2D(tN,ruv).xy*2.-1.)*gRoad+(vec2(fine,vn(vW.zx*3.3+9.))-.5)*.5*(1.-gRoad);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(1.,.84-.16*exp(-pow(vL.x/1.5,2.)),gRoad);").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN.x,0.,gN.y,0.)).xyz*.55*(1.-smoothstep(20.,90.,length(vFogW))));")},t}ribbons(){let t=this.t,e=t.n,n=t.d,s=this.road=this.roadMat(),r=[],a=new Float32Array(e),o=[],c=this.bins.v;for(let p=0;p<e;p++){let _=c[(p+4)%e]-c[p];a[p]=_<-.25?1:0}let l=a.map((p,_)=>{let g=0;for(let m=-6;m<=6;m++)g+=a[(_+m+e)%e];return g/13}),h=(p,_)=>{p=(p+e)%e;let g=t.hw[p],m=[],v=[],S=(x,b,C,T)=>{m.push([t.x[p]+t.tz[p]*x,b,t.z[p]-t.tx[p]*x]),v.push([x,g,C,T])},y=x=>{let b=x>0?t.wl[p]:t.wr[p],C=x>0?t.yl[p]:t.yr[p],T=t.y[p]+t.c[p]*g*x,L=x>0?n.sl:n.sr,I=[];for(let D of[0,.06,.15,.3,.5,.75,1]){let R=g+(b-g)*D;I.push([x*R,qr(T,C,D),L[0][p]>0&&R>=L[0][p]-1&&R<=L[1][p]+1?1:0,b-R])}return I.push([x*(b+1.6),C+0,0,1.6],[x*(b+2.6),C-3,0,2]),I},w=y(1),M=y(-1);for(let x=w.length-1;x>0;x--)S(...w[x]);for(let x of[1,.8,.5,.25,0,-.25,-.5,-.8,-1])S(x*g,t.y[p]+t.c[p]*x*g,0,9);for(let x=1;x<M.length;x++)S(...M[x]);return[m,v]};this.chunks=[];let u=new he({map:this.stripes()}),d=this.wallMat(),f=p=>["Pit Straight","Hell Corner","The Chase","Murrays Corner"].includes(n.names[n.sec[(p+e)%e]]);for(let p=0;p*tf<e;p++){let _=p*tf,g=Math.min(e,_+tf),m=new xe,v=[],S=_+g>>1,y=new ue(t.x[S%e],t.y[S%e],t.z[S%e]);for(let w of[1,4]){let M=new xe,x=new te({aU:4,aL:3}),b=[],C=[],T=[];for(let O=_;;O=Math.min(g,O+w)){let[z,H]=h(O);if(b.push(z),C.push(H),T.push(O),O>=g)break}x.strip(b,(O,z)=>[0,0],!1,{aU:(O,z)=>C[O][z],aL:(O,z)=>{let H=T[O]%e;return[C[O][z][0]-t.line[H],l[H],T[O]*t.ds]}});let L=new Vt(x.build(),s);L.receiveShadow=!0,M.add(L);let I=new te,D=1.02;for(let O of[1,-1]){let z=[],H=[],G=[],B=O>0?t.wl:t.wr,X=O>0?t.yl:t.yr;for(let ot of T){let q=ot%e,it=(St,lt)=>[t.x[q]+t.tz[q]*O*St,X[q]+lt,t.z[q]-t.tx[q]*O*St],ct=B[q];z.push([it(ct-.05,-.15),it(ct,.25),it(ct+.03,D)]),H.push([it(ct+.03,D),it(ct+.27,D)]),G.push([it(ct+.27,D),it(ct+.27,-1.2)])}let tt=O>0;for(let[ot,q]of[[z,[0,.28,1]],[H,[1,1.1]],[G,[1,0]]])I.strip(ot,(it,ct)=>[T[it]*t.ds,q[ct]],tt)}let R=new Vt(I.build(),d);R.castShadow=w===1,R.receiveShadow=!0,M.add(R);let F=new te;for(let[O,z]of[[1,n.kl],[-1,n.kr]]){let H=[],G=()=>{if(H.length>1){let B=H.map(X=>{let tt=X%e,ot=t.hw[tt],q=O>0?t.wl[tt]:t.wr[tt],it=O>0?t.yl[tt]:t.yr[tt],ct=t.y[tt]+t.c[tt]*ot*O,St=[[-.05,.004],[.12,.035],[.75,.075],[1,-.03]].map(([lt,Lt])=>[t.x[tt]+t.tz[tt]*O*(ot+lt),qr(ct,it,Math.max(0,lt)/Math.max(.4,q-ot))+Lt,t.z[tt]-t.tx[tt]*O*(ot+lt)]);return O>0?St.reverse():St});F.strip(B,(X,tt)=>[H[X]*t.ds/2.4,tt/3])}H=[]};for(let B of T)z[B%e]||z[(B+1)%e]||z[(B-1+e)%e]?H.push(B):G();G()}if(F.count){let O=new Vt(F.build(),u);O.receiveShadow=!0,M.add(O)}M.visible=w===4,m.add(M),v.push(M)}this.scene.add(m),this.chunks.push({G:m,lod:v,cen:y,a:_,b:g,det:null})}}stripes(){let t=document.createElement("canvas");t.width=128,t.height=32;let e=t.getContext("2d");e.fillStyle="#b5281c",e.fillRect(0,0,64,32),e.fillStyle="#dcdcd4",e.fillRect(64,0,64,32);let n=as(4);for(let r=0;r<260;r++)e.fillStyle=`rgba(30,28,26,${n()*.22})`,e.fillRect(n()*128,n()*32,3+n()*14,1+n()*2);let s=new Kn(t);return s.colorSpace=ge,s.wrapS=s.wrapT=Bn,s.anisotropy=8,s}wallMat(){let t=new he({map:Zt("concrete.jpg")});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=uv;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vS;`+ro).replace("#include <map_fragment>","vec4 c0=texture2D(map,vec2(vS.x/2.2,vS.y/2.2)); float j=abs(fract(vS.x/4.)-.5)*4.; float w=fwidth(vS.x); float jn=1.-smoothstep(1.985-w,1.995,j); vec3 c=c0.rgb*1.10; float pan=h21(vec2(floor(vS.x/4.+.5),2.)); c*=.86+.22*pan; if(pan>.62) c=mix(c,vec3(.80,.80,.77),.62); c*=.72+.28*jn; c*=.60+.40*smoothstep(.0,.32,vS.y+.12*vn(vS*vec2(3.,2.))); float sc=smoothstep(.62,.8,vn(vec2(vS.x*.35,vS.y*9.)))*step(.2,vS.y)*step(vS.y,.75)*step(.6,vn(vec2(vS.x*.06,1.))); c*=1.-.45*sc; float run=vn(vec2(vS.x*4.,vS.y*.7)); c*=.88+.18*run; diffuseColor.rgb*=c;")},t}terrain(){let t=this.t.t,e=this.t,n=e.hgt,s=this.near=new Uint8Array(t.nx*t.nz);for(let u=0;u<e.n;u+=2){let d=Math.round((e.x[u]-t.x0)/t.cell),f=Math.round((e.z[u]-t.z0)/t.cell),p=Math.ceil((Math.max(e.wl[u],e.wr[u])+14)/t.cell);for(let _=Math.max(0,f-p);_<=Math.min(t.nz-1,f+p);_++)for(let g=Math.max(0,d-p);g<=Math.min(t.nx-1,d+p);g++)s[_*t.nx+g]=1}let r=new he({map:Zt("dry.jpg")}),a={tGreen:Zt("green.jpg"),tLit:Zt("litter.jpg"),tRock:Zt("rock.jpg"),tSp:Zt("splat.png".replace(/^/,"../"),!1,!1)};a.tSp.flipY=!1,a.tSp.anisotropy=4,r.onBeforeCompile=u=>{for(let d in a)u.uniforms[d]={value:a[d]};u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position; vWN=normal;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN; uniform sampler2D tGreen,tLit,tRock,tSp; ${ro}`).replace("#include <map_fragment>",`
        vec2 sp=(vW.xz-vec2(${t.x0.toFixed(1)},${t.z0.toFixed(1)}))/vec2(${((t.nx-1)*t.cell).toFixed(1)},${((t.nz-1)*t.cell).toFixed(1)}); vec3 k=texture2D(tSp,sp).rgb; float big=fbm(vW.xz*.011), mid=fbm(vW.xz*.09), sm=vn(vW.xz*.8); vec2 g=vW.xz/5.3; vec2 gb=vW.xz/31.;
        vec3 dry=texture2D(map,g).rgb*.55+texture2D(map,gb).rgb*.45, grn=texture2D(tGreen,g*1.3).rgb*.6+texture2D(tGreen,gb*1.1).rgb*.4, lit=texture2D(tLit,g*1.4).rgb;
        vec3 c=mix(grn*vec3(.62,.63,.50),dry*vec3(.68,.65,.46),clamp(smoothstep(.28,.62,big*.75+mid*.4)-k.b*.75,0.,1.)); c*=.74+.52*mid; c=mix(c,lit*vec3(.50,.43,.33)*(.7+.5*mid),k.r*.85); 
        float st=1.-vWN.y; vec3 rk=texture2D(tRock,vec2(vW.x+vW.z,vW.y*1.3)/5.).rgb; c=mix(c,rk*vec3(.80,.72,.60),smoothstep(.13,.27,st+(sm-.5)*.10)*(1.-k.g));
        c=mix(c,vec3(.27,.265,.26)*(.85+.3*sm),smoothstep(.25,.6,k.g)); diffuseColor.rgb*=c;`)},this.gm=r,this.tiles=[];let o=32,c={},l=u=>{if(c[u])return c[u];let d=[],f=u+1;for(let m=0;m<u;m++)for(let v=0;v<u;v++){let S=m*f+v;d.push(S,S+f,S+1,S+1,S+f,S+f+1)}let p=f*f,_=[];for(let m=0;m<u;m++)_.push(m);for(let m=0;m<u;m++)_.push(m*f+u);for(let m=u;m>0;m--)_.push(u*f+m);for(let m=u;m>0;m--)_.push(m*f);let g=_.length;for(let m=0;m<g;m++){let v=_[m],S=_[(m+1)%g];d.push(v,S,p+m,S,p+(m+1)%g,p+m)}return c[u]={ix:new de(new Uint16Array(d),1),ring:_}},h=(u,d)=>n[Math.max(0,Math.min(t.nz-1,d))*t.nx+Math.max(0,Math.min(t.nx-1,u))];this.tileGeo=(u,d,f)=>{let p=o/f,_=p+1,{ix:g,ring:m}=l(p),v=_*_+m.length,S=new Float32Array(v*3),y=new Float32Array(v*3),w=0;for(let x=0;x<=p;x++)for(let b=0;b<=p;b++){let C=u*o+b*f,T=d*o+x*f,L=h(C,T);if(f>1&&s[T*t.nx+C]){let F=f;for(let O=-F;O<=F;O++)for(let z=-F;z<=F;z++)L=Math.min(L,h(C+z,T+O))}else if(f>1){for(let[F,O]of[[-f,0],[f,0],[0,-f],[0,f],[f,f],[-f,-f],[f,-f],[-f,f]])if(s[Math.max(0,Math.min(t.nz-1,T+O))*t.nx+Math.max(0,Math.min(t.nx-1,C+F))]){for(let z=-f;z<=f;z++)for(let H=-f;H<=f;H++)L=Math.min(L,h(C+H,T+z));break}}S[w]=t.x0+C*t.cell,S[w+1]=L,S[w+2]=t.z0+T*t.cell;let I=(h(C-1,T)-h(C+1,T))/(2*t.cell),D=(h(C,T-1)-h(C,T+1))/(2*t.cell),R=Math.hypot(I,1,D);y[w]=I/R,y[w+1]=1/R,y[w+2]=D/R,w+=3}for(let x of m)S[w]=S[x*3],S[w+1]=S[x*3+1]-f*3,S[w+2]=S[x*3+2],y[w]=y[x*3],y[w+1]=y[x*3+1],y[w+2]=y[x*3+2],w+=3;let M=new Se;return M.setAttribute("position",new de(S,3)),M.setAttribute("normal",new de(y,3)),M.setAttribute("uv",new de(new Float32Array(v*2),2)),M.setIndex(g),M.computeBoundingSphere(),M};for(let u=0;u<(t.nz-1)/o;u++)for(let d=0;d<(t.nx-1)/o;d++){let f=new Vt(this.tileGeo(d,u,4),r);f.receiveShadow=!0,f.matrixAutoUpdate=!1,this.scene.add(f),this.tiles.push({me:f,ti:d,tj:u,st:4,g:{4:f.geometry},x:t.x0+(d+.5)*o*t.cell,z:t.z0+(u+.5)*o*t.cell})}}far(){let t=this.t.d.far,e=this.bins.far,n=t.n,s=new Mn(1,1,n-1,n-1),r=s.attributes.position,a=s.attributes.uv;for(let h=0;h<n;h++)for(let u=0;u<n;u++){let d=h*n+u;r.setXYZ(d,t.x0+u*t.cell,e[d]-1,t.x0+h*t.cell),a.setXY(d,u/(n-1),h/(n-1))}s.computeVertexNormals();let o=Zt("../farcover.png",!1,!1);o.flipY=!1;let c=new he({map:o});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`+ro).replace("#include <map_fragment>","vec3 k=texture2D(map,vMapUv).rgb; float a=fbm(vW.xz*.0021), b=fbm(vW.xz*.013), c=vn(vW.xz*.05); vec2 cell=floor((vW.xz+vec2(fbm(vW.xz*.003)*180.))/vec2(310.,240.)); float f=h21(cell); vec3 pad=mix(vec3(.225,.245,.095),vec3(.42,.36,.19),smoothstep(.25,.8,f*.7+a*.6)); pad*=.75+.5*b; float tr=smoothstep(.60,.66,b*.8+a*.35); pad=mix(pad,vec3(.075,.095,.05),max(tr*.8,k.r*(.7+.3*c))); pad=mix(pad,mix(vec3(.13,.16,.08),vec3(.46,.42,.38),smoothstep(.45,.7,c)),k.g*.75); pad=mix(pad,vec3(.25,.33,.42),k.b); diffuseColor.rgb*=pad;")};let l=new Vt(s,c);l.matrixAutoUpdate=!1,this.scene.add(l)}buildings(){let t=this.t,e=t.d.buildings,n=(w,M={})=>new he({map:w?Zt(w):null,...M}),s={pit:[new te,n("pit.jpg")],house:[new te,n("house.jpg")],shop:[new te,n("shop.jpg")],iron:[new te,n("iron.jpg",{color:13225936})],roof:[new te,n("iron.jpg",{color:9279128,side:_e})],tile:[new te,n("iron.jpg",{color:10115652,side:_e})],conc:[new te,n("concrete.jpg")],seat:[new te,n(null,{color:2908528})],dark:[new te,n(null,{color:3159610})]};this.seats=[];for(let w of e){let M=w.p,x=M.length,b=1e9,C=-1e9,T=0,L=0,I=0;for(let tt=0;tt<x;tt++){let ot=t.ground(...M[tt]),q=M[(tt+1)%x];b=Math.min(b,ot),C=Math.max(C,ot),T+=M[tt][0]*q[1]-q[0]*M[tt][1],L+=M[tt][0]/x,I+=M[tt][1]/x}T=Math.abs(T)/2;let D=as(Math.abs(L*31+I)|0);if(w.k==="grandstand"){this.stand(M,s,t);continue}let R=w.n==="pit",F=T>420,O=w.k==="shed"||w.k==="garage"||w.k==="industrial",z=R?11.5:w.k==="roof"?3.6:w.lv?w.lv*3.1:F?6.4:O?3.4:3.1,H=R?"pit":O?"iron":F?"shop":"house",G=s[H][0],B=R?C-.3:b-1,X=C+z;if(w.k==="roof"){for(let tt of M)s.dark[0].box(tt[0],t.ground(...tt)-.5,tt[1],.2,z+.7,.2);this.cap(M,X,s.roof[0]);continue}for(let tt=0;tt<x;tt++){let ot=M[tt],q=M[(tt+1)%x],it=Math.hypot(q[0]-ot[0],q[1]-ot[1]);if(it<.3)continue;let ct=R?6:F?9:6,St=Math.max(1,Math.round(it/ct))*(it<2.5?.35:1),lt=R||O?0:-(C-B)/(F?3.2:3.1),Lt=R?1:O?1.6:z/(F?3.2:3.1);G.quad([ot[0],B,ot[1]],[q[0],B,q[1]],[q[0],X,q[1]],[ot[0],X,ot[1]],[0,lt,St,lt,St,Lt,0,Lt])}!F&&!R&&x<=12?this.hip(M,X,s[D()<.5?"tile":"roof"][0]):this.cap(M,X,s.roof[0])}for(let w in s){if(!s[w][0].count)continue;let M=new Vt(s[w][0].build(),s[w][1]);M.castShadow=M.receiveShadow=!0,M.matrixAutoUpdate=!1,this.scene.add(M)}let r=new te,a=6.2,o=4.4,c=3;r.quad([-a,-2,o],[a,-2,o],[a,c,o],[-a,c,o],[0,0,2,0,2,1,0,1]),r.quad([a,-2,-o],[-a,-2,-o],[-a,c,-o],[a,c,-o],[0,0,2,0,2,1,0,1]),r.quad([a,-2,o],[a,-2,-o],[a,c,-o],[a,c,o]),r.quad([-a,-2,-o],[-a,-2,o],[-a,c,o],[-a,c,-o]);let l=r.ix.length,h=.6;r.quad([-a-h,c,o+h],[a+h,c,o+h],[a-3,c+2.1,0],[-a+3,c+2.1,0]),r.quad([a+h,c,-o-h],[-a-h,c,-o-h],[-a+3,c+2.1,0],[a-3,c+2.1,0]),r.quad([a+h,c,o+h],[a+h,c,-o-h],[a-3,c+2.1,0],[a-3,c+2.1,0]),r.quad([-a-h,c,-o-h],[-a-h,c,o+h],[-a+3,c+2.1,0],[-a+3,c+2.1,0]);let u=r.build();u.addGroup(0,l,0),u.addGroup(l,1e6,1);let d=this.bins.houses,f=d.length/4,p=new yn(u,[new he({map:Zt("house.jpg")}),new he({color:16777215})],f),_=new It,g=new De,m=new ue(0,1,0),v=[8014394,9211792,6186088,12170410,7027244,5200480].map(w=>new vt(w)),S=0,y=t.t;for(let w=0;w<f;w++){let M=d[w*4],x=d[w*4+1],b=d[w*4+3],T=M>y.x0+40&&M<-y.x0-40&&x>y.z0+40&&x<y.z0+(y.nz-1)*y.cell-40?t.ground(M,x):this.farY(M,x);_.compose(new ue(M,T,x),g.setFromAxisAngle(m,d[w*4+2]),new ue(b,b*.95,b)),p.setMatrixAt(S,_),p.setColorAt(S,v[w%6]),S++}p.count=S,p.frustumCulled=!1,this.scene.add(p)}farY(t,e){let n=this.t.d.far,s=this.bins.far,r=(t-n.x0)/n.cell,a=(e-n.x0)/n.cell,o=r|0,c=a|0,l=r-o,h=a-c;return(s[c*n.n+o]*(1-l)+s[c*n.n+o+1]*l)*(1-h)+(s[(c+1)*n.n+o]*(1-l)+s[(c+1)*n.n+o+1]*l)*h-1}cap(t,e,n){let s=ka.triangulateShape(t.map(a=>new Ut(...a)),[]),r=n.count;for(let a of t)n.p.push(a[0],e,a[1]),n.nn.push(0,1,0),n.uv.push(a[0]/4,a[1]/4);for(let a of s)n.ix.push(r+a[0],r+a[1],r+a[2],r+a[2],r+a[1],r+a[0])}hip(t,e,n){let s=null;for(let m=0;m<18;m++){let v=m*Math.PI/36,S=Math.cos(v),y=Math.sin(v),w=1e9,M=-1e9,x=1e9,b=-1e9;for(let T of t){let L=T[0]*S+T[1]*y,I=-T[0]*y+T[1]*S;w=Math.min(w,L),M=Math.max(M,L),x=Math.min(x,I),b=Math.max(b,I)}let C=(M-w)*(b-x);(!s||C<s.A)&&(s={A:C,c:S,s:y,u0:w,u1:M,v0:x,v1:b})}let{c:r,s:a,u0:o,u1:c,v0:l,v1:h}=s;c-o<h-l&&([r,a,o,c,l,h]=[-a,r,l,h,-c,-o]),o-=.5,c+=.5,l-=.5,h+=.5;let u=(m,v,S)=>[m*r-v*a,e+S,m*a+v*r],d=(h-l)/2,f=d*.52,p=(l+h)/2,_=c-o,g=[0,0,_/4,0,(_-d)/4,1.4,d/4,1.4];n.quad(u(o,l,0),u(c,l,0),u(c-d,p,f),u(o+d,p,f),g),n.quad(u(c,h,0),u(o,h,0),u(o+d,p,f),u(c-d,p,f),g),n.quad(u(c,l,0),u(c,h,0),u(c-d,p,f),u(c-d,p,f)),n.quad(u(o,h,0),u(o,l,0),u(o+d,p,f),u(o+d,p,f))}stand(t,e,n){let s=t[0],r=t[1],a=t[2],o=t[3];Math.hypot(r[0]-s[0],r[1]-s[1])<Math.hypot(a[0]-r[0],a[1]-r[1])&&([s,r,a,o]=[r,a,o,s]);let c=(w,M)=>{let x=n.locate((w[0]+M[0])/2,(w[1]+M[1])/2);return Math.abs(x.u)+0};c(s,r)>c(a,o)&&([s,r,a,o]=[a,o,s,r]);let l=n.locate((s[0]+r[0])/2,(s[1]+r[1])/2),h=n.surface(l.s,l.u).y,u=Math.hypot(r[0]-s[0],r[1]-s[1]),d=Math.max(7,Math.hypot(a[0]-r[0],a[1]-r[1])),f=Math.min(12,Math.round(d/.85)),p=(o[0]-s[0])/d,_=(o[1]-s[1])/d,g=(r[0]-s[0])/u,m=(r[1]-s[1])/u,v=(w,M,x)=>[s[0]+g*w+p*M,x,s[1]+m*w+_*M],S=h+1.6+f*.42,y=(w,M,x,b,C,T)=>{w.quad(M,x,b,C,T),w.quad(C,b,x,M,T)};for(let w=0;w<f;w++){let M=w*d/f,x=h+1.6+w*.42;y(e.conc[0],v(0,M,x),v(u,M,x),v(u,M+d/f,x),v(0,M+d/f,x),[0,0,u/3,0,u/3,.3,0,.3]),y(e.seat[0],v(.3,M+.35,x),v(u-.3,M+.35,x),v(u-.3,M+.42,x+.42),v(.3,M+.42,x+.42));for(let b=.6;b<u-.5;b+=.56)this.seats.push([...v(b,M+.55,x),Math.atan2(-p,-_)])}y(e.conc[0],v(0,0,h-2),v(u,0,h-2),v(u,0,h+1.6),v(0,0,h+1.6),[0,0,u/3,0,u/3,1,0,1]),y(e.iron[0],v(0,d,h-2),v(u,d,h-2),v(u,d,S+3.6),v(0,d,S+3.6),[0,0,u/5,0,u/5,2,0,2]);for(let w of[0,u])y(e.iron[0],v(w,0,h-2),v(w,d,h-2),v(w,d,S),v(w,0,h+1.6));y(e.roof[0],v(-.5,-1.5,S+4.4),v(u+.5,-1.5,S+4.4),v(u+.5,d+.3,S+3.5),v(-.5,d+.3,S+3.5),[0,0,u/4,0,u/4,3,0,3]),y(e.dark[0],v(-.5,-1.5,S+4.1),v(u+.5,-1.5,S+4.1),v(u+.5,-1.5,S+4.55),v(-.5,-1.5,S+4.55));for(let w=0;w<=u+.1;w+=u/Math.max(1,Math.round(u/9))){let M=v(w,d*.55,0);e.dark[0].box(M[0],h,M[2],.22,S+4-h,.22)}}trackside(){let t=this.t,e=t.d,n=t.n,s=Zt("mesh.png"),r=this.q.fence;s.anisotropy=8,this.fenceM=Oi(new he({map:s,transparent:!0,side:_e,depthWrite:!1,opacity:.9}),r*.6,r),this.postM=Oi(new he({color:10133666}),r*.6,r);let a=new he({map:Zt("ads.jpg"),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new he({map:Zt("tyre.jpg")}),c=new he({map:this.belt()}),l=(M,x)=>{let b=e.names[e.sec[M]],C=M*t.ds;return x<0?!(b==="Mountain Straight"&&C>520&&C<1080)&&!(b==="Conrod Straight"&&C>4150&&C<4820):["Pit Straight","Hell Corner","The Cutting","Reid Park","McPhillamy Park","The Chase","Murrays Corner","Forrest's Elbow"].includes(b)},h=(M,x)=>{let b=e.names[e.sec[M]];return["Pit Straight","Hell Corner","The Chase","Murrays Corner","Forrest's Elbow","Griffins Bend"].includes(b)?5:19},u=(M,x,b,C)=>{M=(M%n+n)%n;let T=x>0?t.yl:t.yr,L=x>0?t.wl:t.wr;return[t.x[M]+t.tz[M]*x*(L[M]+b),T[M]+C,t.z[M]-t.tx[M]*x*(L[M]+b)]};for(let M of this.chunks){let x=new xe,b=new te,C=new te,T=new te,L=new te,I=new te;for(let R of[1,-1]){let F=[],O=()=>{if(F.length>1){let H=F.map(G=>[u(G,R,.15,1),u(G,R,.15,2.9),u(G,R,-.25,3.5)]);b.strip(H,(G,B)=>[F[G]*t.ds/.16,[0,1.9,2.6][B]/.16]);for(let G of[1.6,2.3,2.95])C.strip(F.map(B=>[u(B,R,.13,G),u(B,R,.13,G+.03)]),()=>[0,0],R>0)}F=[]};for(let H=M.a;H<=M.b;H++)if(l(H%n,R)){if(F.push(H),H%2===0&&H<M.b){let G=u(H,R,.2,.9);C.box(G[0],G[1],G[2],.09,2.1,.09,Math.atan2(t.tx[H%n],t.tz[H%n]));let B=u(H,R,.2,2.95),X=u(H,R,-.28,3.55),tt=u(H,R,.28,2.95),ot=t.tx[H%n]*.045,q=t.tz[H%n]*.045;C.quad([B[0]-ot,B[1],B[2]-q],[B[0]+ot,B[1],B[2]+q],[X[0]+ot,X[1],X[2]+q],[X[0]-ot,X[1],X[2]-q]),C.quad([B[0]+ot,B[1],B[2]+q],[B[0]-ot,B[1],B[2]-q],[X[0]-ot,X[1],X[2]-q],[X[0]+ot,X[1],X[2]+q])}}else O();O();let z=h(M.a%n,R);for(let H=M.a+(R>0?2:0);H+3<M.b;H+=z){let G=Math.floor(as(H*3+(R>0?1:2))()*8),B=G%2/2,X=1-(G>>1)/4,tt=X-.25,ot=[0,1,2,3].map(q=>R<0?[u(H+q,R,-.035,.2),u(H+q,R,-.012,.95)]:[u(H+3-q,R,-.035,.2),u(H+3-q,R,-.012,.95)]);T.strip(ot,(q,it)=>[B+.5*(1-q/3)*1,qr(tt+.004,X-.004,it)])}for(let H=M.a;H<M.b;H++){let G=[6,10,14,18,22].some(lt=>{let Lt=t.k[((H-lt)%n+n)%n];return Math.abs(Lt)>.013333333333333334&&Math.sign(Lt)===-R})||Math.abs(t.k[H%n])>.016666666666666666&&Math.sign(t.k[H%n])===-R,B=(R>0?t.wl:t.wr)[H%n];if(!G||B-t.hw[H%n]<2.6)continue;let X=u(H,R,-.72,0),tt=u(H+1,R,-.72,0),ot=u(H,R,0,0),q=u(H+1,R,0,0),it=(lt,Lt)=>[lt[0],lt[1]+Lt,lt[2]],ct=H*t.ds/.62,St=(H+1)*t.ds/.62;R<0?(I.quad(it(tt,-.1),it(X,-.1),it(X,1.05),it(tt,1.05),[St/4,0,ct/4,0,ct/4,1,St/4,1]),L.quad(it(tt,1.05),it(X,1.05),it(ot,1.05),it(q,1.05),[St,0,ct,0,ct,1,St,1])):(I.quad(it(X,-.1),it(tt,-.1),it(tt,1.05),it(X,1.05),[ct/4,0,St/4,0,St/4,1,ct/4,1]),L.quad(it(X,1.05),it(tt,1.05),it(q,1.05),it(ot,1.05),[ct,0,St,0,St,1,ct,1]))}}let D=(R,F,O,z)=>{if(!R.count)return;let H=new Vt(R.build(),F);H.castShadow=O,H.receiveShadow=!0,(z?M.G:x).add(H)};D(b,this.fenceM,!1),D(C,this.postM,!0),D(T,a,!1,!0),D(L,o,!0,!0),D(I,c,!0,!0),M.det=x,x.visible=!1,M.G.add(x)}let d=new te,f=new te,p=new te,_=new te,g=new te,m=(M,x,b=0)=>{let C=t.pos(M,x,{});return[C.x,C.y+b,C.z,Math.atan2(C.tx,C.tz)]};{let M=t.hw[0],x=m(0,t.wl[0]+.9),b=m(0,-t.wr[0]-.9),C=Math.max(x[1],b[1]);for(let F of[x,b])d.box(F[0],F[1]-1,F[2],.55,8.2,.55,F[3]);let T=m(0,(t.wl[0]-t.wr[0])/2),L=t.wl[0]+t.wr[0]+2.4;d.box(T[0],C+6,T[2],L,1.6,.7,T[3]);let I=T[3],D=Math.cos(I),R=Math.sin(I);for(let F of[1,-1]){let O=.38*F,z=(G,B)=>[T[0]+G*D+O*R,C+6.1+B,T[2]-G*R+O*D],H=L/2-.5;F>0?p.quad(z(-H,0),z(H,0),z(H,1.4),z(-H,1.4)):p.quad(z(H,0),z(-H,0),z(-H,1.4),z(H,1.4))}for(let F=0;F<5;F++)d.box(...(()=>{let O=-2+F;return[T[0]+O*D-.5*R,C+5.3,T[2]-O*R-.5*D]})(),.5,.6,.3,I)}let v=this.bins.v,S=-999;for(let M=0;M<n;M++){let x=M*t.ds;if(v[M]>47&&v[(M+40)%n]<v[M]-13&&x-S>420){let b=M;for(;v[(b+1)%n]<=v[b%n]+.01&&b-M<200;)b++;let C=b*t.ds;[200,150,100,50].forEach((T,L)=>{let I=C-T-15,D=t.k[b%n]>0?-1:1,R=D>0?t.at(t.wl,I):t.at(t.wr,I),F=m(I,D*(R+.55),0);if(v[(Math.floor(I/t.ds)%n+n)%n]<42)return;let O=Math.cos(F[3]),z=Math.sin(F[3]),H=(G,B)=>[F[0]+G*O-.05*z,F[1]+B,F[2]-G*z-.05*O];d.box(F[0],F[1],F[2],.09,1.5,.09,F[3]),_.quad(H(.6,1.35),H(-.6,1.35),H(-.6,2.55),H(.6,2.55),[L/4,0,(L+1)/4,0,(L+1)/4,1,L/4,1]),d.box(F[0],F[1]+1.33,F[2],1.24,1.24,.06,F[3])}),S=x}}for(let M=150;M<t.length;M+=330){let x=t.at(t.k,M),b=x>0?-1:1,C=b>0?t.at(t.wl,M):t.at(t.wr,M),T=m(M,b*(C+1.9),0);f.box(T[0],T[1]-.6,T[2],2.4,1.5,1.8,T[3]);for(let[L,I]of[[-1,-.75],[1,-.75],[-1,.75],[1,.75]])d.box(T[0]+L*Math.cos(T[3])+I*Math.sin(T[3]),T[1]+.8,T[2]-L*Math.sin(T[3])+I*Math.cos(T[3]),.08,1.6,.08);f.box(T[0],T[1]+2.4,T[2],2.7,.12,2.1,T[3])}for(let[M,x]of e.screens){let b=t.ground(M,x),C=t.locate(M,x),T=t.pos(C.s,0,{}),L=Math.atan2(T.x-M,T.z-x),I=Math.cos(L),D=Math.sin(L),R=(F,O)=>[M+F*I+.32*D,b+O,x-F*D+.32*I];d.box(M,b-1,x,7.4,8.4,.6,L),g.quad(R(-3.5,3),R(3.5,3),R(3.5,7.1),R(-3.5,7.1),[0,.75,.5,.75,.5,1,0,1])}for(let[M,x,b]of[[330,1250,1],[3880,5e3,-1]]){let C=null;for(let T=M;T<x;T+=52){let L=b>0?t.at(t.wl,T):t.at(t.wr,T),I=m(T,b*(L+5.5),0);if(I[1]=t.ground(I[0],I[2]),this.pole??=new te,this.pole.box(I[0],I[1]-1,I[2],.26,10.5,.26,I[3]),this.pole.box(I[0],I[1]+8.7,I[2],2.4,.13,.13,I[3]),C)for(let D of[-1,0,1]){let R=[],F=Math.cos(I[3]),O=Math.sin(I[3]);for(let z=0;z<=8;z++){let H=z/8,G=qr(C[0],I[0],H)+D*F,B=qr(C[1],I[1],H)+8.9-4*H*(1-H)*.9,X=qr(C[2],I[2],H)-D*O;R.push([[G,B,X],[G,B+.035,X]])}this.wire??=new te,this.wire.strip(R,()=>[0,0])}C=I}}let y=(M,x)=>{let b=new Vt(M.build(),x);return b.castShadow=b.receiveShadow=!0,b.matrixAutoUpdate=!1,this.scene.add(b),b};y(d,new he({color:4870743})),y(f,new he({color:14144452})),y(p,new he({map:Zt("gantry.png",!0,!1)})),y(_,new he({map:Zt("boards.png",!0,!1)})),y(this.pole,new he({map:Zt("bark.jpg"),color:11577496})),g.count&&y(g,new ze({map:Zt("ads.jpg"),color:12303291}));let w=y(this.wire,new ze({color:1382170,side:_e,transparent:!0,opacity:.75}));w.castShadow=!1}belt(){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");for(let r=0;r<2;r++)e.fillStyle=r?"#d9d8d0":"#ad2a1d",e.fillRect(r*128,0,128,128);e.fillStyle="rgba(0,0,0,.25)";for(let r=0;r<9;r++)e.fillRect(r*32-1,0,2,128);for(let r=40;r<128;r+=43)e.fillRect(0,r,256,2);let n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(30,24,16,.5)"),e.fillStyle=n,e.fillRect(0,0,256,128);let s=new Kn(t);return s.colorSpace=ge,s.wrapS=s.wrapT=Bn,s}gum(t,e){let n=as(t),s=new te,r=new te,a=new ue(0,1,0),o=(u,d,f)=>{let p=u.map((_,g)=>{let m=new ue().subVectors(u[Math.min(u.length-1,g+1)],u[Math.max(0,g-1)]).normalize(),v=new ue().crossVectors(m,Math.abs(m.y)>.95?new ue(1,0,0):a).normalize(),S=new ue().crossVectors(m,v),y=[];for(let w=0;w<=f;w++){let M=w/f*6.2832,x=d[g];y.push([_.x+(v.x*Math.cos(M)+S.x*Math.sin(M))*x,_.y+(v.y*Math.cos(M)+S.y*Math.sin(M))*x,_.z+(v.z*Math.cos(M)+S.z*Math.sin(M))*x])}return y});s.strip(p,(_,g)=>[g/f*1.5,u[_].y/2.2],!0)},c=new ue(0,.7,0),l=[],h=(u,d,f,p,_)=>{let g=[u.clone()],m=[p],v=d.clone(),S=_?3:5;for(let w=1;w<=S;w++)v.x+=(n()-.5)*.34,v.z+=(n()-.5)*.34,v.y+=_?.1:.05,v.normalize(),g.push(g[w-1].clone().addScaledVector(v,f/S)),m.push(p*(1-.62*w/S));o(g,m,_?4:7);let y=g[S];if(_<2){let w=_?3:4+(n()*2|0);for(let M=0;M<w;M++){let x=_?1:.55+.45*M/(w-1),b=n()*6.28+M*2.4,C=g[Math.min(S,Math.round(x*S))],T=v.clone().multiplyScalar(.9).add(new ue(Math.cos(b)*.85,.22+n()*.35,Math.sin(b)*.85)).normalize();h(C,T,f*(_?.52:.44)*(.8+n()*.45),m[Math.min(S,Math.round(x*S))]*.68,_+1)}}else l.push(y);_===1&&l.push(y,g[2])};h(new ue(0,-.02,0),new ue((n()-.5)*.25,1,(n()-.5)*.25).normalize(),e,.026,0);for(let u of l)for(let d=0;d<3;d++){let f=.115+n()*.085,p=n()*6.28,_=(n()-.5)*.9,g=u.clone().add(new ue((n()-.5)*.1,(n()-.5)*.07,(n()-.5)*.1)),m=new ue(Math.cos(p),(n()-.5)*.3,Math.sin(p)).normalize(),v=new ue(-Math.sin(p)*_,1,Math.cos(p)*_).normalize(),S=n()*2|0,y=n()*2|0,w=r.count;for(let[M,x]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let b=g.clone().addScaledVector(m,M*f).addScaledVector(v,x*f),C=b.clone().sub(c).normalize().multiplyScalar(.8).add(new ue(0,.5,0)).normalize();r.p.push(b.x,b.y,b.z),r.nn.push(C.x,C.y,C.z),r.uv.push((S+(M+1)/2)/2,(y+(x+1)/2)/2)}r.ix.push(w,w+1,w+2,w,w+2,w+3)}return[s.build(),r.build()]}trees(){let t=this.bins.trees;{let h=[];for(let u=0;u<t.length;u+=4)Math.abs((t[u]+335)*.94+(t[u+1]-742)*.34)<145&&Math.abs((t[u]+335)*-.34+(t[u+1]-742)*.94+14)<52||h.push(t[u],t[u+1],t[u+2],t[u+3]);t=this.bins.trees=new Float32Array(h)}let e=t.length/4,n=this.q.near,s=this.kinds=[],r=this.t,a=Zt("leaf.png"),o=new he({map:Zt("bark.jpg"),color:15787734}),c=new he({map:a,alphaTest:.42,side:_e,color:14077906});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 ip=(instanceMatrix*vec4(position,1.)).xyz; transformed.x+=sin(uT*1.7+ip.x*.35+ip.y*.5)*.006; transformed.z+=cos(uT*1.3+ip.z*.4)*.005; }`),h.uniforms.uT=this.uT,h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.55)*.42*pow(max(dot(normalize(vFogW),vec3(${sn.x.toFixed(3)},${sn.y.toFixed(3)},${sn.z.toFixed(3)})),0.),3.);
#include <opaque_fragment>`)},this.uT={value:0};let l=new Rr({map:a,alphaTest:.42,depthPacking:Tu,side:_e});Oi(o,n-28,n),Oi(c,n-28,n),this.treeY=new Float32Array(e),this.cell=new Map;for(let h=0;h<e;h++){let u=t[h*4],d=t[h*4+1];this.treeY[h]=r.ground(u,d)-.25;let f=(Math.floor(u/40)+500)*1e3+Math.floor(d/40)+500;this.cell.has(f)||this.cell.set(f,[]),this.cell.get(f).push(h)}for(let h=0;h<3;h++){let[u,d]=this.gum(11+h*7,[.62,.56,.68][h]),f=new yn(u,o,500),p=new yn(d,c,500);p.customDepthMaterial=l;for(let _ of[f,p])_.castShadow=!0,_.receiveShadow=_===f,_.frustumCulled=!1,_.count=0,_.instanceMatrix.setUsage(to),this.scene.add(_);p.instanceColor=new We(new Float32Array(1500).fill(1),3),s.push([f,p,u,d])}this.leafM=c,this.barkM=o,this.lastT=new ue(1e9,0,0)}impostors(t){let n=this.impRT=new Be(2048,768,{type:Ye,generateMipmaps:!0,minFilter:In,anisotropy:4}),s=new ts,r=this.sun.clone();r.castShadow=!1,r.position.copy(sn).multiplyScalar(10),s.add(r,new Pr(new vt(.62,.74,1),new vt(.42,.37,.24),1.55));let a=new si(-.55,.55,1.08,-.02,.1,10),o=new he({map:this.barkM.map,color:15787734}),c=new he({map:this.leafM.map,alphaTest:.42,side:_e,color:14077906});c.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let l=t.getRenderTarget(),h=t.autoClear,u=t.getClearColor(new vt),d=t.getClearAlpha();t.setClearColor(new vt(.1,.12,.06),0),t.autoClear=!1,t.setRenderTarget(n),t.clear(),n.scissorTest=!0;for(let M=0;M<3;M++){let x=new Vt(this.kinds[M][2],o),b=new Vt(this.kinds[M][3],c);s.add(x,b);for(let C=0;C<8;C++){let T=C/8*6.28318;a.position.set(Math.sin(T)*4,0,Math.cos(T)*4),a.lookAt(0,0,0),a.updateMatrixWorld(),n.viewport.set(C*256,M*256,256,256),n.scissor.copy(n.viewport),t.setRenderTarget(n),t.render(s,a)}s.remove(x,b)}n.scissorTest=!1,n.viewport.set(0,0,256*8,256*3),t.setRenderTarget(l),t.autoClear=h,t.setClearColor(u,d);let f=this.bins.trees;{let M=[];for(let x=0;x<f.length;x+=4)Math.abs((f[x]+335)*.94+(f[x+1]-742)*.34)<145&&Math.abs((f[x]+335)*-.34+(f[x+1]-742)*.94+14)<52||M.push(f[x],f[x+1],f[x+2],f[x+3]);f=this.bins.trees=new Float32Array(M)}let p=f.length/4,_=new ss,g=new Mn(1,1);_.index=g.index,_.setAttribute("position",g.attributes.position),_.setAttribute("uv",g.attributes.uv);let m=new Float32Array(p*4),v=new Float32Array(p*2),S=as(9);for(let M=0;M<p;M++)m.set([f[M*4],this.treeY[M],f[M*4+1],f[M*4+2]],M*4),v[M*2]=f[M*4+3],v[M*2+1]=.78+S()*.42;_.setAttribute("aP",new We(m,4)),_.setAttribute("aK",new We(v,2)),_.instanceCount=p;let y=this.q.near,w=new Qe({fog:!0,uniforms:{...Mc.clone(yt.fog),t:{value:n.texture},nr:{value:y}},vertexShader:`uniform float nr; attribute vec4 aP; attribute vec2 aK; varying vec2 vU; varying float vB; varying float vD; #include <fog_pars_vertex>
      void main(){ vec3 to=cameraPosition-aP.xyz; vD=length(to); vec2 f=normalize(to.xz); float an=atan(f.x,f.y); float i=mod(floor(an/6.2831853*8.+.5),8.); vU=vec2((i+uv.x)/8.,(aK.x+uv.y)/3.); vB=aK.y; vec3 rt=vec3(f.y,0.,-f.x); vec3 w=aP.xyz+rt*position.x*1.1*aP.w+vec3(0.,(uv.y*1.1-.02)*aP.w,0.); if(vD<nr-30.) w=vec3(0.,-9999.,0.); vec4 mvPosition=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mvPosition; #include <fog_vertex>
      }`.replace(/#include/g,`
#include`).replace(/>(?=\s*\n?\s*(void|\}))/g,`>
`),fragmentShader:`uniform float nr; uniform sampler2D t; varying vec2 vU; varying float vB; varying float vD; ${ju}
#include <fog_pars_fragment>
void main(){ vec4 c=texture2D(t,vU,-.6); if(c.a<.36) discard; if(ign(gl_FragCoord.xy)>smoothstep(nr-28.,nr,vD)) discard; gl_FragColor=vec4(c.rgb/max(c.a,.36)*vB,1.);
#include <fog_fragment>
}`});this.imp=new Vt(_,w),this.imp.frustumCulled=!1,this.scene.add(this.imp)}nearTrees(t,e){if(!e&&Math.hypot(t.x-this.lastT.x,t.z-this.lastT.z)<8)return;this.lastT.copy(t);let n=this.bins.trees,s=this.q.near+10,r=[0,0,0],a=new It,o=new De,c=new ue(0,1,0),l=new ue,h=new ue,u=Math.floor((t.x-s)/40),d=Math.floor((t.x+s)/40),f=Math.floor((t.z-s)/40),p=Math.floor((t.z+s)/40),_=new vt;for(let g=u;g<=d;g++)for(let m=f;m<=p;m++){let v=this.cell.get((g+500)*1e3+m+500);if(v)for(let S of v){let y=n[S*4],w=n[S*4+1];if(Math.hypot(y-t.x,w-t.z)>s)continue;let M=n[S*4+3],x=n[S*4+2],b=r[M];if(b>=500)continue;r[M]++,a.compose(l.set(y,this.treeY[S],w),o.setFromAxisAngle(c,S*2.4%6.28),h.set(x,x,x)),this.kinds[M][0].setMatrixAt(b,a),this.kinds[M][1].setMatrixAt(b,a);let C=.82+S*37%100/100*.32;this.kinds[M][1].setColorAt(b,_.setRGB(C,C*(.96+S*13%10/100),C*.94))}}for(let g=0;g<3;g++){for(let m of this.kinds[g].slice(0,2))m.count=r[g],m.instanceMatrix.needsUpdate=!0;this.kinds[g][1].instanceColor.needsUpdate=!0}this.stats.near=r[0]+r[1]+r[2]}grass(){let t=this.t,e=t.n,n=new te;for(let o=0;o<2;o++){let c=o*Math.PI/2+.3,l=Math.cos(c)*.5,h=Math.sin(c)*.5;n.quad([-l,0,-h],[l,0,h],[l,.5,h],[-l,.5,-h])}let s=n.build(),r=this.q.grass,a=new he({map:Zt("grass.png",!0,!1),alphaTest:.35,side:_e});a.onBeforeCompile=o=>{o.uniforms.uT=this.uT,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; attribute vec2 aQ; uniform float uT; varying float vC;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`float ca=cos(aQ.x),sa=sin(aQ.x); float dd=distance(aP.xyz,cameraPosition); float sz=aP.w*(1.-smoothstep(${(r*.75).toFixed(1)},${r.toFixed(1)},dd)); vec3 transformed=vec3(position.x*ca+position.z*sa,position.y,-position.x*sa+position.z*ca)*sz; transformed.x+=sin(uT*2.3+aP.x*.7+aP.z*.4)*.10*position.y*sz; transformed+=aP.xyz; vC=aQ.y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vC;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(.76,.80,.66),vec3(1.06,.99,.80),vC)*(.55+.6*vMapUv.y);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};for(let o of this.chunks){let c=as(o.a+5),l=[],h=[];for(let f=0;f<2600;f++){let p=(o.a+c()*(o.b-o.a))*t.ds,_=c()<.5?1:-1,g=t.at(t.hw,p),m=_>0?t.at(t.wl,p):t.at(t.wr,p),v=c()<.3,S;if(v)S=m+.5+c()*c()*9;else if(S=c()<.45?m-.12-c()*c()*1.4:g+.5+c()*Math.min(12,m-g-.5),S<g+.45)continue;let y=t.pos(p,_*S,{}),w=t.surface(p,_*S);if(!v&&w.type!==2)continue;let M=v?S<m+2.4?_>0?t.at(t.yl,p):t.at(t.yr,p):t.ground(y.x,y.z):w.y,x=Math.sin(y.x*.31)*Math.sin(y.z*.27)+Math.sin(y.x*.083+y.z*.06);x<-.35&&c()<.75||(l.push(y.x,M-.03,y.z,(v?.75:.42)+c()*(v?.85:.42)),h.push(c()*6.28,Math.min(1,Math.max(0,.5+x*.3+(c()-.5)*.5))))}let u=new ss;u.index=s.index;for(let f of["position","normal","uv"])u.setAttribute(f,s.attributes[f]);u.setAttribute("aP",new We(new Float32Array(l),4)),u.setAttribute("aQ",new We(new Float32Array(h),2)),u.instanceCount=l.length/4,u.boundingSphere=new fn(o.cen,75);let d=new Vt(u,a);d.receiveShadow=!0,d.visible=!1,d.layers.set(1),o.grass=d,this.scene.add(d)}}crowd(){let t=this.t,e=as(77),n=this.seats.filter(()=>e()<.62),s=[];for(let[T,L,I,D]of[[2660,2900,-1,150],[2060,2560,-1,170],[1350,1480,-1,50],[3650,3760,-1,70],[210,330,-1,60]])for(let R=0;R<D;R++){let F=T+e()*(L-T),O=t.at(t.wr,F),z=I*(O+2.2+e()*e()*11),H=t.pos(F,z,{}),G=Math.abs(z)<O+2.5?t.at(t.yr,F):t.ground(H.x,H.z);n.push([H.x,G-.05,H.z,Math.atan2(t.at(t.x,F)-H.x,t.at(t.z,F)-H.z),1])}for(let[T,L,I]of[[2640,2920,46],[2080,2540,40]])for(let D=0;D<I;D++){let R=T+e()*(L-T),F=t.at(t.wr,R),O=-(F+17+e()*42),z=t.pos(R,O,{});s.push([z.x,t.ground(z.x,z.z),z.z,e()*6.28])}let r=[],a=[],o=[],c=(T,L,I,D,R,F,O,z=0,H=1)=>{let G=new Fa(T,L,I,7,1).toNonIndexed();G.scale(1,1,H).rotateZ(z).translate(D,R,F),r.push(...G.attributes.position.array),a.push(...G.attributes.normal.array);for(let B=0;B<G.attributes.position.count;B++)o.push(...O)},l=[1,1,1],h=[.13,.15,.21],u=[.6,.42,.32];c(.075,.055,.56,-.09,.28,0,h),c(.075,.055,.56,.09,.28,0,h),c(.185,.145,.5,0,.8,0,l,0,.62),c(.07,.185,.06,0,1.08,0,l,0,.7),c(.052,.042,.3,-.215,.9,0,l,-.18),c(.052,.042,.3,.215,.9,0,l,.18),c(.036,.032,.26,-.235,.66,.05,u),c(.036,.032,.26,.235,.66,.05,u);{let T=new is(.105,8,6).toNonIndexed();T.scale(.9,1.15,1).translate(0,1.21,0),r.push(...T.attributes.position.array),a.push(...T.attributes.normal.array);for(let L=0;L<T.attributes.position.count;L++)o.push(...T.attributes.position.getY(L)>1.25?[.1,.07,.05]:u)}let d=new Se;d.setAttribute("position",new ne(r,3)),d.setAttribute("normal",new ne(a,3)),d.setAttribute("color",new ne(o,3));let f=new he({vertexColors:!0});f.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
if(color.r<.9) vColor.rgb=color.rgb;`)};let p=new te;p.box(0,.42,0,.42,.62,.26),p.box(0,0,0,.34,.44,.24),p.box(0,1.06,0,.2,.25,.21);let _=p.build(),g=new Float32Array(_.attributes.position.count*3).fill(1);for(let T=20;T<40;T++)g.set(h,T*3);for(let T=40;T<60;T++)g.set(u,T*3);_.setAttribute("color",new de(g,3));let m=new Map,v=new It,S=new De,y=new ue(0,1,0),w=[13124911,3108748,15065039,2503226,14194988,6195786,8030352,15921902].map(T=>new vt(T));for(let T of n){let L=(T[4]?"f":"s")+Math.floor(T[0]/130)+","+Math.floor(T[2]/130);m.has(L)?m.get(L).push(T):m.set(L,[T])}this.people=[];for(let[T,L]of m){let I=new yn(T[0]==="f"?d:_,f,L.length);L.forEach((D,R)=>{let F=D[4]?1.28:.95,O=.92+e()*.16;v.compose(new ue(D[0],D[1]-(D[4]?0:.12),D[2]),S.setFromAxisAngle(y,D[3]+(e()-.5)*.8),new ue(D[4]?1.12:1,F*O,D[4]?1.12:1)),I.setMatrixAt(R,v),I.setColorAt(R,w[e()*8|0])}),I.computeBoundingSphere(),I.castShadow=!1,this.scene.add(I),this.people.push(I)}this.stats.people=n.length;let M=new te,x=(T,L,I,D)=>{M.quad(T,L,I,D),M.quad(D,I,L,T)};x([-1.6,0,1.5],[1.6,0,1.5],[1.6,1.9,0],[-1.6,1.9,0]),x([1.6,0,-1.5],[-1.6,0,-1.5],[-1.6,1.9,0],[1.6,1.9,0]),x([1.6,0,1.5],[1.6,0,-1.5],[1.6,1.9,0],[1.6,1.9,0]),x([-1.6,0,-1.5],[-1.6,0,1.5],[-1.6,1.9,0],[-1.6,1.9,0]);let b=new yn(M.build(),new he,s.length),C=[4156242,3627654,13091506,11097391,14276300].map(T=>new vt(T));s.forEach((T,L)=>{v.compose(new ue(T[0],T[1]-.1,T[2]),S.setFromAxisAngle(y,T[3]),new ue(1+e()*.7,1+e()*.35,1+e()*.5)),b.setMatrixAt(L,v),b.setColorAt(L,C[e()*5|0])}),b.castShadow=!0,b.frustumCulled=!1,this.scene.add(b)}letters(){let t=document.createElement("canvas");t.width=2048,t.height=256;let e=t.getContext("2d");e.fillStyle="#fff",e.font='900 210px "Helvetica Neue",Arial',e.textAlign="center",e.textBaseline="middle",e.fillText("MOUNTAIN TOURERS",1024,136,2e3);let n=new Kn(t);n.colorSpace=ge,n.anisotropy=8;let s=new te,r=[],a=-335,o=742,c=.94,l=.34,h=270,u=62;for(let p=0;p<=54;p++){let _=[];for(let g=0;g<=14;g++){let m=(p/54-.5)*h,v=(.5-g/14)*u,S=a-c*m-l*v,y=o-l*m+c*v;_.push([S,this.t.ground(S,y)+.8,y])}r.push(_)}s.strip(r,(p,_)=>[p/54,1-_/14]);let d=new he({map:n,alphaTest:.4,side:_e,color:16053486}),f=this.sign=new Vt(s.build(),d);this.scene.add(f)}update(t,e,n,s){this.uT.value+=s;let r=this.q;for(let v of this.chunks){let S=Math.max(0,Math.hypot(v.cen.x-t.x,v.cen.z-t.z)-34),y=S<r.ribbon+(v.lod[0].visible?15:0);v.lod[0].visible=y,v.lod[1].visible=!y,v.det.visible=S<r.fence,v.grass&&(v.grass.visible=S<r.grass)}let a=3;for(let v of this.tiles){let S=Math.hypot(v.x-t.x,v.z-t.z)-113,y=S<300?1:S<750?2:4;y===v.st||a<=0||(v.g[y]||(v.g[y]=this.tileGeo(v.ti,v.tj,y),a--),v.me.geometry=v.g[y],v.st=y)}this.nearTrees(t);let o=this.sun,c=this.shR,l=e.x+n.x*c*.62,h=e.z+n.z*c*.62,u=2*c/o.shadow.mapSize.x,d=yS.set(-sn.z,0,sn.x).normalize(),f=MS.crossVectors(sn,d).normalize(),p=SS.set(l,e.y,h),_=Math.round(p.dot(d)/u)*u,g=Math.round(p.dot(f)/u)*u,m=p.dot(sn);p.copy(d).multiplyScalar(_).addScaledVector(f,g).addScaledVector(sn,m),o.target.position.copy(p),o.position.copy(p).addScaledVector(sn,260),o.target.updateMatrixWorld(),o.updateMatrixWorld()}mirror(t){this.imp.material.uniforms.nr.value=t?0:this.q.near;for(let e of this.kinds)e[0].visible=e[1].visible=!t}warm(t){let e=this.t;for(let r of this.tiles){let a=1e9;for(let o=0;o<e.n;o+=25)a=Math.min(a,Math.hypot(r.x-e.x[o],r.z-e.z[o]));a-=113,a<330&&(r.g[1]??=this.tileGeo(r.ti,r.tj,1)),a<780&&(r.g[2]??=this.tileGeo(r.ti,r.tj,2))}let n=[],s=new xe;for(let r of this.tiles)for(let a of[1,2])r.g[a]&&r.g[a]!==r.me.geometry&&s.add(new Vt(r.g[a],this.gm));this.scene.add(s),this.scene.traverse(r=>{r===this.scene||r.isLight||r.isCamera||(n.push([r,r.visible,r.frustumCulled]),r.visible=!0,r.frustumCulled=!1)}),t();for(let[r,a,o]of n)r.visible=a,r.frustumCulled=o;this.scene.remove(s)}settle(t){for(let e=0;e<80;e++)this.update(t,t,{x:0,z:0},0);this.nearTrees(t,!0)}},yS=new ue,MS=new ue,SS=new ue;var bS="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ic=class{constructor(t,e){this.r=t,this.q=e;let n={type:Ye,minFilter:Me,magFilter:Me};this.rt=new Be(4,4,{...n,samples:e==="low"?2:4}),this.rt.depthTexture=new ii(4,4),this.rt.depthTexture.type=Hn,this.a=new Be(4,4,{...n,depthBuffer:!1}),this.b=new Be(4,4,{...n,depthBuffer:!1}),this.cam=new si(-1,1,1,-1,0,1),this.quad=new Vt(new Mn(2,2)),this.quad.frustumCulled=!1,this.sc=new ts,this.sc.add(this.quad),this.k2=new Ut(1,1),this.edge=new Ut(1,1),this.edge2=new Ut(1,1);let s=(r,a)=>new Qe({uniforms:{...r,k:{value:this.k2},e:{value:this.edge},e2:{value:this.edge2}},vertexShader:bS,fragmentShader:a,depthTest:!1,depthWrite:!1});this.down=s({t:{value:null},p:{value:new Ut}},`varying vec2 v; uniform sampler2D t; uniform vec2 p,k,e; vec4 T(vec2 q){ return texture2D(t,min(q,e)); }
      void main(){ vec2 v=v*k; vec3 c=vec3(0.); for(int i=-1;i<=1;i+=2) for(int j=-1;j<=1;j+=2) c+=min(T(v+vec2(i,j)*p).rgb,vec3(12.)); c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(1.05,2.6,l),1.); }`),this.blur=s({t:{value:null},p:{value:new Ut}},`varying vec2 v; uniform sampler2D t; uniform vec2 p,k,e2; vec3 T(vec2 q){ return texture2D(t,min(q,e2)).rgb; }
      void main(){ vec2 v=v*k; vec3 c=T(v)*.2; c+=(T(v+p*1.4)+T(v-p*1.4))*.19; c+=(T(v+p*3.4)+T(v-p*3.4))*.13; c+=(T(v+p*5.6)+T(v-p*5.6))*.08; gl_FragColor=vec4(c,1.); }`),this.fin=s({t:{value:null},d:{value:null},g:{value:null},inv:{value:new It},prev:{value:new It},amt:{value:.5},expo:{value:.72},sp:{value:0}},`varying vec2 v; uniform sampler2D t,d,g; uniform mat4 inv,prev; uniform float amt,expo,sp; uniform vec2 k,e,e2;
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){
        vec2 vk=min(v*k,e); vec4 c0=texture2D(t,vk); float z=texture2D(d,vk).r; vec4 w=inv*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 q=prev*w; vec2 vel=(v-(q.xy/q.w*.5+.5))*amt; float l=length(vel); vel*=min(1.,.045/max(l,1e-5))*smoothstep(.2,.9,c0.a);
        vec3 c=c0.rgb; float ws=1.; if(l>.0006){ float j=ign(gl_FragCoord.xy)-.5; for(int i=0;i<7;i++){ float f=(float(i)+.5+j)/7.-.5; vec4 s=texture2D(t,clamp((v-vel*f)*k,vec2(0.),e)); float g1=smoothstep(.2,.9,s.a); c+=s.rgb*g1; ws+=g1; } } c/=ws;
        c+=texture2D(g,min(v*k,e2)).rgb*.22; vec2 e=v-.5; c*=1.-dot(e,e)*(.42+.30*sp); c=aces(c*expo); float y=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(y),c,1.10); c=mix(c,c*c*(3.-2.*c),.18); c=pow(max(c,0.),vec3(1./2.2)); c+=(ign(gl_FragCoord.xy+7.)-.5)/255.; gl_FragColor=vec4(c,1.); }`),this.pv=new It,this.vp=new It,this.first=!0}size(t,e){t=Math.max(8,t|0),e=Math.max(8,e|0),!(this.w===t&&this.h===e)&&(this.w=t,this.h=e,this.rt.setSize(t,e),this.a.setSize(t>>2,e>>2),this.b.setSize(t>>2,e>>2),this.view(this.k||1))}view(t){this.k=t;let e=this.vw=Math.max(8,Math.min(this.w,Math.round(this.w*t/8)*8)),n=this.vh=Math.max(8,Math.min(this.h,Math.round(this.h*e/this.w))),s=e===this.w,r=this.a;this.rt.viewport.set(0,0,e,n),this.rt.scissor.set(0,0,e,n),this.rt.scissorTest=!s;for(let a of[this.a,this.b])a.viewport.set(0,0,Math.ceil(e/this.w*r.width),Math.ceil(n/this.h*r.height));this.k2.set(e/this.w,n/this.h),this.edge.set(s?1:(e-1)/this.w,s?1:(n-1)/this.h),this.edge2.set(s?1:(e-3)/this.w,s?1:(n-3)/this.h)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}cut(){this.first=!0}render(t,e,n,s){let r=this.r;e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.first&&(this.pv.copy(this.vp),this.first=!1),r.setRenderTarget(this.rt),r.clear(),r.render(t,e),this.calls=r.info.render.calls,this.tris=r.info.render.triangles;let a=this.down.uniforms,o=this.blur.uniforms,c=this.fin.uniforms;a.t.value=this.rt.texture,a.p.value.set(1/this.w,1/this.h),this.pass(this.down,this.a);for(let l of[.9,2.2])o.t.value=this.a.texture,o.p.value.set(l/this.a.width,0),this.pass(this.blur,this.b),o.t.value=this.b.texture,o.p.value.set(0,l/this.a.height),this.pass(this.blur,this.a);c.t.value=this.rt.texture,c.d.value=this.rt.depthTexture,c.g.value=this.a.texture,c.inv.value.copy(this.vp).invert(),c.prev.value.copy(this.pv),c.amt.value=this.q==="low"?0:Math.min(1.1,.0105/Math.max(n,.004)),c.sp.value=s,this.pass(this.fin,null),this.pv.copy(this.vp)}};function Pm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Se;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Im(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Im(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Im(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new de(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function ef(i,t){if(t===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===kr||t===ja){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===kr)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Lm(i){let t=new Map,e=new Map,n=i.clone();return Nm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Nm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Nm(i.children[n],t.children[n],e)}var Kr=class extends ui{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new cf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new Pc(e,Kt.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Pc(e,Kt.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new bf(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Di.extractUrlBase(t);a=Di.resolveURL(l,this.path)}else a=Di.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Ir(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Bm){try{a[Kt.KHR_BINARY_GLTF]=new wf(t)}catch(u){s&&s(u);return}r=JSON.parse(a[Kt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Kt.KHR_MATERIALS_UNLIT:a[u]=new of;break;case Kt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tf(r,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:a[u]=new Ef;break;case Kt.KHR_MESH_QUANTIZATION:a[u]=new Af;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function wS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Pe(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},af=class{constructor(t){this.parser=t,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new vt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],en);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ns(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wa(h),l.distance=u;break;case"spot":l=new Va(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},of=class{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return ze}extendParams(t,e,n){let s=[];t.color=new vt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],en),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,ge))}return Promise.all(s)}},lf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},cf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ut(r,r)}return Promise.all(s)}},hf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},uf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ff=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new vt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],en)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,ge)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new vt().setRGB(r[0],r[1],r[2],en),Promise.all(s)}},gf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},xf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new vt().setRGB(r[0],r[1],r[2],en),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,ge)),Promise.all(s)}},_f=class{constructor(t){this.parser=t,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Pe(this.parser,t,this.name)!==null?ke:null}extendMaterialParams(t,e){let n=Pe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Mf=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Sf=class{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Pc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},bf=class{constructor(t){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let _=new It,g=new W,m=new De,v=new W(1,1,1),S=new yn(p.geometry,p.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&v.fromBufferAttribute(c.SCALE,w),S.setMatrixAt(w,_.compose(g,m,v));let y=null;for(let w in c)if(w==="_COLOR_0"){let M=c[w];S.instanceColor=new We(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let x=S.geometry;y=new Se,y.name=x.name;for(let b in x.attributes)y.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)y.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)y.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),S.geometry=y}let M=c[w];y.setAttribute(w,new We(M.array,M.itemSize,M.normalized))}we.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Bm="glTF",ao=12,Dm={JSON:1313821514,BIN:5130562},wf=class{constructor(t){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ao,r=new DataView(t,ao),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Dm.JSON){let l=new Uint8Array(t,ao+a,o);this.content=n.decode(l)}else if(c===Dm.BIN){let l=ao+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Cf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Cf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Yr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}u(f)},o,l,en,d)})})}},Ef=class{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Af=class{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}},Lc=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,p=t*l,_=p-l,g=-2*f+3*d,m=f-d,v=1-g,S=m-d+u;for(let y=0;y!==o;y++){let w=a[_+y+o],M=a[_+y+c]*h,x=a[p+y+o],b=a[p+y]*h;r[y]=v*w+S*M+g*x+m*b}return r}},TS=new De,Rf=class extends Lc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return TS.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Um={9728:Oe,9729:Me,9984:Ul,9985:Br,9986:Bs,9987:In},Fm={33071:qn,33648:mr,10497:Bn},nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ES={CUBICSPLINE:void 0,LINEAR:Es,STEP:Ts},sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function AS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function Gs(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function _i(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function RS(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function CS(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function IS(i){let t,e=i.extensions&&i.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+rf(e.attributes):t=i.indices+":"+rf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+rf(i.targets[n]);return t}function rf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function If(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var LS=new It,Pf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new wS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ps(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gs(r,o,s),_i(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Di.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=nf[s.type],o=Yr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new de(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=nf[s.type],l=Yr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==u){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=e.cache.get(v);S||(_=new l(o,m*f,s.count*f/h),S=new Mr(_,f/h),e.cache.add(v,S)),g=new Sr(S,c,d%f/h,p)}else o===null?_=new l(s.count*c):_=new l(o,d,s.count*c),g=new de(_,c,p);if(s.sparse!==void 0){let m=nf.SCALAR,v=Yr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new v(a[1],S,s.sparse.count*m),M=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new de(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,b=w.length;x<b;x++){let C=w[x];if(g.setX(C,M[x*c]),c>=2&&g.setY(C,M[x*c+1]),c>=3&&g.setZ(C,M[x*c+2]),c>=4&&g.setW(C,M[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Um[d.magFilter]||Me,h.minFilter=Um[d.minFilter]||In,h.wrapS=Fm[d.wrapS]||Bn,h.wrapT=Fm[d.wrapT]||Bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Oe&&h.minFilter!==Me,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let _=f;e.isImageBitmapLoader===!0&&(_=function(g){let m=new qe(g);m.needsUpdate=!0,f(m)}),e.load(Di.resolveURL(d,r.path),_,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),_i(d,a),d.userData.mimeType=a.mimeType||PS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Kt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Tr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new wr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return kn}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[Kt.KHR_MATERIALS_UNLIT]){let u=s[Kt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new vt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],en),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,ge)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=_e);let h=r.alphaMode||sf.OPAQUE;if(h===sf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===sf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ze&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ut(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ze&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ze){let u=r.emissiveFactor;o.emissive=new vt().setRGB(u[0],u[1],u[2],en)}return r.emissiveTexture!==void 0&&a!==ze&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,ge)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),_i(u,r),e.associations.set(u,{materials:t}),r.extensions&&Gs(s,u,r),u})}createUniqueName(t){let e=me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Om(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],h=IS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Om(new Se,l,e),l.mode===Jn.TRIANGLE_STRIP?d=d.then(f=>ef(f,ja)):l.mode===Jn.TRIANGLE_FAN&&(d=d.then(f=>ef(f,kr))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?AS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],g=a[f],m,v=l[f];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&y?new Aa(_,v):new Vt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Jn.LINES)m=new Ca(_,v);else if(g.mode===Jn.LINE_STRIP)m=new Cs(_,v);else if(g.mode===Jn.LINE_LOOP)m=new Ia(_,v);else if(g.mode===Jn.POINTS)m=new Pa(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&CS(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),_i(m,r),g.extensions&&Gs(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Gs(s,u[0],r),u[0];let d=new xe;r.extensions&&Gs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(yc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new si(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),_i(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new It;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ra(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let S=0,y=d.length;S<y;S++){let w=d[S],M=f[S],x=p[S],b=_[S],C=g[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,M,x,b,C);if(T)for(let L=0;L<T.length;L++)m.push(T[L])}let v=new Cr(r,void 0,m);return _i(v,s),v})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,LS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new W().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new br:l.length>1?h=new xe:l.length===1?h=l[0]:h=new we,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),_i(h,r),r.extensions&&Gs(n,h,r),r.matrix!==void 0){let u=new It;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new xe;n.name&&(r.name=s.createUniqueName(n.name)),_i(r,n),n.extensions&&Gs(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Lm(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof vn||d instanceof qe)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ls[r.path]===ls.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(ls[r.path]){case ls.weights:h=Pi;break;case ls.rotation:h=hi;break;case ls.translation:case ls.scale:h=Ni;break;default:n.itemSize===1?h=Pi:h=Ni;break}let u=s.interpolation!==void 0?ES[s.interpolation]:Es,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let _=new h(c[f]+"."+ls[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=If(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof hi?Rf:Lc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function NS(i,t,e){let n=t.attributes,s=new zn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new W(c[0],c[1],c[2]),new W(l[0],l[1],l[2])),o.normalized){let h=If(Yr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new W,c=new W;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=If(Yr[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Om(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Cf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return Yt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),_i(i,t),NS(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?RS(i,t.targets,e):i})}var zm=1024,km=482,Nc={C:[-.03,1.215,-.62,0,-.012,11.5,0,256,1024,226],L:[1.05,.985,.97,-.17,-.035,17,0,0,512,256],R:[-1.05,.985,.97,.17,-.035,17,512,0,512,256]},Hm=[[[]],[["C"],["L"],["C"],["R"]],[["C","L"],["C","R"]],[["C","L","R"]]],Dc=class{constructor(t){this.rt=new Be(zm,km,{type:Ye,samples:t==="low"?0:2}),this.rt.scissorTest=!0,this.n=0,this.mode=1,this.cam={};for(let e in Nc){let n=Nc[e];(this.cam[e]=new Fe(n[5],n[8]/n[9],.12,9e3)).layers.set(0)}this.e=new un(0,0,0,"YXZ"),this.q=new De,this.calls=0,this.mat=os(new ze({map:this.rt.texture,color:new vt(.84,.87,.89),fog:!1}))}bind(t,e){let n=Nc[e],s=t.geometry.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(n[6]+s.getX(r)*n[8])/zm,(n[7]+(1-s.getY(r))*n[9])/km);t.material=this.mat,t.castShadow=!1}render(t,e,n,s,r){let a=s.map(c=>c.visible),o=t.shadowMap.autoUpdate;s.forEach(c=>{c.visible=!1}),t.shadowMap.autoUpdate=!1,r.mirror(!0),this.n++,this.calls=0;for(let c of this.first?["C","L","R"]:Hm[this.mode][this.n%Hm[this.mode].length]){let l=Nc[c],h=this.cam[c];h.position.set(l[0],l[1],l[2]).applyMatrix4(n.matrixWorld),this.e.set(l[4],l[3],0),n.getWorldQuaternion(h.quaternion).multiply(this.q.setFromEuler(this.e)),h.updateMatrixWorld(),this.rt.viewport.set(l[6],l[7],l[8],l[9]),this.rt.scissor.copy(this.rt.viewport),t.setRenderTarget(this.rt),t.clear(),t.render(e,h),this.calls+=t.info.render.calls}this.first=!1,r.mirror(!1),t.shadowMap.autoUpdate=o,s.forEach((c,l)=>{c.visible=a[l]})}};function oo(i,t){let e=new Map;i.updateMatrix(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry;for(let c of Object.keys(r.attributes))/^color_/.test(c)&&(r.setAttribute("color",r.attributes[c]),r.deleteAttribute(c));r.attributes.color||r.setAttribute("color",new de(new Float32Array(r.attributes.position.count*3).fill(1),3));let a=t(s.material.name.split(".")[0]),o=a.uuid+Object.keys(r.attributes).sort();e.has(o)||e.set(o,[a,[]]),e.get(o)[1].push(r)});let n=new xe;n.name=i.name,n.position.copy(i.position),n.quaternion.copy(i.quaternion);for(let[s,r]of e.values()){let a=new Vt(r.length>1?Pm(r):r[0],s);a.receiveShadow=!0,a.castShadow=!s.transparent,n.add(a)}return n}var Nf=(i,t,e={})=>({map:i,normalMap:t,normalScale:new Ut(1,1),vertexColors:!0,roughness:.34,metalness:.12,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.55,side:_e,...e}),Vs=i=>(i.flipY=!1,i),Gm=-.35,Lf=12,Uc=class{async load(t,e){let n=await new Kr().loadAsync("car.glb?v=20261231b"),s=Vs(Zt("livery.jpg",!0,!1)),r=Vs(Zt("gaps_sedan.png",!1,!1)),a=Zt("carbon.jpg"),o=Zt("flock.jpg"),c=Zt("cloth.jpg"),l=Zt("grille.jpg"),h=Vs(Zt("tyrewall.jpg",!0,!1)),u=Vs(Zt("panel.jpg",!0,!1)),d=B=>os(new ke({vertexColors:!0,...B})),f=B=>os(new kn({vertexColors:!0,...B})),p=this.M={paint:d(Nf(s,r)),glass:new ke({color:658961,roughness:.05,transparent:!0,opacity:.62,envMapIntensity:2.2}),lens:new ke({color:14674158,roughness:.04,transparent:!0,opacity:.16,envMapIntensity:2.6,clearcoat:1}),dark:f({color:723981,roughness:.72}),carbon:d({map:a,color:10132898,roughness:.4,clearcoat:.8,clearcoatRoughness:.16}),grille:f({map:l,color:10132122,roughness:.6,metalness:.3}),lamp:f({color:16777215,emissive:15397631,emissiveIntensity:3.4,roughness:.2,vertexColors:!1}),tail:d({color:5899782,emissive:16716808,emissiveIntensity:.35,roughness:.22,clearcoat:1,vertexColors:!1}),metal:f({color:10132639,metalness:1,roughness:.32}),chrome:f({color:15001320,metalness:1,roughness:.12,envMapIntensity:1.5}),tyre:f({map:h,color:14211288,roughness:.84}),rim:f({color:6251625,metalness:.9,roughness:.27,envMapIntensity:1.7}),cage:f({color:9278102,roughness:.45}),flock:f({map:o,color:2895152,roughness:.95}),seat:f({color:1316120,roughness:.92}),red:d({color:11736332,roughness:.35,clearcoat:.6}),orange:d({color:14710298,roughness:.45,clearcoat:.4}),glove:f({map:c,color:14999506,roughness:.85}),gloved:f({color:1513499,roughness:.9}),suit:f({map:c,color:2909810,roughness:.92}),suede:f({map:o,color:2303015,roughness:.97}),foam:f({map:c,color:2771590,roughness:.95}),caliper:d({color:14710298,roughness:.4,clearcoat:.7}),mirror:f({color:13161176,metalness:1,roughness:.06,vertexColors:!1})};p.pside=p.ptop=p.pfront=p.prear=p.paint,p.rubber=p.dark;let _={};for(let[B,X,tt]of[["carbon",.42,{color:new vt(9409175),clearcoatRoughness:.3}],["flock",.6,{color:new vt(5000787)}],["dark",.4],["metal",.55,{color:new vt(7172211),roughness:.5}],["chrome",.6,{color:new vt(11119791),roughness:.3}],["cage",.6,{color:new vt(11120306)}],["red",.5],["orange",.5],["suede",.5,{color:new vt(3882305)}],["foam",.5],["glove",.7],["gloved",.6,{color:new vt(2369066)}],["suit",.7],["lamp",1,{emissiveIntensity:.5}],["seat",.4]]){let ot=_[B]=os(p[B].clone());ot.envMapIntensity=X,Object.assign(ot,tt||{})}this.cv=document.createElement("canvas"),this.cv.width=1024,this.cv.height=294,this.cg=this.cv.getContext("2d"),this.ct=new Kn(this.cv),this.ct.colorSpace=ge,this.ct.flipY=!1,this.ct.anisotropy=4;let g=f({color:131843,emissive:16777215,emissiveMap:this.ct,emissiveIntensity:1.25,roughness:.25,envMapIntensity:.4,vertexColors:!1}),m=f({map:u,color:16777215,emissive:16777215,emissiveMap:u,emissiveIntensity:.1,roughness:.6,envMapIntensity:.4,vertexColors:!1}),v=this.root=new xe,S=this.body=new xe;v.add(S),v.rotation.order=S.rotation.order="YXZ";let y=B=>n.scene.getObjectByName(B),w=B=>oo(y(B),X=>p[X]||p.dark),M=B=>oo(y(B),X=>_[X]||p[X]||p.dark);for(let B of["paint","trim","glass","driver","simple"])S.add(this[B]=w(B));for(let B of["inside","cockpit","steer","fore","upper"])S.add(this[B]=M(B));this.screen=oo(y("screen"),()=>g),this.panel=oo(y("panel"),()=>m),S.add(this.screen,this.panel);for(let B of this.paint.children)B.material===p.flock&&(B.material=os(_.flock.clone()),B.material.color.set(9146004));for(let B of["carbon","red","orange"]){let X=_[B],tt=f({map:X.map,color:X.color,roughness:X.roughness*.85});tt.envMapIntensity=X.envMapIntensity;for(let ot of[this.inside,this.cockpit,this.steer,this.fore,this.upper])for(let q of ot.children)q.material===X&&(q.material=tt)}this.mirrors=new Dc(e),this.glassM={};for(let B of["C","L","R"]){let X=this.glassM[B]=oo(y("mirror"+B),()=>p.mirror);S.add(X),this.mirrors.bind(X.children[0],B)}this.led=new yn(new is(.0052,12,8),os(new ze),Lf);let x=new It;this.ledC=new vt;for(let B=0;B<Lf;B++)this.led.setMatrixAt(B,x.makeTranslation(Gm+(5.5-B)*.0238,1.0105,.704)),this.led.setColorAt(B,this.ledC.set(1118481));this.led.frustumCulled=!1,S.add(this.led),this.arms=[1,-1].map(B=>{let X=B>0?this.fore:this.fore.clone(),tt=B>0?this.upper:this.upper.clone();return B<0&&S.add(X,tt),{s:B,f:X,u:tt,w:new W}}),this.inOnly=[this.cockpit,this.steer,this.screen,this.panel,this.led,this.glassM.C,...this.arms.flatMap(B=>[B.f,B.u])],this.outOnly=[this.driver,this.simple,this.glass],this.inn=null,this.cockpit_(!1);let b=w("wheel"),C=w("caliper");this.wheels=[];for(let[B,X]of[[.835,1.44],[-.835,1.44],[.835,-1.38],[-.835,-1.38]]){let tt=new xe,ot=new xe,q=b.clone(),it=C.clone();B<0&&(q.rotation.y=Math.PI,it.rotation.y=Math.PI),ot.add(q),tt.add(ot,it),tt.position.set(B,.335,X),v.add(tt),this.wheels.push({h:tt,s:ot,x:B})}this.info={},this.swing(0),v.traverse(B=>{B.isMesh&&!B.material.transparent&&(B.renderOrder=-1)});let T=document.createElement("canvas");T.width=T.height=128;let L=T.getContext("2d");L.filter="blur(9px)",L.fillStyle="#000",L.fillRect(26,18,76,92),this.ao=new Vt(new Mn(2.9,6.4).rotateX(-Math.PI/2),new ze({map:new Kn(T),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.ao.renderOrder=1,v.add(this.ao),t.add(v);let I=this.N=150,D=new ss,R=new Mn(1,1);D.index=R.index,D.setAttribute("position",R.attributes.position),D.setAttribute("uv",R.attributes.uv),this.pA=new We(new Float32Array(I*4),4),this.pB=new We(new Float32Array(I*4),4),D.setAttribute("aA",this.pA),D.setAttribute("aB",this.pB),D.instanceCount=I,this.puffs=Array.from({length:I},()=>({t:9,l:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,c:0,a:0,r:0})),this.pi=0;let F=new Vt(D,new Qe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aA,aB; varying vec2 u; varying vec4 b; void main(){ u=uv; b=aB; vec4 p=viewMatrix*vec4(aA.xyz,1.); float c=cos(aB.y),s=sin(aB.y); p.xy+=mat2(c,s,-s,c)*position.xy*aA.w; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 u; varying vec4 b; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 q=u*2.-1.; float r=dot(q,q), a=smoothstep(1.,.0,r)*(.45+.75*n(u*4.+b.y*9.))*b.x; if(a<.004) discard; gl_FragColor=vec4(mix(vec3(.80,.81,.83),vec3(.62,.49,.34),b.z)*(.82+.25*u.y),a); }`}));F.frustumCulled=!1,F.renderOrder=20,t.add(F);let O=this.S=700,z=new Se,H=[];this.sp=new de(new Float32Array(O*12),3),this.sa=new de(new Float32Array(O*4),1);for(let B=0;B<O;B++)H.push(B*4,B*4+1,B*4+2,B*4+1,B*4+3,B*4+2);z.setAttribute("position",this.sp),z.setAttribute("a",this.sa),z.setIndex(H);let G=new Vt(z,new Qe({transparent:!0,depthWrite:!1,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"attribute float a; varying float k; void main(){ k=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(.02,.02,.022,k); }"}));G.frustumCulled=!1,G.renderOrder=2,t.add(G),this.si=0,this.lastW=[null,null,null,null],this.dashT=0}puff(t,e,n,s,r,a,o,c,l){this.pi=(this.pi+1)%this.N,Object.assign(this.puffs[this.pi],{t:0,l:o,x:t,y:e,z:n,vx:s,vy:.5+Math.random()*.6,vz:r,s:a,c,a:l,r:Math.random()*6.28})}cockpit_(t){if(this.inn===t)return;this.inn=t;for(let n of this.inOnly)n.visible=t;for(let n of this.outOnly)n.visible=!t;let e=t?this.mirrors.mat:this.M.mirror;this.glassM.L.children[0].material=this.glassM.R.children[0].material=e,this.mirrors.first=!0}swing(t){this.steer.rotation.z=-t*3.4,this.steer.updateMatrix();for(let e of this.arms){let n=e.w.set(e.s*.1875,-.027,-.122).applyMatrix4(this.steer.matrix),s=Gm+e.s*.205,r=.9,a=-.08,o=.268,c=.3,l=DS.set(s-n.x,r-n.y,a-n.z),h=Math.min(l.length(),o+c-.004);l.normalize();let u=(o*o-c*c+h*h)/(2*h),d=Math.sqrt(Math.max(0,o*o-u*u)),f=US.set(e.s*.75,-1,-.15);f.addScaledVector(l,-f.dot(l)).normalize();let p=FS.copy(n).addScaledVector(l,u).addScaledVector(f,d);e.f.position.copy(n),e.f.quaternion.setFromUnitVectors(Wm,Vm.copy(p).sub(n).normalize()),e.u.position.copy(p),e.u.quaternion.setFromUnitVectors(Wm,Vm.set(s,r,a).sub(p).normalize())}}reflect(t,e){this.inn&&this.mirrors.render(t,e.scene,this.body,[this.cockpit,this.steer,this.screen,this.panel,this.led,this.glassM.C,this.glassM.L,this.glassM.R,...this.arms.flatMap(n=>[n.f,n.u])],e)}update(t,e,n){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(-t.pitch,t.yaw,t.roll),this.body.rotation.set(-t.dive,0,-t.lean),this.inn&&(this.swing(t.steer),this.shift(t)),this.M.tail.emissiveIntensity=n?5.5:.35;for(let h=0;h<4;h++){let u=this.wheels[h];u.h.rotation.y=h<2?t.steer:0,u.s.rotation.x=t.wheelA%6.28318;let d=t.wheels[h].y-t.y-(h<2?1.33:-1.49)*Math.tan(t.pitch)-(u.x>0?.82:-.82)*Math.tan(t.roll);u.h.position.y=.335+Math.max(-.06,Math.min(.05,d))*.8}let s=t.speed,r=Math.sin(t.yaw),a=Math.cos(t.yaw),o=r*t.vx+a*t.vy,c=a*t.vx-r*t.vy,l=!1;for(let h=0;h<4;h++){let u=h<2?1.44:-1.38,d=h&1?-.835:.835,f=t.x+r*u+a*d,p=t.z+a*u-r*d,_=t.wheels[h],g=h<2?Math.max(t.slipF-1.15,t.lock*.8):t.slipR-1.05,m=_.y+.012,v=_.type<2,S=v?Math.min(.62,Math.max(0,g)*.75):0;if(S>.05&&s>4&&t.air<.05){let y=this.lastW[h];if(!y)this.lastW[h]={x:f,y:m,z:p,k:0};else if(Math.hypot(y.x-f,y.z-p)>.32){let w=f-y.x,M=p-y.z,x=Math.hypot(w,M),b=M/x*.13,C=-w/x*.13;x<4&&(this.si=(this.si+1)%this.S,this.sp.array.set([y.x+b,y.y,y.z+C,y.x-b,y.y,y.z-C,f+b,m,p+C,f-b,m,p-C],this.si*12),this.sa.array.set([y.k,y.k,S,S],this.si*4),l=!0),this.lastW[h]={x:f,y:m,z:p,k:S}}g>.35&&Math.random()<e*34&&this.puff(f,m+.2,p,o*.25,c*.25,.8,.9+Math.random()*.7,0,Math.min(.34,g*.22))}else this.lastW[h]=null;!v&&s>5&&Math.random()<e*Math.min(40,s*(_.type===3?1.3:.5))&&this.puff(f,m+.15,p,o*.35+(Math.random()-.5)*3,c*.35+(Math.random()-.5)*3,_.type===3?1.3:.9,.8+Math.random()*.8,1,_.type===3?.5:.28)}l&&(this.sp.needsUpdate=this.sa.needsUpdate=!0);for(let h=0;h<this.N;h++){let u=this.puffs[h],d=this.pA.array,f=this.pB.array;u.t+=e;let p=u.t/u.l;if(p>=1){d[h*4+3]=0,f[h*4]=0;continue}u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.vx*=1-1.6*e,u.vz*=1-1.6*e,d.set([u.x,u.y,u.z,u.s*(1+p*3.2)],h*4),f.set([u.a*(1-p)*Math.min(1,p*8),u.r+u.t*.4,u.c,0],h*4)}this.pA.needsUpdate=this.pB.needsUpdate=!0,this.ao.position.y=.03-Math.max(0,t.y-(t.yg0??t.y)),this.dashT-=e,this.inn&&this.dashT<=0&&(this.dashT=.06,this.dash(t))}shift(t){let e=t.rpm/7600,n=e>.965&&t.gear<6,s=n&&performance.now()%130<65;for(let r=0;r<Lf;r++){let a=n?s:e>.6+r*.031;this.ledC.setRGB(...a?n?[.5,.9,6]:r<5?[.15,3.4,.5]:r<9?[4.6,2.1,.1]:[5.5,.22,.1]:[.02,.02,.022]),this.led.setColorAt(r,this.ledC)}this.led.instanceColor.needsUpdate=!0}dash(t){let e=this.cg,n='"Helvetica Neue",Arial',s=(c,l,h,u,d,f="left")=>{e.textAlign=f,e.font=u+" "+n,e.fillStyle=d,e.fillText(c,l,h)},r=this.info,a=c=>30+c/8e3*964;e.fillStyle="#04070a",e.fillRect(0,0,1024,294),e.fillStyle="#16222a",e.fillRect(30,40,964,40),e.fillStyle="#5a1510",e.fillRect(a(7300),40,a(8e3)-a(7300),40);let o=Math.min(8e3,t.rpm);e.fillStyle=o>7300?"#ff3a22":o>6400?"#f6a822":"#35d8b2",e.fillRect(30,40,a(o)-30,40),e.fillStyle="#04070a";for(let c=0;c<=80;c++)e.fillRect(30+c*12.05,40,2,40);e.fillStyle="#fff",e.fillRect(a(o)-3,34,6,52);for(let c=0;c<=8;c++)s(c,Math.max(38,Math.min(986,a(c*1e3))),30,"700 26px",c>7?"#ff6a55":"#aebac0","center");e.fillStyle="#e08a20",e.fillRect(412,98,200,180),s(t.rev?"R":t.speed<.5&&t.input.throttle<.05?"N":t.gear,512,254,"800 190px","#04070a","center"),s(Math.round(Math.abs(t.kmh)),268,206,"800 128px","#f4f4ec","right"),s("km/h",284,206,"600 34px","#8fa3aa"),s(Math.round(t.rpm/50)*50,268,268,"700 44px","#aebac0","right"),s("rpm",284,268,"600 30px","#8fa3aa"),[[r.a,r.av],[r.b,r.bv],[r.c,r.cv]].forEach(([c,l],h)=>{c!=null&&(s(c,640,140+h*62,"600 32px","#8fa3aa"),s(l,994,142+h*62,"700 50px","#f4f4ec","right"))}),this.ct.needsUpdate=!0}},DS=new W,US=new W,FS=new W,Vm=new W,Wm=new W(0,0,-1);var Zr=[1900,3900,6600],Fc=class{start(){if(this.ac){this.ac.resume();return}let t=this.ac=new AudioContext,e=this.out=t.createGain(),n=t.createDynamicsCompressor(),s=t.sampleRate;n.threshold.value=-14,n.ratio.value=5,e.gain.value=this.mute?0:.8,e.connect(n).connect(t.destination);let r=this.nb=t.createBuffer(1,s*3,s);{let u=r.getChannelData(0),d=0;for(let f=0;f<u.length;f++)d=d*.4+(Math.random()*2-1)*.6,u[f]=d}let a=(u,d)=>{let f=Math.round(120/u*s),p=12,_=t.createBuffer(1,f*p,s),g=_.getChannelData(0),m=[0,.118,.25,.386,.5,.632,.75,.868],v=[1,.72,.92,.8,1,.7,.95,.78];for(let y=0;y<p;y++)for(let w=0;w<8;w++){let M=Math.floor((y+m[w])*f),x=v[w]*(.92+Math.random()*.16),b=d?150:230,C=(d?118:88)*(1+(w&1)*.13),T=Math.min(f*1.3,s*.035);for(let L=0;L<T;L++){let I=L/s,D=Math.exp(-I*b)*Math.min(1,L/9);g[(M+L)%g.length]+=x*D*(Math.sin(6.283*C*I+4*Math.exp(-I*420))+(d?.55:.22)*Math.sin(6.283*C*2.7*I)+(d?.5:.3)*(Math.random()*2-1)*Math.exp(-I*480))}}let S=0;for(let y of g)S=Math.max(S,Math.abs(y));for(let y=0;y<g.length;y++)g[y]=Math.tanh(g[y]/S*(d?2.1:1.3))*.7;return _},o=(u,d,f,p)=>{let _=t.createBiquadFilter();return _.type=u,_.frequency.value=d,f&&(_.Q.value=f),p&&(_.gain.value=p),_};this.eng=t.createGain(),this.eng.gain.value=0,this.lp=o("lowpass",2400),this.eng.connect(o("peaking",210,.9,5)).connect(o("peaking",1150,1,4)).connect(this.lp).connect(e),this.L=Zr.flatMap(u=>[1,0].map(d=>{let f=t.createBufferSource(),p=t.createGain();return f.buffer=a(u,d),f.loop=!0,p.gain.value=0,f.connect(p).connect(this.eng),f.start(),{s:f,g:p,rpm:u,load:d}}));let c=(u,d,f)=>{let p=t.createBufferSource(),_=o(u,d,f),g=t.createGain();return p.buffer=r,p.loop=!0,g.gain.value=0,p.connect(_).connect(g).connect(e),p.start(0,Math.random()*2),{b:_,g}};this.wind=c("bandpass",700,.5),this.roll=c("lowpass",260,.7),this.skid=c("bandpass",980,7),this.skid2=c("bandpass",1480,9),this.dirt=c("lowpass",900,.5),this.scr=c("bandpass",2300,1.2);let l=this.wo=t.createOscillator(),h=this.whine=t.createGain();l.type="sawtooth",h.gain.value=0,l.connect(o("bandpass",1600,1.4)).connect(h).connect(e),l.start()}set(t){this.mute=!t,this.ac&&this.out.gain.setTargetAtTime(t?.8:0,this.ac.currentTime,.05)}hush(t){this.ac&&this.out.gain.setTargetAtTime(t||this.mute?0:.8,this.ac.currentTime,.08)}burst(t,e,n,s="lowpass"){let r=this.ac;if(!r)return;let a=r.createBufferSource(),o=r.createBiquadFilter(),c=r.createGain(),l=r.currentTime;a.buffer=this.nb,o.type=s,o.frequency.value=t,c.gain.setValueAtTime(e,l),c.gain.exponentialRampToValueAtTime(.001,l+n),a.connect(o).connect(c).connect(this.out),a.start(l,Math.random()*2,n+.05)}beep(t,e=.12){let n=this.ac;if(!n)return;let s=n.createOscillator(),r=n.createGain(),a=n.currentTime;s.frequency.value=t,r.gain.setValueAtTime(.12,a),r.gain.exponentialRampToValueAtTime(.001,a+e),s.connect(r).connect(this.out),s.start(),s.stop(a+e)}rivals(t,e,n,s){let r=this.ac;if(!r||!this.L)return;this.V??=[0,1,2].map(l=>{let h=r.createBufferSource(),u=r.createBiquadFilter(),d=r.createStereoPanner(),f=r.createGain();return h.buffer=this.L[2].s.buffer,h.loop=!0,u.type="lowpass",f.gain.value=0,h.connect(u).connect(d).connect(f).connect(this.out),h.start(0,l*.13),{s:h,b:u,p:d,g:f}});let a=r.currentTime,o=(l,h,u=.06)=>l.setTargetAtTime(h,a,u),c=t.filter(l=>!l.me&&l.dist<140).sort((l,h)=>l.dist-h.dist);this.V.forEach((l,h)=>{let u=c[h];if(!u)return o(l.g.gain,0,.1);let d=u.car,f=Math.max(3,u.dist),p=((d.x-e.x)*n.x+(d.z-e.z)*n.z)/f;o(l.s.playbackRate,d.rpm/3900*(1+(u.num%7-3)*.012),.03),o(l.g.gain,Math.min(.34,2.6/f)*(.45+.55*d.input.throttle)*(s?.6:1)),o(l.b.frequency,600+26e3/(f+8)),o(l.p.pan,Math.max(-.8,Math.min(.8,p)))})}quiet(){this.V?.forEach(t=>t.g.gain.setTargetAtTime(0,this.ac.currentTime,.05))}update(t,e,n){if(!this.ac)return;let s=this.ac.currentTime,r=(d,f,p=.03)=>d.setTargetAtTime(f,s,p),a=t.speed,o=t.rpm;this.th=(this.th||0)+((t.cut>0?0:t.input.throttle)-(this.th||0))*Math.min(1,e*14);let c=Zr.map((d,f)=>o<d?f?Math.max(0,(o-Zr[f-1])/(d-Zr[f-1])):1:f<2?Math.max(0,(Zr[f+1]-o)/(Zr[f+1]-d)):1);this.L.forEach((d,f)=>{r(d.s.playbackRate,o/d.rpm,.015),r(d.g.gain,Math.sqrt(c[f>>1])*(d.load?.1+.9*this.th:.62*(1-this.th*.85)),.025)}),r(this.eng.gain,.34+.16*this.th),r(this.lp.frequency,(n?1500:2300)+this.th*2600+o*.25),r(this.wo.frequency,180+Math.abs(t.vx)*21),r(this.whine.gain,(n?.045:.012)*Math.min(1,a/25)),r(this.wind.g.gain,Math.min(.42,a*a*62e-6)*(n?.7:1)),r(this.wind.b.frequency,450+a*13),r(this.roll.g.gain,Math.min(.35,a*.006));let l=t.wheels.reduce((d,f)=>d+(f.type>1?.25:0),0),h=t.wheels.some(d=>d.type===1),u=t.air>.05||l>.6||a<5?0:Math.max(0,t.slipF-.92,t.slipR-.92,t.lock*.5);r(this.skid.g.gain,Math.min(.5,u*.8),.05),r(this.skid2.g.gain,Math.min(.24,u*.4),.05),r(this.skid.b.frequency,860+a*4+Math.sin(s*9)*30),r(this.dirt.g.gain,Math.min(.7,l*a*.03)+(h?Math.min(.4,a*.012):0)),r(this.dirt.b.frequency,h&&l<.3?210:900),r(this.scr.g.gain,t.scrape>.3&&a>2?Math.min(.4,a*.012):0),t.shifted&&(t.shifted>0?this.burst(380,.5,.09):this.burst(900,.22,.07),t.shifted=0),t.hit>1.2&&(this.burst(240,Math.min(1.4,t.hit*.13),.32),this.burst(2600,Math.min(.5,t.hit*.05),.18,"bandpass"))}};var Sn={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,VIEW:8,START:9,LS:10,RS:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},Ws=16,Jr=.15,Df=.06,OS=.5,BS=.3,zS=300,kc=new Uint8Array(Ws),Oc=new Uint8Array(Ws),Hc=new Uint8Array(Ws),Gc=new Uint16Array(Ws),wt={known:0,active:!1,seen:!1,index:-1,id:"",mapping:"",gp:null,lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,usingPad:!1,onEvent:null,onDevice:null},Bc=0,zc=!1,Xm=-1e9;function Ym(){kc.fill(0),Oc.fill(0),Hc.fill(0),Gc.fill(0),wt.lx=0,wt.ly=0,wt.rx=0,wt.ry=0,wt.lt=0,wt.rt=0,wt.active=!1,wt.gp=null}function lo(i){wt.usingPad!==i&&(wt.usingPad=i,wt.onDevice&&wt.onDevice(i))}function Km(){lo(!0)}window.addEventListener("keydown",()=>lo(!1));window.addEventListener("mousedown",()=>lo(!1));window.addEventListener("gamepadconnected",i=>{let t=i.gamepad;wt.known++,wt.seen=!0,Bc=0,t&&t.mapping!=="standard"&&(wt.id=t.id||"?",wt.mapping=t.mapping||"(none)"),wt.onEvent&&wt.onEvent(t&&t.mapping==="standard"?"connected":"nonstandard",t?t.id:"")});window.addEventListener("gamepaddisconnected",i=>{let t=i.gamepad;wt.known=Math.max(0,wt.known-1),t&&t.index===wt.index&&(wt.index=-1,wt.id="",wt.mapping="",Ym()),wt.onEvent&&wt.onEvent("disconnected",t?t.id:""),lo(!1)});function kS(i,t){let e=Math.sqrt(i*i+t*t);if(!(e>Jr))return 0;let n=Math.min(1,(e-Jr)/(1-Jr));return n*(.55+.45*n)/e}function HS(i,t){let e=Math.sqrt(i*i+t*t);if(!(e>Jr))return 0;let n=Math.min(1,(e-Jr)/(1-Jr));return n*n*(.4+.6*n)/e}function qm(i){return i>Df?Math.min(1,(i-Df)/(.98-Df)):0}function Zm(i){for(let f=0;f<Ws;f++)Hc[f]=0;if(typeof navigator>"u"||!navigator.getGamepads)return;if(wt.known<=0&&wt.index<0){if(Bc-=i,Bc>0)return;Bc=1}let t=null;try{t=navigator.getGamepads()}catch{return}if(!t)return;let e=wt.index>=0?t[wt.index]:null;if(!e||!e.connected||e.mapping!=="standard"){e=null,wt.index=-1;let f=null;for(let p=0;p<t.length;p++){let _=t[p];if(!(!_||!_.connected)){if(_.mapping==="standard"){e=_,wt.index=p;break}f||(f=_)}}if(!e){wt.active&&Ym(),f?(wt.seen=!0,wt.id=f.id||"?",wt.mapping=f.mapping||"(none)"):(wt.id="",wt.mapping="");return}wt.id=e.id||"controller",wt.mapping="standard",wt.seen=!0}wt.gp=e,wt.active=!0;let n=e.buttons,s=Math.min(Ws,n.length),r=!1;for(let f=0;f<Ws;f++){Oc[f]=kc[f];let p=0;if(f<s){let _=n[f];if(f===Sn.LT||f===Sn.RT){let g=_.value;p=Oc[f]?g>BS?1:0:g>OS?1:0}else p=_.pressed?1:0}kc[f]=p,p&&!Oc[f]&&!zc&&(Hc[f]=1,Gc[f]<60&&Gc[f]++,r=!0)}let a=e.axes,o=a.length>0?a[0]:0,c=a.length>1?a[1]:0,l=a.length>2?a[2]:0,h=a.length>3?a[3]:0,u=kS(o,c);wt.lx=o*u,wt.ly=c*u;let d=HS(l,h);if(wt.rx=l*d,wt.ry=h*d,wt.lt=s>Sn.LT?qm(n[Sn.LT].value):0,wt.rt=s>Sn.RT?qm(n[Sn.RT].value):0,zc){zc=!1;return}(r||Math.abs(wt.lx)+Math.abs(wt.ly)+Math.abs(wt.rx)+Math.abs(wt.ry)>.5||wt.lt>.4||wt.rt>.4)&&lo(!0)}function Uf(i){return kc[i]===1}function Xs(i){return Hc[i]===1}function Vc(){zc=!0,Gc.fill(0)}function Jm(i,t,e){if(!wt.usingPad||!wt.gp)return;let n=performance.now();if(!(n-Xm<zS)){Xm=n;try{let s=wt.gp.vibrationActuator;if(!s||typeof s.playEffect!="function")return;let r=s.playEffect("dual-rumble",{startDelay:0,duration:e,strongMagnitude:i,weakMagnitude:t});r&&typeof r.catch=="function"&&r.catch(()=>{})}catch{}}}var Nn=(i,t,e)=>i<t?t:i>e?e:i,qs=4.95,GS=2.25,jm=1.12,vi=[{num:8,name:"Tess Quillby",team:"Quoll Electric",col:"#f2c81e"},{num:41,name:"Arlo Penhale",team:"Tin Shed Bakery",col:"#d8392b"},{num:63,name:"Mina Vostrel",team:"Lyrebird Audio",col:"#6d4bc4"},{num:15,name:"Dev Harrowgate",team:"Saltbush Solar",col:"#2f9bdc"},{num:77,name:"Bonnie Karst",team:"Galah Radio",col:"#ee7fa6"},{num:32,name:"Otis Wrenfield",team:"Numbat Plumbing",col:"#3fae5a"},{num:90,name:"Priya Lindqvale",team:"Bogong Boots",col:"#f4f4f0"},{num:54,name:"Hugo Tarrant",team:"Magpie Mowers",col:"#96d63c"}],Wc={...vi.find(i=>i.num===54),name:"Friend",team:"Magpie Mowers"},Bi={easy:{pace:[.42,.33],power:[.8,.72],ease:.16,react:[.35,.8]},medium:{pace:[.7,.6],power:[.95,.89],ease:.03,react:[.2,.55]},hard:{pace:[.85,.78],power:[1,.98],ease:0,react:[.12,.32]}},Ys=class extends Wr{constructor(t,e){super(t,e,ri);let n=t.n,s=r=>{let a=new Float32Array(n);for(let o=0;o<n;o++)a[o]=r*(t.hw[o]-1.5);return{u:a,v:this.profile(a)}};this.L=s(1),this.R=s(-1),this.off=0,this.side=0,this.hold=0,this.t0=Math.random()*99,this.stuck=0,this.form=1}think(t,e,n,s=1){let r=this.t,a=t.car,o=a.loc.s,c=r.length,l=Math.max(3,a.vx),h=r.at(r.hw,o),u=Math.min(r.at(r.wl,o+l*.5),r.at(r.wr,o+l*.5))-h<1.9,d=h-(u?1.45:jm),f=r.at(r.line,o),p=a.loc.u;this.t0+=n,this.hold-=n,this.form=s*(.985+.01*Math.sin(this.t0*.31)+.006*Math.sin(this.t0*.83+2));let _=f,g=99,m=null,v=1e9,S=-d,y=d,w=[],M=this.speedAt(o+l*.1,f+this.off)*this.form;for(let I of e){if(I===t||I.car.ghost>0)continue;let D=I.car.loc.s-o;if(D>c/2&&(D-=c),D<-c/2&&(D+=c),D<-14||D>70+l*l/13)continue;let R=I.car.loc.u,F=r.at(r.line,I.car.loc.s),O={o:I,d:D,u:R,v:I.car.vx,ln:F,lat:D<8?Math.abs(R-p):Math.min(Math.abs(R-F-p+f),Math.abs(R-F-this.off))};w.push(O);let z=Math.abs(O.u-p)<1.98;if(D>qs*.55&&D<v&&(O.lat<2.05||Math.abs(O.u-O.ln-this.off)<2.05)&&(v=D,m=O),Math.abs(D)<qs+1.2+Math.max(0,D>0?l-O.v:O.v-l)*.35&&!(z&&Math.abs(D)>qs*.8)){let H=GS+(O.v<12&&l>20?.45:0);p>O.u?S=Math.max(S,O.u+H):y=Math.min(y,O.u-H)}}let x=1.6+l*.045+(u?.8:0);for(let I of w){if(I.d<qs*.55||I.lat>2.02)continue;let D=I.d-qs-x,R=D>0?Math.sqrt(Math.max(0,I.v)**2+2*7.5*D):Math.max(0,I.v+D*1.2);this.side&&I===m&&D>-x+1.2&&l-I.v<4&&(R=Math.max(R,I.v+1.5)),R<g&&(g=R,I!==m&&m&&I.v<m.v-6&&(m=I,v=I.d))}if(m){let I=v-qs,D=l-m.v,R=m.v<12;if((M>m.v+1||R)&&I<9+l*.22+Math.max(0,D)*1.8+(R?l*l/16:0)){if(this.hold<=0||!this.side){let O=-1e9,z=0,H=r.at(r.line,o+v+20+l*.7),G=m.ln;for(let B of[1,-1]){let X=m.u+B*(R?2.9:2.55);if(Math.abs(X)>d+.25)continue;let tt=-Math.abs(X-p)*.7-Math.abs(X-H)*.35-Math.abs(X-G)*.2+(B===this.side?1.2:0);for(let ot of w)ot!==m&&ot.d>-8&&ot.d<v+9&&Math.abs(ot.u-X)<2.1&&(tt-=6);tt>O&&(O=tt,z=B)}this.side=O>-5.5?z:0,this.hold=this.side?1.6:.4}}else this.hold<=0&&(this.side=0);this.side&&(_=Nn(m.u+this.side*(R?2.9:2.55),-d,d)+f-m.ln,m.v<3&&(g=Math.max(g,5*(m.lat>1.2||I>1.5))))}else this.hold<=0&&(this.side=0);S>y&&(S=y=Nn((S+y)/2,-d,d)),_=Nn(_,Math.min(S,d),Math.max(y,-d));let b=p<S-.15?S-p:p>y+.15?y-p:0;_=Nn(_+b*.6,-d,d);let C=Math.min(4.6,1+l*.13)*(b?1.5:1),T=_-f;for(let I of w)if(I.v<12&&l>I.v+6&&I.d>0&&I.d<12+l*1.8){let D=I.u-I.ln,R=p-f-D;R>1.4?T=Math.max(T,D+2.7):R<-1.4&&(T=Math.min(T,D-2.7))}T=Nn(T,-d-f,d-f),this.off+=Nn(T-this.off,-C*n,C*n),this.vmax=g;let L=1-Math.min(.07,Math.abs(this.off)*(u?.022:.01));if(this.steerTo(a,this.off,Math.min(g,this.speedAt(o+l*.1,f+this.off)*this.form*L)),this.pw<1&&a.input.throttle>this.pw&&l>12&&(a.input.throttle=this.pw),m&&v<qs+3&&m.v<1.5&&a.speed<1.5?this.jam=(this.jam||0)+n:this.jam=Math.max(0,(this.jam||0)-n),this.jam>1){if(this.jam=0,this.back=2.8,this.tries=(this.tries||0)+1,this.tries>2)return this.tries=0,this.back=0,!0;this.side=0,this.hold=0}return(this.back=(this.back||0)-n)>0&&(Object.assign(a.input,{throttle:0,brake:1,steer:0}),this.back<.1&&(this.back=0)),a.speed>12&&(this.tries=0),this.stuck=a.speed<2.5?this.stuck+n*(m&&v<9?.4:1):Math.max(0,this.stuck-n*3),this.stuck>4}speedAt(t,e){let n=this.t,s=n.wrap(Math.floor(t/n.ds)),r=e-n.line[s],a=r>0?this.L:this.R,o=Nn(Math.abs(r)/Math.max(.6,Math.abs(a.u[s]-n.line[s])),0,1);return this.v[s]+(a.v[s]-this.v[s])*o}},Xc=2.44,qc=.95,$m=-.06,Le={x:0,z:0,fx:0,fz:0,lx:0,lz:0},Ue={...Le},Yc=(i,t)=>{t.fx=Math.sin(i.yaw),t.fz=Math.cos(i.yaw),t.lx=t.fz,t.lz=-t.fx,t.x=i.x+t.fx*$m,t.z=i.z+t.fz*$m},Kc=(i,t,e)=>Xc*Math.abs(i.fx*t+i.fz*e)+qc*Math.abs(i.lx*t+i.lz*e),VS=(i,t,e)=>Math.abs((t-i.x)*i.fx+(e-i.z)*i.fz)<=Xc+.02&&Math.abs((t-i.x)*i.lx+(e-i.z)*i.lz)<=qc+.02;function WS(i,t){let e=i.x-t.x,n=i.z-t.z;if(e*e+n*n>30)return 0;Yc(i,Le),Yc(t,Ue);let s=1e9;for(let[r,a]of[[Le.fx,Le.fz],[Le.lx,Le.lz],[Ue.fx,Ue.fz],[Ue.lx,Ue.lz]])s=Math.min(s,Kc(Le,r,a)+Kc(Ue,r,a)-Math.abs((Ue.x-Le.x)*r+(Ue.z-Le.z)*a));return Math.max(0,s)}function Ff(i,t){let e=t.x-i.x,n=t.z-i.z;if(e*e+n*n>30||Math.abs(i.y-t.y)>1.6||i.ghost>0||t.ghost>0)return 0;Yc(i,Le),Yc(t,Ue);let s=1e9,r=0,a=0;for(let[C,T]of[[Le.fx,Le.fz],[Le.lx,Le.lz],[Ue.fx,Ue.fz],[Ue.lx,Ue.lz]]){let L=(Ue.x-Le.x)*C+(Ue.z-Le.z)*T,I=Kc(Le,C,T)+Kc(Ue,C,T)-Math.abs(L);if(I<=0)return 0;if(I<s){s=I;let D=L<0?-1:1;r=C*D,a=T*D}}let o=0,c=0,l=0;for(let[C,T]of[[Le,Ue],[Ue,Le]])for(let L of[1,-1])for(let I of[1,-1]){let D=C.x+C.fx*Xc*L+C.lx*qc*I,R=C.z+C.fz*Xc*L+C.lz*qc*I;VS(T,D,R)&&(o+=D,c+=R,l++)}l?(o/=l,c/=l):(o=(Le.x+Ue.x)/2,c=(Le.z+Ue.z)/2);let h=Math.max(0,s-.01)*.5;i.x-=r*h,i.z-=a*h,t.x+=r*h,t.z+=a*h;let u=(C,T)=>{let L=o-C.x,I=c-C.z,D=T.fx*C.vx+T.lx*C.vy,R=T.fz*C.vx+T.lz*C.vy;return{x:L,z:I,wx:D,wz:R,vx:D+C.r*I,vz:R-C.r*L,cr:L*a-I*r}},d=u(i,Le),f=u(t,Ue),p=(f.vx-d.vx)*r+(f.vz-d.vz)*a;if(p>=0)return 0;let _=i.S.mass,g=t.S.mass,m=i.S.iz,v=t.S.iz,S=-1.12*p/(1/_+1/g+d.cr*d.cr/m+f.cr*f.cr/v),y=-a,w=r,M=(f.vx-d.vx)*y+(f.vz-d.vz)*w,x=-Math.sign(M)*Math.min(S*.07,Math.abs(M)*_*.25),b=(C,T,L,I)=>{let D=C.S.mass,R=L.wx+I*(r*S+y*x)/D,F=L.wz+I*(a*S+w*x)/D;C.vx=T.fx*R+T.fz*F,C.vy=T.lx*R+T.lz*F,C.r=Nn(C.r-Nn(I*L.cr*S/C.S.iz*.5,-.45,.45),-2.2,2.2)};return b(i,Le,d,-1),b(t,Ue,f,1),i.bump=Math.max(i.bump||0,-p),t.bump=Math.max(t.bump||0,-p),-p}var cs=class{constructor(t,e,{laps:n=2,level:s="medium",slot:r=5,count:a=8,friend:o=null,grid:c=null}={}){this.t=t,this.laps=n,this.level=s;let l=this.V=Bi[s]||Bi.medium,h=(f,p)=>f[0]+(f[1]-f[0])*p,u=()=>Math.random(),d=c?c.filter(f=>f>0).map(f=>vi.find(p=>p.num===f)):(o?vi.filter(f=>f.num!==Wc.num):vi).slice(0,a).map(f=>[u(),f]).sort((f,p)=>f[0]-p[0]).map(f=>f[1]);this.cars=[],o&&!c&&(a=d.length),this.me={car:e,me:!0,num:27,name:"You",team:"Nankeen Tools",col:"#e28a20"},c?d.forEach(f=>this.cars.push({...f,car:new xi(t,ri)})):d.forEach((f,p)=>{let _=a>1?p/(a-1):0,g=new xi(t,{...ri,gears:[...ri.gears]}),m=new Ys(t,h(l.pace,_));m.pw=h(l.power,_),this.cars.push({...f,car:g,ai:m,wait:l.react[0]+u()*(l.react[1]-l.react[0])})}),o&&(this.friend={...Wc,net:!0,car:new xi(t,o.spec||ri)}),c?c.forEach((f,p)=>{f==="me"?this.cars.splice(p,0,this.me):f==="friend"&&this.cars.splice(p,0,this.friend)}):(this.cars.splice(Nn(r,0,a),0,this.me),o&&this.cars.splice(Nn(o.slot,0,a+1),0,this.friend)),this.people=this.friend?[this.me,this.friend]:[this.me],this.cars.forEach((f,p)=>{f.car.place(t.length-12.7-p*8,p%2?-1.9:1.9),f.car.ghost=0,f.car.bump=0,f.prev=f.car.loc.s,f.prog=f.car.loc.s-t.length,f.done=null,f.splits=[],f.stamp=[],f.pos=f.grid=p+1,f.ai&&(f.ai.off=f.car.loc.u-t.at(t.line,f.car.loc.s),f.car.steer=0)}),this.phase="grid",this.wait=6.2+u()*1.4,this.time=-this.wait,this.lamps=0,this.order=this.cars.slice(),this.hits=0,this.big=0,this.resets=0}step(t,e){let n=this.t,s=n.length,r=this.cars;if(this.time+=t,this.phase==="grid"){this.lamps=Nn(Math.floor(this.time+this.wait-.2),0,5);for(let l of r){l.net&&this.netDrive?.(l);let h=l.car.input.throttle;Object.assign(l.car.input,{steer:0,throttle:0,brake:0,hand:0}),l.car.step(t),l.car.vx=0,l.me&&(l.car.input.throttle=h),l.rev=(l.rev||1100)+((l.me||l.net?1100+h*5600:3e3+900*Math.sin(this.time*5+l.num))-(l.rev||1100))*Math.min(1,t*7),l.car.rpm=l.rev}this.time>=0&&(this.phase="race",this.lamps=0,this.go=!0);return}let a=this.people,o=a.filter(l=>!l.done),c=Math.max(...(o.length?o:a).map(l=>l.prog));for(let l of r){if(l.me)e?.(l.car);else if(l.net)this.netDrive?.(l)&&!l.done&&this.reset(l);else if(this.time<l.wait)Object.assign(l.car.input,{steer:0,throttle:0,brake:0,hand:0});else{let h=l.prog-c,u=o.length?1-this.V.ease*Nn((h-25)/175,0,1):.9;l.ai.think(l,r,t,l.done?.88:u)&&this.reset(l)}l.car.ghost=Math.max(0,(l.car.ghost||0)-t),l.car.ghost>0&&l.car.ghost<.1&&r.some(h=>h!==l&&WS(h.car,l.car))&&(l.car.ghost=.1+t)}for(let l=0;l<2;l++){for(let h of r)h.car.step(t/2);for(let h=0;h<r.length;h++)for(let u=h+1;u<r.length;u++){let d=Ff(r[h].car,r[u].car);d>.4&&(this.hits++,this.big=Math.max(this.big,d),this.onHit?.(r[h],r[u],d))}}for(let l of r){let h=l.car.loc.s-l.prev;h>s/2&&(h-=s),h<-s/2&&(h+=s);let u=l.prog;l.prog+=h,l.prev=l.car.loc.s;let d=Math.floor(l.prog/20);d>=0&&l.stamp[d]===void 0&&(l.stamp[d]=this.time);let f=Math.floor(l.prog/s);if(l.prog>0&&f>=1&&f>l.splits.length&&!l.done){let p=this.time-(l.prog-f*s)/Math.max(5,l.car.speed);l.splits.push(p),f>=this.laps&&(l.done=p,l.place=1+r.filter(_=>_!==l&&_.done).length,this.onDone?.(l))}}this.order.sort((l,h)=>l.done&&h.done?l.done-h.done:l.done?-1:h.done?1:h.prog-l.prog),this.order.forEach((l,h)=>{l.pos=h+1})}gap(t,e){if(t.done&&e.done)return Math.abs(t.done-e.done);let[n,s]=t.prog>e.prog?[t,e]:[e,t],r=Math.floor(s.prog/20),a=n.stamp[r];return r<0||a===void 0?Math.abs(n.prog-s.prog)/45:Math.max(0,(s.stamp[r]??this.time)-a)}best(t){let e=null;return t.splits.forEach((n,s)=>{let r=n-(s?t.splits[s-1]:0);(e==null||r<e)&&(e=r)}),e}get over(){return!!this.me.done}get allDone(){return this.cars.every(t=>t.done)}lapOf(t){return Nn(Math.floor(t.prog/this.t.length)+1,1,this.laps)}reset(t){let e=t.car,n=this.t,s=e.loc.s,r=n.at(n.line,s),a=n.at(n.hw,s)-jm,o=-1,c=0;for(let h of[r,0,a*.7,-a*.7]){let u=99;for(let d of this.cars)if(d!==t){let f=Math.abs(d.car.loc.s-s);f=Math.min(f,n.length-f),u=Math.min(u,Math.hypot(f,(d.car.loc.u-h)*2))}u>o+2&&(o=u,c=h)}let l=e.input;e.place(s,c),e.input=l,e.ghost=1.5,t.prev=e.loc.s,this.resets++,t.ai&&(t.ai.off=c-r,t.ai.stuck=0,t.ai.side=0)}};var Zc=48,Jc=62,XS=1300,qS={41:1,15:1,32:1,90:1,8:2,63:2,77:2,54:2},YS={8:2763824,41:16052191,63:16751164,15:16053488,77:15921908,32:15781460,90:3422268,54:10215472},Qm=[[.835,1.44],[-.835,1.44],[.835,-1.38],[-.835,-1.38]],tg=(i,t)=>(i.onBeforeCompile=e=>{t&&(e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=step(.93,min(vColor.r,vColor.g))*vec3(2.7,2.9,3.2);`)),e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a=0.;`)},i.customProgramCacheKey=()=>"rival"+(t?1:0),i),$c=class{async load(t,e){let n=await new Kr().loadAsync("rivals.glb?v=20261231b"),s=I=>{let D=n.scene.getObjectByName(I).geometry;return D.attributes.color_1&&(D.setAttribute("color",D.attributes.color_1),D.deleteAttribute("color_1")),D},r=(I,D)=>Oi(tg(I,D),Zc,Jc),a=(I,D)=>Oi(tg(I,D),Zc,Jc,{invert:!0}),o=I=>new ke(I),c=I=>new kn(I),l={vertexColors:!0,roughness:.55,metalness:.15},h=r(c(l)),u=a(c({...l,envMapIntensity:.4})),d=r(c(l),!0),f=a(c({...l,envMapIntensity:.4}),!0),p=Oi(o({color:658961,roughness:.06,transparent:!0,opacity:.72,envMapIntensity:2.2}),Zc,Jc),_=document.createElement("canvas");_.width=_.height=64;let g=_.getContext("2d");g.filter="blur(5px)",g.fillStyle="#000",g.fillRect(13,9,38,46);let m=new Mn(2.9,6.4).rotateX(-Math.PI/2),v=new ze({map:new Kn(_),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),S={},y=[0,"sedan","coupe"].map(I=>I&&Vs(Zt(`gaps_${I}.png`,!1,!1)));for(let I of["paintA","paintB","restA","restB","tailA","tailB","glassA","wheelA","wheelB"])for(let D of[1,2])S[I+D]=s(I+D);this.cars={};for(let I of vi){let D=Vs(Zt(`rival${I.num}.jpg`,!0,!1)),R=qS[I.num]||1,F=new xe,O=new xe,z=new xe,H=new xe;F.rotation.order=O.rotation.order="YXZ",F.add(O),O.add(z,H),F.visible=!1;let G=(q,it,ct,St=!0)=>{let lt=new Vt(S[it+R],ct);return lt.castShadow=St,lt.receiveShadow=!0,q.add(lt),lt},B={color:5899782,emissive:16716808,emissiveIntensity:.35,roughness:.3},X=r(c(B)),tt=a(c(B));G(z,"paintA",r(o(Nf(D,y[R])))),G(z,"restA",d),G(z,"tailA",X,!1),G(z,"glassA",p,!1),G(H,"paintB",a(c({map:D,vertexColors:!0,roughness:.3,metalness:.1,envMapIntensity:1.5,side:_e}))),G(H,"restB",f),G(H,"tailB",tt,!1);let ot=new Vt(m,v);ot.renderOrder=1,F.add(ot),t.add(F),this.cars[I.num]={root:F,body:O,A:z,B:H,ao:ot,tA:X,tB:tt,lv:D,sh:R,rim:new vt(YS[I.num]??16777215)}}this.w=[["wheelA1",h],["wheelB1",u],["wheelA2",h],["wheelB2",u]].map(([I,D])=>{let R=new yn(S[I],D,vi.length*4);return R.frustumCulled=!1,R.castShadow=!0,R.receiveShadow=!0,R.count=0,R.instanceMatrix.setUsage(to),R.instanceColor=new We(new Float32Array(vi.length*12).fill(1),3),t.add(R),R});let w=e.pos(0,(e.wl[0]-e.wr[0])/2,{}),M=e.pos(0,e.wl[0]+.9,{}).y,x=e.pos(0,-e.wr[0]-.9,{}).y,b=Math.atan2(w.tx,w.tz),C=Math.cos(b),T=Math.sin(b),L=Math.max(M,x)+5.6;this.lamps=[0,1,2,3,4].map(I=>{let D=2-I,R=new Vt(new Ua(.2,20),new ze({color:1705220}));return R.position.set(w.x+D*C-.67*T,L,w.z-D*T-.67*C),R.rotation.y=b+Math.PI,t.add(R),R}),this.lit=-1,this.M=new It,this.m2=new It,this.e=new un(0,0,0,"YXZ")}lights(t){t!==this.lit&&(this.lit=t,this.lamps.forEach((e,n)=>n<t?e.material.color.setRGB(9,.35,.12):e.material.color.set(1705220)))}hide(){for(let t in this.cars)this.cars[t].root.visible=!1;for(let t of this.w)t.count=0;this.lights(0)}update(t,e,n,s){let r=[0,0,0,0];this.lights(t.lamps);for(let a of t.cars){if(a.me)continue;let o=this.cars[a.num],c=a.car,l=Math.hypot(c.x-e.x,c.y-e.y,c.z-e.z);if(a.dist=l,!(o.root.visible=l<XS))continue;let h=l<Jc+4,u=l>Zc-4;if(o.A.visible=h,o.B.visible=u,o.ao.visible=l<260,o.root.position.set(c.x,c.y,c.z),o.root.rotation.set(-c.pitch,c.yaw,c.roll),o.body.rotation.set(-c.dive,0,-c.lean),o.ao.position.y=.03-Math.max(0,c.y-(c.yg0??c.y)),o.tA.emissiveIntensity=o.tB.emissiveIntensity=c.input.brake>.05?5.5:.35,o.root.updateMatrix(),l<420)for(let d=0;d<4;d++){let[f,p]=Qm[d],_=c.wheels[d].y-c.y-(d<2?1.33:-1.49)*Math.tan(c.pitch)-(f>0?.82:-.82)*Math.tan(c.roll);this.e.set(c.wheelA%6.28318*(f<0?-1:1),(d<2?c.steer:0)+(f<0?Math.PI:0),0),this.m2.makeRotationFromEuler(this.e).setPosition(f,.335+Math.max(-.06,Math.min(.05,_))*.8,p),this.M.multiplyMatrices(o.root.matrix,this.m2);let g=(o.sh-1)*2,m=v=>{this.w[v].setColorAt(r[v],o.rim),this.w[v].setMatrixAt(r[v]++,this.M)};h&&m(g),u&&m(g+1)}if(l<160&&n>0&&c.speed>4){let d=Math.sin(c.yaw),f=Math.cos(c.yaw),p=d*c.vx,_=f*c.vx;for(let g=0;g<4;g++){let m=c.wheels[g],v=m.type>1,S=g>1?c.slipR-1.05:c.lock*.6;if(Math.random()>n*(v?22:S>.35?16:0))continue;let[y,w]=Qm[g];s.puff(c.x+d*w+f*y,m.y+.2,c.z+f*w-d*y,p*.3,_*.3,.9,.8+Math.random()*.7,v?1:0,v?m.type===3?.45:.25:Math.min(.3,S*.2))}}}this.w.forEach((a,o)=>{a.count=r[o],a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0})}};var Of=.004166666666666667,jc=class{constructor(){this.owe=0,this.last=4}step(t){this.owe+=Math.min(50,Math.max(0,t))/1e3;let e=this.owe/Of,n=this.last=Math.abs(e-this.last)<.8?this.last:Math.max(0,Math.round(e));return this.owe-=n*Of,n?n*Of+1e-9:0}},Qc=class{constructor(t=1,e=.6){this.min=e,this.k=Math.max(e,Math.min(1,t||1)),this.n=this.late=this.good=this.t=0,this.lid=1,this.lidT=0}tick(t){if(t>250)return this.n=this.late=this.good=0,!1;this.t+=t,this.n++,t>21&&this.late++;let e=this.k;if(this.late>=3){let n=this.late/this.n>.3?.12:.07;this.lid=this.k-.03,this.lidT=this.t+25e3,this.k=Math.max(this.min,+(this.k-n).toFixed(3)),this.n=this.late=this.good=0}else this.n>=30&&(this.good=this.late?0:this.good+1,this.n=this.late=0,this.t>this.lidT&&(this.lid=1),this.good>=5&&this.k+.05<=this.lid+.001?(this.k=Math.min(1,+(this.k+.05).toFixed(3)),this.good=0):this.good>=5&&this.k<1&&this.lid>=1&&(this.k=1,this.good=0));return this.k!==e}};var $r="20261231b";var KS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],ZS=["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"],Bf=()=>window.__MTNET||{},ng="ABCDEFGHJKMNPQRSTUVWXYZ23456789",co=6,jr=new TextEncoder,JS=new TextDecoder;function ig(){let i="",t=new Uint8Array(1);for(;i.length<co;)crypto.getRandomValues(t),t[0]<248&&(i+=ng[t[0]%31]);return i}function kf(i){let t=String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,co);return t.length===co&&[...t].every(e=>ng.includes(e))?t:null}async function $S(i){let t=await crypto.subtle.importKey("raw",jr.encode(i),"PBKDF2",!1,["deriveBits"]),e=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:jr.encode("mountain-tourers-room"),iterations:3e5},t,384));return{box:"mtour/"+[...e.slice(0,16)].map(n=>n.toString(16).padStart(2,"0")).join(""),key:await crypto.subtle.importKey("raw",e.slice(16),"AES-GCM",!1,["encrypt","decrypt"])}}var zf=class{constructor(t,e,n){this.url=t,this.sub=e,this.on=n,this.up=!1,this.dead=!1,this.buf=new Uint8Array(0),this.open()}open(){try{this.ws=new WebSocket(this.url,"mqtt")}catch{this.lost();return}let t=this.ws;t.binaryType="arraybuffer";let e=n=>{let s=jr.encode(n);return[s.length>>8,s.length&255,...s]};this.str=e,this.giveUp=setTimeout(()=>{this.up||this.lost()},1e4),t.onopen=()=>{let n=[...crypto.getRandomValues(new Uint8Array(8))].map(s=>s.toString(16).padStart(2,"0")).join("");this.put(16,[...e("MQTT"),4,2,0,60,...e("tf"+n)])},t.onclose=t.onerror=()=>this.lost(),t.onmessage=n=>{n.data instanceof ArrayBuffer&&t===this.ws&&this.take(new Uint8Array(n.data))}}put(t,e){if(!this.ws||this.ws.readyState!==1)return;let n=[],s=e.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),n.push(a)}while(s);let r=new Uint8Array(1+n.length+e.length);r[0]=t,r.set(n,1),r.set(e,1+n.length),this.ws.send(r)}take(t){if(this.buf.length+t.length>65536){this.lost();return}let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n+2<=e.length;){let s=0,r=1,a=n+1,o=!1;for(;a<e.length&&a<n+5;){let h=e[a++];if(s+=(h&127)*r,r*=128,!(h&128)){o=!0;break}}if(!o||a+s>e.length)break;let c=e[n]>>4,l=e.subarray(a,a+s);if(n=a+s,c===2){if(l[1]!==0){this.lost();return}this.put(130,[0,1,...this.str(this.sub),0])}else if(c===9)clearTimeout(this.giveUp),this.up=!0,this.beat=setInterval(()=>this.put(192,[]),25e3),this.on.up();else if(c===3&&l.length>2){let h=l[0]*256+l[1],u=2+h;u<=l.length&&this.on.note(l.slice(u))}}this.buf=e.slice(n)}send(t,e){this.up&&this.put(48,[...this.str(t),...e])}lost(){if(this.dead)return;clearTimeout(this.giveUp),clearInterval(this.beat),this.up=!1;let t=this.ws;this.ws=null;try{t&&(t.onclose=t.onerror=t.onmessage=null,t.close())}catch{}this.buf=new Uint8Array(0),this.failed=!0,this.on.down(),this.again=setTimeout(()=>{this.dead||this.open()},4e3)}close(){this.dead=!0,clearTimeout(this.giveUp),clearTimeout(this.again),clearInterval(this.beat),this.up=!1;try{this.ws&&(this.ws.onclose=this.ws.onerror=this.ws.onmessage=null,this.ws.close())}catch{}}},th=class{constructor(t,e,n){this.role=t,this.code=e,this.on=n,this.relays=[],this.state="start",this.ended=!1,this.timers=new Set,this.id=[...crypto.getRandomValues(new Uint8Array(8))].map(s=>s.toString(16).padStart(2,"0")).join(""),this.peer=null,this.rtt=null,this.heard=0,this.wire=Promise.resolve(),this.count=0,this.strikes=0,this.begin().catch(()=>this.say("norelay"))}say(t){!this.ended&&this.word!==t&&(this.word=t,this.on.status(t))}every(t,e){let n=setInterval(()=>{this.ended||e()},t);return this.timers.add(n),n}async begin(){await null,this.say("relays"),this.k=await $S(this.code),!this.ended&&(this.openRelays(),this.every(2e3,()=>{this.state!=="open"&&(this.role==="guest"&&this.state==="start"&&(this.post({t:"hello",v:$r,id:this.id}),this.word==="looking"&&performance.now()-this.askedAt>15e3&&this.say("noroom")),this.state==="joining"&&performance.now()-this.joinAt>25e3&&this.failJoin())}))}openRelays(){let t=this.k.box+(this.role==="host"?"/h":"/g");this.relays=(Bf().relays||KS).map(e=>new zf(e,t,{up:()=>{this.ended||this.state!=="start"||(this.role==="host"?this.say("waiting"):(this.word==="relays"||this.word==="norelay")&&(this.askedAt=performance.now(),this.say("looking"),this.post({t:"hello",v:$r,id:this.id})))},down:()=>{this.state==="start"&&this.relays.length&&this.relays.every(n=>n.failed&&!n.up)&&this.say("norelay")},note:n=>{this.wire=this.wire.then(()=>this.note(n)).catch(()=>{})}}))}closeRelays(){for(let t of this.relays)t.close();this.relays=[]}async post(t){let e=crypto.getRandomValues(new Uint8Array(12)),n=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:e,additionalData:jr.encode(this.role)},this.k.key,jr.encode(JSON.stringify(t)))),s=new Uint8Array(12+n.length);s.set(e),s.set(n,12);let r=this.k.box+(this.role==="host"?"/g":"/h");for(let a of this.relays)a.send(r,s)}async note(t){if(this.ended||t.length<30||t.length>2e4)return;let e=JSON.parse(JS.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12),additionalData:jr.encode(this.role==="host"?"guest":"host")},this.k.key,t.slice(12))));if(!e||typeof e!="object"||this.ended)return;let n=r=>typeof r=="string"&&/^[0-9a-f]{16}$/.test(r),s=r=>typeof r=="string"&&r.length<12e3&&r.startsWith("v=0");if(this.role==="host")if(e.t==="hello"&&n(e.id)){if(e.v!==$r){this.post({t:"version",to:e.id}),this.state==="start"&&this.on.status("version"),this.word="";return}if(this.peer&&this.peer!==e.id){this.post({t:"full",to:e.id});return}if(this.peer){this.offer&&this.post(this.offer);return}this.peer=e.id,this.join();let r=this.pc;if(await r.setLocalDescription(await r.createOffer()),await eg(r),r!==this.pc)return;this.offer={t:"offer",to:e.id,sdp:r.localDescription.sdp},this.post(this.offer)}else e.t==="answer"&&e.id===this.peer&&s(e.sdp)&&this.pc&&this.pc.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:e.sdp});else if(e.to===this.id){if(e.t==="version")this.say("version"),this.quit();else if(e.t==="full")this.say("full"),this.quit();else if(e.t==="offer"&&s(e.sdp)){if(this.answer){this.post(this.answer);return}if(this.pc)return;this.join();let r=this.pc;if(await r.setRemoteDescription({type:"offer",sdp:e.sdp}),await r.setLocalDescription(await r.createAnswer()),await eg(r),r!==this.pc)return;this.answer={t:"answer",id:this.id,sdp:r.localDescription.sdp},this.post(this.answer)}}}join(){this.state="joining",this.joinAt=performance.now(),this.say("connecting");let t=this.pc=new RTCPeerConnection({iceServers:(Bf().stun||ZS).map(r=>({urls:r}))}),e=this.sure=t.createDataChannel("sure",{negotiated:!0,id:1}),n=this.fast=t.createDataChannel("fast",{negotiated:!0,id:2,ordered:!1,maxRetransmits:0});e.binaryType=n.binaryType="arraybuffer";let s=()=>{t===this.pc&&this.state==="joining"&&e.readyState==="open"&&n.readyState==="open"&&this.opened()};e.onopen=n.onopen=s,e.onmessage=r=>{t===this.pc&&this.text(r.data)},n.onmessage=r=>{t===this.pc&&r.data instanceof ArrayBuffer&&r.data.byteLength<2e3&&(this.heard=performance.now(),this.on.bin(r.data))},e.onclose=()=>{t===this.pc&&this.state==="open"&&this.end("lost")},t.onconnectionstatechange=()=>{t===this.pc&&t.connectionState==="failed"&&(this.state==="open"?this.end("lost"):this.failJoin())}}failJoin(){if(this.say("blocked"),this.role==="guest"){this.quit();return}try{this.pc.close()}catch{}this.pc=null,this.peer=null,this.offer=null,this.state="start"}opened(){this.state="open",this.closeRelays(),this.heard=performance.now(),this.every(1e3,()=>{this.state==="open"&&(this.send({t:"p",n:Math.round(performance.now())}),this.count=0,performance.now()-this.heard>12e3&&this.end("lost"))}),this.on.open()}quiet(){return this.state==="open"?performance.now()-this.heard:0}text(t){if(this.heard=performance.now(),typeof t!="string"||t.length>4e3||++this.count>400){this.nonsense();return}let e=null;try{e=JSON.parse(t)}catch{}if(!e||typeof e!="object"||Array.isArray(e)||typeof e.t!="string"){this.nonsense();return}if(e.t==="p"){Number.isInteger(e.n)&&this.send({t:"q",n:e.n});return}if(e.t==="q"){let n=performance.now()-e.n;n>=0&&n<2e4&&(this.rtt=this.rtt===null?n:this.rtt+(n-this.rtt)*.3);return}if(e.t==="bye"){this.end("left");return}this.on.msg(e)===!1&&this.nonsense()}nonsense(){++this.strikes>5&&(this.send({t:"bye"}),this.end("bad"))}later(t,e,n){let s=()=>{if(t&&t.readyState==="open"&&(n||t.bufferedAmount<65536))try{t.send(e)}catch{}},r=Bf().lag;if(!r){s();return}if(!n&&Math.random()<r.loss)return;let a=performance.now()+r.ms/2+Math.random()*(r.jitter||0);this.sureAt=n?Math.max((this.sureAt||0)+1.1,a):this.sureAt,setTimeout(s,(n?this.sureAt:a)-performance.now())}send(t){this.later(this.sure,JSON.stringify(t),!0)}sendFast(t){this.later(this.fast,t,!1)}end(t){this.ended||(this.quit(),this.on.closed(t))}quit(){this.ended=!0,this.state="ended";for(let e of this.timers)clearInterval(e);this.closeRelays();let t=this.pc;this.pc=null,t&&setTimeout(()=>{try{t.close()}catch{}},300)}leave(){if(!this.ended){if(this.state==="open")try{this.sure.send('{"t":"bye"}')}catch{}this.quit()}}};function eg(i){return new Promise(t=>{if(i.iceGatheringState==="complete"){t();return}let e=setTimeout(t,2500);i.addEventListener("icegatheringstatechange",()=>{i.iceGatheringState==="complete"&&(clearTimeout(e),t())})})}var og=120,Vn=1/og,ih=[1,2,3,5,10],Hf=1e-9,Dn=(i,t,e)=>i<t?t:i>e?e:i,Qr=(i,t,e)=>Number.isInteger(i)&&i>=t&&i<=e,sg=i=>Math.atan2(Math.sin(i),Math.cos(i)),lg=40,ho=6,Gf={rate:[.6,1.5],lockK:[.6,1.5],mu:[.6,1.5],muR:[.6,1.5],brake:[.6,1.5],tail:[0,.4,1],help:[0,2,1]},cg=()=>Object.fromEntries(Object.keys(Gf).map(i=>[i,mn[i]]));function hg(i){let t={...ri,gears:[...ri.gears]};if(!i||typeof i!="object")return null;for(let e in Gf){let[n,s,r]=Gf[e],a=i[e],o=r?1:ri[e];if(!Number.isFinite(a)||a<n*o-1e-6||a>s*o+1e-6)return null;t[e]=a}return t}function ug(i){return{steer:Math.round(Dn(i.steer||0,-1,1)*32e3)/32e3,throttle:Math.round(Dn(i.throttle||0,0,1)*255)/255,brake:Math.round(Dn(i.brake||0,0,1)*255)/255,hand:i.hand?1:0,auto:i.auto!==!1,shift:i.shift>0?1:i.shift<0?-1:0,reset:!!i.reset}}var Vf=ug({});function jS(i,t,e){let n=Math.min(lg,e),s=new ArrayBuffer(7+n*ho),r=new DataView(s);r.setUint8(0,2),r.setUint8(1,i),r.setUint32(2,e),r.setUint8(6,n);for(let a=0;a<n;a++){let o=t.get(e-n+1+a)||Vf,c=7+a*ho;r.setInt16(c,Math.round(o.steer*32e3)),r.setUint8(c+2,Math.round(o.throttle*255)),r.setUint8(c+3,Math.round(o.brake*255)),r.setUint8(c+4,(o.hand?1:0)|(o.auto?2:0)|(o.shift>0?4:o.shift<0?8:0)|(o.reset?16:0))}return s}var QS=(i,t)=>{let e=i.getUint8(t+4);return{steer:Dn(i.getInt16(t)/32e3,-1,1),throttle:i.getUint8(t+2)/255,brake:i.getUint8(t+3)/255,hand:e&1,auto:!!(e&2),shift:e&4?1:e&8?-1:0,reset:!!(e&16)}},fg=(i,t)=>{let e=i.input;e.steer=t.steer,e.throttle=t.throttle,e.brake=t.brake,e.hand=t.hand,i.auto=t.auto},Ks=["x","y","z","yaw","vx","vy","r","pitch","roll","ax"],fo=Ks.length*4+4+14,uo=["x","z","y","yaw","vx","vy","r","vh","steer","ax","ay","rpm","cut","pitch","roll","pv","rv","load","air","shiftT","scrape","lean","dive","yg0","vgs","stopT","gear","rev","ghost"],ta=24,dg=i=>ta+i*fo+uo.length*4;function tb(i,t){let e=i.race,n=e.cars,s=new ArrayBuffer(dg(n.length)),r=new DataView(s),a=(l,h,u)=>r.setInt16(l,Dn(Math.round(h*u),-32767,32767));r.setUint8(0,1),r.setUint8(1,i.heat),r.setUint32(2,i.tick),r.setUint32(6,i.at),r.setInt16(10,Math.min(...i.mins)),r.setUint8(12,(e.phase==="race"?1:0)|(t?2:0)),r.setUint8(13,n.length),r.setFloat32(14,e.time),r.setFloat32(18,e.wait),n.forEach((l,h)=>{let u=l.car,d=ta+h*fo;Ks.forEach((p,_)=>r.setFloat32(d+_*4,u[p]||0));let f=d+Ks.length*4;r.setFloat32(f,l.prog),f+=4,a(f,u.steer,2e4),a(f+2,u.lean,2e4),a(f+4,u.dive,2e4),r.setUint16(f+6,Dn(Math.round(u.rpm),0,2e4)),r.setUint8(f+8,Math.round(Dn(u.input.throttle,0,1)*255)),r.setUint8(f+9,Math.round(Dn(u.input.brake,0,1)*255)),r.setUint8(f+10,Math.round(Dn(u.ghost||0,0,2.5)*100)),r.setUint8(f+11,Dn(u.gear,1,6)|(u.rev?8:0)|(u.lock?16:0)),r.setUint8(f+12,Math.round(Dn(u.slipR||0,0,5)*50))});let o=e.friend.car,c=ta+n.length*fo;return uo.forEach((l,h)=>r.setFloat32(c+h*4,+(o[l]??(l==="yg0"?o.y:0)))),s}function pg(i){if(!(i instanceof ArrayBuffer)||i.byteLength<ta)return null;let t=new DataView(i),e=t.getUint8(13),n=t.getUint8(12);if(t.getUint8(0)!==1||e<2||e>9||i.byteLength!==dg(e)||n>3)return null;let s={heat:t.getUint8(1),tick:t.getUint32(2),at:t.getUint32(6),spare:t.getInt16(10),phase:n&1?"race":"grid",held:!!(n&2),time:t.getFloat32(14),wait:t.getFloat32(18),c:[],me:{}};if(!(Math.abs(s.time)<7200)||!(s.wait>0&&s.wait<20))return null;let r=(o,c)=>Number.isFinite(c)&&Math.abs(c)<(o==="x"||o==="z"||o==="y"||o==="rpm"?2e4:1e3);for(let o=0;o<e;o++){let c=ta+o*fo,l={};for(let d=0;d<Ks.length;d++){let f=t.getFloat32(c+d*4);if(!r(Ks[d],f))return null;l[Ks[d]]=f}let h=c+Ks.length*4;if(l.prog=t.getFloat32(h),!(Math.abs(l.prog)<1e5))return null;l.steer=t.getInt16(h+4)/2e4,l.lean=t.getInt16(h+6)/2e4,l.dive=t.getInt16(h+8)/2e4,l.rpm=t.getUint16(h+10),l.throttle=t.getUint8(h+12)/255,l.brake=t.getUint8(h+13)/255,l.ghost=t.getUint8(h+14)/100;let u=t.getUint8(h+15);if(l.gear=u&7,l.rev=!!(u&8),l.lock=u&16?1:0,l.slipR=t.getUint8(h+16)/50,l.gear<1||l.gear>6)return null;s.c.push(l)}let a=ta+e*fo;for(let o=0;o<uo.length;o++){let c=t.getFloat32(a+o*4);if(!r(uo[o],c))return null;s.me[uo[o]]=c}return Qr(s.me.gear,1,6)?(s.me.rev=!!s.me.rev,s):null}var eh=class{constructor(t,e,n,s){this.heat=n.heat,this.race=new cs(t,e,{laps:n.laps,level:n.level,slot:n.heat%2?4:5,count:7,friend:{spec:s,slot:n.heat%2?5:4}}),this.tick=0,this.got=new Map,this.max=0,this.at=0,this.last=Vf,this.dry=0,this.mins=[0],this.starved=0,this.out=[],this.lapsSent=this.race.cars.map(()=>0),this.doneSent=new Set,this.race.netDrive=r=>{let a=this.next();return fg(r.car,a),a.shift&&r.car.shift(a.shift),a.reset}}get grid(){return this.race.cars.map(t=>t.me?"me":t===this.race.friend?"friend":t.num)}spec(t){Object.assign(this.race.friend.car.S,t)}input(t){if(!(t instanceof ArrayBuffer)||t.byteLength<7+ho)return!1;let e=new DataView(t),n=e.getUint8(6);if(e.getUint8(0)!==2||n<1||n>lg||t.byteLength!==7+n*ho)return!1;if(e.getUint8(1)!==this.heat)return!0;let s=e.getUint32(2);if(s<n||s>this.at+1200)return!1;for(let r=0;r<n;r++){let a=s-n+1+r;a>this.at&&!this.got.has(a)&&this.got.set(a,QS(e,7+r*ho))}return this.max=Math.max(this.max,s),!0}next(){if(this.max-this.at>300){for(let n=this.at+1;n<=this.max-12;n++)this.got.delete(n);this.at=this.max-12}let t=null;this.max>this.at?(this.at++,t=this.got.get(this.at),this.got.delete(this.at),t&&(this.last={...t,shift:0,reset:!1}),this.dry=0):this.max>0&&(this.starved++,++this.dry>36&&(this.last={...this.last,throttle:0,brake:0,steer:this.last.steer*.97}));let e=this.mins;return e.push(this.dry?-Math.min(this.dry,30):this.max-this.at),e.length>og&&e.shift(),t||this.last}step(t){let e=this.race;e.step(Vn+Hf,t),this.tick++,e.cars.forEach((n,s)=>{for(;this.lapsSent[s]<n.splits.length;){let r=this.lapsSent[s]++;this.out.push({t:"lap",h:this.heat,g:s,n:r,at:n.splits[r]})}n.done&&!this.doneSent.has(s)&&(this.doneSent.add(s),this.out.push({t:"done",h:this.heat,g:s,at:n.done,p:n.place}))})}drop(){let t=this.race,e=t.friend;e.net&&(e.net=!1,e.ai=new Ys(t.t,.62),e.ai.pw=.9,e.wait=0,e.ai.off=e.car.loc.u-t.t.at(t.t.line,e.car.loc.s),e.car.auto=!0,t.people=[t.me])}events(){let t=this.out;return this.out=[],t}snapshot(t=!1){return tb(this,t)}},nh=class extends cs{constructor(t,e,n){super(t,e,{laps:n.laps,level:n.level,grid:n.grid.map(a=>a==="me"?"friend":a==="friend"?"me":a),friend:{}}),this.heat=n.heat,this.guest=!0;let s=this.cars.length;this.sim=new xi(t,mn);let r=e.loc;this.sim.place(r.s,r.u),this.sim.auto=!0,this.lt=0,this.hist=new Map,this.snap=null,this.rate=1,this.shiftQ=0,this.resetQ=!1,this.jump=!1,this.time=-30,this.sp="grid",this.held=!1,this.stubs=this.cars.map(a=>a.me?null:{S:ri,x:0,y:0,z:0,yaw:0,vx:0,vy:0,r:0,ghost:0}),this.off=this.cars.map(()=>({x:0,y:0,z:0,a:0})),this.fix={n:0,sum:0,big:0},this.other={n:0,sum:0,big:0};for(let a of this.cars)a.net=!1,delete a.ai}lead(){return this.snap?this.lt-this.snap.at:0}packet(){return jS(this.heat,this.hist,this.lt)}tick(t){this.lt++;let e=ug({...t,auto:this.me.car.auto,shift:this.shiftQ,reset:this.resetQ});if(this.shiftQ=0,this.resetQ=!1,this.hist.set(this.lt,e),this.hist.delete(this.lt-600),!this.snap)return;this.advance(e);let n=Math.exp(-Vn*9);for(let s of this.off)s.x*=n,s.y*=n,s.z*=n,s.a*=n}advance(t){let e=this.sim,n=this.snap.me;if(this.time+=Vn,fg(e,t),t.shift&&e.shift(t.shift),this.sp==="grid"){let s=t.throttle;Object.assign(e.input,{steer:0,throttle:0,brake:0,hand:0}),e.step(Vn+Hf),e.vx=0,this.revs=(this.revs||1100)+(1100+s*5600-(this.revs||1100))*Math.min(1,Vn*7),e.rpm=this.revs,this.time>=0&&(this.sp="race");return}e.ghost=Math.max(0,(e.ghost||0)-Vn);for(let s=0;s<2;s++){e.step((Vn+Hf)/2);for(let r of this.stubs)r&&(this.carry(r,Vn/2),r.on&&Ff(e,{...r}))}}carry(t,e){let n=this.t,s=Math.abs(t.vs);t.age+=e,t.age<.3&&(t.vs=Math.max(0,t.vs+t.acc*e));let r=n.at(n.k,t.s);t.s+=t.vs*e/Math.max(.6,1-t.u*r),t.u+=t.vu*e,t.vu*=Math.exp(-e*1.5),t.ghost=Math.max(0,t.ghost-e),this.put(t)}put(t){let e=this.t,n=e.pos(t.s,t.u,rg);t.x=n.x,t.z=n.z,t.y=n.y+t.dy,t.yaw=Math.atan2(n.tx,n.tz)+t.rel;let s=Math.atan(e.at(e.g,t.s));t.pitch=t.p0+s;let r=Math.cos(t.rel),a=Math.sin(t.rel);t.vx=t.vs*r+t.vu*a,t.vy=t.vu*r-t.vs*a}take(t){if(!t)return!1;if(t.heat!==this.heat||t.c.length!==this.cars.length)return t.heat!==this.heat;if(this.held=t.held,this.snap&&t.tick<=this.snap.tick||t.at>this.lt)return!0;let e=!this.snap,n=this.cars.map(h=>({x:h.car.x,y:h.car.y,z:h.car.z,a:h.car.yaw})),s=this.t,r=this.sim,a={hit:r.hit,bump:r.bump,shifted:r.shifted,wheelA:r.wheelA},o=e?null:{x:r.x,z:r.z},c=this.stubs.map(h=>h&&{x:h.x,z:h.z});this.snap=t;let l=3-t.spare;this.rate=Dn(1+(Math.abs(l)<=2?0:l-Math.sign(l)*2)*.008,.72,1.05),this.time=t.time,this.wait=t.wait,this.sp=t.phase,Object.assign(r,t.me),r.tAcc=0,s.locate(r.x,r.z,-1,r.loc),t.c.forEach((h,u)=>{let d=this.stubs[u];if(!d)return;let f=s.locate(h.x,h.z,-1,ag),p=Math.sin(h.yaw),_=Math.cos(h.yaw),g=p*h.vx+_*h.vy,m=_*h.vx-p*h.vy;d.s=d.s0=f.s,d.u=f.u;let v=s.pos(d.s,d.u,rg);d.vs=g*v.tx+m*v.tz,d.vu=g*v.tz-m*v.tx,d.dy=h.y-v.y,d.rel=sg(h.yaw-Math.atan2(v.tx,v.tz)),d.p0=h.pitch-Math.atan(s.at(s.g,d.s)),d.acc=Dn(h.ax,-16,8),d.age=0,d.r=h.r,d.ghost=h.ghost,d.q=h,d.on=!0,this.put(d)});for(let h=Math.max(t.at+1,this.lt-360);h<=this.lt;h++)this.advance(this.hist.get(h)||Vf);if(Object.assign(r,{wheelA:a.wheelA,hit:a.hit,bump:a.bump,shifted:a.shifted}),o&&t.phase==="race"){let h=Math.hypot(o.x-r.x,o.z-r.z),u=this.fix;h<6&&(u.n++,u.sum+=h,u.big=Math.max(u.big,h)),this.stubs.forEach((d,f)=>{if(d&&c[f]){let p=Math.hypot(c[f].x-d.x,c[f].z-d.z),_=this.other;p<6&&(_.n++,_.sum+=p,_.big=Math.max(_.big,p))}})}return this.cars.forEach((h,u)=>{let d=h.me?r:this.stubs[u],f=n[u],p=this.off[u],_=e||Math.hypot(f.x-d.x,f.z-d.z)>6;_&&h.me&&!e&&(this.jump=!0),Object.assign(p,_?{x:0,y:0,z:0,a:0}:{x:f.x-d.x,y:f.y-d.y,z:f.z-d.z,a:sg(f.a-d.yaw)})}),!0}show(t){if(!this.snap)return;let e=this.t,n=e.length,s=this.sim,r=this.me.car;for(let c of nb)r[c]=s[c];r.shifted=s.shifted||r.shifted,s.shifted=0,r.hit=Math.max(r.hit,s.hit),s.hit=0,r.bump=Math.max(r.bump||0,s.bump||0),s.bump=0;let a=this.off[this.cars.indexOf(this.me)];r.x+=a.x,r.y+=a.y,r.z+=a.z,r.yaw+=a.a,r.yg0=(s.yg0??s.y)+a.y,e.locate(r.x,r.z,s.loc.i,r.loc),r.wheels.forEach((c,l)=>{let h=s.wheels[l];c.y=h.y+a.y,c.type=h.type}),this.cars.forEach((c,l)=>{let h=this.stubs[l],u=this.snap.c[l];if(h){let p=c.car,_=this.off[l],g=h.q;p.x=h.x+_.x,p.y=h.y+_.y,p.z=h.z+_.z,p.yaw=h.yaw+_.a,p.vx=h.vx,p.vy=h.vy,p.r=h.r,p.pitch=h.pitch,p.roll=g.roll,p.lean+=(g.lean-p.lean)*Math.min(1,t*12),p.dive+=(g.dive-p.dive)*Math.min(1,t*12),p.steer+=(g.steer-p.steer)*Math.min(1,t*20),p.rpm+=(g.rpm-p.rpm)*Math.min(1,t*16),p.gear=g.gear,p.rev=g.rev,p.lock=g.lock,p.slipR=g.slipR,p.slipF=0,p.ax=g.ax,p.ghost=h.ghost,p.input.throttle=g.throttle,p.input.brake=g.brake,p.yg0=p.y,p.wheelA+=p.vx*t/.335,e.locate(p.x,p.z,-1,p.loc);for(let m=0;m<4;m++){let v=m<2?1.33:-1.49,S=m&1?-.82:.82,y=e.surface(p.loc.s,p.loc.u+S,eb);p.wheels[m].type=y.type,p.wheels[m].y=p.y+v*Math.tan(p.pitch)+S*Math.tan(p.roll)}}let d=(h?h.s:s.loc.s)-(h?h.s0:this.s0());d>n/2&&(d-=n),d<-n/2&&(d+=n),c.prog=u.prog+d;let f=Math.floor(c.prog/20);f>=0&&c.stamp[f]===void 0&&(c.stamp[f]=this.time)});let o=this.phase;this.phase=this.sp,this.lamps=this.phase==="grid"?Dn(Math.floor(this.time+this.wait-.2),0,5):0,o==="grid"&&this.phase==="race"&&(this.go=!0),this.order.sort((c,l)=>c.done&&l.done?c.done-l.done:c.done?-1:l.done?1:l.prog-c.prog),this.order.forEach((c,l)=>{c.pos=l+1})}s0(){let t=this.snap.me;return this.s0At!==this.snap&&(this.s0At=this.snap,this.s0V=this.t.locate(t.x,t.z,-1,ag).s),this.s0V}reset(){this.resetQ=!0}event(t){if(t.h!==this.heat)return Qr(t.h,0,255);if(!Qr(t.g,0,this.cars.length-1)||!(t.at>0&&t.at<7200))return!1;let e=this.cars[t.g];return t.t==="lap"?Qr(t.n,0,this.laps-1)?(e.splits[t.n]=t.at,!0):!1:t.t!=="done"||!Qr(t.p,1,this.cars.length)?!1:(e.done||(e.done=t.at,e.place=t.p,this.onDone?.(e)),!0)}},rg={},ag={i:0,f:0,s:0,u:0},eb={y:0,type:0,edge:0,slope:0},nb=["x","y","z","yaw","vx","vy","r","vh","steer","ax","ay","gear","rpm","cut","pitch","roll","load","air","slipF","slipR","spin","lock","wheelA","rev","scrape","hitSide","lean","dive","ghost"];function mg(i){return ih.includes(i.laps)&&Object.hasOwn(Bi,String(i.lv))&&typeof i.ra=="boolean"&&typeof i.rb=="boolean"?{laps:i.laps,level:String(i.lv),ra:i.ra,rb:i.rb}:null}function gg(i){let t=i.grid;return!Qr(i.h,0,255)||!ih.includes(i.laps)||!Object.hasOwn(Bi,String(i.lv))||!Array.isArray(t)||t.length!==9||new Set(t).size!==9||!t.includes("me")||!t.includes("friend")||!t.every(e=>e==="me"||e==="friend"||e!==Wc.num&&vi.some(n=>n.num===e))?null:{heat:i.h,laps:i.laps,level:String(i.lv),grid:t}}var $n=i=>document.getElementById(i),ib=Object.keys(Bi),ea={relays:"Getting a line out.",waiting:"Waiting for your friend.",looking:"Looking for the room.",connecting:"Found each other. Connecting.",norelay:"Cannot reach any of the three free meeting services. Check your internet. A work or school network may be blocking them. Still trying.",noroom:"Nobody is answering. Check the code, and that your friend still has the room open. Still trying.",full:"That room already has two drivers in it.",version:"You and your friend have different copies of the game. Both of you: close the page, open it again, reload it once, then try again.",blocked:"You found each other, but your home internet boxes will not let the two computers connect directly. Try again, or have one of you use a phone hotspot instead of the home Wi-Fi.",left:"Your friend has left.",lost:"The connection to your friend has dropped.",bad:"The connection was closed: the other side sent something this game does not understand."},sb="A code is six letters and numbers (never I, L, O, 0 or 1).",sh=class{constructor(t){this.o=t,this.link=null,this.role="",this.code="",this.word="",this.note="",this.copied="",this.room=null,this.heat=0,this.game=null,this.page="",this.theirSpec=null,this.sentSpec="",this.away=!1,this.snapAt=0,this.owe=0,this.wait=0,this.frozen=!1;let e=$n("netCode");e.addEventListener("input",()=>{e.value=e.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,co)}),e.addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Enter"?(n.preventDefault(),this.join(e.value)):n.key==="Escape"?this.back():n.key==="ArrowDown"&&(n.preventDefault(),$n("netNav").querySelector("button")?.focus())}),addEventListener("pagehide",()=>{this.link&&this.link.leave()}),addEventListener("visibilitychange",()=>{this.link&&this.link.send({t:"away",on:document.hidden})}),setInterval(()=>this.sliders(),500)}get live(){return!!this.game}get host_(){return this.role==="host"}get race(){return this.game&&(this.host_?this.game.race:this.game)}get address(){return`${location.origin}${location.pathname}#room=${this.code}`}fromAddress(){let t=/^#room=([A-Za-z0-9]{6})$/.exec(location.hash),e=t&&kf(t[1]);if(!e)return!1;try{history.replaceState(null,"",location.pathname+location.search)}catch{}return this.join(e),!0}go(t,e=""){this.page=t,this.note=e,this.copied="",this.o.show("nNet"),this.draw(!0)}title(){return{home:"Race a friend",host:this.code,join:"Room "+this.code,room:"Ready to race",pause:"Still racing"}[this.page]}words(){if(this.note)return this.note;if(this.page==="host"||this.page==="join")return ea[this.word]||"";let t=this.room;if(!t||this.page!=="room"&&this.page!=="over")return"";let[e,n]=this.host_?[t.ra,t.rb]:[t.rb,t.ra];return this.away?"Your friend has switched to another page or app.":e?"Waiting for your friend to be ready.":n?`Your friend is ready${this.page==="over"?" to go again":""}.`:""}text(){return{home:"Two people, two computers, one race. The computer drives the other seven cars. Your handling sliders stay your own.",host:"Send your friend the link, or this code. Keep this page open.",join:"",room:`You both start in the middle of the grid. ${this.host_?"You choose":"Your friend chooses"} the laps and the rivals.`,pause:"An online race cannot be paused. Your car is rolling with nobody on the pedals."}[this.page]||""}items(){let t=this.room,e=this.host_,n=t&&(e?t.ra:t.rb),s=[n?"Not ready":this.page==="over"?"Race again":"Ready",()=>this.ready(!n),"big"],r=["Leave",()=>this.leave()];switch(this.page){case"home":return[["Get a code",()=>this.host(),"big"],["Join with a code",()=>{let a=$n("netCode").value;this.o.pick(a)||(a?this.join(a):$n("netCode").focus())}],["Back",()=>this.back()]];case"host":return[[this.copied==="link"?"Link copied":"Copy the link",()=>this.copy("link"),"big"],[this.copied==="code"?"Code copied":"Copy the code",()=>this.copy("code")],["Cancel",()=>this.leave()]];case"join":{let a=["full","version","blocked"].includes(this.word);return[...a?[["Try again",()=>this.join(this.code),"big"]]:[],[a?"Back":"Cancel",()=>this.leave()]]}case"room":return[s,[`Laps: ${t.laps}`,()=>this.change("laps",1),"","laps",!e],[`Rivals: ${t.level}`,()=>this.change("level",1),"","level",!e],r];case"pause":return[["Carry on",()=>this.o.resume(),"big"],["Leave the race",()=>this.leave()]];case"over":return t?[s,[`Laps: ${t.laps}`,()=>this.change("laps",1),"","laps",!e],[`Rivals: ${t.level}`,()=>this.change("level",1),"","level",!e],r]:[[e?"Open the room again":"Join again",()=>{let a=this.code;this.leave(),e?this.host():this.join(a)},"big"],["Main menu",()=>{this.leave(),this.back()}]]}return[]}draw(t=!1){if(!this.page)return;let e=this.page==="over",n=$n(e?"netOver":"netNav"),s=[...n.children].indexOf(document.activeElement);$n(e?"netWord2":"netWord").textContent=this.words(),e||(this.o.head(this.title(),this.text()),$n("netLink").textContent=this.page==="host"?this.address:"",$n("netCode").hidden=this.page!=="home",this.page==="home"&&t&&($n("netCode").value=this.role==="guest"?this.code:""),$n("netFine").hidden=this.page!=="home",document.body.classList.toggle("code",this.page==="host"));let r=this.items();for(;n.children.length>r.length;)n.lastChild.remove();r.forEach(([a,o,c,l,h],u)=>{let d=n.children[u];d||(d=document.createElement("button"),n.append(d)),d.textContent=a,d.onclick=o,d.className=c?"big":"",d.dataset.k=l||"",d.disabled=!!h}),(t||s>=0)&&n.children[t?0:Math.min(s,r.length-1)]?.focus()}back(){this.page==="home"?(this.drop(),this.page="",this.o.show("nMain")):this.page==="pause"?this.o.resume():this.page!=="over"&&this.leave()}turn(t,e){let n=t?.dataset?.k;return n?(this.change(n,e),!0):!1}change(t,e){let n=this.room;if(!n||!this.host_||n.ra)return;let s=t==="laps"?ih:ib;n[t]=s[(s.indexOf(n[t])+e+s.length)%s.length],n.rb=!1,this.sendRoom()}copy(t){let e=()=>{this.note="",this.copied=t,this.draw()},n=()=>{this.note="This browser will not copy for you: select the text and copy it by hand.",this.draw()};try{navigator.clipboard.writeText(t==="link"?this.address:this.code).then(e,n)}catch{n()}}host(t){(!this.code||!this.host_)&&(this.code=ig()),this.connect("host"),this.go("host",t)}join(t){let e=kf(t);if(!e){this.go("home",sb),$n("netCode").value=String(t||"");return}this.code=e,this.connect("guest"),this.go("join")}leave(){let t=this.live||this.page==="over";this.drop(),t&&this.o.closed(),this.go("home")}drop(){this.link&&this.link.leave(),this.link=null,this.game=null,this.room=null,this.away=!1,this.frozen=!1,this.tag()}connect(t){this.drop(),this.role=t,this.word="",this.sentSpec="",this.theirSpec=null;let e=this.link=new th(t,this.code,{status:n=>{e===this.link&&(this.word=n,t==="host"&&(n==="version"||n==="blocked")?(this.note=ea[n],this.word="waiting"):n==="connecting"&&(this.note=""),this.draw(this.page==="join"&&["full","version","blocked"].includes(n)))},open:()=>{this.room={...this.o.pref(),ra:!1,rb:!1},this.away=!1,this.go("room"),t==="host"&&this.sendRoom(),this.sliders(),document.hidden&&e.send({t:"away",on:!0})},msg:n=>this.message(n),bin:n=>{let s=this.game;s&&(this.host_?s.input(n):s.take(pg(n)))&&(this.snapAt=performance.now())},closed:n=>this.closed(n)})}closed(t){this.link=null;let e=this.game,n=this.host_,s=e&&n&&!this.race.me.done;if(this.room=null,this.away=!1,s){e.drop(),this.game=null,this.tag(),this.page="",this.o.alone(`${ea[t]} The computer has the other car now.`);return}if(this.page==="over"){e&&n&&e.drop(),this.game=null,this.tag(),this.note=ea[t],this.draw(!0);return}this.game=null,this.tag(),e&&this.o.closed(),n?this.host(`${ea[t]} Your room is open again with the same code.`):this.go("home",`${ea[t]}${t==="left"?"":" Join again with the same code: it is still in the box."}`)}sendRoom(){let t=this.room;this.link&&t&&this.link.send({t:"room",laps:t.laps,lv:t.level,ra:t.ra,rb:t.rb}),this.draw()}over(){this.page="over",this.note="",this.draw(!0)}ready(t){let e=this.room;!e||!this.link||(this.sliders(),this.host_?(e.ra=t,this.sendRoom(),this.maybeStart()):(e.rb=t,this.link.send({t:"ready",on:t}),this.draw()))}sliders(){if(!this.link||this.host_||this.link.state!=="open")return;let t=cg(),e=JSON.stringify(t);e!==this.sentSpec&&(this.sentSpec=e,this.link.send({t:"spec",s:t}))}maybeStart(){let t=this.room;if(!this.host_||!t.ra||!t.rb||!this.theirSpec)return;t.ra=t.rb=!1,this.heat=this.heat+1&255;let e={heat:this.heat,laps:t.laps,level:t.level},n=this.game=new eh(this.o.track,this.o.car(),e,this.theirSpec);this.link.send({t:"start",h:e.heat,laps:e.laps,lv:e.level,grid:n.grid}),this.start(n.race)}start(t){this.owe=0,this.wait=0,this.frozen=!1,this.snapAt=this.sentAt=performance.now(),this.page="",this.lastN=2,this.o.begin(t)}message(t){let e=this.room;if(!e)return!1;if(t.t==="away")return typeof t.on!="boolean"?!1:(this.away=t.on,this.draw(),!0);if(this.host_){if(t.t==="spec"){let n=hg(t.s);return n?(this.theirSpec=n,this.game&&this.game.spec(n),!0):!1}return t.t!=="ready"||typeof t.on!="boolean"?!1:(this.game&&!this.race.friend.done||(e.rb=t.on,this.sendRoom(),this.maybeStart()),!0)}if(t.t==="room"){let n=mg(t);return n?(this.room=n,this.draw(),!0):!1}if(t.t==="start"){let n=gg(t);return n?(e.ra=e.rb=!1,this.heat=n.heat,this.game=new nh(this.o.track,this.o.car(),n),this.start(this.game),!0):!1}return t.t==="lap"||t.t==="done"?this.game?this.game.event(t):!0:!1}frame(t,e){let n=this.game,s=this.host_,r=performance.now(),a=r-this.snapAt,o=0;if(s?(t>1500&&(this.wait=1.5,this.owe=0),this.wait-=Math.min(.25,t/1e3),this.frozen=this.wait>0):this.frozen=!!n.snap&&(n.held||a>700),this.frozen){r-this.sentAt>60&&(this.sentAt=r,s&&(n.tick++,this.link.sendFast(n.snapshot(!0)))),this.tag(a);return}this.owe+=Math.min(.25,t/1e3)/Vn*(s?1:n.rate),o=Math.abs(this.owe-this.lastN)<.8?this.lastN:Math.max(0,Math.round(this.owe)),this.owe-=o,this.lastN=Math.min(o,8);for(let c=0;c<o;c++)s?(n.step(()=>e(Vn)),n.tick%4===0&&this.link.sendFast(n.snapshot())):(e(Vn),n.tick(this.o.car().input));if(s)for(let c of n.events())this.link.send(c);else o&&this.link.sendFast(n.packet()),n.show(o*Vn),n.jump&&(n.jump=!1,this.o.cut());this.tag(a)}tag(t=0){let e=$n("netTag"),n="",s=!0;this.game&&this.link&&(this.frozen?n=this.host_||this.game.held?"Carrying on in a moment":"Waiting for your friend\u2019s computer":this.away?n="Your friend has switched to another page":t>1500?n="Nothing heard from your friend\u2019s computer":(n=this.link.rtt===null?"Online":`Online  ${Math.round(this.link.rtt/5)*5} ms`,s=!1)),this.tagged!==n&&(this.tagged=n,e.textContent=n,e.hidden=!n,e.className=s?"bad":"")}get state(){let t=this.game,e=t&&!this.host_&&t.fix;return{role:this.role,page:this.page,code:this.code,word:this.word,note:this.note,words:this.words(),room:this.room&&{...this.room},link:this.link&&this.link.state,rtt:this.link&&this.link.rtt,build:$r,frozen:this.frozen,away:this.away,tag:this.tagged,heat:this.heat,live:this.live,fix:e&&e.n?{own:e.sum/e.n,big:e.big,n:e.n,others:t.other.sum/t.other.n,lead:t.lead(),rate:t.rate}:null,starved:t&&this.host_&&t.tick?t.starved/t.tick:0}}};var rb=[0,1,2,3,8,9,12,13,14,15],us=17,xg=0,ab=1,ob=2,lb=9,_g="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Rg=Object.freeze({pressed:!1,touched:!1,value:0}),cb=Array(us).fill(Rg),hb=[0,0,0,0],ub=navigator.getGamepads?navigator.getGamepads.bind(navigator):()=>[],vg=new WeakMap,Zs=new Map,Qt=null,Xe=null,qf=!1,yg=!1,mo=!1,na="",Cg=0,fs=!1,Ig=0,hs=null,ia="",xo=-1,Mg=0,po=!0,rh="",ah=0,Sg=0,Wf=!1,fb=()=>{try{return Array.from(ub()||[])}catch{return[]}},Pg=i=>i&&i.connected&&i.mapping==="standard",oh=()=>Xe?Xe.el:Qt&&Qt.root?Qt.root():null,bg=(i,t,e)=>({id:i.id,index:i.index,connected:!0,mapping:i.mapping,timestamp:i.timestamp,vibrationActuator:i.vibrationActuator,axes:e,buttons:t});function Lg(){let i=fb(),t=!!oh(),e=!!(Qt&&Qt.own&&Qt.own()),n=t||qf&&!t||yg&&!e;for(let s of Zs.keys())s>=i.length&&Zs.delete(s);for(let s=0;s<i.length;s++){let r=i[s];if(!Pg(r)){Zs.delete(s);continue}let a=Zs.get(s),o=!a;o&&Zs.set(s,a={held:new Uint8Array(us),prev:new Uint8Array(us),ignore:new Uint8Array(us),mute:new Uint8Array(us)});let c=mo||o&&(Ig<3||performance.now()<800);for(let l=0;l<us;l++){let h=r.buttons[l],u=h&&(l===6||l===7?h.value>.5:h.pressed)?1:0;a.held[l]=u,u?c&&(a.ignore[l]=a.mute[l]=1):a.ignore[l]=a.mute[l]=0}if(n)for(let l of rb)a.held[l]&&(a.mute[l]=1)}return mo=!1,qf=t,yg=e,i}function wg(){let i=Lg(),t=qf,e=i;for(let n=0;n<i.length;n++){let s=i[n],r=Zs.get(n);!Pg(s)||!r||(t||na?(e===i&&(e=i.slice()),e[n]=bg(s,cb,hb)):r.mute.some(a=>a)&&(e===i&&(e=i.slice()),e[n]=bg(s,Array.from(s.buttons,(a,o)=>r.mute[o]?Rg:a),s.axes)))}return e}var db="button,select,input,a[href]:not([target]),[data-pad]",Yf=i=>((i.type==="radio"||i.type==="checkbox")&&i.closest("label")||i).getBoundingClientRect(),sa=i=>[...i.querySelectorAll(db),...i.matches("[data-pad]")?[i]:[]].filter(t=>!t.disabled&&!t.closest("[data-nopad]")&&t.type!=="hidden"&&(t.type!=="radio"||t.checked)&&(t.offsetParent||t===i)&&Yf(t).width>0&&getComputedStyle(t).visibility!=="hidden"),lh=i=>(Xe?"padsel":Qt.cls&&Qt.cls(i))||"padsel",Ng=i=>i.dataset.k||i.id||(i.dataset.id||"")+(i.dataset.slot||"");function go(i,t){let e=lh(i),n=null;return Qt.domFocus&&!Xe&&t.includes(document.activeElement)&&(n=document.activeElement),n=n||t.find(s=>s.classList.contains(e))||i===hs&&ia&&t.find(s=>Ng(s)===ia)||i===hs&&!ia&&xo>=0&&t[Math.min(xo,t.length-1)]||t.find(s=>s.hasAttribute("data-first"))||t[0],n||null}function zi(i,t,e){let n=lh(i);for(let s of i.querySelectorAll("."+n))s!==t&&s.classList.remove(n);t&&((fs||n!=="padsel")&&t.classList.add(n),ia=Ng(t),xo=sa(i).indexOf(t),Qt.domFocus&&!Xe&&!/^(text|)$/.test(t.tagName==="INPUT"?t.type:"x")&&document.activeElement!==t&&t.focus({preventScroll:!0}),e&&(t.closest("label")||t).scrollIntoView({block:Qt.centre?"center":"nearest",behavior:"auto"}))}function Tg(i,t,e,n){let s=Yf(t),r=!!n,a=e||n,o=null,c=1e9,l=f=>r?f.top:f.left,h=f=>r?f.bottom:f.right,u=f=>r?f.left:f.top,d=f=>r?f.right:f.bottom;for(let f of i){if(f===t)continue;let p=Yf(f),_=(l(p)+h(p))/2,g=(l(s)+h(s))/2;if((_-g)*a<4||r&&Math.min(h(p),h(s))-Math.max(l(p),l(s))>.7*Math.max(h(p)-l(p),h(s)-l(s)))continue;let m=Math.max(0,a>0?l(p)-h(s):l(s)-h(p)),v=Math.max(0,u(p)-d(s),u(s)-d(p));if(!r&&v>0||r&&(a>0?h(p)<=h(s)+2&&l(p)<=l(s)+2:l(p)>=l(s)-2&&h(p)>=h(s)-2))continue;let S=m+v*3+Math.abs(u(p)+d(p)-u(s)-d(s))*.04;S<c&&(c=S,o=f)}return o}var Kf=i=>[i,...i.querySelectorAll("*")].find(t=>t.scrollHeight>t.clientHeight+4&&/auto|scroll/.test(getComputedStyle(t).overflowY))||null;function pb(i,t,e){let n=sa(i),s=go(i,n);if(!s){let a=Kf(i);a&&(a.scrollTop+=e*120);return}if(t){if(s.type==="range"){t>0?s.stepUp(2):s.stepDown(2),s.dispatchEvent(new Event("input",{bubbles:!0})),s.dispatchEvent(new Event("change",{bubbles:!0})),zi(i,s);return}if(s.type==="radio"){let a=[...i.querySelectorAll("input[type=radio]")].filter(c=>c.name===s.name&&!c.disabled),o=a[a.indexOf(s)+t];if(o){o.click(),o.isConnected&&zi(i,o);return}}else if(s.tagName==="SELECT"){let a=s.selectedIndex+t;a>=0&&a<s.options.length&&(s.selectedIndex=a,s.dispatchEvent(new Event("change",{bubbles:!0})));return}else{if(!Xe&&Qt.change&&Qt.change(s,t,i))return;if(s.type==="checkbox"){s.click();return}}}let r=Tg(n,s,t,e);if(!r&&e){let a=Kf(i),o=a&&a.scrollTop;if(a&&(a.scrollTop+=e*120,Math.abs(a.scrollTop-o)>1))return;let c=s,l;for(;(l=Tg(n,c,0,-e))&&l!==s;)c=l;c!==s&&(r=c)}r&&(Qt.tick&&Qt.tick(),zi(i,r,!0))}function Eg(i){let t=go(i,sa(i));if(t){if(zi(i,t),t.tagName==="INPUT"&&/^(text|)$/.test(t.type)){Qt.edit&&Qt.edit(t);return}if(t.tagName==="SELECT"){t.selectedIndex=(t.selectedIndex+1)%t.options.length,t.dispatchEvent(new Event("change",{bubbles:!0}));return}if(t.tagName==="A"){Qt.open&&Qt.open(t),Ug(t.href);return}t.click()}}var Ag=()=>{let i=document.activeElement;i&&i.tagName==="INPUT"&&/^(text|)$/.test(i.type)&&i.blur()};function Dg(){requestAnimationFrame(Dg),Ig++;let i=Lg(),t=oh(),e=performance.now(),n=Math.min(50,e-Sg),s=new Uint8Array(us),r=!1,a=0,o=0,c=0,l=!1;for(let[_,g]of Zs){for(let M=0;M<us;M++)g.held[M]&&(l=!0),g.held[M]&&!g.prev[M]&&!g.ignore[M]&&(s[M]=1,r=!0),g.prev[M]=g.held[M];let m=i[_],v=m.axes,S=M=>g.held[M]&&!g.ignore[M]?1:0,y=S(15)-S(14),w=S(13)-S(12);if(!y&&!w){let M=rh?.35:.55,x=v[0]||0,b=v[1]||0;Math.abs(b)>=Math.abs(x)?w=Math.abs(b)>M?Math.sign(b):0:y=Math.abs(x)>M?Math.sign(x):0}(y||w)&&(a=y,o=w),Math.abs(v[3]||0)>.25&&(c=v[3])}if(Sg=e,na){if(!l||e>Cg){let _=na;na="",location.href=_}return}if(r&&Qt.sound&&Qt.sound(),!t){(r||a||o)&&(fs=!0),hs=null,po=!0,rh="",Qt.own&&Qt.own()&&(r||a||o)&&(Qt.used&&Qt.used(),Ag());return}if(t!==hs){let _=hs,g=_&&vg.get(t);_&&vg.set(_,[ia,xo]);for(let m of document.querySelectorAll(".padsel"))m.classList.remove("padsel");if([ia,xo]=g||["",-1],po=!0,!_){Mg=e+(Xe?0:300),hs=t,zi(t,go(t,sa(t)),!1);return}hs=t}e<Mg&&(s.fill(0),r=!1);let h=lh(t),u=a||o?`${a},${o}`:"";po&&(u||(po=!1));let d=0;po||(u?u!==rh?(d=1,ah=400,Wf=!0):Wf&&(ah-=n)<=0&&(d=1,ah=130):(ah=0,Wf=!1)),rh=u;let f=r||d;if(f&&(Qt.used&&Qt.used(),Ag()),f&&!fs&&(fs=!0,h==="padsel"&&(d||s[xg]))){zi(t,go(t,sa(t)),!0);return}if(s[xg]?Eg(t):s[ab]?Xe?Xe.close():Qt.back&&Qt.back(t):s[lb]?!Xe&&!(Qt.start&&Qt.start(t))&&Eg(t):s[ob]&&(Xe||Qt.del)?Xe?Xe.del():Qt.del(t):d&&pb(t,a,o),c&&!Xe){let _=Kf(t);_&&(_.scrollTop+=c*14)}let p=oh();if(p&&p===hs&&fs){let _=sa(p),g=go(p,_);g&&!g.classList.contains(lh(p))&&zi(p,g)}}var Xf=()=>{if(fs){fs=!1;for(let i of document.querySelectorAll(".padsel"))i.classList.remove("padsel")}};function Zf({value:i="",title:t="Room code",done:e}){Xe&&Xe.close();let n=document.createElement("div"),s=(v,S,y)=>{let w=document.createElement(v);return S&&(w.className=S),y!==void 0&&(w.textContent=y),v==="button"&&(w.type="button"),w};n.id="padcode",n.setAttribute("role","dialog"),n.setAttribute("aria-label",t);let r=i.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),a=s("div","pc"),o=s("p","pcCode"),c=s("div","pcGrid"),l=s("div","pcRow"),h=s("button","pcGo","Join"),u=s("button","","Back"),d=()=>{o.textContent=r.padEnd(6,"\xB7"),h.disabled=r.length<6},f=v=>{r.length<6&&(r+=v),d(),r.length===6&&zi(n,h)},p=()=>{r=r.slice(0,-1),d()};for(let v of _g){let S=s("button","",v);S.dataset.k=v,S.onclick=()=>f(v),c.append(S)}let _=s("button","pcDel","Del");_.dataset.k="del",_.onclick=p,c.append(_),h.dataset.k="join",u.dataset.k="back";let g=v=>{if(v.metaKey||v.ctrlKey||v.altKey)return;let S=v.key.toUpperCase();v.stopImmediatePropagation(),S!=="TAB"&&(v.preventDefault(),S==="ESCAPE"?m():S==="BACKSPACE"?p():S==="ENTER"?r.length===6&&h.click():S.length===1&&_g.includes(S)&&f(S))},m=()=>{removeEventListener("keydown",g,!0),n.remove(),Xe=null};return h.onclick=()=>{let v=r;m(),e(v)},u.onclick=m,l.append(h,u),a.append(s("h2","",t),o,c,l,s("p","pcHint","A picks a letter. X deletes. B goes back.")),n.append(a),document.body.append(n),addEventListener("keydown",g,!0),d(),Xe={el:n,close:m,del:p},r.length===6&&h.setAttribute("data-first",""),Xe}function Ug(i){na=new URL(i,location.href).href,Cg=performance.now()+1500}var ch=/\.github\.io$/i.test(location.hostname)?"/games/":"";function Fg(i){return i.hidden=!ch,i.onclick=()=>Ug(ch),i}var Og=()=>fs,Jf=i=>{let t=oh();t&&i&&zi(t,i,!0)};function Bg(i){if(Qt=i,navigator.getGamepads)try{navigator.getGamepads=wg}catch{Object.defineProperty(navigator,"getGamepads",{value:wg,configurable:!0})}addEventListener("mousedown",Xf,!0),addEventListener("mousemove",t=>{Math.abs(t.movementX)+Math.abs(t.movementY)>3&&Xf()}),addEventListener("keydown",()=>{Xe||Xf()},!0);for(let t of["pointerup","keydown","touchend","click"])addEventListener(t,()=>{Qt.sound&&Qt.sound()},!0);addEventListener("focus",()=>{mo=!0}),document.addEventListener("visibilitychange",()=>{mo=!0}),addEventListener("pageshow",t=>{t.persisted&&(na="",mo=!0)}),requestAnimationFrame(Dg)}var zg=[["rate","How fast the wheel turns"],["lockK","How far the wheel turns"],["mu","Front grip"],["muR","Rear grip"],["brake","Brake power"],["tail","Tail out under braking",0,.4],["help","Self-correction",0,2]],$f="mt-handling",Js=Object.fromEntries(zg.map(([i])=>[i,mn[i]])),Un=document.createElement("div");Un.id="tune";Un.hidden=!0;Un.style.cssText="position:fixed;left:16px;bottom:16px;z-index:20;width:300px;padding:12px 14px;background:rgba(10,18,26,.82);color:#fff;font:13px system-ui,sans-serif;border-radius:8px";var _o={};try{_o=JSON.parse(localStorage.getItem($f))||{}}catch{}var kg=[];Un.innerHTML="<b>Handling (H to hide)</b>";for(let[i,t,e,n]of zg){let s=document.createElement("label"),r=document.createElement("span"),a=document.createElement("input");a.type="range",a.min=e??Js[i]*.6,a.max=n??Js[i]*1.5,a.step=(a.max-a.min)/100,a.style.width="100%";let o=c=>{mn[i]=c;let l=Js[i]?Math.round(c/Js[i]*100):0;r.textContent=" "+l+"%"};a.value=_o[i]??Js[i],o(+a.value),a.oninput=()=>{o(+a.value),_o[i]=mn[i],localStorage.setItem($f,JSON.stringify(_o))},a.onchange=()=>a.blur(),s.style.cssText="display:block;margin-top:8px",s.append(t,r,a),Un.append(s),kg.push([i,a,o])}var vo=document.createElement("button");vo.textContent="Put them all back";vo.style.marginTop="10px";vo.onclick=()=>{_o={},localStorage.removeItem($f);for(let[i,t,e]of kg)t.value=Js[i],e(Js[i]);vo.blur()};var ds=document.createElement("button");ds.textContent="Done";ds.style.marginTop="4px";ds.onclick=()=>ki.open(!1);var Hg=i=>{Un.style.left=i?"auto":"16px",Un.style.right=i?"7vw":"auto"},ki={box:Un,get menu(){return!ds.hidden&&!Un.hidden},open(i){Un.hidden=!i,ds.hidden=!i,Hg(i)}};ds.hidden=!0;Un.append(vo,ds);document.body.append(Un);addEventListener("keydown",i=>{i.code==="KeyH"&&!i.repeat&&(Un.hidden=!Un.hidden,ds.hidden=!0,Hg(!1))});var st=i=>document.getElementById(i),Xg=new URLSearchParams(location.search),ed=Xg.has("test"),Tn={get:(i,t)=>{try{return JSON.parse(localStorage.getItem("mt."+i))??t}catch{return t}},set:(i,t)=>{try{localStorage.setItem("mt."+i,JSON.stringify(t))}catch{}}},P=window.__mt={mode:"menu",errs:[],auto:!1},ms=(i,t,e)=>i<t?t:i>e?e:i,js=Xg.get("q")||Tn.get("quality","high"),wn=Tn.get("cam",0),qg=["chase","far chase","bonnet","driver"],gs=i=>i==null?"\u2013":`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`;async function mb(){let i=P.r=new Tc({canvas:st("c"),antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:ed});i.shadowMap.enabled=!0,i.shadowMap.type=Ds,i.autoClear=!1,i.info.autoReset=!0,i.toneMapping=Zn,i.outputColorSpace=en,Qu.v=js==="low"?4:8;let t=async(p,_)=>new _(await(await fetch(p+"?v=20261231b")).arrayBuffer()),[e,n,s,r,a,o]=await Promise.all([fetch("track.json?v=20261231b").then(p=>p.json()),t("terrain.bin",Uint16Array),t("trees.bin",Float32Array),t("far.bin",Float32Array),t("houses.bin",Float32Array),t("env.bin",Uint16Array)]),c=P.T=new Rc(e,n),l=P.D=new Wr(c),h=new es(o,256,128,Ln,Ye);{let _=new Uint16Array(1024);for(let g=0;g<64;g++)_.set(o.subarray(g*1024,g*1024+1024)),o.copyWithin(g*1024,(127-g)*1024,(128-g)*1024),o.set(_,(127-g)*1024)}h.mapping=Or,h.minFilter=h.magFilter=Me,h.needsUpdate=!0;let u=new Gr(i),d=u.fromEquirectangular(h).texture;st("state").textContent="Building the lap",await new Promise(p=>setTimeout(p,20));let f=P.W=new Cc(c,{trees:s,far:r,houses:a,v:l.v},js,d);f.scene.environmentRotation.y=94.2/57.29578,P.V=new Uc,await P.V.load(f.scene,js),P.R=new $c,await P.R.load(f.scene,c),f.impostors(i),P.car=new xi(c),P.post=new Ic(i,js),P.cam=new Fe(60,1,.3,16e3),P.cam.layers.enable(1),P.snd=new Fc,P.snd.mute=!Tn.get("sound",!0),await new Promise((p,_)=>{let g=Sc,m=performance.now();(function v(){let S=[];f.scene.traverse(y=>{for(let w of[].concat(y.material||[]))w.map&&w.map.isTexture&&!w.map.image&&S.push(1)}),!S.length||performance.now()-m>15e3?p():setTimeout(v,40)})()}),await new Promise(p=>setTimeout(p,150)),Gg(),addEventListener("resize",Gg),st("state").textContent="Warming up",await new Promise(p=>setTimeout(p,10));for(let p of f.chunks)p.det.visible=!0,p.grass&&(p.grass.visible=!0);f.settle(new W(c.x[0],c.y[0],c.z[0])),i.setRenderTarget(P.post.rt),i.compile(f.scene,P.cam);for(let p in P.R.cars)i.initTexture(P.R.cars[p].lv);P.car.place(c.length-400),P.car.vx=45,P.car.gear=3,yb(),Ab(),e0(!0),Tb(),Eb(),ld(1/60),st("state").textContent=wt.active?"Controller ready":"Press a button on the controller to wake it",st("go").disabled=st("race1").disabled=!1,st("race1").focus(),P.ready=window.__booted=!0,ed||requestAnimationFrame(n0),Te.fromAddress()}var gb=new jc,Co=new Qc(Tn.get("sharp",1)),Io=1;function Gg(){let i=innerWidth,t=innerHeight,e={high:1.45,medium:1.25,low:1}[js],n=Math.min(devicePixelRatio||1,e);P.r.setPixelRatio(n),P.r.setSize(i,t,!1),P.post.size(i*n,t*n),P.post.view(Io),P.cam.aspect=i/t,P.cam.updateProjectionMatrix()}var bn={},yo=0;addEventListener("keydown",i=>{if(i.repeat){/Arrow|Space/.test(i.code)&&i.preventDefault();return}bn[i.code]=!0,/Arrow|Space/.test(i.code)&&P.mode!=="menu"&&i.preventDefault(),xb(i.code)});addEventListener("keyup",i=>{bn[i.code]=!1});addEventListener("blur",()=>{for(let i in bn)bn[i]=!1;P.mode==="drive"&&!ed&&!Te?.live&&od()});function xb(i){P.ready&&(P.mode==="drive"?i==="KeyC"?Lo(wn+1):i==="KeyR"?sd():i==="KeyT"?mh():i==="Escape"||i==="KeyP"?od():i==="KeyM"?(P.car.auto=!P.car.auto,Wi(P.car.auto?"Automatic gears":"Manual gears: Q and E")):i==="KeyE"?fh(1):i==="KeyQ"&&fh(-1):i==="Escape"&&Yg())}function Yg(){yi==="nNet"?Te.back():yi==="nSetup"?Vi("nMain"):yi==="nResult"?Te.page!=="over"&&Po():P.started&&gh()}function fh(i){P.car.auto&&(P.car.auto=!1,Wi("Manual gears")),P.race?.guest?P.race.shiftQ=i:P.car.shift(i)}function _b(i){Zm(i);let t=P.car.input;if(P.auto||P.mode==="menu"&&!P.started){P.D.drive(P.car);return}if(Te?.live&&P.mode==="menu"){P.race.over||Object.assign(t,{steer:0,throttle:0,brake:0,hand:0});return}let e=(bn.ArrowLeft||bn.KeyA?1:0)-(bn.ArrowRight||bn.KeyD?1:0),n=e===0?7.5:Math.sign(e)!==Math.sign(yo)&&yo?11:4.6;yo+=ms(e-yo,-n*mn.rate*i,n*mn.rate*i);let s=yo,r=bn.ArrowUp||bn.KeyW?1:0,a=bn.ArrowDown||bn.KeyS?1:0;wt.active&&(Math.abs(wt.lx)>.02&&(s=-Math.sign(wt.lx)*Math.pow(Math.abs(wt.lx),1.6)),r=Math.max(r,wt.rt),a=Math.max(a,wt.lt),Xs(Sn.Y)&&Lo(wn+1),Xs(Sn.X)&&sd(),Xs(Sn.VIEW)&&mh(),Xs(Sn.START)&&od(),Xs(Sn.RB)&&fh(1),Xs(Sn.LB)&&fh(-1)),t.steer=s,t.throttle=r,t.brake=a,t.hand=bn.Space||wt.active&&Uf(Sn.A)?1:0}function Lo(i){wn=(i%4+4)%4,Tn.set("cam",wn),P.post.cut(),P.camN=null,st("cam").textContent="Camera: "+qg[wn]}var Ot=P.lap={t:0,on:!1,last:null,best:null,prev:0,prog:0,sp:[],bs:null,sec:0},Kg="best1",jf=[0,2060,4100];function mh(){if(P.race)return Wi(Te.live?"No restarts online":"To restart, pause first");let i=P.car;i.place(P.T.length-34,1.9),Ot.t=0,Ot.on=!1,Ot.prog=0,Ot.prev=i.loc.s,Ot.sp=[],Ot.sec=0,P.camN=null,P.post.cut(),Wi("Go"),P.snd.beep(880,.3)}function sd(){if(P.race){if(P.race.phase!=="race"||P.race.over)return;P.race.reset(P.race.me),P.camN=null,P.post.cut();return}let i=P.car,t=i.loc.s,e=i.input;i.place(t,ms(P.T.at(P.T.line,t),-2,2)),i.input=e,P.camN=null,P.post.cut()}function vb(i){let t=P.car,e=P.T.length,n=t.loc.s-Ot.prev;n>e/2&&(n-=e),n<-e/2&&(n+=e);let s=Ot.prev+n>=e;if(Ot.prog+=n,Ot.on&&(Ot.t+=i),Ot.prev=t.loc.s,Ot.on)for(let r of[1,2])Ot.sec===r-1&&t.loc.s>=jf[r]&&t.loc.s<jf[r]+60&&Ot.prog>jf[r]-60&&(Ot.sp[r]=Ot.t,Ot.sec=r,dh(Ot.t,Ot.bs?.[r]));if(s){let r=t.loc.s/Math.max(5,t.speed);if(Ot.on&&Ot.prog>e*.97&&Ot.t>60){let a=Ot.t-r;Ot.last=a,Ot.sp[3]=a,dh(a,Ot.bs?.[3]),Ot.best==null||a<Ot.best?(Ot.best=a,Ot.bs=Ot.sp.slice(),Tn.set(Kg,{t:a,sp:Ot.bs}),Wi(`Best lap ${gs(a)}`,3.5)):Wi(`Lap ${gs(a)}`,3)}Ot.on=!0,Ot.t=r,Ot.prog=t.loc.s,Ot.sp=[],Ot.sec=0}}function dh(i,t){if(t==null)return;let e=i-t,n=st("split");n.textContent=(e>0?"+":"\u2212")+Math.abs(e).toFixed(2),n.className="on "+(e>0?"up":"dn"),clearTimeout(dh.q),dh.q=setTimeout(()=>n.className="",3500)}var nd=0;function Wi(i,t=1.4){st("msg").textContent=i,st("msg").classList.add("on"),nd=t}function yb(){st("go").disabled=st("race1").disabled=!0,st("go").onclick=t0,bb(),st("cam").textContent="Camera: "+qg[wn],st("cam").onclick=()=>Lo(wn+1),st("qual").textContent="Graphics: "+js,st("qual").onclick=()=>{let e=["high","medium","low"];Tn.set("quality",e[(e.indexOf(js)+1)%3]),location.search="",location.reload()};let i=()=>{st("snd").textContent="Sound: "+(P.snd.mute?"off":"on")};i(),st("snd").onclick=()=>{P.snd.set(P.snd.mute),Tn.set("sound",!P.snd.mute),i()},Fg(st("hub")),st("tuneB").onclick=()=>ki.open(!0),st("keysB").onclick=()=>{st("keys").hidden=!st("keys").hidden};let t=Tn.get(Kg,null);t&&(Ot.best=t.t,Ot.bs=t.sp),addEventListener("keydown",e=>{P.mode==="menu"&&P.ready&&(e.code==="ArrowDown"||e.code==="ArrowUp")&&(e.preventDefault(),Mb(e.code==="ArrowDown"?1:-1))})}function Mb(i){let t=rd(),e=t.indexOf(document.activeElement);t[e<0?0:(e+i+t.length)%t.length].focus()}var rd=()=>[...document.querySelectorAll("nav button")].filter(i=>i.offsetParent&&!i.disabled),yi="nMain",Hi=Tn.get("laps",2),Gi=Tn.get("level","medium"),wo=[1,2,3,5,10],To=Object.keys(Bi),Sb=st("sub").textContent,ph=i=>i%10===1&&i!==11?"st":i%10===2&&i!==12?"nd":i%10===3&&i!==13?"rd":"th";function Vi(i){yi=i;for(let e of["nMain","nSetup","nResult"])st(e).hidden=e!==i;i!=="nMain"&&(st("keys").hidden=!0),document.querySelector(".card").classList.toggle("wide",i==="nResult"),st("nNet").hidden=i!=="nNet",i!=="nNet"&&document.body.classList.remove("code");let t=!!P.started&&i==="nMain";st("netB").hidden=t,st("nMain").classList.toggle("paused",t),st("race1").hidden=t,st("again").hidden=!(t&&P.race),st("quit").hidden=!t,st("hub").hidden=t||!ch,st("go").textContent=t?"Carry on":"Time trial",st("state").hidden=i!=="nMain",i!=="nResult"&&i!=="nNet"&&(document.querySelector(".card h1").textContent="Mountain Tourers",st("sub").textContent=i==="nSetup"?"You start sixth of nine. The five red lights go out, then you go.":Sb),rd()[0]?.focus()}function id(i,t){if(i===st("laps"))Hi=wo[(wo.indexOf(Hi)+t+wo.length)%wo.length],Tn.set("laps",Hi);else if(i===st("level"))Gi=To[(To.indexOf(Gi)+t+To.length)%To.length],Tn.set("level",Gi);else return Te.turn(i,t);return ad(),!0}function ad(){st("laps").textContent="Laps: "+Hi,st("level").textContent="Rivals: "+Gi}function bb(){wo.includes(Hi)||(Hi=2),To.includes(Gi)||(Gi="medium"),ad(),st("race1").onclick=()=>Vi("nSetup"),st("back").onclick=()=>Vi("nMain"),st("laps").onclick=st("level").onclick=i=>id(i.currentTarget,1),st("startR").onclick=st("again").onclick=st("again2").onclick=Zg,st("quit").onclick=st("quit2").onclick=Po,st("change").onclick=()=>{Po(),Vi("nSetup")},addEventListener("keydown",i=>{P.mode==="menu"&&(i.code==="ArrowLeft"||i.code==="ArrowRight")&&id(document.activeElement,i.code==="ArrowRight"?1:-1)&&i.preventDefault()})}function Zg(){Jg(new cs(P.T,P.car,{laps:Hi,level:Gi}))}function Jg(i){P.snd.start(),P.snd.hush(!1);let t=P.car;t.hit=0,t.auto=!0,P.race=i,yi="nMain",P.pilot=new Ys(P.T,.62),P.pilot.pw=1,P.lampN=0,P.finT=0,P.started=!0,P.mode="drive",Ot.on=!1,st("menu").hidden=!0,st("hud").hidden=!1,st("time").hidden=!0,st("race").hidden=!1,st("lights").hidden=!1,st("msg").classList.remove("on"),$g(0),hh=0,P.camN=null,P.post.cut(),Vc(),Ro=0,document.activeElement?.blur?.(),P.race.onDone=e=>{e.me&&(Wi(e.place===1?"You won":"You finished "+e.place+ph(e.place),4),P.finT=4.2,P.pilot.off=e.car.loc.u-P.T.at(P.T.line,e.car.loc.s))}}function $g(i){[...st("lights").children].forEach((t,e)=>t.classList.toggle("on",e<i))}function jg(i){let t=P.race,e=s=>{(t.over||P.auto)&&t.phase==="race"&&P.pilot.think(t.me,t.cars,s,t.over?.9:1)};if(Te.live){if(Te.frame(P.raw??i*1e3,e),P.race!==t)return}else t.step(i,()=>e(i));let n=P.car;n.bump>0&&(n.hit=Math.max(n.hit,n.bump),n.bump=0),t.lamps!==P.lampN&&(t.lamps>P.lampN&&P.snd.beep(440,.22),P.lampN=t.lamps,$g(t.lamps)),t.go&&(t.go=!1,Wi("Go",1.1),P.snd.beep(880,.5),st("lights").hidden=!0),P.finT>0&&(P.finT-=i)<=0&&wb(),yi==="nResult"&&(P.resT=(P.resT||0)-i)<=0&&Qg()}function wb(){Tn.set("sharp",Math.min(1,Co.k+.05)),P.mode="menu",st("hud").hidden=!0,st("menu").hidden=!1,P.snd.hush(!0),P.tv=null,P.post.cut();let i=P.race.me;document.querySelector(".card h1").textContent=i.place===1?"You won":"You finished "+i.place+ph(i.place),st("sub").textContent=P.race.laps+(P.race.laps===1?" lap":" laps")+", "+P.race.level+" rivals. You started "+i.grid+ph(i.grid)+".",Vi("nResult"),Qg(),st("soloOver").hidden=Te.live,st("netWord2").hidden=st("netOver").hidden=!Te.live,Te.live?Te.over():rd()[0]?.focus()}function Qg(){P.resT=.5;let i=P.race,t=i.order[0],e=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0");st("res").innerHTML='<tr><th></th><th>Driver</th><th>Team</th><th class="n">Time</th><th class="n">Best lap</th></tr>'+i.order.map((n,s)=>'<tr class="'+(n.me?"me":"")+'"><td class="n">'+(s+1)+'</td><td><i class="sw" style="background:'+n.col+'"></i>'+n.num+" "+n.name+'</td><td class="t">'+n.team+'</td><td class="n">'+(n.done?s?"+"+(n.done-t.done).toFixed(2):e(n.done):"still racing")+'</td><td class="n">'+(i.best(n)?e(i.best(n)):"\u2013")+"</td></tr>").join("")}function Po(){P.race=null,P.started=!1,P.mode="menu",P.R.hide(),P.snd.hush(!0),P.snd.quiet(),P.car.place(P.T.length-400),P.car.vx=45,P.car.gear=3,P.car.ghost=0,P.car.auto=!0,P.tv=null,P.post.cut(),st("hud").hidden=!0,st("menu").hidden=!1,st("state").textContent=wt.active?"Controller ready":"",Vi("nMain")}function Eo(){let i=P.race,t=i.me;Wn(st("pos"),t.pos),Wn(st("posS"),ph(t.pos)),Wn(st("posOf"),"of "+i.cars.length),Wn(st("rlap"),i.lapOf(t)+"/"+i.laps);let e=Math.max(0,t.done||i.time);if(Wn(st("rtime"),Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0")),(Eo.t=(Eo.t||0)+1)%5&&Eo.r===i)return;Eo.r=i;let n=st("run");for(;n.children.length<i.cars.length;){let s=document.createElement("li");for(let r of["em","i","span","b"])s.append(document.createElement(r));s.firstChild.style.fontStyle="normal",n.append(s)}for(;n.children.length>i.cars.length;)n.lastChild.remove();i.order.forEach((s,r)=>{let a=n.children[r],[o,c,l,h]=a.children,u=(s.me?"me ":"")+(Math.abs(s.pos-t.pos)<2?"near":"");a.className!==u&&(a.className=u),Wn(o,r+1),c._c!==s.col&&(c.style.background=c._c=s.col),Wn(l,s.name),Wn(h,s.me||i.phase==="grid"?"":i.gap(s,t).toFixed(1))})}function Tb(){let i=new cs(P.T,P.car,{}),t=P.car.loc.s;i.cars.forEach((n,s)=>{n.me||n.car.place(t+14+s*9,s%2?2:-2)});for(let n in P.R.cars)P.R.cars[n].root.visible=!0;let e=P.cam.position;P.car.place(P.T.length-400),e.set(P.car.x,P.car.y+2,P.car.z),P.cam.lookAt(i.cars[0].car.x,i.cars[0].car.y,i.cars[0].car.z),P.cam.updateMatrixWorld(),P.R.update(i,e,0,P.V);for(let n in P.R.cars)P.R.cars[n].A.visible=P.R.cars[n].B.visible=!0;P.post.render(P.W.scene,P.cam,1/60,0),P.R.hide(),P.car.ghost=0}function Eb(){let i=P.V,t=Io;P.post.view(.12),P.W.warm(()=>{P.post.render(P.W.scene,P.cam,1/60,0),i.mirrors.first=!0,i.mirrors.render(P.r,P.W.scene,i.body,[],{mirror(){}})}),i.mirrors.first=!0,P.post.view(t),P.post.cut()}function t0(){if(P.snd.start(),P.started)return gh();P.snd.hush(!1),P.started=!0,P.race=null,yi="nMain",st("time").hidden=!1,st("race").hidden=st("lights").hidden=!0,P.mode="drive",st("menu").hidden=!0,st("hud").hidden=!1,Vc(),mh()}var Te=null;function Ab(){Te=P.net=new sh({track:P.T,car:()=>P.car,pref:()=>({laps:Hi,level:Gi}),show:Vi,head:(i,t)=>{document.querySelector(".card h1").textContent=i,st("sub").textContent=t},resume:gh,begin:Jg,pick:i=>Og()&&!!Zf({value:i,done:t=>Te.join(t)}),cut:()=>{P.camN=null,P.post.cut()},closed:Po,alone:i=>{Wi(i,6),P.mode==="menu"&&(Vi("nMain"),st("state").hidden=!1,st("state").textContent=i)}}),st("netB").onclick=()=>Te.go("home"),addEventListener("hashchange",()=>{P.started||Te.fromAddress()})}function od(){if(P.mode==="drive"){if(Te.live){P.mode="menu",st("menu").hidden=!1,Te.go("pause");return}Tn.set("sharp",Math.min(1,Co.k+.05)),P.mode="menu",st("menu").hidden=!1,Vi("nMain"),st("state").textContent="Paused",st("go").focus(),P.snd.hush(!0)}}function gh(){P.mode="drive",st("menu").hidden=!0,P.snd.start(),P.snd.hush(!1),Vc(),Ro=0,document.activeElement?.blur?.()}Bg({root:()=>!P.ready||P.mode!=="menu"?null:ki.menu?ki.box:st("menu"),used:()=>{Km();let i=st("state");/^Press a button/.test(i.textContent)&&(i.textContent="Controller ready")},domFocus:!0,sound:()=>{P.snd?.ac&&P.snd.ac.state!=="running"&&P.snd.ac.resume()},change:(i,t)=>{if(i===st("cam"))Lo(wn+t);else if(i===st("snd"))i.click();else return id(i,t);return!0},back:()=>{ki.menu?ki.open(!1):yi==="nResult"&&Te.page==="over"?Jf(st("netOver").lastElementChild):yi==="nMain"&&!P.started?Jf(st("hub")):Yg()},start:()=>{if(ki.menu)ki.open(!1);else if(P.started&&(yi==="nMain"||Te.page==="pause"))gh();else return!1;return!0},edit:i=>Zf({value:i.value,done:t=>Te.join(t)})});var Qf=new W,Mo=new W,$s=new un(0,0,0,"YXZ"),Vg=new De,ps=new W,So=0,ra=60;function Rb(i){let t=P.car,e=P.cam,n=t.speed,s=ms(n/83,0,1),r=wn===3&&!(P.mode==="menu"&&(!P.started||P.race?.over));P.V.cockpit_(r),P.inn!==r&&(P.inn=r,document.body.classList.toggle("incar",r)),So+=i*(9+n*.35);let a=t.wheels.reduce((p,_)=>p+(_.type===1?.55:_.type>1?.9:0),0)/4,o=P.hitS=Math.max(0,(P.hitS||0)-i*3),c=s*s*.012+a*Math.min(1,n/25)*.03+o*.1,l=Math.sin(So*1.7)*.6+Math.sin(So*3.1+1)*.4,h=Math.sin(So*2.3+2)*.6+Math.sin(So*4.3)*.4;if(P.mode==="menu"&&(!P.started||P.race?.over)){let p=P.T,_=Math.floor((t.loc.s+60)/190),g=_*190+60;if(P.tv!==_){P.tv=_,P.post.cut();let S=p.at(p.k,g)>0?-1:1,y=S>0?p.at(p.wl,g):p.at(p.wr,g),w=p.pos(g,S*Math.min(y-.9,p.at(p.hw,g)+2.6),{});Qf.set(w.x,w.y+2.3+_%3*.9,w.z)}Mo.set(t.x,t.y+.7,t.z),e.position.copy(Qf),e.lookAt(Mo);let m=Qf.distanceTo(Mo);ra=ms(1500/(m+14),17,58),e.near=.3,e.fov=ra;let v=innerWidth>900?-.17*innerWidth:0;e.setViewOffset(innerWidth,innerHeight,v,0,innerWidth,innerHeight),e.updateProjectionMatrix();return}e.view&&e.clearViewOffset();let u=bn.KeyB||wt.active&&Uf(Sn.RS),d;if(wn<2){let p=wn===1,_=(p?7.6:5.5)+s*.55-t.ax*.012,g=p?2.45:1.72,m=n>3?Math.atan2(t.vy,Math.max(3,Math.abs(t.vx))):0,v=t.yaw+m*.55;P.camN??={yaw:v,pitch:t.pitch,y:t.y};let S=P.camN,y=v-S.yaw;y=Math.atan2(Math.sin(y),Math.cos(y)),S.yaw+=y*Math.min(1,i*7.5),S.pitch+=(t.pitch-S.pitch)*Math.min(1,i*5),S.y+=(t.y-S.y)*Math.min(1,i*16);let w=S.yaw+(u?Math.PI:0),M=u?-S.pitch:S.pitch,x=Math.sin(w),b=Math.cos(w);e.position.set(t.x-x*_*Math.cos(M),S.y+g-Math.sin(M)*_,t.z-b*_*Math.cos(M));let C=P.T.locate(e.position.x,e.position.z,t.loc.i,Cb),T=P.T.at(P.T.wl,C.s)-.35,L=P.T.at(P.T.wr,C.s)-.35,I=ms(C.u,-L,T),D=P.T.surface(C.s,I).y;if(I!==C.u&&e.position.y<D+1.3){let R=P.T.pos(C.s,I,Ib);e.position.x=R.x,e.position.z=R.z}e.position.y=Math.max(e.position.y,D+.75),Mo.set(t.x+x*5.5,t.y+1+Math.sin(M)*5.5,t.z+b*5.5),e.up.set(0,1,0),e.lookAt(Mo),e.rotateZ(l*c*.35-t.r*.012*s),d=p?56:60,e.near=.3,e.position.y+=h*c*.8,e.position.x+=l*c*.5}else $s.set(-t.pitch-t.dive*.6,t.yaw,-t.roll- -t.lean*.5),Vg.setFromEuler($s),ps.set(r?-.35:0,(r?1.145:1.09)+h*c*.32,r?-.06:1.1).add(Pb.set(l*c*.2,0,0)),r&&(ps.z-=t.ax*.0016,ps.x+=t.ay*.0012),r&&u&&ps.set(-.06,1.18,-.62),ps.applyQuaternion(Vg),e.position.set(t.x+ps.x,t.y+ps.y,t.z+ps.z),$s.y+=u?0:Math.PI,$s.x=(u?-1:1)*(t.pitch+t.dive*.6)+(r?-.035:-.04)+h*c*.12,$s.z=(u?-1:1)*t.roll+l*c*.1,r&&!u&&($s.y+=ms(t.steer*.5,-.16,.16)),e.quaternion.setFromEuler($s),d=r?76:64,e.near=r?.09:.2;let f=d+s*s*(wn<2?21:r?7:15);ra+=(f-ra)*Math.min(1,i*4),P.camN==null&&wn>1&&(ra=f,P.camN={yaw:t.yaw,pitch:0,y:t.y}),e.fov=ra,e.updateProjectionMatrix()}var Cb={i:0,f:0,s:0,u:0},Ib={},Pb=new W,aa=new W,Wn=(i,t)=>{t=String(t),i._t!==t&&(i._t=t,i.textContent=t)},rn,bo,hh=0,Wg="",uh,Lb={"Brocks Skyline":"Skyline","Murrays Corner":"Murray's Corner","Griffins Bend":"Griffin's Bend"};function e0(i){let t=P.T,e=st("map");if(i){rn=e.getContext("2d"),uh=st("rev").getContext("2d");let s=1e9,r=-1e9,a=1e9,o=-1e9;for(let u=0;u<t.n;u++)s=Math.min(s,t.x[u]),r=Math.max(r,t.x[u]),a=Math.min(a,t.z[u]),o=Math.max(o,t.z[u]);let c=Math.min(270/(r-s),390/(o-a));P.mp=(u,d)=>[15+(u-s)*c,15+(d-a)*c],bo=document.createElement("canvas"),bo.width=300,bo.height=420;let l=bo.getContext("2d");l.lineJoin="round";for(let[u,d]of[[11,"rgba(12,26,30,.75)"],[5,"#ecece6"]]){l.lineWidth=u,l.strokeStyle=d,l.beginPath();for(let f=0;f<=t.n;f+=3)l.lineTo(...P.mp(t.x[f%t.n],t.z[f%t.n]));l.closePath(),l.stroke()}let h=P.mp(t.x[0],t.z[0]);l.fillStyle="#d2432c",l.fillRect(h[0]-3,h[1]-10,6,20)}if(rn.clearRect(0,0,300,420),rn.drawImage(bo,0,0),P.race){rn.lineWidth=2,rn.strokeStyle="#12282c";for(let s of P.race.cars)if(!s.me){let r=P.mp(s.car.x,s.car.z);rn.fillStyle=s.col,rn.beginPath(),rn.arc(r[0],r[1],7,0,7),rn.fill(),rn.stroke()}}let n=P.mp(P.car.x,P.car.z);rn.fillStyle="#e28a20",rn.strokeStyle="#12282c",rn.lineWidth=3,rn.beginPath(),rn.arc(n[0],n[1],10,0,7),rn.fill(),rn.stroke()}function Ao(i){if(nd>0&&(nd-=i)<=0&&st("msg").classList.remove("on"),hh-=i,hh>0)return;hh=.05;let t=P.car;P.race&&Eo(),P.inn||(Wn(st("kmh"),Math.round(Math.abs(t.kmh))),Wn(st("gear"),t.rev?"R":t.gear));let e=ms(t.rpm/mn.redline,0,1);if(st("gear").className=e>.955&&t.gear<6?"hot":"",P.race||(Wn(st("lap"),Ot.on?gs(Ot.t):"0:00.00"),Wn(st("last"),gs(Ot.last)),Wn(st("best"),gs(Ot.best))),P.inn||uh.clearRect(0,0,640,64),!P.inn)for(let s=0;s<32;s++){let r=22+s*1.2;uh.fillStyle=s/32<e?s>28?"#d2432c":s>23?"#e28a20":"#ecece6":"rgba(14,30,34,.6)",uh.fillRect(s*20,64-r,15,r)}let n=P.T.section(t.loc.s);n!==Wg&&(Wg=n,st("place").textContent=Lb[n]||n,st("place").classList.add("on"),clearTimeout(Ao.q),Ao.q=setTimeout(()=>st("place").classList.remove("on"),2600)),(Ao.n=(Ao.n||0)+1)%2&&e0()}function ld(i){let t=P.car,e=P.mode==="menu";if(_b(i),(P.mode==="drive"||!P.started||P.race?.over||Te.live)&&(P.race?jg(i):(t.step(i),P.mode==="drive"&&vb(i)),t.hit>.5&&(P.hitS=Math.min(1,Math.max(P.hitS||0,t.hit*.07)),P.started&&Jm(Math.min(1,t.hit*.1),.4,160)),P.started&&P.snd.update(t,i,wn===3),t.hit=0,P.V.update(t,i,t.input.brake>.05&&!t.rev)),Rb(i),P.cam.updateMatrixWorld(),P.cam.getWorldDirection(aa),aa.y=0,aa.normalize(),P.race){let n=P.mode==="drive"||P.race.over||Te.live;P.R.update(P.race,P.cam.position,n?i:0,P.V),P.mode==="drive"&&P.snd.rivals(P.race.cars,P.cam.position,{x:-aa.z,z:aa.x},wn===3)}if(P.W.update(P.cam.position,P.car,aa,i),P.inn){let n=P.V.info;if(P.race){let s=P.race.me,r=Math.max(0,s.done||P.race.time);n.a="POS",n.av=s.pos+" / "+P.race.cars.length,n.b="LAP",n.bv=P.race.lapOf(s)+" / "+P.race.laps,n.c="TIME",n.cv=Math.floor(r/60)+":"+(r%60).toFixed(1).padStart(4,"0")}else n.a="LAP",n.av=Ot.on?gs(Ot.t):"0:00.00",n.b="LAST",n.bv=gs(Ot.last),n.c="BEST",n.cv=gs(Ot.best)}P.post.render(P.W.scene,P.cam,i,ms(t.speed/83,0,1)),P.V.reflect(P.r,P.W),P.mode==="drive"&&Ao(i)}var Ro=0,td=16;function n0(i){requestAnimationFrame(n0);let t=Ro?i-Ro:1e3/60;Ro=i,P.raw=t,t<120&&(td+=(t-td)*.03),P.fps=1e3/td,Co.tick(t)&&(P.scale=Io=Co.k,P.post.view(Io)),ld(gb.step(t))}Object.assign(P,{frame:ld,sim:i=>{P.race&&jg(i)},go:t0,startRace:Zg,quit:Po,cars:()=>P.race?.cars.map(i=>({num:i.num,me:!!i.me,s:i.car.loc.s,u:i.car.loc.u,v:i.car.speed,pos:i.pos,done:i.done,prog:i.prog})),setRace:(i,t)=>{Hi=i,Gi=t,ad()},setCam:Lo,newLap:mh,recover:sd,K:bn,setScale:i=>{P.scale=Io=Co.k=i,P.post.view(i)}});addEventListener("error",i=>P.errs.push(i.message));st("go").disabled=st("race1").disabled=!0;mb().catch(i=>{console.error(i),st("state").textContent="Could not start: "+i.message});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
