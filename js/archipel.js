(()=>{var Iu=0,I0=1,Du=2;var _o=1,pl=2,xr=3,hn=0,oi=1,yi=2,jt=0,es=1,vi=2,D0=3,L0=4,ml=5;var Wi=100,Lu=101,Nu=102,Uu=103,zu=104,Es=200,Fu=201,Ou=202,Bu=203,N0=204,U0=205,bo=206,Hu=207,Mo=208,ku=209,Vu=210,Gu=211,Wu=212,Xu=213,qu=214,Oa=0,Ba=1,Ha=2,ir=3,ka=4,Va=5,Ga=6,Wa=7,z0=0,Yu=1,Zu=2,un=0,So=1,wo=2,Eo=3,To=4,Ao=5,Ro=6,Ts=7;var F0=300,As=301,yr=302,gl=303,xl=304,ln=1e3,an=1001,Xa=1002,zt=1003,$u=1004;var Co=1005;var ni=1006,yl=1007;var Nn=1008;var _i=1009,O0=1010,B0=1011,vr=1012,vl=1013,Xi=1014,Ii=1015,Nt=1016,_l=1017,bl=1018,Un=1020,H0=35902,k0=35899,V0=1021,G0=1022,si=1023,Rn=1026,nn=1027,Ml=1028,Po=1029,ts=1030,Sl=1031;var wl=1033,Io=33776,Do=33777,Lo=33778,No=33779,El=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Dl=37488,Ll=37489,Uo=37490,Nl=37491,Ul=37808,zl=37809,Fl=37810,Ol=37811,Bl=37812,Hl=37813,kl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,$l=36492,Jl=36494,Kl=36495,jl=36283,Ql=36284,zo=36285,ec=36286;var Xr=2300,qa=2301,za=2302,_0=2303,b0=2400,M0=2401,S0=2402;var Ju=3200;var Fo=0,Ku=1,zn="",Vt="srgb",qr="srgb-linear",Yr="linear",at="srgb";var Fa=7680;var ju=519,Qu=512,ef=513,tf=514,W0=515,nf=516,sf=517,X0=518,q0=519,Y0=35044,qi=35048;var Z0="300 es",Hi=2e3,nr=2001;function Dd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ld(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rf(){let n=Zr("canvas");return n.style.display="block",n}var Wh={},sr=null;function $r(...n){let e="THREE."+n.shift();sr?sr("log",e,...n):console.log(e,...n)}function of(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=of(n);let e="THREE."+n.shift();if(sr)sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=of(n);let e="THREE."+n.shift();if(sr)sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vr(...n){let e=n.join(" ");e in Wh||(Wh[e]=!0,ze(...n))}function af(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var lf={[Oa]:Oa,[Ha]:Ga,[ka]:ka,[ir]:Va,[Ba]:Ba,[Ga]:Ha,[Wa]:Wa,[Va]:ir},cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Gr=Math.PI/180,rr=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function $0(n,e){return(n%e+e)%e}function Nd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ud(n,e,t){return n!==e?(t-n)/(e-n):0}function Wr(n,e,t){return(1-t)*n+t*e}function zd(n,e,t,i){return Wr(n,e,1-Math.exp(-t*i))}function Fd(n,e=1){return e-Math.abs($0(n,e*2)-e)}function Od(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kd(n,e){return n+Math.random()*(e-n)}function Vd(n){return n*(.5-Math.random())}function Gd(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wd(n){return n*Gr}function Xd(n){return n*rr}function qd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Yd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function J0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zd(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*h,a*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function K0(n,e){if(e.constructor===Float32Array)return n;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function j0(n,e){if(e.constructor===Float32Array)return n;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ns={DEG2RAD:Gr,RAD2DEG:rr,generateUUID:is,clamp:it,euclideanModulo:$0,mapLinear:Nd,inverseLerp:Ud,lerp:Wr,damp:zd,pingpong:Fd,smoothstep:Od,smootherstep:Bd,randInt:Hd,randFloat:kd,randFloatSpread:Vd,seededRandom:Gd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:J0,setQuaternionFromProperEuler:Zd,normalize:j0,denormalize:K0},ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,a=Math.sin(a*x)/b,c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+y*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+y*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new D,qh=new It,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=s[0],g=s[3],p=s[6],x=s[1],b=s[4],_=s[7],S=s[2],w=s[5],v=s[8];return r[0]=o*y+a*x+c*S,r[3]=o*g+a*b+c*w,r[6]=o*p+a*_+c*v,r[1]=l*y+h*x+u*S,r[4]=l*g+h*b+u*w,r[7]=l*p+h*_+u*v,r[2]=d*y+f*x+m*S,r[5]=d*g+f*b+m*w,r[8]=d*p+f*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return Vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return Vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new We,Yh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:Yr,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var tt=$d();function An(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=Zr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(An(t[i]/255)*255):t[i]=An(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Kd=0,$c=new D,wi=class n extends cn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=an,s=an,r=ni,o=Nn,a=si,c=_i,l=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=is(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=F0;wi.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(f+1)/2,S=(p+1)/2,w=(h+d)/4,v=(u+y)/4,M=(m+g)/4;return b>_&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=v/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=v/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends cn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Za{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jr=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends wi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,m,y,g)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,Qd)}lookAt(e,t,i){let s=this.elements;return Li.subVectors(e,t),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Gn.crossVectors(i,Li),Gn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Gn.crossVectors(i,Li)),Gn.normalize(),oa.crossVectors(Li,Gn),s[0]=Gn.x,s[4]=oa.x,s[8]=Li.x,s[1]=Gn.y,s[5]=oa.y,s[9]=Li.y,s[2]=Gn.z,s[6]=oa.z,s[10]=Li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],x=i[3],b=i[7],_=i[11],S=i[15],w=s[0],v=s[4],M=s[8],R=s[12],A=s[1],I=s[5],N=s[9],L=s[13],C=s[2],H=s[6],k=s[10],B=s[14],Q=s[3],V=s[7],Z=s[11],ie=s[15];return r[0]=o*w+a*A+c*C+l*Q,r[4]=o*v+a*I+c*H+l*V,r[8]=o*M+a*N+c*k+l*Z,r[12]=o*R+a*L+c*B+l*ie,r[1]=h*w+u*A+d*C+f*Q,r[5]=h*v+u*I+d*H+f*V,r[9]=h*M+u*N+d*k+f*Z,r[13]=h*R+u*L+d*B+f*ie,r[2]=m*w+y*A+g*C+p*Q,r[6]=m*v+y*I+g*H+p*V,r[10]=m*M+y*N+g*k+p*Z,r[14]=m*R+y*L+g*B+p*ie,r[3]=x*w+b*A+_*C+S*Q,r[7]=x*v+b*I+_*H+S*V,r[11]=x*M+b*N+_*k+S*Z,r[15]=x*R+b*L+_*B+S*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],x=c*f-l*d,b=a*f-l*u,_=a*d-c*u,S=o*f-l*h,w=o*d-c*h,v=o*u-a*h;return t*(y*x-g*b+p*_)-i*(m*x-g*S+p*w)+s*(m*b-y*S+p*v)-r*(m*_-y*w+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=t*a-i*o,b=t*c-s*o,_=t*l-r*o,S=i*c-s*a,w=i*l-r*a,v=s*l-r*c,M=h*y-u*m,R=h*g-d*m,A=h*p-f*m,I=u*g-d*y,N=u*p-f*y,L=d*p-f*g,C=x*L-b*N+_*I+S*A-w*R+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(a*L-c*N+l*I)*H,e[1]=(s*N-i*L-r*I)*H,e[2]=(y*v-g*w+p*S)*H,e[3]=(d*w-u*v-f*S)*H,e[4]=(c*A-o*L-l*R)*H,e[5]=(t*L-s*A+r*R)*H,e[6]=(g*_-m*v-p*b)*H,e[7]=(h*v-d*_+f*b)*H,e[8]=(o*N-a*A+l*M)*H,e[9]=(i*A-t*N-r*M)*H,e[10]=(m*w-y*_+p*x)*H,e[11]=(u*_-h*w-f*x)*H,e[12]=(a*R-o*I-c*M)*H,e[13]=(t*I-i*R+s*M)*H,e[14]=(y*b-m*S-g*x)*H,e[15]=(h*S-u*b+d*x)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,y=o*h,g=o*u,p=a*u,x=c*l,b=c*h,_=c*u,S=i.x,w=i.y,v=i.z;return s[0]=(1-(y+p))*S,s[1]=(f+_)*S,s[2]=(m-b)*S,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(m+b)*v,s[9]=(g-x)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),c=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let l=1/o,h=1/a,u=1/c;return ji.elements[0]*=l,ji.elements[1]*=l,ji.elements[2]*=l,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,t.setFromRotationMatrix(ji),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Hi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===Hi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===nr)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===Hi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===nr)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new D,ji=new De,jd=new D(0,0,0),Qd=new D(1,1,1),Gn=new D,oa=new D,Li=new D,$h=new De,Jh=new It,ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,Kh=new D,Bs=new It,bn=new De,aa=new D,Dr=new D,tp=new D,ip=new It,jh=new D(1,0,0),Qh=new D(0,1,0),eu=new D(0,0,1),tu={type:"added"},np={type:"removed"},Hs={type:"childadded",child:null},Jc={type:"childremoved",child:null},Gt=class n extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ki,i=new It,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new We}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(jh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?aa.copy(e):aa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Dr,aa,this.up):bn.lookAt(aa,Dr,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(bn),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(np),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new D(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},la={h:0,s:0,l:0};function Kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var q=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=$0(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=cf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return tt.workingToColorSpace(pi.copy(this),e),Math.round(it(pi.r*255,0,255))*65536+Math.round(it(pi.g*255,0,255))*256+Math.round(it(pi.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(pi.copy(this),t);let i=pi.r,s=pi.g,r=pi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=Vt){tt.workingToColorSpace(pi.copy(this),e);let t=pi.r,i=pi.g,s=pi.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(la);let i=Wr(Wn.h,la.h,t),s=Wr(Wn.s,la.s,t),r=Wr(Wn.l,la.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new q;q.NAMES=cf;var Kr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new q(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=new D,Mn=new D,jc=new D,Sn=new D,ks=new D,Vs=new D,iu=new D,Qc=new D,e0=new D,t0=new D,i0=new Tt,n0=new Tt,s0=new Tt,Tn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qi.subVectors(e,t),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qi.subVectors(s,t),Mn.subVectors(i,t),jc.subVectors(e,t);let o=Qi.dot(Qi),a=Qi.dot(Mn),c=Qi.dot(jc),l=Mn.dot(Mn),h=Mn.dot(jc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(o,Sn.y),c.addScaledVector(a,Sn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return i0.setScalar(0),n0.setScalar(0),s0.setScalar(0),i0.fromBufferAttribute(e,t),n0.fromBufferAttribute(e,i),s0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(i0,r.x),o.addScaledVector(n0,r.y),o.addScaledVector(s0,r.z),o}static isFrontFacing(e,t,i,s){return Qi.subVectors(i,t),Mn.subVectors(e,t),Qi.cross(Mn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Qi.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,i),Vs.subVectors(r,i),Qc.subVectors(e,i);let c=ks.dot(Qc),l=Vs.dot(Qc);if(c<=0&&l<=0)return t.copy(i);e0.subVectors(e,s);let h=ks.dot(e0),u=Vs.dot(e0);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(ks,o);t0.subVectors(e,r);let f=ks.dot(t0),m=Vs.dot(t0);if(m>=0&&f<=m)return t.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Vs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return iu.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(iu,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),ha.subVectors(this.max,Lr),Gs.subVectors(e.a,Lr),Ws.subVectors(e.b,Lr),Xs.subVectors(e.c,Lr),Xn.subVectors(Ws,Gs),qn.subVectors(Xs,Ws),ds.subVectors(Gs,Xs);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ds.z,ds.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ds.z,0,-ds.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ds.y,ds.x,0];return!r0(t,Gs,Ws,Xs,ha)||(t=[1,0,0,0,1,0,0,0,1],!r0(t,Gs,Ws,Xs,ha))?!1:(ua.crossVectors(Xn,qn),t=[ua.x,ua.y,ua.z],r0(t,Gs,Ws,Xs,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wn=[new D,new D,new D,new D,new D,new D,new D,new D],en=new D,ca=new Ci,Gs=new D,Ws=new D,Xs=new D,Xn=new D,qn=new D,ds=new D,Lr=new D,ha=new D,ua=new D,ps=new D;function r0(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ht=new D,fa=new ae,rp=0,vt=class extends cn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Y0,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):K0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):j0(e,this.array)}};var Qr=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var eo=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},op=new Ci,Nr=new D,o0=new D,Pi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):op.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(o0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(o0)),this.expandByPoint(Nr.copy(e.center).sub(o0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ap=0,Bi=new De,a0=new Gt,qs=new D,Ni=new Ci,Ur=new Ci,Jt=new D,Ze=class n extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?eo:Qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return a0.lookAt(e),a0.updateMatrix(),this.applyMatrix4(a0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Ni.min,Ur.min),Ni.expandByPoint(Jt),Jt.addVectors(Ni.max,Ur.max),Ni.expandByPoint(Jt)):(Ni.expandByPoint(Ur.min),Ni.expandByPoint(Ur.max))}Ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),Jt.add(qs)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;let h=new D,u=new D,d=new D,f=new ae,m=new ae,y=new ae,g=new D,p=new D;function x(R,A,I){l[R]=l[A]=l[I]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(N),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(N),a[R].add(g),a[A].add(g),a[I].add(g),c[R].add(p),c[A].add(p),c[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,A=b.length;R<A;++R){let I=b[R],N=I.start,L=I.count;for(let C=N,H=N+L;C<H;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new D,S=new D,w=new D,v=new D;function M(R){w.fromBufferAttribute(s,R),v.copy(w);let A=a[R];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(v,A);let N=S.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,N)}for(let R=0,A=i.count;R<A;++R)l[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new vt(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Y0,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function nu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=is()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Si=new D,to=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyMatrix4(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.applyNormalMatrix(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Si.fromBufferAttribute(this,t),Si.transformDirection(e),this.setXYZ(t,Si.x,Si.y,Si.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):K0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):j0(e,this.data.array)}},l0=new D,lp=new D,cp=new We,Ui=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=l0.subVectors(i,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(l0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cp.getNormalMatrix(e),s=this.coplanarPoint(l0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hp=0,Vi=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=is(),this.name="",this.type="Material",this.blending=es,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=N0,this.blendDst=U0,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cr=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ys,zr=new D,Zs=new D,$s=new D,Js=new ae,Fr=new ae,hf=new De,da=new D,Or=new D,pa=new D,su=new ae,c0=new ae,ru=new ae,io=class extends Gt{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Ze;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ja(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new to(i,3,0,!1)),Ys.setAttribute("uv",new to(i,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),hf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ma(da.set(-.5,-.5,0),$s,o,Zs,s,r),ma(Or.set(.5,-.5,0),$s,o,Zs,s,r),ma(pa.set(.5,.5,0),$s,o,Zs,s,r),su.set(0,0),c0.set(1,0),ru.set(1,1);let a=e.ray.intersectTriangle(da,Or,pa,!1,zr);if(a===null&&(ma(Or.set(-.5,.5,0),$s,o,Zs,s,r),c0.set(0,1),a=e.ray.intersectTriangle(da,pa,Or,!1,zr),a===null))return;let c=e.ray.origin.distanceTo(zr);c<e.near||c>e.far||t.push({distance:c,point:zr.clone(),uv:Tn.getInterpolation(zr,da,Or,pa,su,c0,ru,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ma(n,e,t,i,s,r){Js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*Js.x-s*Js.y,Fr.y=s*Js.x+r*Js.y):Fr.copy(Js),n.copy(e),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(hf)}var En=new D,h0=new D,ga=new D,xa=new D,ys=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){h0.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(h0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=xa.dot(this.direction),c=-xa.dot(ga),l=xa.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(h0).addScaledVector(ga,d),f}intersectSphere(e,t){if(e.radius<0)return null;En.subVectors(e.center,this.origin);let i=En.dot(this.direction),s=En.dot(En)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,x=i.y-o.y,b=i.z-o.z,_=Math.abs(c),S=Math.abs(l),w=Math.abs(h),v,M,R,A,I,N,L,C,H,k,B,Q;if(_>=S&&_>=w?(R=c,N=u,H=m,Q=p,c>=0?(v=l,M=h,A=d,I=f,L=y,C=g,k=x,B=b):(v=h,M=l,A=f,I=d,L=g,C=y,k=b,B=x)):S>=w?(R=l,N=d,H=y,Q=x,l>=0?(v=h,M=c,A=f,I=u,L=g,C=m,k=b,B=p):(v=c,M=h,A=u,I=f,L=m,C=g,k=p,B=b)):(R=h,N=f,H=g,Q=b,h>=0?(v=c,M=l,A=u,I=d,L=m,C=y,k=p,B=x):(v=l,M=c,A=d,I=u,L=y,C=m,k=x,B=p)),R===0)return null;let V=v/R,Z=M/R,ie=1/R,_e=A-V*N,Le=I-Z*N,K=L-V*H,ce=C-Z*H,Se=k-V*Q,Ee=B-Z*Q,ge=Se*ce-Ee*K,Oe=_e*Ee-Le*Se,dt=K*Le-ce*_e;if(s){if(ge<0||Oe<0||dt<0)return null}else if((ge<0||Oe<0||dt<0)&&(ge>0||Oe>0||dt>0))return null;let Be=ge+Oe+dt;if(Be===0)return null;let rt=ie*(ge*N+Oe*H+dt*Q);return(Be>0?rt<0:rt>0)?null:this.at(rt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new De,ms=new ys,ya=new Pi,au=new D,va=new D,_a=new D,ba=new D,u0=new D,Ma=new D,lu=new D,Sa=new D,Ye=class extends Gt{constructor(e=new Ze,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(u0.fromBufferAttribute(u,e),o?Ma.addScaledVector(u0,h):Ma.addScaledVector(u0.sub(t),h))}t.add(Ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(ya.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ya,au)===null||ms.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ou.copy(r).invert(),ms.copy(e.ray).applyMatrix4(ou),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,S=b;_<S;_+=3){let w=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);s=wa(this,p,e,i,l,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=wa(this,o,e,i,l,h,u,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,S=b;_<S;_+=3){let w=_,v=_+1,M=_+2;s=wa(this,p,e,i,l,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let x=g,b=g+1,_=g+2;s=wa(this,o,e,i,l,h,u,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function up(n,e,t,i,s,r,o,a){let c;if(e.side===oi?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===hn,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sa);return l<t.near||l>t.far?null:{distance:l,point:Sa.clone(),object:n}}function wa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,va),n.getVertexPosition(c,_a),n.getVertexPosition(l,ba);let h=up(n,e,t,i,va,_a,ba,lu);if(h){let u=new D;Tn.getBarycoord(lu,va,_a,ba,u),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,c,l,u,new ae)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Tn.getNormal(va,_a,ba,d.normal),h.face=d,h.barycoord=u}return h}var xi=class extends wi{constructor(e=null,t=1,i=1,s,r,o,a,c,l=zt,h=zt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new De,cu=new De,Ea=[],hu=new Ci,fp=new De,Br=new Ye,Hr=new Pi,zi=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),hu.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Hr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),cu.multiplyMatrices(i,Ks),Br.matrixWorld=cu,Br.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(s*this.count),s,this.count,Ml,Ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Pi,dp=new ae(.5,.5),Ta=new D,Cn=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],x=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,p-m,S-x).normalize(),s[1].setComponents(l+o,f+h,p+m,S+x).normalize(),s[2].setComponents(l+a,f+u,p+y,S+b).normalize(),s[3].setComponents(l-a,f-u,p-y,S-b).normalize(),i)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,S-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,S-_).normalize(),t===Hi)s[5].setComponents(l+c,f+d,p+g,S+_).normalize();else if(t===nr)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=dp.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new De,no=class n{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cn),i[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};function f0(n,e){return n-e}function pp(n,e){return n.z-e.z}function mp(n,e){return e.z-n.z}var w0=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}},Ri=new De,gp=new q(1,1,1),xp=new Cn,yp=new no,Aa=new Ci,xs=new Pi,d0=new D,fu=new D,du=new D,vp=new D,p0=new w0,mi=new Ye,Ra=[];function _p(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)e.setComponent(r+t,o,n.getComponent(r,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function rn(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var so=class extends Ye{constructor(e,t,i=t*2,s){super(new Ze,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new xi(t,e,e,si,Ii);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new xi(t,e,e,Po,Xi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new xi(t,e,e,si,Ii);i.colorSpace=tt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new vt(h,c,l);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new vt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Ri),this.getBoundingBoxAt(r,Aa).applyMatrix4(Ri),e.union(Aa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Ri),this.getBoundingSphereAt(r,xs).applyMatrix4(Ri),e.union(xs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(f0),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Ri.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(gp.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(f0),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(s&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),d=i.getAttribute(h);_p(u,d,c);let f=u.itemSize;for(let m=u.count,y=l;m<y;m++){let g=c+m;for(let p=0;p<f;p++)d.setComponent(g,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(s){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,c+o.getX(d));for(let d=o.count,f=u;d<f;d++)r.setX(h+d,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,f=r.index,m=f.array,y=e-u;for(let g=h;g<h+d;g++)m[g]=m[g]+y;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),f.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=r.attributes;for(let f in d){let m=d[f],{array:y,itemSize:g}=m;y.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g),m.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Ci,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(d0.fromBufferAttribute(a,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Pi;this.getBoundingBoxAt(e,Aa),Aa.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=s.start,h=s.start+s.count;l<h;l++){let u=l;o&&(u=o.getX(u)),d0.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(d0))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(f0);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);rn(this._multiDrawCounts,s),rn(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let o=new Int32Array(e),a=new Int32Array(e),c=new Int32Array(e);rn(this._mergedDrawCounts,o),rn(this._mergedDrawStarts,a),rn(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;let l=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;l.dispose(),this._initIndirectTexture(),rn(l.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),rn(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),rn(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ze,this._initializeGeometry(r));let o=this.geometry;r.index&&rn(r.index.array,o.index.array);for(let a in r.attributes)rn(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;mi.material=this.material,mi.geometry.index=o.index,mi.geometry.attributes=o.attributes,mi.geometry.boundingBox===null&&(mi.geometry.boundingBox=new Ci),mi.geometry.boundingSphere===null&&(mi.geometry.boundingSphere=new Pi);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=s[l];mi.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,mi.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,mi.geometry.boundingBox),this.getBoundingSphereAt(l,mi.geometry.boundingSphere),mi.raycast(e,Ra);for(let u=0,d=Ra.length;u<d;u++){let f=Ra[u];f.object=this,f.batchId=a,t.push(f)}Ra.length=0}mi.material=null,mi.geometry.index=null,mi.geometry.attributes={},mi.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;i.wireframe&&(a=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,m=this._geometryInfo,y=this.perObjectFrustumCulled,g=this._indirectTexture,p=g.image.data,x=e.isArrayCamera?yp:xp;y&&(e.isArrayCamera?x.setFromArrayCamera(e):(Ri.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(Ri,e.coordinateSystem,e.reversedDepth)));let b=0,_=0;if(this.sortObjects){Ri.copy(this.matrixWorld).invert(),fu.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ri),du.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Ri);for(let v=0,M=c.length;v<M;v++)if(c[v].visible&&c[v].active){let R=c[v].geometryIndex;this.getMatrixAt(v,Ri),this.getBoundingSphereAt(R,xs).applyMatrix4(Ri);let A=!1;if(y&&(A=!x.intersectsSphere(xs)),!A){let I=m[R],N=vp.subVectors(xs.center,fu).dot(du);p0.push(I.start,I.count,N,v)}}let S=p0.list,w=this.customSort;w===null?S.sort(i.transparent?mp:pp):w.call(this,S,e);for(let v=0,M=S.length;v<M;v++){let R=S[v],A=R.start*o*a,I=R.count*a;s==="merged"?_>0&&u[_-1]===A&&d[_-1]===I?f[_-1]++:(u[_]=A,d[_]=I,f[_]=1,_++):(l[b]=A,h[b]=I),p[b]=R.index,b++}p0.reset()}else for(let S=0,w=c.length;S<w;S++)if(c[S].visible&&c[S].active){let v=c[S].geometryIndex,M=!1;if(y&&(this.getMatrixAt(S,Ri),this.getBoundingSphereAt(v,xs).applyMatrix4(Ri),M=!x.intersectsSphere(xs)),!M){let R=m[v],A=R.start*o*a,I=R.count*a;s==="merged"?_>0&&u[_-1]===A&&d[_-1]===I?f[_-1]++:(u[_]=A,d[_]=I,f[_]=1,_++):(l[b]=A,h[b]=I),p[b]=S,b++}}g.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=_,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,o){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}},$n=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new D,ja=new D,pu=new De,kr=new ys,Ca=new Pi,m0=new D,mu=new D,hr=class extends Gt{constructor(e=new Ze,t=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ka.distanceTo(ja);e.setAttribute("lineDistance",new Fe(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;pu.copy(s).invert(),kr.copy(e.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=h.getX(y),x=h.getX(y+1),b=Pa(this,e,kr,c,p,x,y);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),p=Pa(this,e,kr,c,y,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let p=Pa(this,e,kr,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Pa(this,e,kr,c,m-1,f,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Ka.fromBufferAttribute(a,s),ja.fromBufferAttribute(a,r),t.distanceSqToSegment(Ka,ja,m0,mu)>i)return;m0.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(m0);if(!(l<e.near||l>e.far))return{distance:l,point:mu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var gu=new D,xu=new D,vs=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gu.fromBufferAttribute(t,s),xu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gu.distanceTo(xu);e.setAttribute("lineDistance",new Fe(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qa=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new De,E0=new ys,Ia=new Pi,Da=new D,Pn=class extends Gt{constructor(e=new Ze,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;yu.copy(s).invert(),E0.copy(e.ray).applyMatrix4(yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,y=f;m<y;m++){let g=l.getX(m);Da.fromBufferAttribute(u,g),vu(Da,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,y=f;m<y;m++)Da.fromBufferAttribute(u,m),vu(Da,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vu(n,e,t,i,s,r,o){let a=E0.distanceSqToPoint(n);if(a<t){let c=new D;E0.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends wi{constructor(e=[],t=As,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends wi{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tn=class extends wi{constructor(e,t,i=Xi,s,r,o,a=zt,c=zt,l,h=Rn,u=1){if(h!==Rn&&h!==nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends tn{constructor(e,t=Xi,i=As,s,r,o=zt,a=zt,c,l=Rn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class n extends Ze{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function m(y,g,p,x,b,_,S,w,v,M,R){let A=_/v,I=S/M,N=_/2,L=S/2,C=w/2,H=v+1,k=M+1,B=0,Q=0,V=new D;for(let Z=0;Z<k;Z++){let ie=Z*I-L;for(let _e=0;_e<H;_e++){let Le=_e*A-N;V[y]=Le*x,V[g]=ie*b,V[p]=C,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(_e/v),u.push(1-Z/M),B+=1}}for(let Z=0;Z<M;Z++)for(let ie=0;ie<v;ie++){let _e=d+ie+H*Z,Le=d+ie+H*(Z+1),K=d+(ie+1)+H*(Z+1),ce=d+(ie+1)+H*Z;c.push(_e,Le,ce),c.push(Le,K,ce),Q+=6}a.addGroup(f,Q,R),f+=Q,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Kt=class n extends Ze{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=i/2,p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function x(){let _=new D,S=new D,w=0,v=(t-e)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,I=A*(t-e)+e;for(let N=0;N<=s;N++){let L=N/s,C=L*c+a,H=Math.sin(C),k=Math.cos(C);S.x=I*H,S.y=-A*i+g,S.z=I*k,u.push(S.x,S.y,S.z),_.set(H,v,k).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-A),R.push(m++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=y[R][M],I=y[R+1][M],N=y[R+1][M+1],L=y[R][M+1];(e>0||R!==0)&&(h.push(A,I,L),w+=3),(t>0||R!==r-1)&&(h.push(I,N,L),w+=3)}l.addGroup(p,w,0),p+=w}function b(_){let S=m,w=new ae,v=new D,M=0,R=_===!0?e:t,A=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let C=N/s*c+a,H=Math.cos(C),k=Math.sin(C);v.x=R*k,v.y=g*A,v.z=R*H,u.push(v.x,v.y,v.z),d.push(0,A,0),w.x=H*.5+.5,w.y=k*.5*A+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){let L=S+N,C=I+N;_===!0?h.push(C,C+1,L):h.push(C+1,C,L),M+=3}l.addGroup(p,M,_===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bs=class n extends Kt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class n extends Ze{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new D,_=new D,S=new D;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],_),f(t[w+2],S),c(b,_,S,x)}function c(x,b,_,S){let w=S+1,v=[];for(let M=0;M<=w;M++){v[M]=[];let R=x.clone().lerp(_,M/w),A=b.clone().lerp(_,M/w),I=w-M;for(let N=0;N<=I;N++)N===0&&M===w?v[M][N]=R:v[M][N]=R.clone().lerp(A,N/I)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){let A=Math.floor(R/2);R%2===0?(d(v[M][A+1]),d(v[M+1][A]),d(v[M][A])):(d(v[M][A+1]),d(v[M+1][A+1]),d(v[M+1][A]))}}function l(x){let b=new D;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let x=new D;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let _=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(_,1-S)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let b=o[x+0],_=o[x+2],S=o[x+4],w=Math.max(b,_,S),v=Math.min(b,_,S);w>.9&&v<.1&&(b<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,b){let _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let x=new D,b=new D,_=new D,S=new D,w=new ae,v=new ae,M=new ae;for(let R=0,A=0;R<r.length;R+=9,A+=6){x.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),S.copy(x).add(b).add(_).divideScalar(3);let I=g(S);y(w,A+0,x,I),y(v,A+2,b,I),y(M,A+4,_,I)}}function y(x,b,_,S){S<0&&x.x===1&&(o[b]=x.x-1),_.x===0&&_.z===0&&(o[b]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},In=class n extends ur{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var el=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ae:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new De;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Q0(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var _u=new D,bu=new D,g0=new Q0,x0=new Q0,y0=new Q0,Ms=class extends el{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),l=bu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),g0.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,y,g),x0.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,y,g),y0.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(g0.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),x0.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),y0.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(g0.calc(c),x0.calc(c),y0.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Dn=class n extends ur{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fr=class n extends Ze{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,d=new ae,f=new D,m=new D,y=new D,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=t;x++){let b=i+x*h*s,_=Math.sin(b),S=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),d.x=x/t,d.y=w/(e.length-1),a.push(d.x,d.y);let v=c[3*w+0]*_,M=c[3*w+1],R=c[3*w+0]*S;l.push(v,M,R)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let _=b+x*e.length,S=_,w=_+e.length,v=_+e.length+1,M=_+1;r.push(S,w,M),r.push(v,M,w)}this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},lo=class n extends ur{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ri=class n extends Ze{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-x,0),y.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let b=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),w=x+1+l*p;f.push(b,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var co=class n extends Ze{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,f=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let x=[],b=p/i,_=o+b*a,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,A=s+R*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(R+v,1-b),x.push(l++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let b=h[p][x+1],_=h[p][x],S=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&f.push(b,_,w),(p!==i-1||c<Math.PI)&&f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class n extends Ze{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new D,f=new D,m=new D;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,_=(s+1)*y+g;c.push(p,x,_),c.push(x,b,_)}this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Rs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Mu(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bi(n){let e={};for(let t=0;t<n.length;t++){let i=Rs(n[t]);for(let s in i)e[s]=i[s]}return e}function Mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Dt={clone:Rs,merge:bi},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new q().setHex(s.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new De().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dr=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ho=class extends Vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var tl=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function La(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Kn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:b0,endingEnd:b0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case M0:r=e,a=2*t-i;break;case S0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case M0:o=e,c=2*i-t;break;case S0:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-d*g+2*d*y-d*m,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*y+.5*m,_=f*g-f*y;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+x*o[l+S]+b*o[c+S]+_*o[u+S];return r}},sl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},rl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends Kn{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let y=o[l+m],g=o[c+m],p=f*d+m*2,x=u[p],b=u[p+1],_=e*d+m*2,S=h[_],w=h[_+1],v=Ep(i,t,x,S,s);r[m]=uf(v,y,b,w,g)}return r}};function uf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function wp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ep(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=uf(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=wp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),La(e.settings)&&(i.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case _0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return _0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;La(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;La(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ge("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ld(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function wu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=qa;var jn=class extends Fi{constructor(e,t,i){super(e,t,i)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Xr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};al.prototype.ValueTypeName="color";var ll=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)It.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Fi{constructor(e,t,i){super(e,t,i)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Xr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new ul,fl=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},v0=new De,Eu=new D,Tu=new D,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(v0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(v0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new D,Ua=new It,on=new D,mo=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,Ua,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,on.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Na,Ua,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new D,Au=new ae,Ru=new ae,gi=class extends mo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var T0=class extends po{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}},mr=class extends pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new T0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends mo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},A0=class extends po{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new A0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xo=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qs=-90,er=1,gr=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new gi(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new gi(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new gi(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new gi(Qs,er,e,t);c.layers=this.layers,this.add(c);let l=new gi(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},dl=class extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tp(){this._document.hidden===!1&&this.reset()}var th="\\[\\]\\.:\\/",Ap=new RegExp("["+th+"]","g"),ih="[^"+th+"]",Rp="[^"+th.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",ih),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Lp=new RegExp("^"+Cp+Pp+Ip+Dp+"$"),Np=["material","materials","bones","map"],R0=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=R0;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Cu=new De,ws=class{constructor(e,t,i=0,s=1/0){this.ray=new ys(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(e,t=!0,i=[]){return C0(e,this,i,t),i.sort(Pu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)C0(e[s],this,i,t);return i.sort(Pu),i}};function Pu(n,e){return n.distance-e.distance}function C0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)C0(r[o],e,t,!0)}}var vo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var P0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function nh(n,e,t,i){let s=Up(i);switch(t){case V0:return n*e;case Ml:return n*e/s.components*s.byteLength;case Po:return n*e/s.components*s.byteLength;case ts:return n*e*2/s.components*s.byteLength;case Sl:return n*e*2/s.components*s.byteLength;case G0:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case wl:return n*e*4/s.components*s.byteLength;case Io:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(n,16)*Math.max(e,8)/4;case El:case Al:return Math.max(n,8)*Math.max(e,8)/2;case Cl:case Pl:case Dl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:case Uo:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $l:case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zo:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(n){switch(n){case _i:case O0:return{byteLength:1,components:1};case vr:case B0:case Nt:return{byteLength:2,components:1};case _l:case bl:return{byteLength:2,components:4};case Xi:case vl:case Ii:return{byteLength:4,components:1};case H0:case k0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nf(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fp(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:Hp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:$p,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:im,color_fragment:nm,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:om,common:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:_m,fog_pars_vertex:bm,fog_fragment:Mm,fog_pars_fragment:Sm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Em,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Dm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Um,lights_fragment_begin:zm,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ig,normal_pars_fragment:ng,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:_g,shadowmap_vertex:bg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Eg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Ig,transmission_pars_fragment:Dg,uv_pars_fragment:Lg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:zg,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:Hg,cube_vert:kg,cube_frag:Vg,depth_vert:Gg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:$g,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:ix,meshnormal_vert:nx,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},me={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},dn={basic:{uniforms:bi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:bi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:bi([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:bi([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:bi([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new q(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:bi([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:bi([me.points,me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:bi([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:bi([me.common,me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:bi([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:bi([me.sprite,me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:bi([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:bi([me.lights,me.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};dn.physical={uniforms:bi([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ic={r:0,b:0,g:0},xx=new De,Uf=new We;Uf.set(-1,0,0,0,1,0,0,0,1);function yx(n,e,t,i,s,r){let o=new q(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let _=x.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(x){let b=!1,_=f(x);_===null?g(o,a):_&&_.isColor&&(g(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,b){let _=f(b);_&&_.isCubeTexture?(l===void 0&&(l=new Ye(new Di(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Rs(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uf),l.material.toneMapped=tt.getTransfer(_.colorSpace)!==at,(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ye(new ri(2,2),new Qe({name:"BackgroundMaterial",uniforms:Rs(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,b){x.getRGB(ic,eh(n)),t.buffers.color.setClear(ic.r,ic.g,ic.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:y,dispose:p}}function vx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,N,L,C,H){let k=!1,B=u(I,C,L,N);r!==B&&(r=B,l(r.object)),k=f(I,C,L,H),k&&m(I,C,L,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(I,N,L,C),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,N,L,C){let H=C.wireframe===!0,k=i[N.id];k===void 0&&(k={},i[N.id]=k);let B=I.isInstancedMesh===!0?I.id:0,Q=k[B];Q===void 0&&(Q={},k[B]=Q);let V=Q[L.id];V===void 0&&(V={},Q[L.id]=V);let Z=V[H];return Z===void 0&&(Z=d(c()),V[H]=Z),Z}function d(I){let N=[],L=[],C=[];for(let H=0;H<t;H++)N[H]=0,L[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,N,L,C){let H=r.attributes,k=N.attributes,B=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let ie=H[V],_e=k[V];if(_e===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),ie===void 0||ie.attribute!==_e||_e&&ie.data!==_e.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function m(I,N,L,C){let H={},k=N.attributes,B=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let ie=k[V];ie===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let _e={};_e.attribute=ie,ie&&ie.data&&(_e.data=ie.data),H[V]=_e,B++}r.attributes=H,r.attributesNum=B,r.index=C}function y(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){let L=r.newAttributes,C=r.enabledAttributes,H=r.attributeDivisors;L[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),H[I]!==N&&(n.vertexAttribDivisor(I,N),H[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,C=N.length;L<C;L++)N[L]!==I[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function b(I,N,L,C,H,k,B){B===!0?n.vertexAttribIPointer(I,N,L,H,k):n.vertexAttribPointer(I,N,L,C,H,k)}function _(I,N,L,C){y();let H=C.attributes,k=L.getAttributes(),B=N.defaultAttributeValues;for(let Q in k){let V=k[Q];if(V.location>=0){let Z=H[Q];if(Z===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let ie=Z.normalized,_e=Z.itemSize,Le=e.get(Z);if(Le===void 0)continue;let K=Le.buffer,ce=Le.type,Se=Le.bytesPerElement,Ee=ce===n.INT||ce===n.UNSIGNED_INT||Z.gpuType===vl;if(Z.isInterleavedBufferAttribute){let ge=Z.data,Oe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,dt=Z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Be=0;Be<V.locationSize;Be++)p(V.location+Be,ge.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Be=0;Be<V.locationSize;Be++)g(V.location+Be);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Be=0;Be<V.locationSize;Be++)b(V.location+Be,_e/V.locationSize,ce,ie,Oe*Se,(dt+_e/V.locationSize*Be)*Se,Ee)}else{if(Z.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)p(V.location+ge,Z.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ge=0;ge<V.locationSize;ge++)g(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ge=0;ge<V.locationSize;ge++)b(V.location+ge,_e/V.locationSize,ce,ie,_e*Se,_e/V.locationSize*ge*Se,Ee)}}else if(B!==void 0){let ie=B[Q];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(V.location,ie);break;case 3:n.vertexAttrib3fv(V.location,ie);break;case 4:n.vertexAttrib4fv(V.location,ie);break;default:n.vertexAttrib1fv(V.location,ie)}}}}x()}function S(){R();for(let I in i){let N=i[I];for(let L in N){let C=N[L];for(let H in C){let k=C[H];for(let B in k)h(k[B].object),delete k[B];delete C[H]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let L in N){let C=N[L];for(let H in C){let k=C[H];for(let B in k)h(k[B].object),delete k[B];delete C[H]}}delete i[I.id]}function v(I){for(let N in i){let L=i[N];for(let C in L){let H=L[C];if(H[I.id]===void 0)continue;let k=H[I.id];for(let B in k)h(k[B].object),delete k[B];delete H[I.id]}}}function M(I){for(let N in i){let L=i[N],C=I.isInstancedMesh===!0?I.id:0,H=L[C];if(H!==void 0){for(let k in H){let B=H[k];for(let Q in B)h(B[Q].object),delete B[Q];delete H[k]}delete L[C],Object.keys(L).length===0&&delete i[N]}}}function R(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function _x(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==si&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==_i&&v!==Ii&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Mx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ui,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:i,b=x*4,_=p.clippingState||null;c.value=_,_=h(m,d,b,f);for(let S=0;S!==b;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=f;b!==y;++b,_+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Ho=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:oi,blending:jt});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=ni),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},df=256,Sx=3,wx=20,zf=256,Ff=16,Ex=3,Tx=new D,Ax=new q,sc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Ye(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Tx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Ax));let g=new gr(i,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(df,J0(e))}_fromTexture(e,t){e.mapping===As||e.mapping===yr?this._setSize(e.image.length===0?df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pf(e,!1,!1),i=Math.log2(e)-Sx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Cx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ff);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ex)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(zf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Px());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function pf(n,e,t){return new Ho(n,{minFilter:Nn,generateMipmaps:e,type:Nt,colorSpace:qr,depthBuffer:t})}function ko(n,e,t){return new Qe({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:oi,blending:jt,depthTest:!1,depthWrite:!1})}function Rx(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Cx(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function Px(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wx}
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
	`)}function mf(){return ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(){return ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===gl||f===xl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Ho(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===gl||f===xl,y=f===As||f===yr;if(m||y){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new sc(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||y&&x&&c(x)?(i===null&&(i=new sc(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===gl?d.mapping=As:f===xl&&(d.mapping=yr),d}function c(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Dx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Vr("WebGLRenderer: "+i+" extension not supported."),s}}}function Lx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,b=g.count>=65535?eo:Qr,_=new b(Math.ceil(x/3)*6,1),S=_.array;if(y!==null){let v=y.array;p=y.version;for(let M=0,R=0;M<x;M+=3){let A=v[M+0],I=v[M+1],N=v[M+2];S[R++]=A,S[R++]=I,S[R++]=I,S[R++]=N,S[R++]=N,S[R++]=A}}else{p=g.version;for(let v=0,M=0;v<x;v+=3){let R=v+0,A=v+1,I=v+2;S[M++]=R,S[M++]=A,S[M++]=A,S[M++]=I,S[M++]=I,S[M++]=R}}_.version=p;let w=r.get(m);w&&e.remove(w),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Nx(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Ux(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zx(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),v=new Jr(w,_,S,u);v.type=Ii,v.needsUpdate=!0;let M=b*4;for(let A=0;A<u;A++){let I=g[A],N=p[A],L=x[A],C=_*S*4*A;for(let H=0;H<I.count;H++){let k=H*M;f===!0&&(s.fromBufferAttribute(I,H),w[C+k+0]=s.x,w[C+k+1]=s.y,w[C+k+2]=s.z,w[C+k+3]=0),m===!0&&(s.fromBufferAttribute(N,H),w[C+k+4]=s.x,w[C+k+5]=s.y,w[C+k+6]=s.z,w[C+k+7]=0),y===!0&&(s.fromBufferAttribute(L,H),w[C+k+8]=s.x,w[C+k+9]=s.y,w[C+k+10]=s.z,w[C+k+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ae(_,S)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Fx(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ox={[So]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Ts]:"NEUTRAL_TONE_MAPPING",[Ao]:"CUSTOM_TONE_MAPPING"};function Bx(n,e,t,i,s,r){let o=new At(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ze;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new dr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(h,u),f=new Ss(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,x=null,b=[],_=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let w=o.width,v=o.height;b.length>0&&a===null&&(a=new At(w,v,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),c=new At(w,v,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new tn(w,v),r===!0&&(l.format=nn,l.type=Un)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<b.length;R++){let A=b[R];A.setSize&&A.setSize(w,v),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,w){if(g||S.toneMapping===un&&b.length===0)return!1;if(x=w,w!==null){let v=w.width,M=w.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return _===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=un,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=p,g=!0;let v=o,M=a;for(let R=0;R<b.length;R++){let A=b[R];A.enabled!==!1&&(A.render(S,M,v,w),A.needsSwap!==!1&&(v=M,M=M===a?c:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},tt.getTransfer(m)===at&&(u.defines.SRGB_TRANSFER="");let R=Ox[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Of=new wi,Bf=new tn(1,1),Hf=new oo(1),kf=new Jr,Vf=new $a,Gf=new ro,xf=[],yf=[],vf=new Float32Array(16),_f=new Float32Array(9),bf=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oc(n,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Wx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),Xt(t,i)}}function Xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;_f.set(i),n.uniformMatrix3fv(this.addr,!1,_f),Xt(t,i)}}function qx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Xt(t,i)}}function Yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function ac(n){return n.version===0&&(n.compareFunction=q0,n.needsUpdate=!0),n}function ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ac(Bf):r=Of,t.setTexture2D(e||r,s)}function iy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vf,s)}function ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ac(Hf):r=Gf,t.setTextureCube(e||r,s)}function sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kf,s)}function ry(n){switch(n){case 5126:return Hx;case 35664:return kx;case 35665:return Vx;case 35666:return Gx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(n,e){n.uniform1fv(this.addr,e)}function ay(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function ly(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function cy(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function hy(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uy(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fy(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dy(n,e){n.uniform1iv(this.addr,e)}function py(n,e){n.uniform2iv(this.addr,e)}function my(n,e){n.uniform3iv(this.addr,e)}function gy(n,e){n.uniform4iv(this.addr,e)}function xy(n,e){n.uniform1uiv(this.addr,e)}function yy(n,e){n.uniform2uiv(this.addr,e)}function vy(n,e){n.uniform3uiv(this.addr,e)}function _y(n,e){n.uniform4uiv(this.addr,e)}function by(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ac(Bf):o=Of;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function My(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vf,r[o])}function Sy(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ac(Hf):o=Gf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wy(n,e,t){let i=this.cache,s=e.length,r=oc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kf,r[o])}function Ey(n){switch(n){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return yy;case 36295:return vy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Mf(n,e){n.seq.push(e),n.map[e.id]=e}function Ty(n,e,t){let i=n.name,s=i.length;for(sh.lastIndex=0;;){let r=sh.exec(i),o=sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mf(t,l===void 0?new oh(a,n,e):new ah(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new lh(a),Mf(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ty(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Sf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ay=37297,Ry=0;function Cy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wf=new We;function Py(n){tt._getMatrix(wf,tt.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Yr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ef(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cy(n.getShaderSource(e),a)}else return r}function Iy(n,e){let t=Py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[So]:"Linear",[wo]:"Reinhard",[Eo]:"Cineon",[To]:"ACESFilmic",[Ro]:"AgX",[Ts]:"Neutral",[Ao]:"Custom"};function Ly(n,e){let t=Dy[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new D;function Ny(){tt.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bo(n){return n!==""}function Tf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(Oy,By)}function By(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(n){return n.replace(Hy,ky)}function ky(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vy={[_o]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Gy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[yr]:"ENVMAP_MODE_REFRACTION"};function Xy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[z0]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function Yy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function Zy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xy(t),u=Yy(t),d=Uy(t),f=zy(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bo).join(`
`),g.length>0&&(g+=`
`)):(y=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),g=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==un?"#define TONE_MAPPING":"",t.toneMapping!==un?et.tonemapping_pars_fragment:"",t.toneMapping!==un?Ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=ch(o),o=Tf(o,t),o=Af(o,t),a=ch(a),a=Tf(a,t),a=Af(a,t),o=Rf(o),a=Rf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+y+o,b=p+g+a,_=Sf(s,s.VERTEX_SHADER,x),S=Sf(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(S)||"",C=I.trim(),H=N.trim(),k=L.trim(),B=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,S);else{let V=Ef(s,_,"vertex"),Z=Ef(s,S,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+V+`
`+Z)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(H===""||k==="")&&(Q=!1);Q&&(A.diagnostics={runnable:B,programLog:C,vertexShader:{log:H,prefix:y},fragmentShader:{log:k,prefix:g}})}s.deleteShader(_),s.deleteShader(S),v=new _r(s,m),M=Fy(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Ay)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=S,this}var $y=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}},uh=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};function Jy(n){return n===ts||n===Uo||n===zo}function Ky(n,e,t,i,s,r){let o=new ar,a=new hh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,R,A,I,N){let L=A.fog,C=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||H,k),Q=d[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ie=Z!==void 0?Z.length:0,_e=0;C.morphAttributes.position!==void 0&&(_e=1),C.morphAttributes.normal!==void 0&&(_e=2),C.morphAttributes.color!==void 0&&(_e=3);let Le,K,ce,Se;if(Q){let be=dn[Q];Le=be.vertexShader,K=be.fragmentShader}else{Le=v.vertexShader,K=v.fragmentShader;let be=a.getVertexShaderStage(v),pt=a.getFragmentShaderStage(v);a.update(v,be,pt),ce=be.id,Se=pt.id}let Ee=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,Be=!!v.map,rt=!!v.matcap,ct=!!B,Ke=ct&&B.isPMREMTexture===!0,Ut=!!v.aoMap,Ct=!!v.lightMap,Yt=!!v.bumpMap&&v.wireframe===!1,xt=!!v.normalMap,Ai=!!v.displacementMap,Lt=!!v.emissiveMap,ai=!!v.metalnessMap,li=!!v.roughnessMap,ci=v.anisotropy>0,O=v.clearcoat>0,hi=v.diffuseRoughness>0,mt=v.dispersion>0,gt=v.retroreflectivity>0,fe=v.iridescence>0,St=v.sheen>0,Pe=v.transmission>0,ke=ci&&!!v.anisotropyMap,P=O&&!!v.clearcoatMap,E=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ne=hi&&!!v.diffuseRoughnessMap,te=fe&&!!v.iridescenceMap,oe=fe&&!!v.iridescenceThicknessMap,ue=St&&!!v.sheenColorMap,$=St&&!!v.sheenRoughnessMap,j=!!v.specularMap,le=!!v.specularColorMap,U=!!v.specularIntensityMap,ee=Pe&&!!v.transmissionMap,J=Pe&&!!v.thicknessMap,pe=!!v.gradientMap,he=!!v.alphaMap,de=v.alphaTest>0,Ie=!!v.alphaHash,je=!!v.extensions,re=un;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ue=Ke?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:K,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:rt,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Ue.length-1:null,envMapSize:Ke?Ue[0].width:null,aoMap:Ut,lightMap:Ct,bumpMap:Yt,normalMap:xt,displacementMap:Ai,emissiveMap:Lt,normalMapObjectSpace:xt&&v.normalMapType===Ku,normalMapTangentSpace:xt&&v.normalMapType===Fo,packedNormalMap:xt&&v.normalMapType===Fo&&Jy(v.normalMap.format),metalnessMap:ai,roughnessMap:li,anisotropy:ci,anisotropyMap:ke,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:hi,diffuseRoughnessMap:ne,dispersion:mt,retroreflection:gt,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:St,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:j,specularColorMap:le,specularIntensityMap:U,transmission:Pe,transmissionMap:ee,thicknessMap:J,gradientMap:pe,opaque:v.transparent===!1&&v.blending===es&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Ie,combine:v.combine,mapUv:Be&&f(v.map.channel),aoMapUv:Ut&&f(v.aoMap.channel),lightMapUv:Ct&&f(v.lightMap.channel),bumpMapUv:Yt&&f(v.bumpMap.channel),normalMapUv:xt&&f(v.normalMap.channel),displacementMapUv:Ai&&f(v.displacementMap.channel),emissiveMapUv:Lt&&f(v.emissiveMap.channel),metalnessMapUv:ai&&f(v.metalnessMap.channel),roughnessMapUv:li&&f(v.roughnessMap.channel),anisotropyMapUv:ke&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:le&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xt||ci),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Be||he),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&xt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:_e,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===at,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===at,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yi,flipSided:v.side===oi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(M,v),p(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let M=d[v.type],R;if(M){let A=dn[M];R=Dt.clone(A.uniforms)}else R=v.uniforms;return R}function b(v,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Zy(n,M,v,s),l.push(R),h.set(M,R)),R}function _(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:w}}function jy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function If(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,g,p){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function c(d,f,m,y,g,p,x){x.reversedDepth===!0&&(g=-g);let b=a(d,f,m,y,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function l(d,f,m,y,g,p){let x=a(d,f,m,y,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||Qy),i.length>1&&i.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function e1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new If,n.set(i,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function t1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new q};break;case"SpotLight":t={position:new D,direction:new D,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new q,groundColor:new q};break;case"RectAreaLight":t={color:new q,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function i1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n1=0;function s1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r1(n){let e=new t1,t=i1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new De,o=new De;function a(l){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,x=0,b=0,_=0,S=0,w=0,v=0,M=0,R=0,A=0;l.sort(s1);for(let N=0,L=l.length;N<L;N++){let C=l[N],H=C.color,k=C.intensity,B=C.distance,Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ts?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*k,u+=H.g*k,d+=H.b*k;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],k);A++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,ie=t.get(C);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=Q;let _e=Z.getViewportCount();for(let Le=0;Le<_e;Le++)i.sunShadowMatrix[y+Le]=Z.getMatrix(Le),i.sunShadowCascade[y+Le]=Z._cascadeData[Le];y+=_e,m++}i.sun[f]=V,f++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,ie=t.get(C);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=C.shadow.matrix,S++}i.directional[g]=V,g++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(H).multiplyScalar(k),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let Z=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,Z.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[x]=Z.matrix,C.castShadow){let ie=t.get(C);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=Q,v++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(H).multiplyScalar(k),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[b]=V,b++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Z=C.shadow,ie=t.get(C);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[p]=ie,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=C.shadow.matrix,w++}i.point[p]=V,p++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(k),V.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[_]=V,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==b||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==M||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=b,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=b,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=M,I.numLightProbes=A,i.version=n1++)}function c(l,h){let u=0,d=0,f=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let _=l[x];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(_.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Df(n){let e=new r1(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function o1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Df(n),e.set(s,[a])):r>=o.length?(a=new Df(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`,c1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],h1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Lf=new De,Oo=new D,rh=new D;function u1(n,e,t){let i=new Cn,s=new ae,r=new ae,o=new Tt,a=new tl,c=new il,l={},h=t.maxTextureSize,u={[hn]:oi,[oi]:hn,[yi]:yi},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:a1,fragmentShader:l1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let p=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===pl&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(jt),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=w.length;C<H;C++){let k=w[C],B=k.shadow;if(B===void 0){ze("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xr){if(k.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new At(s.x,s.y,{format:ts,type:Nt,minFilter:ni,magFilter:ni,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new tn(s.x,s.y,Ii),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Rn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zt,B.map.depthTexture.magFilter=zt}else k.isPointLight?(B.map=new Ho(s.x),B.map.depthTexture=new oo(s.x,Xi)):(B.map=new At(s.x,s.y),B.map.depthTexture=new tn(s.x,s.y,Xi)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Rn,this.type===_o?(B.map.depthTexture.compareFunction=V?X0:W0,B.map.depthTexture.minFilter=ni,B.map.depthTexture.magFilter=ni):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zt,B.map.depthTexture.magFilter=zt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,M);let ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let _e=0;_e<Z;_e++){let Le=B.getCamera(_e);if(k.isPointLight){let K=B.camera,ce=B.matrix,Se=k.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),Oo.setFromMatrixPosition(k.matrixWorld),K.position.copy(Oo),rh.copy(K.position),rh.add(c1[_e]),K.up.copy(h1[_e]),K.lookAt(rh),K.updateMatrixWorld(),ce.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Lf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Lf,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(B.map),n.clear());let K=B.getViewport(_e);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(o)}i=B.getFrustum(_e),_(v,M,Le,k,ie,this.type)}B.isPointLightShadow!==!0&&this.type===xr&&x(B,M),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,A,I)};function x(w,v){let M=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(s.x,s.y,{format:ts,type:Nt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,f,y,null)}function b(w,v,M,R){let A=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?c:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,L=v.uuid,C=l[N];C===void 0&&(C={},l[N]=C);let H=C[L];H===void 0&&(H=A.clone(),C[L]=H,v.addEventListener("dispose",S)),A=H}if(A.visible=v.visible,A.wireframe=v.wireframe,R===xr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=M}return A}function _(w,v,M,R,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===xr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=e.update(w),H=w.material;if(Array.isArray(H)){let k=C.groups;for(let B=0,Q=k.length;B<Q;B++){let V=k[B],Z=H[V.materialIndex];if(Z&&Z.visible){let ie=b(w,Z,R,I);w.onBeforeShadow(n,w,v,M,C,ie,V),n.renderBufferDirect(M,null,C,ie,w,V),w.onAfterShadow(n,w,v,M,C,ie,V)}}}else if(H.visible){let k=b(w,H,R,I);w.onBeforeShadow(n,w,v,M,C,k,null),n.renderBufferDirect(M,null,C,k,w,null),w.onAfterShadow(n,w,v,M,C,k,null)}}let L=w.children;for(let C=0,H=L.length;C<H;C++)_(L[C],v,M,R,A,I)}function S(w){w.target.removeEventListener("dispose",S);for(let M in l){let R=l[M],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function f1(n,e){function t(){let U=!1,ee=new Tt,J=null,pe=new Tt(0,0,0,0);return{setMask:function(he){J!==he&&!U&&(n.colorMask(he,he,he,he),J=he)},setLocked:function(he){U=he},setClear:function(he,de,Ie,je,re){re===!0&&(he*=je,de*=je,Ie*=je),ee.set(he,de,Ie,je),pe.equals(ee)===!1&&(n.clearColor(he,de,Ie,je),pe.copy(ee))},reset:function(){U=!1,J=null,pe.set(-1,0,0,0)}}}function i(){let U=!1,ee=!1,J=null,pe=null,he=null;return{setReversed:function(de){if(ee!==de){let Ie=e.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ee=de;let je=he;he=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(de){de?ge(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(de){J!==de&&!U&&(n.depthMask(de),J=de)},setFunc:function(de){if(ee&&(de=lf[de]),pe!==de){switch(de){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case Ha:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=de}},setLocked:function(de){U=de},setClear:function(de){he!==de&&(he=de,ee&&(de=1-de),n.clearDepth(de))},reset:function(){U=!1,J=null,pe=null,he=null,ee=!1}}}function s(){let U=!1,ee=null,J=null,pe=null,he=null,de=null,Ie=null,je=null,re=null;return{setTest:function(Ue){U||(Ue?ge(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!U&&(n.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,$e,be){(J!==Ue||pe!==$e||he!==be)&&(n.stencilFunc(Ue,$e,be),J=Ue,pe=$e,he=be)},setOp:function(Ue,$e,be){(de!==Ue||Ie!==$e||je!==be)&&(n.stencilOp(Ue,$e,be),de=Ue,Ie=$e,je=be)},setLocked:function(Ue){U=Ue},setClear:function(Ue){re!==Ue&&(n.clearStencil(Ue),re=Ue)},reset:function(){U=!1,ee=null,J=null,pe=null,he=null,de=null,Ie=null,je=null,re=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,g=!1,p=null,x=null,b=null,_=null,S=null,w=null,v=null,M=new q(0,0,0),R=0,A=!1,I=null,N=null,L=null,C=null,H=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=Q>=2);let Z=null,ie={},_e=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),K=new Tt().fromArray(_e),ce=new Tt().fromArray(Le);function Se(U,ee,J,pe){let he=new Uint8Array(4),de=n.createTexture();n.bindTexture(U,de),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<J;Ie++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ee+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}let Ee={};Ee[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(ir),Yt(!1),xt(I0),ge(n.CULL_FACE),Ut(jt);function ge(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function dt(U,ee){return d[U]!==ee?(n.bindFramebuffer(U,ee),d[U]=ee,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Be(U,ee){let J=m,pe=!1;if(U){J=f.get(ee),J===void 0&&(J=[],f.set(ee,J));let he=U.textures;if(J.length!==he.length||J[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ie=he.length;de<Ie;de++)J[de]=n.COLOR_ATTACHMENT0+de;J.length=he.length,pe=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,pe=!0);pe&&n.drawBuffers(J)}function rt(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ct={[Wi]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Nu]:n.FUNC_REVERSE_SUBTRACT};ct[Uu]=n.MIN,ct[zu]=n.MAX;let Ke={[Es]:n.ZERO,[Fu]:n.ONE,[Ou]:n.SRC_COLOR,[N0]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[Mo]:n.DST_COLOR,[bo]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[U0]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[Hu]:n.ONE_MINUS_DST_ALPHA,[Gu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Xu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(U,ee,J,pe,he,de,Ie,je,re,Ue){if(U===jt){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),U!==ml){if(U!==p||Ue!==A){if((x!==Wi||S!==Wi)&&(n.blendEquation(n.FUNC_ADD),x=Wi,S=Wi),Ue)switch(U){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFunc(n.ONE,n.ONE);break;case D0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case L0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",U);break}else switch(U){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case D0:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case L0:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",U);break}b=null,_=null,w=null,v=null,M.set(0,0,0),R=0,p=U,A=Ue}return}he=he||ee,de=de||J,Ie=Ie||pe,(ee!==x||he!==S)&&(n.blendEquationSeparate(ct[ee],ct[he]),x=ee,S=he),(J!==b||pe!==_||de!==w||Ie!==v)&&(n.blendFuncSeparate(Ke[J],Ke[pe],Ke[de],Ke[Ie]),b=J,_=pe,w=de,v=Ie),(je.equals(M)===!1||re!==R)&&(n.blendColor(je.r,je.g,je.b,re),M.copy(je),R=re),p=U,A=!1}function Ct(U,ee){U.side===yi?Oe(n.CULL_FACE):ge(n.CULL_FACE);let J=U.side===oi;ee&&(J=!J),Yt(J),U.blending===es&&U.transparent===!1?Ut(jt):Ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let pe=U.stencilWrite;a.setTest(pe),pe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function xt(U){U!==Iu?(ge(n.CULL_FACE),U!==N&&(U===I0?n.cullFace(n.BACK):U===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),N=U}function Ai(U){U!==L&&(B&&n.lineWidth(U),L=U)}function Lt(U,ee,J){U?(ge(n.POLYGON_OFFSET_FILL),(C!==ee||H!==J)&&(C=ee,H=J,o.getReversed()&&(ee=-ee,J=-J),n.polygonOffset(ee,J))):Oe(n.POLYGON_OFFSET_FILL)}function ai(U){U?ge(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function li(U){U===void 0&&(U=n.TEXTURE0+k-1),Z!==U&&(n.activeTexture(U),Z=U)}function ci(U,ee,J){J===void 0&&(Z===null?J=n.TEXTURE0+k-1:J=Z);let pe=ie[J];pe===void 0&&(pe={type:void 0,texture:void 0},ie[J]=pe),(pe.type!==U||pe.texture!==ee)&&(Z!==J&&(n.activeTexture(J),Z=J),n.bindTexture(U,ee||Ee[U]),pe.type=U,pe.texture=ee)}function O(){let U=ie[Z];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function hi(){try{n.compressedTexImage2D(...arguments)}catch(U){Ge("WebGLState:",U)}}function mt(){try{n.compressedTexImage3D(...arguments)}catch(U){Ge("WebGLState:",U)}}function gt(){try{n.texSubImage2D(...arguments)}catch(U){Ge("WebGLState:",U)}}function fe(){try{n.texSubImage3D(...arguments)}catch(U){Ge("WebGLState:",U)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Ge("WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Ge("WebGLState:",U)}}function ke(){try{n.texStorage2D(...arguments)}catch(U){Ge("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){Ge("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){Ge("WebGLState:",U)}}function G(){try{n.texImage3D(...arguments)}catch(U){Ge("WebGLState:",U)}}function ne(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function te(U,ee){u[U]!==ee&&(n.pixelStorei(U,ee),u[U]=ee)}function oe(U){K.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ue(U){ce.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ce.copy(U))}function $(U,ee){let J=l.get(ee);J===void 0&&(J=new WeakMap,l.set(ee,J));let pe=J.get(U);pe===void 0&&(pe=n.getUniformBlockIndex(ee,U.name),n.uniformBlockBinding(ee,pe,pe),J.set(U,pe))}function j(U,ee,J){let he=l.get(ee).get(U);c[he]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,J),c[he]=J)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ie={},d={},c={},f=new WeakMap,m=[],y=null,g=!1,p=null,x=null,b=null,_=null,S=null,w=null,v=null,M=new q(0,0,0),R=0,A=!1,I=null,N=null,L=null,C=null,H=null,K.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Oe,bindFramebuffer:dt,drawBuffers:Be,useProgram:rt,setBlending:Ut,setMaterial:Ct,setFlipSided:Yt,setCullFace:xt,setLineWidth:Ai,setPolygonOffset:Lt,setScissorTest:ai,activeTexture:li,bindTexture:ci,unbindTexture:O,compressedTexImage2D:hi,compressedTexImage3D:mt,texImage2D:E,texImage3D:G,pixelStorei:te,getParameter:ne,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:ke,texStorage3D:P,texSubImage2D:gt,texSubImage3D:fe,compressedTexSubImage2D:St,compressedTexSubImage3D:Pe,scissor:oe,viewport:ue,reset:le}}function d1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return g?new OffscreenCanvas(P,E):Zr("canvas")}function x(P,E,G){let ne=1,te=ke(P);if((te.width>G||te.height>G)&&(ne=G/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(ne*te.width),ue=Math.floor(ne*te.height);d===void 0&&(d=p(oe,ue));let $=E?p(oe,ue):d;return $.width=oe,$.height=ue,$.getContext("2d").drawImage(P,0,0,oe,ue),ze("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+ue+")."),$}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function b(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,E,G,ne,te,oe=!1){if(P!==null){if(n[P]!==void 0)return n[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8),G===n.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),G===n.SHORT&&ue&&($=ue.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),E===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8),G===n.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),G===n.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),G===n.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){let j=oe?Yr:tt.getTransfer(te);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=j===at?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),G===n.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(P,E){let G;return P?E===null||E===Xi||E===Un?G=n.DEPTH24_STENCIL8:E===Ii?G=n.DEPTH32F_STENCIL8:E===vr&&(G=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Un?G=n.DEPTH_COMPONENT24:E===Ii?G=n.DEPTH_COMPONENT32F:E===vr&&(G=n.DEPTH_COMPONENT16),G}function M(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==zt&&P.minFilter!==ni?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);i.get(P).__ref=E,m.add(E),y.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function I(P){L(P.target)}function N(P){C(P.target)}function L(P){P.removeEventListener("dispose",I),A(P),k(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",N),A(P),Q(P)}function H(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):L(E))}m.clear(),u.clear()}function k(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,ne=f.get(G);if(ne){let te=ne[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(P),Object.keys(ne).length===0&&f.delete(G)}i.remove(P)}function B(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let G=P.source,ne=f.get(G);delete ne[E.__cacheKey],o.memory.textures--}function Q(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&L(G),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let oe=0;oe<E.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=P.textures;for(let te=0,oe=ne.length;te<oe;te++){let ue=i.get(ne[te]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ne[te])}i.remove(P)}let V=0;function Z(){V=0}function ie(){return V}function _e(P){V=P}function Le(){let P=V;return P>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function K(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ce(P,E){let G=i.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ne=P.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function Se(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ct(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Ee(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ct(G,P,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function ge(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Yt(G,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Oe={[ln]:n.REPEAT,[an]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},dt={[zt]:n.NEAREST,[$u]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},Be={[Qu]:n.NEVER,[q0]:n.ALWAYS,[ef]:n.LESS,[W0]:n.LEQUAL,[tf]:n.EQUAL,[X0]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function rt(P,E){if(E.type===Ii&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ni||E.magFilter===yl||E.magFilter===Co||E.magFilter===Nn||E.minFilter===ni||E.minFilter===yl||E.minFilter===Co||E.minFilter===Nn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Oe[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Oe[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Oe[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zt||E.minFilter!==Co&&E.minFilter!==Nn||E.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ct(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),R(E));let ne=E.source,te=f.get(ne);te===void 0&&(te={},f.set(ne,te));let oe=K(E);if(oe!==P.__cacheKey){te[oe]===void 0&&(te[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[oe].usedTimes++;let ue=te[P.__cacheKey];ue!==void 0&&(te[P.__cacheKey].usedTimes--,ue.usedTimes===0&&B(E)),P.__cacheKey=oe,P.__webglTexture=te[oe].texture}return G}function Ke(P,E,G){return Math.floor(Math.floor(P/G)/E)}function Ut(P,E,G,ne){let oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,ne,E.data);else{oe.sort((U,ee)=>U.start-ee.start);let ue=0;for(let U=1;U<oe.length;U++){let ee=oe[ue],J=oe[U],pe=ee.start+ee.count,he=Ke(J.start,E.width,4),de=Ke(ee.start,E.width,4);J.start<=pe+1&&he===de&&Ke(J.start+J.count-1,E.width,4)===he?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++ue,oe[ue]=J)}oe.length=ue+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,ee=oe.length;U<ee;U++){let J=oe[U],pe=Math.floor(J.start/4),he=Math.ceil(J.count/4),de=pe%E.width,Ie=Math.floor(pe/E.width),je=he,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,de,Ie,je,re,G,ne,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Ct(P,E,G){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let te=ct(P,E),oe=E.source;t.bindTexture(ne,P.__webglTexture,n.TEXTURE0+G);let ue=i.get(oe);if(oe.version!==ue.__version||te===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=tt.getPrimaries(tt.workingColorSpace),Ue=E.colorSpace===zn?null:tt.getPrimaries(E.colorSpace),$e=E.colorSpace===zn||re===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let j=x(E.image,!1,s.maxTextureSize);j=Pe(E,j);let le=r.convert(E.format,E.colorSpace),U=r.convert(E.type),ee=w(E.internalFormat,le,U,E.normalized,E.colorSpace,E.isVideoTexture);rt(ne,E);let J,pe=E.mipmaps,he=E.isVideoTexture!==!0,de=ue.__version===void 0||te===!0,Ie=oe.dataReady,je=M(E,j);if(E.isDepthTexture)ee=v(E.format===nn,E.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,le,U,null));else if(E.isDataTexture)if(pe.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let re=0,Ue=pe.length;re<Ue;re++)J=pe[re],he?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,le,U,J.data):t.texImage2D(n.TEXTURE_2D,re,ee,J.width,J.height,0,le,U,J.data);E.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,je,ee,j.width,j.height),Ie&&Ut(E,j,le,U)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,le,U,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,pe[0].width,pe[0].height,j.depth);for(let re=0,Ue=pe.length;re<Ue;re++)if(J=pe[re],E.format!==si)if(le!==null)if(he){if(Ie)if(E.layerUpdates.size>0){let $e=nh(J.width,J.height,E.format,E.type);for(let be of E.layerUpdates){let pt=J.data.subarray(be*$e/J.data.BYTES_PER_ELEMENT,(be+1)*$e/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,be,J.width,J.height,1,le,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,le,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,j.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,le,U,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,j.depth,0,le,U,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let re=0,Ue=pe.length;re<Ue;re++)J=pe[re],E.format!==si?le!==null?he?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,ee,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,le,U,J.data):t.texImage2D(n.TEXTURE_2D,re,ee,J.width,J.height,0,le,U,J.data)}else if(E.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,ee,j.width,j.height,j.depth),Ie)if(E.layerUpdates.size>0){let re=nh(j.width,j.height,E.format,E.type);for(let Ue of E.layerUpdates){let $e=j.data.subarray(Ue*re/j.data.BYTES_PER_ELEMENT,(Ue+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,j.width,j.height,1,le,U,$e)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,U,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,le,U,j.data);else if(E.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,je,ee,j.width,j.height,j.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,U,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,le,U,j.data);else if(E.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,je,ee,j.width,j.height);else{let re=j.width,Ue=j.height;for(let $e=0;$e<je;$e++)t.texImage2D(n.TEXTURE_2D,$e,ee,re,Ue,0,le,U,null),re>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),j.parentNode!==re){re.appendChild(j),u.add(E),re.onpaint=Ue=>{let $e=Ue.changedElements;for(let be of u)$e.includes(be.image)&&(be.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let $e=n.RGBA,be=n.RGBA,pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,be,pt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(he&&de){let re=ke(pe[0]);t.texStorage2D(n.TEXTURE_2D,je,ee,re.width,re.height)}for(let re=0,Ue=pe.length;re<Ue;re++)J=pe[re],he?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,le,U,J):t.texImage2D(n.TEXTURE_2D,re,ee,le,U,J);E.generateMipmaps=!1}else if(he){if(de){let re=ke(j);t.texStorage2D(n.TEXTURE_2D,je,ee,re.width,re.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,U,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,le,U,j);b(E)&&E.mipmapsAutoUpdate===!0&&_(ne),ue.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Yt(P,E,G){if(E.image.length!==6)return;let ne=ct(P,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let oe=i.get(te);if(te.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let ue=tt.getPrimaries(tt.workingColorSpace),$=E.colorSpace===zn?null:tt.getPrimaries(E.colorSpace),j=E.colorSpace===zn||ue===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let le=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let be=0;be<6;be++)!le&&!U?ee[be]=x(E.image[be],!0,s.maxCubemapSize):ee[be]=U?E.image[be].image:E.image[be],ee[be]=Pe(E,ee[be]);let J=ee[0],pe=r.convert(E.format,E.colorSpace),he=r.convert(E.type),de=w(E.internalFormat,pe,he,E.normalized,E.colorSpace),Ie=E.isVideoTexture!==!0,je=oe.__version===void 0||ne===!0,re=te.dataReady,Ue=M(E,J);rt(n.TEXTURE_CUBE_MAP,E);let $e;if(E.isDepthTexture){if(de=v(E.format===nn,E.type),je)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,J.width,J.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,J.width,J.height,0,pe,he,null)}else if(le){Ie&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,J.width,J.height);for(let be=0;be<6;be++){$e=ee[be].mipmaps;for(let pt=0;pt<$e.length;pt++){let Zt=$e[pt];E.format!==si?pe!==null?Ie?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,0,0,Zt.width,Zt.height,pe,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,de,Zt.width,Zt.height,0,Zt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,0,0,Zt.width,Zt.height,pe,he,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,de,Zt.width,Zt.height,0,pe,he,Zt.data)}}}else{if($e=E.mipmaps,Ie&&je){$e.length>0&&Ue++;let be=ke(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,de,be.width,be.height)}for(let be=0;be<6;be++)if(U){Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ee[be].width,ee[be].height,pe,he,ee[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,ee[be].width,ee[be].height,0,pe,he,ee[be].data);for(let pt=0;pt<$e.length;pt++){let kn=$e[pt].image[be].image;Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,0,0,kn.width,kn.height,pe,he,kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,de,kn.width,kn.height,0,pe,he,kn.data)}}else{Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,pe,he,ee[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,pe,he,ee[be]);for(let pt=0;pt<$e.length;pt++){let Zt=$e[pt];Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,0,0,pe,he,Zt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,de,pe,he,Zt.image[be])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),oe.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,G,ne,te,oe){let ue=r.convert(G.format,G.colorSpace),$=r.convert(G.type),j=w(G.internalFormat,ue,$,G.normalized,G.colorSpace),le=i.get(E),U=i.get(G);if(U.__renderTarget=E,!le.__hasExternalTextures){let ee=Math.max(1,E.width>>oe),J=Math.max(1,E.height>>oe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,oe,j,ee,J,E.depth,0,ue,$,null):t.texImage2D(te,oe,j,ee,J,0,ue,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),fe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,te,U.__webglTexture,0,gt(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,te,U.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ai(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let ne=E.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,oe=v(E.stencilBuffer,te),ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),oe,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,P)}else{let ne=E.textures;for(let te=0;te<ne.length;te++){let oe=ne[te],ue=r.convert(oe.format,oe.colorSpace),$=r.convert(oe.type),j=w(oe.internalFormat,ue,$,oe.normalized,oe.colorSpace);fe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),j,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(P,E,G){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(E.depthTexture);te.__renderTarget=E;let oe=ne?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),ne?ge(E.depthTexture,0):ce(E.depthTexture,0);let ue=te.__webglTexture,$=gt(E),j=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,le=E.depthTexture.format===nn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rn)fe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,j,ue,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,le,j,ue,0);else if(E.depthTexture.format===nn)fe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,j,ue,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,le,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ai(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ne}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Lt(E.__webglFramebuffer[ne],P,ne);else P.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],P,0):Lt(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ai(E.__webglDepthbuffer[ne],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ai(E.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function li(P,E,G){let ne=i.get(P);E!==void 0&&xt(ne.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ai(P)}function ci(P){let E=P.texture,G=i.get(P),ne=i.get(E);P.addEventListener("dispose",N),R(P);let te=P.textures,oe=P.isWebGLCubeRenderTarget===!0,ue=te.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[$][j]=n.createFramebuffer()}else G.__webglFramebuffer[$]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[$]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ue)for(let $=0,j=te.length;$<j;$++){let le=i.get(te[$]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&fe(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let j=te[$];G.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let le=r.convert(j.format,j.colorSpace),U=r.convert(j.type),ee=w(j.internalFormat,le,U,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ee,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,G.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ai(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),rt(n.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)xt(G.__webglFramebuffer[$][j],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else xt(G.__webglFramebuffer[$],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,j=te.length;$<j;$++){let le=te[$],U=i.get(le),ee=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),rt(ee,le),xt(G.__webglFramebuffer,P,le,n.COLOR_ATTACHMENT0+$,ee,0),b(le)&&_(ee)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),rt($,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)xt(G.__webglFramebuffer[j],P,E,n.COLOR_ATTACHMENT0,$,j);else xt(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,$,0);b(E)?_($):E.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ai(P)}function O(P){let E=P.textures;for(let G=0,ne=E.length;G<ne;G++){let te=E[G];if(b(te)&&te.mipmapsAutoUpdate===!0){let oe=S(P),ue=i.get(te).__webglTexture;t.bindTexture(oe,ue),_(oe),t.unbindTexture()}}}let hi=[];function mt(P){if(P.samples>0){if(fe(P)===!1){let E=P.textures,G=P.width,ne=P.height,te=n.COLOR_BUFFER_BIT,oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(P),$=E.length>1;if($)for(let le=0;le<E.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<E.length;le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let U=i.get(E[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,te,n.NEAREST),c===!0&&(hi.length=0,hi.push(n.COLOR_ATTACHMENT0+le),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&hi.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let le=0;le<E.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let U=i.get(E[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function fe(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function St(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Pe(P,E){let G=P.colorSpace,ne=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==qr&&G!==zn&&(tt.getTransfer(G)===at?(ne!==si||te!==_i)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",G)),E}function ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=Z,this.getTextureUnits=ie,this.setTextureUnits=_e,this.setTexture2D=ce,this.setTexture2DArray=Se,this.setTexture3D=Ee,this.setTextureCube=ge,this.rebindTextures=li,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ai,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=fe,this.dispose=H}function p1(n,e){function t(i,s=zn){let r,o=tt.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===H0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===k0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===O0)return n.BYTE;if(i===B0)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Nt)return n.HALF_FLOAT;if(i===V0)return n.ALPHA;if(i===G0)return n.RGB;if(i===si)return n.RGBA;if(i===Rn)return n.DEPTH_COMPONENT;if(i===nn)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===Po)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===wl)return n.RGBA_INTEGER;if(i===Io||i===Do||i===Lo||i===No)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Tl||i===Al||i===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===Il||i===Dl||i===Ll||i===Uo||i===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uo)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===zl||i===Fl||i===Ol||i===Bl||i===Hl||i===kl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Jl||i===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$l)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Ql||i===zo||i===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Un?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qe({vertexShader:m1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends cn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new fh,p={},x=t.getContextAttributes(),b=null,_=null,S=[],w=[],v=new ae,M=null,R=null,A=new gi;A.viewport=new Tt;let I=new gi;I.viewport=new Tt;let N=[A,I],L=new dl,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=S[K];return ce===void 0&&(ce=new lr,S[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=S[K];return ce===void 0&&(ce=new lr,S[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=S[K];return ce===void 0&&(ce=new lr,S[K]=ce),ce.getHandSpace()};function k(K){let ce=w.indexOf(K.inputSource);if(ce===-1)return;let Se=S[ce];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<S.length;K++){let ce=w[K];ce!==null&&(w[K]=null,S[K].disconnect(ce))}C=null,H=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ee=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?nn:Rn,Ee=x.stencil?Un:Xi);let Oe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new At(d.textureWidth,d.textureHeight,{format:si,type:_i,depthTexture:new tn(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new At(f.framebufferWidth,f.framebufferHeight,{format:si,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(K){for(let ce=0;ce<K.removed.length;ce++){let Se=K.removed[ce],Ee=w.indexOf(Se);Ee>=0&&(w[Ee]=null,S[Ee].disconnect(Se))}for(let ce=0;ce<K.added.length;ce++){let Se=K.added[ce],Ee=w.indexOf(Se);if(Ee===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=w.length){w.push(Se),Ee=Oe;break}else if(w[Oe]===null){w[Oe]=Se,Ee=Oe;break}if(Ee===-1)break}let ge=S[Ee];ge&&ge.connect(Se)}}function V(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),L.near=I.near=A.near=ce,L.far=I.far=A.far=Se,(C!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,H=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Ee=K.parent,ge=L.cameras;V(L,Ee);for(let Oe=0;Oe<ge.length;Oe++)V(ge[Oe],Ee);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),Z(K,L,Ee)};function Z(K,ce,Se){Se===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=rr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let ie=null;function _e(K,ce){if(h=ce.getViewerPose(l||o),m=ce,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ee=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Ee=!0);for(let Be=0;Be<Se.length;Be++){let rt=Se[Be],ct=null;if(f!==null)ct=f.getViewport(rt);else{let Ut=u.getViewSubImage(d,rt);ct=Ut.viewport,Be===0&&(e.setRenderTargetTextures(_,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(_))}let Ke=N[Be];Ke===void 0&&(Ke=new gi,Ke.layers.enable(Be),Ke.viewport=new Tt,N[Be]=Ke),Ke.matrix.fromArray(rt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(rt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ct.x,ct.y,ct.width,ct.height),Be===0&&(L.matrix.copy(Ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ee===!0&&L.cameras.push(Ke)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Be=u.getDepthInformation(Se[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Be=0;Be<Se.length;Be++){let rt=Se[Be].camera;if(rt){let ct=p[rt];ct||(ct=new ao,p[rt]=ct);let Ke=u.getCameraImage(rt);ct.sourceTexture=Ke}}}}for(let Se=0;Se<S.length;Se++){let Ee=w[Se],ge=S[Se];Ee!==null&&ge!==void 0&&ge.update(Ee,ce,l||o)}ie&&ie(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Le=new Nf;Le.setAnimationLoop(_e),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},x1=new De,Wf=new We;Wf.set(-1,0,0,0,1,0,0,0,1);function y1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,eh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===oi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===oi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(x1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===oi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v1(n,e,t,i){let s={},r={};function o(x,b){let _=b.program;i.uniformBlockBinding(x,_,s[x.id])}function a(x,b){let _=s[x.id];_===void 0&&(m(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(x,S);let w=e.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let b=n.createBuffer(),_=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],_=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,v=_.length;w<v;w++){let M=_[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],w,R,S);else h(M,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,b,_,S){if(d(x,b,_,S)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let A=v[R],I=y(A,!0);u(A,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function u(x,b,_){typeof x=="number"||typeof x=="boolean"?b[_]=x:x.isMatrix3?(b[_]=x.elements[0],b[_+1]=x.elements[1],b[_+2]=x.elements[2],b[_+3]=0,b[_+4]=x.elements[3],b[_+5]=x.elements[4],b[_+6]=x.elements[5],b[_+7]=0,b[_+8]=x.elements[6],b[_+9]=x.elements[7],b[_+10]=x.elements[8],b[_+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-_),_):x.toArray(b,_)}function d(x,b,_,S){let w=x.value,v=b+"_"+_;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);let M=S[v],R=!1;for(let A=0;A<w.length;A++)f(w[A],M,A)===!0&&(R=!0);return R}return f(w,S,v)}function f(x,b,_){if(b[_]===void 0)return typeof x=="number"||typeof x=="boolean"?b[_]=x:ArrayBuffer.isView(x)?b[_]=x.slice():b[_]=x.clone(),!0;{let S=b[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return b[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let b=x.uniforms,_=0,S=16;for(let v=0,M=b.length;v<M;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,I=R.length;A<I;A++){let N=R[A],L=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(b[v])||Array.isArray(N.value),H=_;for(let B=0,Q=L.length;B<Q;B++){let V=L[B],Z=y(V,C),ie=_%S,_e=ie%Z.boundary,Le=ie+_e;_+=_e,Le!==0&&S-Le<Z.storage&&(_+=S-Le),B===0&&(H=_),_+=Z.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((_-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let w=_%S;return w>0&&(_+=S-w),x.__size=_,x.__cache={},this}function y(x,b){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let b=x.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fn=null;function b1(){return fn===null&&(fn=new xi(_1,16,16,ts,Nt),fn.name="DFG_LUT",fn.minFilter=ni,fn.magFilter=ni,fn.wrapS=an,fn.wrapT=an,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}var rc=class{constructor(e={}){let{canvas:t=rf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_i}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,g=new Set([wl,Sl,Po]),p=new Set([_i,Xi,vr,Un,_l,bl]),x=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,w=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,L=null,C=null,H=null;this._outputColorSpace=Vt;let k=0,B=0,Q=null,V=-1,Z=null,ie=new Tt,_e=new Tt,Le=null,K=new q(0),ce=0,Se=t.width,Ee=t.height,ge=1,Oe=null,dt=null,Be=new Tt(0,0,Se,Ee),rt=new Tt(0,0,Se,Ee),ct=!1,Ke=new Cn,Ut=new no,Ct=!1,Yt=!1,xt=new De,Ai=new D,Lt=new Tt,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function ci(){return Q===null?ge:1}let O=i;function hi(T,F){return t.getContext(T,F)}let mt,gt,fe,St,Pe,ke,P,E,G,ne,te,oe,ue,$,j,le,U,ee,J,pe,he,de,Ie;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let F="webgl2";if(O=hi(F,T),O===null)throw hi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ge("WebGLRenderer: "+T.message),T}function je(){mt=new Dx(O),mt.init(),he=new p1(O,mt),gt=new bx(O,mt,e,he),fe=new f1(O,mt),gt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),L=O.createFramebuffer(),C=O.createFramebuffer(),H=O.createFramebuffer(),St=new Ux(O),Pe=new jy,ke=new d1(O,mt,fe,Pe,gt,he,St),P=new Ix(A),E=new Fp(O),de=new vx(O,E),G=new Lx(O,E,St,de),ne=new Fx(O,G,E,de,St),ee=new zx(O,gt,ke),j=new Mx(Pe),te=new Ky(A,P,mt,gt,de,j),oe=new y1(A,Pe),ue=new e1,$=new o1(mt),U=new yx(A,P,fe,ne,m,c),le=new u1(A,ne,gt),Ie=new v1(O,St,gt,fe),J=new _x(O,mt,St),pe=new Nx(O,mt,St),St.programs=te.programs,A.capabilities=gt,A.extensions=mt,A.properties=Pe,A.renderLists=ue,A.shadowMap=le,A.state=fe,A.info=St}y!==_i&&(R=new Bx(y,t.width,t.height,a,s,r));let re=new dh(A,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(Se,Ee,!1))},this.getSize=function(T){return T.set(Se,Ee)},this.setSize=function(T,F,Y=!0){if(re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Ee=F,t.width=Math.floor(T*ge),t.height=Math.floor(F*ge),Y===!0&&(t.style.width=T+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Se*ge,Ee*ge).floor()},this.setDrawingBufferSize=function(T,F,Y){Se=T,Ee=F,ge=Y,t.width=Math.floor(T*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(y===_i){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Be)},this.setViewport=function(T,F,Y,W){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,F,Y,W),fe.viewport(ie.copy(Be).multiplyScalar(ci()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,F,Y,W){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,F,Y,W),fe.scissor(_e.copy(rt).multiplyScalar(ci()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){fe.setScissorTest(ct=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let W=0;if(T){let X=!1;if(Q!==null){let ye=Q.texture.format;X=g.has(ye)}if(X){let ye=Q.texture.type,Te=p.has(ye),xe=U.getClearColor(),Me=U.getClearAlpha(),Ce=xe.r,qe=xe.g,nt=xe.b;Te?(x[0]=Ce,x[1]=qe,x[2]=nt,x[3]=Me,O.clearBufferuiv(O.COLOR,0,x)):(b[0]=Ce,b[1]=qe,b[2]=nt,b[3]=Me,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",be,!1),U.dispose(),ue.dispose(),$.dispose(),ke.dispose(),Pe.dispose(),P.dispose(),ne.dispose(),G.dispose(),de.dispose(),Ie.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",Nh),re.removeEventListener("sessionend",Uh),hs.stop()};function Ue(T){T.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function $e(){$r("WebGLRenderer: Context Restored."),I=!1;let T=St.autoReset,F=le.enabled,Y=le.autoUpdate,W=le.needsUpdate,X=le.type;je(),St.autoReset=T,le.enabled=F,le.autoUpdate=Y,le.needsUpdate=W,le.type=X}function be(T){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let F=T.target;F.removeEventListener("dispose",pt),Zt(F)}function Zt(T){kn(T),Pe.remove(T)}function kn(T){let F=Pe.get(T).programs;F!==void 0&&(F.forEach(function(Y){te.releaseProgram(Y)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,W,X,ye){F===null&&(F=ai);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Cd(T,F,Y,W,X);fe.setMaterial(W,Te);let Me=Y.index,Ce=1;if(W.wireframe===!0){if(Me=G.getWireframeAttribute(Y),Me===void 0)return;Ce=2}let qe=Y.drawRange,nt=Y.attributes.position,Ae=qe.start*Ce,st=(qe.start+qe.count)*Ce;ye!==null&&(Ae=Math.max(Ae,ye.start*Ce),st=Math.min(st,(ye.start+ye.count)*Ce)),Me!==null?(Ae=Math.max(Ae,0),st=Math.min(st,Me.count)):nt!=null&&(Ae=Math.max(Ae,0),st=Math.min(st,nt.count));let Bt=st-Ae;if(Bt<0||Bt===1/0)return;de.setup(X,W,xe,Y,Me);let _t,yt=J;if(Me!==null&&(_t=E.get(Me),yt=pe,yt.setIndex(_t)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*ci()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(X.isLine){let ui=W.linewidth;ui===void 0&&(ui=1),fe.setLineWidth(ui*ci()),X.isLineSegments?yt.setMode(O.LINES):X.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else X.isPoints?yt.setMode(O.POINTS):X.isSprite&&yt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ui=X._multiDrawStarts,Re=X._multiDrawCounts,Mi=X._multiDrawCount,ht=Me?E.get(Me).bytesPerElement:1,us=Pe.get(W).currentProgram.getUniforms();for(let fi=0;fi<Mi;fi++)us.setValue(O,"_gl_DrawID",fi),yt.render(ui[fi]/ht,Re[fi])}else if(X.isInstancedMesh)yt.renderInstances(Ae,Bt,X.count);else if(Y.isInstancedBufferGeometry){let ui=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,ui);yt.renderInstances(Ae,Bt,Re)}else yt.render(Ae,Bt)};function Lh(T,F,Y,W){N!==null&&T.isNodeMaterial&&N.setObject(W,T),Ct===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=oi,T.needsUpdate=!0,Ir(T,F,W),T.side=hn,T.needsUpdate=!0,Ir(T,F,W),T.side=yi):Ir(T,F,W)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),N!==null&&N.renderStart(T,F,Y),w=$.get(Y),w.init(F),M.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Yt=this.localClippingEnabled,Ct=j.init(this.clippingPlanes,Yt),Ct===!0&&j.setGlobalState(this.clippingPlanes,F),N!==null&&le.render(w.state.shadowsArray,Y,F);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let xe=ye[Te];Lh(xe,Y,F,X),W.add(xe)}else Lh(ye,Y,F,X),W.add(ye)}),w=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(T,F,Y=null){let W=this.compile(T,F,Y);return new Promise(X=>{function ye(){if(W.forEach(function(Te){let Me=Pe.get(Te).currentProgram;(Me===void 0||Me.isReady())&&W.delete(Te)}),W.size===0){X(T);return}setTimeout(ye,10)}mt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Wc=null;function Ad(T){Wc&&Wc(T)}function Nh(){hs.stop()}function Uh(){hs.start()}let hs=new Nf;hs.setAnimationLoop(Ad),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(T){Wc=T,re.setAnimationLoop(T),T===null?hs.stop():hs.start()},re.addEventListener("sessionstart",Nh),re.addEventListener("sessionend",Uh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,F);let Y=re.enabled===!0&&re.isPresenting===!0,W=R!==null&&(Q===null||Y)&&R.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,Q),w=$.get(T,M.length),w.init(F),w.state.textureUnits=ke.getTextureUnits(),M.push(w),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ut.setFromArrayCamera(F):Ke.setFromProjectionMatrix(xt,Hi,F.reversedDepth),Yt=this.localClippingEnabled,Ct=j.init(this.clippingPlanes,Yt),S=ue.get(T,v.length),S.init(),v.push(S),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=A.xr.getDepthSensingMesh();Te!==null&&Xc(Te,F,-1/0,A.sortObjects)}Xc(T,F,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Oe,dt),li=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,li&&U.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&j.beginShadows();let X=w.state.shadowsArray;if(le.render(X,T,F),Ct===!0&&j.endShadows(),(W&&R.hasRenderPass())===!1){let Te=S.opaque,xe=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Me=F.cameras;if(xe.length>0)for(let Ce=0,qe=Me.length;Ce<qe;Ce++){let nt=Me[Ce];Fh(Te,xe,T,nt)}li&&U.render(T);for(let Ce=0,qe=Me.length;Ce<qe;Ce++){let nt=Me[Ce];zh(S,T,nt,nt.viewport)}}else xe.length>0&&Fh(Te,xe,T,F),li&&U.render(T),zh(S,T,F)}Q!==null&&B===0&&(ke.updateMultisampleRenderTarget(Q),ke.updateRenderTargetMipmap(Q)),W&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),de.resetDefaultState(),V=-1,Z=null,M.pop(),M.length>0?(w=M[M.length-1],ke.setTextureUnits(w.state.textureUnits),Ct===!0&&j.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,N!==null&&N.renderEnd()};function Xc(T,F,Y,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Te=F.isArrayCamera?Ut:Ke;if(!T.frustumCulled||T.intersectsFrustum(Te)){W&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let xe=ne.update(T),Me=T.material;Me.visible&&S.push(T,xe,Me,Y,Lt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=F.isArrayCamera?Ut:Ke;if(!T.frustumCulled||T.intersectsFrustum(Te)){let xe=ne.update(T),Me=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Lt.copy(xe.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Me)){let Ce=xe.groups;for(let qe=0,nt=Ce.length;qe<nt;qe++){let Ae=Ce[qe],st=Me[Ae.materialIndex];st&&st.visible&&S.push(T,xe,st,Y,Lt.z,Ae,F)}}else Me.visible&&S.push(T,xe,Me,Y,Lt.z,null,F)}}}let ye=T.children;for(let Te=0,xe=ye.length;Te<xe;Te++)Xc(ye[Te],F,Y,W)}function zh(T,F,Y,W){let{opaque:X,transmissive:ye,transparent:Te}=T;w.setupLightsView(Y),Ct===!0&&j.setGlobalState(A.clippingPlanes,Y),W&&fe.viewport(ie.copy(W)),X.length>0&&sa(X,F,Y),ye.length>0&&sa(ye,F,Y),Te.length>0&&sa(Te,F,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Fh(T,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ae=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new At(1,1,{generateMipmaps:!0,type:Ae?Nt:_i,minFilter:Nn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ye=w.state.transmissionRenderTarget[W.id],Te=W.viewport||ie;ye.setSize(Te.z*A.transmissionResolutionScale,Te.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),Me=A.getActiveCubeFace(),Ce=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(K),ce=A.getClearAlpha(),ce<1&&A.setClearColor(16777215,.5),A.clear(),li&&U.render(Y);let qe=A.toneMapping;A.toneMapping=un;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Ct===!0&&j.setGlobalState(A.clippingPlanes,W),sa(T,Y,W),ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let st=0,Bt=F.length;st<Bt;st++){let _t=F[st],{object:yt,geometry:ui,material:Re,group:Mi}=_t;if(Re.side===yi&&yt.layers.test(W.layers)){let ht=Re.side;Re.side=oi,Re.needsUpdate=!0,Oh(yt,Y,W,ui,Re,Mi),Re.side=ht,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye))}A.setRenderTarget(xe,Me,Ce),A.setClearColor(K,ce),nt!==void 0&&(W.viewport=nt),A.toneMapping=qe}function sa(T,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ye=T.length;X<ye;X++){let Te=T[X],{object:xe,geometry:Me,group:Ce}=Te,qe=Te.material;qe.allowOverride===!0&&W!==null&&(qe=W),xe.layers.test(Y.layers)&&Oh(xe,F,Y,Me,qe,Ce)}}function Oh(T,F,Y,W,X,ye){N!==null&&X.isNodeMaterial&&N.setObject(T,X),T.onBeforeRender(A,F,Y,W,X,ye),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,F,Y,W,T,ye),X.transparent===!0&&X.side===yi&&X.forceSinglePass===!1?(X.side=oi,X.needsUpdate=!0,A.renderBufferDirect(Y,F,W,X,T,ye),X.side=hn,X.needsUpdate=!0,A.renderBufferDirect(Y,F,W,X,T,ye),X.side=yi):A.renderBufferDirect(Y,F,W,X,T,ye),T.onAfterRender(A,F,Y,W,X,ye)}function Bh(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function Ir(T,F,Y){F.isScene!==!0&&(F=ai);let W=Pe.get(T),X=w.state.lights,ye=w.state.shadowsArray,Te=X.state.version,xe=te.getParameters(T,X.state,ye,F,Y,w.state.lightProbeGridArray),Me=te.getProgramCacheKey(xe),Ce=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=P.get(T.envMap||W.environment,qe),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",pt),Ce=new Map,W.programs=Ce,W.programVariants=new Map);let nt=Ce.get(Me);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Te)return kh(T,xe),nt}else xe.uniforms=te.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Y,xe),T.onBeforeCompile(xe,A),nt=te.acquireProgram(xe,Me),Ce.set(Me,nt),W.uniforms=xe.uniforms;let Ae=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=j.uniform),kh(T,xe),W.needsLights=Id(T),W.lightsStateVersion=Te,W.needsLights&&(Ae.ambientLightColor.value=X.state.ambient,Ae.lightProbe.value=X.state.probe,Ae.sunLights.value=X.state.sun,Ae.sunLightShadows.value=X.state.sunShadow,Ae.directionalLights.value=X.state.directional,Ae.directionalLightShadows.value=X.state.directionalShadow,Ae.spotLights.value=X.state.spot,Ae.spotLightShadows.value=X.state.spotShadow,Ae.rectAreaLights.value=X.state.rectArea,Ae.ltc_1.value=X.state.rectAreaLTC1,Ae.ltc_2.value=X.state.rectAreaLTC2,Ae.pointLights.value=X.state.point,Ae.pointLightShadows.value=X.state.pointShadow,Ae.hemisphereLights.value=X.state.hemi,Ae.sunShadowMatrix.value=X.state.sunShadowMatrix,Ae.sunShadowCascade.value=X.state.sunShadowCascade,Ae.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ae.spotLightMatrix.value=X.state.spotLightMatrix,Ae.spotLightMap.value=X.state.spotLightMap,Ae.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Bh(w.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function Rd(T,F,Y,W,X){let ye=Pe.get(T),Te=ye.currentProgram.id+","+W+","+X,xe=ye.programVariants.get(Te);return xe===void 0?(xe=Ir(T,F,Y),ye.programVariants.set(Te,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=X),xe}function Hh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function kh(T,F){let Y=Pe.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Cd(T,F,Y,W,X){F.isScene!==!0&&(F=ai),ke.resetTextureUnits();let ye=F.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,xe=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ce=P.get(W.envMap||Te,Me),qe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,_t=un;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_t=A.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ui=yt!==void 0?yt.length:0,Re=Pe.get(W),Mi=w.state.lights;if(Ct===!0&&(Yt===!0||T!==Z)){let Pt=T===Z&&W.id===V;j.setState(W,T,Pt)}let ht=!1,us=!1;W.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Mi.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==Ce||W.fog===!0&&Re.fog!==ye||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==j.numPlanes||Re.numIntersection!==j.numIntersection)||Re.vertexAlphas!==qe||Re.vertexTangents!==nt||Re.morphTargets!==Ae||Re.morphNormals!==st||Re.morphColors!==Bt||Re.morphTargetsCount!==ui||Re.numLightProbeGrids!==Bh(w.state.lightProbeGridArray)?ht=!0:(Re.outputColorSpace!==xe||Re.toneMapping!==_t)&&(us=!0):(ht=!0,Re.__version=W.version);let fi=Re.currentProgram;(ht===!0||us===!0)&&(fi=us===!0?Rd(W,F,X,xe,_t):Ir(W,F,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,fi,Re));let ra=!1,Vn=!1,fs=!1,ot=fi.getUniforms(),ii=Re.uniforms;if(fe.useProgram(fi.program)&&(ra=!0,Vn=!0,fs=!0),W.id!==V&&(V=W.id,Vn=!0),ra||Z!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",T.projectionMatrix),ot.setValue(O,"viewMatrix",T.matrixWorldInverse);let $t=ot.map.cameraPosition;$t!==void 0&&$t.setValue(O,Ai.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Vn=!0,fs=!0)}if(Re.needsLights&&(Mi.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Mi.state.sunShadowMap,ke),Mi.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Mi.state.directionalShadowMap,ke),Mi.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Mi.state.spotShadowMap,ke),Mi.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Mi.state.pointShadowMap,ke)),X.isSkinnedMesh){ot.setOptional(O,X,"bindMatrix"),ot.setOptional(O,X,"bindMatrixInverse");let Pt=X.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ot.setValue(O,"boneTexture",Pt.boneTexture,ke))}X.isBatchedMesh&&(ot.setOptional(O,X,"batchingTexture"),ot.setValue(O,"batchingTexture",X._matricesTexture,ke),ot.setOptional(O,X,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",X._indirectTexture,ke),ot.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",X._colorsTexture,ke));let Ki=Y.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&ee.update(X,Y,fi),(Vn||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,ot.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(ii.envMapIntensity.value=F.environmentIntensity),ii.dfgLUT!==void 0&&(ii.dfgLUT.value=b1()),Vn){if(ot.setValue(O,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&Pd(ii,fs),ye&&W.fog===!0&&oe.refreshFogUniforms(ii,ye),oe.refreshMaterialUniforms(ii,W,ge,Ee,w.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Pt=_,$t=0;for(let _n of w.state.lightProbeGridArray)_n.texture!==null&&(Pt.textures[$t]=_n.texture,Pt.min[$t]=_n.boundingBox.min,Pt.max[$t]=_n.boundingBox.max,Pt.resolution[$t]=_n.resolution,$t++);for(let _n in Pt)Pt[_n].length=$t;ii.probesSH.value=Pt.textures,ii.probesMin.value=Pt.min,ii.probesMax.value=Pt.max,ii.probesResolution.value=Pt.resolution}_r.upload(O,Hh(Re),ii,ke)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(O,Hh(Re),ii,ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(O,"center",X.center),ot.setValue(O,"modelViewMatrix",X.modelViewMatrix),ot.setValue(O,"normalMatrix",X.normalMatrix),ot.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Pt=W.uniformsGroups;for(let $t=0,_n=Pt.length;$t<_n;$t++){let Gh=Pt[$t];Ie.update(Gh,fi),Ie.bind(Gh,fi)}}return fi}function Pd(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Id(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,F,Y){let W=Pe.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(T.texture).__webglTexture=F,Pe.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=Pe.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){Q=T,k=F,B=Y;let W=null,X=!1,ye=!1;if(T){let xe=Pe.get(T);if(xe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),ie.copy(T.viewport),_e.copy(T.scissor),Le=T.scissorTest,fe.viewport(ie),fe.scissor(_e),fe.setScissorTest(Le),V=-1;return}else if(xe.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(xe.__hasExternalTextures)ke.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(xe.__boundDepthTexture!==qe){if(qe!==null&&Pe.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ye=!0);let Ce=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?W=Ce[F][Y]:W=Ce[F],X=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?W=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ce)?W=Ce[Y]:W=Ce,ie.copy(T.viewport),_e.copy(T.scissor),Le=T.scissorTest}else ie.copy(Be).multiplyScalar(ge).floor(),_e.copy(rt).multiplyScalar(ge).floor(),Le=ct;if(Y!==0&&(W=L),fe.bindFramebuffer(O.FRAMEBUFFER,W)&&fe.drawBuffers(T,W),fe.viewport(ie),fe.scissor(_e),fe.setScissorTest(Le),X){let xe=Pe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,Y)}else if(ye){let xe=F;for(let Me=0;Me<T.textures.length;Me++){let Ce=Pe.get(T.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,Y,xe)}}else if(T!==null&&Y!==0){let xe=Pe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y)}V=-1};function Vh(T){let F=Pe.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=gt.textureFormatReadable(T.format),F.__typeReadable=gt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,W,X,ye,Te,xe=0){if(!(T&&T.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){fe.bindFramebuffer(O.FRAMEBUFFER,Me);try{let Ce=T.textures[xe],qe=Ce.format,nt=Ce.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ae=Vh(Ce);if(Ae.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&Y>=0&&Y<=T.height-X&&O.readPixels(F,Y,W,X,he.convert(qe),he.convert(nt),ye)}finally{let Ce=Q!==null?Pe.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,W,X,ye,Te,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(F>=0&&F<=T.width-W&&Y>=0&&Y<=T.height-X){fe.bindFramebuffer(O.FRAMEBUFFER,Me);let Ce=T.textures[xe],qe=Ce.format,nt=Ce.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ae=Vh(Ce);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(F,Y,W,X,he.convert(qe),he.convert(nt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Bt=Q!==null?Pe.get(Q).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Bt);let _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await af(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(st),O.deleteSync(_t),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(T.image.width*W),ye=Math.floor(T.image.height*W),Te=F!==null?F.x:0,xe=F!==null?F.y:0;ke.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Te,xe,X,ye),fe.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,W=null,X=0,ye=0){let Te,xe,Me,Ce,qe,nt,Ae,st,Bt,_t=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,qe=Y.min.y,nt=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-X);Te=Math.floor(_t.width*ot),xe=Math.floor(_t.height*ot),T.isDataArrayTexture?Me=_t.depth:T.isData3DTexture?Me=Math.floor(_t.depth*ot):Me=1,Ce=0,qe=0,nt=0}W!==null?(Ae=W.x,st=W.y,Bt=W.z):(Ae=0,st=0,Bt=0);let yt=he.convert(F.format),ui=he.convert(F.type),Re;F.isData3DTexture?(ke.setTexture3D(F,0),Re=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ke.setTexture2DArray(F,0),Re=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(F,0),Re=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Mi=fe.getParameter(O.UNPACK_ROW_LENGTH),ht=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),us=fe.getParameter(O.UNPACK_SKIP_PIXELS),fi=fe.getParameter(O.UNPACK_SKIP_ROWS),ra=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),fe.pixelStorei(O.UNPACK_SKIP_ROWS,qe),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,nt);let Vn=T.isDataArrayTexture||T.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let ot=Pe.get(T),ii=Pe.get(F),Ki=Pe.get(ot.__renderTarget),Pt=Pe.get(ii.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ki.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let $t=0;$t<Me;$t++)Vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,X,nt+$t),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(F).__webglTexture,ye,Bt+$t)),O.blitFramebuffer(Ce,qe,Ce+Te,qe+xe,Ae,st,Ae+Te,st+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Pe.has(T)){let ot=Pe.get(T),ii=Pe.get(F);fe.bindFramebuffer(O.READ_FRAMEBUFFER,C),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Ki=0;Ki<Me;Ki++)Vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,X,nt+Ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,X),fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ii.__webglTexture,ye,Bt+Ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ii.__webglTexture,ye),X!==0?O.blitFramebuffer(Ce,qe,Ce+Te,qe+xe,Ae,st,Ae+Te,st+xe,O.COLOR_BUFFER_BIT,O.NEAREST):fs?O.copyTexSubImage3D(Re,ye,Ae,st,Bt+Ki,Ce,qe,Te,xe):O.copyTexSubImage2D(Re,ye,Ae,st,Ce,qe,Te,xe);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Re,ye,Ae,st,Bt,Te,xe,Me,yt,ui,_t.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,ye,Ae,st,Bt,Te,xe,Me,yt,_t.data):O.texSubImage3D(Re,ye,Ae,st,Bt,Te,xe,Me,yt,ui,_t):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Ae,st,Te,xe,yt,ui,_t.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Ae,st,_t.width,_t.height,yt,_t.data):O.texSubImage2D(O.TEXTURE_2D,ye,Ae,st,Te,xe,yt,ui,_t);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Mi),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,us),fe.pixelStorei(O.UNPACK_SKIP_ROWS,fi),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ra),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Re),fe.unbindTexture()},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){k=0,B=0,Q=null,fe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Xf=new xi(new Uint8Array([255,255,255,255]),1,1);Xf.needsUpdate=!0;var He={uTime:{value:0},uWind:{value:.4},uSnow:{value:0},uWet:{value:0},uNight:{value:0},uCloudShadow:{value:.2},uCloudOff:{value:new ae},uDry:{value:0},uFrost:{value:0},uSunDir:{value:new D(.5,.7,.3)},uHFog:{value:.12},uHFogTop:{value:.8},uFowTex:{value:Xf},uFowOn:{value:0},uFowExtent:{value:50},uFowCenter:{value:new ae}},Fn=`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  float cloudShade(vec2 p, vec2 off, float k){
    float n = vnoise(p * 0.045 + off) * 0.6 + vnoise(p * 0.11 + off * 1.7) * 0.4;
    return smoothstep(0.62 - k * 0.28, 0.78 - k * 0.25, n) * min(1.0, k * 1.4);
  }`,Vo=`
  uniform float uHFog, uHFogTop, uFowExtent, uFowOn; uniform vec2 uFowCenter; uniform sampler2D uFowTex;`;function Go(n,e=1,t=1,i=.42){return`{
    #ifdef USE_FOG
      vec3 aFog = fogColor;
    #else
      vec3 aFog = vec3(0.8, 0.85, 0.9);
    #endif
    // Brouillard de vall\xE9e : \xE9pouse les terres basses, les plateaux en sortent
    float hf = (1.0 - smoothstep(-0.15, uHFogTop, ${n}.y)) * uHFog * (0.3 + 1.1 * smoothstep(0.3, 0.75, vnoise(${n}.xz * 0.09 + vec2(uTime * 0.02, uTime * 0.013))));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, aFog, clamp(hf * ${e.toFixed(2)}, 0.0, 0.9));
    // Brouillard de guerre : zones inexplor\xE9es d\xE9lav\xE9es et voil\xE9es
    vec2 fuv = (${n}.xz - uFowCenter) / (2.0 * uFowExtent) + 0.5;
    float un = (1.0 - texture2D(uFowTex, clamp(fuv, 0.0, 1.0)).r) * uFowOn;
    float lum = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11));
    vec3 wash = mix(vec3(lum), aFog, ${i.toFixed(2)}) * 0.9 + 0.035;
    gl_FragColor.rgb = mix(gl_FragColor.rgb, wash, un * ${(.66*t).toFixed(2)});
  }`}var M1=`{
    float upD = smoothstep(0.6, 0.9, vWN.y);
    vec2 q = vWP.xz;
    if (vSoil > 0.5 && vSoil < 1.5) {          // herbe : taches, brins, terre nue
      float n = vnoise(q * 2.3) * 0.55 + vnoise(q * 7.0) * 0.25 + vnoise(q * 26.0) * 0.2;
      diffuseColor.rgb *= mix(1.0, 0.8 + 0.4 * n, upD);
      float dirt = smoothstep(0.74, 0.82, vnoise(q * 1.1 + 7.0));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.27, 0.16), dirt * 0.4 * upD);
      float fl = smoothstep(0.86, 0.9, vnoise(q * 34.0)) * smoothstep(0.5, 0.7, vnoise(q * 0.8 + 21.0)) * upD; // fleurettes, par plages
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(1.0, 0.98, 0.9), vec3(1.0, 0.85, 0.3), step(0.5, h21(floor(q * 34.0)))), fl * 0.5);
    } else if (vSoil > 1.5 && vSoil < 2.5) {   // sable : rides de dunes
      float r = sin((q.x * 0.8 + q.y * 0.6) * 9.0 + vnoise(q * 1.5) * 5.0) * 0.5 + 0.5;
      diffuseColor.rgb *= mix(1.0, 0.88 + 0.16 * r + 0.06 * vnoise(q * 22.0), upD);
    } else if (vSoil > 2.5 && vSoil < 3.5) {   // terre craquel\xE9e (cellules de Vorono\xEF)
      vec2 p = q * 3.2; vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y)); vec2 o = vec2(h21(i + g), h21(i + g + 5.3));
        float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
      }
      float crack = 1.0 - smoothstep(0.03, 0.09, d2 - d1);
      diffuseColor.rgb *= mix(1.0, (0.86 + 0.18 * vnoise(q * 5.0)) * (1.0 - crack * 0.35), upD);
    } else if (vSoil > 3.5 && vSoil < 4.5) {   // roche : grain
      diffuseColor.rgb *= 0.78 + 0.36 * (vnoise(q * 9.0) * 0.7 + vnoise(q * 31.0) * 0.3);
    } else if (vSoil > 4.5 && vSoil < 5.5) {   // neige : grain scintillant
      diffuseColor.rgb *= 0.94 + 0.1 * vnoise(q * 30.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.86, 1.0), smoothstep(0.45, 0.75, vnoise(q * 1.4 + 5.0)) * 0.35 * upD); // cong\xE8res bleut\xE9es
    } else if (vSoil > 5.5 && vSoil < 6.5) {   // boue : marbrures
      diffuseColor.rgb *= 0.82 + 0.3 * (vnoise(q * 4.0) * 0.6 + vnoise(q * 17.0) * 0.4);
    } else if (vSoil > 7.5) {                  // fond de lagon : herbiers sombres et taches de corail sur le sable
      float m = smoothstep(0.5, 0.68, vnoise(q * 0.9 + 3.0) * 0.65 + vnoise(q * 3.1) * 0.35);
      diffuseColor.rgb = mix(diffuseColor.rgb * (0.92 + 0.14 * vnoise(q * 14.0)), vec3(0.16, 0.34, 0.42), m * 0.6 * upD);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.85, 0.42, 0.4), smoothstep(0.74, 0.8, vnoise(q * 5.5 + 11.0)) * m * 0.7 * upD);
    } else if (vSoil > 6.5) {                  // roche volcanique : basalte + fissures incandescentes
      diffuseColor.rgb *= 0.75 + 0.35 * (vnoise(q * 5.0) * 0.6 + vnoise(q * 21.0) * 0.4);
      vec2 p = q * 2.6; vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y)); vec2 o = vec2(h21(i + g + 1.7), h21(i + g + 9.1));
        float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
      }
      float crack = 1.0 - smoothstep(0.015, 0.05, d2 - d1);
      float pulse = 0.75 + 0.25 * sin(uTime * 1.3 + q.x * 2.0 + q.y * 1.7);
      soilGlow = vec3(2.2, 0.55, 0.1) * crack * upD * pulse * (0.25 + uNight * 0.8) * smoothstep(0.55, 0.8, vnoise(q * 0.7 + 4.0));
      diffuseColor.rgb *= 1.0 - crack * 0.3;
    }
  }`;function S1(n,{snow:e=!0,sway:t=0,swayBase:i=.05,soil:s=!1,foliage:r=t>0,rim:o=!1}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,He),a.vertexShader=`uniform float uTime;
uniform float uWind;
varying vec3 vWN;
varying vec3 vWP;
${s?`attribute float aSoil;
varying float vSoil;
`:""}`+a.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
        vWN = normalize((vec4(transformedNormal, 0.0) * viewMatrix).xyz);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${s?"vSoil = aSoil;":""}
        ${t>0?`
        #ifdef USE_BATCHING
          vec3 ip = batchingMatrix[3].xyz;
        #elif defined(USE_INSTANCING)
          vec3 ip = instanceMatrix[3].xyz;
        #else
          vec3 ip = modelMatrix[3].xyz;
        #endif
        float sw = max(transformed.y - ${i.toFixed(3)}, 0.0);
        float gust = 0.25 + uWind + uWind * uWind * 1.2 * (0.5 + 0.5 * sin(uTime * 0.7 + ip.x * 0.05));
        transformed.x += (sin(uTime * (1.7 + uWind) + ip.x * 0.8 + ip.z * 0.6) + uWind * 0.8) * gust * ${t.toFixed(3)} * sw;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.9 + ip.x * 0.3) * gust * ${(t*.6).toFixed(3)} * sw;`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp4 = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          wp4 = batchingMatrix * wp4;
        #endif
        #ifdef USE_INSTANCING
          wp4 = instanceMatrix * wp4;
        #endif
        vWP = (modelMatrix * wp4).xyz;`),a.fragmentShader=`uniform float uSnow, uWet, uCloudShadow, uDry, uFrost, uTime, uNight;
      uniform vec2 uCloudOff; uniform vec3 uSunDir;
      varying vec3 vWN; varying vec3 vWP;
      ${s?"varying float vSoil;":""}
      ${Vo}
      ${Fn}
      `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        ${s?`vec3 soilGlow = vec3(0.0);
`+M1:""}
        float upF = smoothstep(0.55, 0.85, vWN.y);
        ${r?`
        // Feuillage peint : mouchetures + reflets jaunes c\xF4t\xE9 soleil
        float spk = vnoise(vWP.xz * 16.0 + vWP.y * 11.0) * 0.6 + vnoise(vWP.xz * 41.0 - vWP.y * 23.0) * 0.4;
        diffuseColor.rgb *= 0.82 + 0.36 * spk;
        float sunF = dot(vWN, normalize(uSunDir)) * 0.5 + 0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.32, 1.26, 0.7) + vec3(0.04, 0.035, 0.0), smoothstep(0.5, 0.95, sunF) * (0.45 + 0.4 * spk));
        diffuseColor.rgb *= mix(vec3(0.6, 0.76, 0.84), vec3(1.0), smoothstep(0.15, 0.6, sunF));`:""}
        float green = clamp((diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * 4.0, 0.0, 1.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.45, 0.45, 0.1))) * vec3(1.35, 1.12, 0.55), uDry * green * 0.85);
        ${e?`float snowM = upF * uSnow * (0.85 + 0.15 * vnoise(vWP.xz * 3.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.94, 0.98), snowM);
        float frostM = uFrost * (0.35 + 0.65 * upF) * (0.6 + 0.4 * vnoise(vWP.xz * 6.0 + 3.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.9, 1.0), frostM * 0.55);`:""}
        float puddle = smoothstep(0.55, 0.72, vnoise(vWP.xz * 1.6)) * upF * smoothstep(0.3, 1.0, uWet);
        diffuseColor.rgb *= 1.0 - uWet * 0.22 - puddle * 0.25;
        diffuseColor.rgb *= 1.0 - cloudShade(vWP.xz, uCloudOff, uCloudShadow) * 0.42;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        ${r?`#ifdef DOUBLE_SIDED
          normal *= faceDirection; // feuilles/brins : m\xEAme \xE9clairage des deux c\xF4t\xE9s (pas de revers noir)
        #endif`:""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${s?"totalEmissiveRadiance += soilGlow;":""}
        ${o?`float rimF = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * rimF * 0.22 * (1.0 - uNight * 0.6);`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.32, uWet * upF * 0.8);
        roughnessFactor = mix(roughnessFactor, 0.06, puddle);
        ${e?"roughnessFactor = mix(roughnessFactor, 0.35, frostM * 0.6);":""}`).replace("#include <fog_fragment>",`#include <fog_fragment>
`+Go("vWP"))},n.customProgramCacheKey=()=>`surf9-${e}-${t}-${i}-${s}-${r}-${o}`,n}function Oi(n={}){let e=new Ln({vertexColors:!0,roughness:n.roughness??.88,metalness:0});return S1(e,n)}function w1(n){if(typeof n=="number")return n>>>0;let e=2166136261;for(let t of String(n))e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}function Rt(n){let e=w1(n)||1,t=()=>{e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return t.range=(i,s)=>i+t()*(s-i),t.int=(i,s)=>Math.floor(i+t()*(s-i+1)),t.pick=i=>i[Math.floor(t()*i.length)],t.chance=i=>t()<i,t}function lc(n){let e=Rt(n),t=new Uint8Array(512),i=new Uint8Array(256);for(let a=0;a<256;a++)i[a]=a;for(let a=255;a>0;a--){let c=Math.floor(e()*(a+1));[i[a],i[c]]=[i[c],i[a]]}for(let a=0;a<512;a++)t[a]=i[a&255];let s=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(c,l){let h=(c+l)*r,u=Math.floor(c+h),d=Math.floor(l+h),f=(u+d)*o,m=c-(u-f),y=l-(d-f),g=m>y?1:0,p=m>y?0:1,x=m-g+o,b=y-p+o,_=m-1+2*o,S=y-1+2*o,w=u&255,v=d&255,M=0,R=.5-m*m-y*y;if(R>0){let N=s[t[w+t[v]]&7];R*=R,M+=R*R*(N[0]*m+N[1]*y)}let A=.5-x*x-b*b;if(A>0){let N=s[t[w+g+t[v+p]]&7];A*=A,M+=A*A*(N[0]*x+N[1]*b)}let I=.5-_*_-S*S;if(I>0){let N=s[t[w+1+t[v+1]]&7];I*=I,M+=I*I*(N[0]*_+N[1]*S)}return 70*M}}function ph(n,e,t,i=5,s=2,r=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<i;h++)c+=o*n(e*a,t*a),l+=o,o*=r,a*=s;return c/l}var lt=(n,e,t)=>Math.max(e,Math.min(t,n)),pn=(n,e,t)=>n+(e-n)*t,Cs=(n,e,t)=>{let i=lt((t-n)/(e-n),0,1);return i*i*(3-2*i)};var cc=class{constructor(e){this.e=e,this.cam=e.camera,this.dom=e.renderer.domElement,this.target=new D(0,.3,0),this.vel=new D,this.dist=40,this.goalDist=40,this.yaw=.3,this.goalYaw=.3,this.tilt=0,this.goalTilt=0,this.lift=0,this.needLift=0,this.minDist=5,this.maxDist=110,this.bounds=50,this.pointers=new Map,this.keys=new Set,this.ray=new ws,this.plane=new Ui(new D(0,1,0),-.3),this.enabled=!0,this._bind(),this.apply()}pitch(){let e=Cs(this.minDist,this.maxDist*.65,this.dist);return lt(pn(.36,1.02,e)-.26*(1-Cs(0,.32,e))+this.tilt,.08,1.45)}apply(e=!1){let t=this.pitch(),i=l=>{let h=Math.cos(l);this.cam.position.set(this.target.x+Math.sin(this.yaw)*h*this.dist,this.target.y+Math.sin(l)*this.dist,this.target.z+Math.cos(this.yaw)*h*this.dist)};i(t);let s=this.e.grid,r=0;if(s){let l=this.target,h=this.cam.position,u=()=>{for(let f=1;f<=10;f++){let m=f/11,y=l.x+(h.x-l.x)*m,g=l.y+(h.y-l.y)*m,p=l.z+(h.z-l.z)*m,x=s.at(y,p);if(x&&x.h+.15>g)return!0}return!1},d=()=>{let f=s.at(h.x,h.z);return!!f&&h.y<f.h+.6};for(;r<.84&&t+r<1.45&&(u()||d());)r+=.06,i(Math.min(1.45,t+r))}let o=performance.now(),a=Math.min(.1,(o-(this._la??o))/1e3);this._la=o,this.needLift=r,this.lift=e?r:this.lift+(r-this.lift)*(1-Math.exp(-a*(r>this.lift?4.5:2.5))),i(Math.min(1.45,t+this.lift));let c=this.e.grid?.at(this.cam.position.x,this.cam.position.z);c&&this.cam.position.y<c.h+.6&&(this.cam.position.y=c.h+.6),this.cam.lookAt(this.target),this.cam.near=Math.max(.2,this.dist*.04),this.cam.far=this.dist*6+400,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}groundPoint(e,t,i=new D){let s=this.dom.getBoundingClientRect(),r=new ae((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1);this.ray.setFromCamera(r,this.cam);let o=this.ray.ray,a=this.target,c=this.dist*2.2;o.intersectPlane(this.plane,i)||i.set(o.origin.x+o.direction.x*1e4,a.y,o.origin.z+o.direction.z*1e4);let l=i.x-a.x,h=i.z-a.z,u=Math.hypot(l,h);return u>c&&(i.x=a.x+l*c/u,i.z=a.z+h*c/u),i}clampTarget(){let e=this.e.grid?.cx||0,t=this.e.grid?.cz||0,i=this.target.x-e,s=this.target.z-t,r=Math.hypot(i,s);r>this.bounds&&(this.target.x=e+i*this.bounds/r,this.target.z=t+s*this.bounds/r)}panBy(e,t){this.target.x+=e,this.target.z+=t,this.clampTarget(),this.apply()}zoomAt(e,t,i){let s=this.dist,r=this.target;if(this.dist=this.goalDist=lt(this.dist*e,this.minDist,this.maxDist),t!=null){let o=this.groundPoint(t,i),a=o.x-r.x,c=o.z-r.z,l=Math.min(1,s/(Math.hypot(a,c)||1))*(1-this.dist/s);r.x+=a*l,r.z+=c*l,this.clampTarget()}this.apply()}focus(e,t,i,s=.3){this.target.set(e,s,t),i&&(this.dist=this.goalDist=i),this.vel.set(0,0,0),this.apply(!0)}_bind(){let e=this.dom;e.style.touchAction="none",e.addEventListener("contextmenu",t=>t.preventDefault()),e.addEventListener("pointerdown",t=>this._down(t)),e.addEventListener("pointermove",t=>this._move(t)),e.addEventListener("pointerup",t=>this._up(t)),e.addEventListener("pointercancel",t=>this._up(t,!0)),e.addEventListener("wheel",t=>{if(t.preventDefault(),!this.enabled)return;let i=t.ctrlKey?.01:.0012,s=lt(t.deltaY*(t.deltaMode===1?33:t.deltaMode===2?400:1),-200,200);this.zoomAt(Math.exp(s*i),t.clientX,t.clientY)},{passive:!1}),window.addEventListener("keydown",t=>{t.target.closest?.("input,select,textarea")||this.keys.add(t.key.toLowerCase())}),window.addEventListener("keyup",t=>this.keys.delete(t.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}_down(e){if(this.enabled){if(E1(this.dom,e),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),btn:e.button,shift:e.shiftKey}),this.vel.set(0,0,0),this.pointers.size===1)this.moved=0,this.grab=this.groundPoint(e.clientX,e.clientY),this.rotating=e.button===2||e.button===1||e.shiftKey;else if(this.pointers.size===2){this.moved=99;let[t,i]=[...this.pointers.values()];this.g={d:Math.hypot(t.x-i.x,t.y-i.y),a:Math.atan2(i.y-t.y,i.x-t.x)},this.grab=this.groundPoint((t.x+i.x)/2,(t.y+i.y)/2)}}}_move(e){let t=this.pointers.get(e.pointerId);if(!t){e.pointerType==="mouse"&&this.e.emit("hover",{x:e.clientX,y:e.clientY});return}let i=e.clientX-t.x,s=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.moved+=Math.abs(i)+Math.abs(s),this.pointers.size===1){if(this.rotating)this.yaw=this.goalYaw=this.yaw-i*.006,this.tilt=this.goalTilt=lt(this.tilt+s*.004,-.3,.5),this.apply();else if(this.moved>4||t.btn===0){let r=this.groundPoint(e.clientX,e.clientY),o=this.grab.x-r.x,a=this.grab.z-r.z;this.panBy(o,a);let c=performance.now(),l=Math.max(1,c-(this._lt||c-16))/1e3;this._lt=c,this.vel.set(o/l,0,a/l).clampLength(0,80)}}else if(this.pointers.size===2){let[r,o]=[...this.pointers.values()],a=Math.hypot(r.x-o.x,r.y-o.y),c=Math.atan2(o.y-r.y,o.x-r.x),l=(r.x+o.x)/2,h=(r.y+o.y)/2;this.dist=this.goalDist=lt(this.dist*(this.g.d/Math.max(a,1)),this.minDist,this.maxDist);let u=c-this.g.a;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI),this.yaw=this.goalYaw=this.yaw+u,this.g={d:a,a:c},this.apply();let d=this.groundPoint(l,h);this.panBy(this.grab.x-d.x,this.grab.z-d.z)}}_up(e,t){let i=this.pointers.get(e.pointerId);if(!i)return;this.pointers.delete(e.pointerId);let s=performance.now()-i.t<600;if(!t&&this.pointers.size===0&&this.moved<8&&s&&i.btn===0&&(this.vel.set(0,0,0),this.e.emit("tap",{x:e.clientX,y:e.clientY,pointerType:e.pointerType,event:e})),!t&&this.pointers.size===0&&this.moved<8&&s&&i.btn===2&&this.e.emit("rightclick",{x:e.clientX,y:e.clientY,pointerType:e.pointerType,event:e}),this.pointers.size===0&&performance.now()-(this._lt||0)>80&&this.vel.set(0,0,0),this.pointers.size===1){let r=[...this.pointers.values()][0];this.grab=this.groundPoint(r.x,r.y),this.rotating=!1}}update(e){this.pointers.size===0&&this.vel.lengthSq()>1e-4&&(this.panBy(this.vel.x*e,this.vel.z*e),this.vel.multiplyScalar(Math.exp(-e*4.5)));let t=this.keys;if(t.size){let s=this.dist*.9*e,r=0,o=0;if((t.has("z")||t.has("w")||t.has("arrowup"))&&(o-=1),(t.has("s")||t.has("arrowdown"))&&(o+=1),(t.has("q")||t.has("arrowleft"))&&(r-=1),(t.has("d")||t.has("arrowright"))&&(r+=1),r||o){let a=Math.cos(this.yaw),c=Math.sin(this.yaw);this.panBy((r*a+o*c)*s,(-r*c+o*a)*s)}t.has("a")&&(this.goalYaw+=e*1.4),t.has("e")&&(this.goalYaw-=e*1.4),(t.has("+")||t.has("="))&&(this.goalDist=lt(this.goalDist*Math.exp(-e*1.5),this.minDist,this.maxDist)),t.has("-")&&(this.goalDist=lt(this.goalDist*Math.exp(e*1.5),this.minDist,this.maxDist))}let i=1-Math.exp(-e*7);(Math.abs(this.goalYaw-this.yaw)>1e-4||Math.abs(this.goalDist-this.dist)>.001||Math.abs(this.goalTilt-this.tilt)>1e-4||Math.abs(this.needLift-this.lift)>.003)&&(this.yaw+=(this.goalYaw-this.yaw)*i,this.dist+=(this.goalDist-this.dist)*i,this.tilt+=(this.goalTilt-this.tilt)*i,this.apply())}};function E1(n,e){try{n.setPointerCapture(e.pointerId)}catch{}}var mn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},T1=new Ss(-1,1,1,-1,0,1),mh=class extends Ze{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},A1=new mh,gn=class{constructor(e){this._mesh=new Ye(A1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,T1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ss=class extends Ei{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dt.clone(e.uniforms),this.material=new Qe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new gn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends Ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hc=class extends Ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ss(mn),this.copyPass.material.blending=jt,this.timer=new yo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(o instanceof Wo?i=!0:o instanceof hc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fc=class extends Ei{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var qf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Mr=class n extends Ei{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new At(r,o,{type:Nt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new At(r,o,{type:Nt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new At(r,o,{type:Nt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=qf;this.highPassUniforms=Dt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Dt.clone(mn.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:mn.vertexShader,fragmentShader:mn.fragmentShader,premultipliedAlpha:!0,blending:vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new Gi,this._fsQuad=new gn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Qe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Mr.BlurDirectionX=new ae(1,0);Mr.BlurDirectionY=new ae(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dc=class extends Ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=Dt.clone(Xo.uniforms),this.material=new dr({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new gn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===So?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ao&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new De},cameraProjectionMatrixInverse:{value:new De},cameraWorldMatrix:{value:new De},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Yo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},pc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Yf(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=R1(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],c=2*Math.PI*a/i,l=new D(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new xi(s,e,e);return r.wrapS=ln,r.wrapT=ln,r.needsUpdate=!0,r}function R1(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var Zo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:gh(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ae},cameraProjectionMatrixInverse:{value:new De},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function gh(n,e,t){let i=C1(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function C1(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new D(Math.cos(r),Math.sin(r),o))}return i}var mc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,d=c-u,f=l-u,m=e-d,y=t-f,g,p;m>y?(g=1,p=0):(g=0,p=1);let x=m-g+h,b=y-p+h,_=m-1+2*h,S=y-1+2*h,w=c&255,v=l&255,M=this.perm[w+this.perm[v]]%12,R=this.perm[w+g+this.perm[v+p]]%12,A=this.perm[w+1+this.perm[v+1]]%12,I=.5-m*m-y*y;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[M],m,y));let N=.5-x*x-b*b;N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[R],x,b));let L=.5-_*_-S*S;return L<0?r=0:(L*=L,r=L*L*this._dot(this.grad3[A],_,S)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,l=(e+t+i)*.3333333333333333,h=Math.floor(e+l),u=Math.floor(t+l),d=Math.floor(i+l),f=1/6,m=(h+u+d)*f,y=h-m,g=u-m,p=d-m,x=e-y,b=t-g,_=i-p,S,w,v,M,R,A;x>=b?b>=_?(S=1,w=0,v=0,M=1,R=1,A=0):x>=_?(S=1,w=0,v=0,M=1,R=0,A=1):(S=0,w=0,v=1,M=1,R=0,A=1):b<_?(S=0,w=0,v=1,M=0,R=1,A=1):x<_?(S=0,w=1,v=0,M=0,R=1,A=1):(S=0,w=1,v=0,M=1,R=1,A=0);let I=x-S+f,N=b-w+f,L=_-v+f,C=x-M+2*f,H=b-R+2*f,k=_-A+2*f,B=x-1+3*f,Q=b-1+3*f,V=_-1+3*f,Z=h&255,ie=u&255,_e=d&255,Le=this.perm[Z+this.perm[ie+this.perm[_e]]]%12,K=this.perm[Z+S+this.perm[ie+w+this.perm[_e+v]]]%12,ce=this.perm[Z+M+this.perm[ie+R+this.perm[_e+A]]]%12,Se=this.perm[Z+1+this.perm[ie+1+this.perm[_e+1]]]%12,Ee=.6-x*x-b*b-_*_;Ee<0?s=0:(Ee*=Ee,s=Ee*Ee*this._dot3(this.grad3[Le],x,b,_));let ge=.6-I*I-N*N-L*L;ge<0?r=0:(ge*=ge,r=ge*ge*this._dot3(this.grad3[K],I,N,L));let Oe=.6-C*C-H*H-k*k;Oe<0?o=0:(Oe*=Oe,o=Oe*Oe*this._dot3(this.grad3[ce],C,H,k));let dt=.6-B*B-Q*Q-V*V;return dt<0?a=0:(dt*=dt,a=dt*dt*this._dot3(this.grad3[Se],B,Q,V)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,d,f,m,y=(e+t+i+s)*c,g=Math.floor(e+y),p=Math.floor(t+y),x=Math.floor(i+y),b=Math.floor(s+y),_=(g+p+x+b)*l,S=g-_,w=p-_,v=x-_,M=b-_,R=e-S,A=t-w,I=i-v,N=s-M,L=R>A?32:0,C=R>I?16:0,H=A>I?8:0,k=R>N?4:0,B=A>N?2:0,Q=I>N?1:0,V=L+C+H+k+B+Q,Z=o[V][0]>=3?1:0,ie=o[V][1]>=3?1:0,_e=o[V][2]>=3?1:0,Le=o[V][3]>=3?1:0,K=o[V][0]>=2?1:0,ce=o[V][1]>=2?1:0,Se=o[V][2]>=2?1:0,Ee=o[V][3]>=2?1:0,ge=o[V][0]>=1?1:0,Oe=o[V][1]>=1?1:0,dt=o[V][2]>=1?1:0,Be=o[V][3]>=1?1:0,rt=R-Z+l,ct=A-ie+l,Ke=I-_e+l,Ut=N-Le+l,Ct=R-K+2*l,Yt=A-ce+2*l,xt=I-Se+2*l,Ai=N-Ee+2*l,Lt=R-ge+3*l,ai=A-Oe+3*l,li=I-dt+3*l,ci=N-Be+3*l,O=R-1+4*l,hi=A-1+4*l,mt=I-1+4*l,gt=N-1+4*l,fe=g&255,St=p&255,Pe=x&255,ke=b&255,P=a[fe+a[St+a[Pe+a[ke]]]]%32,E=a[fe+Z+a[St+ie+a[Pe+_e+a[ke+Le]]]]%32,G=a[fe+K+a[St+ce+a[Pe+Se+a[ke+Ee]]]]%32,ne=a[fe+ge+a[St+Oe+a[Pe+dt+a[ke+Be]]]]%32,te=a[fe+1+a[St+1+a[Pe+1+a[ke+1]]]]%32,oe=.6-R*R-A*A-I*I-N*N;oe<0?h=0:(oe*=oe,h=oe*oe*this._dot4(r[P],R,A,I,N));let ue=.6-rt*rt-ct*ct-Ke*Ke-Ut*Ut;ue<0?u=0:(ue*=ue,u=ue*ue*this._dot4(r[E],rt,ct,Ke,Ut));let $=.6-Ct*Ct-Yt*Yt-xt*xt-Ai*Ai;$<0?d=0:($*=$,d=$*$*this._dot4(r[G],Ct,Yt,xt,Ai));let j=.6-Lt*Lt-ai*ai-li*li-ci*ci;j<0?f=0:(j*=j,f=j*j*this._dot4(r[ne],Lt,ai,li,ci));let le=.6-O*O-hi*hi-mt*mt-gt*gt;return le<0?m=0:(le*=le,m=le*le*this._dot4(r[te],O,hi,mt,gt)),27*(h+u+d+f+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var Sr=class n extends Ei{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Yf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new At(this.width,this.height,{type:Nt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Qe({defines:Object.assign({},qo.defines),uniforms:Dt.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:jt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ho,this.normalMaterial.blending=jt,this.pdMaterial=new Qe({defines:Object.assign({},Zo.defines),uniforms:Dt.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Qe({defines:Object.assign({},Yo.defines),uniforms:Dt.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,blending:jt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Qe({uniforms:Dt.clone(mn.uniforms),vertexShader:mn.vertexShader,fragmentShader:mn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Mo,blendDst:Es,blendEquation:Wi,blendSrcAlpha:bo,blendDstAlpha:Es,blendEquationAlpha:Wi}),this.blendMaterial=new Qe({uniforms:Dt.clone(pc.uniforms),vertexShader:pc.vertexShader,fragmentShader:pc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ml,blendSrc:Mo,blendDst:Es,blendEquation:Wi,blendSrcAlpha:bo,blendDstAlpha:Es,blendEquationAlpha:Wi}),this._fsQuad=new gn(null),this._originalClearColor=new q,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new tn;s.format=nn,s.type=Un,this.normalRenderTarget=new At(this.width,this.height,{minFilter:zt,magFilter:zt,type:Nt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=gh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=jt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new mc,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new xi(s,e,e,si,_i);return r.wrapS=ln,r.wrapT=ln,r.needsUpdate=!0,r}};Sr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var _h=class extends Sr{setSize(e,t){super.setSize(Math.max(1,Math.floor(e/2)),Math.max(1,Math.floor(t/2)))}_overrideVisibility(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let i=t.material;(t.isPoints||t.isLine||t.userData.noAO||i&&i.transparent&&!t.userData.ao)&&(t.visible=!1,e.push(t))})}},P1={uniforms:{tDiffuse:{value:null},uSun:{value:new ae(.5,1.5)},uStrength:{value:0},uColor:{value:new q(1,.9,.7)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStrength; uniform vec3 uColor; varying vec2 vUv;
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      if (uStrength < 0.005) { gl_FragColor = base; return; }
      vec2 d = (uSun - vUv); float L = length(d); d = d / max(L, 1e-4) * min(L, 0.9) / 24.0;
      vec2 uv = vUv; float w = 1.0; vec3 acc = vec3(0.0);
      for (int i = 0; i < 24; i++) {
        uv += d;
        vec3 s = texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
        float l = max(dot(s, vec3(0.333)) - 0.85, 0.0);
        acc += l * w; w *= 0.92;
      }
      gl_FragColor = vec4(base.rgb + uColor * acc * uStrength * 0.09, base.a);
    }`},I1={uniforms:{tDiffuse:{value:null},uInvProj:{value:new De},uCamWorld:{value:new De},uCamPos:{value:new D},uFocus:{value:40},uPlaneY:{value:.3},uAmt:{value:1},uRes:{value:new ae(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform mat4 uInvProj, uCamWorld; uniform vec3 uCamPos; uniform float uFocus, uPlaneY, uAmt; uniform vec2 uRes; varying vec2 vUv;
    void main(){
      vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
      vec3 dir = normalize((uCamWorld * vec4(v.xyz / v.w, 0.0)).xyz);
      float t = dir.y < -1e-4 ? (uPlaneY - uCamPos.y) / dir.y : 1e6;
      float r = uAmt * smoothstep(0.06, 0.8, abs(1.0 - uFocus / t)) * uRes.y * 0.017; // rayon du flou, en pixels
      vec4 base = texture2D(tDiffuse, vUv);
      if (r < 0.6) { gl_FragColor = base; return; }
      vec3 acc = base.rgb; vec2 px = r / uRes;
      for (int i = 1; i < 24; i++) { // disque en spirale (angle d'or)
        float a = float(i) * 2.39996, k = sqrt(float(i) / 23.0);
        acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * k * px).rgb;
      }
      gl_FragColor = vec4(acc / 24.0, base.a);
    }`},xh=new q,yh=new D,vh=new D,D1="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",L1={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new ae(1,1)},uSat:{value:1.08},uContrast:{value:1.04},uTint:{value:new q(1,1,1)},uTintAmt:{value:.08},uVig:{value:.2},uGrain:{value:.025},uHeat:{value:0},uVeil:{value:new q(1,1,1)},uVeilAmt:{value:0},uSplit:{value:.85}},vertexShader:D1,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uSat, uContrast, uTintAmt, uVig, uGrain, uHeat, uVeilAmt, uSplit; uniform vec3 uTint, uVeil; uniform vec2 uRes; varying vec2 vUv;
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      // Ondulation de l'air chaud (d\xE9formation, pas de flou), plus forte en bas de l'\xE9cran
      vec2 uv = vUv;
      float hk = uHeat * (1.2 - vUv.y);
      uv.x += sin(vUv.y * 140.0 + uTime * 6.0) * 0.0011 * hk + sin(vUv.y * 61.0 - uTime * 3.7) * 0.0008 * hk;
      uv.y += cos(vUv.x * 90.0 + uTime * 4.3) * 0.0006 * hk;
      vec3 col = texture2D(tDiffuse, uv).rgb;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      // Ombres violettes, lumi\xE8res chaudes
      col = mix(col, col * vec3(0.84, 0.82, 1.2) + vec3(0.02, 0.008, 0.06), (1.0 - smoothstep(0.0, 0.45, l)) * uSplit);
      col = mix(col, col * vec3(1.05, 1.02, 0.9), smoothstep(0.5, 1.0, l) * uSplit);
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5;
      col = mix(col, col * uTint * 1.12, uTintAmt);
      // Voile atmosph\xE9rique (sable, chaleur, froid), plus dense vers le haut de l'\xE9cran
      col = mix(col, uVeil, uVeilAmt * (0.75 + 0.35 * vUv.y));
      col *= 1.0 - uVig * smoothstep(0.08, 0.5, r2);
      float g = fract(sin(dot(floor(vUv * uRes) + fract(uTime) * 91.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += g * uGrain;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`},gc=class{constructor(e,t){this.e=e,this.q=t,this.build()}build(){let{renderer:e,scene:t,camera:i}=this.e,s=e.getDrawingBufferSize(new ae);this.composer?.dispose?.();let r=new At(s.x,s.y,{type:Nt,samples:this.q.msaa});this.composer=new uc(e,r),this.composer.addPass(new fc(t,i)),this.ao=null,this.q.ao&&this.aoEnabled!==!1&&(this.ao=new _h(t,i,s.x,s.y),this.ao.output=Sr.OUTPUT.Default,this.ao.blendIntensity=.85,this.ao.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1,samples:12,distanceFallOff:1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),this.composer.addPass(this.ao)),this.tilt=new ss(I1),this.tilt.enabled=!!this.q.dof&&this.dofEnabled!==!1,this.composer.addPass(this.tilt),this.rays=new ss(P1),this.rays.enabled=!!this.q.rays&&this.raysEnabled!==!1,this.composer.addPass(this.rays),this.bloom=new Mr(new ae(s.x/2,s.y/2),.35,.55,.92),this.bloom.enabled=this.q.bloom,this.composer.addPass(this.bloom),this.composer.addPass(new dc),this.finish=new ss(L1),this.composer.addPass(this.finish),this.resize()}resize(){let{renderer:e}=this.e,t=e.getSize(new ae);this.composer.setPixelRatio(e.getPixelRatio()),this.composer.setSize(t.x,t.y);let i=e.getDrawingBufferSize(new ae);this.finish.uniforms.uRes.value.copy(i),this.tilt.uniforms.uRes.value.copy(i),this.dpr=e.getPixelRatio()}render(e,t){let i=this.e.ambiance?.s,s=this.finish.uniforms;if(s.uTime.value=t,i){this.bloom.strength=i.bloom,s.uSat.value=i.sat,s.uTint.value.copy(i.tint);let r=this.e.weather?.s;if(s.uHeat.value=r?.heat??0,r){let o=r.dust,a=r.heat,c=r.frost,l=i.night,h=o*.42+a*.07+c*.06;s.uVeil.value.setRGB(0,0,0).add(xh.setRGB(.86,.64,.4).multiplyScalar(o)).add(xh.setRGB(1,.95,.82).multiplyScalar(a)).add(xh.setRGB(.88,.94,1).multiplyScalar(c)).multiplyScalar(1/Math.max(.001,o+a+c)*(1-l*.7)),s.uVeilAmt.value=h}if(this.e.renderer.toneMappingExposure=i.exp,this.rays.enabled){let o=this.e.ambiance,a=this.e.rig,c=this.e.camera,l=o.sunDir,h=a.target;yh.set(h.x,h.y,h.z).project(c),vh.set(h.x+l.x*10,h.y,h.z+l.z*10).project(c);let u=vh.x-yh.x,d=vh.y-yh.y,f=Math.hypot(u,d)||1;u/=f,d/=f,this.rays.uniforms.uSun.value.set(.5+u*1.4,.5+d*1.4);let m=Math.max(0,1-Math.abs(o.hour-17.8)/2.5)+Math.max(0,1-Math.abs(o.hour-7)/2.2),y=(r?r.fog*.8+r.dust*.5:0)+(He.uHFog?.value||0)*.6,g=r?r.cloud:0;this.rays.uniforms.uStrength.value=(1-i.night)*(.25+m*.7)*(.5+y)*(1-g*.7),this.rays.uniforms.uColor.value.copy(i.sun)}}if(this.tilt.enabled){let r=this.tilt.uniforms,o=this.e.camera,a=this.e.rig;r.uInvProj.value.copy(o.projectionMatrixInverse),r.uCamWorld.value.copy(o.matrixWorld),r.uCamPos.value.copy(o.position),r.uFocus.value=o.position.distanceTo(a.target),r.uPlaneY.value=a.target.y,r.uAmt.value=this.dofAmount??1}this.composer.render(e)}};var Zf={ultra:{name:"Ultra",dpr:2,shadow:4096,msaa:4,bloom:!0,ao:!0,rays:!0,dof:!0,grass:1},haute:{name:"Haute",dpr:1.5,shadow:2048,msaa:2,bloom:!0,ao:!0,rays:!0,dof:!0,grass:.85},moyenne:{name:"Moyenne",dpr:1.15,shadow:2048,msaa:2,bloom:!0,ao:!1,rays:!0,dof:!0,grass:.6},basse:{name:"Basse",dpr:.85,shadow:1024,msaa:0,bloom:!1,ao:!1,rays:!1,dof:!1,grass:.4}},xc=class{constructor(e,{quality:t="haute",canvas:i=null}={}){this.container=e,this.listeners={},this.systems=[],this.time=0,this.timeScale=1,this.fps=60,this.sizeEl=i||e;let s=this.renderer=new rc({canvas:i||void 0,antialias:!1,powerPreference:"high-performance"});s.outputColorSpace=Vt,s.toneMapping=Ts,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=pl,i||e.appendChild(s.domElement),this.scene=new jr,this.camera=new gi(30,1,.5,1e3),this.rig=new cc(this),this.clock=new vo,this.qualityId=t,this.q={...Zf[t]},this._resize(),this.post=new gc(this,this.q),new ResizeObserver(()=>this._resize()).observe(this.sizeEl)}on(e,t){return(this.listeners[e]||=[]).push(t),()=>this.off(e,t)}off(e,t){this.listeners[e]=(this.listeners[e]||[]).filter(i=>i!==t)}emit(e,t){for(let i of this.listeners[e]||[])i(t)}add(e){return this.systems.push(e),e}setQuality(e){this.qualityId=e,this.q={...Zf[e]},this._resize(),this.ambiance?.setShadowSize(this.q.shadow),this.post.q=this.q,this.post.build(),this.emit("quality",e)}_resize(){let e=this.sizeEl.clientWidth||window.innerWidth,t=this.sizeEl.clientHeight||window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.dpr)),this.renderer.setSize(e,t,!1),this.sizeEl===this.container&&(this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%"),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.post?.resize(),this.emit("resize",{w:e,h:t})}pickCell(e,t){let i=this.grid;if(!i)return null;let s=this.renderer.domElement.getBoundingClientRect(),r=new ae((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1),o=new ws;o.setFromCamera(r,this.camera);let a=o.ray.origin,c=o.ray.direction;if(c.y>-.01)return null;let l=Math.max(0,(7-a.y)/c.y),h=(-3-a.y)/c.y,u=.08;for(;l<h;l+=u){let d=a.x+c.x*l,f=a.y+c.y*l,m=a.z+c.z*l,y=i.at(d,m);if(y&&f<=Math.max(y.h,0))return y}return null}start(){this.clock.start();let e=0,t=0,i=0,s=()=>{requestAnimationFrame(s);let r=Math.min(this.clock.getDelta(),.1),o=r*this.timeScale;this.time+=o,He.uTime.value=this.time,this.rig.update(r);for(let a of this.systems)a.update?.(o,this.time,r);this.post.render(r,this.time),this.emit("frame",r),e+=r,t++,e>1&&(this.fps=t/e,e=0,t=0)};s()}};var vc=Math.sqrt(3),wr=1,OM=vc/2,N1=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],$f=(n,e)=>n+","+e;function U1(n,e){return{x:wr*vc*(n+e/2),z:wr*1.5*e}}function z1(n,e){let t=(vc/3*n-e/3)/wr,i=2/3*e/wr;return F1(t,i)}function F1(n,e){let t=n,i=e,s=-t-i,r=Math.round(t),o=Math.round(s),a=Math.round(i),c=Math.abs(r-t),l=Math.abs(o-s),h=Math.abs(a-i);return c>l&&c>h?r=-o-a:l>h?o=-r-a:a=-r-o,{q:r,r:a}}function rs(n,e){return(Math.abs(n.q-e.q)+Math.abs(n.q+n.r-e.q-e.r)+Math.abs(n.r-e.r))/2}function O1(n,e=wr){let t=Math.PI/180*(60*n-30);return[Math.cos(t)*e,Math.sin(t)*e]}var Yi=[0,1,2,3,4,5].map(n=>O1(n,1)),yc=class{constructor(e){this.radius=e,this.cells=[],this.map=new Map;for(let t=-e;t<=e;t++){let i=Math.max(-e,-t-e),s=Math.min(e,-t+e);for(let r=i;r<=s;r++){let{x:o,z:a}=U1(t,r),c={q:t,r,i:this.cells.length,x:o,z:a,h:0,biome:"grass"};this.cells.push(c),this.map.set($f(t,r),c)}}for(let t of this.cells)t.n=N1.map(([i,s])=>this.get(t.q+i,t.r+s)||null);this.extent=wr*vc*(e+1)}get(e,t){return this.map.get($f(e,t))}at(e,t){let i=z1(e,t);return this.get(i.q,i.r)}ring(e,t){let i=[];for(let s of this.cells)rs(s,e)===t&&i.push(s);return i}within(e,t){let i=[];for(let s=-t;s<=t;s++)for(let r=Math.max(-t,-s-t);r<=Math.min(t,-s+t);r++){let o=this.get(e.q+s,e.r+r);o&&i.push(o)}return i}path(e,t,i){let s=new Map([[e.i,e]]),r=new Map([[e.i,0]]),o=new Map([[e.i,rs(e,t)]]),a=new Map,c=0;for(;s.size&&c++<2e4;){let l=null,h=1/0;for(let u of s.values()){let d=o.get(u.i);d<h&&(h=d,l=u)}if(l===t){let u=[l];for(;a.has(l.i);)l=a.get(l.i),u.unshift(l);return u}s.delete(l.i);for(let u of l.n){if(!u)continue;let d=i(l,u);if(!isFinite(d))continue;let f=r.get(l.i)+d;f<(r.has(u.i)?r.get(u.i):1/0)&&(a.set(u.i,l),r.set(u.i,f),o.set(u.i,f+rs(u,t)),s.set(u.i,u))}}return null}};function $o(n,e){if(!e||!e.road||Math.abs(e.h-n.h)>.3)return!1;let t=Math.min(n.i,e.i);return!n.n.some(i=>i&&i.road&&i.i<t&&i.n.includes(e)&&Math.abs(i.h-n.h)<=.3&&Math.abs(i.h-e.h)<=.3)}var Jo={deep:{name:"Oc\xE9an profond",top:3108748,side:14674154},shallow:{name:"Lagon",top:10148807,side:15659242},reef:{name:"R\xE9cif",top:15241338,side:15984348,alt:[15241338,15905370,14121640,9426628]},beach:{name:"Plage",top:15781280,side:16314852},grass:{name:"Prairie",top:11255878,side:16315887},meadow:{name:"Prairie humide",top:10271044,side:16315887},forest:{name:"For\xEAt",top:9087806,side:16249836},jungle:{name:"Jungle",top:7576634,side:16184042},savanna:{name:"Terre rouge",top:12085827,side:15721170},desert:{name:"D\xE9sert",top:14988910,side:15984332},swamp:{name:"Prairie humide",top:7309900,side:15525590},marsh:{name:"Marais",top:7298871,side:15328211},tundra:{name:"Ta\xEFga",top:12044461,side:15987953},snow:{name:"Banquise",top:15988473,side:16251387},rock:{name:"Rocher",top:11051415,side:13814979},volcanic:{name:"Volcan",top:4866640,side:7103608}};var bh=-3.2,Jf=.93,Ps=new q,Ko=new q,B1=new Set(["grass","meadow","forest","jungle","swamp"]),H1={0:[10852984,.45],1:[10934368,.25],3:[13148240,.35]},Kf={grass:1,meadow:1,forest:1,jungle:1,tundra:1,beach:2,desert:2,shallow:8,deep:2,savanna:3,rock:4,snow:5,marsh:6,swamp:6,volcanic:7};function _c(n){if(n.h>=0)return!1;let e=0,t=0;for(let i of n.n)if(i)for(let s of i.n)s&&(e++,s.h>=0&&t++);return e>0&&t/e>.42}var Is=class{constructor(){this.p=[],this.c=[],this.s=[],this.soil=0}tri(e,t,i,s,r=s,o=s,a=null){if(a){let c=t[0]-e[0],l=t[1]-e[1],h=t[2]-e[2],u=i[0]-e[0],d=i[1]-e[1],f=i[2]-e[2],m=l*f-h*d,y=h*u-c*f,g=c*d-l*u;m*a[0]+y*a[1]+g*a[2]<0&&([t,i]=[i,t],[r,o]=[o,r])}this.p.push(...e,...t,...i),this.c.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b),this.s.push(this.soil,this.soil,this.soil)}quad(e,t,i,s,r,o,a,c,l){this.tri(e,t,i,r,o,a,l),this.tri(e,i,s,r,a,c,l)}build(){let e=new Ze;return e.setAttribute("position",new Fe(this.p,3)),e.setAttribute("color",new Fe(this.c,3)),e.setAttribute("aSoil",new Fe(this.s,1)),e.computeVertexNormals(),e}},bc=class{constructor(e){this.engine=e,this.group=new ft,this.group.name="terrain",e.scene.add(this.group),this.material=Oi({snow:!0,roughness:.92,soil:!0}),this.brown=.8,this.season=2,this.waterUniforms={uDepthTex:{value:null},uExtent:{value:40},uCenter:{value:new ae},uDeep:{value:new q(1925040)},uShallow:{value:new q(6280912)},uMud:{value:new q(10113590)},uSky:{value:new q(12572912)},uWave:{value:1},uFlecks:{value:.4},uRain:{value:0},uFlood:{value:0},uIce:{value:0},uSeaIce:{value:1},uSunCol:{value:new q(1,.95,.85)}}}build(e){this.grid=e,this.dispose(),this.buildPillars(),this.buildWater(),this.buildLava()}setSeason(e){e!==this.season&&(this.season=e,this.grid&&this.rebuildPillars())}rebuildPillars(){this.mesh&&(this.group.remove(this.mesh),this.mesh.geometry.dispose()),this.buildPillars(),this.buildDepthTexture(),this.buildLava()}dispose(){for(let e of[...this.group.children])this.group.remove(e),e.geometry?.dispose();this.mesh=this.water=this.lava=null}topColor(e,t){let i=Jo[e.biome]||Jo.grass,s=i.top;i.alt&&(s=i.alt[Math.floor(t()*i.alt.length)]),Ps.setHex(s);let r=.93+t()*.12;Ps.multiplyScalar(r);let o=H1[this.season];return o&&B1.has(e.biome)&&Ps.lerp(Ko.setHex(o[0]),o[1]),(e.biome==="grass"||e.biome==="meadow")&&t()<.25&&Ps.lerp(Ko.setHex(13224282),.35),this.brown&&_c(e)&&Ps.lerp(Ko.setHex(9329214),.85*this.brown),e.biome==="savanna"&&t()<.3&&Ps.lerp(Ko.setHex(10132037),.35),Ps.clone()}buildPillars(){let e=this.grid,t=new Is,i=Rt(e.seed+":terrain"),s=[0,1,0],r=new Map;for(let a of e.cells)r.set(a,this.topColor(a,i));for(let a of e.cells){let c=Jo[a.biome]||Jo.grass,l=a.h,h=a.x,u=a.z,d=r.get(a),f=[0,1,2,3,4,5].map(x=>{let b=d.clone(),_=1;for(let S of[a.n[(x+5)%6],a.n[x]])S&&Math.abs(S.h-l)<.03&&(b.add(r.get(S)),_++);return b.multiplyScalar(1/_)}),m=new q(c.side),y=m.clone().multiplyScalar(.86),g=[h,l,u],p=Yi.map(([x,b])=>[h+x*Jf,l,u+b*Jf]);t.soil=Kf[a.biome]||0;for(let x=0;x<6;x++)t.tri(g,p[x],p[(x+1)%6],d,f[x],f[(x+1)%6],s);for(let x=0;x<6;x++){let b=(x+1)%6,_=a.n[x],S=_?_.h:bh,w=l-S,v=w>.03,M=w>.2,R=M?.045:v?.025:0,A=a.biome==="volcanic"?.18:a.h<0?0:M?.88:.6,I=v?d.clone().lerp(Ko.setHex(16777215),A):null;t.soil=v?0:Kf[a.biome]||0;let N=[h+Yi[x][0],l-R,u+Yi[x][1]],L=[h+Yi[b][0],l-R,u+Yi[b][1]],C=Math.PI/3*x,H=[Math.cos(C),0,Math.sin(C)];if(t.quad(p[x],p[b],L,N,I||f[x],I||f[b],I||f[b],I||f[x],[H[0],1,H[2]]),t.soil=0,v){let k=Math.max(S-.06,bh),B=[N[0],k,N[2]],Q=[L[0],k,L[2]],V=Math.min(1,(l-k)/2.5),Z=m.clone().lerp(y,.35+.65*V);t.quad(N,L,Q,B,m,m,Z,Z,H)}}}let o=t.build();this.mesh=new Ye(o,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.name="pillars",this.group.add(this.mesh)}buildDepthTexture(){let e=this.grid,t=256,i=e.extent+3,s=new Float32Array(t*t*3),r=new Uint8Array(t*t);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=(e.cx||0)+(d+.5)/t*2*i-i,m=(e.cz||0)+(u+.5)/t*2*i-i,y=e.at(f,m),g=(u*t+d)*3;if(!y){s[g]=1,s[g+1]=0,s[g+2]=.5;continue}r[u*t+d]=y.lake?255:0,s[g]=y.h>=0?0:Math.min(1,-y.h/2.2),s[g+1]=y.biome==="marsh"?1:0,s[g+2]=1-(y.temp??.5)}for(let u=0;u<2;u++){let d=s.slice();for(let f=1;f<t-1;f++)for(let m=1;m<t-1;m++)for(let y=0;y<3;y++){let g=0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)g+=d[((f+p)*t+m+x)*3+y];s[(f*t+m)*3+y]=g/9}}let o=new Map;for(let u of e.cells)o.set(u,_c(u));let a=new Float32Array(t*t);for(let u=0;u<t;u++)for(let d=0;d<t;d++){let f=e.at((e.cx||0)+(d+.5)/t*2*i-i,(e.cz||0)+(u+.5)/t*2*i-i);a[u*t+d]=f&&(o.get(f)||f.h>=0&&f.n.some(m=>m&&o.get(m)))?1:0}let c=Math.max(1,Math.round(.9/(2*i/t)));for(let[u,d]of[[1,0],[0,1]]){let f=a;a=new Float32Array(t*t);for(let m=0;m<t;m++)for(let y=0;y<t;y++){let g=0;for(let p=-c;p<=c;p++)g+=f[Math.min(t-1,Math.max(0,m+p*d))*t+Math.min(t-1,Math.max(0,y+p*u))];a[m*t+y]=g/(2*c+1)}}let l=new Uint8Array(t*t*4);for(let u=0;u<t*t;u++){let d=Math.min(1,Math.max(0,(a[u]-.25)/.5))*this.brown;l[u*4]=s[u*3]*255,l[u*4+1]=Math.max(s[u*3+1],d)*255,l[u*4+2]=s[u*3+2]*255,l[u*4+3]=r[u]}this.waterUniforms.uDepthTex.value?.dispose();let h=new xi(l,t,t,si);h.magFilter=h.minFilter=ni,h.needsUpdate=!0,this.waterUniforms.uDepthTex.value=h,this.waterUniforms.uExtent.value=i,this.waterUniforms.uCenter.value.set(e.cx||0,e.cz||0)}buildWater(){this.buildDepthTexture();let e=this.grid.extent*2+900,t=new ri(e,e,1,1);t.rotateX(-Math.PI/2);let i=new Ln({color:16777215,roughness:.1,metalness:0,transparent:!0,depthWrite:!1}),s=this.waterUniforms;i.onBeforeCompile=o=>{Object.assign(o.uniforms,s,{uTime:He.uTime,uCloudShadow:He.uCloudShadow,uCloudOff:He.uCloudOff,uHFog:He.uHFog,uHFogTop:He.uHFogTop,uFowTex:He.uFowTex,uFowExtent:He.uFowExtent,uFowCenter:He.uFowCenter,uFowOn:He.uFowOn,uSunDir:He.uSunDir,uNight:He.uNight}),o.vertexShader=`varying vec3 vWPos;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=`varying vec3 vWPos;
        uniform sampler2D uDepthTex; uniform vec2 uCenter; uniform float uExtent, uTime, uWave, uFlecks, uRain, uFlood, uIce, uSeaIce, uCloudShadow, uNight;
        uniform vec3 uDeep, uShallow, uMud, uSky, uSunDir, uSunCol; uniform vec2 uCloudOff;
        ${Vo}
        ${Fn}
        // Ronds de pluie : anneaux qui s'\xE9largissent sur une grille al\xE9atoire
        float ripples(vec2 p, float sc, float sp){
          vec2 g = p * sc; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
          float ph = h21(id); vec2 o = vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5;
          float tt = fract(uTime * sp + ph); float d = length(f - o * 0.5);
          return (1.0 - smoothstep(0.0, 0.035, abs(d - tt * 0.45))) * (1.0 - tt);
        }
        `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec2 duv = (vWPos.xz - uCenter) / (2.0 * uExtent) + 0.5;
          float inside = step(0.0, duv.x) * step(duv.x, 1.0) * step(0.0, duv.y) * step(duv.y, 1.0);
          vec4 dt = texture2D(uDepthTex, clamp(duv, 0.0, 1.0));
          float depth = mix(1.0, dt.r, inside);
          float mud = dt.g * inside;
          vec3 wc = mix(uShallow, uDeep, smoothstep(0.03, 0.6, depth));
          wc = mix(wc, uDeep * vec3(0.7, 0.85, 1.0), smoothstep(0.6, 1.0, depth) * 0.6);
          wc = mix(wc, uMud * mix(vec3(1.0), vec3(0.2, 0.24, 0.5), uNight), min(1.0, mud * 1.15)); // la nuit, l'eau brune s'assombrit et bleuit comme la mer
          float n1 = vnoise(vWPos.xz * 2.6 + vec2(uTime * 0.35, uTime * 0.21));
          float n2 = vnoise(vWPos.xz * 5.3 - vec2(uTime * 0.27, -uTime * 0.31));
          float shore = 1.0 - smoothstep(0.0, 0.11, depth);
          float landW = (1.0 - smoothstep(0.0, 0.03, depth)) * inside;
          float marais = smoothstep(0.82, 1.0, mud); // seul le marais est sans \xE9cume ni vagues
          float foam = smoothstep(0.62, 0.8, n1 * 0.6 + n2 * 0.4) * shore * (1.0 - marais) * (1.0 - landW * clamp(uFlood * 3.0, 0.0, 1.0));
          float flecks = smoothstep(0.9, 0.97, vnoise(vWPos.xz * 1.1 + vec2(uTime * 0.12, uTime * 0.05))) * uFlecks * smoothstep(0.2, 0.6, depth);
          flecks += smoothstep(0.8, 0.92, vnoise(vWPos.xz * 1.9 + vec2(uTime * 0.1, uTime * 0.06)) * (0.75 + 0.25 * n2)) * mud * (1.0 - marais) * (1.0 - smoothstep(0.05, 0.4, depth)) * smoothstep(0.0, 0.03, depth) * 1.3;
          // Crue : eau boueuse au-dessus des terres basses
          wc = mix(wc, uMud * 1.15, landW * uFlood * 0.75);
          float rip = (ripples(vWPos.xz, 2.3, 1.4) + ripples(vWPos.xz + 17.0, 3.7, 1.9)) * uRain;
          // Vagues qui viennent l\xE9cher la c\xF4te (lignes d'\xE9cume qui avancent)
          float wl = sin(depth * 75.0 - uTime * 1.7 + n1 * 3.0);
          float waves = smoothstep(0.82, 0.98, wl) * (1.0 - smoothstep(0.03, 0.17, depth)) * smoothstep(0.0, 0.025, depth) * (1.0 - marais) * (1.0 - landW);
          foam = max(foam, waves * 0.8);
          diffuseColor.rgb = mix(wc, vec3(1.0), clamp(foam * 0.85 + flecks * 0.6 + rip * 0.55, 0.0, 1.0));
          diffuseColor.a = max(max(mix(0.28, 0.97, smoothstep(0.0, 0.55, depth)), foam), min(1.0, mud * 1.2) * mix(0.5, 0.93, smoothstep(0.0, 0.45, depth)));
          // Gel : la glace prend depuis les rivages (et partout en zone froide)
          float iceM = uIce * mix(uSeaIce, 1.0, dt.a) * (1.0 - smoothstep(0.08 + dt.b * 0.5, 0.3 + dt.b * 0.6, depth));
          float crack = smoothstep(0.02, 0.0, abs(vnoise(vWPos.xz * 2.2) - 0.5)) * 0.25;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.94, 1.0) - crack, iceM);
          diffuseColor.a = mix(diffuseColor.a, 1.0, iceM);
          diffuseColor.rgb *= 1.0 - cloudShade(vWPos.xz, uCloudOff, uCloudShadow) * 0.4;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          // Couleur propre de l'eau (diffusion sous la surface) : la mer reste bleue m\xEAme sous une lumi\xE8re chaude
          totalEmissiveRadiance += diffuseColor.rgb * (0.32 * (1.0 - uNight * 0.8)) * (1.0 - iceM);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          vec2 wp = vWPos.xz; float tt = uTime;
          vec3 dn = vec3(sin(wp.x * 1.7 + tt * 1.3) * 0.5 + sin(wp.x * 3.1 - wp.y * 2.3 + tt * 2.1) * 0.35, 0.0,
                         cos(wp.y * 1.9 + tt * 1.1) * 0.5 + sin(wp.y * 2.7 + wp.x * 1.3 - tt * 1.7) * 0.35);
          normal = normalize(normal + (viewMatrix * vec4(dn * 0.09 * uWave * (1.0 - iceM), 0.0)).xyz);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
          float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uSky * 1.08, fres * (0.75 - 0.4 * mud)); // l'eau brune refl\xE8te moins le ciel
          gl_FragColor.a = max(gl_FragColor.a, fres * 0.9);
          // Reflet du soleil : tra\xEEn\xE9e scintillante sur les vaguelettes
          vec3 Vv = normalize(vViewPosition);
          vec3 Lv = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
          float sp = pow(max(dot(reflect(-Vv, normal), Lv), 0.0), 140.0);
          float spark = smoothstep(0.5, 0.9, vnoise(vWPos.xz * 7.0 + uTime * 0.9));
          gl_FragColor.rgb += uSunCol * sp * (0.5 + spark * 1.8) * (1.0 - iceM) * (1.0 - mud * 0.7);
          gl_FragColor.a = max(gl_FragColor.a, min(1.0, sp * 2.0));`).replace("#include <fog_fragment>",`#include <fog_fragment>
`+Go("vWPos",.3,.55,.85))},this.water=new Ye(t,i),this.water.receiveShadow=!0,this.water.renderOrder=2,this.water.userData.ao=!0,this.water.name="water",this.group.add(this.water);let r=new ri(e,e);r.rotateX(-Math.PI/2),this.floor=new Ye(r,new Gi({color:862794})),this.floor.position.y=bh-.05,this.group.add(this.floor)}buildLava(){this.engine.volcano?.build(this.grid)}update(e,t){}};var jf=new D(0,1,0),Qf=new De,ed=new It,k1=new ki,V1=new D,G1=new D,jo=new q,z={white:16118509,offw:15196889,grey:10328483,steel:12172484,dark:4867668,asph:4867414,orange:16747069,red:14700602,roofR:14242634,roofP:15233402,roofV:8347038,roofB:5992346,blue:3829720,panel:2772144,glass:10476778,yellow:16762941,green:7061337,wood:9067066,pink:14835838,lilac:11832544,teal:4175784},Je=class{constructor(){this.pos=[],this.nor=[],this.col=[]}get empty(){return this.pos.length===0}add(e,t,i={}){let s=e.index?e.toNonIndexed():e.clone(),r=i.s??1;Qf.compose(G1.set(i.x||0,i.y||0,i.z||0),i.q?ed.copy(i.q):ed.setFromEuler(k1.set(i.rx||0,i.ry||0,i.rz||0)),V1.set((i.sx??1)*r,(i.sy??1)*r,(i.sz??1)*r)),s.applyMatrix4(Qf),s.computeVertexNormals();let o=s.attributes.position.array,a=s.attributes.normal.array;for(let c=0;c<o.length;c+=9){typeof t=="function"?jo.set(t((o[c]+o[c+3]+o[c+6])/3,(o[c+1]+o[c+4]+o[c+7])/3,(o[c+2]+o[c+5]+o[c+8])/3,c/9)):jo.set(t);for(let l=0;l<9;l++)this.pos.push(o[c+l]),this.nor.push(a[c+l]);for(let l=0;l<3;l++)this.col.push(jo.r,jo.g,jo.b)}return s.dispose(),e.dispose?.(),this}box(e,t,i,s,r={}){let o=new Di(e,t,i);return o.translate(0,t/2,0),this.add(o,s,r)}cyl(e,t,i,s,r,o={}){let a=new Kt(e,t,i,s);return a.translate(0,i/2,0),this.add(a,r,o)}cone(e,t,i,s,r={}){let o=new bs(e,t,i);return o.translate(0,t/2,0),this.add(o,s,r)}ball(e,t,i={},s=0){return this.add(new Dn(e,s),t,i)}hexp(e,t,i,s={}){return this.cyl(e,e,t,6,i,s)}lathe(e,t,i,s={}){return this.add(new fr(e.map(([r,o])=>new ae(r,o)),t),i,s)}roof(e,t,i,s,r={}){let o=[-e/2,0,-t/2],a=[e/2,0,-t/2],c=[e/2,0,t/2],l=[-e/2,0,t/2],h=[-e/2,i,0],u=[e/2,i,0];return this.add(as([o,h,u,o,u,a,l,c,u,l,u,h,o,l,h,a,u,c]),s,r)}hexRing(e,t,i,s,r={}){let o=[];for(let a=0;a<6;a++){let c=Math.PI/3*a-Math.PI/6,l=c+Math.PI/3,h=[Math.cos(c)*e,i,Math.sin(c)*e],u=[Math.cos(l)*e,i,Math.sin(l)*e],d=[Math.cos(c)*t,i,Math.sin(c)*t],f=[Math.cos(l)*t,i,Math.sin(l)*t];o.push(h,f,u,h,d,f)}return this.add(as(o),s,r)}seg(e,t,i,s,r=4){let o=new D(t[0]-e[0],t[1]-e[1],t[2]-e[2]),a=o.length();if(a<1e-5)return this;let c=r===4?new Di(i*2,a,i*2):new Kt(i,i,a,r);return c.translate(0,a/2,0),this.add(c,s,{x:e[0],y:e[1],z:e[2],q:new It().setFromUnitVectors(jf,o.normalize())})}pipe(e,t,i){for(let s=0;s<e.length-1;s++)this.seg(e[s],e[s+1],t,i,6);for(let s=1;s<e.length-1;s++)this.ball(t*1.35,i,{x:e[s][0],y:e[s][1],z:e[s][2]});return this}truss(e,t,i,s,r=.006){let o=new D(...e),a=new D(...t),c=a.clone().sub(o),l=c.length();c.normalize();let h=new D().crossVectors(c,Math.abs(c.y)>.9?new D(1,0,0):jf).normalize().multiplyScalar(i/2),u=new D().crossVectors(c,h).normalize().multiplyScalar(i/2),d=[h.clone().add(u),h.clone().sub(u),h.clone().negate().sub(u),h.clone().negate().add(u)],f=Math.max(1,Math.round(l/(i*1.3))),m=(y,g)=>o.clone().addScaledVector(c,l*g/f).add(d[y]).toArray();for(let y=0;y<4;y++)this.seg(m(y,0),m(y,f),r*1.3,s);for(let y=0;y<=f;y++)for(let g=0;g<4;g++)this.seg(m(g,y),m((g+1)%4,y),r,s);for(let y=0;y<f;y++)for(let g=0;g<4;g++)this.seg(m(g,y+(g+y)%2),m((g+1)%4,y+1-(g+y)%2),r,s);return this}merge(e){return this.pos.push(...e.pos),this.nor.push(...e.nor),this.col.push(...e.col),this}build(){let e=new Ze;return e.setAttribute("position",new Fe(this.pos,3)),e.setAttribute("normal",new Fe(this.nor,3)),e.setAttribute("color",new Fe(this.col,3)),e.computeBoundingSphere(),e}};function as(n){let e=new Ze;return e.setAttribute("position",new Fe(n.flat(),3)),e}var bt=()=>({body:new Je,win:new Je,neon:new Je,parts:[],emitters:[],height:.5,roofs:[]}),ei={plots:"herbe",roads:"goudron",houses:"moderne"};function kt(n,e=.84){return n.usesPlot=!0,ei.plots==="herbe"||(n.body.hexp(e,.035,z.asph),n.neon.hexRing(e-.005,e-.055,.037,z.orange),n.body.hexRing(e-.09,e-.11,.036,14209760)),.035}function xn(n,e,t,i,s,r,o,a={},c=!0){let l=e/r*.5,h=t/o*.45;for(let u=0;u<o;u++)for(let d=0;d<r;d++){let f=-e/2+(d+.5)*e/r,m=s+(u+.3)*t/o;n.win.box(l,h,.012,16769704,{...a,x:(a.x||0)+Et(f,i/2,a.ry).x,y:(a.y||0)+m,z:(a.z||0)+Et(f,i/2,a.ry).z,ry:a.ry||0}),c&&n.win.box(l,h,.012,16769704,{...a,x:(a.x||0)+Et(f,-i/2,a.ry).x,y:(a.y||0)+m,z:(a.z||0)+Et(f,-i/2,a.ry).z,ry:a.ry||0})}}function Et(n,e,t=0){let i=Math.cos(t),s=Math.sin(t);return{x:n*i+e*s,z:-n*s+e*i}}var W1=["villa","villa","cube","patio","duplex","pente"];function X1(n,e,t,i,s,r,o){let a=s.pick([z.orange,z.teal,z.roofP,z.yellow,z.blue]),c=s.pick([z.white,15659252,15919326]),l=.2+s()*.07,h=.17+s()*.05,u=11565642,d=13947098,f=16769704,m=(p,x,b,_,S,w,v,M)=>{let R=Et(w,v,i);p.box(x,b,_,S,{x:e+R.x,y:r+M,z:t+R.z,ry:i})},y=4012612,g=(p,x,b,_,S,w,v)=>{m(n.win,p,x,b,_,S,w,v),!(x<.01)&&(b<p?m(n.body,p+.01,x+.01,.006,y,S,w-Math.sign(w)*.003,v-.005):m(n.body,.006,x+.01,b+.01,y,S-Math.sign(S)*.003,w,v-.005))};if(o==="cube"){m(n.body,l,.11,h,c,0,0,0),m(n.body,l+.012,.012,h+.012,d,0,0,.11),m(n.body,l*.68,.1,h*.92,c,l*.2,.02,.122),m(n.body,l*.68+.014,.012,h*.92+.014,d,l*.2,.02,.222),m(n.body,l*.68+.008,.016,h*.92+.008,a,l*.2,.02,.2),g(l*.48,.07,.008,f,l*.16,h/2+.002,.02),g(l*.5,.04,.008,f,l*.2,h*.46+.022,.16),g(l*.4,.04,.008,f,l*.2,-h*.46+.018,.16),g(.008,.05,h*.4,f,-l/2-.002,0,.035),m(n.body,.036,.085,.008,a,-l*.32,h/2+.003,0),m(n.body,.06,.005,.03,d,-l*.32,h/2+.016,.09),m(n.body,l*.3,.014,.014,8018490,l*.16,h/2+.01,.006),m(n.body,l*.28,.012,.01,14831690,l*.16,h/2+.01,.02);for(let p of[-.2,.15])m(n.body,.014,.006,.035,z.white,-l*.33,h*p,.124);m(n.body,.025,.02,.02,13159636,l/2+.012,-h*.3,.02),m(n.body,l+.006,.012,h+.006,12104378,0,0,0),m(n.body,l*.4,.004,h*.5,z.panel,l*.2,.02,.236),m(n.body,l*.34,.1,.006,u,-l*.3,h/2+.001,.005),m(n.body,l*.3,.022,.004,12574954,-l*.34,h/2-.004,.122),m(n.body,.004,.022,h*.9,12574954,-l/2+.004,0,.122)}else if(o==="villa"){m(n.body,l*1.1,.1,h*.6,c,0,-h*.25,0),m(n.body,l*1.1+.014,.012,h*.6+.014,d,0,-h*.25,.1),m(n.body,l*.4,.006,h*.5,9418300,-l*.32,-h*.25,.112),g(l*.16,.004,h*.18,13626098,-l*.32,-h*.25,.118),m(n.body,l*.62,.1,h*.7,c,l*.22,-h*.17,.112),m(n.body,l*.62+.008,.016,h*.7+.008,a,l*.22,-h*.17,.19),m(n.body,l*.62+.014,.012,h*.7+.014,d,l*.22,-h*.17,.212),m(n.body,l*.42,.11,h*.7,u,-l*.34,h*.22,0),m(n.body,l*.42+.012,.01,h*.7+.012,d,-l*.34,h*.22,.11),m(n.body,l*.42,.02,.004,12574954,-l*.34,h*.57-.004,.12),m(n.body,.034,.08,.008,a,-l*.34,h*.57+.003,0),g(l*.56,.065,.008,f,l*.22,h*.05+.002,.02),g(l*.5,.04,.008,f,l*.22,h*.18+.002,.145),g(l*.5,.04,.008,f,0,-h*.55-.002,.04),g(.008,.05,h*.4,f,l*.53+.002,-h*.17,.14),m(n.body,l*.62,.006,h*.48,13213808,l*.22,h*.3,0),m(n.body,l*.3,.004,h*.2,6277352,l*.3,h*.36,.006),m(n.body,l*1.1+.006,.012,h*.6+.006,12104378,0,-h*.25,0),m(n.body,l*.42+.006,.012,h*.7+.006,9067062,-l*.34,h*.22,0),m(n.body,l*.56+.01,.075,.006,y,l*.22,h*.05-.001,.015),m(n.body,l*.5+.01,.05,.006,y,l*.22,h*.18-.001,.14);for(let p of[-1,0,1])m(n.body,.004,.065,.012,y,l*(.22+p*.14),h*.05+.002,.02),m(n.body,.004,.04,.012,y,l*(.22+p*.125),h*.18+.002,.145);for(let p=0;p<5;p++)m(n.body,l*.62,.001,.003,11108442,l*.22,h*(.1+p*.1),.006);m(n.body,l*.3+.012,.005,h*.2+.012,15921386,l*.3,h*.36,.004);for(let p of[-.04,.5])m(n.body,.008,.085,.008,u,l*p,h*.52,0);m(n.body,l*.56,.008,.008,u,l*.23,h*.52,.085);for(let p=0;p<5;p++)m(n.body,.006,.006,h*.48,u,l*(-.02+p*.125),h*.29,.09);m(n.body,.055,.005,.03,d,-l*.34,h*.57+.014,.088),m(n.body,.05,.008,.022,13617340,-l*.34,h*.57+.012,0);for(let p of[-1.5,-.5,.5,1.5])m(n.body,.004,.1,.004,9067062,-l*.34+p*l*.1,h*.57+.001,.01);for(let p of[.1,.32])m(n.body,l*.18,.004,h*.3,z.panel,l*p,-h*.2,.226);m(n.body,.03,.02,.025,13159636,l*.45,-h*.42,.224),m(n.body,.012,.04,.012,y,-l*.1,-h*.45,.112),m(n.body,l*1,.025,.018,6199866,0,-h*.6,0);for(let p of[-.5,-.18]){let x=Et(l*p,h*.62,i);n.body.ball(.02,8368700,{x:e+x.x,y:r+.015,z:t+x.z},1)}}else if(o==="duplex"){m(n.body,l*.7,.1,h*.9,c,0,0,0),m(n.body,l*.7+.006,.012,h*.9+.006,12104378,0,0,0),m(n.body,l*.7+.01,.085,h*.9+.01,u,0,0,.1),m(n.body,l*.6,.075,h*.65,c,-l*.04,-h*.1,.185),m(n.body,l*.6+.008,.014,h*.65+.008,a,-l*.04,-h*.1,.246),m(n.body,l*.6+.014,.01,h*.65+.014,d,-l*.04,-h*.1,.26),m(n.body,l*.3,.004,h*.35,z.panel,-l*.04,-h*.1,.27),m(n.body,l*.7,.02,.004,12574954,0,h*.45-.004,.185),m(n.body,l*.4,.075,h*.7,14999784,l*.53,-h*.08,0),m(n.body,l*.4+.01,.01,h*.7+.01,d,l*.53,-h*.08,.075),m(n.body,l*.3,.055,.006,a,l*.53,h*.27+.003,0),g(l*.2,.15,.008,f,-l*.15,h*.45+.007,.02),g(l*.26,.045,.008,f,l*.16,h*.45+.007,.12),g(l*.4,.04,.008,f,-l*.04,h*.225+.002,.2),g(.008,.05,h*.4,f,-l*.35-.007,0,.12),g(l*.4,.04,.008,f,0,-h*.45-.007,.13),m(n.body,.034,.08,.008,y,l*.18,h*.45+.003,0),m(n.body,.06,.005,.03,d,l*.18,h*.45+.018,.088),m(n.body,.05,.008,.022,13617340,l*.18,h*.45+.014,0);for(let p of[-2,-1,0,1,2])m(n.body,.004,.085,.004,9067062,l*.13*p,h*.45+.006,.1);m(n.body,l*.34,.006,h*.6,9418300,l*.53,-h*.08,.085);for(let p of[-.25,0,.25])m(n.body,.02,.016,.014,7117882,l*p,h*.4,.185)}else if(o==="pente"){let x=h*.3,b=Et(0,0,i);m(n.body,l,.12,h,c,0,0,0),n.body.add(as([[-l/2,0,-h/2],[-l/2,x,h/2],[l/2,x,h/2],[-l/2,0,-h/2],[l/2,x,h/2],[l/2,0,-h/2],[-l/2,0,h/2],[l/2,0,h/2],[l/2,x,h/2],[-l/2,0,h/2],[l/2,x,h/2],[-l/2,x,h/2],[-l/2,0,-h/2],[-l/2,0,h/2],[-l/2,x,h/2],[l/2,0,-h/2],[l/2,x,h/2],[l/2,0,h/2]]),c,{x:e+b.x,y:r+.12,z:t+b.z,ry:i}),n.body.add(new Di(l+.03,.012,Math.hypot(h,x)+.035),7236218,{x:e+b.x,y:r+.12+x/2+.009,z:t+b.z,q:new It().setFromEuler(new ki(-Math.atan2(x,h),i,0,"YXZ"))}),m(n.body,l+.044,.01,.012,a,0,h/2+.024,.12+x-.002),g(l*.8,x*.62,.008,f,0,h/2+.002,.12+x*.18),g(l*.42,.065,.008,f,l*.2,h/2+.002,.025),m(n.body,l*.34,.12,.007,u,-l*.3,h/2+.002,0),m(n.body,.034,.08,.008,4012612,-l*.3,h/2+.006,0),g(.008,.05,h*.4,f,l/2+.002,0,.04),g(l*.4,.04,.008,f,0,-h/2-.002,.05),m(n.body,l+.006,.012,h+.006,12104378,0,0,0),m(n.body,.006,.12,.006,12106950,l/2+.003,-h/2+.01,0),m(n.body,.014,.05,.014,y,l*.3,-h*.2,.12+.02),m(n.body,l*.6,.006,h*.3,13213808,0,h/2+h*.17,0);for(let _ of[-.12,.12])m(n.body,.016,.014,.016,z.white,l*_,h/2+h*.2,.006)}else{m(n.body,l*1.1,.1,h*.6,c,0,-h*.25,0),m(n.body,l*1.1+.014,.012,h*.6+.014,d,0,-h*.25,.1),m(n.body,l*1.1+.006,.012,h*.6+.006,12104378,0,-h*.25,0);for(let p of[0,.5])m(n.body,.008,.08,.008,u,l*p,h*.52,0);m(n.body,l*.56,.008,.008,u,l*.25,h*.52,.08);for(let p=0;p<5;p++)m(n.body,.006,.006,h*.48,u,l*(0+p*.125),h*.3,.086),m(n.body,l*.62,.001,.003,11108442,l*.22,h*(.12+p*.09),.006);m(n.body,l*.3+.012,.005,h*.22+.012,15921386,l*.3,h*.36,.004),m(n.body,.014,.006,.035,z.white,l*.05,h*.36,.008),m(n.body,.012,.04,.012,y,l*.4,-h*.45,.112),m(n.body,l*1,.006,h*.5,9418300,0,-h*.25,.112),g(l*.2,.004,h*.2,13626098,l*.25,-h*.25,.118),m(n.body,l*.45,.115,h*.75,u,-l*.33,h*.2,0),m(n.body,l*.45+.014,.012,h*.75+.014,a,-l*.33,h*.2,.115),g(l*.56,.065,.008,f,l*.2,h*.05+.002,.02),g(.008,.06,h*.45,f,-l*.105+.002,h*.28,.025),g(l*.5,.04,.008,f,0,-h*.55-.002,.04),m(n.body,l*.62,.006,h*.5,13213808,l*.22,h*.31,0),m(n.body,l*.3,.004,h*.22,6277352,l*.3,h*.36,.006)}if(m(n.win,.012,.012,.006,16769704,-l*.5,h*.62,.07),m(n.body,.004,.07,.004,y,-l*.5,h*.62,0),m(n.body,.018,.022,h*.9,6199866,-l*.72,0,0),s()<.5){let p=Et(l*.62,h*.5,i);n.body.cyl(.003,.003,.06,4,y,{x:e+p.x,y:r,z:t+p.z}),n.body.cone(.035,.016,6,a,{x:e+p.x,y:r+.055,z:t+p.z})}}function Mh(n,e,t,i,s,r=0){if(ei.houses!=="classique")return X1(n,e,t,i,s,r,ei.houses==="moderne"||ei.houses==="mixte"?s.pick(W1):ei.houses);let o=.2+s()*.08,a=.18+s()*.06,c=.14+s()*.1,l=s.pick([z.roofR,z.roofR,z.roofP,z.roofV,z.roofB]),h=s.pick([z.white,z.white,z.offw,15983568,15265526]),u=(g,p)=>{let x=Et(g,p,i);return{x:e+x.x,z:t+x.z}};n.body.box(o,c,a,h,{x:e,y:r,z:t,ry:i}),n.body.box(o+.012,.012,a+.012,14209220,{x:e,y:r,z:t,ry:i}),n.body.roof(o+.03,a+.04,.1,l,{x:e,y:r+c,z:t,ry:i});let d=u(-o*.22,a/2+.004);n.body.box(.045,Math.min(.1,c*.62),.01,8014382,{x:d.x,y:r,z:d.z,ry:i});let f=u(-o*.22,a/2+.02);n.body.box(.06,.012,.03,13617340,{x:f.x,y:r,z:f.z,ry:i});let m=u(o*.18,a/2+.002);n.win.box(o*.3,c*.3,.01,16767120,{x:m.x,y:r+c*.38,z:m.z,ry:i}),n.body.box(o*.34,.01,.018,z.white,{x:m.x,y:r+c*.36,z:m.z,ry:i});let y=u(0,-a/2-.002);n.win.box(o*.42,c*.3,.01,16767120,{x:y.x,y:r+c*.38,z:y.z,ry:i});for(let g of[-1,1]){let p=u(g*(o/2+.002),0);n.win.box(.01,c*.28,a*.3,16767120,{x:p.x,y:r+c*.4,z:p.z,ry:i})}if(s()<.7){let g=u(o*.28,-a*.12);n.body.box(.032,.11,.032,10508350,{x:g.x,y:r+c+.03,z:g.z,ry:i}),n.body.box(.04,.012,.04,6961706,{x:g.x,y:r+c+.14,z:g.z,ry:i})}}function q1(n,e,t,i,s,r,o){let l=.45+s()*.45,h=Math.round(l*9),u=13947098,d=12574954,f=s.pick([z.orange,z.teal,z.roofP,z.yellow,z.blue]),m=s.pick([z.white,15659252,15919326]),y=(x,b,_,S,w,v,M,R)=>{let A=Et(v,M,i);x.box(b,_,S,w,{x:e+A.x,y:r+R,z:t+A.z,ry:i})},g=(x,b,_,S,w,v)=>{let M=Et(x,b,i);n.roofs.push({x:e+M.x,y:r+_,z:t+M.z,w:S,d:w,ry:i,small:v})},p=(x,b,_,S,w,v,M,R)=>{let A=Et(x,b,i);xn(n,S,w,v,r+_,M,R,{x:e+A.x,z:t+A.z,ry:i})};if(o===1){let x=l/3;for(let b=0;b<3;b++){let _=.26*(1-b*.22),S=-(.26-_)/2;if(y(n.body,.28,x,_,m,0,S,b*x),y(n.body,.28+.012,.012,_+.012,b===2?f:u,0,S,(b+1)*x-.012),b){let w=.26*(.5-.22*b);y(n.body,.28*.9,.008,.26*.16,9418300,0,w+.26*.11,b*x),y(n.body,.28,.02,.004,d,0,w+.26*.22-.004,b*x)}p(0,S,b*x,.28,x,_,3,Math.max(1,Math.round(h/3)))}for(let b=1;b<3;b++)for(let _ of[-.3,0,.3]){let S=Et(.28*_,.26*(.61-.22*b),i);n.body.ball(.016,_?7117882:14831690,{x:e+S.x,y:r+b*x+.014,z:t+S.z},1)}y(n.win,.28*.3,.06,.008,13626098,0,.26/2+.003,0),y(n.body,.28*.4,.008,.05,f,0,.26/2+.025,.07),g(0,-.26*.22,l,.28,.26*.56)}else if(o===2){y(n.body,.28,l,.26,12376298,0,0,0);for(let x=1;x<=h;x++)y(n.body,.28+.016,.008,.26+.016,z.white,0,0,x*l/h-.008);for(let[x,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])y(n.body,.014,l,.014,z.white,x*.28/2,b*.26/2,0);for(let x=0;x<h;x++)y(n.win,.28+.004,.028,.26+.004,16773320,0,0,(x+.35)*l/h);y(n.body,.28*.8,.006,.26*.8,9418300,0,0,l),y(n.body,.28*.5,.008,.07,f,0,.26/2+.035,.075),y(n.neon,.28*.34,.022,.006,f,0,.26/2+.011,l-.045),y(n.body,.012,l+.03,.03,f,.28/2+.006,.26*.3,0),y(n.win,.28*.5,.06,.008,13626098,0,.26/2+.003,0),g(0,0,l+.006,.28*.7,.26*.7,!0)}else if(o===3){let x=s.pick([14262906,13603952,14725256]);y(n.body,.28,l,.26,x,0,0,0),y(n.body,.28+.01,.07,.26+.01,z.white,0,0,0),y(n.body,.28+.012,.02,.26+.012,z.white,0,0,l);for(let b=1;b<h;b++)for(let _ of[-1,1])y(n.body,.28*.34,l/h*.8,.006,4012612,-.28*.22*_,_*(.26/2+.002),b*l/h),y(n.body,.28*.38,.008,.03,z.white,-.28*.22*_,_*(.26/2+.015),b*l/h),y(n.body,.28*.38,.02,.004,f,-.28*.22*_,_*(.26/2+.03),b*l/h+.008);for(let b of[-.4,.4])for(let _ of[-.35,.35])y(n.body,.008,.06,.008,11565642,.28*b,.26*_,l+.02);for(let b=0;b<5;b++)y(n.body,.006,.006,.26*.8,11565642,.28*(-.4+b*.2),0,l+.08);p(.28*.2,0,0,.28*.5,l,.26,2,h);for(let b=1;b<h;b+=2)for(let _ of[-1,1])y(n.body,.28*.3,.01,.008,b%4===1?14831690:7117882,-.28*.22*_,_*(.26/2+.034),b*l/h+.028);y(n.win,.28*.24,.055,.008,13626098,.28*.2,.26/2+.008,0),y(n.body,.006,l,.006,12106950,-.28/2-.003,-.26/2+.02,0),g(0,0,l+.02,.28,.26)}else if(o===4){y(n.body,.28*1.06,.09,.26*1.06,u,0,0,0),y(n.body,.28*1.06+.008,.014,.26*1.06+.008,f,0,0,.076),[[-.29,l,m],[.29,l*.72,15659252]].forEach(([x,b,_])=>{let S=.11760000000000001,w=Math.round(b*9);y(n.body,S,b-.09,.26*.9,_,.28*x,0,.09),y(n.body,S+.012,.02,.26*.9+.012,u,.28*x,0,b);for(let v=2;v<w;v+=2)y(n.body,S+.016,.01,.26*.9+.016,f,.28*x,0,v*b/w);p(.28*x,0,.09,S,b-.09,.26*.9,2,Math.max(1,w-1)),g(.28*x,0,b+.02,S,.26*.9,!0)}),y(n.win,.28*.9,.045,.008,13626098,0,.26*.53+.003,.015);for(let x of[-1,0,1])y(n.body,.28*.22,.006,.03,x?f:z.white,.28*.3*x,.26*.53+.018,.066);y(n.body,.28*.2,.03,.26*.4,d,0,0,l*.45),y(n.win,.28*.2+.002,.014,.26*.4+.004,16773320,0,0,l*.45+.008)}else{y(n.body,.28,l,.26,m,0,0,0);for(let x=1;x<4;x++)y(n.body,.28+.02,.018,.26+.02,f,0,0,l*x/4);y(n.body,.28+.012,.025,.26+.012,u,0,0,l);for(let x=1;x<h;x+=2)for(let b of[-1,1])y(n.body,.28*.78,.01,.036,15131370,0,b*(.26/2+.018),x*l/h),y(n.body,.28*.78,.022,.004,f,0,b*(.26/2+.035),x*l/h+.01);y(n.body,.28*.4,.008,.06,f,0,.26/2+.03,.07),g(0,0,l+.025,.28,.26),p(0,0,0,.28,l,.26,3,h),y(n.body,.28+.006,.02,.26+.006,12104378,0,0,0),y(n.body,.006,l,.006,12106950,-.28/2-.003,-.26/2+.02,0);for(let x=2;x<h;x+=3)y(n.body,.02,.015,.03,13159636,.28/2+.01,(x%2?1:-1)*.26*.25,x*l/h)}}var Bn={maisons(n){let e=bt(),t=kt(e,.86),i=[[0,0],[.42,.18],[-.38,.28],[.1,-.45],[-.32,-.3],[.38,-.3],[-.05,.5]];for(let[s,r]of i)n()<.85&&Mh(e,s+(n()-.5)*.06,r+(n()-.5)*.06,n.int(0,5)*Math.PI/3+(n()-.5)*.3,n,t);return e.body.ball(.08,6989128,{x:.25,y:t+.1,z:.45}),e.height=.4,e},immeubles(n){let e=bt(),t=kt(e),i=n.int(0,4);return[[-.25,-.12],[.24,.1],[-.02,.4]].forEach(([s,r],o)=>q1(e,s,r,n.int(0,2)*Math.PI/3,n,t,(i+o*2)%5)),e.height=1,e},tours(n){let e=bt(),t=kt(e),i=n()<.5?2:3;for(let s=0;s<i;s++){let r=s*Math.PI*2/i+n(),o=i===1?0:.28,a=Math.cos(r)*o,c=Math.sin(r)*o,l=.26+n()*.08,h=1.1+n()*1,u=n()<.5;e.body.box(l,h,l,u?13624302:z.white,{x:a,y:t,z:c});for(let[d,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.body.box(.014,h,.014,u?15660280:14080738,{x:a+d*l/2,y:t,z:c+f*l/2});e.body.box(l+.02,.04,l+.02,15001838,{x:a,y:t+.06,z:c}),e.body.box(l*.75,h*.18,l*.75,u?12047330:15329774,{x:a,y:t+h,z:c}),e.body.box(l*.8,.02,l*.8,13685980,{x:a,y:t+h*1.18,z:c}),e.roofs.push({x:a,y:t+h*1.18+.02,z:c,w:l*.8,d:l*.8,ry:0,small:!0}),e.body.cyl(.006,.01,.25,4,z.grey,{x:a,y:t+h*1.18,z:c}),e.neon.box(.03,.03,.03,16726843,{x:a,y:t+h*1.18+.25,z:c});for(let d=0;d<Math.round(h*7);d++)e.win.box(l+.006,.035,l+.006,16773320,{x:a,y:t+.08+d*(h-.1)/Math.round(h*7),z:c})}return e.height=2.2,e},phare(n){let e=bt();return e.body.cyl(.16,.18,.06,8,z.offw),e.body.add(new Kt(.075,.12,.9,10,6).translate(0,.45,0),(t,i)=>Math.floor(i/.15)%2?z.red:z.white,{y:.06}),e.body.cyl(.12,.12,.03,10,z.dark,{y:.96}),e.win.cyl(.07,.07,.1,8,16773808,{y:.99}),e.body.cone(.09,.08,8,z.red,{y:1.09}),Mh(e,.3,.15,.4,n),e.height=1.2,e},dome(n){let e=bt(),t=kt(e),i=new Dn(.6,1);return e.body.add(i,(s,r,o,a)=>r<.02?z.white:a%3?11068142:14086904,{y:t-.12,sy:.85}),e.win.ball(.3,10481919,{y:t+.05,sy:.6}),e.body.cyl(.62,.62,.06,12,z.white,{y:t}),e.body.add(new Jn(.66,.035,6,32,Math.PI*1.2),z.white,{y:t+.04,rx:0,rz:0,ry:.4}),e.body.add(new Jn(.72,.02,5,32),15133424,{y:t+.03,rx:Math.PI/2}),e.height=.6,e},antennes(n){let e=bt(),t=kt(e);for(let[i,s,r]of[[-.3,-.15,1],[.32,.05,.85],[-.02,.42,.7]]){e.body.cyl(.04,.06,.22*r,6,z.offw,{x:i,y:t,z:s});let o=[[0,0],[.1,.012],[.2,.05],[.28,.12],[.27,.135],[.19,.07],[.09,.03],[0,.02]].map(([c,l])=>[c*r,l*r]),a=n()*6;e.body.lathe(o,16,(c,l,h,u)=>{let d=Math.floor(u/2)%7,f=Math.floor(u/14);return d<=3?(f+d)%2?9067062:6175780:u%2?z.white:15659252},{x:i,y:t+.2*r,z:s,rx:.65,ry:a}),e.body.add(new Jn(.28*r,.012*r,4,20).rotateX(Math.PI/2).translate(0,.128*r,0),8015408,{x:i,y:t+.2*r,z:s,rx:.65,ry:a});for(let c=0;c<6;c++){let l=c/6*Math.PI*2;e.body.add(new Di(.006*r,.006*r,.26*r).translate(0,.07*r,.13*r).rotateY(l),7226408,{x:i,y:t+.2*r,z:s,rx:.65,ry:a})}e.body.cyl(.09*r,.1*r,.03*r,10,9071178,{x:i,y:t+.17*r,z:s});for(let c of[-1,1]){let l=Et(c*.2*r,0,a);e.body.seg([i+l.x,t+.18*r,s+l.z],[i+l.x*1.2,t+.3*r,s+l.z*1.2],.012*r,7230008)}for(let c=0;c<8;c++){let l=c/8*Math.PI*2,h=Et(Math.cos(l)*.22*r,Math.sin(l)*.22*r,a);e.body.seg([i,t+.2*r,s],[i+h.x,t+.24*r,s+h.z],.006*r,7230008)}}return e.height=.6,e},meteo(n){let e=bt(),t=kt(e);e.body.box(.3,.2,.25,z.white,{x:-.2,y:t,z:.1}),e.body.roof(.33,.28,.08,z.roofB,{x:-.2,y:t+.2,z:.1}),e.body.cyl(.012,.016,.85,5,z.grey,{x:.3,y:t,z:-.1}),e.body.ball(.16,z.white,{x:.1,y:t+.3,z:-.42},1),e.body.cyl(.06,.08,.16,6,z.offw,{x:.1,y:t,z:-.42}),e.neon.box(.03,.03,.03,16726843,{x:.3,y:t+.86,z:-.1});let i=new Je;for(let s=0;s<3;s++){let r=s*Math.PI*2/3;i.box(.14,.008,.008,z.grey,{x:Math.cos(r)*.07,z:Math.sin(r)*.07,ry:-r}),i.ball(.025,z.orange,{x:Math.cos(r)*.14,z:Math.sin(r)*.14})}return e.parts.push({id:"anemo",geo:i.build(),pivot:[.3,t+.85,-.1],axis:"y",speed:"wind"}),xn(e,.3,.2,.25,t,2,1,{x:-.2,z:.1}),e.height=.9,e},fusee(n){let e=bt(),t=kt(e);return e.body.hexp(.5,.08,9275798,{y:t}),e.neon.hexRing(.5,.46,t+.081,z.orange),e.body.box(.26,.2,.26,5130840,{x:.42,y:t,z:-.42}),e.body.box(.26,.2,.26,5130840,{x:.42,y:t,z:.42}),e.body.hexp(.3,.02,13134394,{y:t+.08}),e.height=2.5,e.rocket=!0,e},centrale(n){let e=bt(),t=kt(e),i=[[.3,0],[.24,.3],[.18,.62],[.2,.9],[.205,.92]];for(let[s,r]of[[-.3,-.22],[.12,-.36]]){e.body.add(new fr(i.map(([o,a])=>new ae(o,a)),20,0,Math.PI*2).translate(0,0,0),(o,a,c)=>{let l=o-s,h=c-r,u=Math.atan2(h,l)/(Math.PI*2);return a-t>.6&&a-t<.86?((u*10+(a-t)*9)%1+1)%1<.5?z.orange:z.white:a-t>.86?14275788:z.white},{x:s,y:t,z:r});for(let o=0;o<10;o++){let a=o/10*Math.PI*2;e.body.box(.025,.05,.025,13222840,{x:s+Math.cos(a)*.29,y:t,z:r+Math.sin(a)*.29})}e.emitters.push({x:s,y:t+.95,z:r,type:"steam",rate:7})}return e.body.box(.42,.28,.3,z.offw,{x:.18,y:t,z:.25}),e.roofs.push({x:.1,y:t+.28,z:.25,w:.3,d:.26,ry:0}),e.body.box(.44,.03,.32,z.orange,{x:.18,y:t+.2,z:.25}),e.body.cyl(.05,.06,.75,8,(s,r)=>r>.55?z.red:z.white,{x:.38,y:t,z:.32}),e.emitters.push({x:.38,y:t+.78,z:.32,type:"smoke",rate:3}),e.body.cyl(.14,.14,.18,10,z.steel,{x:-.25,y:t,z:.35}),e.body.ball(.14,z.white,{x:-.25,y:t+.18,z:.35}),xn(e,.42,.28,.3,t,4,2,{x:.18,z:.25}),e.height=1,e},eolienne(n){let e=bt();e.body.cyl(.07,.09,.05,8,z.offw),e.body.add(new Kt(.022,.045,1.45,10).translate(0,.725,0),(i,s)=>s>.12&&s<.24?z.red:z.white,{y:.05}),e.body.box(.07,.07,.17,z.white,{y:1.47,z:.02}),e.neon.box(.025,.025,.025,16726843,{y:1.55});let t=new Je;t.ball(.04,z.white);for(let i=0;i<3;i++){let s=i*Math.PI*2/3;t.add(new Di(.045,.62,.012).translate(0,.33,0),(r,o,a)=>Math.hypot(r,o)>.55?z.red:z.white,{rz:s})}return e.parts.push({id:"rotor",geo:t.build(),pivot:[0,1.5,.12],axis:"z",speed:"windfast"}),e.height=1.7,e},solaire(n){let e=bt(),t=kt(e);if(ei.plots==="herbe"){for(let s=-2;s<=2;s++)for(let r=-3;r<=3;r++){let o=r*.2+(s%2?.1:0),a=s*.24;Math.abs(a)>.6||Math.abs(o)>.78-Math.abs(a)*.577||(e.body.box(.012,.06,.012,z.grey,{x:o,y:0,z:a}),e.body.box(.19,.012,.15,15265010,{x:o,y:.07,z:a,rx:-.35}),e.body.box(.17,.006,.13,5213928,{x:o,y:.079,z:a+.003,rx:-.35}),e.neon.box(.17,.002,.004,10275071,{x:o,y:.084,z:a-.02,rx:-.35}))}return e.height=.2,e.panelGlow=!0,e.grassField=!0,e}let i=[[0,0],[.42,.24],[-.42,.24],[0,-.48],[.42,-.24],[-.42,-.24],[0,.48]];for(let[s,r]of i)e.body.cyl(.02,.03,.1,6,z.grey,{x:s,y:t,z:r}),e.body.hexp(.245,.03,z.orange,{x:s,y:t+.1,z:r,rx:-.18}),e.body.hexp(.215,.012,1847178,{x:s,y:t+.128,z:r,rx:-.18}),e.neon.hexp(.19,.006,4160511,{x:s,y:t+.141,z:r,rx:-.18});return e.height=.25,e.panelGlow=!0,e},reacteur(n){let e=bt(),t=kt(e);e.body.cyl(.4,.42,.05,20,15786726,{y:t}),e.body.cyl(.34,.36,.17,20,14703220,{y:t+.05});for(let i=0;i<12;i++){let s=i/12*Math.PI*2;e.body.box(.035,.15,.02,13124702,{x:Math.cos(s)*.35,y:t+.06,z:Math.sin(s)*.35,ry:-s})}e.body.cyl(.37,.37,.035,20,16183024,{y:t+.21}),e.body.lathe([[.33,0],[.3,.08],[.22,.15],[.1,.19],[0,.2]],20,(i,s,r,o)=>o%2?14043498:15296127,{y:t+.245}),e.body.cyl(.075,.09,.04,12,16183024,{y:t+.43}),e.neon.cyl(.055,.055,.03,12,16766704,{y:t+.47});for(let i=0;i<8;i++){let s=i*Math.PI/4;e.neon.box(.026,.026,.026,16751318,{x:Math.cos(s)*.36,y:t+.225,z:Math.sin(s)*.36})}for(let i=0;i<16;i++){let s=i/16*Math.PI*2+.2;e.body.ball(.012,10105928,{x:Math.cos(s)*.27,y:t+.33,z:Math.sin(s)*.27})}return e.height=.6,e},geothermie(n){let e=bt(),t=kt(e);e.body.box(.5,.2,.3,z.offw,{y:t,z:.2}),e.body.box(.52,.03,.32,z.teal,{y:t+.2,z:.2});for(let i of[-.25,.25])e.body.cyl(.1,.12,.45,10,z.steel,{x:i,y:t,z:-.3}),e.emitters.push({x:i,y:t+.48,z:-.3,type:"steam",rate:5});return e.body.add(new Kt(.03,.03,.5,6).rotateZ(Math.PI/2),z.grey,{y:t+.32,z:-.3}),xn(e,.5,.2,.3,t,4,1,{z:.2}),e.height=.6,e},raffinerie(n){let e=bt(),t=kt(e);for(let[i,s,r]of[[-.35,-.2,.9],[-.15,-.35,1.1],[.05,-.2,.75]])e.body.cyl(.07,.08,r,8,(o,a)=>Math.floor(a*6)%3===0?14146014:z.steel,{x:i,y:t,z:s}),e.body.cyl(.09,.09,.02,8,z.dark,{x:i,y:t+r*.6,z:s});for(let[i,s]of[[.3,.3],[-.05,.38],[.35,-.12]])e.body.cyl(.14,.14,.16,12,z.white,{x:i,y:t,z:s}),e.body.cyl(.145,.145,.02,12,z.orange,{x:i,y:t+.12,z:s});return e.body.add(new Kt(.025,.025,.7,6).rotateZ(Math.PI/2),z.grey,{x:-.05,y:t+.45,z:-.25}),e.body.add(new Kt(.025,.025,.6,6).rotateX(Math.PI/2),z.grey,{x:.15,y:t+.3,z:.05}),e.body.cyl(.02,.03,1.3,5,z.dark,{x:.45,y:t,z:.05}),e.neon.cone(.05,.12,6,16752704,{x:.45,y:t+1.3,z:.05}),e.emitters.push({x:.45,y:t+1.42,z:.05,type:"dark",rate:3},{x:-.15,y:t+1.12,z:-.35,type:"steam",rate:2}),e.height=1.3,e},usine(n){let e=bt(),t=kt(e),i=n.pick([z.blue,4882384,z.offw]);e.body.box(.6,.22,.42,i,{y:t,z:.05}),e.body.box(.14,.15,.012,9080729,{x:-.12,y:t,z:.265});for(let s=0;s<5;s++)e.body.box(.14,.004,.014,6975352,{x:-.12,y:t+.02+s*.03,z:.268});for(let s=0;s<4;s++)e.body.roof(.15,.44,.1,s%2?z.white:14080998,{x:-.225+s*.15,y:t+.22,z:.05,ry:Math.PI/2});e.body.cyl(.06,.07,.85,8,(s,r)=>Math.floor(r/.14)%2?z.red:z.white,{x:.35,y:t,z:-.32}),e.emitters.push({x:.35,y:t+.88,z:-.32,type:"smoke",rate:5});for(let s of[-.35,-.12])e.body.cyl(.1,.1,.22,10,7314408,{x:s,y:t,z:-.35}),e.body.ball(.1,10337522,{x:s,y:t+.22,z:-.35,sy:.5});return xn(e,.6,.22,.42,t,5,1,{z:.05}),e.height=.9,e},mine(n){let e=bt(),t=kt(e);e.body.hexp(.62,.02,9076080,{y:t});for(let[i,s,r,o]of[[-.3,-.32,.2,9405560],[-.46,-.16,.14,8023910],[-.14,-.44,.15,8747630],[-.36,-.5,.12,8023910],[-.5,-.36,.11,9405560]])e.body.add(new In(r),o,{x:i,y:t+r*.45,z:s,sy:.85,ry:n()*3});for(let i=0;i<7;i++){let s=n()*6.28,r=n()*.18,o=.5+n()*.7;e.body.add(new lo(.06),n()<.6?15771856:16183551,{x:-.32+Math.cos(s)*r,y:t+.2+n()*.06,z:-.32+Math.sin(s)*r,sy:2.2*o,s:o,rx:(n()-.5)*.7,rz:(n()-.5)*.7})}return e.neon.ball(.035,16751318,{x:-.3,y:t+.28,z:-.3}),e.body.box(.11,.1,.08,1972770,{x:-.17,y:t,z:-.17,ry:-.78}),e.body.box(.24,.16,.2,z.yellow,{x:.42,y:t,z:.3}),e.body.box(.26,.02,.22,4012612,{x:.42,y:t+.16,z:.3}),e.roofs.push({x:.42,y:t+.18,z:.3,w:.24,d:.2,ry:0,small:!0}),xn(e,.24,.16,.2,t,2,1,{x:.42,z:.3}),e.height=.6,e},champ(n){let e=bt();e.body.hexp(.86,.015,9071162);for(let t=-5;t<=5;t++){let i=t*.17,s=Math.max(0,(.84-Math.abs(i)*.577)*.96);s<.05||e.body.box(s*2,.012,.06,723e4,{y:.015,z:i})}return e.height=.3,e.flat=!0,e},pivot(n){let e=bt();for(let i=7;i>=1;i--)e.body.cyl(i*.118,i*.118,.03+(7-i)*.003,28,i%2?15043116:16166226);e.body.hexp(.86,.012,9416266),e.body.cyl(.04,.05,.14,6,z.steel,{y:.03});let t=new Je;t.box(.8,.02,.025,z.steel,{x:.4,y:.1});for(let i=1;i<=4;i++)t.box(.02,.1,.02,z.grey,{x:i*.2,y:0}),t.cyl(.03,.03,.02,6,z.dark,{x:i*.2,rx:Math.PI/2,z:0});return e.parts.push({id:"arm",geo:t.build(),pivot:[0,.03,0],axis:"y",speed:.25}),e.height=.15,e.flat=!0,e},verger(n){let e=bt();e.body.hexp(.86,.01,8233539);for(let t=-2;t<=2;t++)for(let i=-2;i<=2;i++){let s=i*.28+(t%2?.14:0),r=t*.26;if(!(Math.hypot(s,r)>.7)){e.body.cyl(.015,.02,.1,4,z.wood,{x:s,z:r}),e.body.ball(.1,n()<.5?6266426:7319102,{x:s,y:.17,z:r});for(let o=0;o<3;o++)e.body.ball(.025,14826299,{x:s+(n()-.5)*.14,y:.17+(n()-.3)*.1,z:r+(n()-.5)*.14})}}return e.height=.3,e.flat=!0,e},serre(n){let e=bt(),t=kt(e);for(let i of[-.2,.16]){e.body.box(.63,.015,.31,14209736,{x:-.08,y:t,z:i}),e.body.box(.62,.1,.3,13627108,{x:-.08,y:t,z:i}),e.body.roof(.63,.31,.09,14874352,{x:-.08,y:t+.1,z:i}),e.win.box(.6,.06,.304,12946687,{x:-.08,y:t+.025,z:i});for(let s=0;s<=6;s++){let r=-.39+s*.62/6;e.body.box(.008,.1,.308,16053492,{x:r,y:t,z:i});for(let o of[-1,1])e.body.seg([r,t+.1,i+o*.155],[r,t+.192,i],.004,16053492)}e.body.box(.64,.008,.012,16053492,{x:-.08,y:t+.188,z:i}),e.body.box(.63,.008,.31,16053492,{x:-.08,y:t+.096,z:i}),e.body.box(.006,.075,.07,8358550,{x:.233,y:t,z:i});for(let s=0;s<3;s++)e.body.box(.05,.004,.06,12574954,{x:-.3+s*.22,y:t+.165,z:i+.07,rx:.55})}return e.body.box(.2,.14,.22,z.white,{x:.5,y:t,z:-.22}),e.body.box(.21,.025,.23,z.teal,{x:.5,y:t+.115,z:-.22}),e.roofs.push({x:.5,y:t+.14,z:-.22,w:.2,d:.22,ry:0,small:!0}),xn(e,.2,.14,.22,t,2,1,{x:.5,z:-.22}),e.height=.3,e},ferme(n){let e=bt(),t=kt(e);return e.body.box(.36,.22,.26,13123631,{x:-.1,y:t,z:.1}),e.body.roof(.4,.3,.13,7027250,{x:-.1,y:t+.22,z:.1}),e.body.box(.12,.14,.01,z.white,{x:-.1,y:t,z:.235}),e.body.cyl(.08,.08,.42,10,z.steel,{x:.32,y:t,z:-.15}),e.body.ball(.08,z.steel,{x:.32,y:t+.42,z:-.15,sy:.6}),Mh(e,.25,.35,.3,n,t),e.height=.5,e},port(n){let e=bt(),t=kt(e);e.body.box(1.2,.012,.86,14077116,{y:t,z:-.12}),e.body.box(1,.08,.6,14274754,{y:-.04,z:.55});for(let s=0;s<10;s++)e.body.box(.05,.004,.02,s%2?2762544:z.yellow,{x:-.45+s*.1,y:.04,z:.84});let i=[14172986,3829720,15904819,4171883,15759918,15262424,9064368];for(let s=0;s<3;s++)for(let r=0;r<6;r++){let o=-.42+r*.168,a=-.34+s*.19,c=n.int(1,4);for(let l=0;l<c;l++){let h=n.pick(i);e.body.box(.15,.066,.07,h,{x:o,y:t+.012+l*.068,z:a}),e.body.box(.004,.056,.06,3814976,{x:o+.076,y:t+.017+l*.068,z:a})}}return e.height=1,e},chimie(n){let e=bt(),t=kt(e);for(let[s,r,o,a]of[[-.35,-.3,.13,.32],[-.05,-.38,.11,.26],[-.38,.05,.12,.28]])e.body.cyl(o,o,a,12,z.white,{x:s,y:t,z:r}),e.body.ball(o,15265010,{x:s,y:t+a,z:r,sy:.45}),e.body.cyl(o+.005,o+.005,.025,12,z.teal,{x:s,y:t+a*.7,z:r});for(let[s,r,o]of[[.25,-.25,.95],[.4,0,.7]]){e.body.cyl(.05,.06,o,8,(a,c)=>Math.floor(c*7)%3===0?14080480:z.steel,{x:s,y:t,z:r});for(let a=1;a<4;a++)e.body.cyl(.075,.075,.015,8,z.dark,{x:s,y:t+o*a/4,z:r})}let i=(s,r,o,a,c,l=13222840)=>{let h=Math.hypot(o-s,a-r);e.body.add(new Kt(.018,.018,h,6).rotateZ(Math.PI/2),l,{x:(s+o)/2,y:t+c,z:(r+a)/2,ry:-Math.atan2(a-r,o-s)})};return i(-.35,-.3,.25,-.25,.2),i(-.05,-.38,.4,0,.14,z.orange),i(-.38,.05,.25,-.25,.3),i(.25,-.25,.4,0,.5,z.teal),e.body.box(.42,.18,.26,z.offw,{x:.1,y:t,z:.4}),e.body.box(.44,.025,.28,z.orange,{x:.1,y:t+.18,z:.4}),xn(e,.42,.18,.26,t,4,1,{x:.1,z:.4}),e.neon.box(.03,.03,.03,16726843,{x:.25,y:t+.97,z:-.25}),e.emitters.push({x:.25,y:t+.97,z:-.25,type:"steam",rate:3},{x:.4,y:t+.72,z:0,type:"smoke",rate:2}),e.height=1,e},labo(n){let e=bt(),t=kt(e);e.body.box(.62,.22,.3,z.white,{y:t,z:-.18}),e.roofs.push({x:-.28,y:t+.3,z:.2,w:.26,d:.26,ry:0,small:!0}),e.body.box(.26,.3,.26,15659766,{x:-.28,y:t,z:.2}),e.body.cyl(.2,.2,.2,6,11068142,{x:.2,y:t,z:.25}),e.body.cone(.2,.12,6,14086904,{x:.2,y:t+.2,z:.25}),e.win.cyl(.16,.16,.16,6,10481919,{x:.2,y:t+.02,z:.25});for(let i=0;i<4;i++)e.body.box(.12,.012,.2,z.panel,{x:-.22+i*.15,y:t+.235,z:-.18,rz:.15});return e.body.cyl(.008,.01,.35,4,z.grey,{x:-.28,y:t+.3,z:.2}),e.neon.box(.025,.025,.025,7336191,{x:-.28,y:t+.66,z:.2}),xn(e,.62,.22,.3,t,6,2,{z:-.18}),xn(e,.26,.3,.26,t,2,3,{x:-.28,z:.2}),e.height=.7,e},gratteciel(n){let e=bt(),t=kt(e),i=[[0,0,.24,2.6],[.33,.12,.18,1.7],[-.32,.16,.2,2],[.08,.4,.16,1.3],[-.1,-.36,.2,1.9],[.34,-.26,.15,1.1],[-.38,-.22,.14,1.2]];for(let[s,r,o,a]of i){let c=a*(.85+n()*.3),h=n()<.55?n.pick([12376298,13624302,11127008]):n.pick([z.white,15527666]);e.body.box(o,c,o,h,{x:s,y:t,z:r}),n()<.6?(e.body.box(o*.7,c*.15,o*.7,h,{x:s,y:t+c,z:r}),e.roofs.push({x:s,y:t+c*1.15,z:r,w:o*.7,d:o*.7,ry:0,small:!0})):e.roofs.push({x:s,y:t+c,z:r,w:o,d:o,ry:0,small:!0});for(let[d,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.body.box(.012,c,.012,15265524,{x:s+d*o/2,y:t,z:r+f*o/2});let u=Math.round(c*8);for(let d=0;d<u;d++)e.win.box(o+.006,.03,o+.006,16773320,{x:s,y:t+.06+d*(c-.08)/u,z:r});c>2&&(e.body.cyl(.006,.01,.35,4,z.grey,{x:s,y:t+c*1.15,z:r}),e.neon.box(.03,.03,.03,16726843,{x:s,y:t+c*1.15+.35,z:r}))}return e.height=3,e},pylone(){let n=bt(),e=1.15,t=3814456;for(let[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.body.box(.018,e,.018,t,{x:i*.07,z:s*.07,rx:-s*.055,rz:i*.055});for(let i=1;i<5;i++)n.body.box(.12-i*.018,.012,.12-i*.018,t,{y:i*e/5});return n.body.box(.5,.02,.025,t,{y:e*.82}),n.body.box(.36,.02,.025,t,{y:e*.98}),n.body.cone(.02,.1,4,t,{y:e}),n.height=e,n}},Mt=9343644,Ve=4012612,Ot=10119746,sn=16773312;function qt(n,e,t,i=0,s=.22){n.body.cyl(.006,.009,s,4,15262956,{x:e,y:i,z:t}),n.body.box(.05,.01,.016,15262956,{x:e+.02,y:i+s,z:t}),n.win.box(.03,.008,.014,sn,{x:e+.035,y:i+s-.008,z:t})}function Ar(n,e,t,i,s=1,r=0){n.body.box(.05*s,.045*s,.05*s,Ot,{x:e,y:i,z:t,ry:r}),n.body.box(.052*s,.006,.052*s,8016434,{x:e,y:i+.022*s,z:t,ry:r})}function wc(n,e,t,i,s){for(let r=0;r<3;r++)n.body.cyl(.016,.016,.045,6,s.pick([3829720,14172986,15904819,7313994]),{x:e+r%2*.034,y:i,z:t+(r>1?.03:0)})}function Qo(n,e,t,i,s,r){let o=r.pick([14700602,3829720,15921386,15904819,4171883,3091254]);n.body.box(.06,.022,.11,o,{x:e,y:i+.008,z:t,ry:s}),n.body.box(.054,.02,.055,3093574,{x:e,y:i+.03,z:t,ry:s})}function Ds(n,e,t,i,s){n.body.cyl(.006,.009,.06,4,8016438,{x:e,y:i,z:t});let r=s.pick([8368700,10797631,7117882,12897352]);n.body.ball(.045,r,{x:e,y:i+.09,z:t},1),n.body.ball(.03,r,{x:e+.025,y:i+.075,z:t+.015},1)}function Th(n,e,t,i,s,r){let o=Math.hypot(i-e,s-t);n.body.box(o,.04,.035,6199866,{x:(e+i)/2,y:r,z:(t+s)/2,ry:-Math.atan2(s-t,i-e)})}function Ls(n,e,t){let i=(r,o)=>{let a=Et(r,o,e.ry);return[e.x+a.x,e.z+a.z]},s=e.small?2:3;for(let r=0;r<s;r++){let[o,a]=i((t()-.5)*e.w*.6,(t()-.5)*e.d*.6),c=t();if(c<.45)n.body.box(.05,.03,.04,13159636,{x:o,y:e.y,z:a,ry:e.ry}),n.body.cyl(.014,.014,.004,8,Ve,{x:o,y:e.y+.03,z:a});else if(c<.7)n.body.cyl(.008,.008,.05,5,Mt,{x:o,y:e.y,z:a}),n.body.cyl(.014,.008,.012,5,Mt,{x:o,y:e.y+.05,z:a});else if(c<.85&&!e.small){for(let[l,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.body.box(.004,.04,.004,Ve,{x:o+l*.018,y:e.y,z:a+h*.018});n.body.cyl(.026,.026,.05,8,10123866,{x:o,y:e.y+.04,z:a})}else n.body.box(.07,.006,.05,z.panel,{x:o,y:e.y+.012,z:a,ry:e.ry,rx:.3})}if(t()<.5){let[r,o]=i(e.w*.3,-e.d*.3);n.body.cyl(.003,.004,.12,3,Mt,{x:r,y:e.y,z:o})}}function On(n,e,t,i,s,r,o=14,a=.035){let c=[];for(let l=0;l<=o;l++){let h=l/o*Math.PI*2;c.push([e+Math.cos(h)*s,t+a,i+Math.sin(h)*s])}for(let l=0;l<o;l++)n.seg(c[l],c[l+1],.003,r),n.seg([c[l][0],t,c[l][2]],c[l],.0025,r)}function yn(n,e,t,i,s,r,o=Mt){let a=Et(.012,0,r);n.seg([e-a.x,i,t-a.z],[e-a.x,s,t-a.z],.0025,o),n.seg([e+a.x,i,t+a.z],[e+a.x,s,t+a.z],.0025,o);for(let c=i+.03;c<s;c+=.035)n.seg([e-a.x,c,t-a.z],[e+a.x,c,t+a.z],.0018,o)}function Er(n,e,t,i=15262422,s=0,r=.045){for(let o=0;o<6;o++){if(o===s)continue;let a=Math.PI/3*o-Math.PI/6,c=a+Math.PI/3,l=[Math.cos(a)*e,t,Math.sin(a)*e],h=[Math.cos(c)*e,t,Math.sin(c)*e];n.seg([l[0],t+r,l[2]],[h[0],t+r,h[2]],.003,i),n.seg([l[0],t+r*.5,l[2]],[h[0],t+r*.5,h[2]],.0025,i);for(let u=0;u<=4;u++){let d=u/4;n.seg([l[0]+(h[0]-l[0])*d,t,l[2]+(h[2]-l[2])*d],[l[0]+(h[0]-l[0])*d,t+r+.006,l[2]+(h[2]-l[2])*d],.004,i)}}}function td(n,e,t,i,s,r=3){for(let o=0;o<=r;o++){let a=Et((o-r/2)*.08,0,s);n.body.box(.006,.002,.1,15789284,{x:e+a.x,y:i+.001,z:t+a.z,ry:s})}}var id={maisons(n,e){qt(n,.62,-.06,.035),qt(n,-.6,.02,.035),Qo(n,.26,.6,.035,.4,e),e()<.6&&Qo(n,-.42,-.58,.035,-.9,e),Ds(n,-.62,.34,.035,e),Ds(n,.6,.4,.035,e),e()<.5&&Ds(n,-.15,-.66,.035,e),Th(n,-.5,.48,-.2,.66,.035),Th(n,.45,-.52,.66,-.2,.035),n.body.box(.5,.003,.05,13617340,{x:.1,y:.035+.001,z:.2,ry:.3})},immeubles(n,e){for(let i of n.roofs)Ls(n,i,e);td(n,.42,-.42,.035,.5,3),Qo(n,.38,-.44,.035,.5,e),Qo(n,.5,-.36,.035,.5,e),qt(n,-.6,.3,.035),qt(n,.6,.35,.035),Ds(n,-.55,-.45,.035,e),Ds(n,.32,.62,.035,e)},tours(n,e){for(let s of n.roofs)Ls(n,s,e);let i=n.roofs.reduce((s,r)=>r.y>s.y?r:s,n.roofs[0]);i&&(n.body.cyl(.07,.07,.006,12,5920356,{x:i.x,y:i.y,z:i.z}),n.neon.hexRing(.07,.064,i.y+.007,16765530,{x:i.x,z:i.z})),qt(n,.62,.1,.035),qt(n,-.62,-.1,.035),Ds(n,.05,.66,.035,e),Ds(n,-.1,-.66,.035,e)},gratteciel(n,e){for(let t of n.roofs)Ls(n,t,e)},labo(n,e){for(let i of n.roofs)Ls(n,i,e);td(n,.45,.55,.035,-.5,2),Qo(n,.42,.55,.035,-.5,e),qt(n,-.6,-.45,.035),qt(n,.62,-.4,.035)},centrale(n,e){for(let i of n.roofs)Ls(n,i,e);n.body.pipe([[-.3,.035+.18,-.22],[-.05,.035+.18,.02],[.05,.035+.18,.12]],.018,13222840),n.body.pipe([[.12,.035+.14,-.36],[.12,.035+.14,.12]],.016,z.orange);for(let[i,s]of[[-.3,-.22],[.12,-.36]])On(n.body,i,.035+.91,s,.21,Ve,16,.03),yn(n.body,i+.26,s,.035,.035+.3,Math.PI/2);yn(n.body,.38,.385,.035,.035+.72,0);for(let i=0;i<3;i++){let s=-.5+i*.1,r=.12;n.body.box(.06,.06,.07,6975096,{x:s,y:.035,z:r});for(let o=0;o<3;o++)n.body.cyl(.006,.006,.04,5,15262422,{x:s-.02+o*.02,y:.035+.06,z:r})}Er(n.body,.8,.035,12106950,2,.05)},eolienne(n,e){n.body.box(.04,.05,.004,9080729,{y:.05,z:.045}),n.body.box(.08,.06,.06,13949150,{x:.16,z:.05}),n.body.box(.09,.006,.07,9080729,{x:.16,y:.06,z:.05})},solaire(n,e){if(n.grassField){n.body.box(.08,.07,.05,13949150,{x:.68,y:0,z:.1}),n.neon.box(.012,.012,.004,5963658,{x:.68,y:.055,z:.126});return}let i=[[0,0],[.42,.24],[-.42,.24],[0,-.48],[.42,-.24],[-.42,-.24],[0,.48]];for(let[s,r]of i)for(let o=-2;o<=2;o++)n.body.box(.36,.004,.006,1714794,{x:s,y:.035+.13+o*.012,z:r+o*.07,rx:-.18}),n.body.box(.006,.004,.36,1714794,{x:s+o*.07,y:.035+.13,z:r,rx:-.18});n.body.box(.08,.07,.05,13949150,{x:.68,y:.035,z:0}),n.neon.box(.012,.012,.004,5963658,{x:.68,y:.035+.055,z:.026}),Er(n.body,.82,.035,12106950,0,.04)},reacteur(n,e){for(let i=0;i<4;i++){let s=i*Math.PI/2+.4;n.body.box(.05,.12,.05,15984362,{x:Math.cos(s)*.44,y:.035,z:Math.sin(s)*.44}),n.body.box(.054,.012,.054,14043498,{x:Math.cos(s)*.44,y:.035+.1,z:Math.sin(s)*.44})}On(n.body,0,.035+.22,0,.32,15984362,18,.03),n.body.pipe([[.38,.035+.05,.38],[.3,.035+.05,.2],[.3,.035+.12,.2]],.014,z.steel),qt(n,-.6,.3,.035),qt(n,.6,-.35,.035)},geothermie(n,e){for(let i of[-.25,.25])yn(n.body,i+.13,-.3,.035,.035+.45,Math.PI/2),On(n.body,i,.035+.45,-.3,.12,Ve,10,.025);n.body.pipe([[-.25,.035+.15,-.3],[-.25,.035+.15,.04],[0,.035+.15,.04],[0,.035+.2,.04]],.02,13222840),n.body.pipe([[.25,.035+.1,-.3],[.25,.035+.1,.04]],.02,z.orange);for(let i=0;i<3;i++)n.body.cyl(.02,.02,.015,6,14172986,{x:-.25,y:.035+.13+i*0,z:-.18+i*.08});qt(n,.6,.4,.035)},raffinerie(n,e){for(let[i,s,r]of[[-.35,-.2,.9],[-.15,-.35,1.1],[.05,-.2,.75]]){for(let o of[.35,.7])On(n.body,i,.035+r*o,s,.11,z.orange,10,.025);yn(n.body,i+.085,s,.035,.035+r*.95,Math.PI/2,z.orange)}n.body.truss([-.45,.035+.3,.12],[.45,.035+.3,.12],.07,Ve,.005);for(let[i,s]of[[-.02,13222840],[.02,z.yellow],[0,z.teal]])n.body.seg([-.45,.035+.345,.12+i],[.45,.035+.345,.12+i],.011,s,6);for(let[i,s]of[[.3,.3],[-.05,.38],[.35,-.12]])yn(n.body,i+.14,s,.035,.035+.16,Math.PI/2),On(n.body,i,.035+.16,s,.13,Ve,12,.02);Er(n.body,.82,.035,12106950,3,.05)},usine(n,e){for(let i=0;i<3;i++)n.body.cyl(.018,.018,.04,6,Mt,{x:-.2+i*.15,y:.035+.3,z:.18}),n.body.cyl(.026,.018,.012,6,Ve,{x:-.2+i*.15,y:.035+.34,z:.18});n.body.pipe([[-.35,.035+.18,-.35],[-.35,.035+.18,-.18],[-.2,.035+.18,-.18]],.015,13222840),n.body.pipe([[-.12,.035+.12,-.35],[-.12,.035+.12,-.17]],.015,z.orange),yn(n.body,.35,-.258,.035,.035+.8,0);for(let i=0;i<4;i++)Ar(n,.18+i%2*.06,.38+Math.floor(i/2)*.06,.035,1,.2);wc(n,.42,.32,.035,e),n.body.box(.08,.07,.16,15921386,{x:-.12,y:.035+.015,z:.42}),n.body.box(.08,.05,.06,14172986,{x:-.12,y:.035+.015,z:.54}),qt(n,.6,0,.035),qt(n,-.6,.1,.035)},mine(n,e){let i=n.body;for(let l of[-1,1]){let h=Et(l*.06,.045,-.78);i.box(.014,.11,.014,Ot,{x:-.17+h.x,y:.035,z:-.17+h.z})}{let l=Et(0,.045,-.78);i.box(.15,.016,.016,Ot,{x:-.17+l.x,y:.035+.105,z:-.17+l.z,ry:-.78}),n.win.box(.02,.012,.012,sn,{x:-.17+l.x,y:.035+.088,z:-.17+l.z})}let s=[-.12,-.12],r=[.2,.2],o=Math.hypot(r[0]-s[0],r[1]-s[1]),a=(r[0]-s[0])/o,c=(r[1]-s[1])/o;for(let l of[-1,1])i.seg([s[0]-c*l*.022,.035+.006,s[1]+a*l*.022],[r[0]-c*l*.022,.035+.006,r[1]+a*l*.022],.004,Mt);for(let l=0;l<=8;l++)i.box(.07,.004,.012,6965808,{x:s[0]+a*o*l/8,y:.035,z:s[1]+c*o*l/8,ry:Math.PI/4});for(let l of[.3,.55]){let h=s[0]+a*o*l,u=s[1]+c*o*l;i.box(.05,.03,.07,4012612,{x:h,y:.035+.012,z:u,ry:-Math.PI/4}),i.box(.04,.016,.06,15771856,{x:h,y:.035+.04,z:u,ry:-Math.PI/4})}for(let[l,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.seg([.12+l*.07,.035,-.42+h*.07],[.12,.035+.55,-.42],.006,Ve);i.truss([.12,.035+.05,-.42],[.12,.035+.5,-.42],.08,Ve,.004),i.cyl(.07,.07,.012,12,z.red,{x:.12,y:.035+.56,z:-.42,rx:Math.PI/2}),i.seg([.12,.035+.6,-.42],[-.2,.035+.22,-.3],.002,Ve);for(let[l,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.seg([.22+l*.05,.035,.22+h*.05],[.22+l*.05,.035+.14,.22+h*.05],.005,Mt);i.cyl(.075,.03,.09,8,12106950,{x:.22,y:.035+.1,z:.22}),i.cyl(.078,.078,.012,8,z.orange,{x:.22,y:.035+.185,z:.22}),i.truss([.24,.035+.05,.24],[.4,.035+.19,.3],.04,z.yellow,.003),i.seg([.24,.035+.07,.24],[.4,.035+.21,.3],.01,Ve);for(let l of n.roofs)Ls(n,l,e)},serre(n,e){for(let i of n.roofs)Ls(n,i,e);for(let[i,s]of[[.46,.1],[.57,.19]])n.body.cyl(.05,.05,.12,10,7314408,{x:i,y:.035,z:s}),n.body.ball(.05,10337522,{x:i,y:.035+.12,z:s,sy:.4}),n.body.cyl(.052,.052,.012,10,14080998,{x:i,y:.035+.08,z:s});n.body.pipe([[.46,.035+.03,.1],[.3,.035+.03,.1],[.3,.035+.03,.16],[.235,.035+.03,.16]],.008,z.steel),n.body.pipe([[.5,.035+.03,-.1],[.3,.035+.03,-.1],[.3,.035+.03,-.2],[.235,.035+.03,-.2]],.008,z.orange),wc(n,-.55,.42,.035,e),Ar(n,-.6,-.05,.035),Ar(n,-.6,.02,.035,.8,.3)},ferme(n,e){n.body.seg([-.16,.035,.236],[-.04,.035+.14,.236],.004,16777215),n.body.seg([-.04,.035,.236],[-.16,.035+.14,.236],.004,16777215);for(let i=0;i<4;i++)n.body.cyl(.035,.035,.06,8,14860890,{x:.35+i%2*.08,y:.035+.035,z:.15+Math.floor(i/2)*.08,rz:Math.PI/2});n.body.box(.07,.05,.1,14172986,{x:-.45,y:.035+.02,z:-.3}),n.body.box(.06,.05,.04,3817301,{x:-.45,y:.035+.07,z:-.33});for(let[i,s]of[[-.48,-.25],[-.48,-.36],[-.42,-.25],[-.42,-.36]])n.body.cyl(.022,.022,.016,8,Ve,{x:i,y:.035+.022,z:s,rz:Math.PI/2});Er(n.body,.82,.035,14207144,1,.045)},champ(n){Er(n.body,.85,.015,12098154,4,.04)},verger(n){Er(n.body,.85,.01,12098154,1,.04)},port(n,e){let i=n.body;[[-.3,3104712,0],[.3,14172986,.55]].forEach(([s,r,o])=>{for(let m of[-1,1]){for(let y of[.4,.66])i.box(.03,.62,.03,r,{x:s+m*.13,y:.035,z:y});i.seg([s+m*.13,.035+.02,.4],[s+m*.13,.035+.62*.5,.66],.006,r),i.seg([s+m*.13,.035+.02,.66],[s+m*.13,.035+.62*.5,.4],.006,r),i.box(.022,.022,.66-.4,r,{x:s+m*.13,y:.035+.62*.5,z:(.4+.66)/2}),i.box(.05,.02,.07,2762544,{x:s+m*.13,y:.035,z:.4}),i.box(.05,.02,.07,2762544,{x:s+m*.13,y:.035,z:.66}),i.seg([s+m*.13,.035+.62,.66],[s,.035+.62+.3,.66-.04],.008,r)}for(let m of[.4,.66])i.box(2*.13+.03,.03,.03,r,{x:s,y:.035+.62-.03,z:m});i.box(.16,.09,.2,z.white,{x:s,y:.035+.62,z:.4-.04}),i.box(.17,.012,.21,r,{x:s,y:.035+.62+.09,z:.4-.04}),n.win.box(.1,.03,.006,sn,{x:s,y:.035+.62+.03,z:.4+.062});let u=[s,.035+.62+.02,.66],d=[s,.035+.62+.02+Math.sin(o)*.6,.66+Math.cos(o)*.6],f=[s,.035+.62+.3,.66-.04];if(i.truss([s,.035+.62+.02,.4-.16],u,.08,z.yellow,.005),i.truss(u,d,.08,z.yellow,.005),i.seg(f,d,.003,Ve),i.seg(f,[(u[0]+d[0])/2,(u[1]+d[1])/2,(u[2]+d[2])/2],.003,Ve),i.seg(f,[s,.035+.62+.03,.4-.14],.003,Ve),n.neon.box(.02,.02,.02,16726843,{x:s,y:.035+.62+.3,z:.66-.04}),!o){i.box(.07,.035,.07,z.white,{x:s,y:.035+.62-.02,z:.98});for(let m of[-1,1])i.seg([s+m*.03,.035+.62-.02,.98],[s+m*.05,.035+.36,.98],.002,Ve);i.box(.13,.012,.05,z.yellow,{x:s,y:.035+.35,z:.98}),i.box(.15,.066,.07,4171883,{x:s,y:.035+.284,z:.98,ry:Math.PI/2})}});for(let s of[-1,1]){for(let r of[-.2,-.06])i.box(.025,.4,.025,z.yellow,{x:s*.56,y:.035,z:r});i.box(.03,.025,.2,z.yellow,{x:s*.56,y:.035+.4,z:-.13}),i.box(.045,.025,.22,2762544,{x:s*.56,y:.035,z:-.13})}i.truss([-.6,.035+.44,-.13],[.6,.035+.44,-.13],.09,z.yellow,.005),i.box(.08,.05,.1,z.white,{x:.12,y:.035+.37,z:-.13}),n.win.box(.06,.02,.006,sn,{x:.12,y:.035+.385,z:-.078});for(let s of[-1,1])i.seg([.12+s*.03,.035+.37,-.13],[.12+s*.04,.035+.3,-.13],.002,Ve);i.box(.13,.01,.05,z.orange,{x:.12,y:.035+.295,z:-.13}),[[.22,.12,0],[.16,.1,.12],[.1,.08,.22]].forEach(([s,r,o])=>{i.box(s,r,s*.8,z.white,{x:.52,y:.035+o,z:-.52}),n.win.box(s*.8,.025,.006,sn,{x:.52,y:.035+o+r*.5,z:-.52+s*.4+.003})}),i.cyl(.004,.006,.16,4,Mt,{x:.52,y:.035+.3,z:-.52}),n.neon.box(.02,.02,.02,16726843,{x:.52,y:.035+.46,z:-.52}),i.box(.3,.12,.18,5130840,{x:-.48,y:.035,z:-.54}),i.roof(.32,.2,.05,6973044,{x:-.48,y:.035+.12,z:-.54}),i.box(.08,.08,.006,12106950,{x:-.48,y:.035,z:-.447});for(let s=0;s<6;s++)i.cyl(.012,.014,.025,6,Ve,{x:-.45+s*.18,y:.04,z:.8});for(let s of[-.56,.56])i.cyl(.008,.01,.55,4,15262956,{x:s,y:.035,z:.28}),n.win.box(.06,.012,.06,sn,{x:s,y:.035+.55,z:.28})},phare(n,e){On(n.body,0,.99,0,.12,Ve,14,.035);for(let t=0;t<6;t++){let i=t*Math.PI/3;n.body.seg([Math.cos(i)*.07,.99,Math.sin(i)*.07],[Math.cos(i)*.07,1.09,Math.sin(i)*.07],.004,Ve)}n.body.box(.04,.07,.01,8014382,{y:.06,z:.118});for(let t of[.3,.55,.78])n.win.box(.02,.03,.01,sn,{y:t,z:.11-t*.035})},dome(n,e){for(let i=0;i<8;i++){let s=i*Math.PI/4,r=[];for(let o=0;o<=6;o++){let a=o/6*Math.PI/2;r.push([Math.cos(s)*Math.cos(a)*.6,.035-.12+Math.sin(a)*.51+.12*Math.cos(a)*0,Math.sin(s)*Math.cos(a)*.6])}for(let o=0;o<6;o++)r[o][1]>.035&&n.body.seg(r[o],r[o+1],.006,16053492)}n.body.box(.16,.12,.2,z.white,{y:.035,z:.62}),n.win.box(.1,.07,.01,10481919,{y:.035+.01,z:.72}),n.body.cyl(.08,.08,.12,10,z.white,{x:-.6,y:.035,z:-.25}),n.body.cyl(.08,.08,.12,10,z.white,{x:.6,y:.035,z:-.25}),qt(n,.55,.45,.035),qt(n,-.55,.45,.035)},antennes(n,e){for(let[i,s,r]of[[-.3,-.15,1],[.32,.05,.85],[-.02,.42,.7]]){let o=[i,.035+.2*r+.12*r,s];for(let a=0;a<3;a++){let c=a*2.1;n.body.seg([i+Math.cos(c)*.2*r,.035+.2*r+.08*r,s+Math.sin(c)*.2*r],[o[0],o[1]+.12*r,o[2]],.003,14212324)}n.body.cyl(.02*r,.012*r,.05*r,6,15265010,{x:o[0],y:o[1]+.1*r,z:o[2]}),n.body.truss([i,.035+.02,s],[i,.035+.2*r,s],.07*r,12106950,.004)}n.body.box(.2,.12,.14,z.white,{x:.4,y:.035,z:.45}),n.win.box(.12,.04,.01,sn,{x:.4,y:.035+.05,z:.52}),qt(n,-.62,.2,.035)},meteo(n,e){for(let[i,s]of[[.38,.32],[.48,.32],[.38,.42],[.48,.42]])n.body.seg([i,.035,s],[i,.035+.09,s],.004,z.white);n.body.box(.12,.08,.12,z.white,{x:.43,y:.035+.09,z:.37});for(let i=0;i<4;i++)n.body.box(.122,.004,.006,13685980,{x:.43,y:.035+.1+i*.018,z:.432});n.body.cyl(.015,.015,.08,8,Mt,{x:-.5,y:.035,z:-.3});for(let i of[.5,2.6,4.7])n.body.seg([.3+Math.cos(i)*.3,.035,-.1+Math.sin(i)*.3],[.3,.035+.6,-.1],.0015,12633292);n.body.box(.1,.006,.07,z.panel,{x:-.2,y:.035+.29,z:.1,rx:.4})},fusee(n,e){n.body.truss([-.2,.115,.34],[-.2,.115+2.2,.34],.16,9080729,.006),n.body.box(.2,.05,.2,6975096,{x:-.2,y:.115+2.2,z:.34}),n.neon.box(.025,.025,.025,16726843,{x:-.2,y:.115+2.27,z:.34});let i=[];for(let s=0;s<=8;s++){let r=s/8;i.push([-.2+.18*r,.115+2.05-Math.sin(r*Math.PI)*.12-r*.12,.34-.3*r])}n.body.pipe(i,.014,13137978);for(let s of[.8,1.4])n.body.truss([-.2,.115+s,.26],[-.08,.115+s,.1],.04,9080729,.003);n.body.box(.22,2,.24,4867668,{x:-.22,y:.115,z:-.36});for(let s=1;s<9;s++)n.body.box(.234,.012,.254,6183528,{x:-.22,y:.115+s*.22,z:-.36});for(let s=1;s<9;s++)n.win.box(.02,.05,.12,16773312,{x:-.105,y:.115+s*.22-.1,z:-.36});n.body.box(.06,.25,.06,4867668,{x:-.22,y:.115+2,z:-.36}),n.body.truss([-.11,.115+1.2,-.3],[-.06,.115+1.2,-.12],.04,6183528,.003),n.body.box(.12,.012,.6,2762544,{x:.12,y:.115-.074,z:0});for(let[s,r]of[[.62,-.1],[.68,.05],[.56,.05]])n.body.seg([s,.115-.08,r],[.62,.115+.35,0],.006,9080729);n.body.cyl(.07,.07,.1,10,15265010,{x:.62,y:.115+.35,z:0}),n.body.cone(.075,.04,10,14172986,{x:.62,y:.115+.45,z:0});for(let[s,r]of[[-.6,.45],[.3,-.55]])n.body.seg([s,.115-.08,r],[s,.115+1.6,r],.006,14212324),n.neon.box(.025,.025,.025,16726843,{x:s,y:.115+1.62,z:r})},chimie(n,e){for(let[i,s,r]of[[.25,-.25,.95],[.4,0,.7]])yn(n.body,i+.065,s,.035,.035+r*.95,Math.PI/2,z.teal);n.body.truss([-.45,.035+.36,.15],[.45,.035+.36,.15],.06,Ve,.004);for(let[i,s]of[[-.015,z.teal],[.015,z.orange]])n.body.seg([-.45,.035+.4,.15+i],[.45,.035+.4,.15+i],.01,s,6);wc(n,-.55,.4,.035,e),qt(n,.62,.35,.035)},pylone(n,e,t){let s=n.wood?8016436:3814456,r=.11,o=.035;n.body=new Je;let a=(l,h)=>{let u=l===0||l===3?-1:1,d=l<2?-1:1,f=r+(o-r)*h;return[u*f,1.15*h,d*f]},c=[0,.22,.42,.6,.76,.9,1];for(let l=0;l<4;l++)n.body.seg(a(l,0),a(l,1),.009,s);for(let l=0;l<c.length;l++)for(let h=0;h<4;h++)n.body.seg(a(h,c[l]),a((h+1)%4,c[l]),.004,s);for(let l=0;l<c.length-1;l++)for(let h=0;h<4;h++)n.body.seg(a(h,c[l]),a((h+1)%4,c[l+1]),.003,s),n.body.seg(a((h+1)%4,c[l]),a(h,c[l+1]),.003,s);for(let[l,h]of[[1.15*.82,.25],[1.15*.98,.18]]){n.body.truss([-h,l,0],[h,l,0],.03,s,.003);for(let u of[-1,1])n.body.cyl(.008,.008,.06,6,14212324,{x:u*h*.92,y:l-.06,z:0})}n.body.cone(.02,.1,4,s,{y:1.15}),n.wood||n.neon.box(.03,.03,.03,16726843,{y:1.15+.1})}};for(let n of Object.keys(id)){let e=Bn[n];Bn[n]=(t=Rt(n))=>{let i=e(t);return id[n](i,t),i}}function Ns(n,e,t,i,s=0){n.body.box(.07,.006,.022,Ot,{x:e,y:i+.02,z:t,ry:s}),n.body.box(.06,.02,.004,Ve,{x:e,y:i,z:t,ry:s});let r=Et(0,-.011,s);n.body.box(.07,.02,.004,Ot,{x:e+r.x,y:i+.026,z:t+r.z,ry:s})}function os(n,e,t,i,s){n.body.box(.075,.025,.04,14209736,{x:e,y:i,z:t}),n.body.ball(.024,8368700,{x:e-.018,y:i+.03,z:t},1),n.body.ball(.02,s.pick([14831690,15911244,11893472]),{x:e+.018,y:i+.03,z:t},1)}function Zi(n,e,t,i,s=.5){n.body.cyl(.006,.009,s,4,Mt,{x:e,y:i,z:t}),n.body.box(.07,.008,.012,Mt,{x:e,y:i+s,z:t});for(let r of[-1,1])n.win.box(.022,.016,.014,sn,{x:e+r*.024,y:i+s-.016,z:t})}function Us(n,e,t,i,s,r=0){let o=Math.round(s/.03);for(let a=0;a<o;a++){let c=Et((a-(o-1)/2)*.03,0,r);n.body.box(.03,.003,.02,a%2?2762544:z.yellow,{x:e+c.x,y:i+.001,z:t+c.z,ry:r})}}function Tr(n,e,t,i,s=13949150){n.body.box(.05,.06,.035,s,{x:e,y:i,z:t}),n.neon.box(.01,.01,.004,5963658,{x:e,y:i+.04,z:t+.019})}function Sh(n,e,t,i){for(let s=0;s<4;s++)n.body.box(.004,.022,.03,Mt,{x:e+s*.018,y:i,z:t});n.body.box(.07,.004,.004,Mt,{x:e+.027,y:i+.022,z:t})}var nd={maisons(n,e){Ns(n,.05,.7,.035,.2),os(n,-.55,-.35,.035,e),n.body.box(.02,.035,.014,z.red,{x:.55,y:.035,z:-.3});for(let i=0;i<3;i++)n.body.box(.13,.008,.026,8018490,{x:.6,y:.035,z:.04+i*.036}),n.body.box(.12,.012,.012,7117882,{x:.6,y:.035+.008,z:.04+i*.036})},immeubles(n,e){for(let i of n.roofs){let s=i.y-.035-.025,r=Et(0,i.d/2+.004,i.ry),o=Et(i.w/2+.004,0,i.ry);n.win.box(i.w*.24,.06,.008,13626098,{x:i.x+r.x,y:.035,z:i.z+r.z,ry:i.ry}),n.win.box(.008,s*.86,.03,sn,{x:i.x+o.x,y:.035+.04,z:i.z+o.z,ry:i.ry})}Ns(n,-.1,-.62,.035),Sh(n,.02,.7,.035),os(n,-.62,-.1,.035,e)},tours(n,e){for(let i of n.roofs){let s=i.w/.8,r=(i.y-.035-.02)/1.18;n.win.box(s+.01,.05,s+.01,13626098,{x:i.x,y:.035+.004,z:i.z}),n.body.box(s*.5,.008,.06,15001838,{x:i.x,y:.035+.058,z:i.z+s/2+.03});for(let o of[-1,1])n.body.box(.01,r,.03,14080738,{x:i.x+o*(s/2+.005),y:.035,z:i.z})}os(n,.66,-.2,.035,e),os(n,-.66,.2,.035,e),Ns(n,.3,.66,.035,-.4)},gratteciel(n,e){os(n,.64,.3,.035,e),os(n,-.64,-.3,.035,e),Ns(n,0,.74,.035),qt(n,.68,-.2,.035),qt(n,-.68,.25,.035),Sh(n,-.3,.7,.035)},labo(n,e){Ns(n,-.3,.64,.035),os(n,.64,.1,.035,e),Sh(n,-.66,.25,.035),Tr(n,.55,-.5,.035)},centrale(n,e){Zi(n,-.62,-.5,.035,.6),Zi(n,.64,-.05,.035,.6),Us(n,-.4,.2,.035,.3),On(n.body,-.25,.035+.32,.35,.08,Ve,10,.02),Tr(n,.5,.52,.035)},eolienne(n){yn(n.body,.052,0,.05,.55,Math.PI/2),n.body.cyl(.07,.07,.006,10,Mt,{y:.555}),On(n.body,0,.561,0,.065,Mt,8,.03),n.body.box(.22,.004,.06,13617340,{x:.13})},solaire(n){let e=n.grassField?0:.035;Tr(n,.62,-.25,e),n.body.cyl(.004,.006,.3,4,Mt,{x:-.68,y:e,z:.1}),n.neon.box(.02,.02,.02,16726843,{x:-.68,y:e+.3,z:.1})},reacteur(n){n.body.add(new Jn(.43,.01,5,28).rotateX(Math.PI/2),z.steel,{y:.035+.02}),Tr(n,.56,.1,.035),Tr(n,.56,.17,.035),Zi(n,-.62,-.3,.035,.45),Us(n,0,.52,.035,.24)},geothermie(n){for(let t=0;t<3;t++)n.body.box(.07,.025,.07,13159636,{x:-.16+t*.16,y:.035+.23,z:.2}),n.body.cyl(.026,.026,.004,8,Ve,{x:-.16+t*.16,y:.035+.255,z:.2});n.body.box(.05,.09,.006,8358550,{x:.18,y:.035,z:.353}),Us(n,0,-.52,.035,.3),Zi(n,-.62,.4,.035,.45)},raffinerie(n){for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.body.cyl(.006,.006,.1,4,Mt,{x:-.45+t*.05,y:.035,z:.42+i*.05});n.body.ball(.09,z.white,{x:-.45,y:.035+.15,z:.42},1),n.body.cyl(.092,.092,.012,12,z.orange,{x:-.45,y:.035+.144,z:.42}),Zi(n,.62,.45,.035,.6),On(n.body,.45,.035+.9,.05,.04,z.orange,8,.02)},usine(n){n.body.box(.606,.02,.426,z.orange,{y:.035+.185,z:.05}),n.body.box(.2,.008,.07,14080998,{x:-.12,y:.035+.17,z:.3}),n.body.box(.035,.03,.05,z.yellow,{x:.03,y:.035+.008,z:.46}),n.body.box(.004,.06,.004,Ve,{x:.03,y:.035,z:.49}),n.body.box(.06,.008,.06,Ot,{x:-.42,y:.035,z:.42}),n.body.box(.05,.04,.05,15262424,{x:-.42,y:.035+.008,z:.42}),Us(n,-.12,.34,.035,.16)},chimie(n){n.body.box(.62,.02,.012,14209736,{x:-.25,y:.035,z:.22}),n.body.box(.012,.02,.5,14209736,{x:.075,y:.035,z:-.48+.25+.2});for(let[t,i,s,r]of[[-.35,-.3,.13,.32],[-.05,-.38,.11,.26],[-.38,.05,.12,.28]])yn(n.body,t+s+.004,i,.035,.035+r,Math.PI/2);Zi(n,.64,-.4,.035,.5),Us(n,.1,.58,.035,.3)},mine(n){n.body.cone(.09,.08,7,8023394,{x:.45,y:.035,z:-.12}),n.body.cone(.07,.06,7,9076082,{x:.54,y:.035,z:0}),n.body.cone(.06,.055,6,15771856,{x:-.12,y:.035,z:.5}),Zi(n,-.6,.22,.035,.5),Zi(n,.36,-.5,.035,.5),Us(n,.02,.02,.035,.18,Math.PI/4),n.body.box(.05,.08,.006,8358550,{x:.36,y:.035,z:.403}),Tr(n,.58,.2,.035),wc(n,-.42,.4,.035,Rt("mine+")),Ar(n,-.5,.3,.035);for(let t of[.15,.5,.85]){let i=-.12+.32*t+.06,s=-.12+.32*t-.06;n.body.cyl(.004,.005,.12,4,Ot,{x:i,y:.035,z:s}),n.win.box(.014,.012,.014,sn,{x:i,y:.035+.12,z:s})}for(let t=0;t<4;t++)n.body.box(.14,.014,.014,Ot,{x:-.52,y:.035+(t>>1)*.014,z:.05+t%2*.016});n.body.cyl(.05,.05,.1,10,7314408,{x:.56,y:.035,z:-.3}),n.body.ball(.05,10337522,{x:.56,y:.035+.1,z:-.3,sy:.4});for(let t of[0,2.1,4.2])n.body.seg([-.02+Math.cos(t)*.04,.035,.36+Math.sin(t)*.04],[-.02,.035+.12,.36],.004,z.yellow);n.body.cyl(.006,.006,.1,5,Ve,{x:-.02,y:.035,z:.36}),n.body.box(.004,.06,.004,Mt,{x:-.3,y:.035,z:0}),n.body.box(.04,.035,.004,z.yellow,{x:-.3,y:.035+.06,z:0,ry:.78})},serre(n){for(let t=0;t<4;t++){let i=.42+t*.06;n.body.box(.5,.014,.04,8018490,{x:-.06,y:.035,z:i});for(let s=0;s<9;s++)n.body.ball(.013,(s+t)%4?7117882:14831690,{x:-.28+s*.055,y:.035+.018,z:i})}Th(n,-.42,-.4,.2,-.4,.035),Zi(n,.62,.42,.035,.4),n.body.box(.63,.012,.03,12106950,{x:-.08,y:.035+.1,z:-.02});for(let t of[-.2,.16])for(let i of[-.393,.236])n.body.cyl(.03,.03,.006,10,Ve,{x:i,y:.035+.13,z:t,rz:Math.PI/2});for(let t=0;t<3;t++)n.body.box(.05,.05,.05,Ot,{x:-.6,y:.035,z:-.38+t*.06});for(let t of[-.06,.02]){n.body.box(.12,.004,.035,14209736,{x:.34,y:.035+.035,z:t}),n.body.box(.11,.008,.028,7117882,{x:.34,y:.035+.039,z:t});for(let i of[-.05,.05])n.body.box(.004,.035,.004,Mt,{x:.34+i,y:.035,z:t})}n.body.box(.05,.02,.03,4171883,{x:-.5,y:.035+.012,z:.28}),n.body.cyl(.012,.012,.008,8,Ve,{x:-.53,y:.035+.004,z:.28,rx:Math.PI/2})},ferme(n){n.body.cyl(.083,.083,.012,10,z.red,{x:.32,y:.035+.3,z:-.15}),yn(n.body,.32+.084,-.15,.035,.035+.42,Math.PI/2),n.body.box(.08,.05,.06,Ot,{x:-.5,y:.035,z:.35}),n.body.roof(.1,.08,.03,7027250,{x:-.5,y:.035+.05,z:.35}),n.body.box(.09,.015,.03,9080729,{x:0,y:.035,z:-.45});for(let t=0;t<4;t++)n.body.box(.2,.01,.018,7117882,{x:.05,y:.035,z:-.55-t*.035})},champ(n){n.body.cyl(.006,.006,.3,4,Ot,{x:.2,z:-.1}),n.body.box(.16,.012,.012,Ot,{x:.2,y:.2,z:-.1}),n.body.box(.07,.07,.02,13123631,{x:.2,y:.14,z:-.1}),n.body.ball(.028,14860890,{x:.2,y:.3,z:-.1},1),n.body.cone(.036,.03,6,7027250,{x:.2,y:.32,z:-.1})},pivot(n){n.body.box(.08,.07,.07,13949150,{x:.55,y:.03,z:.38}),n.body.seg([.55,.05,.38],[0,.06,0],.006,z.steel)},verger(n){Ar(n,.62,.3,.01),Ar(n,.68,.23,.01),n.body.box(.04,.008,.04,14826299,{x:.62,y:.055,z:.3});for(let e=0;e<3;e++)n.body.box(.035,.04,.035,z.white,{x:-.66,y:.01,z:-.1+e*.06}),n.body.box(.04,.006,.04,9080729,{x:-.66,y:.05,z:-.1+e*.06});for(let e of[-.012,.012])n.body.seg([.06+e,.01,.07],[.02+e,.2,.02],.003,Ot)},port(n,e){for(let[i,s,r]of[[-.05,.3,14172986],[.12,.31,3829720]]){n.body.box(.05,.035,.04,z.white,{x:i-.065,y:.035+.012,z:s}),n.body.box(.11,.008,.04,Ve,{x:i,y:.035+.012,z:s}),n.body.box(.09,.04,.04,r,{x:i+.01,y:.035+.02,z:s});for(let o of[-.06,.03,.05])n.body.cyl(.009,.009,.044,6,1973282,{x:i+o,y:.035+.009,z:s-.022,rx:Math.PI/2})}for(let i=0;i<4;i++)n.body.box(.15,.066,.07,z.white,{x:.5,y:.035+.012+(i>>1)*.068,z:.02+i%2*.08});n.body.box(.035,.03,.05,z.yellow,{x:.33,y:.035+.02,z:.22}),n.body.box(.004,.06,.004,Ve,{x:.33,y:.035+.012,z:.25}),Us(n,0,.36,.035+.012,.9);for(let i of[-.56,.56])n.neon.box(.02,.02,.02,16726843,{x:i,y:.035+.57,z:.28})},phare(n){n.body.cyl(.004,.005,.3,4,15262956,{x:-.3,z:.2}),n.body.box(.06,.035,.004,z.red,{x:-.27,y:.26,z:.2}),n.body.add(new In(.05),11578018,{x:-.35,y:.02,z:-.3,sy:.7}),n.body.add(new In(.035),10327951,{x:-.25,y:.015,z:-.38,sy:.7}),n.body.box(.08,.006,.05,z.panel,{x:.1,y:.05,z:-.35,rx:.4}),n.body.box(.004,.05,.004,Mt,{x:.1,z:-.35})},dome(n,e){for(let i=0;i<8;i++){let s=i*Math.PI/4+.39;n.win.box(.02,.012,.02,10481919,{x:Math.cos(s)*.7,y:.035+.005,z:Math.sin(s)*.7})}os(n,-.32,.68,.035,e),Ns(n,.32,.7,.035)},antennes(n){for(let[t,i]of[[-.3,-.15],[.32,.05],[-.02,.42]])n.body.seg([t,.035+.004,i],[.4,.035+.004,.45],.004,Ve);n.body.box(.09,.05,.05,7313994,{x:.58,y:.035,z:.28}),n.body.cyl(.006,.006,.04,4,Ve,{x:.61,y:.035+.05,z:.28}),Zi(n,-.62,-.45,.035,.4)},meteo(n){n.body.cyl(.004,.005,.3,4,15262956,{x:.55,y:.035,z:-.35}),n.body.add(new bs(.02,.08,6).rotateZ(Math.PI/2),z.orange,{x:.59,y:.035+.29,z:-.35}),Ns(n,-.2,.52,.035)},fusee(n){for(let t of[-.06,.08]){n.body.add(new Kt(.05,.05,.22,10).rotateZ(Math.PI/2),z.white,{x:-.56,y:.035+.07,z:t});for(let i of[-.07,.07])n.body.box(.02,.03,.08,Mt,{x:-.56+i,y:.035,z:t})}n.body.ball(.06,15265010,{x:-.64,y:.035+.07,z:.26},1),Zi(n,.5,.6,.035,.9),Zi(n,-.6,-.5,.035,.9);for(let t of[.05,.19])n.body.box(.03,.003,.28,6183528,{x:t,y:.035+.001,z:.62})}};for(let n of Object.keys(nd)){let e=Bn[n];Bn[n]=(t=Rt(n))=>{let i=e(t);return nd[n](i,t),i}}var Xe=n=>{let e=new Je;return n(e),e.build()},ut=(n=3829720)=>Xe(e=>{e.box(.012,.028,.009,n,{y:0}),e.box(.012,.012,.009,3093574,{y:-0}),e.ball(.0075,1578e4,{y:.036})}),ea=(n=14700602)=>Xe(e=>{e.box(.06,.022,.11,n,{y:.008}),e.box(.054,.02,.055,3093574,{y:.03})}),wh=(n=15921386)=>Xe(e=>{e.box(.07,.06,.13,n,{y:.014,z:-.02}),e.box(.066,.045,.05,14172986,{y:.014,z:.075})}),ta=(n=.03,e=Ve)=>Xe(t=>{t.box(n*2,.004,n*.35,e),t.box(n*.35,.004,n*2,e)}),$i=(n=16752704)=>Xe(e=>{e.box(.05,.012,.012,n,{x:.025})});function Ne(n,e,t,{loop:i=!1,flip:s=!0}={}){let r=i?[...n,n[0]]:n,o=[0];for(let c=1;c<r.length;c++)o.push(o[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));let a=o[o.length-1];return(c,l)=>{let h=(c*e%(i?a:2*a)+2*a)%(i?a:2*a),u=!1;!i&&h>a&&(h=2*a-h,u=!0);let d=1;for(;d<r.length-1&&o[d]<h;)d++;let f=r[d-1],m=r[d],y=(h-o[d-1])/(o[d]-o[d-1]||1);return l.makeRotationY(Math.atan2(m[0]-f[0],m[1]-f[1])+(u&&s?Math.PI:0)).setPosition(f[0]+(m[0]-f[0])*y,t,f[1]+(m[1]-f[1])*y)}}var Ft=(n,e=1)=>[0,1,2,3,4,5].map(t=>[Math.cos(e*t*Math.PI/3)*n,Math.sin(e*t*Math.PI/3)*n]),rd=(n,e,t,i,s)=>(r,o)=>o.makeTranslation(n,t+(i-t)*(.5-.5*Math.cos(r*s)),e),Mc=(n,e,t,i,s,r="x")=>(o,a)=>(r==="x"?a.makeRotationX(Math.sin(o*s)*i):a.makeRotationZ(Math.sin(o*s)*i)).setPosition(n,e,t),se=(n,e,t,i)=>n.parts.push({id:e,geo:t,pivot:[0,0,0],axis:"y",speed:0,...typeof i=="function"?{move:i}:i});function Sc(n,e,t,i){if(!e)return;let s=Et(e.w/2+.01,e.d*.25,e.ry);n.body.box(.006,e.y-t,.006,12106950,{x:e.x+s.x,y:t,z:e.z+s.z}),se(n,i,Xe(r=>r.box(.022,.03,.022,16773320)),{glow:!0,move:rd(e.x+s.x,e.z+s.z,t+.02,e.y-.05,.5)})}function Eh(n,e,t,i,s,r=.03){n.body.cyl(.004,.004,.03,4,Mt,{x:e,y:t,z:i}),se(n,s,ta(r),{pivot:[e,t+.032,i],speed:6})}var sd={maisons(n){se(n,"voiture",ea(3829720),Ne([[-.12,.27],[.34,.126],[.8,-.02]],.07,.035,{flip:!1})),se(n,"passant",ut(14700602),Ne(Ft(.76),.035,.035,{loop:!0})),se(n,"promeneur",Xe(t=>{t.box(.012,.028,.009,4171883),t.ball(.0075,1578e4,{y:.036}),t.box(.008,.01,.02,9067066,{x:.02,y:0,z:.012})}),Ne(Ft(.7,-1),.028,.035,{loop:!0})),se(n,"tondeuse",Xe(t=>{t.cyl(.016,.018,.01,8,14172986)}),Ne([[-.3,.6],[0,.66],[-.3,.66],[0,.6]],.02,.035)),n.body.seg([-.62,.035,-.12],[-.6,.035+.09,-.15],.004,Ot),n.body.seg([-.58,.035,-.18],[-.6,.035+.09,-.15],.004,Ot),n.body.seg([-.5,.035,-.12],[-.52,.035+.09,-.15],.004,Ot),n.body.seg([-.54,.035,-.18],[-.52,.035+.09,-.15],.004,Ot),n.body.seg([-.6,.035+.09,-.15],[-.52,.035+.09,-.15],.004,Ot),se(n,"balancoire",Xe(t=>{t.box(.003,.06,.003,Ve,{x:-.012,y:-.06}),t.box(.003,.06,.003,Ve,{x:.012,y:-.06}),t.box(.03,.004,.012,z.red,{y:-.062}),t.ball(.007,1578e4,{y:-.03}),t.box(.012,.02,.008,z.yellow,{y:-.058})}),Mc(-.56,.035+.09,-.15,.55,2.4)),n.emitters.push({x:.5,y:.035+.04,z:.52,type:"smoke",rate:.5}),n.body.box(.03,.03,.02,Ve,{x:.5,y:.035,z:.52})},immeubles(n){Sc(n,n.roofs[0],.035,"ascenseur"),Sc(n,n.roofs[1],.035,"ascenseur2"),n.roofs[2]&&Eh(n,n.roofs[2].x,n.roofs[2].y,n.roofs[2].z,"ventilo"),se(n,"voiture",ea(15904819),Ne([[.44,-.3],[.62,-.5],[.82,-.44]],.06,.035,{flip:!1})),se(n,"passant",ut(3829720),Ne(Ft(.76),.04,.035,{loop:!0})),se(n,"passante",ut(14835838),Ne(Ft(.72,-1),.03,.035,{loop:!0})),se(n,"velo",Xe(t=>{t.box(.004,.014,.04,Ve,{y:.004}),t.box(.012,.022,.009,4171883,{y:.018}),t.ball(.007,1578e4,{y:.046})}),Ne(Ft(.8),.11,.035,{loop:!0}))},tours(n){n.roofs.slice(0,3).forEach((i,s)=>Sc(n,i,.035,"ascenseur"+s));let t=n.roofs.reduce((i,s)=>s.y>i.y?s:i,n.roofs[0]);t&&se(n,"gyro",$i(16734778),{glow:!0,pivot:[t.x,t.y+.26,t.z],speed:2.5}),se(n,"passant",ut(9064368),Ne(Ft(.76),.04,.035,{loop:!0})),se(n,"passante",ut(15904819),Ne(Ft(.72,-1),.032,.035,{loop:!0})),se(n,"taxi",ea(z.yellow),Ne(Ft(.82),.09,.035,{loop:!0}))},gratteciel(n){n.roofs.slice(0,4).forEach((i,s)=>Sc(n,i,.035,"ascenseur"+s));let t=n.roofs.reduce((i,s)=>s.y>i.y?s:i,n.roofs[0]);t&&se(n,"helico",Xe(i=>{i.box(.03,.022,.06,z.red,{x:.3}),i.box(.008,.008,.05,z.red,{x:.3,y:.008,z:-.05}),i.box(.1,.003,.012,Ve,{x:.3,y:.026}),i.box(.012,.003,.1,Ve,{x:.3,y:.026})}),{pivot:[t.x,t.y+.5,t.z],speed:.5}),se(n,"passant",ut(3829720),Ne(Ft(.78),.045,.035,{loop:!0})),se(n,"passante",ut(14700602),Ne(Ft(.74,-1),.035,.035,{loop:!0})),se(n,"taxi",ea(z.yellow),Ne(Ft(.83,-1),.1,.035,{loop:!0}))},labo(n){n.body.cyl(.006,.008,.06,4,Mt,{x:0,y:.035+.22,z:-.18}),se(n,"radar",Xe(t=>{t.box(.07,.03,.006,15265010,{y:.01,rx:-.3})}),{pivot:[0,.035+.28,-.18],speed:1.4}),n.roofs[0]&&Eh(n,n.roofs[0].x+.06,n.roofs[0].y,n.roofs[0].z,"ventilo"),se(n,"chercheur",ut(15921386),Ne([[-.28,.4],[-.05,.5],[.2,.5],[.3,.05]],.03,.035)),se(n,"chercheuse",ut(15921386),Ne(Ft(.74),.03,.035,{loop:!0}))},centrale(n){se(n,"gyro",$i(),{glow:!0,pivot:[.38,.035+.8,.32],speed:3}),se(n,"ronde",wh(15904819),Ne(Ft(.72),.05,.035,{loop:!0})),se(n,"technicien",ut(z.orange),Ne([[-.5,.2],[-.1,.5],[.4,.5]],.03,.035)),Eh(n,.1,.035+.28,.25,"ventilo",.04)},eolienne(n){se(n,"technicien",ut(z.orange),Ne([[.13,.06],[.3,.2],[.1,.3],[-.15,.1]],.02,0)),se(n,"gyro",$i(16734778),{glow:!0,pivot:[0,1.56,0],speed:2})},solaire(n){let e=n.grassField?0:.035;se(n,"robot",Xe(t=>{t.box(.03,.012,.022,15921386,{y:.1}),t.box(.034,.004,.006,3829720,{y:.098,z:.012})}),Ne([[-.6,0],[.6,0]],.05,e)),se(n,"technicien",ut(z.orange),Ne([[.62,-.2],[.72,.1],[.5,.42]],.025,e)),se(n,"gyro",$i(5963658),{glow:!0,pivot:[-.68,e+.31,.1],speed:2})},reacteur(n){se(n,"anneau",Xe(t=>{for(let i=0;i<6;i++){let s=i*Math.PI/3;t.box(.03,.012,.012,16766704,{x:Math.cos(s)*.2,z:Math.sin(s)*.2,ry:-s+Math.PI/2})}}),{glow:!0,pivot:[0,.035+.4,0],speed:1.2}),se(n,"gyro",$i(16751318),{glow:!0,pivot:[0,.035+.5,0],speed:-3}),se(n,"technicien",ut(15921386),Ne(Ft(.52),.03,.035,{loop:!0})),se(n,"chariot",Xe(t=>t.box(.04,.03,.06,z.steel,{y:.006})),Ne([[.56,.3],[.7,-.1],[.5,-.5]],.04,.035,{flip:!1}))},geothermie(n){for(let t=0;t<3;t++)se(n,"ventilo"+t,ta(.026),{pivot:[-.16+t*.16,.035+.262,.2],speed:7+t});se(n,"vanne",Xe(t=>{t.box(.05,.006,.006,14172986),t.box(.006,.006,.05,14172986)}),{pivot:[-.25,.035+.18,-.1],speed:.8}),se(n,"technicien",ut(z.orange),Ne([[-.4,.45],[0,.5],[.45,.45]],.03,.035))},raffinerie(n){se(n,"torche",Xe(t=>t.cone(.04,.1,6,16760928)),{glow:!0,move:(t,i)=>i.makeScale(1+Math.sin(t*9)*.2,1+Math.sin(t*13)*.3,1+Math.cos(t*7)*.2).setPosition(.45,.035+1.32,.05)}),se(n,"citerne",Xe(t=>{t.add(new Kt(.03,.03,.12,8).rotateX(Math.PI/2),15265010,{y:.045,z:-.02}),t.box(.06,.04,.045,z.blue,{y:.014,z:.07}),t.box(.05,.012,.17,Ve,{y:.008})}),Ne(Ft(.72),.05,.035,{loop:!0})),se(n,"gyro",$i(),{glow:!0,pivot:[-.15,.035+1.12,-.35],speed:3}),se(n,"technicien",ut(z.orange),Ne([[-.4,.3],[.1,.24],[.45,.5]],.03,.035))},usine(n){se(n,"chariot",Xe(t=>{t.box(.035,.03,.05,z.yellow,{y:.008}),t.box(.004,.06,.004,Ve,{z:.03}),t.box(.04,.03,.03,Ot,{y:.012,z:.05})}),Ne([[.2,.42],[-.05,.5],[-.35,.44]],.05,.035,{flip:!1})),se(n,"camion",wh(),Ne([[-.12,.42],[-.12,.62],[.3,.74],[.75,.4]],.05,.035,{flip:!1}));for(let t=0;t<3;t++)se(n,"ventilo"+t,ta(.02),{pivot:[-.2+t*.15,.035+.355,.18],speed:8});se(n,"ouvrier",ut(3829720),Ne([[.45,.2],[.5,-.1],[.2,-.4]],.03,.035))},chimie(n){se(n,"agitateur",ta(.05,z.steel),{pivot:[-.35,.035+.39,-.3],speed:2}),se(n,"agitateur2",ta(.04,z.steel),{pivot:[-.38,.035+.34,.05],speed:-2.6}),se(n,"citerne",wh(15265010),Ne(Ft(.72,-1),.045,.035,{loop:!0})),se(n,"gyro",$i(),{glow:!0,pivot:[.25,.035+.99,-.25],speed:3}),se(n,"technicien",ut(15921386),Ne([[.1,.56],[.45,.5],[.5,.2]],.03,.035))},mine(n){se(n,"wagonnet",Xe(t=>{t.box(.05,.03,.07,4012612,{y:.012}),t.box(.04,.016,.06,15771856,{y:.04})}),Ne([[-.15,-.15],[.2,.2]],.05,.035,{flip:!1})),se(n,"molette",Xe(t=>{t.box(.12,.012,.012,15921386),t.box(.012,.12,.012,15921386)}),{pivot:[.12,.035+.56,-.42+.008],axis:"z",speed:1.5}),se(n,"mineur",ut(z.yellow),Ne([[-.1,-.02],[.3,.06],[.42,.18]],.03,.035)),se(n,"mineur2",ut(z.orange),Ne([[-.45,.32],[-.1,.4],[.3,.5]],.025,.035)),se(n,"gyro",$i(),{glow:!0,pivot:[.42,.035+.2,.3],speed:3})},serre(n){for(let[t,i]of[-.2,.16].entries())se(n,"ventilo"+t,Xe(s=>{s.box(.004,.05,.01,15921906),s.box(.004,.01,.05,15921906)}),{pivot:[.24,.035+.13,i],axis:"x",speed:5});se(n,"jardinier",ut(4171883),Ne([[-.3,.39],[.2,.39],[.2,.63],[-.3,.63]],.025,.035,{loop:!0})),se(n,"brouette",Xe(t=>{t.box(.03,.016,.04,4171883,{y:.012,z:.03}),t.box(.012,.028,.009,9067066),t.ball(.0075,1578e4,{y:.036})}),Ne([[-.5,.3],[-.55,-.1],[-.6,-.3]],.03,.035)),se(n,"arroseur",Xe(t=>{t.box(.12,.004,.004,6277352,{x:.06}),t.box(.004,.004,.12,6277352,{z:.06})}),{pivot:[-.05,.035+.04,.51],speed:3})},ferme(n){se(n,"tracteur",Xe(t=>{t.box(.05,.035,.08,14172986,{y:.02}),t.box(.045,.035,.035,3817301,{y:.055,z:-.02});for(let i of[-1,1])t.cyl(.02,.02,.012,8,Ve,{x:i*.03,y:.02,z:-.02,rz:Math.PI/2});t.box(.06,.02,.06,Ot,{y:.012,z:-.085})}),Ne(Ft(.7),.045,.035,{loop:!0})),n.body.seg([.55,.035,-.45],[.55,.035+.3,-.45],.005,Mt),se(n,"eolienne",Xe(t=>{for(let i=0;i<8;i++)t.box(.01,.05,.002,z.steel,{y:.03,rz:i*Math.PI/4})}),{pivot:[.55,.035+.3,-.44],axis:"z",speed:"wind"}),se(n,"poules",Xe(t=>{for(let[i,s]of[[0,0],[.03,.02],[-.02,.035]])t.ball(.008,z.white,{x:i,y:.008,z:s}),t.box(.004,.004,.004,z.red,{x:i,y:.016,z:s+.006})}),Ne([[-.45,.42],[-.38,.5],[-.52,.52]],.012,.035,{loop:!0})),se(n,"fermier",ut(3829720),Ne([[-.1,.3],[.2,.4],[.05,-.4]],.025,.035))},champ(n){se(n,"oiseaux",Xe(e=>{for(let[t,i,s]of[[.25,0,0],[.2,.08,.03],[.3,-.07,-.02]])e.box(.03,.003,.008,2762544,{x:t,y:s,z:i,rz:.3}),e.box(.03,.003,.008,2762544,{x:t+.026,y:s,z:i,rz:-.3})}),{pivot:[.2,.5,-.1],speed:.9}),se(n,"tracteur",Xe(e=>{e.box(.05,.035,.08,4171883,{y:.02}),e.box(.045,.035,.035,3817301,{y:.055,z:-.02})}),Ne(Ft(.8),.04,.015,{loop:!0})),se(n,"manche",Xe(e=>e.box(.08,.012,.004,13123631,{x:.04})),Mc(.2,.2,-.1,.4,3,"z"))},pivot(n){se(n,"technicien",ut(z.orange),Ne([[.55,.3],[.7,.1],[.62,-.2]],.02,.03)),se(n,"gyro",$i(5963658),{glow:!0,pivot:[.55,.11,.38],speed:2})},verger(n){se(n,"abeilles",Xe(e=>{for(let t=0;t<6;t++)e.box(.005,.005,.005,z.yellow,{x:Math.cos(t*1.1)*(.03+t*.008),y:t%3*.012,z:Math.sin(t*1.1)*(.03+t*.008)})}),{pivot:[-.66,.08,-.04],speed:4}),se(n,"cueilleur",Xe(e=>{e.box(.012,.028,.009,14700602),e.ball(.0075,1578e4,{y:.036}),e.box(.02,.012,.014,Ot,{y:.012,z:.014})}),Ne([[.6,.2],[.14,.13],[-.14,.13],[-.42,.13]],.025,.01)),se(n,"papillons",Xe(e=>{for(let t=0;t<4;t++)e.box(.008,.001,.006,t%2?15911244:z.white,{x:.3+t*.05,y:Math.sin(t*2)*.03,z:Math.cos(t*3)*.1})}),{pivot:[0,.28,0],speed:.7})},port(n){se(n,"chariot-portique",Xe(t=>{t.box(.08,.05,.1,z.white),t.box(.004,.07,.004,Ve,{x:-.03,y:-.07}),t.box(.004,.07,.004,Ve,{x:.03,y:-.07}),t.box(.13,.01,.05,z.orange,{y:-.075}),t.box(.15,.066,.07,3829720,{y:-.141})}),(t,i)=>i.makeTranslation(-.35+(.5-.5*Math.cos(t*.35))*.4,.035+.42,-.13)),se(n,"camion",Xe(t=>{t.box(.04,.035,.05,z.white,{y:.012,z:.065}),t.box(.04,.008,.11,Ve,{y:.012}),t.box(.04,.04,.09,4171883,{y:.02,z:-.01})}),Ne([[-.5,.22],[.45,.22],[.6,0],[.6,-.3]],.06,.035,{flip:!1})),se(n,"docker",ut(z.orange),Ne([[-.4,.8],[.4,.8]],.03,.04)),se(n,"docker2",ut(z.yellow),Ne([[.3,.3],[-.2,.34]],.025,.035+.012));for(let[t,i]of[-.3,.3].entries())se(n,"gyro"+t,$i(),{glow:!0,pivot:[i,.035+.94,.62],speed:3})},phare(n){se(n,"feu",Xe(e=>{e.box(.2,.02,.03,16773808,{x:.15}),e.box(.2,.02,.03,16773808,{x:-.15})}),{glow:!0,pivot:[0,1.04,0],speed:.9}),se(n,"pavillon",Xe(e=>e.box(.06,.035,.004,z.red,{x:.03})),Mc(-.3,.215,.2,.5,4,"z")),se(n,"gardien",ut(3829720),Ne([[.1,.25],[-.2,.3],[-.3,-.1]],.02,0)),se(n,"mouettes",Xe(e=>{for(let[t,i]of[[.3,0],[.38,.04]])e.box(.03,.003,.008,z.white,{x:t,y:i,rz:.3}),e.box(.03,.003,.008,z.white,{x:t+.026,y:i,rz:-.3})}),{pivot:[0,1.3,0],speed:-.7})},dome(n){se(n,"balise",Xe(t=>{t.box(.03,.014,.03,10481919,{x:.7}),t.box(.03,.014,.03,10481919,{x:-.7})}),{glow:!0,pivot:[0,.035+.012,0],speed:.8}),se(n,"visiteur",ut(14835838),Ne(Ft(.78),.035,.035,{loop:!0})),se(n,"visiteuse",ut(3829720),Ne([[0,.76],[.3,.72],[0,.8]],.02,.035)),se(n,"drone",Xe(t=>{t.box(.03,.006,.03,Ve,{x:.4}),t.box(.05,.002,.006,15265010,{x:.4,y:.006}),t.box(.006,.002,.05,15265010,{x:.4,y:.006})}),{pivot:[0,.035+.75,0],speed:1.1})},antennes(n){n.body.cyl(.005,.006,.05,4,Mt,{x:.4,y:.035+.12,z:.45}),se(n,"radar",Xe(t=>t.box(.09,.02,.006,15265010,{y:.01})),{pivot:[.4,.035+.17,.45],speed:1.6}),se(n,"gyro",$i(16734778),{glow:!0,pivot:[-.3,.035+.5,-.15],speed:2.5}),se(n,"technicien",ut(15921386),Ne([[.4,.3],[0,.1],[-.2,-.3]],.025,.035)),se(n,"voiturette",Xe(t=>{t.box(.04,.02,.07,z.white,{y:.008}),t.box(.04,.004,.05,3829720,{y:.045});for(let i of[-1,1])t.box(.003,.02,.003,Ve,{x:i*.017,y:.026,z:.02})}),Ne(Ft(.74),.05,.035,{loop:!0}))},meteo(n){n.body.seg([-.5,.035,.35],[-.5,.035+.02,.35],.006,Ve),se(n,"ballon",Xe(t=>{t.ball(.05,15921386,{},1),t.box(.002,.6,.002,12633292,{y:-.62}),t.box(.016,.016,.016,z.orange,{y:-.08})}),rd(-.5,.35,.035+.7,.035+1,.4)),se(n,"girouette",Xe(t=>{t.box(.07,.004,.004,Ve),t.box(.02,.016,.003,z.red,{x:-.03})}),{pivot:[-.2,.035+.3,.1],speed:"wind"}),n.body.cyl(.003,.004,.03,4,Mt,{x:-.2,y:.035+.27,z:.1}),se(n,"manche",Xe(t=>t.add(new bs(.02,.08,6).rotateZ(Math.PI/2),z.orange,{x:.04})),Mc(.55,.035+.29,-.35,.3,3,"z")),se(n,"meteorologue",ut(3829720),Ne([[-.2,.4],[.3,.45],[.43,.25]],.025,.035))},fusee(n){se(n,"transporteur",Xe(t=>{t.box(.2,.03,.12,6975096,{y:.008});for(let[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.05,.02,.03,Ve,{x:i*.07,z:s*.05});t.box(.05,.03,.04,z.yellow,{x:.06,y:.038})}),Ne([[.12,.5],[.12,.74]],.012,.035,{flip:!1}));for(let[t,[i,s]]of[[-.6,.45],[.3,-.55]].entries())se(n,"gyro"+t,$i(16734778),{glow:!0,pivot:[i,.035+1.7,s],speed:2.5});se(n,"ingenieur",ut(15921386),Ne([[-.5,.2],[-.3,.55],[.3,.6]],.03,.035)),se(n,"ingenieure",ut(z.orange),Ne([[.5,-.2],[.6,.2],[.4,.5]],.025,.035)),se(n,"jeep",ea(15921386),Ne(Ft(.76),.06,.035,{loop:!0}))}};for(let n of Object.keys(sd)){let e=Bn[n];Bn[n]=(t=Rt(n))=>{let i=e(t);return sd[n](i,t),i}}function ia(n,e=Rt(n)){let t=new Je,i=new Je,s=2762544,r=1973282,o=15911244,a=13625074,c=16773824,l=16724016,h=12106950,u=(y,g)=>new q(y).multiplyScalar(g).getHex(),d=y=>{t.box(.12,.02,.11,s,{y:.018,z:y});for(let g of[-1,1]){t.box(.008,.026,.12,3814976,{x:g*.074,y:.012,z:y});for(let p of[-.025,.025])t.cyl(.006,.006,.018,5,6973040,{x:g*.074,y:.018,z:y+p});for(let p of[-.034,.034])t.cyl(.022,.022,.01,10,r,{x:g*.065,y:.022,z:y+p,rz:Math.PI/2}),t.cyl(.008,.008,.012,6,h,{x:g*.07,y:.022,z:y+p,rz:Math.PI/2})}},f=y=>{t.box(.03,.02,.04,3814976,{y:.03,z:y}),t.box(.04,.015,.012,3814976,{y:.032,z:y+Math.sign(y)*.02})},m=(y,g,p,x,b=o)=>{t.seg([y,x+.05,g],[y,x+.05,p],.0025,b);for(let _=g;_<=p+1e-6;_+=(p-g)/5)t.seg([y,x,_],[y,x+.05,_],.002,b)};if(n==="loco"){d(-.14),d(.14),f(-.25),f(.25),t.box(.17,.022,.48,s,{y:.034}),t.box(.1,.035,.14,3814976,{y:.004,z:0}),t.box(.102,.008,.142,o,{y:.02,z:0}),t.box(.11,.1,.27,14172986,{y:.056,z:-.075});for(let p=0;p<7;p++)t.box(.112,.06,.004,12073520,{y:.07,z:-.2+p*.042});for(let p=0;p<4;p++)t.box(.113,.03,.022,9054756,{y:.11,z:-.19+p*.05});for(let p of[-.17,-.09])t.cyl(.03,.03,.008,12,3814976,{y:.156,z:p}),t.cyl(.022,.022,.006,8,5920356,{y:.162,z:p});t.cyl(.01,.012,.03,6,s,{y:.156,z:0}),t.cyl(.013,.01,.006,6,s,{y:.186,z:0}),t.box(.02,.012,.03,h,{y:.158,z:.03}),t.box(.15,.14,.11,14172986,{y:.056,z:.135}),t.box(.158,.018,.12,s,{y:.196,z:.135}),i.box(.152,.04,.03,a,{y:.14,z:.12}),i.box(.152,.04,.03,a,{y:.14,z:.16}),i.box(.12,.04,.005,a,{y:.14,z:.191}),i.box(.12,.04,.005,a,{y:.14,z:.0795}),t.box(.005,.11,.04,12073520,{x:.076,y:.06,z:.11}),t.box(.12,.07,.05,14172986,{y:.056,z:.215}),t.box(.124,.012,.052,s,{y:.126,z:.215});for(let p=0;p<4;p++)t.box(.02,.006,.004,o,{x:-.045+p*.03,y:.07,z:.242,rz:.6});i.box(.026,.016,.006,c,{x:-.035,y:.105,z:.242}),i.box(.026,.016,.006,c,{x:.035,y:.105,z:.242}),i.box(.018,.012,.004,c,{y:.2,z:.193}),i.box(.02,.012,.006,l,{x:-.04,y:.1,z:-.211}),i.box(.02,.012,.006,l,{x:.04,y:.1,z:-.211}),t.add(as([[-.08,0,.24],[.08,0,.24],[0,.03,.27],[-.08,0,.24],[0,.03,.27],[-.08,.035,.235],[.08,0,.24],[.08,.035,.235],[0,.03,.27]]),3814976,{}),t.box(.172,.01,.482,o,{y:.045}),t.box(.003,.02,.05,16052198,{x:.076,y:.085,z:.15});for(let p of[-1,1]){m(p*.082,-.22,.07,.056);for(let x of[-.23,.23])t.box(.03,.004,.02,o,{x:p*.075,y:.015,z:x}),t.box(.03,.004,.02,o,{x:p*.075,y:.03,z:x})}}else if(n==="wagon"){d(-.14),d(.14),f(-.23),f(.23),t.box(.15,.022,.44,s,{y:.034}),t.box(.152,.012,.442,3814976,{y:.03});let y=[[14172986,4171883],[4171883,14172986],[4171883,4171883],[14172986,15904819],[3829720,14172986],[14172986,14172986]],g=e.pick(y);for(let[p,x]of[[-.105,g[0]],[.105,g[1]]]){let b=u(x,.78),_=u(x,1.12);t.box(.14,.12,.2,x,{y:.056,z:p});for(let w=0;w<9;w++)for(let v of[-1,1])t.box(.006,.108,.01,b,{x:v*.072,y:.062,z:p-.088+w*.022});for(let w=0;w<4;w++)t.box(.13,.006,.01,b,{y:.178,z:p-.07+w*.047});t.box(.142,.006,.202,_,{y:.176,z:p});for(let w of[-1,1])for(let v of[0,1])for(let M of[-1,1])t.box(.014,.014,.014,u(x,.55),{x:w*.066,y:.054+v*.11,z:p+M*.094});let S=p+(p>0?.101:-.101);for(let w of[-.035,-.012,.012,.035])t.box(.004,.11,.004,h,{x:w,y:.06,z:S});t.box(.12,.004,.004,b,{y:.1,z:S}),e()<.6&&t.box(.003,.02,.09,16052198,{x:.0725,y:.12,z:p})}}else if(n==="van"){let y=e.pick([16118509,3829720,14700602,15904819,4171883,3091254,13159636]),g=e.pick(["car","car","van","truck"]),p=(x,b)=>{t.cyl(.018,.018,.014,8,r,{x,y:.018,z:b,rz:Math.PI/2}),t.cyl(.008,.008,.016,6,h,{x,y:.018,z:b,rz:Math.PI/2})};for(let[x,b]of[[-.046,-.055],[.046,-.055],[-.046,.055],[.046,.055]])p(x,b);g==="truck"?(t.box(.09,.07,.05,y,{y:.018,z:.065}),i.box(.08,.025,.004,a,{y:.06,z:.091}),t.box(.094,.08,.12,15262940,{y:.02,z:-.03}),t.box(.096,.008,.122,u(y,.9),{y:.06,z:-.03})):g==="van"?(t.box(.09,.075,.17,y,{y:.018}),t.box(.088,.006,.12,u(y,.85),{y:.094,z:-.02}),i.box(.08,.028,.004,a,{y:.065,z:.086}),i.box(.092,.02,.04,a,{y:.07,z:.055})):(t.box(.09,.035,.17,y,{y:.016}),t.box(.082,.032,.09,y,{y:.05,z:-.01}),i.box(.084,.024,.07,a,{y:.054,z:-.01}),i.box(.074,.022,.004,a,{y:.056,z:.036,rx:-.4})),t.box(.094,.01,.006,9080729,{y:.02,z:.088}),t.box(.094,.01,.006,9080729,{y:.02,z:-.088}),i.box(.018,.01,.004,c,{x:-.03,y:.035,z:.089}),i.box(.018,.01,.004,c,{x:.03,y:.035,z:.089}),i.box(.018,.01,.004,l,{x:-.03,y:.035,z:-.089}),i.box(.018,.01,.004,l,{x:.03,y:.035,z:-.089})}else if(n==="cargo"){let y=new Kt(.2,.2,1.5,6,1);y.rotateX(Math.PI/2),y.scale(1,.45,1),t.add(y,(p,x)=>x<-.04?12071482:x<-.02?16052198:3095125,{y:.03}),t.cone(.17,.25,6,3095125,{z:.85,rx:Math.PI/2,y:.05,sy:1}),t.box(.32,.012,1.4,9067066,{y:.115,z:.02});let g=[14172986,3829720,15904819,4171883,15759918,15262424];for(let p=0;p<5;p++)for(let x=-1;x<=1;x++){let b=e.int(1,3);for(let _=0;_<b;_++){let S=e.pick(g);t.box(.095,.065,.16,S,{x:x*.1,y:.125+_*.066,z:-.32+p*.17}),t.box(.097,.004,.162,u(S,.7),{x:x*.1,y:.125+_*.066+.03,z:-.32+p*.17})}}t.box(.3,.22,.16,z.white,{y:.12,z:-.6});for(let p=0;p<3;p++)i.box(.302,.02,.162,c,{y:.16+p*.05,z:-.6});t.box(.42,.012,.06,z.white,{y:.34,z:-.56}),i.box(.3,.03,.005,a,{y:.31,z:-.519}),t.cyl(.04,.045,.12,8,z.white,{y:.34,z:-.67}),t.cyl(.042,.042,.03,8,14172986,{y:.42,z:-.67}),t.cyl(.042,.042,.012,8,s,{y:.45,z:-.67}),t.seg([0,.34,-.58],[0,.5,-.58],.004,h),t.box(.08,.008,.01,h,{y:.47,z:-.58});for(let p of[-.12,.32])t.cyl(.012,.014,.2,6,o,{x:.14,y:.12,z:p}),t.seg([.14,.31,p],[-.05,.36,p+.05],.006,o);for(let p of[-1,1])t.seg([p*.19,.14,-.7],[p*.19,.14,.7],.003,16052198);for(let p of[-1,1])t.box(.006,.03,.02,s,{x:p*.16,y:.03,z:.78})}else if(n==="voilier"){let y=new Kt(.06,.06,.4,6);y.rotateX(Math.PI/2),y.scale(1,.5,1),t.add(y,(g,p)=>p<0?3829720:z.white,{y:.02}),t.cone(.05,.1,6,z.white,{z:.24,rx:Math.PI/2,y:.03}),t.box(.07,.035,.12,16052198,{y:.045,z:-.04}),i.box(.072,.012,.08,a,{y:.06,z:-.04}),t.box(.1,.006,.36,13146724,{y:.045}),t.box(.008,.45,.008,z.wood,{y:.03}),t.seg([0,.1,0],[0,.1,-.16],.004,z.wood),t.add(as([[0,.1,-.15],[0,.48,0],[0,.1,0]]),16777215,{}),t.add(as([[0,.1,-.15],[0,.1,0],[0,.48,0]]),15789284,{}),t.add(as([[0,.08,.02],[0,.42,.01],[0,.06,.2]]),16177344,{}),t.add(as([[0,.08,.02],[0,.06,.2],[0,.42,.01]]),15782072,{}),t.seg([0,.48,0],[0,.05,.22],.0015,9080729),t.seg([0,.48,0],[0,.05,-.18],.0015,9080729),i.box(.01,.01,.01,l,{y:.49})}else if(n==="ballon"){let y=[[0,0],[.06,.02],[.2,.17],[.3,.38],[.31,.52],[.27,.66],[.16,.77],[0,.81]];t.lathe(y,16,(g,p,x)=>{let b=Math.atan2(x,g),_=Math.floor((b+Math.PI)/(Math.PI/8))%2;return p>.86?14172986:_?15895610:16446698},{y:.2});for(let g=0;g<8;g++){let p=g/8*Math.PI*2;t.seg([Math.cos(p)*.06,.22,Math.sin(p)*.06],[Math.cos(p)*.036,.075,Math.sin(p)*.036],.0018,5917242)}t.box(.08,.06,.08,10515518,{y:0});for(let g=0;g<4;g++)t.box(.082,.004,.082,8016434,{y:.012+g*.014});t.box(.084,.008,.084,6965806,{y:.06}),t.cyl(.012,.016,.02,6,9080729,{y:.1}),i.ball(.022,16756816,{y:.13})}else if(n==="fusee"){t.add(new Kt(.08,.08,1,16).translate(0,.5,0),(y,g)=>g>.2&&g<.62?z.orange:g>.62&&g<.65?2762544:z.white),t.lathe([[.08,0],[.078,.08],[.06,.18],[.03,.26],[0,.3]],16,z.white,{y:1}),t.cyl(.06,.07,.06,12,4012612,{y:-.05});for(let[y,g]of[[-.11,.06],[.11,.06],[-.07,-.1],[.07,-.1]])t.cyl(.038,.038,.6,12,z.white,{x:y,z:g}),t.lathe([[.038,0],[.028,.07],[0,.12]],12,14212324,{x:y,y:.6,z:g}),t.cyl(.028,.036,.05,8,4012612,{x:y,y:-.05,z:g}),t.cyl(.039,.039,.02,12,2762544,{x:y,y:.42,z:g});for(let y=0;y<6;y++)t.box(.004,.012,.004,2762544,{x:Math.cos(y)*.081,y:.8+y*.01,z:Math.sin(y)*.081});for(let y=0;y<4;y++)t.box(.01,.14,.09,4012612,{rx:0,ry:y*Math.PI/2,x:Math.sin(y*Math.PI/2)*.1,z:Math.cos(y*Math.PI/2)*.1})}return{body:t.build(),win:i.empty?null:i.build()}}var od=16,we={temperate:[9418300,10797631,8037950,12897352,14078544,11847236,10271808,7117882],jungle:[5214010,6266944,4161338,6989886,14717002],pine:[2377306,2904160,2047058,3103320],palm:[8038458,9418047,7248436,10729540],bush:[7314492,8824899,10135114],dry:[11903834,11115090,12889442],tuft:[11061580,12439634,9616198,13817436,11978314],flower:[11893472,15760040,16777215,15911244,14831690],violet:[10118870,11832040,8672708,13081840,10514656],rock:[11578018,10327951,12762290],rockDark:[4866640,5919072,3946052],ice:[16055295,14676987,13167862],floe:[16777215,15923967,15135995,5822676,4179144,8381660],wheat:[16766544,16763966,16769136,16302644],cypress:[11913290,10927684,12767061],coral:[15225418,15890522,14042490,15899194,11557584,16747168],weed:[4165466,5218400,3111504],pampa:[15258234,14270570,15785098,13482080,14731376],fern:[9418812,11060292,8038458,12635212,6986808],lily:[6266426,7843907,5214010,9223240],tulip:[9064406,10314470,7618752,11566320]};function Ec(n=6,e=.24,t=.09,i=.05,s=1,r=0){let o=Rt("touffe"+s),a=[],c=[],l=[],h=[0,.4,.75,1],u=[1,.85,.55,0];for(let f=0;f<n;f++){let m=f/n*Math.PI*2+o()*.6,y=e*(.7+o()*.5),g=t*(.6+o()*.8),p=Math.cos(m),x=Math.sin(m),b=-x,_=p,S=o()*6.28,w=Math.sqrt(o())*r,v=Math.cos(S)*w,M=Math.sin(S)*w,R=h.map(C=>[v+p*(.015+g*C*C),y*C,M+x*(.015+g*C*C)]),A=(C,H)=>[R[C][0]+b*i*u[C]*H*.5,R[C][1],R[C][2]+_*i*u[C]*H*.5],I=C=>.72+h[C]*.5,N=[p*.35,.94,x*.35],L=(C,H)=>{a.push(...C),c.push(...N);let k=I(H);l.push(k,k,k*.92)};for(let C=0;C<3;C++){let H=A(C,-1),k=A(C,1),B=A(C+1,-1),Q=A(C+1,1);C<2?(L(H,C),L(k,C),L(Q,C+1),L(H,C),L(Q,C+1),L(B,C+1)):(L(H,C),L(k,C),L(B,C+1))}}let d=new Ze;return d.setAttribute("position",new Fe(a,3)),d.setAttribute("normal",new Fe(c,3)),d.setAttribute("color",new Fe(l,3)),d}function Ah(n,e){let t=n.attributes.position,i=n.attributes.normal,s=new D;for(let r=0;r<t.count;r++)s.set(t.getX(r),t.getY(r)-e,t.getZ(r)).normalize(),i.setXYZ(r,s.x,s.y,s.z);return n}function Y1(){let n=(f,m=.03)=>new Je().cyl(m*.7,m,f,5,8016438).build(),e={};e.round={crown:Ah(new Je().ball(.19,16777215,{y:.35},2).ball(.13,16777215,{x:.11,y:.3,z:.04},1).ball(.12,16777215,{x:-.09,y:.31,z:-.08},1).ball(.12,16777215,{x:-.02,y:.46,z:.07},1).build(),.3),trunk:n(.24),sway:.05,shadow:!0},e.cypress={crown:Ah(new Je().ball(.12,16777215,{y:.4,sy:2.7},1).build(),.4),trunk:n(.1),sway:.05,shadow:!0},e.pine={crown:new Je().cone(.16,.32,8,16777215,{y:.1}).cone(.135,.3,8,16777215,{y:.3}).cone(.105,.28,8,16777215,{y:.5}).cone(.07,.26,8,16777215,{y:.68}).build(),trunk:n(.14),sway:.03,shadow:!0};let t=new Je;for(let f=0;f<4;f++)t.cyl(.018,.024,.15,5,f%2?9071172:8018490,{y:f*.14,x:f*f*.008,rz:-f*.08});let i=new Je;for(let f=0;f<13;f++){let m=f/13*Math.PI*2+f%2*.2,y=f%2?.3:.38,g=f%2?.1:.04,p=Math.cos(m),x=Math.sin(m),b=w=>[p*y*w,g*Math.sin(w*Math.PI)*1.6-.2*w*w,x*y*w],_=[.012,.042,.036,.02,0],S=[];for(let w=0;w<4;w++){let v=b(w/4),M=b((w+1)/4),R=_[w],A=_[w+1],I=[v[0]-x*R,v[1]-R*.5,v[2]+p*R],N=[v[0]+x*R,v[1]-R*.5,v[2]-p*R],L=[M[0]-x*A,M[1]-A*.5,M[2]+p*A],C=[M[0]+x*A,M[1]-A*.5,M[2]-p*A];S.push(v,I,L,v,L,M,v,M,C,v,C,N)}i.add(ld(S),16777215)}i.ball(.035,8018490,{});let s=i.build();e.palm={crown:ad(s.clone(),.12,.6,0),trunk:t.build(),sway:.09,shadow:!0,double:!0},e.fanpalm={crown:ad(s,0,.13,0),sway:.07,shadow:!0,double:!0},e.pampa={crown:Ec(14,.5,.13,.05,2),sway:.18,swayBase:0,double:!0},e.fern={crown:Ec(9,.17,.2,.15,3),sway:.08,swayBase:0,double:!0},e.bush={crown:Ah(new Je().ball(.12,16777215,{y:.07,sy:.8},1).build(),.04),sway:.03,shadow:!0},e.rock={crown:new Je().add(new In(.12),16777215,{y:.03,sy:.7}).build(),shadow:!0},e.tuft={crown:Ec(7,.24,.085,.085),sway:.22,swayBase:0,double:!0},e.lawn={crown:Ec(34,.2,.07,.075,4,.3),sway:.2,swayBase:0,double:!0};let r=new Je;for(let f=0;f<9;f++){let m=f*2.4,y=f?.025+f%3*.018:0,g=Math.cos(m)*y,p=Math.sin(m)*y,x=.17+f%4*.02;r.cyl(.003,.004,x,3,14200908,{x:g,z:p}),r.add(new Dn(.024,0),16777215,{x:g*1.15,y:x+.012,z:p*1.15,sy:2,sx:.85})}r.add(new Dn(.06,0),15778900,{y:.06,sy:1.2}),e.wheat={crown:r.build(),sway:.1,swayBase:.05};let o=new Je;for(let f=0;f<5;f++){let m=f*1.3;o.cyl(.012,.022,.16+f%2*.06,5,16777215,{x:Math.cos(m)*.04,z:Math.sin(m)*.04,rz:Math.cos(m)*.5,rx:-Math.sin(m)*.5}),o.ball(.03,16777215,{x:Math.cos(m)*.1,y:.17+f%2*.05,z:Math.sin(m)*.1})}o.ball(.06,16777215,{y:.03,sy:.6}),e.coral={crown:o.build(),sway:.04,swayBase:.05};let a=new Je().cyl(.08,.08,.008,7,6266426);for(let f=0;f<6;f++){let m=f*Math.PI/3;a.cone(.022,.06,4,f%2?13073128:15317238,{x:Math.cos(m)*.022,y:.008,z:Math.sin(m)*.022,rz:Math.cos(m)*.6,rx:-Math.sin(m)*.6})}a.ball(.014,16767050,{y:.03}),e.lilyf={crown:a.build()};let c=new Je;for(let f=0;f<3;f++){let m=(f-1)*.035,y=.32+f*.05;c.cyl(.006,.008,y,3,8034874,{x:m,z:f%2*.03}),c.cyl(.018,.018,.07,6,8014378,{x:m,y:y-.08,z:f%2*.03})}e.cattail={crown:c.build(),sway:.1,swayBase:0};let l=new Je;for(let f=0;f<3;f++){let m=f*2.1;l.lathe([[.012,0],[.018,.12],[.026,.24],[.045,.3],[.04,.31]],7,(y,g)=>g>.26?14213210:12109882,{x:Math.cos(m)*.04,z:Math.sin(m)*.04,rz:Math.cos(m)*.2,rx:-Math.sin(m)*.2})}e.pitcher={crown:l.build(),sway:.06,swayBase:.05};let h=new Je;h.cyl(.006,.008,.12,3,6265402),h.lathe([[0,0],[.03,.01],[.042,.05],[.036,.09],[.028,.095]],6,16777215,{y:.11}),h.add(ld([[0,.02,0],[.06,.08,.01],[.01,.1,0]]),6987840,{}),e.tulip={crown:h.build(),sway:.08,swayBase:.02,double:!0},e.flower={crown:new Je().ball(.025,16777215,{y:.05}).build()};let u=new Je().ball(.13,6068794,{y:.09,sy:.85});for(let f=0;f<9;f++){let m=f*2.4,y=.05+f%3*.04;u.ball(.028,f%4?14826058:16743050,{x:Math.cos(m)*.11,y:y+.04,z:Math.sin(m)*.11})}e.fbush={crown:u.build(),sway:.03,shadow:!0};let d=new Je;for(let f=0;f<3;f++)d.cone(.012,.28+f*.05,4,16777215,{x:(f-1)*.03,z:f%2*.03});return e.reed={crown:d.build(),sway:.15,swayBase:0},e.lily={crown:new Je().cyl(.08,.08,.008,7,16777215).build()},e.floe={crown:new Je().cyl(.2,.24,.035,7,16777215,{sx:1.25}).build(),shadow:!0},e.ice={crown:new Je().ball(.26,16777215,{y:0,sy:.4}).build(),shadow:!0},e}function ad(n,e,t,i){return n.translate(e,t,i),n}function ld(n){let e=new Ze;return e.setAttribute("position",new Fe(n.flat(),3)),e}var cd=[14254635,13214010,11884074,14725184,10119722,8364090],hd=[11065440,10474330,11919472,15906255,16777215],Z1=new Set(["round","bush","fbush"]),$1=new Set(["tulip","lilyf","flower"]),J1=n=>{let e=Math.sin(n.dx*127.1+n.dz*311.7+n.s*74.7)*43758.5453;return e-Math.floor(e)};function K1(n,e,t){if(t===2)return[e.color,1];let i=J1(e);return $1.has(n)?[e.color,t===1?1.15:t===3?.5:0]:n==="tuft"||n==="lawn"||n==="reed"?[t===0?11905144:t===3?12889442:12116064,t===0?.7:1]:Z1.has(n)?t===0?[9075302,.45]:t===3?[cd[Math.floor(i*cd.length)],1]:[i<.18?hd[3+(i<.07?1:0)]:hd[Math.floor(i*3)],1]:[e.color,1]}var Tc=class{constructor(e){this.e=e,this.group=new ft,this.group.name="vegetation",e.scene.add(this.group),this.K=Y1(),this.items=[],this.meshes={},this.secteurs={},this.trunkMat=Oi({snow:!1}),this.scale=1,this.season=2}clear(){this.items=[]}clearCell(e){this.items=this.items.filter(t=>t.cell!==e)}setSeason(e){e!==this.season&&(this.season=e,this.rebuild())}add(e,t,i,s,r,o,a){this.items.push({kind:e,cell:t,dx:i,dz:s,s:r,ry:o,color:a})}populateCell(e,t){if(e.building?.type==="champ"){let c=e.building.rot,l=.115/Math.sqrt(Math.max(.4,this.e.q?.grass??1));for(let h=-8;h<=8;h++)for(let u=-9;u<=9;u++){let d=u*l+(h%2?l/2:0),f=h*l*.9;if(Math.abs(f)>.72||Math.abs(d)>.84-Math.abs(f)*.577-.06)continue;let m=d*Math.cos(c)+f*Math.sin(c),y=-d*Math.sin(c)+f*Math.cos(c);this.add("wheat",e,m+(t()-.5)*.04,y+(t()-.5)*.04,.95+t()*.4,t()*6.28,t.pick(we.wheat))}return}if(e.building||e.road||e.rail||e.lava||e.reserve)return;let i=[],s=(c=.24,l=.72)=>{for(let h=0;h<16;h++){let u=t()*Math.PI*2,d=Math.sqrt(t())*l,f=Math.cos(u)*d,m=Math.sin(u)*d;if(i.every(y=>(y[0]-f)**2+(y[1]-m)**2>c*c))return i.push([f,m]),[f,m]}return null},r=this.e.q?.grass??1,o=(c,l,h,u=.8,d=1.25,f,m)=>{c==="tuft"&&(h=Math.round(h*3.4*r),u*=1.3,d*=1.3);for(let y=0;y<h;y++){let g=s(f,m);g&&this.add(c,e,g[0],g[1],u+t()*(d-u),t()*6.28,t.pick(l))}},a=(c,l)=>t.int(c,l);if(e.abri=_c(e),e.abri&&e.biome==="shallow"){if(t()<.5)for(let c=a(1,2);c--;){let l=s(.42,.5);if(l)for(let h=0;h<3;h++){let u=h*2.1+t()*.6;this.add(h?"lily":"lilyf",e,l[0]+Math.cos(u)*.14,l[1]+Math.sin(u)*.14,1.2+t()*.7,t()*6.28,h?t.pick(we.lily):16777215)}}t()<.3&&o("pitcher",[16777215],a(1,2),1.2,1.9,.2),t()<.3&&o("reed",we.pampa,a(1,3),.9,1.4,.14),t()<.2&&o("cattail",[16777215],1,.9,1.3);return}switch(e.biome){case"forest":o("lawn",we.tuft,a(1,2),.9,1.3,.3,.4),o("round",we.temperate,a(6,9),.8,1.3,.2),t()<.4&&o("pine",we.pine,a(1,2)),t()<.3&&o("cypress",we.cypress,1),o("fern",we.fern,a(1,3),.9,1.5,.14),o("tuft",we.tuft,a(2,4),1,1.5,.1);break;case"meadow":o("lawn",we.tuft,a(2,4),.8,1.2,.3,.42),t()<.3&&o("fern",we.fern,a(1,3),.9,1.4,.14),t()<.3&&o("tulip",we.tulip,a(6,12),1,1.6,.1),t()<.2&&o("fbush",[16777215],a(1,2)),t()<.55&&o("round",we.temperate,a(1,4)),o("tuft",we.tuft,a(5,9),1,1.7,.09),o("flower",we.flower,a(1,4),.8,1.3,.1),t()<.2&&o("bush",we.bush,1);break;case"grass":o("lawn",we.tuft,a(2,4),.8,1.2,.3,.42),t()<.25&&o("fern",we.fern,a(1,3),.9,1.4,.14),t()<.12&&o("pampa",we.pampa,a(1,3),.7,1.1,.14),t()<.12&&o("tulip",we.tulip,a(4,9),1,1.5,.1),t()<.12&&o("fbush",[16777215],1),t()<.4&&o("round",we.temperate,a(1,3)),t()<.15&&o("cypress",we.cypress,1),t()<.4&&o("bush",we.bush,a(1,2)),o("tuft",we.tuft,a(4,8),1,1.7,.09),t()<.3&&o("flower",we.flower,a(1,3),.8,1.2,.1);break;case"jungle":o("lawn",we.tuft,a(1,2),.9,1.3,.3,.4),t()<.25&&o("fbush",[16777215],a(1,2)),o("palm",we.palm,a(4,7),.9,1.9,.2),o("round",we.jungle,a(1,3),.9,1.3),o("fanpalm",we.palm,a(1,3),.8,1.3,.2),o("fern",we.fern,a(3,6),1,1.7,.13),o("bush",we.jungle,a(0,2)),o("tuft",we.tuft,a(2,5),1.2,1.8,.1);break;case"savanna":t()<.35&&o("palm",we.palm,1,.9,1.2),t()<.3&&o("bush",we.dry,1),t()<.6&&o("pampa",we.pampa,a(2,5),.8,1.3,.14),o("tuft",we.dry,a(3,6),1,1.7,.11);break;case"desert":t()<.3&&o("rock",we.rock,a(1,2),.6,1.4),t()<.15&&o("bush",we.dry,1,.6,.9),t()<.12&&o("palm",we.palm,1,.8,1);break;case"beach":e.temp>.5&&t()<.45&&o("palm",we.palm,a(1,3),.9,1.7),e.temp>.5&&t()<.2&&o("fanpalm",we.palm,a(1,2),.8,1.2),t()<.4&&o("pampa",we.pampa,a(2,5),.8,1.3,.13),t()<.3&&o("tuft",we.dry,a(1,2),.8,1.1,.12);break;case"tundra":o("pine",we.pine,a(5,9),.8,1.4,.17),t()<.3&&o("rock",we.rock,1),o("tuft",we.dry,a(0,2),.8,1.1,.12);break;case"snow":t()<.35&&o("pine",we.pine,a(1,3),.7,1.2),t()<.15&&o("rock",we.rock,1);break;case"rock":o("rock",we.rock,a(1,3),.7,1.6),t()<.6&&o("pine",we.pine,a(2,4),.8,1.3,.18),t()<.4&&o("bush",we.bush,1);break;case"volcanic":t()<.6&&o("rock",we.rockDark,a(1,3),.7,1.5);break;case"swamp":o("pampa",we.pampa,a(1,3),.8,1.2,.14),o("fern",we.fern,a(1,3),.9,1.4,.14),o("reed",we.dry.concat(we.tuft),a(2,4),.8,1.3,.14),o("cattail",[16777215],a(1,2),.8,1.2,.16),o("tuft",we.tuft,a(2,4),1,1.4,.1),t()<.4&&o("bush",we.bush,1);break;case"marsh":o("lily",[6266426,7843907,5214010],a(2,4),.6,1.3,.16),t()<.5&&o("lilyf",[16777215],a(1,2),.8,1.2,.16),o("reed",we.dry.concat(we.tuft),a(1,3),.8,1.3,.14),t()<.5&&o("cattail",[16777215],1,.9,1.2),t()<.35&&o("pitcher",[16777215],1,.9,1.3);break;case"reef":o("coral",we.coral,a(4,7),1,1.7,.2),t()<.4&&o("reed",we.weed,a(1,3),.8,1.3,.14);break;case"shallow":t()<.25&&o("reed",we.weed,a(1,3),.8,1.2,.14),e.temp>.55&&t()<.2&&o("coral",we.coral,a(1,2),.6,1.1);break}e.ice&&(o("ice",we.ice,a(1,2),.6,1.4,.4),o("floe",we.floe,a(3,6),.5,1.5,.3))}populate(e,t="veg"){let i=Rt(t+":veg");this.clear();for(let s of e.cells)this.populateCell(s,i);this.rebuild()}rebuild(){let e={};for(let l of this.items)(e[l.kind]||=[]).push(l);let t=new De,i=new It,s=new D,r=new D,o=new q,a=new D(0,1,0),c=new Set;for(let l of Object.keys(this.K)){let h=this.K[l],u={};for(let m of e[l]||[])(u[Math.floor(m.cell.x/od)+","+Math.floor(m.cell.z/od)]||=[]).push(m);let d=(this.mats||={})[l]||=(()=>{let m=Oi({snow:!["lily","lilyf","ice","floe","coral"].includes(l),sway:h.sway||0,swayBase:h.swayBase??.12});return h.double&&(m.side=yi),m.vertexColors=!0,l==="wheat"&&(m.emissive=new q(4862464),m.roughness=.75),m})();Object.keys(u).length||(u["0,0"]=[]);let f=null;for(let[m,y]of Object.entries(u)){let g=l+"|"+m;c.add(g);let p=this.secteurs[g];if(!p||p.cap<y.length){p&&(this.group.remove(p.crown),p.trunk&&this.group.remove(p.trunk),p.crown.dispose(),p.trunk?.dispose());let x=Math.max(8,Math.ceil(y.length*1.3)),b=new zi(h.crown,d,x);(l==="wheat"||!h.shadow)&&(b.userData.noAO=!0),b.castShadow=!!h.shadow,b.receiveShadow=!0;let _=null;h.trunk&&(_=new zi(h.trunk,this.trunkMat,x),_.castShadow=!0,_.receiveShadow=!0,this.group.add(_)),this.group.add(b),p=this.secteurs[g]={crown:b,trunk:_,cap:x}}y.forEach((x,b)=>{let _=x.cell,S=l==="lily"||l==="lilyf"||l==="ice"||l==="floe"?.005:_.h<0&&(l==="reed"||l==="cattail"||l==="pitcher")&&(_.biome==="marsh"||_.abri)?-.04:_.h;s.set(_.x+x.dx,S,_.z+x.dz),i.setFromAxisAngle(a,x.ry);let[w,v]=K1(l,x,this.season);r.setScalar((l==="coral"&&_.h<0?Math.min(x.s,Math.max(.35,(-_.h-.06)/.3)):x.s)*this.scale),t.compose(s,i,r),p.trunk&&p.trunk.setMatrixAt(b,t),v!==1&&(r.multiplyScalar(v),t.compose(s,i,r)),p.crown.setMatrixAt(b,t),p.crown.setColorAt(b,o.setHex(w))});for(let x of[p.crown,p.trunk])x&&(x.count=y.length,x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.boundingSphere.radius+=.6);p.crown.instanceColor&&(p.crown.instanceColor.needsUpdate=!0),f||=p}this.meshes[l]=f}for(let l of Object.keys(this.secteurs))if(!c.has(l)){let h=this.secteurs[l];h.crown.count=0,h.trunk&&(h.trunk.count=0)}}};var ti={centrale:{name:"Centrale",cat:"energie",energy:40},eolienne:{name:"\xC9olienne",cat:"energie",energy:5,wind:!0},solaire:{name:"Champ solaire",cat:"energie",energy:6,sun:!0},reacteur:{name:"R\xE9acteur compact",cat:"energie",energy:10},geothermie:{name:"G\xE9othermie",cat:"energie",energy:20},raffinerie:{name:"Raffinerie",cat:"industrie",energy:15},usine:{name:"Usine",cat:"industrie",energy:-4,variants:2},mine:{name:"Mine de cristaux",cat:"industrie",energy:-2},chimie:{name:"Complexe chimique",cat:"industrie",energy:-6},maisons:{name:"Maisons",cat:"ville",energy:-1,variants:5,pop:40},immeubles:{name:"Immeubles",cat:"ville",energy:-3,variants:5,pop:160},tours:{name:"Tours",cat:"ville",energy:-6,variants:3,pop:450},gratteciel:{name:"Gratte-ciel",cat:"ville",energy:-10,variants:2,pop:1200},port:{name:"Port",cat:"ville",energy:-2,rule:"coast"},phare:{name:"Phare",cat:"ville",energy:0,rule:"coast"},champ:{name:"Champ de bl\xE9",cat:"agri",energy:0},pivot:{name:"Pivot d'irrigation",cat:"agri",energy:-1},verger:{name:"Verger",cat:"agri",energy:0},serre:{name:"Serres",cat:"agri",energy:-1},ferme:{name:"Ferme",cat:"agri",energy:0},dome:{name:"D\xF4me de recherche",cat:"science",energy:-4},labo:{name:"Laboratoire",cat:"science",energy:-3},antennes:{name:"Radiot\xE9lescopes",cat:"science",energy:-2},meteo:{name:"Station m\xE9t\xE9o",cat:"science",energy:-1},fusee:{name:"Pas de tir",cat:"science",energy:-10}};var na=class{constructor(e,t,i){this.group=e,this.mat=t,this.shadow=i,this.reset()}reset(){this.mesh&&(this.group.remove(this.mesh),this.mesh.dispose()),this.nI=0,this.maxI=256,this.nV=0,this.maxV=3e5;let e=this.mesh=new so(this.maxI,this.maxV,0,this.mat);e.castShadow=this.shadow,e.receiveShadow=!0,e.frustumCulled=!1,this.group.add(e)}add(e){let t=this,i=e.attributes.position.count,s=[];t.nV+i>t.maxV&&t.mesh.setGeometrySize(t.maxV=Math.max(t.maxV*2,t.nV+i),0),t.nV+=i;let r=t.mesh.addGeometry(e);return{instanceMatrix:{},get count(){return s.length},set count(o){for(;s.length<o;)t.nI>=t.maxI&&t.mesh.setInstanceCount(t.maxI*=2),t.nI++,s.push(t.mesh.addInstance(r));for(;s.length>o;)t.nI--,t.mesh.deleteInstance(s.pop())},setMatrixAt(o,a){o>=s.length&&(this.count=o+1),t.mesh.setMatrixAt(s[o],a)}}}},Ac=new D(0,1,0),ud=new It,Rh=new D,Ch=new D,Rc=class{constructor(e){this.e=e,this.group=new ft,this.group.name="buildings",e.scene.add(this.group),this.items=new Map,this.meshes={},this.models={},this.dirty=new Set,this.bodyMat=Oi({snow:!0,roughness:.7,rim:!0}),this.winMat=new Gi({vertexColors:!0}),this.neonMat=new Gi({vertexColors:!0}),this.lots={body:new na(this.group,this.bodyMat,!0),win:new na(this.group,this.winMat,!1),neon:new na(this.group,this.neonMat,!1)},this.rockets=new Map,this.buildModels(),this.rocketGeo=ia("fusee"),this.rocketGeo.body.scale(1.5,1.5,1.5)}buildModels(){for(let e of Object.keys(ti)){let t=ti[e];this.models[e]=new Array(t.variants||1)}}setHouseStyle(e){ei.houses!==e&&(ei.houses=e,this.resetModels(),this.e.emit("plotstyle",ei.plots))}setPlotStyle(e){ei.plots===e&&this._styled||(ei.plots=e,this._styled=!0,this.e.plotStyle=e,this.resetModels(),this.e.emit("plotstyle",e))}resetModels(){for(let e in this.lots)this.lots[e].reset();this.meshes={},this.buildModels();for(let e of Object.keys(ti))this.dirty.add(e)}model(e,t=0){let i=this.models[e],s=t%i.length;return i[s]||=Bn[e](Rt(e+s),s)}canPlace(e,t){return!(!e||e.h<0||e.lava||e.building||e.road||e.rail||e.reserve||ti[t].rule==="coast"&&!e.coast)}autoRot(e,t,i=Math.random){if(t==="fusee")return-Math.PI/2;if(ti[t].rule==="coast"){let s=e.n.findIndex(r=>r&&r.h<0&&r.biome!=="marsh");if(s>=0)return Math.PI/2-s*Math.PI/3-(ti[t].quai||0)}return Math.floor(i()*6)*Math.PI/3}add(e,t,{variant:i,rot:s,animate:r=!0,rng:o=Math.random}={}){if(!this.canPlace(e,t))return null;let a=ti[t],c={cell:e,type:t,variant:i??Math.floor(o()*(a.variants||1)),rot:s??this.autoRot(e,t,o),born:r?this.e.time:-99,acc:Math.random(),phase:Math.random()*6.28};e.building=c,this.items.set(e.i,c);let l=this.e.vegetation;return l&&(l.clearCell(e),t==="champ"&&(l.populateCell(e,Rt("ble"+e.i)),r&&l.rebuild())),this.dirty.add(t),t==="fusee"&&this._addRocket(c),this.e.emit("buildings",{added:c}),c}remove(e){let t=e?.building;return t?(this.items.delete(e.i),e.building=null,this.dirty.add(t.type),t.type==="champ"&&this.e.vegetation&&(this.e.vegetation.clearCell(e),this.e.vegetation.rebuild()),t.type==="fusee"&&this._removeRocket(t),this.e.emit("buildings",{removed:t}),t):null}clear(){for(let e of this.items.values())e.cell.building=null,e.type==="fusee"&&this._removeRocket(e);this.items.clear();for(let e of Object.keys(ti))this.dirty.add(e)}energyOf(e){let t=ti[e.type],i=t.energy,s=this.e.weather?.s,r=this.e.ambiance?.s;return t.wind&&(i*=.2+(s?s.wind:.4)*1.6),t.sun&&(i*=(1-(r?r.night:0))*(1-(s?s.cloud*.6:0))),Math.round(i)}totals(){let e=0,t=0,i=0;for(let s of this.items.values()){let r=this.energyOf(s);r>0?e+=r:t-=r,i+=ti[s.type].pop||0}return{prod:e,cons:t,pop:i,count:this.items.size}}baseMatrix(e,t=new De,i=1){ud.setFromAxisAngle(Ac,e.rot);let s=ei.plots==="herbe"&&this.model(e.type,e.variant).usesPlot?.035:0;return t.compose(Rh.set(e.cell.x,e.cell.h-s,e.cell.z),ud,Ch.set(1,i,1))}_ensure(e,t,i){let s=this.meshes[e]||=[],r=s[t];if(r)return r;let o=this.model(e,t),a=this.lots,c=(l,h)=>l?h.add(l):null;return o._geo||(o._geo={body:o.body.build(),win:o.win.empty?null:o.win.build(),neon:o.neon.empty?null:o.neon.build()}),r=s[t]={mod:o,body:c(o._geo.body,a.body),win:c(o._geo.win,a.win),neon:c(o._geo.neon,a.neon),parts:o.parts.map(l=>({def:l,inst:c(l.geo,l.glow?a.win:a.body)}))},r}rebuild(e){let t={};for(let r of this.items.values())r.type===e&&(t[r.variant]||=[]).push(r);let i=this.models[e].length,s=new De;for(let r=0;r<i;r++){let o=t[r]||[];if(!o.length&&!this.meshes[e]?.[r])continue;let a=this._ensure(e,r,o.length);o.forEach((c,l)=>{let h=this.e.time-c.born,u=h<.7?j1(lt(h/.7,0,1)):1;this.baseMatrix(c,s,Math.max(.01,u)),a.body.setMatrixAt(l,s),a.win?.setMatrixAt(l,s),a.neon?.setMatrixAt(l,s)});for(let c of[a.body,a.win,a.neon])c&&(c.count=o.length,c.instanceMatrix.needsUpdate=!0);for(let c of a.parts)c.inst.count=o.length;a.list=o}}_addRocket(e){let t=new ft,i=new Ye(this.rocketGeo.body,this.bodyMat);i.castShadow=!0,t.add(i),this.group.add(t),this.rockets.set(e,{g:t,state:"pad",t:0,y:0,v:0})}_removeRocket(e){let t=this.rockets.get(e);t&&(this.group.remove(t.g),this.rockets.delete(e))}launch(e){let t=e?.building&&this.rockets.get(e.building);return t&&t.state==="pad"?(t.state="ignite",t.t=0,!0):!1}update(e,t){let i=He.uNight.value;this.winMat.color.setRGB(.42+i*1.5,.5+i*1.2,.6+i*.7),this.neonMat.color.setScalar(1+i*1.6);for(let h of this.items.values())t-h.born<.75&&this.dirty.add(h.type);for(let h of this.dirty)this.rebuild(h);this.dirty.clear();let s=this.e.weather?.s.wind??.4,r=new De,o=new De,a=new De,c=new D,l=this.e.particles;for(let h in this.meshes)for(let u of this.meshes[h])if(!(!u||!u.list)){for(let d of u.parts){let f=d.def,m=f.speed==="wind"?2+s*14:f.speed==="windfast"?.6+s*6:f.speed;u.list.forEach((y,g)=>{if(this.baseMatrix(y,r),f.move){d.inst.setMatrixAt(g,r.multiply(f.move(t+y.phase,a)));return}o.makeTranslation(f.pivot[0],f.pivot[1],f.pivot[2]);let p=t*m+y.phase;f.axis==="z"?a.makeRotationZ(p):f.axis==="x"?a.makeRotationX(p):a.makeRotationY(p),r.multiply(o).multiply(a),d.inst.setMatrixAt(g,r)}),d.inst.instanceMatrix.needsUpdate=!0}l&&u.mod.emitters.length&&u.list.forEach(d=>{this.baseMatrix(d,r);for(let f of u.mod.emitters)for(d.acc+=e*f.rate;d.acc>=1;)d.acc-=1,c.set(f.x,f.y,f.z).applyMatrix4(r),l.emit(f.type,c.x,c.y,c.z)})}for(let[h,u]of this.rockets){let d=this.baseMatrix(h,r);if(u.t+=e,u.state==="ignite"){if(l)for(let f=0;f<3;f++)c.set(-0,.1,0).applyMatrix4(d),l.emit("fire",c.x,c.y+.1,c.z),l.emit("steam",c.x+(Math.random()-.5),c.y,c.z+(Math.random()-.5));u.t>2&&(u.state="fly",u.t=0,u.v=.2)}else u.state==="fly"?(u.v+=e*(1.2+u.v*.8),u.y+=u.v*e,l&&(c.set(0,u.y,0).applyMatrix4(d),l.emit("fire",c.x,c.y,c.z),l.emit("fire",c.x,c.y-.1,c.z),Math.random()<.8&&l.emit("smoke",c.x,c.y-.2,c.z)),u.y>80&&(u.state="gone",u.t=0,u.g.visible=!1)):u.state==="gone"&&u.t>15&&(u.state="pad",u.y=0,u.v=0,u.g.visible=!0);u.g.matrixAutoUpdate=!1,u.g.matrix.copy(d).multiply(o.makeTranslation(0,.115+u.y,.05)),u.g.matrixWorldNeedsUpdate=!0}}};function j1(n){return 1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2)}function fd(n){let e=[0];for(let s=1;s<n.length;s++)e.push(e[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));let t=e[e.length-1];return{L:t,at:s=>{s=Math.max(0,Math.min(t,s));let r=1;for(;r<e.length-1&&e[r]<s;)r++;let o=n[r-1],a=n[r],c=e[r]-e[r-1]||1,l=(s-e[r-1])/c,h=(a[0]-o[0])/c,u=(a[1]-o[1])/c;return{x:o[0]+(a[0]-o[0])*l,z:o[1]+(a[1]-o[1])*l,tx:h,tz:u}}}}function Q1(){let n=document.createElement("canvas");n.width=128,n.height=64;let e=n.getContext("2d");e.fillStyle="#f4efe6",e.font="bold 46px Rubik, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("STOP",64,34);let t=new _s(n);return t.colorSpace=Vt,t.anisotropy=4,t}var Cc=class{constructor(e,t,i){this.e=e,this.mat=Oi({snow:!0,roughness:.95}),this.neonMat=t,this.winMat=i||t,this.group=new ft,this.group.name="roads",e.scene.add(this.group),this.lamps=[];let s=new Je;s.box(.016,.34,.016,4867668),s.box(.012,.012,.11,4867668,{y:.33,z:.05}),this.poleGeo=s.build(),this.headGeo=new Je().box(.045,.02,.06,16769192,{y:.315,z:.1}).build(),this.stopMat=new Gi({map:Q1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.stopGeo=new ri(.2,.1).rotateX(-Math.PI/2)}rebuild(){for(let p of[...this.group.children])this.group.remove(p),p.geometry!==this.poleGeo&&p.geometry!==this.headGeo&&p.geometry!==this.stopGeo&&p.geometry.dispose();this.lamps=[];let e=this.e.grid;if(!e)return;let t=new Is,i=new Is,s=ei.plots==="herbe",r=ei.roads==="terre",o=new q(r?11770482:s?8420214:z.asph),a=new q(s?15910986:16052198),c=new q(s?14196848:16757611),l=[0,1,0],h=s?.135:.17,u=.866,d=[],f=(p,x,b,_,S,w,v,M,R=.05)=>{let A=Math.max(1,Math.ceil((b-x)/R)),I=null;for(let N=0;N<=A;N++){let L=p.at(x+(b-x)*N/A),C=-L.tz,H=L.tx,k=[[L.x+C*_,w,L.z+H*_],[L.x+C*S,w,L.z+H*S]];I&&v.quad(I[0],k[0],k[1],I[1],M,M,M,M,l),I=k}},m=(p,x,b,_)=>{if(f(p,0,p.L,-h,h,x,t,o),!r){f(p,b,p.L-_,h-.035,h-.012,x+.002,i,c),f(p,b,p.L-_,-h+.012,-h+.035,x+.002,i,c);for(let S=b+.08;S<p.L-_-.08;S+=.22)f(p,S,S+.09,-.012,.012,x+.002,t,a,.09)}},y=(p,x,b)=>{for(let _=0;_<16;_++){let S=_*Math.PI/8,w=S+Math.PI/8;t.tri([p.x,x,p.z],[p.x+Math.cos(S)*b,x,p.z+Math.sin(S)*b],[p.x+Math.cos(w)*b,x,p.z+Math.sin(w)*b],o,o,o,l)}},g=(p,x,b,_)=>{r||this.lamps.push({x:p,y:b,z:x,ry:_})};for(let p of e.cells){if(!p.road)continue;let x=p.h+.014,b=[];p.n.forEach((S,w)=>{$o(p,S)&&b.push(w)});let _=S=>{let w=Math.PI/3*S;return[p.x+Math.cos(w)*u,p.z+Math.sin(w)*u]};if(b.length===0)y(p,x,.24);else if(b.length===2){let S=_(b[0]),w=_(b[1]),v=[];for(let R=0;R<=12;R++){let A=R/12,I=1-A;v.push([I*I*S[0]+2*I*A*p.x+A*A*w[0],I*I*S[1]+2*I*A*p.z+A*A*w[1]])}let M=fd(v);if(m(M,x,0,0),(p.q+p.r)%2===0){let R=M.at(M.L/2);g(R.x-R.tz*(h+.08),R.z+R.tx*(h+.08),x,Math.atan2(R.tz,-R.tx))}}else{let S=b.length>=3;S||y(p,x,h),S&&y(p,x,.24);for(let w of b){let v=_(w),M=fd([[p.x,p.z],v]);if(m(M,x,S?.42:.12,0),S&&!r){f(M,.3,.33,0,h-.02,x+.003,t,a,.03);for(let A=-3;A<=3;A++){let I=A*.045;f(M,.35,.41,I-.014,I+.014,x+.003,t,a,.06)}let R=M.at(.52);d.push({x:R.x+R.tz*.085,y:x+.004,z:R.z-R.tx*.085,ry:Math.atan2(R.tx,R.tz)})}if(!S||(p.i+w)%2===0){let R=M.at(.6);g(R.x-R.tz*(h+.08),R.z+R.tx*(h+.08),x,Math.atan2(R.tz,-R.tx))}}}}if(t.p.length){let p=new Ye(t.build(),this.mat);p.receiveShadow=!0,this.group.add(p)}if(i.p.length&&this.group.add(new Ye(i.build(),this.neonMat)),this.lamps.length){let p=new De,x=new It,b=new zi(this.poleGeo,this.mat,this.lamps.length),_=new zi(this.headGeo,this.winMat,this.lamps.length);this.lamps.forEach((S,w)=>{x.setFromAxisAngle(Ac,S.ry),p.compose(Rh.set(S.x,S.y,S.z),x,Ch.set(1,1,1)),b.setMatrixAt(w,p),_.setMatrixAt(w,p)}),b.castShadow=!0,b.frustumCulled=_.frustumCulled=!1,this.group.add(b,_)}if(d.length){let p=new zi(this.stopGeo,this.stopMat,d.length),x=new De,b=new It;d.forEach((_,S)=>{b.setFromAxisAngle(Ac,_.ry),x.compose(Rh.set(_.x,_.y,_.z),b,Ch.set(1,1,1)),p.setMatrixAt(S,x)}),p.frustumCulled=!1,p.renderOrder=3,this.group.add(p)}this.e.emit("roads")}},Pc=class{constructor(e){this.e=e,this.mat=Oi({snow:!0,roughness:.9}),this.group=new ft,this.group.name="rails",e.scene.add(this.group),this.lines=[]}clear(){for(let e of[...this.group.children])this.group.remove(e),e.geometry.dispose();this.lines=[]}add(e){for(let f of e)f.rail=!0;let t=e.map(f=>new D(f.x,f.h+.03,f.z)),i=new Ms(t,!1,"centripetal",.5);this.lines.push({cells:e,curve:i});let s=i.getLength(),r=Math.ceil(s/.06),o=new Is,a=new q(10129284),c=new q(6965814),l=new q(14212324),h=[0,1,0],u=null;for(let f=0;f<=r;f++){let m=f/r,y=i.getPointAt(m),g=i.getTangentAt(m),p=new D(-g.z,0,g.x).normalize();if(u){let x=(b,_,S,w)=>o.quad([u.p.x+u.s.x*b,u.p.y+S,u.p.z+u.s.z*b],[y.x+p.x*b,y.y+S,y.z+p.z*b],[y.x+p.x*_,y.y+S,y.z+p.z*_],[u.p.x+u.s.x*_,u.p.y+S,u.p.z+u.s.z*_],w,w,w,w,h);x(-.17,.17,-.005,a),x(.07,.095,.03,l),x(-.095,-.07,.03,l)}if(f%2===0){let x=new D().copy(g).multiplyScalar(.022),b=y.clone().addScaledVector(p,-.14),_=y.clone().addScaledVector(p,.14);o.quad([b.x-x.x,b.y+.012,b.z-x.z],[_.x-x.x,_.y+.012,_.z-x.z],[_.x+x.x,_.y+.012,_.z+x.z],[b.x+x.x,b.y+.012,b.z+x.z],c,c,c,c,h)}u={p:y,s:p}}let d=new Ye(o.build(),this.mat);return d.receiveShadow=!0,this.group.add(d),this.lines[this.lines.length-1]}},Ic=class{constructor(e,t){this.e=e,this.bodyMat=t,this.group=new ft,this.group.name="power",e.scene.add(this.group),this.pylonGeo=Bn.pylone().body.build(),this.woodGeo=this.pylonGeo.clone();let i=this.woodGeo.attributes.color,s=new q;for(let r=0;r<i.count;r+=3){s.setHex([8016436,6964780,8806460][r/3%3]);for(let o=0;o<3;o++)i.setXYZ(r+o,s.r,s.g,s.b)}this.lineCount=0,this.cableMat=new $n({color:2762288}),this.pylons=[],this.segments=[]}clear(){for(let e of[...this.group.children])this.group.remove(e),e.geometry?.dispose();this.pylons=[],this.segments=[],this.cables=[],this.pulses=null,this.lineCount=0}add(e){let t=this.lineCount++%2===1,i=o=>o&&o.h>=0&&!o.road&&!o.rail&&!o.building&&!o.lava,s=[];if(e.forEach((o,a)=>{if(a%2!==0&&a!==e.length-1)return;let c=a===0||a===e.length-1;if(o.road||o.rail||o.building&&!c){let l=e[Math.max(a-1,0)],h=e[Math.min(a+1,e.length-1)];o=o.n.filter(u=>i(u)&&Math.abs(u.h-o.h)<.6).sort((u,d)=>Math.hypot(u.x-l.x,u.z-l.z)+Math.hypot(u.x-h.x,u.z-h.z)-Math.hypot(d.x-l.x,d.z-l.z)-Math.hypot(d.x-h.x,d.z-h.z))[0]}!o||s.includes(o)||(i(o)&&(o.reserve=!0,this.e.vegetation?.clearCell(o)),s.push(o))}),s.length<2)return;let r=[];s.forEach((o,a)=>{let c=s[Math.min(a+1,s.length-1)],l=s[Math.max(a-1,0)],h=Math.atan2(c.z-l.z,c.x-l.x),u=o.building?.42:0,d=o.x+Math.cos(h+Math.PI/2)*u,f=o.z+Math.sin(h+Math.PI/2)*u;this.pylons.push({x:d,y:o.h,z:f,ry:-h,wood:t,bout:a===0||a===s.length-1});let m=new D(Math.cos(h+Math.PI/2),0,Math.sin(h+Math.PI/2));r.push([new D(d,o.h+.93,f).addScaledVector(m,.23),new D(d,o.h+.93,f).addScaledVector(m,-.23)])});for(let o=0;o<r.length-1;o++)for(let a=0;a<2;a++)this.segments.push([r[o][a],r[o+1][a]]);for(let o=0;o<2;o++){let a=[];for(let c=0;c<r.length-1;c++){let l=r[c][o],h=r[c+1][o],u=l.distanceTo(h)*.06;for(let d=0;d<10;d++){let f=d/10,m=l.clone().lerp(h,f);m.y-=Math.sin(Math.PI*f)*u,a.push(m)}}if(r.length&&a.push(r[r.length-1][o].clone()),a.length>2){let c=[0];for(let l=1;l<a.length;l++)c.push(c[l-1]+a[l].distanceTo(a[l-1]));(this.cables||=[]).push({pts:a,cum:c,L:c[c.length-1]})}}}rebuild(){for(let r of[...this.group.children])this.group.remove(r),r.geometry?.dispose?.();if(!this.pylons.length)return;let e=new De,t=new It;for(let r of[!1,!0]){let o=this.pylons.filter(c=>!!c.wood===r);if(!o.length)continue;let a=new zi(r?this.woodGeo:this.pylonGeo,this.bodyMat,o.length);o.forEach((c,l)=>{t.setFromAxisAngle(Ac,c.ry),e.compose(new D(c.x,c.y,c.z),t,new D(1,1,1)),a.setMatrixAt(l,e)}),a.castShadow=!0,a.frustumCulled=!1,this.group.add(a)}let i=[];for(let[r,o]of this.segments){let c=r.distanceTo(o)*.06;for(let l=0;l<10;l++){let h=l/10,u=(l+1)/10,d=r.clone().lerp(o,h);d.y-=Math.sin(Math.PI*h)*c;let f=r.clone().lerp(o,u);f.y-=Math.sin(Math.PI*u)*c,i.push(d.x,d.y,d.z,f.x,f.y,f.z)}}let s=new Ze;s.setAttribute("position",new Fe(i,3)),this.group.add(new vs(s,this.cableMat))}_makePulses(){let e=this.cables.reduce((r,o)=>r+Math.max(2,Math.round(o.L/3)),0),t=new Ze;t.setAttribute("position",new vt(new Float32Array(e*3),3).setUsage(qi));let i=new Qe({uniforms:{uScale:{value:500},uColor:{value:new q(2.6,1.7,.6)}},vertexShader:"uniform float uScale; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(0.14 * uScale / -mv.z, 2.0, 16.0); }",fragmentShader:"uniform vec3 uColor; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); if (a < 0.02) discard; gl_FragColor = vec4(uColor * a, a); }",transparent:!0,depthWrite:!1,blending:vi}),s=new Pn(t,i);s.frustumCulled=!1,s.renderOrder=6,this.group.add(s),this.pulses={pts:s,n:e,list:[]};for(let r of this.cables){let o=Math.max(2,Math.round(r.L/3));for(let a=0;a<o;a++)this.pulses.list.push({c:r,off:a/o})}}update(e,t){if(this.cables?.length){(!this.pulses||!this.pulses.pts.parent)&&this._makePulses();let s=this.pulses.pts.geometry.attributes.position.array;this.pulses.list.forEach((r,o)=>{let a=r.c,c=(t*1.6/a.L+r.off)%1*a.L,l=1;for(;l<a.cum.length-1&&a.cum[l]<c;)l++;let h=a.pts[l-1],u=a.pts[l],d=(c-a.cum[l-1])/(a.cum[l]-a.cum[l-1]||1);s[o*3]=h.x+(u.x-h.x)*d,s[o*3+1]=h.y+(u.y-h.y)*d,s[o*3+2]=h.z+(u.z-h.z)*d}),this.pulses.pts.geometry.attributes.position.needsUpdate=!0,this.pulses.pts.material.uniforms.uScale.value=this.e.renderer.domElement.height/(2*Math.tan(ns.degToRad(this.e.camera.fov/2)))}let i=He.uNight.value;this.cableMat.color.setRGB(.16+i*1.6,.15+i*.55,.19+i*.3)}};var ls=(n,e)=>({h:n,...e}),Rr=[ls(0,{zen:1051706,hor:3812492,fog:3813258,sun:9215231,sunI:.95,hs:8024296,hg:2760284,hi:1.5,deep:1317990,shal:2971816,night:1,bloom:.85,tint:9472255,sat:1.25,exp:1.2}),ls(5,{zen:6120116,hor:13999298,fog:13869766,sun:16752262,sunI:1.3,hs:14067928,hg:5585510,hi:1.1,deep:3428510,shal:7325906,night:.5,bloom:.55,tint:16756944,sat:1.08,exp:1}),ls(7,{zen:10466022,hor:16303832,fog:16171222,sun:16762018,sunI:2.4,hs:16304356,hg:8018544,hi:1.2,deep:3105456,shal:8378578,night:.04,bloom:.5,tint:16761052,sat:1.06,exp:1,haze:.28}),ls(10,{zen:4165354,hor:11062516,fog:10274546,sun:16772296,sunI:3,hs:13027583,hg:11577504,hi:1.9,deep:1925304,shal:6084816,night:0,bloom:.3,tint:14871807,sat:1.08,exp:1,haze:.4}),ls(13,{zen:3113194,hor:12377336,fog:14215414,sun:16773842,sunI:3,hs:13421823,hg:12103846,hi:2,deep:1728438,shal:5823695,night:0,bloom:.28,tint:16777215,sat:1.05,exp:1}),ls(17,{zen:9414872,hor:16767116,fog:16766088,sun:16756800,sunI:3.3,hs:13676799,hg:10520696,hi:1.6,deep:5527748,shal:8829144,night:0,bloom:.5,tint:16766088,sat:1.2,exp:1,haze:.3}),ls(19,{zen:6974136,hor:16099722,fog:15247504,sun:16747098,sunI:1.8,hs:15247544,hg:5913176,hi:1.05,deep:3826856,shal:7128268,night:.3,bloom:.6,tint:16758944,sat:1.12,exp:1}),ls(21,{zen:2894982,hor:7628488,fog:7364808,sun:11565823,sunI:.9,hs:9470192,hg:2892888,hi:1.3,deep:1976962,shal:3828408,night:.85,bloom:.75,tint:10522879,sat:1.22,exp:1.12})];Rr.push({...Rr[0],h:24});var dd=[{id:"aube",name:"Aube rose",hour:7},{id:"matin",name:"Matin",hour:10},{id:"midi",name:"Midi",hour:13},{id:"dore",name:"Dor\xE9",hour:17.3},{id:"coucher",name:"Coucher",hour:19.2},{id:"crepuscule",name:"Cr\xE9puscule",hour:21},{id:"nuit",name:"Nuit",hour:.5}],pd=["zen","hor","fog","sun","hs","hg","deep","shal","tint"],ev=["sunI","hi","night","bloom","sat","exp","haze"],Dc=class{constructor(e){this.e=e,this.hour=17.3,this.speed=0,this.s={};for(let s of pd)this.s[s]=new q;this.sunDir=new D;let t=e.scene;this.sun=new go(16777215,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=6,t.add(this.sun,this.sun.target),this.hemi=new fo(16777215,4478276,1.2),t.add(this.hemi),t.fog=new Kr(16777215,40,160),t.background=new q(12572912),this.skyU={uZen:{value:new q},uHor:{value:new q},uSunDir:{value:new D},uSun:{value:new q}};let i=new Ye(new co(1,32,16),new Qe({uniforms:this.skyU,side:oi,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uZen, uHor, uSun, uSunDir; varying vec3 vDir;
        void main(){ vec3 d = normalize(vDir);
          float h = smoothstep(-0.02, 0.32, d.y);
          vec3 c = mix(uHor, uZen, pow(h, 0.6));
          float s = max(dot(d, normalize(uSunDir)), 0.0);
          c += uSun * (pow(s, 600.0) * 2.0 + pow(s, 12.0) * 0.18);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-10,i.frustumCulled=!1,i.userData.noAO=!0,this.sky=i,t.add(i),this.flash=0,this.update(0)}setHour(e){this.hour=(e%24+24)%24}setShadowSize(e){this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null}label(){let e=dd[0],t=99;for(let i of dd){let s=Math.min(Math.abs(i.hour-this.hour),24-Math.abs(i.hour-this.hour));s<t&&(t=s,e=i)}return e.name}interpolate(){let e=this.hour,t=0;for(;t<Rr.length-2&&Rr[t+1].h<=e;)t++;let i=Rr[t],s=Rr[t+1],r=lt((e-i.h)/(s.h-i.h),0,1),o=r*r*(3-2*r),a=new q,c=new q;for(let l of pd)this.s[l].copy(a.setHex(i[l])).lerp(c.setHex(s[l]),o);for(let l of ev)this.s[l]=pn(i[l]??0,s[l]??0,o)}update(e){this.speed&&this.setHour(this.hour+e*this.speed),this.interpolate();let t=this.s,i=this.e,s=i.weather?.s||{cloud:0,fog:0,rain:0,snow:0,dust:0,heat:0,frost:0},r=i.rig,o=(this.hour-6)/12,a=.12+Math.max(0,Math.sin(o*Math.PI))*.68,c=o*Math.PI+.6,l=new D(Math.cos(c)*Math.cos(a),Math.sin(a),Math.sin(c)*Math.cos(a)*.6+.4).normalize(),h=new D(-.45,.75,-.35).normalize();this.sunDir.copy(l).lerp(h,lt((t.night-.3)/.6,0,1)).normalize();let u=lt(s.cloud*.75+s.rain*.4,0,1),d=new q().setRGB(.55,.58,.64).multiplyScalar(1-t.night*.8);t.fog.lerp(d,u*.6),t.hor.lerp(d,u*.6),t.zen.lerp(d,u*.7),t.sat*=1-u*.25,t.exp*=1-u*.12,t.tint.lerp(new q(.8,.86,1),u*.6);let f=s.dust||0,m=s.heat||0,y=s.frost||0;if(f>.01){let H=new q(14262374).multiplyScalar(1-t.night*.75);t.fog.lerp(H,f*.8),t.hor.lerp(H,f*.8),t.zen.lerp(H,f*.55),t.tint.lerp(new q(1,.8,.55),f*.6),t.sunI*=1-f*.45}m>.01&&(t.tint.lerp(new q(1,.9,.72),m*.5),t.sunI*=1+m*.18,t.exp*=1+m*.05,t.sat*=1-m*.06,t.fog.lerp(new q(16048832),m*.35),t.hor.lerp(new q(16048832),m*.3)),y>.01&&(t.tint.lerp(new q(.82,.9,1),y*.55),t.sat*=1-y*.12,t.fog.lerp(new q(14543349).multiplyScalar(1-t.night*.7),y*.4));let g=(s.aurora||0)*(.75+.25*Math.sin(i.time*.4));g>.01&&(t.hs.lerp(new q(.25,1,.6),g*.2),t.hg.lerp(new q(.6,.35,1),g*.12),t.tint.lerp(new q(.6,1,.85),g*.16),t.hi*=1+g*.06);let p=this.flash;this.flash=Math.max(0,this.flash-e*4),this.sun.color.copy(t.sun),this.sun.intensity=t.sunI*(1-u*.85)+p*2,this.hemi.color.copy(t.hs).lerp(d,u*.3),this.hemi.groundColor.copy(t.hg),this.hemi.intensity=t.hi*(1-u*.3)+p*6;let x=r?r.target:new D,b=lt((r?r.dist:40)*.95,14,70),_=this.sun.shadow.camera;_.right!==b&&(_.left=-b,_.right=b,_.top=b,_.bottom=-b,_.near=1,_.far=260,_.updateProjectionMatrix());let S=2*b/this.sun.shadow.mapSize.x,w=Math.round(x.x/S)*S,v=Math.round(x.z/S)*S;this.sun.target.position.set(w,0,v),this.sun.position.set(w+this.sunDir.x*120,this.sunDir.y*120,v+this.sunDir.z*120),this.sun.target.updateMatrixWorld(),this.skyU.uZen.value.copy(t.zen),this.skyU.uHor.value.copy(t.hor),this.skyU.uSun.value.copy(t.sun).multiplyScalar(1-u),this.skyU.uSunDir.value.copy(l),He.uSunDir.value.copy(this.sunDir),r&&(this.sky.position.copy(r.cam.position),this.sky.scale.setScalar(r.cam.far*.9));let M=i.scene.fog;M.color.copy(t.fog),i.scene.background.copy(t.hor);let R=r?r.dist:40,A=lt(s.fog*.8+s.rain*.3+s.snow*.4+(s.dust||0)*.3+t.haze,0,1),I=r?1-Cs(.12,.5,r.pitch()):0;this.low=I,M.near=pn(R*pn(.95,.35,A),pn(30,8,A),I),M.far=pn(R*pn(3.4,1.5,A)+30,pn(190,45,A),I);let N=i.terrain?.waterUniforms;N&&(N.uDeep.value.copy(t.deep).lerp(d,u*.3),N.uShallow.value.copy(t.shal),N.uSky.value.copy(t.hor).lerp(new q(.3,1,.65),g*.4),N.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*.45*(1-t.night*.9)),N.uWave.value=.7+(i.weather?.s.wind??.4)*1.2),He.uNight.value=t.night;let L=this.hour,C=Math.max(0,1-Math.abs(L-6.6)/2.6);He.uHFog.value=lt(.22+C*.18+t.night*.12+(s.fog||0)*.55+(s.rain||0)*.12-(s.heat||0)*.15-(s.dust||0)*.1,0,1),He.uHFogTop.value=1+(s.fog||0)*.9+C*.8,He.uHFog.value*=1-(this.low||0)*.75*(1-(s.fog||0))}};var gd={cloud:.12,fog:.04,rain:0,snow:0,storm:0,hail:0,dust:0,heat:0,frost:0,leaves:0,wind:0,temp:0},Ji=(n,e)=>({...gd,name:n,...e}),md={clair:Ji("Clair",{}),nuageux:Ji("Nuageux",{cloud:.7,fog:.15,wind:.1,temp:-3}),brume:Ji("Brume",{cloud:.35,fog:.9,wind:-.25,temp:-4}),pluie:Ji("Pluie",{cloud:.85,fog:.35,rain:1,wind:.15,temp:-6}),orage:Ji("Orage",{cloud:1,fog:.4,rain:1,storm:1,wind:.45,temp:-5}),grele:Ji("Gr\xEAle",{cloud:.95,fog:.3,rain:.25,hail:1,wind:.3,temp:-8}),tempete:Ji("Temp\xEAte",{cloud:.8,fog:.2,rain:.45,leaves:1,wind:.75,temp:-6}),neige:Ji("Neige",{cloud:.75,fog:.45,snow:1,temp:-18}),blizzard:Ji("Blizzard",{cloud:.95,fog:.8,snow:1,wind:.7,temp:-24}),gel:Ji("Gel",{cloud:.05,fog:.3,frost:1,wind:-.3,temp:-14}),sable:Ji("Sable",{cloud:.3,fog:.75,dust:1,wind:.6,temp:10}),canicule:Ji("Canicule",{cloud:0,fog:.12,heat:1,wind:-.3,temp:16})},tv=["cloud","fog","rain","snow","storm","hail","dust","heat","frost","leaves","temp"];function iv(n){let e=n!=="line";return new Qe({uniforms:Dt.merge([me.fog,{uColor:{value:new q(1,1,1)},uOpacity:{value:0},uScale:{value:500},uSize:{value:.07}}]),vertexShader:`uniform float uScale, uSize;
      #include <fog_pars_vertex>
      void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
        ${e?"gl_PointSize = clamp(uSize * uScale / -mvPosition.z, 1.5, 14.0);":""}
        #include <fog_vertex>
      }`,fragmentShader:`uniform vec3 uColor; uniform float uOpacity;
      #include <fog_pars_fragment>
      void main(){ float a = uOpacity;
        ${e?"float d = length(gl_PointCoord - 0.5); a *= smoothstep(0.5, 0.2, d);":""}
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a);
        #include <fog_fragment>
      }`,transparent:!0,depthWrite:!1,fog:!0})}var Cr=class{constructor(e,t,i,s=.07){this.n=t,this.kind=i,this.seed=Float32Array.from({length:t*3},Math.random),this.pos=new Float32Array(t*(i==="line"?6:3));let r=new Ze;r.setAttribute("position",new vt(this.pos,3).setUsage(qi)),this.mat=iv(i),this.mat.uniforms.uSize.value=s,this.mesh=i==="line"?new vs(r,this.mat):new Pn(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,e.add(this.mesh)}set visible(e){this.mesh.visible=e}get visible(){return this.mesh.visible}done(){this.mesh.geometry.attributes.position.needsUpdate=!0}},vn=(n,e)=>(n%e+e)%e,Lc=class{constructor(e){this.e=e,this.current="clair",this.auto=!1,this.aurora=!0,this.windBase=.4,this.s={...gd,wind:.4,windDir:.6,rainbow:0,aurora:0,level:0,ice:0},this.nextChange=60,this.nextBolt=3,this.rainFor=0,this.rainbowT=0;let t=e.scene;this.rain=new Cr(t,2800,"line"),this.snow=new Cr(t,2800,"pts",.07),this.hail=new Cr(t,1600,"pts",.055),this.dust=new Cr(t,1800,"line"),this.boltMat=new $n({color:new q(7,7,9),transparent:!0,opacity:1}),this.bolt=new hr(new Ze,this.boltMat),this.bolt.visible=!1,this.bolt.frustumCulled=!1,t.add(this.bolt),this._makeRainbow(),this._makeAurora()}set(e){md[e]&&(this.current=e,this.e.emit("weather",e))}temperature(){let e=this.e.ambiance?.hour??12;return Math.round(15+6*Math.sin((e-9)/24*Math.PI*2)+this.s.temp)}_makeRainbow(){this.rbU={uAlpha:{value:0}};let e=new Ye(new ri(1,1).translate(0,.5,0),new Qe({uniforms:this.rbU,transparent:!0,depthWrite:!1,blending:vi,fog:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uAlpha; varying vec2 vUv;
        vec3 hsv(float h){ vec3 k = abs(fract(h + vec3(0.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0); return clamp(k - 1.0, 0.0, 1.0); }
        void main(){ vec2 p = (vUv - vec2(0.5, 0.0)) * vec2(2.0, 1.0); float r = length(p);
          float t = (r - 0.8) / 0.14; if (t < 0.0 || t > 1.0) discard;
          vec3 c = mix(vec3(1.0), hsv(0.78 - t * 0.78), 0.8) * 1.1;
          float a = sin(t * 3.14159) * smoothstep(0.0, 0.35, vUv.y) * uAlpha * 0.42;
          gl_FragColor = vec4(c * a, a); }`}));e.frustumCulled=!1,e.renderOrder=7,e.visible=!1,this.rainbowMesh=e,this.e.scene.add(e)}_makeAurora(){this.auU={uTime:He.uTime,uAlpha:{value:0},uRes:{value:new ae(1,1)}};let e=new Qe({uniforms:this.auU,transparent:!0,depthWrite:!1,depthTest:!1,blending:vi,fog:!1,side:yi,vertexShader:`uniform float uTime; varying vec2 vUv; varying float vK;
        void main(){ vUv = uv; vec3 p = position;
          p.z += sin(p.x * 5.0 + uTime * 0.25) * 0.12 + sin(p.x * 11.0 - uTime * 0.4) * 0.04;
          p.y += sin(p.x * 3.0 + uTime * 0.2) * 0.16 + sin(p.x * 7.0 - uTime * 0.35) * 0.05;
          vK = p.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uTime, uAlpha; uniform vec2 uRes; varying vec2 vUv; varying float vK;
        ${Fn}
        void main(){
          float streak = vnoise(vec2(vUv.x * 46.0 + uTime * 0.6, 0.5)) * 0.6 + vnoise(vec2(vUv.x * 13.0 - uTime * 0.3, 2.0)) * 0.6;
          // Mince ruban : plus intense au milieu de sa hauteur, fondu en haut et en bas
          float v = smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.6, vUv.y);
          float ends = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
          vec3 c = mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.3, 1.0), smoothstep(0.3, 1.0, vUv.y));
          float a = v * ends * streak * uAlpha;
          gl_FragColor = vec4(c * a * 1.1, a * 0.8); }`});this.auroraGroup=new ft;for(let t=0;t<3;t++){let i=new Ye(new ri(1,1,96,1).translate(0,.5,0),e);i.position.set((t-1)*.12,t*.05,-t*.14),i.scale.set(1-t*.15,1-t*.2,1),i.frustumCulled=!1,i.renderOrder=7,this.auroraGroup.add(i)}this.auroraGroup.visible=!1,this.e.scene.add(this.auroraGroup)}strike(e,t,i){let s=this.e.rig,r=this.e.grid,o=Math.random()*6.28,a=Math.random()*s.dist*.5,c=e??s.target.x+Math.cos(o)*a,l=t??s.target.z+Math.sin(o)*a,h=i??Math.max(r?.at(c,l)?.h??0,0),u=[],d=c+(Math.random()-.5)*4,f=l+(Math.random()-.5)*4,m=26,y=22;for(let g=0;g<=y;g++){let p=g/y;u.push(new D(d+(c-d)*p+(Math.random()-.5)*1.2*(1-p),m+(h-m)*p,f+(l-f)*p+(Math.random()-.5)*1.2*(1-p)))}if(this.bolt.geometry.dispose(),this.bolt.geometry=new Ze().setFromPoints(u),this.bolt.visible=!0,this.boltLife=.28,this.e.ambiance&&(this.e.ambiance.flash=1),this.e.particles)for(let g=0;g<14;g++)this.e.particles.emit("ember",c,h+.1,l);this.e.emit("lightning",{x:c,z:l})}groundY(e,t){let i=this.e.grid?.at(e,t);return Math.max(i?i.h:0,this.s.level)}update(e,t){let i=md[this.current],s=this.s,r=this.e,o=1-Math.exp(-e*.6);for(let L of tv)s[L]+=(i[L]-s[L])*o;s.wind+=(lt(this.windBase+i.wind,0,1)-s.wind)*o,s.windDir+=e*.01;let a=r.ambiance?.s.night??0,c=.025+s.heat*.08;s.snow>.5?He.uSnow.value=Math.min(1,He.uSnow.value+e*.05*s.snow):s.hail>.5&&He.uSnow.value<.4?He.uSnow.value+=e*.06:He.uSnow.value=Math.max(0,He.uSnow.value-e*c);let l=Math.max(s.rain,s.hail*.6);He.uWet.value=lt(He.uWet.value+(l>.3?e*.2*l:-e*(.04+s.heat*.08)),0,1),He.uDry.value=lt(He.uDry.value+(s.heat>.5?e*.03:-e*(.015+s.rain*.06)),0,1);let h=Math.max(s.frost,s.snow*.45);He.uFrost.value+=(h-He.uFrost.value)*(1-Math.exp(-e*.12)),s.ice+=(Math.max(s.frost,s.snow*.75)-s.ice)*(1-Math.exp(-e*.08));let u=s.rain>.5?.24*s.rain:s.heat>.5?-.09:0;s.level+=lt(u-s.level,-e*.01,e*.008),r.waterLevel=s.level,r.terrain?.water&&(r.terrain.water.position.y=s.level);let d=r.terrain?.waterUniforms;d&&(d.uRain.value=s.rain,d.uFlood.value=lt(s.level/.12,0,1),d.uIce.value=s.ice,d.uFlecks.value=.2+s.wind*1.3),He.uWind.value=s.wind,He.uCloudShadow.value=.12+s.cloud*.75+s.dust*.3;let f=.045*(.6+s.wind*3)*e;if(He.uCloudOff.value.x+=Math.cos(s.windDir)*f,He.uCloudOff.value.y+=Math.sin(s.windDir)*f,this.auto&&(this.nextChange-=e,this.nextChange<=0)){let L=["clair","clair","clair","nuageux","nuageux","brume","pluie","pluie","orage","grele","tempete","neige","blizzard","gel","sable","canicule"];this.set(L[Math.floor(Math.random()*L.length)]),this.nextChange=40+Math.random()*45}s.storm>.6&&(this.nextBolt-=e,this.nextBolt<=0&&(this.strike(),this.nextBolt=2+Math.random()*6)),this.bolt.visible&&(this.boltLife-=e,this.boltMat.opacity=Math.max(0,this.boltLife/.28)*(.6+Math.random()*.4),this.boltLife<=0&&(this.bolt.visible=!1));let m=r.rig,y=m.target.x,g=m.target.z,p=Math.min(m.dist*.75,45),x=Math.min(m.dist*.6,22)+4,b=2*p,_=Math.cos(s.windDir)*s.wind*3,S=Math.sin(s.windDir)*s.wind*3,w=r.renderer.domElement.height/(2*Math.tan(ns.degToRad(r.camera.fov/2))),v=r.ambiance?.s,M=new q(.8,.84,.9);v&&M.copy(v.fog).lerp(new q(1,1,1),.4).multiplyScalar(.75+(1-v.night)*.4);let R=r.particles,A=s.rain;if(this.rain.visible=A>.02,this.rain.visible){let L=this.rain,C=16,H=1+s.leaves*1.5;for(let k=0;k<L.n;k++){let B=L.seed[k*3],Q=L.seed[k*3+2],V=vn(L.seed[k*3+1]*x-t*C*(.9+B*.2),x),Z=y+vn(B*b+(x-V)*_*H/C,b)-p,ie=g+vn(Q*b+(x-V)*S*H/C,b)-p,_e=.45;L.pos.set([Z,V,ie,Z-_*H/C*_e,V+_e,ie-S*H/C*_e],k*6)}if(L.done(),L.mat.uniforms.uOpacity.value=A*.42,L.mat.uniforms.uColor.value.copy(M),R){let k=Math.round(A*38*Math.min(1,p/25));for(let B=0;B<k;B++){let Q=y+(Math.random()*2-1)*p*.8,V=g+(Math.random()*2-1)*p*.8;R.emit("splash",Q,this.groundY(Q,V)+.02,V)}}}if(this.snow.visible=s.snow>.02,this.snow.visible){let L=this.snow,C=1.1+s.wind*1.5,H=.3+s.wind*2.2;for(let B=0;B<L.n;B++){let Q=L.seed[B*3],V=L.seed[B*3+2],Z=vn(L.seed[B*3+1]*x-t*C*(.7+Q*.6),x),ie=Math.sin(t*1.3+Q*40)*.4;L.pos[B*3]=y+vn(Q*b+(x-Z)*_/C*H+ie,b)-p,L.pos[B*3+1]=Z,L.pos[B*3+2]=g+vn(V*b+(x-Z)*S/C*H,b)-p}L.done();let k=L.mat.uniforms;k.uOpacity.value=s.snow*.9,k.uColor.value.setRGB(1,1,1).lerp(M,.3),k.uScale.value=w}if(this.hail.visible=s.hail>.02,this.hail.visible){let L=this.hail,C=13;for(let k=0;k<L.n;k++){let B=L.seed[k*3],Q=L.seed[k*3+2],V=vn(L.seed[k*3+1]*x-t*C*(.85+B*.3),x);L.pos[k*3]=y+vn(B*b+(x-V)*_/C,b)-p,L.pos[k*3+1]=V,L.pos[k*3+2]=g+vn(Q*b+(x-V)*S/C,b)-p}L.done();let H=L.mat.uniforms;if(H.uOpacity.value=s.hail,H.uColor.value.setRGB(.95,.97,1),H.uScale.value=w,R){let k=Math.round(s.hail*22*Math.min(1,p/25));for(let B=0;B<k;B++){let Q=y+(Math.random()*2-1)*p*.7,V=g+(Math.random()*2-1)*p*.7;R.emit("bounce",Q,this.groundY(Q,V)+.03,V)}}}if(this.dust.visible=s.dust>.02,this.dust.visible){let L=this.dust,C=Math.cos(s.windDir),H=Math.sin(s.windDir),k=9+s.wind*8;for(let B=0;B<L.n;B++){let Q=L.seed[B*3],V=L.seed[B*3+1],Z=L.seed[B*3+2],ie=vn(Q*b+t*k*(.7+V*.6),b)-p,_e=Z*b-p,Le=y+C*ie-H*_e,K=g+H*ie+C*_e,ce=.2+V*V*x*.45;L.pos.set([Le,ce,K,Le-C*.9,ce+.02,K-H*.9],B*6)}L.done(),L.mat.uniforms.uOpacity.value=s.dust*.4,L.mat.uniforms.uColor.value.setHex(15253642).multiplyScalar(.55+(1-a)*.5);for(let B=0;B<2;B++)if(R&&Math.random()<s.dust*.9){let Q=y+(Math.random()*2-1)*p,V=g+(Math.random()*2-1)*p;R.emit("dust",Q,this.groundY(Q,V)+.3,V)}}if(R&&s.leaves>.1){let L=Math.round(s.leaves*16);for(let C=0;C<L;C++){let H=y+(Math.random()*2-1)*p*.8,k=g+(Math.random()*2-1)*p*.8,B=r.grid?.at(H,k);B&&B.h>=0&&["forest","meadow","grass","jungle","tundra"].includes(B.biome)&&R.emit("leaf",H,B.h+.3+Math.random()*.3,k,0,.3,0)}}s.rain>.5&&(this.rainFor+=e),s.rain<.25&&this.rainFor>6&&(this.rainbowT=35,this.rainFor=0),this.rainbowT=Math.max(0,this.rainbowT-e);let I=this.rainbowT>0&&a<.35&&s.cloud<.65?1:0;s.rainbow+=(I-s.rainbow)*(1-Math.exp(-e*.5)),this.rbU.uAlpha.value=s.rainbow,this.rainbowMesh.visible=s.rainbow>.01;let N=this.aurora&&a>.55&&s.cloud<.45&&s.dust<.3?1:0;if(s.aurora+=(N-s.aurora)*(1-Math.exp(-e*.4)),this.auU.uAlpha.value=s.aurora,this.auroraGroup.visible=!1,this.rainbowMesh.visible||this.auroraGroup.visible){let L=r.camera,C=L.matrixWorld.elements,H=new D(C[0],C[1],C[2]),k=new D(C[4],C[5],C[6]),B=new D(-C[8],-C[9],-C[10]),Q=(V,Z,ie,_e,Le,K=.9)=>{let ce=2*Z*Math.tan(ns.degToRad(L.fov/2)),Se=ce*L.aspect,Ee=Math.max(Se*_e,ce*K);V.position.copy(L.position).addScaledVector(B,Z).addScaledVector(k,ce*ie),V.quaternion.copy(L.quaternion),V.scale.set(Ee,Le>0?ce*Le:Ee/2,Math.max(Ee,ce)*.4)};this.rainbowMesh.visible&&Q(this.rainbowMesh,m.dist*.85,-.42,1,0),this.auroraGroup.visible&&Q(this.auroraGroup,m.dist*.95,.31,1.5,.2,0)}}};var nv=new q,Uc={steam:{sys:0,life:[5,8],size:[.45,2.8],rise:.5,spread:.08,alpha:.6,col:0},smoke:{sys:0,life:[4,6.5],size:[.3,1.7],rise:.38,spread:.06,alpha:.55,col:1},dark:{sys:0,life:[5,8],size:[.5,2.6],rise:.45,spread:.12,alpha:.6,col:2},ember:{sys:1,life:[1,2.2],size:[.14,.05],rise:1.4,spread:.9,alpha:1,col:3},fire:{sys:1,life:[.35,.7],size:[.55,1.2],rise:-1.6,spread:.35,alpha:.9,col:4},splash:{sys:0,life:[.18,.3],size:[.06,.22],rise:.5,spread:.3,alpha:.55,col:0,drift:0},bounce:{sys:0,life:[.3,.5],size:[.07,.05],rise:1.6,spread:1.2,alpha:.95,col:5,drift:0},leaf:{sys:0,life:[2.5,4.5],size:[.17,.13],rise:.6,spread:.6,alpha:1,col:6,drift:4.5,alt:7},foam:{sys:0,life:[1.6,2.6],size:[.1,.42],rise:0,spread:.12,alpha:.55,col:5,drift:0},dust:{sys:0,life:[3,5],size:[1.5,4.5],rise:.15,spread:.5,alpha:.38,col:8,drift:3.5},exhaust:{sys:0,life:[1.8,2.8],size:[.06,.45],rise:.45,spread:.05,alpha:.42,col:1,drift:1},plume:{sys:0,life:[9,14],size:[1,6.5],rise:1.15,spread:.35,alpha:.78,col:10,col2:1,drift:1},ash:{sys:0,life:[5,8],size:[.07,.05],rise:-.25,spread:.7,alpha:.85,col:9,drift:2.2},spark:{sys:1,life:[1,2.2],size:[.1,.05],rise:2.6,spread:1.6,alpha:1,col:3,gravity:2.6,heat:!0,drift:.3},bomb:{sys:1,life:[1.8,3],size:[.24,.14],rise:3.6,spread:2.4,alpha:1,col:4,gravity:3,heat:!0,drift:.2}};Uc.bounce.gravity=7;Uc.leaf.gravity=.9;Uc.fire.heat=!0;function xd(n,e){let t=new Ze,i=new Float32Array(n*3),s=new Float32Array(n),r=new Float32Array(n),o=new Float32Array(n*3),a=new Float32Array(n);for(let h=0;h<n;h++)a[h]=Math.random();t.setAttribute("position",new vt(i,3).setUsage(qi)),t.setAttribute("aSize",new vt(s,1).setUsage(qi)),t.setAttribute("aAlpha",new vt(r,1).setUsage(qi)),t.setAttribute("aColor",new vt(o,3).setUsage(qi)),t.setAttribute("aSeed",new vt(a,1));let c=new Qe({uniforms:Dt.merge([me.fog,{uScale:{value:500}}]),vertexShader:`attribute float aSize, aAlpha, aSeed; attribute vec3 aColor; uniform float uScale;
      varying float vAlpha, vSeed; varying vec3 vColor;
      #include <fog_pars_vertex>
      void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(aSize * uScale / -mvPosition.z, 480.0); vAlpha = aAlpha; vColor = aColor; vSeed = aSeed;
        #include <fog_vertex>
      }`,fragmentShader:`varying float vAlpha, vSeed; varying vec3 vColor;
      #include <fog_pars_fragment>
      void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p);
        float a = atan(p.y, p.x);
        ${e?`
        // Braise : c\u0153ur blanc chaud + halo
        float m = smoothstep(0.5, 0.0, d); m *= m;
        vec3 c = vColor * (1.0 + smoothstep(0.18, 0.0, d) * 1.5);`:`
        // Boule de fum\xE9e : bord bossel\xE9 + \xE9clairage de sph\xE8re (dessus clair, dessous ombr\xE9)
        float lump = 0.43 + 0.05 * sin(a * 3.0 + vSeed * 20.0) + 0.035 * sin(a * 5.0 - vSeed * 13.0) + 0.02 * sin(a * 9.0 + vSeed * 7.0);
        float m = smoothstep(lump, lump - 0.22, d);
        vec2 q = p / 0.45; float z = sqrt(max(0.0, 1.0 - dot(q, q)));
        float lit = clamp(dot(normalize(vec3(q.x, -q.y, z)), normalize(vec3(-0.35, 0.75, 0.55))), 0.0, 1.0);
        vec3 c = vColor * (0.62 + 0.55 * lit);`}
        if (m * vAlpha < 0.004) discard;
        gl_FragColor = vec4(c, m * vAlpha);
        #include <fog_fragment>
      }`,transparent:!0,depthWrite:!1,fog:!0,blending:e?vi:es}),l=new Pn(t,c);return l.frustumCulled=!1,l.renderOrder=e?6:5,{pts:l,n,next:0,pos:i,size:s,alpha:r,color:o,colIdx:new Uint8Array(n),vel:new Float32Array(n*3),age:new Float32Array(n).fill(99),life:new Float32Array(n).fill(1),type:new Array(n).fill(null),s0:new Float32Array(n),s1:new Float32Array(n)}}var Nc=class{constructor(e){this.e=e,this.systems=[xd(3600,!1),xd(1600,!0)];for(let t of this.systems)e.scene.add(t.pts);this.cols=[new q,new q,new q,new q(4,1.5,.35),new q(5,2.4,.7),new q(.95,.97,1),new q(6989886),new q(15239482),new q(14262374),new q(2762280),new q],this.base=this.cols.map(t=>t.clone()),this.enabled=!0}emit(e,t,i,s,r=0,o=0,a=0){if(!this.enabled)return;let c=Uc[e],l=this.systems[c.sys],h=l.next;l.next=(l.next+1)%l.n,l.pos[h*3]=t,l.pos[h*3+1]=i,l.pos[h*3+2]=s;let u=c.spread;l.vel[h*3]=(Math.random()-.5)*u+r,l.vel[h*3+1]=c.rise*(.7+Math.random()*.6)+o,l.vel[h*3+2]=(Math.random()-.5)*u+a,l.colIdx[h]=c.alt&&Math.random()<.45?c.alt:c.col,l.age[h]=0,l.life[h]=c.life[0]+Math.random()*(c.life[1]-c.life[0]),l.type[h]=c,l.s0[h]=c.size[0]*(.8+Math.random()*.4),l.s1[h]=c.size[1]*(.8+Math.random()*.4)}update(e){let t=this.e.ambiance?.s,i=this.e.weather?.s;if(t){let l=this.e.ambiance,h=this.cols[0].copy(t.hs).multiplyScalar(l.hemi.intensity*.32).add(new q().copy(t.sun).multiplyScalar(l.sun.intensity*.16));h.multiplyScalar(1.25).lerp(new q(1,1,1).multiplyScalar(1-t.night*.8),.2),h.r=Math.min(h.r,1.15),h.g=Math.min(h.g,1.15),h.b=Math.min(h.b,1.2),this.cols[1].copy(h).multiplyScalar(.62),this.cols[2].copy(h).multiplyScalar(.28),this.cols[10].copy(h).multiplyScalar(.2).lerp(new q(.9,.32,.1),.25+t.night*.35);let u=.3+.7*(1-t.night);for(let d=5;d<=9;d++)this.cols[d].copy(this.base[d]).multiplyScalar(u)}let s=i?i.wind:.4,r=i?i.windDir:.6,o=Math.cos(r)*s*.9,a=Math.sin(r)*s*.9,c=this.e.renderer.domElement.height/(2*Math.tan(ns.degToRad(this.e.camera.fov/2)));for(let l of this.systems){l.pts.material.uniforms.uScale.value=c;for(let u=0;u<l.n;u++){let d=l.type[u];if(!d||l.age[u]>l.life[u]){l.alpha[u]=0;continue}l.age[u]+=e;let f=Math.min(1,l.age[u]/l.life[u]),m=u*3,y=d.drift??1;d.gravity?l.vel[m+1]-=e*d.gravity:l.vel[m+1]*=Math.exp(-e*.25),l.pos[m]+=(l.vel[m]+o*(y===1?f:y))*e,l.pos[m+1]+=l.vel[m+1]*e,l.pos[m+2]+=(l.vel[m+2]+a*(y===1?f:y))*e,l.size[u]=l.s0[u]+(l.s1[u]-l.s0[u])*Math.sqrt(f),l.alpha[u]=d.alpha*Math.min(1,l.age[u]*4)*(1-f)*(1-f*.3);let g=this.cols[l.colIdx[u]];d.col2!=null&&(g=nv.copy(g).lerp(this.cols[d.col2],Math.min(1,f*1.4)));let p=d.heat?1-f*.75:1;l.color[m]=g.r*p,l.color[m+1]=g.g*p*p,l.color[m+2]=g.b*p*p}let h=l.pts.geometry;h.attributes.position.needsUpdate=!0,h.attributes.aSize.needsUpdate=!0,h.attributes.aAlpha.needsUpdate=!0,h.attributes.aColor.needsUpdate=!0}}};var zc=class{constructor(e){this.e=e,this.nLow=80,this.nHigh=108;let t=this.nLow+this.nHigh,i=new ri(1,1),s=new xo;s.index=i.index,s.attributes.position=i.attributes.position,s.attributes.uv=i.attributes.uv,this.iPos=new Zn(new Float32Array(t*3),3).setUsage(qi),this.iData=new Zn(new Float32Array(t*4),4),s.setAttribute("iPos",this.iPos),s.setAttribute("iData",this.iData),s.instanceCount=t,this.u=Dt.merge([me.fog,{uLit:{value:new q},uShade:{value:new q},uLitHi:{value:new q(1,1,1)},uShadeHi:{value:new q(.6,.68,.82)},uLow:{value:.4},uHigh:{value:.7},uTime:{value:0}}]);let r=new Qe({uniforms:this.u,transparent:!0,depthWrite:!1,fog:!0,vertexShader:`attribute vec3 iPos; attribute vec4 iData; varying vec2 vUv; varying vec4 vData; varying float vCamD;
        #include <fog_pars_vertex>
        void main(){ vUv = uv; vData = iData;
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          float squash = iData.w > 0.5 ? 0.62 : 0.5;
          vec3 wp = iPos + (right * position.x + up * position.y * squash) * iData.x;
          vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mvPosition; vCamD = -mvPosition.z;
          #include <fog_vertex>
        }`,fragmentShader:`uniform vec3 uLit, uShade, uLitHi, uShadeHi; uniform float uLow, uHigh, uTime; varying vec2 vUv; varying vec4 vData; varying float vCamD;
        #include <fog_pars_fragment>
        float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1) * 0.28 + vn(p * 4.3) * 0.17; }
        void main(){
          vec2 p = vUv - 0.5;
          float high = step(0.5, vData.w);
          float n = fbm(vUv * (high > 0.5 ? 3.2 : 2.4) + vData.y * 17.0 + vec2(uTime * 0.02, 0.0));
          float r = length(p * vec2(1.0, high > 0.5 ? 1.25 : 1.0)) * 2.0;
          float m = smoothstep(1.0, 0.3, r + (n - 0.5) * (high > 0.5 ? 1.1 : 0.9));
          if (high > 0.5) m = smoothstep(0.0, 0.35, m);
          vec3 c = mix(uShade, uLit, smoothstep(0.05, 0.85, vUv.y + (n - 0.5) * 0.3));
          if (high > 0.5) {
            // Cumulus : dessous bleut\xE9, sommet blanc \xE9clatant, liser\xE9 lumineux
            float ty = vUv.y + (n - 0.5) * 0.45;
            c = mix(uShadeHi, uLitHi, smoothstep(0.12, 0.72, ty));
            c += uLitHi * 0.14 * smoothstep(0.62, 0.95, ty) * smoothstep(0.2, 0.6, m);
          }
          float a = m * vData.z * mix(uLow, uHigh, high) * smoothstep(vData.x * 0.4, vData.x * 1.6, vCamD);
          if (a < 0.003) discard;
          gl_FragColor = vec4(c, a);
          #ifdef USE_FOG
            float fogF = smoothstep(fogNear, fogFar, vFogDepth);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogF * (high > 0.5 ? 0.12 : 1.0));
          #endif
        }`});this.mesh=new Ye(s,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.userData.noAO=!0,e.scene.add(this.mesh)}layout(e,t="nuages"){let i=Rt(t),s=e.extent,r=this.cx=e.cx||0,o=this.cz=e.cz||0;this.E=s;let a=this.iPos.array,c=this.iData.array;for(let l=0;l<this.nLow+this.nHigh;l++){let h=l>=this.nLow;if(h){let u=l-this.nLow,d=Math.floor(u/6),f=u%6,m=Rt(t+":cumulus"+d),y=d/18*Math.PI*2+m()*.3,g=s*(1.35+m()*1.2),p=14+m()*14,x=4.5+m()*6,b=(m()-.5)*2,_=(m()-.5)*2,S=[[0,0,1],[-.55,-.1,.75],[.55,-.08,.78],[-.25,.32,.7],[.3,.3,.66],[.05,.55,.5]][f],w=y+Math.PI/2;a[l*3]=r+Math.cos(y)*g+Math.cos(w)*S[0]*p,a[l*3+1]=x+S[1]*p,a[l*3+2]=o+Math.sin(y)*g+Math.sin(w)*S[0]*p,c[l*4]=p*S[2]*(.9+i()*.2),c[l*4+2]=.85+i()*.15}else{let u,d,f=0;do u=r+(i()*2-1)*s,d=o+(i()*2-1)*s,f++;while(f<6&&(e.at(u,d)?.h??0)>1);a[l*3]=u,a[l*3+1]=.7+i()*1.2,a[l*3+2]=d,c[l*4]=5+i()*9,c[l*4+2]=.3+i()*.45}c[l*4+1]=i(),c[l*4+3]=h?1:0}this.iPos.needsUpdate=!0,this.iData.needsUpdate=!0}update(e,t){let i=this.e.ambiance?.s,s=this.e.weather?.s;if(!this.E)return;if(this.u.uTime.value=t,i){let y=this.e.ambiance.flash||0;this.u.uLit.value.copy(i.fog).lerp(i.sun,.25).multiplyScalar(.95+this.e.ambiance.sun.intensity*.03+y*2.5),this.u.uShade.value.copy(i.fog).multiplyScalar(.9+y*1.5).lerp(i.hg,.08);let g=this.e.ambiance.sun.intensity;this.u.uLitHi.value.setRGB(1,1,1).lerp(i.sun,.5).multiplyScalar(Math.min(1.15,.35+g*.25)+y*2.5),this.u.uShadeHi.value.copy(i.zen).lerp(i.fog,.45).lerp(new q(1,1,1).multiplyScalar(1-i.night*.75),.45).multiplyScalar(.85+y*1.5)}let r=s?s.fog:0,o=s?s.cloud:.2;this.u.uLow.value=lt(.32+r*.6+(s?s.rain*.2+s.dust*.35+s.snow*.15:0),0,1);let a=this.e.ambiance?.low||0;this.u.uHigh.value=lt(.45+o*.55+a*.45,0,1);let c=s?s.wind:.4,l=s?s.windDir:.6,h=Math.cos(l)*(.15+c)*.6*e,u=Math.sin(l)*(.15+c)*.6*e,d=this.iPos.array,f=this.E,m=this.nLow+this.nHigh;for(let y=0;y<m;y++){let g=y>=this.nLow?f*2.7:f*1.05;d[y*3]+=h*(y>=this.nLow?1.6:1),d[y*3+2]+=u*(y>=this.nLow?1.6:1);let p=this.cx||0,x=this.cz||0;d[y*3]-p>g&&(d[y*3]-=2*g),d[y*3]-p<-g&&(d[y*3]+=2*g),d[y*3+2]-x>g&&(d[y*3+2]-=2*g),d[y*3+2]-x<-g&&(d[y*3+2]+=2*g)}this.iPos.needsUpdate=!0}};var Fc=class{constructor(e,t,i){this.e=e,this.bodyMat=t,this.winMat=i,this.group=new ft,this.group.name="vehicles",e.scene.add(this.group),this.geos={};for(let s of["loco","wagon","van","cargo","voilier","ballon"])this.geos[s]=ia(s);this.clear()}clear(){for(let e of[...this.group.children])this.group.remove(e);this.trains=[],this.cars=[],this.ships=[],this.boats=[],this.balloons=[]}mesh(e,t){let i=new ft,s=t!=null?ia(e,Rt(e+t)):this.geos[e],r=new Ye(s.body,this.bodyMat);return r.castShadow=!0,r.receiveShadow=!0,i.add(r),s.win&&i.add(new Ye(s.win,this.winMat)),this.group.add(i),i}addTrain(e,t=4){let i=[this.mesh("loco")];for(let r=0;r<t;r++)i.push(this.mesh("wagon",r));let s=e.curve.getLength();this.trains.push({curve:e.curve,L:s,u:.3,dir:1,speed:1.1,parts:i,wait:0})}addCars(e,t){let i=this.e.grid.cells.filter(s=>s.road);if(!(i.length<2))for(let s=0;s<e;s++){let r=t.pick(i),o=r.n.filter(a=>$o(r,a));o.length&&this.cars.push({a:r,b:t.pick(o),t:t(),speed:.7+t()*.5,g:this.mesh("van",s)})}}addShip(e,t="cargo"){let i=e.map(r=>new D(r.x,0,r.z)),s=new Ms(i,!1,"centripetal");this.ships.push({curve:s,L:s.getLength(),u:Math.random(),dir:1,speed:t==="cargo"?.55:.8,g:this.mesh(t,this.ships.length)})}addBoat(e,t,i){this.boats.push({cx:e,cz:t,r:i,a:Math.random()*6.28,speed:.2+Math.random()*.15,g:this.mesh("voilier")})}addBalloon(e,t,i){let s=this.mesh("ballon");s.scale.setScalar(1.6),this.balloons.push({x:e,z:t,y:i,ph:Math.random()*6.28,g:s})}update(e,t){for(let a of this.trains){a.wait>0?a.wait-=e:(a.u+=a.dir*a.speed*e/a.L,(a.u>1||a.u<0)&&(a.u=Math.min(1,Math.max(0,a.u)),a.dir*=-1,a.wait=3)),a.parts.forEach((l,h)=>{let u=Math.min(1,Math.max(0,a.u-a.dir*h*.46/a.L)),d=a.curve.getPointAt(u),f=a.curve.getTangentAt(u);l.position.copy(d),l.rotation.set(0,Math.atan2(f.x,f.z)+(a.dir<0?Math.PI:0),0)});let c=this.e.particles;if(c&&(a.smk=(a.smk||0)+e*(a.wait>0?1.5:6),a.smk>=1)){a.smk=0;let l=a.parts[0];l.updateMatrixWorld();let h=new D(0,.2,0).applyMatrix4(l.matrixWorld);c.emit("exhaust",h.x,h.y,h.z,0,.05,0)}}for(let a of this.cars){if(a.t+=e*a.speed/1.73,a.t>=1){a.t-=1;let f=a.b.n.filter(g=>$o(a.b,g)),m=f.filter(g=>g!==a.a),y=a.b;a.b=(m.length?m:f)[Math.floor(Math.random()*(m.length||f.length||1))]||a.a,a.a=y}let c=a.b.x-a.a.x,l=a.b.z-a.a.z,h=Math.hypot(c,l)||1,u=-l/h*.075,d=c/h*.075;a.g.position.set(a.a.x+c*a.t+u,(a.t<.5?a.a.h:a.b.h)+.016,a.a.z+l*a.t+d),a.g.rotation.y=Math.atan2(c,l)}for(let a of this.ships){a.u+=a.dir*a.speed*e/a.L,(a.u>1||a.u<0)&&(a.u=Math.min(1,Math.max(0,a.u)),a.dir*=-1);let c=a.curve.getPointAt(a.u),l=a.curve.getTangentAt(a.u);a.g.position.set(c.x,(this.e.waterLevel||0)+Math.sin(t*1.2+a.L)*.015,c.z),a.g.rotation.set(Math.sin(t*.9)*.02,Math.atan2(l.x,l.z)+(a.dir<0?Math.PI:0),0);let h=this.e.particles;if(h&&a.u>.001&&a.u<.999){let u=l.x*a.dir,d=l.z*a.dir,f=(this.e.waterLevel||0)+.02;for(let m of[-1,1])h.emit("foam",c.x-u*.75+d*.12*m,f,c.z-d*.75-u*.12*m,-u*.15+d*.18*m,0,-d*.15-u*.18*m)}}for(let a of this.boats)a.a+=e*a.speed,a.g.position.set(a.cx+Math.cos(a.a)*a.r,(this.e.waterLevel||0)+Math.sin(t*1.7+a.cx)*.02,a.cz+Math.sin(a.a)*a.r),a.g.rotation.set(0,-a.a,Math.sin(t*1.3+a.cz)*.06-.08),this.e.particles&&Math.random()<.35&&this.e.particles.emit("foam",a.g.position.x+Math.sin(a.a)*.18,(this.e.waterLevel||0)+.02,a.g.position.z-Math.cos(a.a)*.18);let i=this.e.weather?.s,s=this.e.grid?.extent||50,r=i?i.wind:.4,o=i?i.windDir:.6;for(let a of this.balloons)a.x+=Math.cos(o)*(.1+r*.5)*e,a.z+=Math.sin(o)*(.1+r*.5)*e,a.x>s&&(a.x-=2*s),a.x<-s&&(a.x+=2*s),a.z>s&&(a.z-=2*s),a.z<-s&&(a.z+=2*s),a.g.position.set(a.x,a.y+Math.sin(t*.6+a.ph)*.3,a.z),a.g.rotation.y=t*.05+a.ph,a.burn=(a.burn??Math.random()*6)-e,a.burn<0&&(a.burn<-.8?a.burn=3+Math.random()*6:this.e.particles&&Math.random()<.6&&this.e.particles.emit("fire",a.g.position.x,a.g.position.y+.22,a.g.position.z,0,1.4,0))}};var Ph=new q(1,.68,.36),yd={ville:{r:.85,c:Ph,k:.75},industrie:{r:.85,c:new q(1,.6,.3),k:.8},science:{r:.8,c:new q(.6,.85,1),k:.6},energie:{r:.75,c:new q(1,.7,.45),k:.5},agri:{r:.7,c:Ph,k:.35}},sv={serre:new q(.75,.4,1),reacteur:new q(1,.45,.8),solaire:null,eolienne:null,champ:null,pivot:null,verger:null},Oc=class{constructor(e){this.e=e,this.mat=new Qe({uniforms:{uNight:He.uNight},vertexShader:`varying vec2 vUv; varying vec3 vCol;
        void main(){ vUv = uv; vCol = vec3(1.0);
          #ifdef USE_INSTANCING_COLOR
            vCol = instanceColor;
          #endif
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uNight; varying vec2 vUv; varying vec3 vCol;
        void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(1.0 - d, 0.0), 1.8) * smoothstep(0.15, 0.6, uNight);
          if (a < 0.003) discard; gl_FragColor = vec4(vCol * a, 1.0); }`,transparent:!0,depthWrite:!1,blending:vi,polygonOffset:!0,polygonOffsetFactor:-3}),this.geo=new ri(2,2).rotateX(-Math.PI/2),this.mesh=null,this.extra=[];let t=()=>{this.dirty=!0};e.on("roads",t),e.on("buildings",t)}setExtra(e){this.extra=e,this.dirty=!0}rebuild(){this.dirty=!1,this.mesh&&(this.e.scene.remove(this.mesh),this.mesh.dispose(),this.mesh=null);let e=[...this.extra];for(let c of this.e.roads?.lamps||[])e.push({x:c.x+Math.sin(c.ry)*.08,y:c.y+.012,z:c.z+Math.cos(c.ry)*.08,r:.42,c:Ph,k:1});for(let c of this.e.buildings?.items.values()||[]){let l=ti[c.type],h=sv[c.type];if(h===null)continue;let u=yd[l.cat]||yd.ville;e.push({x:c.cell.x,y:c.cell.h+.042,z:c.cell.z,r:u.r,c:h||u.c,k:u.k})}if(!e.length)return;let t=new zi(this.geo,this.mat,e.length),i=new De,s=new It,r=new D,o=new D,a=new q;e.forEach((c,l)=>{i.compose(r.set(c.x,c.y,c.z),s,o.set(c.r,1,c.r)),t.setMatrixAt(l,i),t.setColorAt(l,a.copy(c.c).multiplyScalar(c.k))}),t.frustumCulled=!1,t.renderOrder=4,this.mesh=t,this.e.scene.add(t)}update(){this.dirty&&this.rebuild(),this.mesh&&(this.mesh.visible=He.uNight.value>.1)}};var rv=Fn+`
  float fbmL(vec2 p){ return vnoise(p) * 0.5 + vnoise(p * 2.1) * 0.3 + vnoise(p * 4.3) * 0.2; }
  float voroEdge(vec2 p){
    vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y)); vec2 o = vec2(h21(i + g), h21(i + g + 3.7));
      float d = length(g + o - f); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    return d2 - d1;
  }
  vec3 lavaCol(vec2 p, float t, float flow){
    vec2 q = p + vec2(0.0, t * flow);
    float n = fbmL(q * 2.0 + vec2(t * 0.12, -t * 0.08));
    float e = voroEdge(q * 2.4 + vec2(t * 0.05, -t * 0.03));
    float glow = clamp(smoothstep(0.32, 0.82, n) * 0.75 + (1.0 - smoothstep(0.0, 0.13, e)) * 0.95, 0.0, 1.0);
    vec3 crust = vec3(0.09, 0.03, 0.03);
    vec3 hot = vec3(3.4, 0.95, 0.16);
    vec3 white = vec3(4.0, 2.4, 0.9);
    vec3 c = mix(crust, hot, glow);
    return mix(c, white, smoothstep(0.78, 1.0, glow) * smoothstep(0.5, 0.9, n));
  }`;function vd(n){let e=Dt.merge([me.fog,{uPulse:{value:1}}]);return e.uTime=He.uTime,new Qe({uniforms:e,fog:!0,vertexShader:`varying vec3 vWP; varying vec2 vUv;
      #include <fog_pars_vertex>
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz;
        vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`uniform float uTime, uPulse; varying vec3 vWP; varying vec2 vUv;
      #include <fog_pars_fragment>
      ${rv}
      void main(){
        ${n?`vec3 c = lavaCol(vec2(vUv.x * 2.2, vWP.y * 2.4), uTime, 1.1);
             c *= 0.75 + 0.25 * smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
             float a = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);`:"vec3 c = lavaCol(vWP.xz, uTime, 0.0); float a = 1.0;"}
        gl_FragColor = vec4(c * uPulse, a);
        #include <fog_fragment>
      }`,transparent:n,depthWrite:!n,side:n?yi:hn})}function ov(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new _s(n);return i.colorSpace=Vt,i}var Bc=class{constructor(e){this.e=e,this.group=new ft,this.group.name="volcano",e.scene.add(this.group),this.poolMat=vd(!1),this.fallMat=vd(!0),this.glowTex=ov(),this.light=new mr(16734746,0,11,1.4),this.light2=new mr(16738858,0,7,1.6),e.scene.add(this.light,this.light2),this.next=18,this.flash=0,this.acc={}}build(e){for(let c of[...this.group.children])this.group.remove(c),c.geometry?.dispose(),c.material?.dispose?.();if(this.grid=e,this.vol=e?.volcano||null,this.lavaCells=e?e.cells.filter(c=>c.lava):[],this.light.intensity=this.light2.intensity=0,!this.lavaCells.length)return;let t=[],i=[],s=(c,l,h,u,d,f,m)=>c.push([l,h,u,d,f,m]);this.steamSpots=[];for(let c of this.lavaCells){let l=c.h+.018,h=Yi.map(([d,f])=>[c.x+d*.86,l,c.z+f*.86]);for(let d=0;d<6;d++)s(t,[c.x,l,c.z],h[(d+1)%6],h[d],[.5,.5],[0,0],[1,0]);let u=c.n.filter(Boolean).sort((d,f)=>d.h-f.h)[0];c.n.forEach((d,f)=>{if(!d||c.h-Math.max(d.h,0)<.08||!(d.lava||d===u))return;let y=Math.PI/3*f,g=Math.cos(y)*.012,p=Math.sin(y)*.012,x=Yi[f],b=Yi[(f+1)%6],_=[c.x+(x[0]*.86+b[0]*.14)+g,0,c.z+(x[1]*.86+b[1]*.14)+p],S=[c.x+(x[0]*.14+b[0]*.86)+g,0,c.z+(x[1]*.14+b[1]*.86)+p],w=c.h+.02,v=Math.max(d.h,0)+.02,M=[_[0],w,_[2]],R=[S[0],w,S[2]],A=[S[0],v,S[2]],I=[_[0],v,_[2]];s(i,M,R,A,[0,0],[1,0],[1,1]),s(i,M,A,I,[0,0],[1,1],[0,1]),d.h<0&&this.steamSpots.push([(_[0]+S[0])/2,.05,(_[2]+S[2])/2])})}let r=(c,l)=>{let h=[],u=[];for(let[m,y,g,p,x,b]of c)h.push(...m,...y,...g),u.push(...p,...x,...b);let d=new Ze;d.setAttribute("position",new Fe(h,3)),d.setAttribute("uv",new Fe(u,2));let f=new Ye(d,l);return f.userData.noAO=!0,this.group.add(f),f};if(r(t,this.poolMat),i.length){let c=r(i,this.fallMat);c.renderOrder=3}this.halos=[];for(let c of this.lavaCells){let l=new io(new cr({map:this.glowTex,color:new q(2.2,.7,.2),blending:vi,depthWrite:!1,transparent:!0,fog:!0})),h=c===this.vol;l.position.set(c.x,c.h+(h?.55:.3),c.z),l.scale.setScalar(h?4.2:2),l.userData.noAO=!0,l.renderOrder=4,this.group.add(l),this.halos.push({s:l,big:h,ph:Math.random()*6})}let o=this.vol||this.lavaCells[0];this.light.position.set(o.x,o.h+.9,o.z);let a=this.lavaCells[this.lavaCells.length-1];this.light2.position.set(a.x,a.h+.6,a.z)}erupt(){let e=this.e.particles,t=this.vol;if(!(!e||!t)){for(let i=0;i<170;i++)e.emit("spark",t.x+(Math.random()-.5)*.5,t.h+.15,t.z+(Math.random()-.5)*.5,0,Math.random()*2.5,0);for(let i=0;i<30;i++)e.emit("bomb",t.x+(Math.random()-.5)*.4,t.h+.2,t.z+(Math.random()-.5)*.4);for(let i=0;i<26;i++)e.emit("plume",t.x+(Math.random()-.5)*.8,t.h+.2,t.z+(Math.random()-.5)*.8,0,1.2,0);this.flash=1,this.e.emit("eruption",t)}}update(e,t){if(!this.lavaCells?.length)return;let i=He.uNight.value,s=this.e.particles,r=this.vol||this.lavaCells[0];this.flash=Math.max(0,this.flash-e*.6);let o=.85+Math.sin(t*7.3)*.08+Math.sin(t*13.1)*.05+Math.sin(t*2.1)*.06;this.poolMat.uniforms.uPulse.value=(.78+Math.sin(t*1.7)*.07)*(1+this.flash*.6),this.fallMat.uniforms.uPulse.value=.95+Math.sin(t*2.3)*.06,this.light.intensity=(2.5+i*10)*o*(1+this.flash*2.5),this.light2.intensity=(1.2+i*5)*o;for(let l of this.halos)l.s.material.opacity=(.28+i*.38)*(.85+Math.sin(t*3+l.ph)*.15)*(l.big?1+this.flash:1);if(!s)return;let a=(l,h,u)=>{for(this.acc[l]=(this.acc[l]||0)+e*h;this.acc[l]>=1;)this.acc[l]--,u()},c=()=>Math.random()-.5;a("plume",9,()=>s.emit("plume",r.x+c()*.6,r.h+.1,r.z+c()*.6)),a("spark",16,()=>s.emit("spark",r.x+c()*.45,r.h+.1,r.z+c()*.45)),a("ash",6,()=>s.emit("ash",r.x+c()*1.6,r.h+2.2+Math.random()*1.5,r.z+c()*1.6)),a("flow",3*this.lavaCells.length,()=>{let l=this.lavaCells[Math.floor(Math.random()*this.lavaCells.length)];s.emit("spark",l.x+c()*.8,l.h+.05,l.z+c()*.8,0,-1.4,0)}),this.steamSpots.length&&a("steamv",5*this.steamSpots.length,()=>{let l=this.steamSpots[Math.floor(Math.random()*this.steamSpots.length)];s.emit("steam",l[0]+c()*.3,l[1],l[2]+c()*.3)}),this.next-=e,this.next<=0&&(this.erupt(),this.next=22+Math.random()*26)}};function _d(n,e=0,t=0){let i=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var bd=new q(4631005),av=new q(12575989),lv=new q(15397879),cv=new q(9405536),hv=new q(7307077),uv=new q(14471062);function Md(n,e,t,i){for(let s=0;s+1<t.length;s++){let r=t[s],o=t[s+1],a=g=>{let p=t[Math.max(0,g-1)],x=t[Math.min(t.length-1,g+1)],b=x[0]-p[0],_=x[2]-p[2],S=Math.hypot(b,_)||1;return[-_/S,b/S]},c=a(s),l=a(s+1),h=i[s]??i,u=i[s+1]??i,d=[r[0]+c[0]*h,r[1],r[2]+c[1]*h],f=[r[0]-c[0]*h,r[1],r[2]-c[1]*h],m=[o[0]+l[0]*u,o[1],o[2]+l[1]*u],y=[o[0]-l[0]*u,o[1],o[2]-l[1]*u];n.push(...d,...m,...f,...f,...m,...y),e.push(r[3],1,o[3],1,r[3],-1,r[3],-1,o[3],1,o[3],-1)}}function fv(n,e,t=null){let i=new Ze,s=n.length/3,r=new Float32Array(s*3);for(let o=0;o<s;o++)r[o*3+1]=1;if(t){let o=new Float32Array(s*3);for(let a=0;a<s;a++)t.toArray(o,a*3);i.setAttribute("color",new vt(o,3))}return i.setAttribute("position",new Fe(n,3)),i.setAttribute("normal",new vt(r,3)),i.setAttribute("aFlow",new Fe(e,2)),i}var Hc=class{constructor(e){this.e=e,this.group=new ft,this.group.name="rivieres",e.scene.add(this.group),this.u={uIceR:{value:0}},this.bankMat=Oi({snow:!0,roughness:.95}),this.bankMat.polygonOffset=!0,this.bankMat.polygonOffsetFactor=-1,this.bankMat.polygonOffsetUnits=-1;let t=this.waterMat=new Ln({color:bd,roughness:.18,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});t.onBeforeCompile=i=>{Object.assign(i.uniforms,He,this.u),i.vertexShader=`attribute vec2 aFlow;
varying vec2 vFlow;
varying vec3 vWPr;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlow = aFlow;`).replace("#include <project_vertex>",`#include <project_vertex>
 vWPr = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=`varying vec2 vFlow;
varying vec3 vWPr;
uniform float uTime, uIceR;
${Vo}
${Fn}
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float run = uTime * (1.0 - uIceR);
          float st = vnoise(vec2(vFlow.y * 2.5, vFlow.x * 3.0 - run * 1.1)) * 0.6 + vnoise(vec2(vFlow.y * 6.0, vFlow.x * 7.0 - run * 2.3)) * 0.4;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.97, 1.0), smoothstep(0.6, 0.85, st) * 0.4 * (1.0 - uIceR));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95), smoothstep(0.75, 1.0, abs(vFlow.y)) * 0.35);`).replace("#include <fog_fragment>",`#include <fog_fragment>
`+Go("vWPr"))},t.customProgramCacheKey=()=>"riviere",this.pts=new Map,this.falls=[]}clear(){for(let e of[...this.group.children])this.group.remove(e),e.geometry.dispose();for(let e of this.e.grid?.cells||[])e.river=!1;this.pts=new Map,this.falls=[]}build(e){this.clear();let t=this.e.grid.cells,i={P:[],F:[]},s={P:[],F:[]},r={P:[],F:[]},o=c=>Math.max(c.h,this.e.waterLevel||0);for(let c of e){let l=0;c.forEach((h,u)=>{let d=t[h];if(!d||d.h<0)return;d.river=!0;let f=t[c[u-1]],m=t[c[u+1]],y=v=>[(d.x+v.x)/2,(d.z+v.z)/2],g=f?y(f):[d.x+.2,d.z-.2],p=m?y(m):[d.x-.15,d.z+.15],x=d.col??d.q,b=d.row??d.r,_=[d.x+(_d(x,b,5)-.5)*.4,d.z+(_d(x,b,6)-.5)*.4],S=[];for(let v=0;v<=12;v++){let M=v/12,R=(1-M)**2*g[0]+2*M*(1-M)*_[0]+M*M*p[0],A=(1-M)**2*g[1]+2*M*(1-M)*_[1]+M*M*p[1];if(v){let I=S[S.length-1];l+=Math.hypot(R-I[0],A-I[2])}S.push([R,d.h+.012,A,l])}this.pts.set(h,S.map(v=>[v[0],v[2]]));let w=f?.19:.12;if(Md(s.P,s.F,S.map(v=>[v[0],d.h+.006,v[2],v[3]]),w+.11),Md(i.P,i.F,S,w),m&&o(m)<d.h-.05){let v=d.h-o(m),M=new Di(.03,v,2*w).toNonIndexed();M.rotateY(-Math.atan2(m.z-d.z,m.x-d.x)),M.translate(p[0],o(m)+v/2+.012,p[1]);let R=M.attributes.position.array;for(let A=0;A<R.length;A+=3)r.P.push(R[A],R[A+1],R[A+2]),r.F.push(l-R[A+1]*3,0);this.falls.push({x:p[0],y:o(m)+.02,z:p[1]})}})}let a=(c,l,h)=>{if(!c.P.length)return;let u=new Ye(fv(c.P,c.F,l===this.bankMat?uv:null),l);u.receiveShadow=h,this.group.add(u)};a(s,this.bankMat,!0),a(i,this.waterMat,!1),a(r,this.waterMat,!1)}points(){return this.pts}setTint({flood:e=0,dirty:t=0,ice:i=0,winter:s=0}={}){this.waterMat.color.copy(bd).lerp(av,Math.max(i,s)).lerp(lv,i*.6).lerp(cv,e*.7).lerp(hv,t*.65),this.u.uIceR.value=Math.min(1,i*1.2)}};var dv={ville:"ville",habitat:"ville",commerce:"ville",services:"ville",artisanat:"ville",admin:"ville",batiments:"ville",agri:"champ",industrie:"industrie"},pv=n=>{let e=ti[n];return e&&("lien"in e?e.lien:dv[e.cat])};ti.solaire.lien="solaire";for(let n of["serre","eolienne","centrale","reacteur","geothermie","mine","fusee","antennes","meteo","dome","labo"])ti[n]&&(ti[n].lien=null);var mv={gaulois:11770482,romain:13483934,ancien:13218952,lumieres:13614482,empire:12891542,industrie:11576976},gv=(n,e)=>n==="champ"?9071162:n==="solaire"?6975096:e==="moderne"?ei.plots==="herbe"?8420214:z.asph:n==="industrie"?11775390:mv[e],kc=class{constructor(e){this.e=e,this.mat=Oi({snow:!0,roughness:.9}),this.group=new ft,this.group.name="liaisons",e.scene.add(this.group),this.n={joints:0,places:0,bordures:0,acces:0},this.dirty=!0,e.on("roads",()=>{this.dirty=!0});let t=()=>{this.dirty=!0};e.on("buildings",t),e.on("plotstyle",t)}rebuild(){this.dirty=!1;for(let a of[...this.group.children])this.group.remove(a),a.geometry.dispose();let e=this.e.buildings,t=this.n={joints:0,places:0,bordures:0,acces:0};if(!e?.items.size)return;let i=new Map;for(let a of e.items.values()){let c=pv(a.type);c&&i.set(a.cell,{fam:c,ep:ti[a.type].epoque||"moderne",taille:0})}let s=(a,c)=>{let l=i.get(a),h=c&&i.get(c);return!!h&&l.fam===h.fam&&l.ep===h.ep&&Math.abs(a.h-c.h)<.05};for(let[a,c]of i){if(c.taille)continue;let l=[a];c.taille=-1;for(let h=0;h<l.length;h++)for(let u of l[h].n)s(l[h],u)&&!i.get(u).taille&&(i.get(u).taille=-1,l.push(u));for(let h of l)i.get(h).taille=l.length}let r=new Je,o=new Je;for(let[a,c]of i){if(c.taille<2)continue;let l=c.ep==="moderne",h=l?.84:.9,u=gv(c.fam,c.ep),d=a.h+(l?ei.plots==="herbe"?0:.012:.002),f=.02,m=c.fam==="ville",y=m?.13:2*(.866-h*.866)+.05,g=c.taille>=6,p=(x,b,_,S,w)=>{let v,M;for(let R=0;R<=6;R++){let A=R/6-.5,I=Math.sin(R/6*Math.PI*2)*.05*w,N=x-S*A+_*I,L=b+_*A+S*I;r.cyl(y/2,y/2,f,8,u,{x:N,y:d,z:L}),R&&r.box(Math.hypot(N-v,L-M),f,y,u,{x:(N+v)/2,y:d,z:(L+M)/2,ry:-Math.atan2(L-M,N-v)}),v=N,M=L}};for(let x=0;x<6;x++){let b=a.n[x],_=x*Math.PI/3,S=Math.cos(_),w=Math.sin(_),v=-(_+Math.PI/2),M=a.x+S*.866,R=a.z+w*.866;if(!(s(a,b)&&x>2)){if(s(a,b)){if(t.joints++,m?p(M,R,S,w,(a.i+x)%2?1:-1):r.box(h,f,y,u,{x:M,y:d,z:R,ry:v}),c.fam==="champ")for(let I of[-.05,0,.05])r.box(h,.006,.014,723e4,{x:M+S*I,y:d+f,z:R+w*I,ry:v});g&&c.fam==="ville"&&Ih(r,o,M-w*h*.3,d+f,R+S*h*.3,l)}else if(b&&b.road&&Math.abs(b.h-a.h)<.05)t.acces++,m?p(M,R,S,w,(a.i+x)%2?1:-1):r.box(h,f,y,u,{x:M,y:d,z:R,ry:v}),r.box(.75,.011,m?.13:.3,u,{x:M+S*.375,y:b.h+.002,z:R+w*.375,ry:-_});else if(c.taille>=3&&!(b&&(b.road||b.rail))){t.bordures++;let I=h*.866+.035,N={x:a.x+S*I,y:a.h,z:a.z+w*I,ry:v};c.fam==="champ"?r.box(h,.05,.035,6199866,N):c.fam==="ville"?r.box(h,.022,.03,l?14209760:15129796,N):r.box(h,.05,.008,4867668,N)}}let A=a.n[(x+5)%6];if(c.taille>=3&&s(a,A)&&s(a,b)&&a.i<A.i&&a.i<b.i){t.places++;let[I,N]=Yi[x],L=a.x+I,C=a.z+N,H=(a.i*7+x)%5;m?r.cyl(.15,.15,f,14,u,{x:L,y:d,z:C}):r.cyl((1-h)*1.7,(1-h)*1.7,f,6,u,{x:L,y:d,z:C}),xv(r,o,c,L,d+f,C,H,g,l)}}}if(!r.empty){let a=new Ye(r.build(),this.mat);a.castShadow=a.receiveShadow=!0,this.group.add(a)}o.empty||this.group.add(new Ye(o.build(),e.winMat))}update(){this.dirty&&this.rebuild()}};function Ih(n,e,t,i,s,r){n.box(.012,.2,.012,r?15262956:2829104,{x:t,y:i,z:s}),e.box(.032,.03,.032,16773312,{x:t,y:i+.2,z:s}),r||n.cone(.028,.025,4,2829104,{x:t,y:i+.23,z:s,ry:Math.PI/4})}var Sd=(n,e,t,i,s=6989128)=>{n.cyl(.008,.012,.07,5,8016438,{x:e,y:t,z:i}),n.ball(.055,s,{x:e,y:t+.11,z:i})};function xv(n,e,t,i,s,r,o,a,c){if(t.fam==="ville")if(a&&o===0&&!c){n.cyl(.045,.045,.045,8,12367528,{x:i,y:s,z:r}),n.cyl(.034,.034,.004,8,3108776,{x:i,y:s+.045,z:r});for(let l of[-.04,.04])n.box(.01,.1,.01,5978654,{x:i+l,y:s,z:r});n.roof(.11,.07,.035,11031866,{x:i,y:s+.1,z:r})}else a&&o===1?Ih(n,e,i,s,r,c):Sd(n,i,s,r,o%2?6989128:9420618);else if(t.fam==="champ")a&&o===0?(n.box(.012,.16,.012,8016438,{x:i,y:s,z:r}),n.box(.12,.012,.012,8016438,{x:i,y:s+.1,z:r}),n.box(.05,.06,.02,12076346,{x:i,y:s+.06,z:r}),n.ball(.025,14927707,{x:i,y:s+.175,z:r})):o<3?n.cone(.07,.1,8,14927707,{x:i,y:s,z:r}):Sd(n,i,s,r,6199866);else if(t.fam==="industrie"){if(o<2)n.cyl(.05,.05,.1,10,c?12172484:9067051,{x:i,y:s,z:r}),n.cyl(.052,.052,.01,10,4867668,{x:i,y:s+.07,z:r});else for(let l=0;l<3;l++)n.box(.05,.045,.05,11565637,{x:i+(l-1)*.055,y:s+(l===1?.045:0),z:r+(l===1?0:.01),ry:l*.4});a&&Ih(n,e,i+.07,s,r-.05,c)}else n.box(.08,.07,.05,13949150,{x:i,y:s,z:r})}var zs=n=>document.querySelector(n),Hn="archipel-france",ve=new xc(zs("#app"),{quality:"moyenne"});ve.weather=ve.add(new Lc(ve));ve.ambiance=ve.add(new Dc(ve));ve.ambiance.setShadowSize(ve.q.shadow);ve.volcano=ve.add(new Bc(ve));ve.terrain=ve.add(new bc(ve));ve.vegetation=new Tc(ve);ve.buildings=ve.add(new Rc(ve));ve.roads=new Cc(ve,ve.buildings.neonMat,ve.buildings.winMat);ve.rails=new Pc(ve);ve.power=ve.add(new Ic(ve,ve.buildings.bodyMat));ve.vehicles=ve.add(new Fc(ve,ve.buildings.bodyMat,ve.buildings.winMat));ve.particles=ve.add(new Nc(ve));ve.clouds=ve.add(new zc(ve));ve.props=new ft;ve.scene.add(ve.props);ve.lights=ve.add(new Oc(ve));ve.rivers=ve.add(new Hc(ve));ve.liaisons=ve.add(new kc(ve));window.hexa=ve;var wd=21,yv=Math.cos(46.2*Math.PI/180),vv=1.8,_v=46.2,Vc=(n,e)=>({x:(n-vv)*yv*wd,z:(_v-e)*wd}),bv=[["Paris",2.35,48.86,2.1,.25,[1.1,.85],[]],["Marseille",5.37,43.3,.87,.9,[1,.9],[[.35,.3,.35,.8,0]]],["Lyon",4.84,45.76,.52,1.3,[1.1,.85],[[-.35,0,.4,1,0]]],["Toulouse",1.44,43.6,.51,.5,[1.1,.85],[]],["Nice",7.27,43.7,.34,.4,[1.1,.85],[[-.1,-.55,.6,3.3,1]]],["Nantes",-1.55,47.22,.32,-.4,[1.1,.85],[]],["Montpellier",3.55,43.61,.3,1.2,[1.1,.85],[[0,-.55,.4,.9,0]]],["Strasbourg",7.75,48.58,.29,1.25,[1.1,.85],[[-.55,0,.45,1.7,0]]],["Bordeaux",-.58,44.84,.26,1,[1.1,.85],[]],["Lille",3.06,50.63,.23,.4,[1.1,.85],[]],["Bayonne",-1.475,43.49,.052,.5,[1.1,.85],[[.1,.65,.5,2,0]]],["Clermont-Ferrand",3.09,45.78,.147,.9,[1.1,.85],[[-.3,-.1,.3,1.7,0],[.15,.25,.28,1.4,0],[-.05,.5,.25,1.5,0]]]],Mv={Paris:[{p:[[1.4,.9,1.5],[.5,.5,2],[0,.1,2.6],[-.5,.3,3.4],[-1,.1,4.5],[-1.7,-.3,8]],m:4},{p:[[1.4,-.3,1],[.8,.15,1.2],[.3,.4,1.4]]}],Lyon:[{p:[[0,-1.4,2.4],[.05,-.4,2.8],[.1,.3,3],[0,1.4,3.2]]},{p:[[-.9,-1.2,1.8],[-.4,-.4,2.1],[.05,.05,2.6]]}],Toulouse:[{p:[[-1.2,1.1,2],[-.3,.4,2.6],[.15,0,3],[.5,-.5,3],[1.3,-1.1,3.2]]}],Nice:[{p:[[-.7,-1.4,1.2],[-.55,-.4,2],[-.7,.4,2.8],[-.8,1.6,5]]},{p:[[.4,-1.4,1],[.25,-.4,1.3],[.2,.4,1.6],[.25,1.5,2.4]]}],Nantes:[{p:[[1.5,-.1,2],[.8,.2,2.6],[0,0,3.6],[-.8,.25,6],[-1.7,.1,10]],m:3},{p:[[.1,-1.3,1],[.1,-.5,1.3],[0,0,2]]}],Montpellier:[{p:[[-.2,-1.4,1],[-.1,-.4,1.5],[.15,.4,2],[.1,1.6,3.5]]}],Strasbourg:[{p:[[.7,-1.4,3.2],[.65,-.4,3.5],[.7,.4,3.5],[.65,1.4,3.5]]},{p:[[-.1,1.3,1.4],[-.15,.4,1.8],[.1,0,2],[.4,-.6,2.4],[.7,-1.1,3]]}],Bordeaux:[{p:[[1.5,1.2,2],[.8,.7,2.4],[.2,.15,3],[-.3,-.25,3.8],[-.75,-.65,6.5],[-1.2,-1.05,10],[-1.65,-1.5,14]],m:4},{p:[[1.7,-.2,1.6],[1,-.45,2],[.35,-.45,2.4],[-.3,-.28,3.6]]}],Lille:[{p:[[-1.2,.6,1.4],[-.5,.2,1.8],[.2,0,2],[1.2,-.5,2.2]]}],Bayonne:[{p:[[1.5,-.2,1.5],[.7,.1,2],[0,0,2.5],[-.7,-.1,3.2],[-1.5,-.2,5]]}],"Clermont-Ferrand":[{p:[[.6,1.5,1.5],[.45,.3,2],[.5,-.5,2.3],[.2,-1.5,2.6]]}]},Dh=[[2.4,51.05],[1.85,50.95],[.1,49.5],[-1.6,49.65],[-1.5,48.65],[-4.5,48.4],[-3.4,47.75],[-2.2,47.25],[-1.2,46.15],[-1.1,45.6],[-1.2,44.65],[-1.55,43.5],[-.7,43],[1.5,42.7],[3.15,42.43],[3.2,43.1],[4.5,43.4],[5.3,43.2],[6,43.1],[7.5,43.7],[7,45],[6.8,45.9],[6,46.3],[7.6,47.6],[8.2,48.9],[6.4,49.5],[4.2,50],[3.2,50.8]],Sv=new Set([0,2,3,5,6,8,10,11,13,15,17,19,21,24,26]),Ti=bv.map(([n,e,t,i,s,r,o])=>({nom:n,pop:i,rot:s,asp:r,mont:o,rad:10.8+3.4*Math.sqrt(i),...Vc(e,t)}));Ti.push({nom:"Corse",pop:0,rot:1.5,asp:[1.3,.55],rad:9,decor:!0,corse:!0,mont:[[0,0,.5,3.6,1],[.3,.25,.35,2.4,0],[-.3,-.25,.35,2.4,0]],...Vc(7.8,42.25)});for(let n of Ti)n.x0=n.x,n.z0=n.z;for(let n=0;n<200;n++){for(let e=0;e<Ti.length;e++)for(let t=e+1;t<Ti.length;t++){let i=Ti[e],s=Ti[t],r=s.x-i.x,o=s.z-i.z,a=Math.hypot(r,o)||.01,c=(i.rad+s.rad)*1.12+9;if(a<c){let l=(c-a)/2/a;i.x-=r*l,i.z-=o*l,s.x+=r*l,s.z+=o*l}}for(let e of Ti)e.x+=(e.x0-e.x)*.015,e.z+=(e.z0-e.z)*.015}function wv(){let n=Rt(Hn),e=lc(Hn+":e"),t=lc(Hn+":m"),i=lc(Hn+":x"),s=new yc(88);s.seed=Hn,s.volcano=null;let r=(h,u,d)=>[h*Math.cos(d)+u*Math.sin(d),-h*Math.sin(d)+u*Math.cos(d)];for(let h of s.cells)h.h=-9,h.biome="deep",h.owner=null;for(let h of Ti)for(let u of s.cells){let[d,f]=r(u.x-h.x,u.z-h.z,h.rot),m=Math.hypot(d/h.asp[0],f/h.asp[1])/h.rad*(1+.42*ph(e,u.x*.2,u.z*.2,3));m<1&&(u.h=.14+Math.round(Cs(.05,.9,lt((1-m)/.6,0,1))*2)*.14,u.owner=h,u.f=m)}for(let h of Ti)for(let u=0;u<3+Math.round(h.rad/4);u++){let d=n()*6.283,f=h.rad*(1.5+n()*.6),m=s.at(h.x+Math.cos(d)*f*1.15,h.z+Math.sin(d)*f*.9);m&&m.h<0&&s.within(m,1).every(y=>y.h<0||y===m)&&(m.h=.14,m.owner=null,m.islet=!0)}for(let h of Ti)for(let[u,d,f,m,y]of h.mont){let g={x:h.x+u*h.rad,z:h.z+d*h.rad},p=f*h.rad;for(let x of s.cells){if(x.h<0||x.owner!==h)continue;let b=Math.hypot(x.x-g.x,x.z-g.z)/p;if(b>1)continue;let _=.28+(m-.28)*Math.pow(1-b,.9)+i(x.x*.4,x.z*.4)*.2;x.h=Math.max(x.h,Math.round(_/.28)*.28),x.neige=y,x.mont=!0}}let o=[];for(let h of Ti)for(let u of Mv[h.nom]||[]){let d=[],f=[],m=null;for(let y=0;y+1<u.p.length;y++){let g=u.p[y],p=u.p[y+1],x=Math.max(2,Math.ceil(Math.hypot(p[0]-g[0],p[1]-g[1])*h.rad/.35));for(let b=0;b<x;b++){let _=b/x,S=h.x+(g[0]+(p[0]-g[0])*_)*h.rad,w=h.z+(g[1]+(p[1]-g[1])*_)*h.rad,v=g[2]+(p[2]-g[2])*_,M=s.at(S,w);M&&(M!==m&&(d.push(M.i),m=M),u.m!=null&&y>=u.m-1&&f.push([S,w,v*.03*h.rad]))}}for(let[y,g,p]of f)if(p>=1.5){let x=s.at(y,g);if(x)for(let b of s.within(x,6))Math.hypot(b.x-y,b.z-g)<=p&&(b.h=-.12,b.biome="shallow",b.estuaire=!0)}o.push(d)}for(let h of s.cells)h.temp=lt(.5+.2*h.z/45,.38,.62),h.moist=lt(ph(t,h.x*.1,h.z*.1,3)*.6+.5,0,1);for(let h of s.cells)h.coast=h.h>=0&&h.n.some(u=>u&&u.h<0);for(let h of s.cells)h.h<0||(h.biome=h.moist>.58?"forest":h.moist>.46?"meadow":"grass",h.mont?h.biome=h.h>=2.4?h.neige?"snow":"rock":h.h>=1.6&&(h.neige||i(h.x*.3,h.z*.3)>0)?"rock":"forest":h.coast&&h.h<.3&&(h.biome="beach"));let a=new Map,c=[];for(let h of s.cells)h.h>=0&&(a.set(h.i,0),c.push(h));for(let h=0;h<c.length;h++)for(let u of c[h].n)u&&!a.has(u.i)&&(a.set(u.i,a.get(c[h].i)+1),c.push(u));for(let h of s.cells)if(h.h<0&&!h.estuaire){let u=a.get(h.i)??9;h.h=-(u<=3?.12+.1*(u-1):Math.min(2.2,.5+.2*(u-4))),h.biome=h.h>-.5?"shallow":"deep"}let l=Rt(Hn+":recifs");Dh.forEach((h,u)=>{if(!Sv.has(u))return;let d=Vc(...h),f=Vc(...Dh[(u+1)%Dh.length]),m=Math.round(Math.hypot(f.x-d.x,f.z-d.z)/4.5);for(let y=0;y<m;y++){if(l()<.45)continue;let g=(y+l())/m,p=s.at(d.x+(f.x-d.x)*g+(l()-.5)*2,d.z+(f.z-d.z)*g+(l()-.5)*2);if(!(!p||p.h>=0||(a.get(p.i)??9)<5||(a.get(p.i)??9)>8))for(let x of[p,...l()<.5?[p.n[Math.floor(l()*6)]]:[]])x&&x.h<0&&(a.get(x.i)??9)>=5&&(x.biome="reef",x.h=-.3)}});for(let h of s.cells)h.coast=h.h>=0&&h.n.some(u=>u&&u.h<0&&u.biome!=="marsh");return s.chains=o,s}function Ev(n){let e=new Set(n.chains.flat()),t=i=>i&&i.h>=0&&i.h<=.5&&!e.has(i.i);for(let i of Ti){if(i.decor)continue;let s=n.at(i.x,i.z)||n.cells[0];i.R=i.nom==="Paris"?5:3;let r=o=>n.within(o,i.R).filter(a=>t(a)&&!a.mont).length-3*rs(o,s);if(i.cell=n.within(s,4).filter(o=>t(o)&&!o.mont).sort((o,a)=>r(a)-r(o))[0],!!i.cell)for(let o of n.within(i.cell,i.R+2))o.h>=.14&&o.h<=.5&&!o.mont&&!o.coast&&(o.h=.28)}}function Tv(n,e){let t=new Je,i={ry:-e};t.box(1.74,.012,.36,8420214,{...i,y:.008});for(let r of[-1,1])t.box(1.2,.05,.03,14209760,{x:-Math.sin(e)*.18*r,z:Math.cos(e)*.18*r,y:.012,ry:-e}),t.box(.1,.03,.44,12367556,{x:Math.cos(e)*.42*r,z:Math.sin(e)*.42*r,y:-.01,ry:-e});let s=new Ye(t.build(),ve.buildings.bodyMat);s.position.set(n.x,n.h,n.z),s.castShadow=s.receiveShadow=!0,ve.props.add(s)}function Av(n){let e=Rt(Hn+":villes"),t=ve.buildings,i=[],s=o=>o&&o.h>=0&&o.h<=.5,r=o=>s(o)&&!o.river;for(let o of Ti){let a=o.cell;if(!a)continue;let c=o.nom==="Paris",l=o.R,h=c?3:0,u=0;a.road=!0;for(let p of[0,2,4]){let x=a;for(let b=0;b<l+2;b++){let _=x.n[p];if(!s(_)||_.coast||Math.abs(_.h-x.h)>.3)break;if(_.river){if(!r(_.n[p])||Math.abs(_.n[p].h-_.h)>.3)break;Tv(_,p*Math.PI/3),u++}_.road=!0,x=_}}if(h)for(let p of n.within(a,h))rs(p,a)===h&&r(p)&&(p.road=!0);for(let p of n.within(a,h))p.road&&p!==a&&!p.n.some(x=>x&&x.road&&Math.abs(x.h-p.h)<=.3)&&(p.road=!1);let d=p=>r(p)&&!p.road&&!p.building&&rs(p,a)<=l,f=[],m=new Set,y=p=>{d(p)&&!m.has(p)&&(m.add(p),f.push(p))};for(let p of n.within(a,l+2))if(p.road&&!p.river)for(let x of p.n)x&&Math.abs(x.h-p.h)<.05&&y(x);let g=0;for(let p=0;p<f.length;p++){let x=f[p],b=rs(x,a);if(b===l&&e()<.2)continue;let _=c?b<=1?e()<.5?"gratteciel":"tours":b===2?e()<.5?"tours":"immeubles":e()<.6?"immeubles":"maisons":b<=1?"immeubles":"maisons";t.add(x,_,{animate:!1,rng:e}),g++;for(let S of x.n)S&&Math.abs(S.h-x.h)<.05&&y(S)}i.push({ville:o.nom,batiments:g,rues:n.within(a,l+2).filter(p=>p.road).length,ponts:u,hors:n.within(a,l).filter(p=>d(p)).length})}return ve.roads.rebuild(),i}var cs=wv();Ev(cs);ve.grid=cs;ve.terrain.build(cs);ve.rivers.build(cs.chains);window.bilan=Av(cs);ve.vegetation.populate(cs,Hn);ve.clouds.layout(cs,Hn);ve.ambiance.setHour(13);ve.rig.bounds=cs.extent*.8;ve.rig.maxDist=520;var Ed=400,Gc=[0,22],Rv=()=>{ve.rig.yaw=ve.rig.goalYaw=0,ve.rig.tilt=ve.rig.goalTilt=0,ve.rig.focus(Gc[0],Gc[1],Ed)};ve.rig.yaw=ve.rig.goalYaw=0;ve.rig.focus(Gc[0],Gc[1],Ed);ve.start();var Cv=zs("#tags"),Pr=new D;for(let n of Ti){let e=document.createElement("div");e.className="tag"+(n.decor?" decor":""),e.innerHTML=`<i>\xEEle de</i><b>${n.nom}</b>`+(n.decor?"":`<s>${n.pop.toFixed(2).replace(".",",")} M hab.</s>`),Cv.appendChild(e),n.el=e}ve.on("frame",()=>{let n=innerWidth,e=innerHeight,t=lt(230/ve.rig.dist,.7,1.6);for(let i of Ti){Pr.set(i.x,.2,i.z+i.rad*i.asp[1]*(i.rot>1?1.5:1.15)+1.8).project(ve.camera);let s=Pr.z<1&&Math.abs(Pr.x)<1.1&&Math.abs(Pr.y)<1.1;i.el.style.display=s?"":"none",i.el.style.transform=`translate(-50%,0) translate(${(Pr.x*.5+.5)*n}px,${(-Pr.y*.5+.5)*e}px) scale(${t})`}});var Td=(n,e,t)=>e.forEach(([i,s])=>{let r=document.createElement("button");r.textContent=s,r.onclick=()=>{t(i),[...n.children].forEach(o=>o.classList.toggle("on",o===r))},n.appendChild(r)});Td(zs("#heures"),[[10,"Matin"],[13,"Midi"],[17.3,"Dor\xE9"],[19.2,"Coucher"],[.5,"Nuit"]],n=>ve.ambiance.setHour(n));Td(zs("#meteo"),[["clair","Clair"],["nuageux","Nuageux"],["brume","Brume"],["pluie","Pluie"],["orage","Orage"],["neige","Neige"]],n=>ve.weather.set(n));zs("#nord").onclick=Rv;zs("#heures").children[1].classList.add("on");zs("#meteo").children[0].classList.add("on");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
