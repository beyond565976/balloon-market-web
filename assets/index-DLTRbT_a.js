(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ml="187",sh=0,lc=1,rh=2,Js=1,oh=2,Ws=3,Ui=0,on=1,Dt=2,hs=0,$s=1,xa=2,cc=3,fc=4,Uf=5,cs=100,ah=101,lh=102,ch=103,fh=104,uh=200,Ff=201,hh=202,dh=203,Of=204,gl=205,ph=206,mh=207,gh=208,xh=209,_h=210,vh=211,Mh=212,Sh=213,yh=214,_a=0,va=1,Ma=2,sr=3,Sa=4,ya=5,ba=6,Ea=7,zf=0,bh=1,Eh=2,li=0,Bf=1,kf=2,Gf=3,Hf=4,Vf=5,Wf=6,xl=7,Xf=300,ms=301,rr=302,To=303,Ao=304,Fi=1e3,ri=1001,wa=1002,Zt=1003,wh=1004,_r=1005,ln=1006,Ro=1007,Si=1008,hn=1009,qf=1010,Yf=1011,or=1012,_l=1013,Yn=1014,Cn=1015,Nn=1016,vl=1017,Ml=1018,gs=1020,Zf=35902,Jf=35899,$f=1021,Kf=1022,Xn=1023,bi=1026,yi=1027,Sl=1028,yl=1029,Oi=1030,bl=1031,El=1033,Jr=33776,$r=33777,Kr=33778,Qr=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,Pa=36196,La=37492,Da=37496,Na=37488,Ia=37489,to=37490,Ua=37491,Fa=37808,Oa=37809,za=37810,Ba=37811,ka=37812,Ga=37813,Ha=37814,Va=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,$a=36492,Ka=36494,Qa=36495,ja=36283,el=36284,no=36285,tl=36286,Th=3200,nl=0,Ah=1,Mi="",rn="srgb",io="srgb-linear",so="linear",St="srgb",Co=7680,Rh=519,Ch=512,Ph=513,Lh=514,Qf=515,Dh=516,Nh=517,jf=518,eu=519,tu=35044,uc="300 es",Pn=2e3,ar=2001;function Ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){const i=ro("canvas");return i.style.display="block",i}const hc={};function oo(...i){const e="THREE."+i.shift();console.log(e,...i)}function nu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=nu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ds(...i){const e=i.join(" ");e in hc||(hc[e]=!0,Qe(...i))}function Fh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Oh={[_a]:_a,[Ma]:ba,[Sa]:Sa,[sr]:ya,[va]:va,[ba]:Ma,[Ea]:Ea,[ya]:sr};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dc=1234567;const Ks=Math.PI/180,lr=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function wl(i,e){return(i%e+e)%e}function zh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bh(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function kh(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function Gh(i,e=1){return e-Math.abs(wl(i,e*2)-e)}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xh(i,e){return i+Math.random()*(e-i)}function qh(i){return i*(.5-Math.random())}function Yh(i){i!==void 0&&(dc=i);let e=dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zh(i){return i*Ks}function Jh(i){return i*lr}function $h(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qh(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),p=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*p,c*d,a*l);break;case"YZY":i.set(c*d,a*f,c*p,a*l);break;case"ZXZ":i.set(c*p,c*d,a*f,a*l);break;case"XZX":i.set(a*f,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*f,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*f,a*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ho(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tl(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Al(i,e){if(e.constructor===Float32Array)return i;const t=ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ii={DEG2RAD:Ks,RAD2DEG:lr,generateUUID:fi,clamp:ct,euclideanModulo:wl,mapLinear:zh,inverseLerp:Bh,lerp:Qs,damp:kh,pingpong:Gh,smoothstep:Hh,smootherstep:Vh,randInt:Wh,randFloat:Xh,randFloatSpread:qh,seededRandom:Yh,degToRad:Zh,radToDeg:Jh,isPowerOfTwo:$h,ceilPowerOfTwo:Kh,floorPowerOfTwo:iu,setQuaternionFromProperEuler:Qh,normalize:Al,denormalize:Tl},Yl=class Yl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yl.prototype.isVector2=!0;let ce=Yl;class Hi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],p=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(p!==x||c!==d||l!==u||f!==g){let m=c*d+l*u+f*g+p*x;m<0&&(d=-d,u=-u,g=-g,x=-x,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),S=Math.sin(_);h=Math.sin(h*_)/S,a=Math.sin(a*_)/S,c=c*h+d*a,l=l*h+u*a,f=f*h+g*a,p=p*h+x*a}else{c=c*h+d*a,l=l*h+u*a,f=f*h+g*a,p=p*h+x*a;const _=1/Math.sqrt(c*c+l*l+f*f+p*p);c*=_,l*=_,f*=_,p*=_}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],p=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+f*p+c*u-l*d,e[t+1]=c*g+f*d+l*p-a*u,e[t+2]=l*g+f*u+a*d-c*p,e[t+3]=f*g-a*p-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),p=a(r/2),d=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*f*p+l*u*g,this._y=l*u*p-d*f*g,this._z=l*f*g+d*u*p,this._w=l*f*p-d*u*g;break;case"YXZ":this._x=d*f*p+l*u*g,this._y=l*u*p-d*f*g,this._z=l*f*g-d*u*p,this._w=l*f*p+d*u*g;break;case"ZXY":this._x=d*f*p-l*u*g,this._y=l*u*p+d*f*g,this._z=l*f*g+d*u*p,this._w=l*f*p-d*u*g;break;case"ZYX":this._x=d*f*p-l*u*g,this._y=l*u*p+d*f*g,this._z=l*f*g-d*u*p,this._w=l*f*p+d*u*g;break;case"YZX":this._x=d*f*p+l*u*g,this._y=l*u*p+d*f*g,this._z=l*f*g-d*u*p,this._w=l*f*p-d*u*g;break;case"XZY":this._x=d*f*p-l*u*g,this._y=l*u*p-d*f*g,this._z=l*f*g+d*u*p,this._w=l*f*p+d*u*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],p=t[10],d=n+a+p;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>p){const u=2*Math.sqrt(1+n-a-p);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>p){const u=2*Math.sqrt(1+a-n-p);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{const u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zl=class Zl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+c*l+o*p-a*f,this.y=n+c*f+a*l-r*p,this.z=s+c*p+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zl.prototype.isVector3=!0;let B=Zl;const Po=new B,pc=new Hi,Jl=class Jl{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],p=n[7],d=n[2],u=n[5],g=n[8],x=s[0],m=s[3],h=s[6],_=s[1],S=s[4],M=s[7],T=s[2],w=s[5],v=s[8];return r[0]=o*x+a*_+c*T,r[3]=o*m+a*S+c*w,r[6]=o*h+a*M+c*v,r[1]=l*x+f*_+p*T,r[4]=l*m+f*S+p*w,r[7]=l*h+f*M+p*v,r[2]=d*x+u*_+g*T,r[5]=d*m+u*S+g*w,r[8]=d*h+u*M+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],p=f*o-a*l,d=a*c-f*r,u=l*r-o*c,g=t*p+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=p*x,e[1]=(s*l-f*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(f*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jl.prototype.isMatrix3=!0;let nt=Jl;const Lo=new nt,mc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const i={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[io]:{primaries:e,whitePoint:n,transfer:so,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const pt=jh();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class ed{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=ro("canvas")),Wi.width=e.width,Wi.height=e.height;const s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ro("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let td=0;class Rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let nd=0;const No=new B;class jt extends Gi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=ri,s=ri,r=ln,o=Si,a=Xn,c=hn,l=jt.DEFAULT_ANISOTROPY,f=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=fi(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Xf;jt.DEFAULT_ANISOTROPY=1;const $l=class $l{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],p=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,M=(u+1)/2,T=(h+1)/2,w=(f+d)/4,v=(p+x)/4,y=(g+m)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(p-x)/_,this.z=(d-f)/_,this.w=Math.acos((l+u+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$l.prototype.isVector4=!0;let At=$l;class id extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends id{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class su extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const uo=class uo{constructor(e,t,n,s,r,o,a,c,l,f,p,d,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,p,d,u,g,x,m)}set(e,t,n,s,r,o,a,c,l,f,p,d,u,g,x,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=f,h[10]=p,h[14]=d,h[3]=u,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const d=o*f,u=o*p,g=a*f,x=a*p;t[0]=c*f,t[4]=-c*p,t[8]=l,t[1]=u+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,u=c*p,g=l*f,x=l*p;t[0]=d+x*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*p,t[5]=o*f,t[9]=-a,t[2]=u*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,u=c*p,g=l*f,x=l*p;t[0]=d-x*a,t[4]=-o*p,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,u=o*p,g=a*f,x=a*p;t[0]=c*f,t[4]=g*l-u,t[8]=d*l+x,t[1]=c*p,t[5]=x*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=x-d*p,t[8]=g*p+u,t[1]=p,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=u*p+g,t[10]=d-x*p}else if(e.order==="XZY"){const d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=-p,t[8]=l*f,t[1]=d*p+x,t[5]=o*f,t[9]=u*p-g,t[2]=g*p-u,t[6]=a*f,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,od)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),pi.crossVectors(n,fn),pi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),pi.crossVectors(n,fn)),pi.normalize(),vr.crossVectors(fn,pi),s[0]=pi.x,s[4]=vr.x,s[8]=fn.x,s[1]=pi.y,s[5]=vr.y,s[9]=fn.y,s[2]=pi.z,s[6]=vr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],p=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],h=n[14],_=n[3],S=n[7],M=n[11],T=n[15],w=s[0],v=s[4],y=s[8],N=s[12],R=s[1],D=s[5],I=s[9],G=s[13],P=s[2],H=s[6],q=s[10],V=s[14],re=s[3],Z=s[7],ee=s[11],te=s[15];return r[0]=o*w+a*R+c*P+l*re,r[4]=o*v+a*D+c*H+l*Z,r[8]=o*y+a*I+c*q+l*ee,r[12]=o*N+a*G+c*V+l*te,r[1]=f*w+p*R+d*P+u*re,r[5]=f*v+p*D+d*H+u*Z,r[9]=f*y+p*I+d*q+u*ee,r[13]=f*N+p*G+d*V+u*te,r[2]=g*w+x*R+m*P+h*re,r[6]=g*v+x*D+m*H+h*Z,r[10]=g*y+x*I+m*q+h*ee,r[14]=g*N+x*G+m*V+h*te,r[3]=_*w+S*R+M*P+T*re,r[7]=_*v+S*D+M*H+T*Z,r[11]=_*y+S*I+M*q+T*ee,r[15]=_*N+S*G+M*V+T*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],p=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],h=e[15],_=c*u-l*d,S=a*u-l*p,M=a*d-c*p,T=o*u-l*f,w=o*d-c*f,v=o*p-a*f;return t*(x*_-m*S+h*M)-n*(g*_-m*T+h*w)+s*(g*S-x*T+h*v)-r*(g*M-x*w+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],p=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],h=e[15],_=t*a-n*o,S=t*c-s*o,M=t*l-r*o,T=n*c-s*a,w=n*l-r*a,v=s*l-r*c,y=f*x-p*g,N=f*m-d*g,R=f*h-u*g,D=p*m-d*x,I=p*h-u*x,G=d*h-u*m,P=_*G-S*I+M*D+T*R-w*N+v*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/P;return e[0]=(a*G-c*I+l*D)*H,e[1]=(s*I-n*G-r*D)*H,e[2]=(x*v-m*w+h*T)*H,e[3]=(d*w-p*v-u*T)*H,e[4]=(c*R-o*G-l*N)*H,e[5]=(t*G-s*R+r*N)*H,e[6]=(m*M-g*v-h*S)*H,e[7]=(f*v-d*M+u*S)*H,e[8]=(o*I-a*R+l*y)*H,e[9]=(n*R-t*I-r*y)*H,e[10]=(g*w-x*M+h*_)*H,e[11]=(p*M-f*w-u*_)*H,e[12]=(a*N-o*D-c*y)*H,e[13]=(t*D-n*N+s*y)*H,e[14]=(x*S-g*T-m*_)*H,e[15]=(f*T-p*S+d*_)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,p=a+a,d=r*l,u=r*f,g=r*p,x=o*f,m=o*p,h=a*p,_=c*l,S=c*f,M=c*p,T=n.x,w=n.y,v=n.z;return s[0]=(1-(x+h))*T,s[1]=(u+M)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(d+h))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+S)*v,s[9]=(m-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wn.copy(this);const l=1/o,f=1/a,p=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=p,wn.elements[9]*=p,wn.elements[10]*=p,t.setFromRotationMatrix(wn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Pn,c=!1){const l=this.elements,f=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ar)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,c=!1){const l=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Pn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ar)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};uo.prototype.isMatrix4=!0;let gt=uo;const Xi=new B,wn=new gt,rd=new B(0,0,0),od=new B(1,1,1),pi=new B,vr=new B,fn=new B,xc=new gt,_c=new Hi;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],p=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ad=0;const vc=new B,qi=new Hi,jn=new gt,Mr=new B,Ls=new B,ld=new B,cd=new Hi,Mc=new B(1,0,0),Sc=new B(0,1,0),yc=new B(0,0,1),bc={type:"added"},fd={type:"removed"},Yi={type:"childadded",child:null},Io={type:"childremoved",child:null};class kt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new B,t=new In,n=new Hi,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new nt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return vc.copy(e).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mr.copy(e):Mr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ls,Mr,this.up):jn.lookAt(Mr,Ls,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(jn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),p=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new B(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dn extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ud={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),h=this._getHandJoint(l,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=f.position.distanceTo(p.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=wl(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fo(o,r,e+1/3),this.g=Fo(o,r,e),this.b=Fo(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return pt.workingToColorSpace(Qt.copy(this),e),Math.round(ct(Qt.r*255,0,255))*65536+Math.round(ct(Qt.g*255,0,255))*256+Math.round(ct(Qt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const p=o-a;switch(l=f<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=rn){pt.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,s=Qt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Sr);const n=Qs(mi.h,Sr.h,t),s=Qs(mi.s,Sr.s,t),r=Qs(mi.l,Sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new Ue;Ue.NAMES=ru;class Pl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new Pl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ou extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Tn=new B,ei=new B,Oo=new B,ti=new B,Zi=new B,Ji=new B,Ec=new B,zo=new B,Bo=new B,ko=new B,Go=new At,Ho=new At,Vo=new At;class vn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),ei.subVectors(n,t),Oo.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot(ei),c=Tn.dot(Oo),l=ei.dot(ei),f=ei.dot(Oo),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;const d=1/p,u=(l*c-a*f)*d,g=(o*f-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Go.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),Go.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Go,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),ei.subVectors(e,t),Tn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Tn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return vn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Zi.subVectors(s,n),Ji.subVectors(r,n),zo.subVectors(e,n);const c=Zi.dot(zo),l=Ji.dot(zo);if(c<=0&&l<=0)return t.copy(n);Bo.subVectors(e,s);const f=Zi.dot(Bo),p=Ji.dot(Bo);if(f>=0&&p<=f)return t.copy(s);const d=c*p-f*l;if(d<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(n).addScaledVector(Zi,o);ko.subVectors(e,r);const u=Zi.dot(ko),g=Ji.dot(ko);if(g>=0&&u<=g)return t.copy(r);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ji,a);const m=f*g-u*p;if(m<=0&&p-f>=0&&u-g>=0)return Ec.subVectors(r,s),a=(p-f)/(p-f+(u-g)),t.copy(s).addScaledVector(Ec,a);const h=1/(m+x+d);return o=x*h,a=d*h,t.copy(n).addScaledVector(Zi,o).addScaledVector(Ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vi{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),br.subVectors(this.max,Ds),$i.subVectors(e.a,Ds),Ki.subVectors(e.b,Ds),Qi.subVectors(e.c,Ds),gi.subVectors(Ki,$i),xi.subVectors(Qi,Ki),Ri.subVectors($i,Qi);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Ri.z,Ri.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Ri.z,0,-Ri.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Ri.y,Ri.x,0];return!Wo(t,$i,Ki,Qi,br)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,$i,Ki,Qi,br))?!1:(Er.crossVectors(gi,xi),t=[Er.x,Er.y,Er.z],Wo(t,$i,Ki,Qi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,yr=new Vi,$i=new B,Ki=new B,Qi=new B,gi=new B,xi=new B,Ri=new B,Ds=new B,br=new B,Er=new B,Ci=new B;function Wo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);const a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),f=n.dot(Ci);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const zt=new B,wr=new ce;let hd=0;class Sn extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?ho(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Al(e,this.array)}}class au extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lu extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dd=new Vi,Ns=new B,Xo=new B;class pr{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Xo)),this.expandByPoint(Ns.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pd=0;const gn=new gt,qo=new kt,ji=new B,un=new Vi,Is=new Vi,Xt=new B;class Rt extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?lu:au)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(un.min,Is.min),un.expandByPoint(Xt),Xt.addVectors(un.max,Is.max),un.expandByPoint(Xt)):(un.expandByPoint(Is.min),un.expandByPoint(Is.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Xt.fromBufferAttribute(a,l),c&&(ji.fromBufferAttribute(e,l),Xt.add(ji)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new B,c[N]=new B;const f=new B,p=new B,d=new B,u=new ce,g=new ce,x=new ce,m=new B,h=new B;function _(N,R,D){l[N]=l[R]=l[D]=1,f.fromBufferAttribute(n,N),p.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,N),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),p.sub(f),d.sub(f),g.sub(u),x.sub(u);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(I),h.copy(d).multiplyScalar(g.x).addScaledVector(p,-x.x).multiplyScalar(I),a[N].add(m),a[R].add(m),a[D].add(m),c[N].add(h),c[R].add(h),c[D].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,R=S.length;N<R;++N){const D=S[N],I=D.start,G=D.count;for(let P=I,H=I+G;P<H;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new B,T=new B,w=new B,v=new B;function y(N){w.fromBufferAttribute(s,N),v.copy(w);const R=a[N];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);const I=T.dot(c[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,I)}for(let N=0,R=n.count;N<R;++N)l[N]&&y(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,f=new B,p=new B;if(e)for(let d=0,u=e.count;d<u;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,p=a.normalized,d=new l.constructor(c.length*f);let u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*f;for(let h=0;h<f;h++)d[g++]=l[u++]}return new Sn(d,f,p)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,p=l.length;f<p;f++){const d=l[f],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let p=0,d=l.length;p<d;p++){const u=l[p];f.push(u.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],p=r[l];for(let d=0,u=p.length;d<u;d++)f.push(p[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class md{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const tn=new B;class ao{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ho(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ao(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Al(e,this.data.array)}}const Yo=new B,gd=new B,xd=new nt;class Hn{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Yo.subVectors(n,t).cross(gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _d=0;class Ts extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=$s,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=gl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class cu extends Ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let es;const Us=new B,ts=new B,ns=new B,is=new ce,Fs=new ce,fu=new gt,Tr=new B,Os=new B,Ar=new B,Tc=new ce,Zo=new ce,Ac=new ce;class vd extends kt{constructor(e=new cu){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new md(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new ao(n,3,0,!1)),es.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Rr(Tr.set(-.5,-.5,0),ns,o,ts,s,r),Rr(Os.set(.5,-.5,0),ns,o,ts,s,r),Rr(Ar.set(.5,.5,0),ns,o,ts,s,r),Tc.set(0,0),Zo.set(1,0),Ac.set(1,1);let a=e.ray.intersectTriangle(Tr,Os,Ar,!1,Us);if(a===null&&(Rr(Os.set(-.5,.5,0),ns,o,ts,s,r),Zo.set(0,1),a=e.ray.intersectTriangle(Tr,Ar,Os,!1,Us),a===null))return;const c=e.ray.origin.distanceTo(Us);c<e.near||c>e.far||t.push({distance:c,point:Us.clone(),uv:vn.getInterpolation(Us,Tr,Os,Ar,Tc,Zo,Ac,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Rr(i,e,t,n,s,r){is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*is.x-s*is.y,Fs.y=s*is.x+r*is.y):Fs.copy(is),i.copy(e),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(fu)}const ii=new B,Jo=new B,Cr=new B,Pr=new B;class uu{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jo.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Jo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=Pr.dot(this.direction),c=-Pr.dot(Cr),l=Pr.lengthSq(),f=Math.abs(1-o*o);let p,d,u,g;if(f>0)if(p=o*c-a,d=o*a-c,g=r*f,p>=0)if(d>=-g)if(d<=g){const x=1/f;p*=x,d*=x,u=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l):d<=g?(p=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),u=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jo).addScaledVector(Cr,d),u}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,p=e.x-o.x,d=e.y-o.y,u=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,h=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(c),T=Math.abs(l),w=Math.abs(f);let v,y,N,R,D,I,G,P,H,q,V,re;if(M>=T&&M>=w?(N=c,I=p,H=g,re=h,c>=0?(v=l,y=f,R=d,D=u,G=x,P=m,q=_,V=S):(v=f,y=l,R=u,D=d,G=m,P=x,q=S,V=_)):T>=w?(N=l,I=d,H=x,re=_,l>=0?(v=f,y=c,R=u,D=p,G=m,P=g,q=S,V=h):(v=c,y=f,R=p,D=u,G=g,P=m,q=h,V=S)):(N=f,I=u,H=m,re=S,f>=0?(v=c,y=l,R=p,D=d,G=g,P=x,q=h,V=_):(v=l,y=c,R=d,D=p,G=x,P=g,q=_,V=h)),N===0)return null;const Z=v/N,ee=y/N,te=1/N,Re=R-Z*I,Ge=D-ee*I,Q=G-Z*H,A=P-ee*H,U=q-Z*re,z=V-ee*re,L=U*A-z*Q,K=Re*z-Ge*U,me=Q*Ge-A*Re;if(s){if(L<0||K<0||me<0)return null}else if((L<0||K<0||me<0)&&(L>0||K>0||me>0))return null;const ae=L+K+me;if(ae===0)return null;const he=te*(L*I+K*H+me*re);return(ae>0?he<0:he>0)?null:this.at(he/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ll extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rc=new gt,Pi=new uu,Lr=new pr,Cc=new B,Dr=new B,Nr=new B,Ir=new B,$o=new B,Ur=new B,Pc=new B,Fr=new B;class dt extends kt{constructor(e=new Rt,t=new Ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],p=r[c];f!==0&&($o.fromBufferAttribute(p,e),o?Ur.addScaledVector($o,f):Ur.addScaledVector($o.sub(t),f))}t.add(Ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Lr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Lr,Cc)===null||Pi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],h=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,T=S;M<T;M+=3){const w=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);s=Or(this,h,e,n,l,f,p,w,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,h=x;m<h;m+=3){const _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Or(this,o,e,n,l,f,p,_,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],h=o[m.materialIndex],_=Math.max(m.start,u.start),S=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=_,T=S;M<T;M+=3){const w=M,v=M+1,y=M+2;s=Or(this,h,e,n,l,f,p,w,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,h=x;m<h;m+=3){const _=m,S=m+1,M=m+2;s=Or(this,o,e,n,l,f,p,_,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Md(i,e,t,n,s,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ui,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Fr);return l<t.near||l>t.far?null:{distance:l,point:Fr.clone(),object:i}}function Or(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Dr),i.getVertexPosition(c,Nr),i.getVertexPosition(l,Ir);const f=Md(i,e,t,n,Dr,Nr,Ir,Pc);if(f){const p=new B;vn.getBarycoord(Pc,Dr,Nr,Ir,p),s&&(f.uv=vn.getInterpolatedAttribute(s,a,c,l,p,new ce)),r&&(f.uv1=vn.getInterpolatedAttribute(r,a,c,l,p,new ce)),o&&(f.normal=vn.getInterpolatedAttribute(o,a,c,l,p,new B),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new B,materialIndex:0};vn.getNormal(Dr,Nr,Ir,d.normal),f.face=d,f.barycoord=p}return f}class hu extends jt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Zt,f=Zt,p,d){super(null,o,a,c,l,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei extends Sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new gt,Lc=new gt,zr=[],Dc=new Vi,Sd=new gt,zs=new dt,Bs=new pr;class js extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Dc.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Dc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Bs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Lc.multiplyMatrices(n,ss),zs.matrixWorld=Lc,zs.raycast(e,zr);for(let o=0,a=zr.length;o<a;o++){const c=zr[o];c.instanceId=r,c.object=this,t.push(c)}zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(s*this.count),s,this.count,Sl,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Li=new pr,yd=new ce(.5,.5),Br=new B;class cr{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],p=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],h=r[11],_=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,u-f,h-g,T-_).normalize(),s[1].setComponents(l+o,u+f,h+g,T+_).normalize(),s[2].setComponents(l+a,u+p,h+x,T+S).normalize(),s[3].setComponents(l-a,u-p,h-x,T-S).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,u-d,h-m,T-M).normalize();else if(s[4].setComponents(l-c,u-d,h-m,T-M).normalize(),t===Pn)s[5].setComponents(l+c,u+d,h+m,T+M).normalize();else if(t===ar)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=yd.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nc=new gt;class Dl{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(Nc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Dl().copy(this)}}class du extends jt{constructor(e=[],t=ms,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nl extends jt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xs extends jt{constructor(e,t,n=Yn,s,r,o,a=Zt,c=Zt,l,f=bi,p=1){if(f!==bi&&f!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:p};super(d,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class pu extends xs{constructor(e,t=Yn,n=ms,s,r,o=Zt,a=Zt,c,l=bi){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mu extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],p=[];let d=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2));function g(x,m,h,_,S,M,T,w,v,y,N){const R=M/v,D=T/y,I=M/2,G=T/2,P=w/2,H=v+1,q=y+1;let V=0,re=0;const Z=new B;for(let ee=0;ee<q;ee++){const te=ee*D-G;for(let Re=0;Re<H;Re++){const Ge=Re*R-I;Z[x]=Ge*_,Z[m]=te*S,Z[h]=P,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[h]=w>0?1:-1,f.push(Z.x,Z.y,Z.z),p.push(Re/v),p.push(1-ee/y),V+=1}}for(let ee=0;ee<y;ee++)for(let te=0;te<v;te++){const Re=d+te+H*ee,Ge=d+te+H*(ee+1),Q=d+(te+1)+H*(ee+1),A=d+(te+1)+H*ee;c.push(Re,Ge,A),c.push(Ge,Q,A),re+=6}a.addGroup(u,re,N),u+=re,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lo extends Rt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=t/2,p=Math.PI/2*e,d=t,u=2*p+d,g=n*2+r,x=s+1,m=new B,h=new B;for(let _=0;_<=g;_++){let S=0,M=0,T=0,w=0;if(_<=n){const N=_/n,R=N*Math.PI/2;M=-f-e*Math.cos(R),T=e*Math.sin(R),w=-e*Math.cos(R),S=N*p}else if(_<=n+r){const N=(_-n)/r;M=-f+N*t,T=e,w=0,S=p+N*d}else{const N=(_-n-r)/n,R=N*Math.PI/2;M=f+e*Math.sin(R),T=e*Math.cos(R),w=e*Math.sin(R),S=p+d+N*p}const v=Math.max(0,Math.min(1,S/u));let y=0;_===0?y=.5/s:_===g&&(y=-.5/s);for(let N=0;N<=s;N++){const R=N/s,D=R*Math.PI*2,I=Math.sin(D),G=Math.cos(D);h.x=-T*G,h.y=M,h.z=T*I,a.push(h.x,h.y,h.z),m.set(-T*G,w,T*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+y,v)}if(_>0){const N=(_-1)*x;for(let R=0;R<s;R++){const D=N+R,I=N+R+1,G=_*x+R,P=_*x+R+1;o.push(D,I,G),o.push(I,P,G)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class yt extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],p=[],d=[],u=[];let g=0;const x=[],m=n/2;let h=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function _(){const M=new B,T=new B;let w=0;const v=(t-e)/n;for(let y=0;y<=r;y++){const N=[],R=y/r,D=R*(t-e)+e;for(let I=0;I<=s;I++){const G=I/s,P=G*c+a,H=Math.sin(P),q=Math.cos(P);T.x=D*H,T.y=-R*n+m,T.z=D*q,p.push(T.x,T.y,T.z),M.set(H,v,q).normalize(),d.push(M.x,M.y,M.z),u.push(G,1-R),N.push(g++)}x.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){const R=x[N][y],D=x[N+1][y],I=x[N+1][y+1],G=x[N][y+1];(e>0||N!==0)&&(f.push(R,D,G),w+=3),(t>0||N!==r-1)&&(f.push(D,I,G),w+=3)}l.addGroup(h,w,0),h+=w}function S(M){const T=g,w=new ce,v=new B;let y=0;const N=M===!0?e:t,R=M===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,m*R,0),d.push(0,R,0),u.push(.5,.5),g++;const D=g;for(let I=0;I<=s;I++){const P=I/s*c+a,H=Math.cos(P),q=Math.sin(P);v.x=N*q,v.y=m*R,v.z=N*H,p.push(v.x,v.y,v.z),d.push(0,R,0),w.x=H*.5+.5,w.y=q*.5*R+.5,u.push(w.x,w.y),g++}for(let I=0;I<s;I++){const G=T+I,P=D+I;M===!0?f.push(P,P+1,G):f.push(P+1,P,G),y+=3}l.addGroup(h,y,M===!0?1:2),h+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class po extends yt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new po(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const f=n[s],d=n[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ce:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new B,s=[],r=[],o=[],a=new B,c=new gt;for(let u=0;u<=e;u++){const g=u/e;s[u]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ct(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ct(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Il extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*p+this.aX,l=d*p+u*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bd extends Il{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ul(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,p){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+p)+(c-a)/p;d*=f,u*=f,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Ic=new B,Uc=new B,Ko=new Ul,Qo=new Ul,jo=new Ul;class Un extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),l=Uc);const p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(f),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ko.initNonuniformCatmullRom(l.x,p.x,d.x,f.x,g,x,m),Qo.initNonuniformCatmullRom(l.y,p.y,d.y,f.y,g,x,m),jo.initNonuniformCatmullRom(l.z,p.z,d.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(l.x,p.x,d.x,f.x,this.tension),Qo.initCatmullRom(l.y,p.y,d.y,f.y,this.tension),jo.initCatmullRom(l.z,p.z,d.z,f.z,this.tension));return n.set(Ko.calc(c),Qo.calc(c),jo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ed(i,e){const t=1-i;return t*t*e}function wd(i,e){return 2*(1-i)*i*e}function Td(i,e){return i*i*e}function er(i,e,t,n){return Ed(i,e)+wd(i,t)+Td(i,n)}function Ad(i,e){const t=1-i;return t*t*t*e}function Rd(i,e){const t=1-i;return 3*t*t*i*e}function Cd(i,e){return 3*(1-i)*i*i*e}function Pd(i,e){return i*i*i*e}function tr(i,e,t,n,s){return Ad(i,e)+Rd(i,t)+Cd(i,n)+Pd(i,s)}class gu extends $n{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(e,s.x,r.x,o.x,a.x),tr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ld extends $n{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(e,s.x,r.x,o.x,a.x),tr(e,s.y,r.y,o.y,a.y),tr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xu extends $n{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends $n{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _u extends $n{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vu extends $n{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(er(e,s.x,r.x,o.x),er(e,s.y,r.y,o.y),er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Fc(a,c.x,l.x,f.x,p.x),Fc(a,c.y,l.y,f.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var co=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:Un,CubicBezierCurve:gu,CubicBezierCurve3:Ld,EllipseCurve:Il,LineCurve:xu,LineCurve3:Dd,QuadraticBezierCurve:_u,QuadraticBezierCurve3:vu,SplineCurve:Mu});class Nd extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new co[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Oc extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new xu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new _u(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new gu(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Mu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Il(e,t,n,s,r,o,a,c);if(this.curves.length>0){const p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class As extends Oc{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Oc().fromJSON(s))}return this}}function Id(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Su(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bd(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let f=a,p=c;for(let d=t;d<s;d+=t){const u=i[d],g=i[d+1];u<a&&(a=u),g<c&&(c=g),u>f&&(f=u),g>p&&(p=g)}l=Math.max(f-a,p-c),l=l!==0?32767/l:0}return fr(r,o,t,a,c,l,0),o}function Su(i,e,t,n,s){let r;if(s===$d(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zc(o/n|0,i[o],i[o+1],r);return r&&_s(r,r.next)&&(hr(r),r=r.next),r}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_s(t,t.next)||Ut(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Wd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Fd(i,n,s,r):Ud(i)){e.push(c.i,i.i,l.i),hr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Od(zi(i),e),fr(i,e,t,n,s,r,2)):o===2&&zd(i,e,t,n,s,r):fr(zi(i),e,t,n,s,r,1);break}}}function Ud(i){const e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(s,r,o),p=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=d&&g.y>=p&&g.y<=u&&Xs(s,a,r,c,o,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fd(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,p=r.y,d=o.y,u=Math.min(a,c,l),g=Math.min(f,p,d),x=Math.max(a,c,l),m=Math.max(f,p,d),h=il(u,g,e,t,n),_=il(x,m,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=h&&M&&M.z<=_;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Xs(a,f,c,p,l,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Xs(a,f,c,p,l,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=h;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Xs(a,f,c,p,l,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Xs(a,f,c,p,l,d,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Od(i,e){let t=i;do{const n=t.prev,s=t.next.next;!_s(n,s)&&bu(n,t,t.next,s)&&ur(n,s)&&ur(s,n)&&(e.push(n.i,t.i,s.i),hr(t),hr(t.next),t=i=s),t=t.next}while(t!==i);return zi(t)}function zd(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yd(o,a)){let c=Eu(o,a);o=zi(o,o.next),c=zi(c,c.next),fr(o,e,t,n,s,r,0),fr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bd(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Su(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qd(l))}s.sort(kd);for(let r=0;r<s.length;r++)t=Gd(s[r],t);return t}function kd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gd(i,e){const t=Hd(i,e);if(!t)return e;const n=Eu(t,i);return zi(n,n.next),zi(t,t.next)}function Hd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(_s(i,t))return t;do{if(_s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&yu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const p=Math.abs(s-t.y)/(n-t.x);ur(t,i)&&(p<f||p===f&&(t.x>o.x||t.x===o.x&&Vd(o,t)))&&(o=t,f=p)}t=t.next}while(t!==a);return o}function Vd(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Wd(i,e,t,n){let s=i;do s.z===0&&(s.z=il(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xd(s)}function Xd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function il(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Xs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yu(i,e,t,n,s,r,o,a)}function Yd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zd(i,e)&&(ur(i,e)&&ur(e,i)&&Jd(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||_s(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _s(i,e){return i.x===e.x&&i.y===e.y}function bu(i,e,t,n){const s=Gr(Ut(i,e,t)),r=Gr(Ut(i,e,n)),o=Gr(Ut(t,n,i)),a=Gr(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&kr(i,t,e)||r===0&&kr(i,n,e)||o===0&&kr(t,i,n)||a===0&&kr(t,e,n))}function kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gr(i){return i>0?1:i<0?-1:0}function Zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ur(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Jd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Eu(i,e){const t=sl(i.i,i.x,i.y),n=sl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zc(i,e,t,n){const s=sl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $d(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Kd{static triangulate(e,t,n=2){return Id(e,t,n)}}class oi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return oi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Bc(e),kc(n,e);let o=e.length;t.forEach(Bc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kc(n,t[c]);const a=Kd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class mo extends Rt{constructor(e=new As([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Qd;let S,M=!1,T,w,v,y;if(h){S=h.getSpacedPoints(f),M=!0,d=!1;const J=h.isCatmullRomCurve3?h.closed:!1;T=h.computeFrenetFrames(f,J),w=new B,v=new B,y=new B}d||(m=0,u=0,g=0,x=0);const N=a.extractPoints(l);let R=N.shape;const D=N.holes;if(!oi.isClockWise(R)){R=R.reverse();for(let J=0,fe=D.length;J<fe;J++){const ue=D[J];oi.isClockWise(ue)&&(D[J]=ue.reverse())}}function G(J){const ue=10000000000000001e-36;let ve=J[0];for(let ge=1;ge<=J.length;ge++){const We=ge%J.length,Fe=J[We],je=Fe.x-ve.x,le=Fe.y-ve.y,Oe=je*je+le*le,F=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(ve.x),Math.abs(ve.y)),st=ue*F*F;if(Oe<=st){J.splice(We,1),ge--;continue}ve=Fe}}G(R),D.forEach(G);const P=D.length,H=R;for(let J=0;J<P;J++){const fe=D[J];R=R.concat(fe)}function q(J,fe,ue){return fe||mt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(fe,ue)}const V=R.length;function re(J,fe,ue){let ve,ge,We;const Fe=J.x-fe.x,je=J.y-fe.y,le=ue.x-J.x,Oe=ue.y-J.y,F=Fe*Fe+je*je,st=Fe*Oe-je*le;if(Math.abs(st)>Number.EPSILON){const tt=Math.sqrt(F),at=Math.sqrt(le*le+Oe*Oe),_e=fe.x-je/tt,Ct=fe.y+Fe/tt,Ze=ue.x-Oe/at,et=ue.y+le/at,C=((Ze-_e)*Oe-(et-Ct)*le)/(Fe*Oe-je*le);ve=_e+Fe*C-J.x,ge=Ct+je*C-J.y;const b=ve*ve+ge*ge;if(b<=2)return new ce(ve,ge);We=Math.sqrt(b/2)}else{let tt=!1;Fe>Number.EPSILON?le>Number.EPSILON&&(tt=!0):Fe<-Number.EPSILON?le<-Number.EPSILON&&(tt=!0):Math.sign(je)===Math.sign(Oe)&&(tt=!0),tt?(ve=-je,ge=Fe,We=Math.sqrt(F)):(ve=Fe,ge=je,We=Math.sqrt(F/2))}return new ce(ve/We,ge/We)}const Z=[];for(let J=0,fe=H.length,ue=fe-1,ve=J+1;J<fe;J++,ue++,ve++)ue===fe&&(ue=0),ve===fe&&(ve=0),Z[J]=re(H[J],H[ue],H[ve]);const ee=[];let te,Re=Z.concat();for(let J=0,fe=P;J<fe;J++){const ue=D[J];te=[];for(let ve=0,ge=ue.length,We=ge-1,Fe=ve+1;ve<ge;ve++,We++,Fe++)We===ge&&(We=0),Fe===ge&&(Fe=0),te[ve]=re(ue[ve],ue[We],ue[Fe]);ee.push(te),Re=Re.concat(te)}let Ge;if(m===0)Ge=oi.triangulateShape(H,D);else{const J=[],fe=[];for(let ue=0;ue<m;ue++){const ve=ue/m,ge=u*Math.cos(ve*Math.PI/2),We=g*Math.sin(ve*Math.PI/2)+x;for(let Fe=0,je=H.length;Fe<je;Fe++){const le=q(H[Fe],Z[Fe],We);K(le.x,le.y,-ge),ve===0&&J.push(le)}for(let Fe=0,je=P;Fe<je;Fe++){const le=D[Fe];te=ee[Fe];const Oe=[];for(let F=0,st=le.length;F<st;F++){const tt=q(le[F],te[F],We);K(tt.x,tt.y,-ge),ve===0&&Oe.push(tt)}ve===0&&fe.push(Oe)}}Ge=oi.triangulateShape(J,fe)}const Q=Ge.length,A=g+x;for(let J=0;J<V;J++){const fe=d?q(R[J],Re[J],A):R[J];M?(v.copy(T.normals[0]).multiplyScalar(fe.x),w.copy(T.binormals[0]).multiplyScalar(fe.y),y.copy(S[0]).add(v).add(w),K(y.x,y.y,y.z)):K(fe.x,fe.y,0)}for(let J=1;J<=f;J++)for(let fe=0;fe<V;fe++){const ue=d?q(R[fe],Re[fe],A):R[fe];M?(v.copy(T.normals[J]).multiplyScalar(ue.x),w.copy(T.binormals[J]).multiplyScalar(ue.y),y.copy(S[J]).add(v).add(w),K(y.x,y.y,y.z)):K(ue.x,ue.y,p/f*J)}for(let J=m-1;J>=0;J--){const fe=J/m,ue=u*Math.cos(fe*Math.PI/2),ve=g*Math.sin(fe*Math.PI/2)+x;for(let ge=0,We=H.length;ge<We;ge++){const Fe=q(H[ge],Z[ge],ve);K(Fe.x,Fe.y,p+ue)}for(let ge=0,We=D.length;ge<We;ge++){const Fe=D[ge];te=ee[ge];for(let je=0,le=Fe.length;je<le;je++){const Oe=q(Fe[je],te[je],ve);M?K(Oe.x,Oe.y+S[f-1].y,S[f-1].x+ue):K(Oe.x,Oe.y,p+ue)}}}U(),z();function U(){const J=s.length/3;if(d){let fe=0,ue=V*fe;for(let ve=0;ve<Q;ve++){const ge=Ge[ve];me(ge[2]+ue,ge[1]+ue,ge[0]+ue)}fe=f+m*2,ue=V*fe;for(let ve=0;ve<Q;ve++){const ge=Ge[ve];me(ge[0]+ue,ge[1]+ue,ge[2]+ue)}}else{for(let fe=0;fe<Q;fe++){const ue=Ge[fe];me(ue[2],ue[1],ue[0])}for(let fe=0;fe<Q;fe++){const ue=Ge[fe];me(ue[0]+V*f,ue[1]+V*f,ue[2]+V*f)}}n.addGroup(J,s.length/3-J,0)}function z(){const J=s.length/3;let fe=0;L(H,fe),fe+=H.length;for(let ue=0,ve=D.length;ue<ve;ue++){const ge=D[ue];L(ge,fe),fe+=ge.length}n.addGroup(J,s.length/3-J,1)}function L(J,fe){let ue=J.length;for(;--ue>=0;){const ve=ue;let ge=ue-1;ge<0&&(ge=J.length-1);for(let We=0,Fe=f+m*2;We<Fe;We++){const je=V*We,le=V*(We+1),Oe=fe+ve+je,F=fe+ge+je,st=fe+ge+le,tt=fe+ve+le;ae(Oe,F,st,tt)}}}function K(J,fe,ue){c.push(J),c.push(fe),c.push(ue)}function me(J,fe,ue){he(J),he(fe),he(ue);const ve=s.length/3,ge=_.generateTopUV(n,s,ve-3,ve-2,ve-1);Ce(ge[0]),Ce(ge[1]),Ce(ge[2])}function ae(J,fe,ue,ve){he(J),he(fe),he(ve),he(fe),he(ue),he(ve);const ge=s.length/3,We=_.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Ce(We[0]),Ce(We[1]),Ce(We[3]),Ce(We[1]),Ce(We[2]),Ce(We[3])}function he(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Ce(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jd(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new co[s.type]().fromJSON(s)),new mo(n,e.options)}}const Qd={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],f=e[s*3+1];return[new ce(r,o),new ce(a,c),new ce(l,f)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],p=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-p),new ce(d,1-g),new ce(x,1-h)]:[new ce(a,1-c),new ce(f,1-p),new ce(u,1-g),new ce(m,1-h)]}};function jd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fl extends Rt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/t,p=new B,d=new ce,u=new B,g=new B,x=new B;let m=0,h=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,u.x=h*1,u.y=-m,u.z=h*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,u.x=h*1,u.y=-m,u.z=h*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=t;_++){const S=n+_*f*s,M=Math.sin(S),T=Math.cos(S);for(let w=0;w<=e.length-1;w++){p.x=e[w].x*M,p.y=e[w].y,p.z=e[w].x*T,o.push(p.x,p.y,p.z),d.x=_/t,d.y=w/(e.length-1),a.push(d.x,d.y);const v=c[3*w+0]*M,y=c[3*w+1],N=c[3*w+0]*T;l.push(v,y,N)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){const M=S+_*e.length,T=M,w=M+e.length,v=M+e.length+1,y=M+1;r.push(T,w,y),r.push(v,y,w)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.points,e.segments,e.phiStart,e.phiLength)}}class bn extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,p=e/a,d=t/c,u=[],g=[],x=[],m=[];for(let h=0;h<f;h++){const _=h*d-o;for(let S=0;S<l;S++){const M=S*p-r;g.push(M,-_,0),x.push(0,0,1),m.push(S/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<a;_++){const S=_+l*h,M=_+l*(h+1),T=_+1+l*(h+1),w=_+1+l*h;u.push(S,M,w),u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class go extends Rt{constructor(e=new As([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function l(f){const p=s.length/3,d=f.extractPoints(t);let u=d.shape;const g=d.holes;oi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,h=g.length;m<h;m++){const _=g[m];oi.isClockWise(_)===!0&&(g[m]=_.reverse())}const x=oi.triangulateShape(u,g);for(let m=0,h=g.length;m<h;m++){const _=g[m];u=u.concat(_)}for(let m=0,h=u.length;m<h;m++){const _=u[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,h=x.length;m<h;m++){const _=x[m],S=_[0]+p,M=_[1]+p,T=_[2]+p;n.push(S,M,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ep(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new go(n,e.curveSegments)}}function ep(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class It extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],p=new B,d=new B,u=[],g=[],x=[],m=[];for(let h=0;h<=n;h++){const _=[],S=h/n,M=o+S*a,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T);let v=0;h===0&&o===0?v=.5/t:h===n&&c===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const N=y/t,R=s+N*r;p.x=-w*Math.cos(R),p.y=T,p.z=w*Math.sin(R),g.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(N+v,1-S),_.push(l++)}f.push(_)}for(let h=0;h<n;h++)for(let _=0;_<t;_++){const S=f[h][_+1],M=f[h][_],T=f[h+1][_],w=f[h+1][_+1];(h!==0||o>0)&&u.push(S,M,w),(h!==n-1||c<Math.PI)&&u.push(M,T,w)}this.setIndex(u),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class an extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],f=[],p=[],d=new B,u=new B,g=new B;for(let x=0;x<=n;x++){const m=o+x/n*a;for(let h=0;h<=s;h++){const _=h/s*r;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(u,d).normalize(),f.push(g.x,g.y,g.z),p.push(h/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const h=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,M=(s+1)*x+m;c.push(h,_,M),c.push(_,S,M)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Zn extends Rt{constructor(e=new vu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,c=new B,l=new ce;let f=new B;const p=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function x(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),_(),h()}function m(S){f=e.getPointAt(S/t,f);const M=o.normals[S],T=o.binormals[S];for(let w=0;w<=s;w++){const v=w/s*Math.PI*2,y=Math.sin(v),N=-Math.cos(v);c.x=N*M.x+y*T.x,c.y=N*M.y+y*T.y,c.z=N*M.z+y*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,p.push(a.x,a.y,a.z)}}function h(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const T=(s+1)*(S-1)+(M-1),w=(s+1)*S+(M-1),v=(s+1)*S+M,y=(s+1)*(S-1)+M;g.push(T,w,y),g.push(w,v,y)}}function _(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)l.x=S/t,l.y=M/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Zn(new co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Gc(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gc(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function Gc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Tu={clone:vs,merge:nn};var np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class sp extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rp extends wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class op extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ap extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Au extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class lp extends Au{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ea=new gt,Hc=new B,Vc=new B;class cp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ea,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hr=new B,Vr=new Hi,On=new B;class Ru extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Vr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hr,Vr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _i=new B,Wc=new ce,Xc=new ce;class Rn extends Ru{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cu extends Ru{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fp extends cp{constructor(){super(new Cu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qc extends Au{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ol extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const rs=-90,os=1;class rl extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(rs,os,e,t);s.layers=this.layers,this.add(s);const r=new Rn(rs,os,e,t);r.layers=this.layers,this.add(r);const o=new Rn(rs,os,e,t);o.layers=this.layers,this.add(o);const a=new Rn(rs,os,e,t);a.layers=this.layers,this.add(a);const c=new Rn(rs,os,e,t);c.layers=this.layers,this.add(c);const l=new Rn(rs,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class up extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Yc=new gt;class hp{constructor(e,t,n=0,s=1/0){this.ray=new uu(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(e,t=!0,n=[]){return ol(e,this,n,t),n.sort(Zc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ol(e[s],this,n,t);return n.sort(Zc),n}}function Zc(i,e){return i.distance-e.distance}function ol(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ol(r[o],e,t,!0)}}function Jc(i,e,t,n){const s=dp(n);switch(t){case $f:return i*e;case Sl:return i*e/s.components*s.byteLength;case yl:return i*e/s.components*s.byteLength;case Oi:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Kf:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case La:case Na:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case to:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dp(i){switch(i){case hn:case qf:return{byteLength:1,components:1};case or:case Yf:case Nn:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Yn:case _l:case Cn:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);function Pu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pp(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){const f=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,f);else{p.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<p.length;u++){const g=p[d],x=p[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,p[d]=x)}p.length=d+1;for(let u=0,g=p.length;u<g;u++){const x=p[u];i.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform float backgroundBlurriness;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:yp,batching_pars_vertex:bp,batching_vertex:Ep,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Ip,color_pars_fragment:Up,color_pars_vertex:Fp,color_vertex:Op,common:zp,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:Gp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:o0,envmap_vertex:$p,fog_vertex:Kp,fog_pars_vertex:Qp,fog_fragment:jp,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:f0,lights_physical_fragment:u0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:y0,map_particle_fragment:b0,map_particle_pars_fragment:E0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:I0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:G0,opaque_fragment:H0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:K0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:fm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:dm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:xm,cube_vert:_m,cube_frag:vm,depth_vert:Mm,depth_frag:Sm,distance_vert:ym,distance_frag:bm,equirect_vert:Em,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Am,meshbasic_vert:Rm,meshbasic_frag:Cm,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Nm,meshnormal_vert:Im,meshnormal_frag:Um,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:zm,meshphysical_frag:Bm,meshtoon_vert:km,meshtoon_frag:Gm,points_vert:Hm,points_frag:Vm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},Le={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:nn([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:nn([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:nn([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:nn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:nn([Le.lights,Le.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Wr={r:0,b:0,g:0},Zm=new gt,Lu=new nt;Lu.set(-1,0,0,0,1,0,0,0,1);function Jm(i,e,t,n,s,r){const o=new Ue(0);let a=s===!0?0:1,c,l,f=null,p=0,d=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const M=_.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(_){let S=!1;const M=u(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,S){const M=u(S);M&&M.isCubeTexture?(l===void 0&&(l=new dt(new ui(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:vs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lu),l.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,(f!==M||p!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new dt(new bn(2,2),new pn({name:"BackgroundMaterial",uniforms:vs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,S){_.getRGB(Wr,wu(i)),t.buffers.color.setClear(Wr.r,Wr.g,Wr.b,S,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:x,dispose:h}}function $m(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(D,I,G,P,H){let q=!1;const V=p(D,P,G,I);r!==V&&(r=V,l(r.object)),q=u(D,P,G,H),q&&g(D,P,G,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(D,I,G,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function p(D,I,G,P){const H=P.wireframe===!0;let q=n[I.id];q===void 0&&(q={},n[I.id]=q);const V=D.isInstancedMesh===!0?D.id:0;let re=q[V];re===void 0&&(re={},q[V]=re);let Z=re[G.id];Z===void 0&&(Z={},re[G.id]=Z);let ee=Z[H];return ee===void 0&&(ee=d(c()),Z[H]=ee),ee}function d(D){const I=[],G=[],P=[];for(let H=0;H<t;H++)I[H]=0,G[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:P,object:D,attributes:{},index:null}}function u(D,I,G,P){const H=r.attributes,q=I.attributes;let V=0;const re=G.getAttributes();for(const Z in re)if(re[Z].location>=0){const te=H[Z];let Re=q[Z];if(Re===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(D,I,G,P){const H={},q=I.attributes;let V=0;const re=G.getAttributes();for(const Z in re)if(re[Z].location>=0){let te=q[Z];te===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));const Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),H[Z]=Re,V++}r.attributes=H,r.attributesNum=V,r.index=P}function x(){const D=r.newAttributes;for(let I=0,G=D.length;I<G;I++)D[I]=0}function m(D){h(D,0)}function h(D,I){const G=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;G[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),H[D]!==I&&(i.vertexAttribDivisor(D,I),H[D]=I)}function _(){const D=r.newAttributes,I=r.enabledAttributes;for(let G=0,P=I.length;G<P;G++)I[G]!==D[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function S(D,I,G,P,H,q,V){V===!0?i.vertexAttribIPointer(D,I,G,H,q):i.vertexAttribPointer(D,I,G,P,H,q)}function M(D,I,G,P){x();const H=P.attributes,q=G.getAttributes(),V=I.defaultAttributeValues;for(const re in q){const Z=q[re];if(Z.location>=0){let ee=H[re];if(ee===void 0&&(re==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),re==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),ee!==void 0){const te=ee.normalized,Re=ee.itemSize,Ge=e.get(ee);if(Ge===void 0)continue;const Q=Ge.buffer,A=Ge.type,U=Ge.bytesPerElement,z=A===i.INT||A===i.UNSIGNED_INT||ee.gpuType===_l;if(ee.isInterleavedBufferAttribute){const L=ee.data,K=L.isInterleavedBuffer===!0?L.stride:L.itemSize,me=ee.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)h(Z.location+ae,L.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ae=0;ae<Z.locationSize;ae++)m(Z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ae=0;ae<Z.locationSize;ae++)S(Z.location+ae,Re/Z.locationSize,A,te,K*U,(me+Re/Z.locationSize*ae)*U,z)}else{if(ee.isInstancedBufferAttribute){for(let L=0;L<Z.locationSize;L++)h(Z.location+L,ee.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let L=0;L<Z.locationSize;L++)m(Z.location+L);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let L=0;L<Z.locationSize;L++)S(Z.location+L,Re/Z.locationSize,A,te,Re*U,Re/Z.locationSize*L*U,z)}}else if(V!==void 0){const te=V[re];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(Z.location,te);break;case 3:i.vertexAttrib3fv(Z.location,te);break;case 4:i.vertexAttrib4fv(Z.location,te);break;default:i.vertexAttrib1fv(Z.location,te)}}}}_()}function T(){N();for(const D in n){const I=n[D];for(const G in I){const P=I[G];for(const H in P){const q=P[H];for(const V in q)f(q[V].object),delete q[V];delete P[H]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;const I=n[D.id];for(const G in I){const P=I[G];for(const H in P){const q=P[H];for(const V in q)f(q[V].object),delete q[V];delete P[H]}}delete n[D.id]}function v(D){for(const I in n){const G=n[I];for(const P in G){const H=G[P];if(H[D.id]===void 0)continue;const q=H[D.id];for(const V in q)f(q[V].object),delete q[V];delete H[D.id]}}}function y(D){for(const I in n){const G=n[I],P=D.isInstancedMesh===!0?D.id:0,H=G[P];if(H!==void 0){for(const q in H){const V=H[q];for(const re in V)f(V[re].object),delete V[re];delete H[q]}delete G[P],Object.keys(G).length===0&&delete n[I]}}}function N(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Km(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let d=0;for(let u=0;u<f;u++)d+=l[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const y=v===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hn&&v!==Cn&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(Qe("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function jm(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Hn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const u=p.length!==0||d||n!==0||s;return s=d,n=p.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,u){const g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,h=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const _=r?0:n,S=_*4;let M=h.clippingState||null;c.value=M,M=f(g,d,S,u);for(let T=0;T!==S;++T)M[T]=t[T];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,u,g){const x=p!==null?p.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const h=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,M=u;S!==x;++S,M+=4)o.copy(p[S]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class zl extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new du(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:hs});r.uniforms.tEquirect.value=t;const o=new dt(s,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=ln),new rl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const $c=256,eg=3,tg=20,Du=256,Nu=16,ng=3,ig=new B,sg=new Ue;class dr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rl(1,10,null),this._boxMesh=new dt(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=ig}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(sg));const m=new rl(n,s,f);return m.position.copy(a),m.update(c,e),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=g,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,iu(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===rr?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Kc(e,!1,!1),n=Math.log2(e)-eg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rg(),this._integrationMaterial=og());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let o=0;o<=n;o++){const a=dr.lodToRoughness(o,n);if(o>n-ng)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ag());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Kc(i,e,t){return new zl(i,{minFilter:Si,generateMipmaps:e,type:Nn,colorSpace:io,depthBuffer:t})}function mr(i,e,t){return new pn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:on,blending:hs,depthTest:!1,depthWrite:!1})}function rg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function og(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function ag(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tg}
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
	`)}function Qc(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jc(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===To||u===Ao)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new zl(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,g=u===To||u===Ao,x=u===ms||u===rr;if(g||x){let m=t.get(d);const h=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return n===null&&(n=new dr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return g&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new dr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function a(d,u){return u===To?d.mapping=ms:u===Ao&&(d.mapping=rr),d}function c(d){let u=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&u++;return u===g}function l(d){const u=d.target;u.removeEventListener("dispose",l);const g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(d){const u=d.target;u.removeEventListener("dispose",f);const g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function cg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ds("WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(g){const x=g.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function p(g){const x=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const _=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?lu:au,M=new S(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){const v=x.array;h=x.version;for(let y=0,N=0;y<_;y+=3){const R=v[y+0],D=v[y+1],I=v[y+2];T[N++]=R,T[N++]=D,T[N++]=D,T[N++]=I,T[N++]=I,T[N++]=R}}else{h=m.version;for(let v=0,y=0;v<_;v+=3){const N=v+0,R=v+1,D=v+2;T[y++]=N,T[y++]=R,T[y++]=R,T[y++]=D,T[y++]=D,T[y++]=N}}M.version=h;const w=r.get(g);w&&e.remove(w),r.set(g,M)}function d(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&p(g)}else p(g);return r.get(g)}function u(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:d,dispose:u}}function ug(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,p*o,u),t.update(d,n,u))}function f(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function hg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,e,t){const n=new WeakMap,s=new At;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0;let d=n.get(a);if(d===void 0||d.count!==p){let N=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;u===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*T*4*p),v=new su(w,M,T,p);v.type=Cn,v.needsUpdate=!0;const y=S*4;for(let R=0;R<p;R++){const D=m[R],I=h[R],G=_[R],P=M*T*4*R;for(let H=0;H<D.count;H++){const q=H*y;u===!0&&(s.fromBufferAttribute(D,H),w[P+q+0]=s.x,w[P+q+1]=s.y,w[P+q+2]=s.z,w[P+q+3]=0),g===!0&&(s.fromBufferAttribute(I,H),w[P+q+4]=s.x,w[P+q+5]=s.y,w[P+q+6]=s.z,w[P+q+7]=0),x===!0&&(s.fromBufferAttribute(G,H),w[P+q+8]=s.x,w[P+q+9]=s.y,w[P+q+10]=s.z,w[P+q+11]=G.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new ce(M,T)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];const g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function pg(i,e,t,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,p=l.geometry,d=e.get(l,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const mg={[Bf]:"LINEAR_TONE_MAPPING",[kf]:"REINHARD_TONE_MAPPING",[Gf]:"CINEON_TONE_MAPPING",[Hf]:"ACES_FILMIC_TONE_MAPPING",[Wf]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function gg(i,e,t,n,s,r){const o=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new Rt;f.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ke([0,2,0,0,2,0],2));const p=new sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(f,p),u=new Cu(-1,1,1,-1,0,1);let g=null,x=null,m=!1,h,_=null,S=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),c!==null&&c.setSize(T,w);for(let v=0;v<S.length;v++){const y=S[v];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;const w=o.width,v=o.height;S.length>0&&a===null&&(a=new Dn(w,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(w,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&S.some(N=>N.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&l===null&&(l=new xs(w,v),r===!0&&(l.format=yi,l.type=gs)),o.dispose(),o.depthTexture=y?l:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let N=0;N<S.length;N++){const R=S[N];R.setSize&&R.setSize(w,v),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,w){if(m||T.toneMapping===li&&S.length===0)return!1;if(_=w,w!==null){const v=w.width,y=w.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return M===!1&&T.setRenderTarget(o),h=T.toneMapping,T.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=h,m=!0;let v=o,y=a;for(let N=0;N<S.length;N++){const R=S[N];R.enabled!==!1&&(R.render(T,y,v,w),R.needsSwap!==!1&&(v=y,y=y===a?c:a))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,p.defines={},pt.getTransfer(g)===St&&(p.defines.SRGB_TRANSFER="");const N=mg[x];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(_),T.render(d,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}const Iu=new jt,Uu=new xs(1,1),Fu=new pu(1),Ou=new su,zu=new sd,Bu=new du,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Rs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xo(i,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),Ht(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),Ht(t,n)}}function bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),Ht(t,n)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function _o(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Dg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(Uu):r=Iu,t.setTexture2D(e||r,s)}function Ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function Ig(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(Fu):r=Bu,t.setTextureCube(e||r,s)}function Ug(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ou,s)}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return Mg;case 35674:return Sg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Ug}}function Og(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){const t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){const t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function kg(i,e){const t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){const t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hg(i,e){const t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vg(i,e){const t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function Xg(i,e){i.uniform2iv(this.addr,e)}function qg(i,e){i.uniform3iv(this.addr,e)}function Yg(i,e){i.uniform4iv(this.addr,e)}function Zg(i,e){i.uniform1uiv(this.addr,e)}function Jg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function Kg(i,e){i.uniform4uiv(this.addr,e)}function Qg(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_o(Uu):o=Iu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function jg(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zu,r[o])}function ex(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_o(Fu):o=Bu;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function tx(i,e,t){const n=this.cache,s=e.length,r=xo(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ou,r[o])}function nx(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Bg;case 35666:return kg;case 35674:return Gg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}class ix{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fg(t.type)}}class sx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}}class rx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function of(i,e){i.seq.push(e),i.map[e.id]=e}function ox(i,e,t){const n=i.name,s=n.length;for(ta.lastIndex=0;;){const r=ta.exec(n),o=ta.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){of(t,l===void 0?new ix(a,i,e):new sx(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new rx(a),of(t,p)),t=p}}}class jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ox(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function af(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ax=37297;let lx=0;function cx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const lf=new nt;function fx(i){pt._getMatrix(lf,pt.workingColorSpace,i);const e=`mat3( ${lf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case so:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(e),a)}else return r}function ux(i,e){const t=fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hx={[Bf]:"Linear",[kf]:"Reinhard",[Gf]:"Cineon",[Hf]:"ACESFilmic",[Wf]:"AgX",[xl]:"Neutral",[Vf]:"Custom"};function dx(i,e){const t=hx[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xr=new B;function px(){pt.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),e=Xr.y.toFixed(4),t=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function gx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qs(i){return i!==""}function ff(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(_x,vx)}function vx(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return al(t)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(Mx,Sx)}function Sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const yx={[Js]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function bx(i){return yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ex={[rr]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Tx={[zf]:"ENVMAP_BLENDING_MULTIPLY",[bh]:"ENVMAP_BLENDING_MIX",[Eh]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=bx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=wx(t),p=Ax(t),d=mx(t),u=gx(r),g=s.createProgram();let x,m,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(x=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ot.tonemapping_pars_fragment:"",t.toneMapping!==li?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=al(o),o=ff(o,t),o=uf(o,t),a=al(a),a=ff(a,t),a=uf(a,t),o=hf(o),a=hf(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+x+o,S=h+m+a,M=af(s,s.VERTEX_SHADER,_),T=af(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(T)||"",P=D.trim(),H=I.trim(),q=G.trim();let V=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{const Z=cf(s,M,"vertex"),ee=cf(s,T,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+Z+`
`+ee)}else P!==""?Qe("WebGLProgram: Program Info Log:",P):(H===""||q==="")&&(re=!1);re&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(T),v=new jr(s,g),y=xx(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,ax)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let Cx=0;class Px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lx(e),t.set(e,n)),n}}class Lx{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}}function Dx(i){return i===Oi||i===to||i===no}function Nx(i,e,t,n,s,r){const o=new Cl,a=new Px,c=new Set,l=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,y,N,R,D,I){const G=R.fog,P=D.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||H,q),re=d[v.type];let Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));const ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=ee!==void 0?ee.length:0;let Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let Ge,Q,A,U;if(re){const Pe=Vn[re];Ge=Pe.vertexShader,Q=Pe.fragmentShader}else{Ge=v.vertexShader,Q=v.fragmentShader;const Pe=a.getVertexShaderStage(v),Mt=a.getFragmentShaderStage(v);a.update(v,Pe,Mt),A=Pe.id,U=Mt.id}const z=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),K=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,ae=!!v.map,he=!!v.matcap,Ce=!!V,J=Ce&&V.isPMREMTexture===!0,fe=!!v.aoMap,ue=!!v.lightMap,ve=!!v.bumpMap&&v.wireframe===!1,ge=!!v.normalMap,We=!!v.displacementMap,Fe=!!v.emissiveMap,je=!!v.metalnessMap,le=!!v.roughnessMap,Oe=v.anisotropy>0,F=v.clearcoat>0,st=v.diffuseRoughness>0,tt=v.dispersion>0,at=v.retroreflectivity>0,_e=v.iridescence>0,Ct=v.sheen>0,Ze=v.transmission>0,et=Oe&&!!v.anisotropyMap,C=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,X=F&&!!v.clearcoatRoughnessMap,de=st&&!!v.diffuseRoughnessMap,oe=_e&&!!v.iridescenceMap,Me=_e&&!!v.iridescenceThicknessMap,Te=Ct&&!!v.sheenColorMap,ne=Ct&&!!v.sheenRoughnessMap,ie=!!v.specularMap,ye=!!v.specularColorMap,O=!!v.specularIntensityMap,se=Ze&&!!v.transmissionMap,j=Ze&&!!v.thicknessMap,be=!!v.gradientMap,xe=!!v.alphaMap,Se=v.alphaTest>0,Xe=!!v.alphaHash,lt=!!v.extensions;let pe=li;v.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ye=J?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,rt={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:Q,defines:v.defines,customVertexShaderID:A,customFragmentShaderID:U,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:me,batchingColor:me&&D._colorsTexture!==null,instancing:K,instancingColor:K&&D.instanceColor!==null,instancingMorph:K&&D.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ae,matcap:he,envMap:Ce,envMapMode:Ce&&V.mapping,envMapPMREM:J,envMapMaxLod:J?Ye.length-1:null,envMapSize:J?Ye[0].width:null,aoMap:fe,lightMap:ue,bumpMap:ve,normalMap:ge,displacementMap:We,emissiveMap:Fe,normalMapObjectSpace:ge&&v.normalMapType===Ah,normalMapTangentSpace:ge&&v.normalMapType===nl,packedNormalMap:ge&&v.normalMapType===nl&&Dx(v.normalMap.format),metalnessMap:je,roughnessMap:le,anisotropy:Oe,anisotropyMap:et,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:st,diffuseRoughnessMap:de,dispersion:tt,retroreflection:at,iridescence:_e,iridescenceMap:oe,iridescenceThicknessMap:Me,sheen:Ct,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ye,specularIntensityMap:O,transmission:Ze,transmissionMap:se,thicknessMap:j,gradientMap:be,opaque:v.transparent===!1&&v.blending===$s&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Xe,combine:v.combine,mapUv:ae&&u(v.map.channel),aoMapUv:fe&&u(v.aoMap.channel),lightMapUv:ue&&u(v.lightMap.channel),bumpMapUv:ve&&u(v.bumpMap.channel),normalMapUv:ge&&u(v.normalMap.channel),displacementMapUv:We&&u(v.displacementMap.channel),emissiveMapUv:Fe&&u(v.emissiveMap.channel),metalnessMapUv:je&&u(v.metalnessMap.channel),roughnessMapUv:le&&u(v.roughnessMap.channel),anisotropyMapUv:et&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&u(v.sheenRoughnessMap.channel),specularMapUv:ie&&u(v.specularMap.channel),specularColorMapUv:ye&&u(v.specularColorMap.channel),specularIntensityMapUv:O&&u(v.specularIntensityMap.channel),transmissionMapUv:se&&u(v.transmissionMap.channel),thicknessMapUv:j&&u(v.thicknessMap.channel),alphaMapUv:xe&&u(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||Oe),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(ae||xe),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:L,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ae&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dt,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:lt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&v.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)y.push(N),y.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(y,v),h(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function h(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){const y=d[v.type];let N;if(y){const R=Vn[y];N=Tu.clone(R.uniforms)}else N=v.uniforms;return N}function S(v,y){let N=f.get(y);return N!==void 0?++N.usedTimes:(N=new Rx(i,y,v,s),l.push(N),f.set(y,N)),N}function M(v){if(--v.usedTimes===0){const y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:w}}function Ix(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,g,x,m,h){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:h},i[e]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=g,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=h),e++,_}function c(d,u,g,x,m,h,_){_.reversedDepth===!0&&(m=-m);const S=a(d,u,g,x,m,h);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(d,u,g,x,m,h){const _=a(d,u,g,x,m,h);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function f(d,u){t.length>1&&t.sort(d||Ux),n.length>1&&n.sort(u||pf),s.length>1&&s.sort(u||pf)}function p(){for(let d=e,u=i.length;d<u;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:f}}function Fx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new mf,i.set(n,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ox(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ue};break;case"SpotLight":t={position:new B,direction:new B,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Bx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gx(i){const e=new Ox,t=zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new gt,o=new gt;function a(l){let f=0,p=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,g=0,x=0,m=0,h=0,_=0,S=0,M=0,T=0,w=0,v=0,y=0,N=0,R=0;l.sort(kx);for(let I=0,G=l.length;I<G;I++){const P=l[I],H=P.color,q=P.intensity,V=P.distance;let re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Oi?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=H.r*q,p+=H.g*q,d+=H.b*q;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],q);R++}else if(P.isSunLight){const Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,te=t.get(P);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=re;const Re=ee.getViewportCount();for(let Ge=0;Ge<Re;Ge++)n.sunShadowMatrix[x+Ge]=ee.getMatrix(Ge),n.sunShadowCascade[x+Ge]=ee._cascadeData[Ge];x+=Re,g++}n.sun[u]=Z,u++}else if(P.isDirectionalLight){const Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,te=t.get(P);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=Z,m++}else if(P.isSpotLight){const Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(H).multiplyScalar(q),Z.distance=V,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[_]=Z;const ee=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,ee.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[_]=ee.matrix,P.castShadow){const te=t.get(P);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=re,v++}_++}else if(P.isRectAreaLight){const Z=e.get(P);Z.color.copy(H).multiplyScalar(q),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=Z,S++}else if(P.isPointLight){const Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const ee=P.shadow,te=t.get(P);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,n.pointShadow[h]=te,n.pointShadowMap[h]=re,n.pointShadowMatrix[h]=P.shadow.matrix,w++}n.point[h]=Z,h++}else if(P.isHemisphereLight){const Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(q),Z.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[M]=Z,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;const D=n.hash;(D.sunLength!==u||D.directionalLength!==m||D.pointLength!==h||D.spotLength!==_||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==y||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,D.sunLength=u,D.directionalLength=m,D.pointLength=h,D.spotLength=_,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=y,D.numLightProbes=R,n.version=Bx++)}function c(l,f){let p=0,d=0,u=0,g=0,x=0,m=0;const h=f.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){const M=l[_];if(M.isSunLight){const T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(h),p++}else if(M.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),d++}else if(M.isSpotLight){const T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),g++}else if(M.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(h),u++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(h),m++}}}return{setup:a,setupView:c,state:n}}function gf(i){const e=new Gx(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function c(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Hx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new gf(i),e.set(s,[a])):r>=o.length?(a=new gf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],qx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],xf=new gt,ks=new B,na=new B;function Yx(i,e,t){let n=new cr;const s=new ce,r=new ce,o=new At,a=new op,c=new ap,l={},f=t.maxTextureSize,p={[Ui]:on,[on]:Ui,[Dt]:Dt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let h=this.type;this.render=function(w,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===oh&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);const N=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const G=h!==this.type;G&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=w.length;P<H;P++){const q=w[P],V=q.shadow;if(V===void 0){Qe("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const re=V.getFrameExtents();s.multiply(re),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/re.y),s.y=r.y*re.y,V.mapSize.y=r.y));const Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||G===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ws){if(q.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dn(s.x,s.y,{format:Oi,type:Nn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new xs(s.x,s.y,Cn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else q.isPointLight?(V.map=new zl(s.x),V.map.depthTexture=new pu(s.x,Yn)):(V.map=new Dn(s.x,s.y),V.map.depthTexture=new xs(s.x,s.y,Yn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=bi,this.type===Js?(V.map.depthTexture.compareFunction=Z?jf:Qf,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,y);const te=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let Re=0;Re<ee;Re++){const Ge=V.getCamera(Re);if(q.isPointLight){const Q=V.camera,A=V.matrix,U=q.distance||Q.far;U!==Q.far&&(Q.far=U,Q.updateProjectionMatrix()),ks.setFromMatrixPosition(q.matrixWorld),Q.position.copy(ks),na.copy(Q.position),na.add(Xx[Re]),Q.up.copy(qx[Re]),Q.lookAt(na),Q.updateMatrixWorld(),A.makeTranslation(-ks.x,-ks.y,-ks.z),xf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xf,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(V.map),i.clear());const Q=V.getViewport(Re);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(o)}n=V.getFrustum(Re),M(v,y,Ge,q,te,this.type)}V.isPointLightShadow!==!0&&this.type===Ws&&_(V,y),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,D)};function _(w,v){const y=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(s.x,s.y,{format:Oi,type:Nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,y,u,x,null)}function S(w,v,y,N){let R=null;const D=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=y.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=R.uuid,G=v.uuid;let P=l[I];P===void 0&&(P={},l[I]=P);let H=P[G];H===void 0&&(H=R.clone(),P[G]=H,v.addEventListener("dispose",T)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,N===Ws?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=i.properties.get(R);I.light=y}return R}function M(w,v,y,N,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ws)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const P=e.update(w),H=w.material;if(Array.isArray(H)){const q=P.groups;for(let V=0,re=q.length;V<re;V++){const Z=q[V],ee=H[Z.materialIndex];if(ee&&ee.visible){const te=S(w,ee,N,D);w.onBeforeShadow(i,w,v,y,P,te,Z),i.renderBufferDirect(y,null,P,te,w,Z),w.onAfterShadow(i,w,v,y,P,te,Z)}}}else if(H.visible){const q=S(w,H,N,D);w.onBeforeShadow(i,w,v,y,P,q,null),i.renderBufferDirect(y,null,P,q,w,null),w.onAfterShadow(i,w,v,y,P,q,null)}}const G=w.children;for(let P=0,H=G.length;P<H;P++)M(G[P],v,y,N,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(const y in l){const N=l[y],R=w.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Zx(i,e){function t(){let O=!1;const se=new At;let j=null;const be=new At(0,0,0,0);return{setMask:function(xe){j!==xe&&!O&&(i.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){O=xe},setClear:function(xe,Se,Xe,lt,pe){pe===!0&&(xe*=lt,Se*=lt,Xe*=lt),se.set(xe,Se,Xe,lt),be.equals(se)===!1&&(i.clearColor(xe,Se,Xe,lt),be.copy(se))},reset:function(){O=!1,j=null,be.set(-1,0,0,0)}}}function n(){let O=!1,se=!1,j=null,be=null,xe=null;return{setReversed:function(Se){if(se!==Se){const Xe=e.get("EXT_clip_control");Se?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),se=Se;const lt=xe;xe=null,this.setClear(lt)}},getReversed:function(){return se},setTest:function(Se){Se?L(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Se){j!==Se&&!O&&(i.depthMask(Se),j=Se)},setFunc:function(Se){if(se&&(Se=Oh[Se]),be!==Se){switch(Se){case _a:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Se}},setLocked:function(Se){O=Se},setClear:function(Se){xe!==Se&&(xe=Se,se&&(Se=1-Se),i.clearDepth(Se))},reset:function(){O=!1,j=null,be=null,xe=null,se=!1}}}function s(){let O=!1,se=null,j=null,be=null,xe=null,Se=null,Xe=null,lt=null,pe=null;return{setTest:function(Ye){O||(Ye?L(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ye){se!==Ye&&!O&&(i.stencilMask(Ye),se=Ye)},setFunc:function(Ye,rt,Pe){(j!==Ye||be!==rt||xe!==Pe)&&(i.stencilFunc(Ye,rt,Pe),j=Ye,be=rt,xe=Pe)},setOp:function(Ye,rt,Pe){(Se!==Ye||Xe!==rt||lt!==Pe)&&(i.stencilOp(Ye,rt,Pe),Se=Ye,Xe=rt,lt=Pe)},setLocked:function(Ye){O=Ye},setClear:function(Ye){pe!==Ye&&(i.clearStencil(Ye),pe=Ye)},reset:function(){O=!1,se=null,j=null,be=null,xe=null,Se=null,Xe=null,lt=null,pe=null}}}const r=new t,o=new n,a=new s;let c={};const l=new WeakMap;let f={},p={},d={},u=new WeakMap,g=[],x=null,m=!1,h=null,_=null,S=null,M=null,T=null,w=null,v=null,y=new Ue(0,0,0),N=0,R=!1,D=null,I=null,G=null,P=null,H=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,re=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=re>=1):Z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=re>=2);let ee=null,te={};const Re=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Q=new At().fromArray(Re),A=new At().fromArray(Ge);function U(O,se,j,be){const xe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(O,Se),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<j;Xe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(se+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Se}const z={};z[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(sr),ve(!1),ge(lc),L(i.CULL_FACE),fe(hs);function L(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function K(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function me(O,se){return d[O]!==se?(i.bindFramebuffer(O,se),d[O]=se,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ae(O,se){let j=g,be=!1;if(O){j=u.get(se),j===void 0&&(j=[],u.set(se,j));const xe=O.textures;if(j.length!==xe.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Xe=xe.length;Se<Xe;Se++)j[Se]=i.COLOR_ATTACHMENT0+Se;j.length=xe.length,be=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,be=!0);be&&i.drawBuffers(j)}function he(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const Ce={[cs]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};Ce[ch]=i.MIN,Ce[fh]=i.MAX;const J={[uh]:i.ZERO,[Ff]:i.ONE,[hh]:i.SRC_COLOR,[Of]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[dh]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[xh]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,se,j,be,xe,Se,Xe,lt,pe,Ye){if(O===hs){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(L(i.BLEND),m=!0),O!==Uf){if(O!==h||Ye!==R){if((_!==cs||T!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,T=cs),Ye)switch(O){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}S=null,M=null,w=null,v=null,y.set(0,0,0),N=0,h=O,R=Ye}return}xe=xe||se,Se=Se||j,Xe=Xe||be,(se!==_||xe!==T)&&(i.blendEquationSeparate(Ce[se],Ce[xe]),_=se,T=xe),(j!==S||be!==M||Se!==w||Xe!==v)&&(i.blendFuncSeparate(J[j],J[be],J[Se],J[Xe]),S=j,M=be,w=Se,v=Xe),(lt.equals(y)===!1||pe!==N)&&(i.blendColor(lt.r,lt.g,lt.b,pe),y.copy(lt),N=pe),h=O,R=!1}function ue(O,se){O.side===Dt?K(i.CULL_FACE):L(i.CULL_FACE);let j=O.side===on;se&&(j=!j),ve(j),O.blending===$s&&O.transparent===!1?fe(hs):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const be=O.stencilWrite;a.setTest(be),be&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function ge(O){O!==sh?(L(i.CULL_FACE),O!==I&&(O===lc?i.cullFace(i.BACK):O===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=O}function We(O){O!==G&&(V&&i.lineWidth(O),G=O)}function Fe(O,se,j){O?(L(i.POLYGON_OFFSET_FILL),(P!==se||H!==j)&&(P=se,H=j,o.getReversed()&&(se=-se,j=-j),i.polygonOffset(se,j))):K(i.POLYGON_OFFSET_FILL)}function je(O){O?L(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function le(O){O===void 0&&(O=i.TEXTURE0+q-1),ee!==O&&(i.activeTexture(O),ee=O)}function Oe(O,se,j){j===void 0&&(ee===null?j=i.TEXTURE0+q-1:j=ee);let be=te[j];be===void 0&&(be={type:void 0,texture:void 0},te[j]=be),(be.type!==O||be.texture!==se)&&(ee!==j&&(i.activeTexture(j),ee=j),i.bindTexture(O,se||z[O]),be.type=O,be.texture=se)}function F(){const O=te[ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function at(){try{i.texSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function _e(){try{i.texSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function et(){try{i.texStorage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function X(){try{i.texImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function de(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function oe(O,se){p[O]!==se&&(i.pixelStorei(O,se),p[O]=se)}function Me(O){Q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function Te(O){A.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),A.copy(O))}function ne(O,se){let j=l.get(se);j===void 0&&(j=new WeakMap,l.set(se,j));let be=j.get(O);be===void 0&&(be=i.getUniformBlockIndex(se,O.name),i.uniformBlockBinding(se,be,be),j.set(O,be))}function ie(O,se,j){const xe=l.get(se).get(O);c[xe]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,j),c[xe]=j)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},ee=null,te={},d={},c={},u=new WeakMap,g=[],x=null,m=!1,h=null,_=null,S=null,M=null,T=null,w=null,v=null,y=new Ue(0,0,0),N=0,R=!1,D=null,I=null,G=null,P=null,H=null,Q.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:K,bindFramebuffer:me,drawBuffers:ae,useProgram:he,setBlending:fe,setMaterial:ue,setFlipSided:ve,setCullFace:ge,setLineWidth:We,setPolygonOffset:Fe,setScissorTest:je,activeTexture:le,bindTexture:Oe,unbindTexture:F,compressedTexImage2D:st,compressedTexImage3D:tt,texImage2D:b,texImage3D:X,pixelStorei:oe,getParameter:de,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:et,texStorage3D:C,texSubImage2D:at,texSubImage3D:_e,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ze,scissor:Me,viewport:Te,reset:ye}}function Jx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,f=new WeakMap,p=new Set;let d;const u=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(C,b){return m?new OffscreenCanvas(C,b):ro("canvas")}function _(C,b,X){let de=1;const oe=et(C);if((oe.width>X||oe.height>X)&&(de=X/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Me=Math.floor(de*oe.width),Te=Math.floor(de*oe.height);d===void 0&&(d=h(Me,Te));const ne=b?h(Me,Te):d;return ne.width=Me,ne.height=Te,ne.getContext("2d").drawImage(C,0,0,Me,Te),Qe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Me+"x"+Te+")."),ne}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,b,X,de,oe,Me=!1){if(C!==null){if(i[C]!==void 0)return i[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),X===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),b===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),X===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),X===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),b===i.RGBA){const ie=Me?so:pt.getTransfer(oe);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=ie===St?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),X===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(C,b){let X;return C?b===null||b===Yn||b===gs?X=i.DEPTH24_STENCIL8:b===Cn?X=i.DEPTH32F_STENCIL8:b===or&&(X=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===gs?X=i.DEPTH_COMPONENT24:b===Cn?X=i.DEPTH_COMPONENT32F:b===or&&(X=i.DEPTH_COMPONENT16),X}function y(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){const b=new WeakRef(C);n.get(C).__ref=b,g.add(b),x.register(C,b,b)}function R(C){const b=n.get(C).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function D(C){G(C.target)}function I(C){P(C.target)}function G(C){C.removeEventListener("dispose",D),R(C),q(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",I),R(C),re(C)}function H(){for(const C of g){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):G(b))}g.clear(),p.clear()}function q(C){const b=n.get(C);if(b.__webglInit===void 0)return;const X=C.source,de=u.get(X);if(de){const oe=de[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&V(C),Object.keys(de).length===0&&u.delete(X)}n.remove(C)}function V(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const X=C.source,de=u.get(X);delete de[b.__cacheKey],o.memory.textures--}function re(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&G(X),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let Me=0;Me<b.__webglFramebuffer[oe].length;Me++)i.deleteFramebuffer(b.__webglFramebuffer[oe][Me]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const de=C.textures;for(let oe=0,Me=de.length;oe<Me;oe++){const Te=n.get(de[oe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[oe])}n.remove(C)}let Z=0;function ee(){Z=0}function te(){return Z}function Re(C){Z=C}function Ge(){const C=Z;return C>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function Q(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function A(C,b){const X=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const de=C.image;if(de===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function U(C,b){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ue(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function z(C,b){const X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ue(X,C,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function L(C,b){const X=n.get(C);if(C.version>0&&X.__version!==C.version){ve(X,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}const K={[Fi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},me={[Zt]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},ae={[Ch]:i.NEVER,[eu]:i.ALWAYS,[Ph]:i.LESS,[Qf]:i.LEQUAL,[Lh]:i.EQUAL,[jf]:i.GEQUAL,[Dh]:i.GREATER,[Nh]:i.NOTEQUAL};function he(C,b){if(b.type===Cn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Ro||b.magFilter===_r||b.magFilter===Si||b.minFilter===ln||b.minFilter===Ro||b.minFilter===_r||b.minFilter===Si)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,me[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,me[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==_r&&b.minFilter!==Si||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(C,b){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),N(b));const de=b.source;let oe=u.get(de);oe===void 0&&(oe={},u.set(de,oe));const Me=Q(b);if(Me!==C.__cacheKey){oe[Me]===void 0&&(oe[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[Me].usedTimes++;const Te=oe[C.__cacheKey];Te!==void 0&&(oe[C.__cacheKey].usedTimes--,Te.usedTimes===0&&V(b)),C.__cacheKey=Me,C.__webglTexture=oe[Me].texture}return X}function J(C,b,X){return Math.floor(Math.floor(C/X)/b)}function fe(C,b,X,de){const Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,de,b.data);else{Me.sort((O,se)=>O.start-se.start);let Te=0;for(let O=1;O<Me.length;O++){const se=Me[Te],j=Me[O],be=se.start+se.count,xe=J(j.start,b.width,4),Se=J(se.start,b.width,4);j.start<=be+1&&xe===Se&&J(j.start+j.count-1,b.width,4)===xe?se.count=Math.max(se.count,j.start+j.count-se.start):(++Te,Me[Te]=j)}Me.length=Te+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,se=Me.length;O<se;O++){const j=Me[O],be=Math.floor(j.start/4),xe=Math.ceil(j.count/4),Se=be%b.width,Xe=Math.floor(be/b.width),lt=xe,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Se,Xe,lt,pe,X,de,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ue(C,b,X){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);const oe=Ce(C,b),Me=b.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+X);const Te=n.get(Me);if(Me.version!==Te.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const pe=pt.getPrimaries(pt.workingColorSpace),Ye=b.colorSpace===Mi?null:pt.getPrimaries(b.colorSpace),rt=b.colorSpace===Mi||pe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=_(b.image,!1,s.maxTextureSize);ie=Ze(b,ie);const ye=r.convert(b.format,b.colorSpace),O=r.convert(b.type);let se=w(b.internalFormat,ye,O,b.normalized,b.colorSpace,b.isVideoTexture);he(de,b);let j;const be=b.mipmaps,xe=b.isVideoTexture!==!0,Se=Te.__version===void 0||oe===!0,Xe=Me.dataReady,lt=y(b,ie);if(b.isDepthTexture)se=v(b.format===yi,b.type),Se&&(xe?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,ye,O,null));else if(b.isDataTexture)if(be.length>0){xe&&Se&&t.texStorage2D(i.TEXTURE_2D,lt,se,be[0].width,be[0].height);for(let pe=0,Ye=be.length;pe<Ye;pe++)j=be[pe],xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,j.width,j.height,ye,O,j.data):t.texImage2D(i.TEXTURE_2D,pe,se,j.width,j.height,0,ye,O,j.data);b.generateMipmaps=!1}else xe?(Se&&t.texStorage2D(i.TEXTURE_2D,lt,se,ie.width,ie.height),Xe&&fe(b,ie,ye,O)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,ye,O,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,se,be[0].width,be[0].height,ie.depth);for(let pe=0,Ye=be.length;pe<Ye;pe++)if(j=be[pe],b.format!==Xn)if(ye!==null)if(xe){if(Xe)if(b.layerUpdates.size>0){const rt=Jc(j.width,j.height,b.format,b.type);for(const Pe of b.layerUpdates){const Mt=j.data.subarray(Pe*rt/j.data.BYTES_PER_ELEMENT,(Pe+1)*rt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Pe,j.width,j.height,1,ye,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,ie.depth,ye,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,se,j.width,j.height,ie.depth,0,j.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,ie.depth,ye,O,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,se,j.width,j.height,ie.depth,0,ye,O,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&Se&&t.texStorage2D(i.TEXTURE_2D,lt,se,be[0].width,be[0].height);for(let pe=0,Ye=be.length;pe<Ye;pe++)j=be[pe],b.format!==Xn?ye!==null?xe?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,j.width,j.height,ye,j.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,se,j.width,j.height,0,j.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,j.width,j.height,ye,O,j.data):t.texImage2D(i.TEXTURE_2D,pe,se,j.width,j.height,0,ye,O,j.data)}else if(b.isDataArrayTexture)if(xe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,se,ie.width,ie.height,ie.depth),Xe)if(b.layerUpdates.size>0){const pe=Jc(ie.width,ie.height,b.format,b.type);for(const Ye of b.layerUpdates){const rt=ie.data.subarray(Ye*pe/ie.data.BYTES_PER_ELEMENT,(Ye+1)*pe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,ie.width,ie.height,1,ye,O,rt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,O,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,ye,O,ie.data);else if(b.isData3DTexture)xe?(Se&&t.texStorage3D(i.TEXTURE_3D,lt,se,ie.width,ie.height,ie.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,O,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,ye,O,ie.data);else if(b.isFramebufferTexture){if(Se)if(xe)t.texStorage2D(i.TEXTURE_2D,lt,se,ie.width,ie.height);else{let pe=ie.width,Ye=ie.height;for(let rt=0;rt<lt;rt++)t.texImage2D(i.TEXTURE_2D,rt,se,pe,Ye,0,ye,O,null),pe>>=1,Ye>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ie.parentNode!==pe){pe.appendChild(ie),p.add(b),pe.onpaint=Ye=>{const rt=Ye.changedElements;for(const Pe of p)rt.includes(Pe.image)&&(Pe.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const rt=i.RGBA,Pe=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Pe,Mt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(xe&&Se){const pe=et(be[0]);t.texStorage2D(i.TEXTURE_2D,lt,se,pe.width,pe.height)}for(let pe=0,Ye=be.length;pe<Ye;pe++)j=be[pe],xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ye,O,j):t.texImage2D(i.TEXTURE_2D,pe,se,ye,O,j);b.generateMipmaps=!1}else if(xe){if(Se){const pe=et(ie);t.texStorage2D(i.TEXTURE_2D,lt,se,pe.width,pe.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,O,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,ye,O,ie);S(b)&&b.mipmapsAutoUpdate===!0&&M(de),Te.__version=Me.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,X){if(b.image.length!==6)return;const de=Ce(C,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);const Me=n.get(oe);if(oe.version!==Me.__version||de===!0){t.activeTexture(i.TEXTURE0+X);const Te=pt.getPrimaries(pt.workingColorSpace),ne=b.colorSpace===Mi?null:pt.getPrimaries(b.colorSpace),ie=b.colorSpace===Mi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ye=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Pe=0;Pe<6;Pe++)!ye&&!O?se[Pe]=_(b.image[Pe],!0,s.maxCubemapSize):se[Pe]=O?b.image[Pe].image:b.image[Pe],se[Pe]=Ze(b,se[Pe]);const j=se[0],be=r.convert(b.format,b.colorSpace),xe=r.convert(b.type);let Se=w(b.internalFormat,be,xe,b.normalized,b.colorSpace);const Xe=b.isVideoTexture!==!0,lt=Me.__version===void 0||de===!0,pe=oe.dataReady;let Ye=y(b,j);he(i.TEXTURE_CUBE_MAP,b);let rt;if(b.isDepthTexture){if(Se=v(b.format===yi,b.type),lt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,j.width,j.height,0,be,xe,null)}else if(ye){Xe&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Se,j.width,j.height);for(let Pe=0;Pe<6;Pe++){rt=se[Pe].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){const Vt=rt[Mt];b.format!==Xn?be!==null?Xe?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,0,0,Vt.width,Vt.height,be,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,Se,Vt.width,Vt.height,0,Vt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,0,0,Vt.width,Vt.height,be,xe,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,Se,Vt.width,Vt.height,0,be,xe,Vt.data)}}}else{if(rt=b.mipmaps,Xe&&lt){rt.length>0&&Ye++;const Pe=et(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Se,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(O){Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,se[Pe].width,se[Pe].height,be,xe,se[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,se[Pe].width,se[Pe].height,0,be,xe,se[Pe].data);for(let Mt=0;Mt<rt.length;Mt++){const hi=rt[Mt].image[Pe].image;Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,0,0,hi.width,hi.height,be,xe,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,Se,hi.width,hi.height,0,be,xe,hi.data)}}else{Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,be,xe,se[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,be,xe,se[Pe]);for(let Mt=0;Mt<rt.length;Mt++){const Vt=rt[Mt];Xe?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,0,0,be,xe,Vt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,Se,be,xe,Vt.image[Pe])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Me.__version=oe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ge(C,b,X,de,oe,Me){const Te=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),ie=w(X.internalFormat,Te,ne,X.normalized,X.colorSpace),ye=n.get(b),O=n.get(X);if(O.__renderTarget=b,!ye.__hasExternalTextures){const se=Math.max(1,b.width>>Me),j=Math.max(1,b.height>>Me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Me,ie,se,j,b.depth,0,Te,ne,null):t.texImage2D(oe,Me,ie,se,j,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,O.__webglTexture,0,at(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,O.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(C,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const de=b.depthTexture,oe=de&&de.isDepthTexture?de.type:null,Me=v(b.stencilBuffer,oe),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(b),Me,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(b),Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{const de=b.textures;for(let oe=0;oe<de.length;oe++){const Me=de[oe],Te=r.convert(Me.format,Me.colorSpace),ne=r.convert(Me.type),ie=w(Me.internalFormat,Te,ne,Me.normalized,Me.colorSpace);_e(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(b),ie,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(b),ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,b,X){const de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(b.depthTexture);oe.__renderTarget=b;const Me=de?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||Me.width!==b.width||Me.height!==b.height)&&(Me.width=b.width,Me.height=b.height,b.depthTexture.needsUpdate=!0),de?L(b.depthTexture,0):A(b.depthTexture,0);const Te=oe.__webglTexture,ne=at(b),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ye=b.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Te,0);else if(b.depthTexture.format===yi)_e(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(C){const b=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=de}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)Fe(b.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],C,0):Fe(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),We(b.__webglDepthbuffer[de],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),We(b.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,b,X){const de=n.get(C);b!==void 0&&ge(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&je(C)}function Oe(C){const b=C.texture,X=n.get(C),de=n.get(b);C.addEventListener("dispose",I),N(C);const oe=C.textures,Me=C.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,o.memory.textures++),Me){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)X.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else X.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)X.__webglFramebuffer[ne]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,ie=oe.length;ne<ie;ne++){const ye=n.get(oe[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&_e(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){const ie=oe[ne];X.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);const ye=r.convert(ie.format,ie.colorSpace),O=r.convert(ie.type),se=w(ie.internalFormat,ye,O,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),j=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,se,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),We(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),he(i.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ge(X.__webglFramebuffer[ne][ie],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else ge(X.__webglFramebuffer[ne],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=oe.length;ne<ie;ne++){const ye=oe[ne],O=n.get(ye);let se=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,O.__webglTexture),he(se,ye),ge(X.__webglFramebuffer,C,ye,i.COLOR_ATTACHMENT0+ne,se,0),S(ye)&&M(se)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),he(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)ge(X.__webglFramebuffer[ie],C,b,i.COLOR_ATTACHMENT0,ne,ie);else ge(X.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ne,0);S(b)?M(ne):b.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&je(C)}function F(C){const b=C.textures;for(let X=0,de=b.length;X<de;X++){const oe=b[X];if(S(oe)&&oe.mipmapsAutoUpdate===!0){const Me=T(C),Te=n.get(oe).__webglTexture;t.bindTexture(Me,Te),M(Me),t.unbindTexture()}}}const st=[];function tt(C){if(C.samples>0){if(_e(C)===!1){const b=C.textures,X=C.width,de=C.height;let oe=i.COLOR_BUFFER_BIT;const Me=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),ne=b.length>1;if(ne)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);const O=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,X,de,0,0,X,de,oe,i.NEAREST),c===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&st.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);const O=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function _e(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(C){const b=o.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Ze(C,b){const X=C.colorSpace,de=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==io&&X!==Mi&&(pt.getTransfer(X)===St?(de!==Xn||oe!==hn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",X)),b}function et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ge,this.resetTextureUnits=ee,this.getTextureUnits=te,this.setTextureUnits=Re,this.setTexture2D=A,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=le,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=H}function $x(i,e){function t(n,s=Mi){let r;const o=pt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qf)return i.BYTE;if(n===Yf)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===Kf)return i.RGB;if(n===Xn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===Kr||n===Qr)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da||n===Na||n===Ia||n===to||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===za||n===Ba||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ka||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===el||n===no||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`;class jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:Kx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends Gi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,p=null,d=null,u=null,g=null;const x=typeof XRWebGLBinding<"u",m=new jx,h={},_=t.getContextAttributes();let S=null,M=null;const T=[],w=[],v=new ce;let y=null,N=null;const R=new Rn;R.viewport=new At;const D=new Rn;D.viewport=new At;const I=[R,D],G=new up;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let A=T[Q];return A===void 0&&(A=new Uo,T[Q]=A),A.getTargetRaySpace()},this.getControllerGrip=function(Q){let A=T[Q];return A===void 0&&(A=new Uo,T[Q]=A),A.getGripSpace()},this.getHand=function(Q){let A=T[Q];return A===void 0&&(A=new Uo,T[Q]=A),A.getHandSpace()};function q(Q){const A=w.indexOf(Q.inputSource);if(A===-1)return;const U=T[A];U!==void 0&&(U.update(Q.inputSource,Q.frame,l||o),U.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<T.length;Q++){const A=w[Q];A!==null&&(w[Q]=null,T[Q].disconnect(A))}P=null,H=null,m.reset();for(const Q in h)delete h[Q];if(e.setRenderTarget(S),u=null,d=null,p=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),N!==null){const Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",re),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,z=null,L=null;_.depth&&(L=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=_.stencil?yi:bi,z=_.stencil?gs:Yn);const K={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(K),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:Xn,type:hn,depthTexture:new xs(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const U={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,U),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Dn(u.framebufferWidth,u.framebufferHeight,{format:Xn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Q){for(let A=0;A<Q.removed.length;A++){const U=Q.removed[A],z=w.indexOf(U);z>=0&&(w[z]=null,T[z].disconnect(U))}for(let A=0;A<Q.added.length;A++){const U=Q.added[A];let z=w.indexOf(U);if(z===-1){for(let K=0;K<T.length;K++)if(K>=w.length){w.push(U),z=K;break}else if(w[K]===null){w[K]=U,z=K;break}if(z===-1)break}const L=T[z];L&&L.connect(U)}}function Z(Q,A){A===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(A.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let A=Q.near,U=Q.far;m.texture!==null&&(m.depthNear>0&&(A=m.depthNear),m.depthFar>0&&(U=m.depthFar)),G.near=D.near=R.near=A,G.far=D.far=R.far=U,(P!==G.near||H!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,H=G.far),G.layers.mask=Q.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;const z=Q.parent,L=G.cameras;Z(G,z);for(let K=0;K<L.length;K++)Z(L[K],z);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),ee(Q,G,z)};function ee(Q,A,U){U===null?Q.matrix.copy(A.matrixWorld):(Q.matrix.copy(U.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(A.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(A.projectionMatrix),Q.projectionMatrixInverse.copy(A.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=lr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Q){return h[Q]};let te=null;function Re(Q,A){if(f=A.getViewerPose(l||o),g=A,f!==null){const U=f.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let z=!1;U.length!==G.cameras.length&&(G.cameras.length=0,z=!0);for(let ae=0;ae<U.length;ae++){const he=U[ae];let Ce=null;if(u!==null)Ce=u.getViewport(he);else{const fe=p.getViewSubImage(d,he);Ce=fe.viewport,ae===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let J=I[ae];J===void 0&&(J=new Rn,J.layers.enable(ae),J.viewport=new At,I[ae]=J),J.matrix.fromArray(he.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(he.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ae===0&&(G.matrix.copy(J.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),z===!0&&G.cameras.push(J)}const L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();const ae=p.getDepthInformation(U[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(L&&L.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let ae=0;ae<U.length;ae++){const he=U[ae].camera;if(he){let Ce=h[he];Ce||(Ce=new mu,h[he]=Ce);const J=p.getCameraImage(he);Ce.sourceTexture=J}}}}for(let U=0;U<T.length;U++){const z=w[U],L=T[U];z!==null&&L!==void 0&&L.update(z,A,l||o)}te&&te(Q,A),A.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:A}),g=null}const Ge=new Pu;Ge.setAnimationLoop(Re),this.setAnimationLoop=function(Q){te=Q},this.dispose=function(){}}}const t_=new gt,ku=new nt;ku.set(-1,0,0,0,1,0,0,0,1);function n_(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,wu(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),p(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&u(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,_,S):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===on&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===on&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=e.get(h),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ku),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,_,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=S*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function p(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function u(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){const _=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={};function o(_,S){const M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));const T=S.program;n.updateUBOMapping(_,T);const w=e.render.frame;r[_.id]!==w&&(l(_),r[_.id]=w)}function c(_){const S=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){const S=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,v=M.length;w<v;w++){const y=M[w];if(Array.isArray(y))for(let N=0,R=y.length;N<R;N++)f(y[N],w,N,T);else f(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,M,T){if(d(_,S,M,T)===!0){const w=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let N=0;N<v.length;N++){const R=v[N],D=x(R,!0);p(R,_.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function p(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function d(_,S,M,T){const w=_.value,v=S+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);const y=T[v];let N=!1;for(let R=0;R<w.length;R++)u(w[R],y,R)===!0&&(N=!0);return N}return u(w,T,v)}function u(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const T=S[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){const S=_.uniforms;let M=0;const T=16;for(let v=0,y=S.length;v<y;v++){const N=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,D=N.length;R<D;R++){const I=N[R],G=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(S[v])||Array.isArray(I.value);let H=M;for(let V=0,re=G.length;V<re;V++){const Z=G[V],ee=x(Z,P),te=M%T,Re=te%ee.boundary,Ge=te+Re;M+=Re,Ge!==0&&T-Ge<ee.storage&&(M+=T-Ge),V===0&&(H=M),M+=ee.storage}const q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((M-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}const w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function x(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:h}}const s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function r_(){return zn===null&&(zn=new hu(s_,16,16,Oi,Nn),zn.name="DFG_LUT",zn.minFilter=ln,zn.magFilter=ln,zn.wrapS=ri,zn.wrapT=ri,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class o_{constructor(e={}){const{canvas:t=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const x=u,m=new Set([El,bl,yl]),h=new Set([hn,Yn,or,gs,vl,Ml]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const v=[],y=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,I=null,G=null,P=null,H=null;this._outputColorSpace=rn;let q=0,V=0,re=null,Z=-1,ee=null;const te=new At,Re=new At;let Ge=null;const Q=new Ue(0);let A=0,U=t.width,z=t.height,L=1,K=null,me=null;const ae=new At(0,0,U,z),he=new At(0,0,U,z);let Ce=!1;const J=new cr,fe=new Dl;let ue=!1,ve=!1;const ge=new gt,We=new B,Fe=new At,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Oe(){return re===null?L:1}let F=n;function st(E,k){return t.getContext(E,k)}let tt,at,_e,Ct,Ze,et,C,b,X,de,oe,Me,Te,ne,ie,ye,O,se,j,be,xe,Se,Xe;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ml}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),F===null){const k="webgl2";if(F=st(k,E),F===null)throw st(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),mt("WebGLRenderer: "+E.message),E}function lt(){tt=new cg(F),tt.init(),xe=new $x(F,tt),at=new Qm(F,tt,e,xe),_e=new Zx(F,tt),at.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),G=F.createFramebuffer(),P=F.createFramebuffer(),H=F.createFramebuffer(),Ct=new hg(F),Ze=new Ix,et=new Jx(F,tt,_e,Ze,at,xe,Ct),C=new lg(R),b=new pp(F),Se=new $m(F,b),X=new fg(F,b,Ct,Se),de=new pg(F,X,b,Se,Ct),se=new dg(F,at,et),ie=new jm(Ze),oe=new Nx(R,C,tt,at,Se,ie),Me=new n_(R,Ze),Te=new Fx,ne=new Hx(tt),O=new Jm(R,C,_e,de,g,c),ye=new Yx(R,de,at),Xe=new i_(F,Ct,at,_e),j=new Km(F,tt,Ct),be=new ug(F,tt,Ct),Ct.programs=oe.programs,R.capabilities=at,R.extensions=tt,R.properties=Ze,R.renderLists=Te,R.shadowMap=ye,R.state=_e,R.info=Ct}x!==hn&&(N=new gg(x,t.width,t.height,a,s,r));const pe=new e_(R,F);this.xr=pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(E){E!==void 0&&(L=E,this.setSize(U,z,!1))},this.getSize=function(E){return E.set(U,z)},this.setSize=function(E,k,$=!0){if(pe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,z=k,t.width=Math.floor(E*L),t.height=Math.floor(k*L),$===!0&&(t.style.width=E+"px",t.style.height=k+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(U*L,z*L).floor()},this.setDrawingBufferSize=function(E,k,$){U=E,z=k,L=$,t.width=Math.floor(E*$),t.height=Math.floor(k*$),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x===hn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,k,$,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,k,$,W),_e.viewport(te.copy(ae).multiplyScalar(Oe()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,k,$,W){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,k,$,W),_e.scissor(Re.copy(he).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){_e.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,$=!0){let W=0;if(E){let Y=!1;if(re!==null){const Ae=re.texture.format;Y=m.has(Ae)}if(Y){const Ae=re.texture.type,ze=h.has(Ae),we=O.getClearColor(),De=O.getClearAlpha(),He=we.r,it=we.g,ut=we.b;ze?(_[0]=He,_[1]=it,_[2]=ut,_[3]=De,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=He,S[1]=it,S[2]=ut,S[3]=De,F.clearBufferiv(F.COLOR,0,S))}else W|=F.COLOR_BUFFER_BIT}k&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),O.dispose(),Te.dispose(),ne.dispose(),et.dispose(),Ze.dispose(),C.dispose(),de.dispose(),X.dispose(),Se.dispose(),Xe.dispose(),oe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ql),pe.removeEventListener("sessionend",jl),wi.stop()};function Ye(E){E.preventDefault(),oo("WebGLRenderer: Context Lost."),D=!0}function rt(){oo("WebGLRenderer: Context Restored."),D=!1;const E=Ct.autoReset,k=ye.enabled,$=ye.autoUpdate,W=ye.needsUpdate,Y=ye.type;lt(),Ct.autoReset=E,ye.enabled=k,ye.autoUpdate=$,ye.needsUpdate=W,ye.type=Y}function Pe(E){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){const k=E.target;k.removeEventListener("dispose",Mt),Vt(k)}function Vt(E){hi(E),Ze.remove(E)}function hi(E){const k=Ze.get(E).programs;k!==void 0&&(k.forEach(function($){oe.releaseProgram($)}),E.isShaderMaterial&&oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,$,W,Y,Ae){k===null&&(k=je);const ze=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,we=th(E,k,$,W,Y);_e.setMaterial(W,ze);let De=$.index,He=1;if(W.wireframe===!0){if(De=X.getWireframeAttribute($),De===void 0)return;He=2}const it=$.drawRange,ut=$.attributes.position;let Be=it.start*He,ht=(it.start+it.count)*He;Ae!==null&&(Be=Math.max(Be,Ae.start*He),ht=Math.min(ht,(Ae.start+Ae.count)*He)),De!==null?(Be=Math.max(Be,0),ht=Math.min(ht,De.count)):ut!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,ut.count));const Ot=ht-Be;if(Ot<0||Ot===1/0)return;Se.setup(Y,W,we,$,De);let Tt,Et=j;if(De!==null&&(Tt=b.get(De),Et=be,Et.setIndex(Tt)),Y.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Oe()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(Y.isLine){let Jt=W.linewidth;Jt===void 0&&(Jt=1),_e.setLineWidth(Jt*Oe()),Y.isLineSegments?Et.setMode(F.LINES):Y.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else Y.isPoints?Et.setMode(F.POINTS):Y.isSprite&&Et.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Jt=Y._multiDrawStarts,ke=Y._multiDrawCounts,en=Y._multiDrawCount,vt=De?b.get(De).bytesPerElement:1,Ti=Ze.get(W).currentProgram.getUniforms();for(let $t=0;$t<en;$t++)Ti.setValue(F,"_gl_DrawID",$t),Et.render(Jt[$t]/vt,ke[$t])}else if(Y.isInstancedMesh)Et.renderInstances(Be,Ot,Y.count);else if($.isInstancedBufferGeometry){const Jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,Jt);Et.renderInstances(Be,Ot,ke)}else Et.render(Be,Ot)};function Kl(E,k,$,W){I!==null&&E.isNodeMaterial&&I.setObject(W,E),ue===!0&&ie.setState(E,$,!1),E.transparent===!0&&E.side===Dt&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,Ps(E,k,W),E.side=Ui,E.needsUpdate=!0,Ps(E,k,W),E.side=Dt):Ps(E,k,W)}this.compile=function(E,k,$=null){$===null&&($=E),I!==null&&I.renderStart(E,k,$),w=ne.get($),w.init(k),y.push(w),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==$&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),ve=this.localClippingEnabled,ue=ie.init(this.clippingPlanes,ve),ue===!0&&ie.setGlobalState(this.clippingPlanes,k),I!==null&&ye.render(w.state.shadowsArray,$,k);const W=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){const we=Ae[ze];Kl(we,$,k,Y),W.add(we)}else Kl(Ae,$,k,Y),W.add(Ae)}),w=y.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(E,k,$=null){const W=this.compile(E,k,$);return new Promise(Y=>{function Ae(){if(W.forEach(function(ze){const De=Ze.get(ze).currentProgram;(De===void 0||De.isReady())&&W.delete(ze)}),W.size===0){Y(E);return}setTimeout(Ae,10)}tt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Eo=null;function ju(E){Eo&&Eo(E)}function Ql(){wi.stop()}function jl(){wi.start()}const wi=new Pu;wi.setAnimationLoop(ju),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(E){Eo=E,pe.setAnimationLoop(E),E===null?wi.stop():wi.start()},pe.addEventListener("sessionstart",Ql),pe.addEventListener("sessionend",jl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,k);const $=pe.enabled===!0&&pe.isPresenting===!0,W=N!==null&&(re===null||$)&&N.begin(R,re);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,re),w=ne.get(E,y.length),w.init(k),w.state.textureUnits=et.getTextureUnits(),y.push(w),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?fe.setFromArrayCamera(k):J.setFromProjectionMatrix(ge,Pn,k.reversedDepth),ve=this.localClippingEnabled,ue=ie.init(this.clippingPlanes,ve),T=Te.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const ze=R.xr.getDepthSensingMesh();ze!==null&&wo(ze,k,-1/0,R.sortObjects)}wo(E,k,0,R.sortObjects),T.finish(),I!==null&&I.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(K,me),le=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,le&&O.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ie.beginShadows();const Y=w.state.shadowsArray;if(ye.render(Y,E,k),ue===!0&&ie.endShadows(),(W&&N.hasRenderPass())===!1){const ze=T.opaque,we=T.transmissive;if(w.setupLights(),k.isArrayCamera){const De=k.cameras;if(we.length>0)for(let He=0,it=De.length;He<it;He++){const ut=De[He];tc(ze,we,E,ut)}le&&O.render(E);for(let He=0,it=De.length;He<it;He++){const ut=De[He];ec(T,E,ut,ut.viewport)}}else we.length>0&&tc(ze,we,E,k),le&&O.render(E),ec(T,E,k)}re!==null&&V===0&&(et.updateMultisampleRenderTarget(re),et.updateRenderTargetMipmap(re)),W&&N.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),Se.resetDefaultState(),Z=-1,ee=null,y.pop(),y.length>0?(w=y[y.length-1],et.setTextureUnits(w.state.textureUnits),ue===!0&&ie.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function wo(E,k,$,W){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const ze=k.isArrayCamera?fe:J;if(!E.frustumCulled||E.intersectsFrustum(ze)){W&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);const we=de.update(E),De=E.material;De.visible&&T.push(E,we,De,$,Fe.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const ze=k.isArrayCamera?fe:J;if(!E.frustumCulled||E.intersectsFrustum(ze)){const we=de.update(E),De=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Fe.copy(we.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(De)){const He=we.groups;for(let it=0,ut=He.length;it<ut;it++){const Be=He[it],ht=De[Be.materialIndex];ht&&ht.visible&&T.push(E,we,ht,$,Fe.z,Be,k)}}else De.visible&&T.push(E,we,De,$,Fe.z,null,k)}}}const Ae=E.children;for(let ze=0,we=Ae.length;ze<we;ze++)wo(Ae[ze],k,$,W)}function ec(E,k,$,W){const{opaque:Y,transmissive:Ae,transparent:ze}=E;w.setupLightsView($),ue===!0&&ie.setGlobalState(R.clippingPlanes,$),W&&_e.viewport(te.copy(W)),Y.length>0&&gr(Y,k,$),Ae.length>0&&gr(Ae,k,$),ze.length>0&&gr(ze,k,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function tc(E,k,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){const Be=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Dn(1,1,{generateMipmaps:!0,type:Be?Nn:hn,minFilter:Si,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ae=w.state.transmissionRenderTarget[W.id],ze=W.viewport||te;Ae.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);const we=R.getRenderTarget(),De=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(Q),A=R.getClearAlpha(),A<1&&R.setClearColor(16777215,.5),R.clear(),le&&O.render($);const it=R.toneMapping;R.toneMapping=li;const ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ue===!0&&ie.setGlobalState(R.clippingPlanes,W),gr(E,$,W),et.updateMultisampleRenderTarget(Ae),et.updateRenderTargetMipmap(Ae),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,Ot=k.length;ht<Ot;ht++){const Tt=k[ht],{object:Et,geometry:Jt,material:ke,group:en}=Tt;if(ke.side===Dt&&Et.layers.test(W.layers)){const vt=ke.side;ke.side=on,ke.needsUpdate=!0,nc(Et,$,W,Jt,ke,en),ke.side=vt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(et.updateMultisampleRenderTarget(Ae),et.updateRenderTargetMipmap(Ae))}R.setRenderTarget(we,De,He),R.setClearColor(Q,A),ut!==void 0&&(W.viewport=ut),R.toneMapping=it}function gr(E,k,$){const W=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Ae=E.length;Y<Ae;Y++){const ze=E[Y],{object:we,geometry:De,group:He}=ze;let it=ze.material;it.allowOverride===!0&&W!==null&&(it=W),we.layers.test($.layers)&&nc(we,k,$,De,it,He)}}function nc(E,k,$,W,Y,Ae){I!==null&&Y.isNodeMaterial&&I.setObject(E,Y),E.onBeforeRender(R,k,$,W,Y,Ae),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,k,$,W,E,Ae),Y.transparent===!0&&Y.side===Dt&&Y.forceSinglePass===!1?(Y.side=on,Y.needsUpdate=!0,R.renderBufferDirect($,k,W,Y,E,Ae),Y.side=Ui,Y.needsUpdate=!0,R.renderBufferDirect($,k,W,Y,E,Ae),Y.side=Dt):R.renderBufferDirect($,k,W,Y,E,Ae),E.onAfterRender(R,k,$,W,Y,Ae)}function ic(E){let k=0;for(const $ of E)$.texture!==null&&k++;return k}function Ps(E,k,$){k.isScene!==!0&&(k=je);const W=Ze.get(E),Y=w.state.lights,Ae=w.state.shadowsArray,ze=Y.state.version,we=oe.getParameters(E,Y.state,Ae,k,$,w.state.lightProbeGridArray),De=oe.getProgramCacheKey(we);let He=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;const it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=C.get(E.envMap||W.environment,it),W.envMapRotation=W.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Mt),He=new Map,W.programs=He,W.programVariants=new Map);let ut=He.get(De);if(ut!==void 0){if(W.currentProgram===ut&&W.lightsStateVersion===ze)return rc(E,we),ut}else we.uniforms=oe.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,$,we),E.onBeforeCompile(we,R),ut=oe.acquireProgram(we,De),He.set(De,ut),W.uniforms=we.uniforms;const Be=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=ie.uniform),rc(E,we),W.needsLights=ih(E),W.lightsStateVersion=ze,W.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.lightProbe.value=Y.state.probe,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=ic(w.state.lightProbeGridArray),W.currentProgram=ut,W.uniformsList=null,ut}function eh(E,k,$,W,Y){const Ae=Ze.get(E),ze=Ae.currentProgram.id+","+W+","+Y;let we=Ae.programVariants.get(ze);return we===void 0?(we=Ps(E,k,$),Ae.programVariants.set(ze,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=W,Ae.toneMapping=Y),we}function sc(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function rc(E,k){const $=Ze.get(E);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function th(E,k,$,W,Y){k.isScene!==!0&&(k=je),et.resetTextureUnits();const Ae=k.fog,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,we=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:pt.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,He=C.get(W.envMap||ze,De),it=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ut=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Ot=!!$.morphAttributes.color;let Tt=li;W.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=R.toneMapping);const Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Jt=Et!==void 0?Et.length:0,ke=Ze.get(W),en=w.state.lights;if(ue===!0&&(ve===!0||E!==ee)){const Nt=E===ee&&W.id===Z;ie.setState(W,E,Nt)}let vt=!1,Ti=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==en.state.version||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==He||W.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==it||ke.vertexTangents!==ut||ke.morphTargets!==Be||ke.morphNormals!==ht||ke.morphColors!==Ot||ke.morphTargetsCount!==Jt||ke.numLightProbeGrids!==ic(w.state.lightProbeGridArray)?vt=!0:(ke.outputColorSpace!==we||ke.toneMapping!==Tt)&&(Ti=!0):(vt=!0,ke.__version=W.version);let $t=ke.currentProgram;(vt===!0||Ti===!0)&&($t=Ti===!0?eh(W,k,Y,we,Tt):Ps(W,k,Y),I&&W.isNodeMaterial&&I.onUpdateProgram(W,$t,ke));let xr=!1,di=!1,Ai=!1;const xt=$t.getUniforms(),Yt=ke.uniforms;if(_e.useProgram($t.program)&&(xr=!0,di=!0,Ai=!0),W.id!==Z&&(Z=W.id,di=!0),xr||ee!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",E.projectionMatrix),xt.setValue(F,"viewMatrix",E.matrixWorldInverse);const Wt=xt.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,We.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,di=!0,Ai=!0)}if(ke.needsLights&&(en.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",en.state.sunShadowMap,et),en.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,et),en.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",en.state.spotShadowMap,et),en.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",en.state.pointShadowMap,et)),Y.isSkinnedMesh){xt.setOptional(F,Y,"bindMatrix"),xt.setOptional(F,Y,"bindMatrixInverse");const Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),xt.setValue(F,"boneTexture",Nt.boneTexture,et))}Y.isBatchedMesh&&(xt.setOptional(F,Y,"batchingTexture"),xt.setValue(F,"batchingTexture",Y._matricesTexture,et),xt.setOptional(F,Y,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",Y._indirectTexture,et),xt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",Y._colorsTexture,et));const En=$.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&se.update(Y,$,$t),(di||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,xt.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=r_()),di){if(xt.setValue(F,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&nh(Yt,Ai),Ae&&W.fog===!0&&Me.refreshFogUniforms(Yt,Ae),Me.refreshMaterialUniforms(Yt,W,L,z,w.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Nt=M;let Wt=0;for(const Qn of w.state.lightProbeGridArray)Qn.texture!==null&&(Nt.textures[Wt]=Qn.texture,Nt.min[Wt]=Qn.boundingBox.min,Nt.max[Wt]=Qn.boundingBox.max,Nt.resolution[Wt]=Qn.resolution,Wt++);for(const Qn in Nt)Nt[Qn].length=Wt;Yt.probesSH.value=Nt.textures,Yt.probesMin.value=Nt.min,Yt.probesMax.value=Nt.max,Yt.probesResolution.value=Nt.resolution}jr.upload(F,sc(ke),Yt,et)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(jr.upload(F,sc(ke),Yt,et),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xt.setValue(F,"center",Y.center),xt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),xt.setValue(F,"normalMatrix",Y.normalMatrix),xt.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){const Nt=W.uniformsGroups;for(let Wt=0,Qn=Nt.length;Wt<Qn;Wt++){const ac=Nt[Wt];Xe.update(ac,$t),Xe.bind(ac,$t)}}return $t}function nh(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function ih(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(E,k,$){const W=Ze.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ze.get(E.texture).__webglTexture=k,Ze.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const $=Ze.get(E);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,$=0){re=E,q=k,V=$;let W=null,Y=!1,Ae=!1;if(E){const we=Ze.get(E);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,we.__webglFramebuffer),te.copy(E.viewport),Re.copy(E.scissor),Ge=E.scissorTest,_e.viewport(te),_e.scissor(Re),_e.setScissorTest(Ge),Z=-1;return}else if(we.__webglFramebuffer===void 0)et.setupRenderTarget(E);else if(we.__hasExternalTextures)et.rebindTextures(E,Ze.get(E.texture).__webglTexture,Ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const it=E.depthTexture;if(we.__boundDepthTexture!==it){if(it!==null&&Ze.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);const He=Ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[k])?W=He[k][$]:W=He[k],Y=!0):E.samples>0&&et.useMultisampledRTT(E)===!1?W=Ze.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[$]:W=He,te.copy(E.viewport),Re.copy(E.scissor),Ge=E.scissorTest}else te.copy(ae).multiplyScalar(L).floor(),Re.copy(he).multiplyScalar(L).floor(),Ge=Ce;if($!==0&&(W=G),_e.bindFramebuffer(F.FRAMEBUFFER,W)&&_e.drawBuffers(E,W),_e.viewport(te),_e.scissor(Re),_e.setScissorTest(Ge),Y){const we=Ze.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,we.__webglTexture,$)}else if(Ae){const we=k;for(let De=0;De<E.textures.length;De++){const He=Ze.get(E.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,He.__webglTexture,$,we)}}else if(E!==null&&$!==0){const we=Ze.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,$)}Z=-1};function oc(E){const k=Ze.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=at.textureFormatReadable(E.format),k.__typeReadable=at.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,$,W,Y,Ae,ze,we=0){if(!(E&&E.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze],Array.isArray(De)&&(De=De[0])),De){_e.bindFramebuffer(F.FRAMEBUFFER,De);try{const He=E.textures[we],it=He.format,ut=He.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);const Be=oc(He);if(Be.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-W&&$>=0&&$<=E.height-Y&&F.readPixels(k,$,W,Y,xe.convert(it),xe.convert(ut),Ae)}finally{const He=re!==null?Ze.get(re).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,k,$,W,Y,Ae,ze,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze],Array.isArray(De)&&(De=De[0])),De)if(k>=0&&k<=E.width-W&&$>=0&&$<=E.height-Y){_e.bindFramebuffer(F.FRAMEBUFFER,De);const He=E.textures[we],it=He.format,ut=He.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);const Be=oc(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,Ae.byteLength,F.STREAM_READ),F.readPixels(k,$,W,Y,xe.convert(it),xe.convert(ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ot=re!==null?Ze.get(re).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Ot);const Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Fh(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ae),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(Tt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,$=0){const W=Math.pow(2,-$),Y=Math.floor(E.image.width*W),Ae=Math.floor(E.image.height*W),ze=k!==null?k.x:0,we=k!==null?k.y:0;et.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,ze,we,Y,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(E,k,$=null,W=null,Y=0,Ae=0){let ze,we,De,He,it,ut,Be,ht,Ot;const Tt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if($!==null)ze=$.max.x-$.min.x,we=$.max.y-$.min.y,De=$.isBox3?$.max.z-$.min.z:1,He=$.min.x,it=$.min.y,ut=$.isBox3?$.min.z:0;else{const xt=Math.pow(2,-Y);ze=Math.floor(Tt.width*xt),we=Math.floor(Tt.height*xt),E.isDataArrayTexture?De=Tt.depth:E.isData3DTexture?De=Math.floor(Tt.depth*xt):De=1,He=0,it=0,ut=0}W!==null?(Be=W.x,ht=W.y,Ot=W.z):(Be=0,ht=0,Ot=0);const Et=xe.convert(k.format),Jt=xe.convert(k.type);let ke;k.isData3DTexture?(et.setTexture3D(k,0),ke=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(et.setTexture2DArray(k,0),ke=F.TEXTURE_2D_ARRAY):(et.setTexture2D(k,0),ke=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const en=_e.getParameter(F.UNPACK_ROW_LENGTH),vt=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),Ti=_e.getParameter(F.UNPACK_SKIP_PIXELS),$t=_e.getParameter(F.UNPACK_SKIP_ROWS),xr=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,He),_e.pixelStorei(F.UNPACK_SKIP_ROWS,it),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,ut);const di=E.isDataArrayTexture||E.isData3DTexture,Ai=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const xt=Ze.get(E),Yt=Ze.get(k),En=Ze.get(xt.__renderTarget),Nt=Ze.get(Yt.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Wt=0;Wt<De;Wt++)di&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(E).__webglTexture,Y,ut+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.get(k).__webglTexture,Ae,Ot+Wt)),F.blitFramebuffer(He,it,He+ze,it+we,Be,ht,Be+ze,ht+we,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ze.has(E)){const xt=Ze.get(E),Yt=Ze.get(k);_e.bindFramebuffer(F.READ_FRAMEBUFFER,P),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let En=0;En<De;En++)di?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,Y,ut+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,Y),Ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,Ae,Ot+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,Ae),Y!==0?F.blitFramebuffer(He,it,He+ze,it+we,Be,ht,Be+ze,ht+we,F.COLOR_BUFFER_BIT,F.NEAREST):Ai?F.copyTexSubImage3D(ke,Ae,Be,ht,Ot+En,He,it,ze,we):F.copyTexSubImage2D(ke,Ae,Be,ht,He,it,ze,we);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ai?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(ke,Ae,Be,ht,Ot,ze,we,De,Et,Jt,Tt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,Ae,Be,ht,Ot,ze,we,De,Et,Tt.data):F.texSubImage3D(ke,Ae,Be,ht,Ot,ze,we,De,Et,Jt,Tt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ae,Be,ht,ze,we,Et,Jt,Tt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ae,Be,ht,Tt.width,Tt.height,Et,Tt.data):F.texSubImage2D(F.TEXTURE_2D,Ae,Be,ht,ze,we,Et,Jt,Tt);_e.pixelStorei(F.UNPACK_ROW_LENGTH,en),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ti),_e.pixelStorei(F.UNPACK_SKIP_ROWS,$t),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,xr),Ae===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(E){Ze.get(E).__webglFramebuffer===void 0&&et.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?et.setTextureCube(E,0):E.isData3DTexture?et.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?et.setTexture2DArray(E,0):et.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){q=0,V=0,re=null,_e.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}function a_(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Rt;c.morphTargetsRelative=a;let l=0;for(let f=0;f<i.length;++f){const p=i[f];let d=0,u=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,f),l+=g}}if(t){let f=0;const p=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+f);f+=i[d].attributes.position.count}c.setIndex(p)}for(const f in r){const p=_f(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,p)}for(const f in o){const p=o[f][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<p;++d){const u=[];for(let x=0;x<o[f].length;++x)u.push(o[f][x][d]);const g=_f(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}}return c}function _f(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const f=i[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Sn(o,t,n);let c=0;for(let l=0;l<i.length;++l){const f=i[l];if(f.isInterleavedBufferAttribute){const p=c/t;for(let d=0,u=f.count;d<u;d++)for(let g=0;g<t;g++){const x=f.getComponent(d,g);a.setComponent(d+p,g,x)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(a.gpuType=s),a}const Ee=B,ft=Math.PI,_t=ft*2,{clamp:Lt,lerp:yn,smoothstep:qt,damp:qn}=Ii;let ia=90817;function qe(){return ia=ia*16807%2147483647,ia/2147483647}const Ie=(i,e)=>i+qe()*(e-i),Bi=new Ee(-9,7.4,-5.2).normalize(),vf=new Ee(Bi.x,0,Bi.z).normalize(),Mf=i=>i.toFixed(4),vo=`
vec3 mistColor(vec3 d){
  float s=max(0.,dot(normalize(vec3(d.x,0.,d.z)+1e-5),vec3(${Mf(vf.x)},0.,${Mf(vf.z)})));
  return mix(vec3(.54,.78,.87),vec3(1.06,.83,.64),pow(s,1.7)*.92);
}
`,Bl=`
float hash21(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.53+noise(p*2.03+7.)*.27+noise(p*4.1+3.)*.14+noise(p*8.3)*.06;}
`,Ms=ot;Ms.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogW;
#endif`;Ms.fog_vertex=`#ifdef USE_FOG
vFogW=transpose(mat3(viewMatrix))*mvPosition.xyz+cameraPosition;
#endif`;Ms.fog_pars_fragment=`#ifdef USE_FOG
uniform float fogNear;uniform float fogFar;uniform vec3 fogColor;varying vec3 vFogW;
`+vo+`
#endif`;Ms.fog_fragment="";Ms.tonemapping_fragment=`#ifdef USE_FOG
  {
    vec3 away=vFogW-cameraPosition;
    float reach=max(0.,length(away)-fogNear)/fogFar;
    float low=exp(-max(0.,vFogW.y)*.42);
    float veil=1.-exp(-reach*(.32+1.5*low));
    veil=max(veil,.3*exp(-max(0.,vFogW.y)*2.1));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,mistColor(away),veil);
  }
  #endif
  `+Ms.tonemapping_fragment;function Kn(i,e,t,n=!0){const s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);const r=new Nl(s);return n&&(r.colorSpace=rn),r.wrapS=r.wrapT=Fi,r.anisotropy=8,r}const sa=new Map;function $e(i,e=.72,t){if(i.isMaterial)return i;const n=i+"/"+e;return sa.has(n)||sa.set(n,new wt({color:i,roughness:e,...t})),sa.get(n)}function Je(i,e=0,t=0,n=0){const s=new dn;return s.position.set(e,t,n),i?.add(s),s}function Ne(i,e,t,n=0,s=0,r=0){const o=new dt(e,$e(t));return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i?.add(o),o}const l_=[[.05,new It(1,10,7)],[.2,new It(1,18,12)],[9,new It(1,30,20)]];function Ve(i,e,t,n,s,r,o=r,a=r){const c=Ne(i,l_.find(l=>Math.max(r,o,a)<=l[0])[1],e,t,n,s);return c.scale.set(r,o,a),c}const c_=new Ee(0,1,0);function bt(i,e,t,n,s,r=s,o=10){const a=new Ee(...t),c=new Ee(...n).sub(a),l=Ne(i,new yt(r,s,c.length(),o),e);return l.position.copy(a).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(c_,c.normalize()),l}function Jn(i,e,t,n,s=14,r=6){const o=new Un(t.map(a=>a.isVector3?a:new Ee(...a)));return Ne(i,new Zn(o,s,n,r),e)}function Mn(i,e,t,n=.03,s=3){const r=new ui(i,e,t,s*2,s*2,s*2),o=r.attributes.position,a=new Ee(i/2-n,e/2-n,t/2-n),c=new Ee,l=new Ee;for(let f=0;f<o.count;f++){c.fromBufferAttribute(o,f);for(const p of"xyz"){const d=a[p]+n,u=c[p]/d;c[p]=Math.sign(u)*(Math.abs(u)>.99?d:Math.abs(u)<.01?0:a[p]+n*.45)}l.copy(c).clamp(a.clone().negate(),a),c.sub(l),c.lengthSq()>0&&c.setLength(n),c.add(l),o.setXYZ(f,c.x,c.y,c.z)}return r.computeVertexNormals(),r}function Bt(i,e,t,n,s,r,o,a,c=.02){return Ne(i,Mn(r,o,a,Math.min(c,r/2.1,o/2.1,a/2.1)),e,t,n,s)}const kl=(i={})=>new wt({vertexColors:!0,roughness:.8,...i}),ra=new Map;function Ft(i){i.updateWorldMatrix(!0,!0);const e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.visible)return;const s=n.material,r=!s.map&&!s.transparent&&!s.vertexColors&&!s.bumpMap&&!s.emissive?.getHex()&&s.isMeshStandardMaterial;let o=s;if(r){const l=Math.round(s.roughness*5)+"/"+(s.metalness>.3);ra.has(l)||ra.set(l,kl({roughness:Math.round(s.roughness*5)/5,metalness:s.metalness>.3?.6:0})),o=ra.get(l)}let a=n.geometry.clone();a.index||a.setIndex([...Array(a.attributes.position.count).keys()]),a.applyMatrix4(new gt().multiplyMatrices(e,n.matrixWorld));for(const l of Object.keys(a.attributes))["position","normal",r?"":"uv",o.vertexColors&&!r?"color":""].includes(l)||a.deleteAttribute(l);if(r){const l=a.attributes.position.count,f=new Float32Array(l*3);for(let p=0;p<l;p++)s.color.toArray(f,p*3);a.setAttribute("color",new Sn(f,3))}const c=o.uuid+n.castShadow+n.receiveShadow;t.has(c)||t.set(c,{key:o,list:[],cast:n.castShadow,take:n.receiveShadow}),t.get(c).list.push(a)}),i.clear();for(const{key:n,list:s,cast:r,take:o}of t.values()){const a=Ne(i,a_(s),n);a.castShadow=r,a.receiveShadow=o}return i}function Gu(i){return i.traverse(e=>e.layers.set(1)),i}const Gl=Kn(128,128,i=>{const e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffa0"),e.addColorStop(.7,"#ffffff28"),e.addColorStop(1,"#ffffff00"),i.fillStyle=e,i.fillRect(0,0,128,128)},!1);new Ll({map:Gl,color:1323068,transparent:!0,opacity:.5,depthWrite:!1});const Sf=Kn(256,256,(i,e,t)=>{i.fillStyle="#c99a6c",i.fillRect(0,0,e,t);for(let n=0;n<210;n++){const s=qe()*t,r=qe();i.strokeStyle=r<.5?`rgba(88,50,30,${Ie(.05,.28)})`:`rgba(255,226,180,${Ie(.05,.25)})`,i.lineWidth=Ie(.5,2.6),i.beginPath();for(let o=0;o<=e;o+=32)i.lineTo(o,s+3*Math.sin(o/e*_t+r*9));i.stroke()}for(let n=0;n<3;n++){const s=Ie(30,226),r=Ie(30,226);for(let o=5;o>0;o--)i.strokeStyle=`rgba(80,42,26,${.32-o*.04})`,i.beginPath(),i.ellipse(s,r,o*4.5,o*1.7,0,0,_t),i.stroke()}}),Ss=(i=16777215,e=.82)=>new wt({map:Sf,bumpMap:Sf,bumpScale:.6,color:i,roughness:e}),f_=`vec3(${Bi.toArray().map(i=>i.toFixed(4)).join(",")})`;function u_(i){const e={time:{value:0}},t=new dt(new It(170,48,32),new pn({side:on,depthWrite:!1,uniforms:e,vertexShader:"varying vec3 ray;void main(){vec4 w=modelMatrix*vec4(position,1.);ray=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:vo+Bl+`uniform float time;varying vec3 ray;
      float ridge(float a,float s,float o){
        // Two periodic circles in noise space keep the seam closed all the way round.
        vec2 c=vec2(cos(a),sin(a));
        return fbm(c*s+o)*.75+fbm(c*s*3.1+o*2.)*.25;
      }
      void main(){
        vec3 d=normalize(ray);
        float y=d.y;
        vec3 mist=mistColor(d);
        vec3 high=vec3(.028,.22,.56),mid=vec3(.15,.53,.80);
        float s=max(0.,dot(d,${f_}));
        vec3 col=mix(mist,mid,smoothstep(.02,.22,y));
        col=mix(col,high,smoothstep(.16,.62,y));
        // thin dawn cloud, combed sideways
        float a=atan(d.z,d.x);
        vec2 q=vec2(cos(a),sin(a))*2.6/(.36+max(0.,y));
        float w=fbm(q*vec2(1.,1.)+vec2(time*.008,0.));
        float veil=smoothstep(.5,.82,w+.12*fbm(q*4.3))*smoothstep(.03,.2,y)*(1.-smoothstep(.5,.95,y));
        col=mix(col,mix(vec3(.86,.95,1.),vec3(1.,.88,.74),pow(s,3.)),veil*.72);
        col+=vec3(1.,.72,.42)*(pow(s,7.)*.24+pow(s,60.)*.5)+vec3(1.,.93,.78)*smoothstep(.9991,.9995,s)*3.;
        for(int i=0;i<4;i++){
          float k=float(i);
          float r=ridge(a+k*1.7,2.1+k*.8,3.+k*5.);
          float top=(.225-k*.047)*(.42+r*1.05);
          float edge=.0012+.0006*k;
          float m=1.-smoothstep(top-edge,top+edge,y);
          vec3 rock=mix(mix(vec3(.30,.56,.76),vec3(.045,.235,.29),k/3.),mist,.24-.05*k);
          // Snow light on the farthest range, conifers fray the nearest.
          float lit=smoothstep(.35,.8,fbm(vec2(a*(16.+k*9.),y*42.)));
          rock+=vec3(.16,.14,.10)*lit*(1.-k*.26);
          float sink=smoothstep(top,.0,y);
          rock=mix(rock,mist,pow(sink,1.25)*(.97-.1*k));
          col=mix(col,rock,m);
        }
        col=mix(col,mist,1.-smoothstep(-.004,.03,y));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.renderOrder=-9,t.frustumCulled=!1,i.add(t),{dome:t,update:n=>e.time.value=n}}function h_(i){const t=new Ol().copy(new bn(1,1));t.instanceCount=34;const n=[],s=[];for(let a=0;a<34;a++){const c=a<9,l=qe()*_t,f=c?Ie(9,15):Ie(17,48);n.push(Math.cos(l)*f,Ie(.25,c?.6:1.5),Math.sin(l)*f-3,qe()*9),s.push(c?Ie(6,10):Ie(13,26),c?Ie(.9,1.5):Ie(2,4.4))}t.setAttribute("spot",new Ei(new Float32Array(n),4)),t.setAttribute("size",new Ei(new Float32Array(s),2));const r={time:{value:0},map:{value:Gl}},o=new dt(t,new pn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 spot;attribute vec2 size;uniform float time;varying vec2 vUv;varying vec3 w;varying float id;
      void main(){vUv=uv;id=spot.w;vec3 c=spot.xyz;c.x+=sin(time*.05+id*3.)*2.4;
       vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
       w=c+right*position.x*size.x+vec3(0,1,0)*position.y*size.y;
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:vo+Bl+`uniform float time;varying vec2 vUv;varying vec3 w;varying float id;
      void main(){vec2 p=vUv*2.-1.;
       float n=fbm(vec2(vUv.x*3.+id*7.+time*.03,vUv.y*1.6+id));
       float a=(1.-smoothstep(.1,1.,length(p*vec2(1.,1.15))+(n-.5)*.7));
       a*=smoothstep(0.,.25,w.y)*smoothstep(5.,14.,distance(w,cameraPosition));
       gl_FragColor=vec4(mistColor(w-cameraPosition)*1.06,a*.4);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }`}));return o.frustumCulled=!1,o.renderOrder=4,o.layers.set(1),i.add(o),a=>r.time.value=a}function d_(i){const e=new qc(16768174,3.3);e.position.copy(Bi).multiplyScalar(34).add(new Ee(1,5,0)),e.target.position.set(1,5,0),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-15,right:15,top:15,bottom:-12,near:4,far:70}),e.shadow.bias=-4e-4,e.shadow.normalBias=.05,e.shadow.radius=3;const t=new qc(16773346,1.25);t.position.set(5,6,14),i.add(e,e.target,t,new lp(15135223,13351846,1.25))}class Mo extends dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||Mo.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,f=new Hn,p=new B,d=new B,u=new B,g=new gt,x=new B(0,0,-1),m=new At,h=new B,_=new B,S=new At,M=new gt,T=new Dn(r,o,{samples:l,type:Nn}),w=new pn({name:c.name!==void 0?c.name:"unspecified",uniforms:Tu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=T.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(v,y,N){const R=this.getReflectionCamera(N);if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(N.matrixWorld),g.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(g),h.subVectors(d,u),h.dot(p)>0===!0&&this.forceUpdate===!1)return;h.reflect(p).negate(),h.add(d),g.extractRotation(N.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(u),_.subVectors(d,x),_.reflect(p).negate(),_.add(d),R.position.copy(h),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(p),R.lookAt(_),R.far=N.far,R.updateMatrixWorld(),R.projectionMatrix.copy(N.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(p,d),f.applyMatrix4(R.matrixWorldInverse),m.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const I=R.projectionMatrix;R.isOrthographicCamera?(S.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],S.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],S.z=-N.far,S.w=1):(S.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],S.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],S.z=-1,S.w=(1+I.elements[10])/I.elements[14]),m.multiplyScalar(2/m.dot(S)),I.elements[2]=m.x,I.elements[6]=m.y,R.isOrthographicCamera?(I.elements[10]=m.z-a,I.elements[14]=m.w-1):(I.elements[10]=m.z+1-a,I.elements[14]=m.w),n.visible=!1;const G=v.getRenderTarget(),P=v.xr.enabled,H=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(T),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(y,R),v.xr.enabled=P,v.shadowMap.autoUpdate=H,v.setRenderTarget(G);const q=N.viewport;q!==void 0&&v.state.viewport(q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let y=this._reflectionCameras.get(v);return y===void 0&&(y=v.clone(),this._reflectionCameras.set(v,y)),y}}}Mo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function p_(i){const e=Array.from({length:6},()=>new At(0,0,99,0)),t=new Mo(new bn(340,340),{textureWidth:1024,textureHeight:1024,clipBias:.002,multisample:0,shader:{name:"lake",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},rings:{value:e}},vertexShader:`uniform mat4 textureMatrix;varying vec4 proj;varying vec3 w;
      void main(){proj=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:vo+Bl+`uniform sampler2D tDiffuse;uniform float time;uniform vec4 rings[6];varying vec4 proj;varying vec3 w;
      float swell(vec2 p){
        return noise(p*vec2(.62,1.25)+vec2(time*.11,time*.23))*.58+noise(vec2(p.x*1.9+p.y*.7,p.y*3.1-p.x*.5)-vec2(time*.21,-time*.3))*.27+noise(vec2(p.x*5.2-p.y*2.,p.y*6.8+p.x*1.3)+time*.45)*.10+noise(p*13.-time*.6)*.045;
      }
      void main(){
        vec3 away=w-cameraPosition;float dist=length(away);vec3 view=away/dist;
        vec2 p=w.xz;
        float calm=smoothstep(.28,.7,fbm(p*.085+vec2(time*.01,0.)));
        float e=.03;
        float h=swell(p);
        vec2 slope=vec2(swell(p+vec2(e,0.))-h,swell(p+vec2(0.,e))-h)/e*mix(.42,1.,calm);
        float crest=0.;
        for(int i=0;i<6;i++){
          vec4 r=rings[i];vec2 q=p-r.xy;float l=length(q)+1e-4;
          float wave=sin((l-r.z*1.5)*9.)*exp(-pow((l-r.z*1.5)*1.3,2.))*r.w*exp(-r.z*.75);
          slope+=q/l*wave*2.4;crest+=wave;
        }
        slope*=1./(1.+dist*.018);
        // Resolve small cross ripples only where the camera can see them.
        float detail=1.-smoothstep(.035,.18,length(dFdy(p)));
        float ripple=noise(p*vec2(5.,3.)+vec2(time*.38,-time*.62))-.5;
        slope.y+=ripple*detail*.26;
        vec2 uv=proj.xy/proj.w+slope*vec2(.007,.019);
        vec2 texel=1./vec2(textureSize(tDiffuse,0));
        vec3 refl=texture2D(tDiffuse,uv).rgb*.64;
        refl+=(texture2D(tDiffuse,uv+texel).rgb+texture2D(tDiffuse,uv-texel).rgb)*.18;
        vec3 n=normalize(vec3(-slope.x*.16,1.,-slope.y*.16));
        float fres=.07+.93*pow(1.-max(0.,dot(-view,n)),4.);
        vec3 deep=mix(vec3(.008,.115,.15),vec3(.03,.32,.34),smoothstep(.25,.95,h));
        deep+=mistColor(view)*.05;
        vec3 col=mix(deep,refl*vec3(.93,1.,1.01),clamp(.44+.62*fres,0.,.96));
        col*=.9+.2*smoothstep(.2,.8,h)+ripple*detail*.16;
        vec3 half_=normalize(-view+vec3(${Bi.toArray().map(s=>s.toFixed(3)).join(",")}));
        float spark=pow(max(0.,dot(normalize(vec3(-slope.x*.5,1.,-slope.y*.5)),half_)),260.);
        col+=vec3(1.,.82,.58)*spark*2.2*smoothstep(.45,.8,noise(p*7.+time*.7));
        col+=crest*.09;
        // breath lying on the surface
        float breath=smoothstep(.44,.86,fbm(p*vec2(.07,.17)+vec2(time*.02,2.)))*smoothstep(12.,30.,dist);
        col=mix(col,mistColor(view),breath*.5);
        col=mix(col,mistColor(view),1.-exp(-pow(max(0.,dist-26.)*.021,1.25)));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}});t.rotation.x=-ft/2,i.add(t);let n=0;return{water:t,reset(){for(const s of e)s.z=99},ripple(s,r,o=1){e[n].set(s,r,0,o),n=(n+1)%e.length},update(s,r){t.material.uniforms.time.value=s;for(const o of e)o.z+=r},resize(s,r){const o=Math.min(1,1100/Math.max(s,r));t.getRenderTarget().setSize(Math.round(s*o),Math.round(r*o))}}}function m_(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function g_(i){let e=i%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function x_(){const i=m_(256,256),e=i.getContext("2d"),t=g_(808),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#c25e18"),n.addColorStop(.32,"#e28b2c"),n.addColorStop(.68,"#f0ae4a"),n.addColorStop(1,"#c77224"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let r=0;r<160;r++){const o=t()*256,a=t()*256,c=3+t()*14;e.fillStyle=t()>.45?"rgba(130, 52, 10, 0.14)":"rgba(255, 232, 166, 0.16)",e.beginPath(),e.ellipse(o,a,c*1.4,c*.65,t()*Math.PI,0,Math.PI*2),e.fill()}const s=new Nl(i);return s.colorSpace=rn,s.wrapS=Fi,s.wrapT=Fi,s}let oa=null;function __(){return oa||(oa=x_()),oa}const yf={croissant:{id:"croissant",name:"黄金羊角包",shortName:"羊角包",bakeTime:5.5,rawColor:16115658,bakedColor:15902284,ridgeColor:10373138,crustAccent:10898708},boule:{id:"boule",name:"云朵欧包",shortName:"云朵欧包",bakeTime:6,rawColor:16050386,bakedColor:14585404,ridgeColor:9388822,crustAccent:16775142},brioche:{id:"brioche",name:"莓果布里欧修",shortName:"布里欧修",bakeTime:5.8,rawColor:16246980,bakedColor:15442246,ridgeColor:11688732,crustAccent:13903419},cinnamon:{id:"cinnamon",name:"肉桂奶油卷",shortName:"肉桂卷",bakeTime:5.2,rawColor:15719866,bakedColor:13729332,ridgeColor:8008720,crustAccent:16775403}};function v_(i="croissant",e=1){const t=yf[i]||yf.croissant,n=new dn;n.name=`pastry-${t.id}`;const s=__(),r=new wt({color:new Ue(t.rawColor).lerp(new Ue(t.bakedColor),e),map:e>.5?s:null,roughness:Ii.lerp(.88,.28,e),metalness:.04,emissive:new Ue(16748075),emissiveIntensity:e>.85?.1:0}),o=new wt({color:new Ue(t.rawColor).lerp(new Ue(t.ridgeColor),e),roughness:Ii.lerp(.88,.36,e),metalness:.03}),a=new wt({color:new Ue(t.crustAccent),roughness:t.id==="brioche"?.16:.62,metalness:.02}),c=new wt({color:16775146,roughness:.22,metalness:.02});if(t.id==="croissant"){const l=[{x:-.23,z:.095,r:.072,sx:1.05,sy:.85,sz:.88,ry:.72},{x:-.125,z:.025,r:.108,sx:1.12,sy:.94,sz:.96,ry:.34},{x:0,z:-.015,r:.132,sx:1.18,sy:1,sz:1.02,ry:0},{x:.125,z:.025,r:.108,sx:1.12,sy:.94,sz:.96,ry:-.34},{x:.23,z:.095,r:.072,sx:1.05,sy:.85,sz:.88,ry:-.72}];for(const p of l){const d=new dt(new It(p.r,14,10),r);d.position.set(p.x,p.r*.76,p.z),d.scale.set(p.sx,p.sy,p.sz),d.rotation.y=p.ry,d.castShadow=!0,d.receiveShadow=!0,n.add(d)}const f=new an(.102,.014,6,14);for(const[p,d]of[[-.078,.24],[.078,-.24]]){const u=new dt(f,o);u.position.set(p,.098,.006),u.rotation.y=Math.PI*.5+d,u.scale.set(.86,.94,1),n.add(u)}}else if(t.id==="boule"){const l=new dt(new It(.2,18,14),r);l.scale.set(1.14,.8,1.08),l.position.y=.125,l.castShadow=!0,l.receiveShadow=!0,n.add(l);const f=new dt(new It(.16,14,10,0,Math.PI*2,0,Math.PI*.34),new wt({color:16775403,roughness:.96,transparent:!0,opacity:.45}));f.scale.set(1.12,.82,1.06),f.position.y=.155,n.add(f);const p=new lo(.022,.21,4,8),d=new lo(.013,.2,4,8);for(const u of[.55,-.55]){const g=new dt(p,o);g.position.set(0,.252,0),g.rotation.set(Math.PI*.5,0,u),g.scale.set(1,1,.4),n.add(g);const x=new dt(d,a);x.position.set(0,.262,0),x.rotation.set(Math.PI*.5,0,u),x.scale.set(1,1,.38),n.add(x)}}else if(t.id==="brioche"){const l=new wt({color:16246735,roughness:.78}),f=new dt(new yt(.168,.132,.13,14),l);f.position.y=.068,f.castShadow=!0,f.receiveShadow=!0,n.add(f);const p=new dt(new It(.155,16,12),r);p.position.y=.165,p.scale.set(1.06,.84,1.06),p.castShadow=!0,n.add(p);const d=new dt(new It(.082,12,10),c);d.position.set(0,.268,0),d.scale.set(1.12,.62,1.12),n.add(d);const u=new It(.038,10,8);for(const[x,m,h]of[[.042,.302,.022],[-.042,.296,.028],[0,.312,-.04]]){const _=new dt(u,a);_.position.set(x,m,h),n.add(_)}const g=new dt(new It(.032,7,6),new wt({color:4955734,roughness:.5}));g.scale.set(1.5,.32,.85),g.position.set(.055,.295,-.038),g.rotation.set(.3,.6,-.35),n.add(g)}else{const l=new dt(new yt(.172,.16,.155,16),r);l.position.y=.082,l.castShadow=!0,l.receiveShadow=!0,n.add(l);const f=[],p=[];for(let g=0;g<=26;g++){const x=g/26*Math.PI*3.8,m=.014+g/26*.132;f.push(new B(Math.cos(x)*m,.162,Math.sin(x)*m)),p.push(new B(Math.cos(x+.32)*(m*.94),.172,Math.sin(x+.32)*(m*.94)))}const d=new dt(new Zn(new Un(f),28,.016,6,!1),o);n.add(d);const u=new dt(new Zn(new Un(p),28,.022,6,!1),c);n.add(u)}return n.userData={recipe:t,doughMat:r,ridgeMat:o,crustTex:s,bakeProgress:e,isHotFresh:!1},M_(n,e),n}function M_(i,e){const t=Ii.clamp(e,0,1),{recipe:n,doughMat:s,ridgeMat:r,crustTex:o}=i.userData;i.userData.bakeProgress=t;const a=new Ue(n.rawColor),c=new Ue(n.bakedColor),l=new Ue(n.ridgeColor);s.color.copy(a).lerp(c,Math.pow(t,.82)),r.color.copy(a).lerp(l,Math.pow(t,.78)),t>.38&&s.map!==o?(s.map=o,s.needsUpdate=!0):t<=.38&&s.map!==null&&(s.map=null,s.needsUpdate=!0),s.roughness=Ii.lerp(.88,.27,t),s.emissiveIntensity=t>.65?(t-.65)*.42:0;const f=Ii.lerp(.86,1.15,t);i.scale.set(f,Ii.lerp(.8,1.18,t),f)}const bf=(i,e,t,n,s,r,o=0)=>{const a=v_(e,1);return a.position.set(t,n,s),a.rotation.y=o,a.scale.setScalar(r),a.traverse(c=>c.material?.emissive?.setHex(0)),i.add(a),a},S_=new It(1,9,6);function So(i,e,t,n,s,r,o=16170322){const a=Je(i,e,t,n);a.rotation.set(Ie(-.35,.5),qe()*6,Ie(-.3,.3));for(let c=0;c<2;c++)for(let l=0;l<6;l++){const f=(l+c*.5)*_t/6,p=s*(c?.4:.72),d=Ne(a,S_,r,Math.sin(f)*p,c*s*.2,Math.cos(f)*p);d.scale.set(s*.4,s*.12,s*.52),d.rotation.set(-.34-c*.35,f,0,"YXZ")}return Ve(a,o,0,s*.26,0,s*.25,s*.19),a}const ll=(i,e,t,n,s,r)=>{Ve(i,qe()<.5?4952680:7973986,e,t,n,s*.42,s*.09,s).rotation.set(Ie(-.6,.1),r,0,"YXZ")},eo=[15753292,16774114,16296090,6599880,16237399],Hu={bread(i,e){const t=["croissant","boule","brioche","cinnamon"],n=Math.max(3,Math.round(e/.3));for(let s=0;s<n;s++){const r=((s+.5)/n-.5)*e;bf(i,t[s%4],r,0,.07,s%4===0?.55:.66,Ie(-.3,.3)),bf(i,t[(s+1)%4],r+.05,.08,-.12,.62,Ie(-.4,.4))}},flower(i,e){const t=Math.round(e/.16);for(let n=0;n<t;n++){const s=((n+.5)/t-.5)*e;for(let r=0;r<2;r++){const o=.14+r*.15+Ie(0,.08),a=.1-r*.17;bt(i,4952680,[s,-.02,a],[s+.02,o,a+.02],.012),So(i,s+.02,o,a+.02,Ie(.085,.125),eo[(n+r*2)%5]),ll(i,s+.04,o*.5,a+.05,.12,qe()*6)}}},tea(i,e){const t=Math.max(2,Math.round(e/.42));for(let n=0;n<t;n++){const s=((n+.5)/t-.5)*e,r=[16643042,6140101,15759974][n%3];if(n%2)for(let o=0;o<2;o++){const a=Ne(i,new yt(.075,.05,.1,18),r,s+o*.15-.08,.06,o*.14-.04);Ne(i,new yt(.062,.062,.006,18),10573358,a.position.x,.108,a.position.z)}else{const o=Je(i,s,.02,-.01);Ve(o,$e(r,.3),0,.12,0,.15,.125),Ve(o,$e(r,.3),0,.225,0,.08,.035),Ve(o,16170322,0,.27,0,.026),Jn(o,$e(r,.3),[[.12,.1,0],[.2,.14,0],[.235,.23,0]],.026),Jn(o,$e(r,.3),[[-.11,.19,0],[-.23,.2,0],[-.22,.08,0],[-.12,.06,0]],.017)}}},fruit(i,e){const t=Math.round(e/.17);for(let n=0;n<t;n++)for(let s=0;s<3;s++){const r=((n+.5+s%2*.4)/(t+.4)-.5)*e,o=[16164399,14961468,9419082][Math.floor(n/t*3)],a=Ie(.075,.09),c=.06+(s===1?.12:0),l=[.1,0,-.1][s];Ve(i,$e(o,.42),r,c,l,a,a*.93),bt(i,6113834,[r,c+a*.8,l],[r+.012,c+a*1.25,l],.008),s===0&&ll(i,r+.03,c+a*1.1,l,.045,qe()*6)}},cheese(i,e){const t=Math.max(3,Math.round(e/.32));for(let n=0;n<t;n++){const s=((n+.5)/t-.5)*e,r=[16238175,16641227,15629141][n%3],o=new yt(.14,.14,.12,24,1,!1,.5,n%2?5.2:_t);if(Ne(i,o,r,s,.06,.02),n%2)for(const a of[.5,5.7]){const c=Bt(i,16773577,s+Math.sin(a)*.07,.06,.02+Math.cos(a)*.07,.006,.118,.138,.002);c.rotation.y=a}else Ne(i,new yt(.11,.11,.09,24),16641227,s,.165,.01)}},cloth(i,e){const t=Math.round(e/.17);for(let n=0;n<t;n++){const s=((n+.5)/t-.5)*e,r=eo[n%5],o=bt(i,r,[s,0,-.06],[s,.36+n%3*.05,-.1],.066,.066,18);o.material=$e(r,.95),bt(i,12157783,[s,.3,-.095],[s,.42+n%3*.05,-.105],.022),Bt(i,eo[(n+2)%5],s,.045,.1,.15,.07,.13,.025)}},post(i,e){for(let t=0;t<4;t++){const n=((t+.5)/4-.5)*e,s=Je(i,n,.09,0);if(s.rotation.y=Ie(-.2,.2),t%2)Bt(s,14263919,0,0,0,.24,.19,.2,.02),Bt(s,15623506,0,0,0,.246,.2,.035,.004),Bt(s,15623506,0,0,0,.035,.2,.206,.004);else for(let r=0;r<4;r++){const o=Bt(s,[16774370,12574952,16504006][r%3],0,.02+r*.012,-.08+r*.05,.25,.17,.014,.004);o.rotation.x=-.2,Ve(s,14698554,0,.03+r*.012,-.067+r*.05,.022,.022,.008)}}}},y_={bread(i){const e=Je(i);e.rotation.z=1.35;const t=Ve(e,$e(14256184,.6),0,0,0,.055,.27,.055);t.position.y=0;for(let n=-2;n<=2;n++)Ve(e,16769707,0,n*.085,.046,.034,.013,.014).rotation.z=.6},flower(i){for(let e=0;e<3;e++)So(i,(e-1)*.1,Math.abs(e-1)*-.03,0,.09,eo[e])},tea(i){Ne(i,new yt(.075,.05,.11,18),6140101),Ne(i,new yt(.06,.06,.005,18),10573358,0,.054)},fruit(i){for(let e=0;e<3;e++)Ve(i,$e([16164399,14961468,16164399][e],.42),(e-1)*.085,e===1?.09:0,0,.065);ll(i,.03,.15,0,.07,1)},cheese(i){Ne(i,new yt(.15,.15,.1,20,1,!1,0,.9),16238175,0,0,-.08)},cloth(i){bt(i,$e(16296090,.95),[-.17,0,0],[.17,0,0],.055,.055,18),Bt(i,16774114,0,0,0,.05,.118,.118,.01)},post(i){Bt(i,16774370,0,0,0,.27,.18,.018,.004),Ve(i,14698554,0,0,.012,.03,.03,.01)}},cl=Object.keys(Hu);function Hl(i,e){const t=new dn;return Hu[i](t,e),Ft(t)}function b_(i){const e=new dn;return y_[i](e),Ft(e)}const _n={x:-6.7,y:1.3,z:1.5},vi={x:6.55,y:6.8,z:.3},Ln=(i,e)=>{const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Gn(i,e){const t=Math.floor(i),n=Math.floor(e);let s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),yn(yn(Ln(t,n),Ln(t+1,n),s),yn(Ln(t,n+1),Ln(t+1,n+1),s),r)}const nr=(i,e)=>Gn(i,e)*.55+Gn(i*2.1+5,e*2.1)*.28+Gn(i*4.3,e*4.3+9)*.17,E_=(i,e)=>[Math.cos(i)*e,Math.sin(i)*e];function aa({x:i,z:e,r:t,y0:n,y1:s,seed:r,squash:o=1,flare:a=.25}){const c=(D,I)=>{const[G,P]=E_(D,1),H=(I-n)/(s-n),q=I+G*.5-P*.3+.7*(Gn(G*2+r,P*2+4)-.5),V=q*1.02+.4*Math.sin(q*2.1+r),re=Math.floor(V),Z=V-re,ee=Ln(re,r),te=Math.round(t*(1.3+2.3*Ln(re,r+3))),Re=D/_t*te+Ln(re,r+5)*7+1.1*(Gn(G*3.2+re,P*3.2+I*.9)-.5),Ge=(Math.floor(Re)%te+te)%te,Q=Re-Math.floor(Re),A=Math.min(Math.min(Q,1-Q)*(_t*t/te),Math.min(Z,1-Z)*.8),U=1-qt(A,0,.1+.05*ee),z=Ln(Ge+.5,re+r),L=Math.abs(Gn(G*2.5+r,P*2.5+I*.09)*2-1),K=1-qt(L,0,.24),me=nr(G*t*3.4+I*.7,P*t*3.4+I*4.2)-.5;let ae=1+a*(1-H)**2-.05*H;ae*=1+(Gn(G*1.7+r,P*1.7+I*.13)-.5)*.62;const he=(z-.5)*.46+(ee-.5)*.24-.1*Z;return{d:t*ae+he-U*.15-K*.75+me*.3,cut:Math.max(U*.62,K),q:Z,id:ee*.6+z*.4,split:L,block:z,grain:me}},l=Math.round(t*125),f=Math.round((s-n)*27),p=[],d=[],u=[],g=[],x=new Ue,m=[12168356,14272692,10201515,14865083,12822679].map(D=>new Ue(D)),h=new Ue(7117407),_=new Ue(4019809);for(let D=0;D<=f;D++)for(let I=0;I<=l;I++){const G=I%l/l*_t,P=yn(n,s,D/f),H=c(G,P);p.push(i+Math.cos(G)*H.d,P,e+Math.sin(G)*H.d*o),u.push(I/l*Math.round(t*4),P*.62);const q=H.id*4.99;x.copy(m[Math.floor(q)]).lerp(m[(Math.floor(q)+1)%5],q%1),x.multiplyScalar(.96+.5*H.grain),x.lerp(_,Lt(H.cut*.85,0,.72));const V=qt(H.q,.72,.95)*qt(H.block,.35,.7)*qt(nr(Math.cos(G)*4+3,Math.sin(G)*4+P),.38,.56);if(x.lerp(h,Lt(V*.75+qt(P,s-.5,s)*.8,0,.9)),x.lerp(_,.8*(1-qt(P,.1,.5+.2*Gn(G*9,0)))),d.push(x.r,x.g,x.b),I<l&&D<f){const re=D*(l+1)+I;g.push(re,re+l+1,re+1,re+1,re+l+1,re+l+2)}}const S=new Rt;S.setAttribute("position",new Ke(p,3)),S.setAttribute("color",new Ke(d,3)),S.setAttribute("uv",new Ke(u,2)),S.setIndex(g),S.computeVertexNormals();const M=(D,I=1)=>{const G=c(D,s);return[i+Math.cos(D)*G.d*I,e+Math.sin(D)*G.d*I*o]},T=[],w=[],v=[],y=16,N=(D,I)=>.05+.1*(1-I**4)+.09*Gn(Math.cos(D)*I*5+r,Math.sin(D)*I*5);for(let D=0;D<=y;D++)for(let I=0;I<=l;I++){const G=I%l/l*_t,P=D/y*1.035,[H,q]=M(G,P);if(T.push(H,s+(D===y?-.17-.1*Gn(G*14,3):N(G,P)),q),x.set(9287525).lerp(new Ue(6133088),nr(H*1.4,q*1.4)*1.1),D===y&&x.multiplyScalar(.62),w.push(x.r,x.g,x.b),I<l&&D<y){const V=D*(l+1)+I;v.push(V,V+1,V+l+1,V+1,V+l+2,V+l+1)}}const R=new Rt;return R.setAttribute("position",new Ke(T,3)),R.setAttribute("color",new Ke(w,3)),R.setIndex(v),R.computeVertexNormals(),{geo:S,turf:R,shape:c,edge:M,y:s,x:i,z:e,r:t,squash:o,lift:N}}const w_=Kn(256,256,i=>{i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let e=0;e<1500;e++){const t=qe()<.5?0:255;i.fillStyle=`rgba(${t},${t},${t},${Ie(.03,.17)})`,i.beginPath(),i.ellipse(qe()*256,qe()*256,Ie(1,19),Ie(.6,4),Ie(-.3,.3),0,_t),i.fill()}},!1),fl=kl({roughness:.93,bumpMap:w_,bumpScale:3});fl.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vRock;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`varying vec3 vRock;
    float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
    float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
    float rockHeight(vec3 p){
      vec3 w=p+.25*vec3(n3(p*2.3),n3(p*2.3+7.),n3(p*2.3+15.));
      float split=1.-smoothstep(0.,.055,abs(n3(w*vec3(1.5,2.3,1.5))-.5));
      return n3(w*vec3(4.,9.,4.))*.45+n3(w*vec3(13.,22.,13.))*.24+n3(p*46.)*.10-split*.42;
    }
    `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float relief=rockHeight(vRock);
        diffuseColor.rgb*=.70+.66*relief;
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.13,.98,.84),smoothstep(.45,.7,n3(vRock*1.3)));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=perturbNormalArb(-vViewPosition,normal,vec2(dFdx(relief),dFdy(relief))*.11,faceDirection);`)};const T_=kl({roughness:.97,side:Dt});class la{constructor(e,t){this.geo=e,this.mat=t,this.items=[]}add(e,t,n,s){this.items.push([new gt().compose(e,new Hi().setFromEuler(t),n),new Ue(s)])}build(e,t=!0){const n=new js(this.geo,this.mat,this.items.length);return this.items.forEach(([s,r],o)=>{n.setMatrixAt(o,s),n.setColorAt(o,r)}),n.castShadow=t,n.receiveShadow=!0,n.frustumCulled=!1,e.add(n),n}}const yo=new Rt;yo.setAttribute("position",new Ke([-.018,0,0,.018,0,0,-.013,.1,.012,.013,.1,.012,0,.21,.05],3));yo.setAttribute("normal",new Ke([0,1,.3,0,1,.3,0,1,.3,0,1,.3,0,1,.3],3));yo.setIndex([0,1,2,2,1,3,2,3,4]);const A_=(()=>{const i=[[0,0],[.036,.022],[.056,.062],[.043,.112],[0,.17]],e=[],t=[];i.forEach(([s,r],o)=>{const a=-.9*r*r;if(e.push(-s,a+s*.42,r,0,a,r,s,a+s*.42,r),o){const c=o*3-3;t.push(c,c+3,c+1,c+1,c+3,c+4,c+1,c+4,c+2,c+2,c+4,c+5)}});const n=new Rt;return n.setAttribute("position",new Ke(e,3)),n.setIndex(t),n.computeVertexNormals(),n})(),Vu={time:{value:0}};function Ef(i){const e=new wt(i);return e.onBeforeCompile=t=>{t.uniforms.time=Vu.time,t.vertexShader=`uniform float time;
`+t.vertexShader.replace("#include <project_vertex>",`#ifdef USE_INSTANCING
        vec3 at=instanceMatrix[3].xyz;
        transformed.x+=sin(time*1.4+at.x*1.7+at.y*2.3)*.025*(.3+position.y*4.);
        transformed.z+=cos(time*1.1+at.z*1.9+at.y)*.015;
        #endif
        #include <project_vertex>`)},e}function R_(i){const e=Je(i),t=aa({x:10.7,z:-.6,r:3.15,y0:-1.4,y1:6.5,seed:4.2,squash:.92}),n=aa({x:12,z:-1.7,r:1.75,y0:6.2,y1:9.5,seed:9.1,flare:.3}),s=aa({x:-14.6,z:.4,r:3,y0:-1.2,y1:1.06,seed:2.7,flare:.3}),r=[t,n,s];for(const _ of r)Ne(i,_.geo,fl),Ne(i,_.turf,T_);const o=new la(yo,Ef({side:Dt,roughness:.9})),a=new la(A_,Ef({roughness:.7,side:Dt})),c=new In,l=new Ee,f=new Ee,p=[6068821,8434780,10668138,4885082];for(const _ of r)for(let S=0;S<_.r*520;S++){const M=qe()*_t,T=Math.sqrt(qe()),[w,v]=_.edge(M,T*1.01);if(_===t&&w<9.3&&Math.abs(v-vi.z)<1.5&&qe()<.8)continue;const y=Ie(.55,1.25)*(T>.9?1.3:1);o.add(l.set(w,_.y+_.lift(M,T)-.02,v),c.set(Ie(-.35,.35),qe()*_t,0),f.set(1.1,y,1.1),p[Math.floor(qe()*4)])}const d=[[8.75,7.02,2.05,.62],[9.75,7.45,1.35,.7],[10.55,8.05,.55,.72],[8.6,6.75,-2.3,.55],[12.6,6.75,1.4,.7],[7.95,6.6,2.4,.3]];for(const[_,[S,M,T,w]]of d.entries()){const v=new It(1,72,52),y=v.attributes.position,N=[];for(let R=0;R<y.count;R++){l.fromBufferAttribute(y,R);let D=1.22;for(let P=0;P<11;P++){const H=Ln(P,_+2)*_t,q=Ln(P+4,_)*1.5-.95,V=Math.sqrt(1-Math.min(.96,q*q)),re=l.x*Math.cos(H)*V+l.y*q+l.z*Math.sin(H)*V;re>0&&(D=Math.min(D,(.84+.14*Ln(P,_+9))/re))}D*=1+(nr(l.x*4+_*7,l.y*7+l.z*4)-.5)*.17;const I=l.y>.42,G=new Ue(13615278).multiplyScalar(.72+.46*nr(l.x*5+l.z*4,l.y*5));I&&G.lerp(new Ue(8564834),qt(l.y,.42,.62)),y.setXYZ(R,S+l.x*w*D,M-w*.5+Math.min(l.y*D,.55)*w*1.15,T+l.z*w*D),N.push(G.r,G.g,G.b)}v.setAttribute("color",new Ke(N,3)),v.computeVertexNormals(),Ne(i,v,fl)}const u=d.slice(0,3).map(([_,S,M,T])=>new Ee(_,S-T*.5+.55*T*1.15,M)),g=new la(new It(1,7,5).scale(.05,.03,.05),$e(16777215,.8)),x=[];for(const _ of[t,n])for(let S=0;S<(_===t?72:26);S++){const M=S/(_===t?72:26)*_t+Ie(-.05,.05),T=_.shape(M,_.y-1),w=Ie(.6,1.7)+(T.split<.2?1.9:0)+(qe()<.2?1.3:0),v=[],y=Ie(-.09,.09);for(let D=0;D<=7;D++){const I=_.y+.05-D/7*w,G=M+y*Math.sin(D*.8);let P=0;for(let H=-1;H<=1;H++)P=Math.max(P,_.shape(G+H*.06,I).d);v.push(new Ee(_.x+Math.cos(G)*(P+.07),I,_.z+Math.sin(G)*(P+.07)*_.squash))}x.push([v,w]);const N=new Un(v),R=Math.round(w*15);for(let D=0;D<R;D++){const I=(D+qe())/R;N.getPoint(I,l);const G=1.35-I*.75;a.add(l,c.set(Ie(.5,1.5),-m(M)+Ie(-1.1,1.1),Ie(-.5,.5),"YXZ"),f.setScalar(G*Ie(.8,1.35)),[4161366,6003290,8369509,5214050][Math.floor(qe()*4)]),qe()<.13&&g.add(l.addScaledVector(new Ee(Math.cos(M),0,Math.sin(M)),.07),c.set(0,qe()*6,0),f.setScalar(Ie(.8,1.4)),qe()<.55?16774890:16228239)}}function m(_){return _-ft/2}for(const[_]of x)Jn(e,5731658,_,.014,12,5);C_(e,a,g);const h=L_(i,e);return P_(i,e,a,o),Ft(e),Gu(o.build(i,!1)),a.build(i),g.build(i,!1),{roost:u,market:h,sway:_=>Vu.time.value=_}}function C_(i,e,t){const n=$e(9069392,.9),s=new Ee(12.2,9.5,-1.9),r=(p,d)=>{const u=new Un(p.map(_=>new Ee(..._).add(s))),g=new Zn(u,24,d,10),x=g.attributes.position,m=new Ee,h=new Ee;for(let _=0;_<x.count;_++){const S=Math.floor(_/11)/24;u.getPointAt(S,m),h.fromBufferAttribute(x,_).sub(m).multiplyScalar((1-S*.72)*(1+.16*Math.sin(_*2.1+S*30))).add(m),x.setXYZ(_,h.x,h.y,h.z)}g.computeVertexNormals(),Ne(i,g,n)};r([[0,-.2,0],[-.1,.55,.05],[-.42,1.1,.12],[-.6,1.75,.1],[-1.15,2.25,.2]],.2),r([[-.3,.9,.1],[.2,1.5,-.1],[.75,1.95,-.15]],.11),r([[-.55,1.5,.1],[-1.2,1.6,.5],[-1.9,1.7,.6]],.08);const o=[[-1.25,2.55,.2,.85],[-.35,2.75,0,.85],[.75,2.3,-.15,.78],[-2,1.95,.6,.62],[.1,2.25,.55,.62],[-.7,2.3,-.65,.65]],a=new Ee,c=new Ee,l=new In,f=new Ee;for(const[p,d,u,g]of o){Ve(i,$e(4160086,.95),s.x+p,s.y+d,s.z+u,g*.84,g*.58,g*.84);for(let x=0;x<g*640;x++){c.set(qe()*2-1,qe()*2-1,qe()*2-1).normalize();const m=Ie(.86,1.08);a.set(s.x+p+c.x*g*m,s.y+d+c.y*g*.72*m,s.z+u+c.z*g*m);const h=Lt(c.y*.5+.5-c.x*.15,0,1);e.add(a,l.set(Ie(-.9,.9),Math.atan2(c.x,c.z)+Ie(-.8,.8),Ie(-.6,.6),"YXZ"),f.setScalar(Ie(1.05,1.75)),new Ue(4095832).lerp(new Ue(11128183),h*Ie(.7,1))),qe()<.12&&c.y>-.2&&t.add(a.addScaledVector(c,.06),l.set(qe(),qe()*6,0),f.setScalar(Ie(1,1.7)),qe()<.7?16775406:16364453)}}}const ir=Ss(15716266),Wn=Ss(12558474);function Wu(i,e,t,n,s,r){let o=e;for(;o<t-.02;){const a=Math.min(Ie(.2,.3),t-o),c=Ne(i,Mn(a-.018,.075,s*2+Ie(-.07,.07),.016),qe()<.7?ir:Wn,o+a/2,r-.038+Ie(-.006,.006),n+Ie(-.02,.02));c.rotation.y=Ie(-.012,.012),o+=a}}function Xu(i,e,t,n,s,r){bt(i,8345152,[e,t,n],[e,t+s,n],.045,.034),Jn(i,8345152,[[e,t+s-.1,n],[e+.12,t+s+.08,n],[e+.32,t+s+.02,n]],.02);const o=Je(i,e+.32,t+s-.16,n),a=new wt({color:16773327,emissive:16755022,emissiveIntensity:.75,roughness:.6});Ve(o,a,0,0,0,.115,.13,.115);for(const c of[-1,1])Ne(o,new yt(c>0?.05:.065,c>0?.065:.05,.035,16),r,0,c*.125);bt(o,8345152,[0,.13,0],[0,.18,0],.01)}function P_(i,e,t,n){const{x:s,y:r,z:o}=_n;Wu(e,-13.2,s,o,.98,r);for(const x of[-1,1])Bt(e,Wn,(s-13.2)/2,r-.14,o+x*.74,s+13.1,.14,.11,.02);for(let x=0;x<5;x++)for(const m of[-1,1]){const h=s-.16-x*1.5,_=o+m*1;bt(e,Wn,[h,-1,_],[h,r+(x%2?.16:.3),_],.105,.09,14),Ve(e,15058076,h,r+(x%2?.16:.3),_,.09,.02,.09),Ne(e,new an(.108,.02,6,18),15324075,h,r+.06,_).rotation.x=ft/2,Ne(e,new yt(.108,.115,.32,14),5073762,h,.04,_),x<4&&bt(e,Wn,[h,.25,_],[h-1.5,r-.2,_],.034)}for(let x=0;x<4;x++){const m=s-.16-x*1.5;Jn(e,15324075,[[m,r+.24,o-1],[m-.75,r+.08,o-1.02],[m-1.5,r+.22,o-1]],.018,12)}Xu(e,s-1,r,o-.86,1.85,15621965);const a=(x,m,h,_,S,M=.5)=>{const T=Je(e,x,m,h);T.rotation.y=_;for(const v of[-1,1]){for(let y=0;y<2;y++)Bt(T,ir,0,.1+y*.15,v*.2,M+.04,.12,.025,.008);Bt(T,ir,v*M/2,.16,0,.025,.27,.38,.008)}Bt(T,Wn,0,.04,0,M,.03,.4,.008);const w=Hl(S,M-.04);w.position.y=.17,w.scale.setScalar(.92),T.add(w)};a(s-2.3,r,o-.66,.1,"fruit"),a(s-2.95,r,o-.62,-.12,"flower"),a(s-5,r,o-.6,.06,"post");const c=Kn(256,192,x=>{x.fillStyle="#fff3df",x.fillRect(0,0,256,192),x.fillStyle="#ee5f4d",x.fillRect(0,0,256,52),x.fillStyle="#fff3df",x.font='700 34px "Songti SC","Noto Serif SC",serif',x.textAlign="center",x.fillText("气球早市",128,39),x.fillStyle="#5a2c34",x.font='600 27px "Songti SC","Noto Serif SC",serif',x.fillText("低处 ← 码头",128,98),x.fillText("高处 → 崖边",128,146)}),l=Je(i,s-3.95,r,o-.86);l.rotation.y=.1;const f=Je(l);for(const x of[-1,1])bt(f,Wn,[x*.44,0,0],[x*.44,1.32,0],.035);Bt(f,ir,0,.98,0,.98,.72,.05,.015);const p=Bt(f,4169668,0,1.42,.03,1.16,.05,.3,.02);p.rotation.x=.22,Ft(f),Ne(l,new bn(.88,.63),new wt({map:c,roughness:.9}),0,.98,.028).castShadow=!1;const d=new Ee,u=new In,g=new Ee;for(const[x,m,h,_]of[[-11.2,3.4,90,.75],[-11.9,-1.7,90,.8],[-8.6,-.2,34,.35],[7.2,1.7,60,.5],[9,3.1,80,.7]])for(let S=0;S<h;S++){const M=qe()*_t,T=Math.sqrt(qe())*_;if(n.add(d.set(x+Math.cos(M)*T,-.1,m+Math.sin(M)*T),u.set(Ie(-.16,.16),qe()*_t,Ie(-.1,.1)),g.set(1.5,Ie(3.5,7.5),1.2),[7315548,9286757,5212765][S%3]),S%11===0){const w=Ie(1.05,1.45),v=d.x,y=d.z;bt(e,9286757,[v,-.1,y],[v+.04,w,y],.012),Ve(e,10115640,v+.04,w,y,.038,.14,.038)}}for(const[x,m]of[[-9.7,3.4],[-9.1,3.9],[-8.3,3.5],[-10.3,4.2],[-7.6,-1],[6.6,2.6],[7.3,3.3],[6,3.2]]){const h=Ie(.2,.36),_=Ne(e,new yt(h,h*.95,.025,30,1,!1,qe()*6,5.7),[6266466,7909483][Math.floor(qe()*2)],x,.03,m);_.castShadow=!1,qe()<.62&&So(e,x+.05,.09,m,.15,qe()<.5?16774890:16296090)}}function L_(i,e){const{x:t,y:n,z:s}=vi;Wu(e,t,9,s,1.25,n);for(const _ of[-1,1])Bt(e,Wn,(t+9)/2,n-.15,s+_*.95,9-t,.15,.13,.02),bt(e,Wn,[t+.25,n-.18,s+_*.95],[8.5,n-1.75,s+_*.8],.075),bt(e,Wn,[t+.12,n-.2,s+_*1.18],[t+.12,n+.42,s+_*1.18],.065,.055),Ve(e,15058076,t+.12,n+.42,s+_*1.18,.07);Xu(e,t+.55,n,s-1.14,1.75,4169668);const r=Je(i),o=[],a=(_,S,M,T,w)=>{const v=Je(r,_,n,S);v.rotation.y=M;const y=Je(v);for(const P of[-1,1])bt(y,12157783,[P*.62,0,-.32],[P*.62,1.42,-.32],.035),bt(y,12157783,[P*.62,0,.34],[P*.62,1.12,.34],.03),bt(y,12157783,[P*.62,1.42,-.32],[P*.62,1.12,.34],.022);Ne(y,Mn(1.3,.05,.5,.015),ir,0,.46,.02);for(const P of[-1,1])Bt(y,Wn,P*.5,.22,.02,.06,.44,.4,.012);Ft(y);const N=D_(1.46,1.02,T),R=Ne(v,N,new wt({vertexColors:!0,side:Dt,roughness:.9}),0,1.47,-.4);R.rotation.x=.43;const D=bt(v,$e(T,.95),[-.72,1.5,-.37],[.72,1.5,-.37],.085,.085,16),I=Je(v,0,.49,.03),G=cl.map(P=>{const H=Hl(P,1.1);return H.visible=!1,I.add(H),H});o.push({cloth:R,roll:D,goods:I,sets:G,i:w})};a(8.35,s-1.45,.18,4169668,0),a(9.55,s-.9,-.55,15623506,1);const c=Ne(r,new bn(1.5,.95,20,1),new wt({map:N_(),roughness:1,side:Dt}),7.75,n+.012,s+.45);c.rotation.x=-ft/2,c.castShadow=!1;const l=Je(r),f=[15621965,16773596,4169668,16170322],p=new Ee(t+.55,n+1.75,s-1.14),d=new Ee(9.9,n+2.5,s-.5),u=_=>new Ee().lerpVectors(p,d,_).add(new Ee(0,-Math.sin(_*ft)*.35,0));Jn(l,15324075,Array.from({length:7},(_,S)=>u(S/6)),.012,22),bt(e,8345152,[9.9,n-.3,s-.5],[9.9,n+2.55,s-.5],.04,.03);const g=Array.from({length:12},(_,S)=>{const M=new go(new As([new ce(-.1,0),new ce(.1,0),new ce(0,-.24)])),T=Ne(l,M,new wt({color:f[S%4],side:Dt,roughness:.95}));return T.position.copy(u((S+.6)/12.2)),T.rotation.y=-.2,T});let x=0,m=null;const h=_=>{const S=x*x*(3-2*x);for(const M of o){const T=Lt(S*1.6-M.i*.35,0,1);M.cloth.scale.set(1,1,Math.max(.03,T)),M.cloth.visible=T>.02,M.roll.scale.set(1-T*.7,1,1-T*.7);const w=Lt(S*2-.85-M.i*.12,0,1);M.goods.scale.setScalar(Math.max(.001,w*(1+.35*Math.sin(w*ft)))),M.goods.visible=w>.01}c.scale.x=Math.max(.02,S),c.position.x=7+.75*S,g.forEach((M,T)=>M.rotation.x=(1-S)*1.45*(T%2?1:-1)+.14*Math.sin(_*2.2+T))};return{get open(){return x},get trade(){return m},update(_,S,M,T){if(T&&(x=0),M&&M!==m&&x<.3){m=M;for(const v of o)v.sets.forEach((y,N)=>y.visible=cl[N]===M)}x=Lt(x+((M&&M===m?1:0)?S/1.5:-S/.9),0,1),h(_)}}}function D_(i,e,t){const s=[],r=[],o=new Ue(t),a=new Ue(16773596),c=(f,p,d,u,g)=>{for(const x of[f,p,d,f,d,u])s.push(...x),r.push(g.r,g.g,g.b)};for(let f=0;f<9;f++){const p=(f/9-.5)*i,d=((f+1)/9-.5)*i,u=f%2?a:o,g=(x,m)=>[x,-.05*Math.sin(m*ft)+.018*Math.sin(x/i*_t*3)*m,e*m];for(let x=0;x<5;x++)c(g(p,x/5),g(p,(x+1)/5),g(d,(x+1)/5),g(d,x/5),u);for(let x=0;x<6;x++){const m=yn(p,d,x/6),h=yn(p,d,(x+1)/6),_=S=>-.1-.07*Math.sin(S*ft);c([m,0,e],[m,_(x/6),e+.01],[h,_((x+1)/6),e+.01],[h,0,e],u)}}const l=new Rt;return l.setAttribute("position",new Ke(s,3)),l.setAttribute("color",new Ke(r,3)),l.computeVertexNormals(),l}const N_=()=>Kn(384,256,(i,e,t)=>{i.fillStyle="#ee6552",i.fillRect(0,0,e,t);for(const[n,s]of["#fff1dc","#3f9fc4","#f6bd52","#fff1dc"].entries())i.strokeStyle=s,i.lineWidth=n===1?11:5,i.strokeRect(13+n*15,13+n*15,e-26-n*30,t-26-n*30);i.fillStyle="#fff1dc";for(let n=105;n<e-80;n+=44)for(let s=96;s<t-70;s+=34)i.beginPath(),i.moveTo(n,s-13),i.lineTo(n+15,s),i.lineTo(n,s+13),i.lineTo(n-15,s),i.fill()}),qu=new Un([[.262,-1.5],[.3,-1.4],[.47,-1.16],[.69,-.83],[.885,-.45],[.99,-.03],[.965,.31],[.83,.61],[.6,.81],[.3,.915],[0,.94]].map(([i,e])=>new Ee(i,e,0)));qu.arcLengthDivisions=300;const fo=i=>qu.getPointAt(i);function I_(i,e,t){const n=i*e,s=[],r=[],o=[],a=Array.from({length:i},()=>[qe()*9,Ie(.8,1.2)]);for(let f=0;f<=t;f++){const p=f/t,d=fo(p);for(let u=0;u<=n;u++){const g=u/n,x=(g-.5)*_t,m=g*i%1,h=a[Math.min(i-1,Math.floor(g*i))%i],_=Math.min(m,1-m)*2,S=Math.sin(ft*m)**.72*.052*h[1]*qt(d.x,.02,.6),M=(Math.sin(p*118+h[0])*.5+Math.sin(p*67+h[0]*3))*.0062*Math.exp(-_*5.5)*qt(_,0,.12),T=Math.sin(m*_t*2+h[0])*.012*(1-qt(p,.02,.34))*Math.sin(ft*m),w=d.x+S-.012*qt(d.x,.1,.6)+M+T;if(s.push(Math.sin(x)*w,d.y+(p<.001?.012*Math.cos(m*_t):0),Math.cos(x)*w),r.push(g,p),u<n&&f<t){const v=f*(n+1)+u;o.push(v,v+1,v+n+1,v+1,v+n+2,v+n+1)}}}const c=new Rt;c.setAttribute("position",new Ke(s,3)),c.setAttribute("uv",new Ke(r,2)),c.setIndex(o),c.computeVertexNormals();const l=c.attributes.normal;for(let f=0;f<=t;f++){const p=f*(n+1),d=p+n,u=l.getX(p)+l.getX(d),g=l.getY(p)+l.getY(d),x=l.getZ(p)+l.getZ(d),m=Math.hypot(u,g,x)||1;l.setXYZ(p,u/m,g/m,x/m),l.setXYZ(d,u/m,g/m,x/m)}return c}const U_=Kn(256,1024,(i,e,t)=>{i.fillStyle="#808080",i.fillRect(0,0,e,t);for(let n=0;n<420;n++){const s=qe()*t,r=qe()<.5?0:1,o=Ie(18,92),a=i.createLinearGradient(r?e:0,0,r?e-o:o,0),c=qe()<.5?"0,0,0":"255,255,255";a.addColorStop(0,`rgba(${c},${Ie(.1,.34)})`),a.addColorStop(1,`rgba(${c},0)`),i.strokeStyle=a,i.lineWidth=Ie(2,7),i.beginPath(),i.moveTo(r?e:0,s),i.quadraticCurveTo(r?e-o*.6:o*.6,s+Ie(-9,9),r?e-o:o,s+Ie(-22,22)),i.stroke()}for(let n=0;n<t;n+=128)i.fillStyle="#ffffff70",i.fillRect(0,n,e,5),i.fillStyle="#00000060",i.fillRect(0,n+5,e,3);for(const n of[0,e-9])i.fillStyle="#f0f0f0",i.fillRect(n,0,9,t);for(let n=0;n<t;n+=14)i.fillStyle="#202020",i.fillRect(11,n,3,8),i.fillRect(e-14,n,3,8)},!1);function F_(i,e,t){t.gores={value:e};const n=U_.clone();n.repeat.set(e,1),n.needsUpdate=!0;const s=new rp({map:i,bumpMap:n,bumpScale:1.6,side:Dt,roughness:.52,sheen:.55,sheenRoughness:.42,sheenColor:16770774,specularIntensity:.6,envMapIntensity:.85});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,t),r.vertexShader=`varying vec3 vO,vOut;uniform float time;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vO=position;vOut=normalize(mat3(modelMatrix)*normal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float slack=1.-smoothstep(-1.5,-.35,position.y);
          transformed+=normal*(sin(time*1.7+position.y*6.)*.0045+sin(time*4.3+atan(position.x,position.z)*6.+position.y*11.)*.011*slack);`),r.fragmentShader=`varying vec3 vO,vOut;uniform float fire,gores;
`+r.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 dye=diffuseColor.rgb;
          float seam=smoothstep(.93,1.,abs(fract(vMapUv.x*gores)-.5)*2.);
          vec3 sun=vec3(${Bi.toArray().map(o=>o.toFixed(4)).join(",")});
          // Sun entering the far wall, dyed twice, then leaving through this one.
          float through=smoothstep(-.55,.9,-dot(normalize(vOut),sun));
          outgoingLight+=dye*(dye*.55+.45)*vec3(1.,.90,.77)*through*.6*(1.-.5*seam);
          float reach=distance(vO,vec3(0.,-1.5,0.));
          float glow=fire*(exp(-reach*1.35)*2.5+.10);
          outgoingLight+=(dye*.9+vec3(.12,.05,.01))*vec3(1.42,.82,.42)*glow*(1.-.55*seam)*(gl_FrontFacing?1.:1.5);
        }
        #include <opaque_fragment>`)},s}const wf=(i,e,t,n,s)=>{i.setLineDash([7,6]),i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.stroke(),i.setLineDash([])};function Gs(i,e,t,n,s=8,r=.42,o=1){i.beginPath();for(let a=0;a<s*2;a++){const c=a*ft/s,l=a%2?n*r:n;i.lineTo(e+Math.sin(c)*l*o,t-Math.cos(c)*l)}i.fill()}const O_={coral(i,e,t,n,s){i.fillStyle=n%2?"#ee4f3e":"#e43f33",i.fillRect(0,0,t,e.h),i.fillStyle="#fff1dc",i.beginPath(),i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,e.y(.9)),i.quadraticCurveTo(t/2,e.y(.79),0,e.y(.9)),i.fill(),i.beginPath(),i.moveTo(0,e.y(.655)),i.lineTo(t,e.y(.655)),i.lineTo(t,e.y(.535)),i.bezierCurveTo(t*.86,e.y(.455),t*.14,e.y(.455),0,e.y(.535)),i.fill(),i.fillStyle="#4aa7ba",i.fillRect(0,e.y(.645),t,9),i.strokeStyle="#e8604a",i.lineWidth=7,i.beginPath(),i.moveTo(0,e.y(.555)),i.bezierCurveTo(t*.86,e.y(.477),t*.14,e.y(.477),t,e.y(.555)),i.moveTo(0,e.y(.555)),i.bezierCurveTo(t*.14,e.y(.475),t*.86,e.y(.475),t,e.y(.555)),i.stroke(),i.fillStyle=n%2?"#f5b94d":"#e8604a",Gs(i,t/2,e.y(.575),t*.25,8,.45),i.fillStyle="#ffe9c9",Gs(i,t/2,e.y(.73),t*.17,4,.33),i.beginPath(),i.arc(t/2,e.y(.42),t*.075,0,_t),i.arc(t/2,e.y(.385),t*.045,0,_t),i.fill(),i.fillStyle="#fff1dc",i.fillRect(0,e.y(.135),t,14),i.fillStyle=n%2?"#fff1dc":"#46a3b6",i.fillRect(0,e.y(.09),t,e.h)},cream(i,e,t,n){i.fillStyle="#fff0dc",i.fillRect(0,0,t,e.h),i.fillStyle=n%2?"#ef7460":"#fff0dc",i.fillRect(0,e.y(1),t,e.y(.7)),i.fillStyle="#ef7460",i.beginPath(),i.moveTo(0,e.y(.33)),i.quadraticCurveTo(t/2,e.y(.44),t,e.y(.33)),i.lineTo(t,e.y(.24)),i.quadraticCurveTo(t/2,e.y(.35),0,e.y(.24)),i.fill();const s=e.y(n%2?.52:.58);for(let r=0;r<5;r++)i.fillStyle=n%2?"#f08a7a":"#6eb9c4",i.beginPath(),i.arc(t/2+Math.sin(r*_t/5)*t*.13,s-Math.cos(r*_t/5)*t*.13,t*.1,0,_t),i.fill();i.fillStyle="#f6bd52",i.beginPath(),i.arc(t/2,s,t*.075,0,_t),i.fill(),i.fillStyle="#6eb9c4",i.fillRect(0,e.y(.1),t,e.h)},sky(i,e,t,n){i.fillStyle="#3f9fc4",i.fillRect(0,0,t,e.h),i.fillStyle="#f7f6ea";for(const s of[.78,.6,.42,.24])i.beginPath(),i.moveTo(0,e.y(s)),i.lineTo(t/2,e.y(s+.07)),i.lineTo(t,e.y(s)),i.lineTo(t,e.y(s-.075)),i.lineTo(t/2,e.y(s-.005)),i.lineTo(0,e.y(s-.075)),i.fill();i.fillStyle="#ee6552",i.fillRect(0,e.y(.09),t,e.h)},butter(i,e,t,n){i.fillStyle=n%2?"#f7c65f":"#fff0d2",i.fillRect(0,0,t,e.h),i.fillStyle="#ee6a50",i.beginPath(),i.moveTo(0,e.y(.5)),i.lineTo(t,e.y(.5)),i.lineTo(t/2,e.y(.41)),i.fill(),i.fillRect(0,e.y(.53),t,9),i.fillRect(0,e.y(.09),t,e.h)},mint(i,e,t,n){i.fillStyle="#8fcfc0",i.fillRect(0,0,t,e.h),i.fillStyle="#fff8e8";for(let s=0;s<9;s++){i.beginPath();const r=.17+s*.085+n%2*.042;i.ellipse(t/2,e.y(r),t*.17,t*.12,0,0,_t),i.fill()}i.fillRect(0,e.y(.09),t,e.h)},blush(i,e,t,n){i.fillStyle="#f7b7a8",i.fillRect(0,0,t,e.h);const s=["#fff0e2","#ef7f6e","#f7b7a8"];for(let r=0;r<9;r++){i.fillStyle=s[r%3];const o=e.y(.92-r*.09);i.beginPath(),i.moveTo(0,o),i.quadraticCurveTo(t/2,o+e.h*.09,t,o),i.lineTo(t,o+e.h*.09),i.quadraticCurveTo(t/2,o+e.h*.18,0,o+e.h*.09),i.fill()}},dusk(i,e,t,n){i.fillStyle="#25617f",i.fillRect(0,0,t,e.h),i.fillStyle="#ffe3a8",Gs(i,t*.5,e.y(n%2?.62:.74),t*.2,5,.45),Gs(i,t*.3,e.y(n%2?.44:.52),t*.09,5,.45),Gs(i,t*.7,e.y(n%2?.34:.4),t*.07,5,.45),i.fillStyle="#ef6a54",i.fillRect(0,e.y(.28),t,e.h*.05),i.fillStyle="#fff1dc",i.fillRect(0,e.y(.1),t,e.h)}};function z_(i,e,t,n){return Kn(t,t/2,(s,r,o)=>{const a=r/e,c={h:o,y:l=>(1-l)*o};for(let l=0;l<e;l++)s.save(),s.translate(l*a,0),s.beginPath(),s.rect(0,0,a+1,o),s.clip(),O_[i](s,c,a,l),s.restore();for(let l=0;l<260;l++){const f=qe()*r,p=qe()*o,d=Ie(20,110)*(t/2048),u=s.createRadialGradient(f,p,0,f,p,d),g=qe()<.5?"90,20,40":"255,240,210";u.addColorStop(0,`rgba(${g},.045)`),u.addColorStop(1,`rgba(${g},0)`),s.fillStyle=u,s.fillRect(f-d,p-d,d*2,d*2)}s.fillStyle="rgba(70,20,40,.05)";for(let l=0;l<r;l+=4)s.fillRect(l,0,1,o);s.fillStyle="rgba(255,255,255,.05)";for(let l=0;l<o;l+=4)s.fillRect(0,l,r,1);s.lineWidth=Math.max(1,t/1024);for(let l=0;l<=e;l++)s.fillStyle="rgba(96,22,34,.42)",s.fillRect(l*a-1.5,0,3,o),s.strokeStyle="rgba(255,238,214,.55)",wf(s,l*a-6,0,l*a-6,o),wf(s,l*a+6,0,l*a+6,o);for(let l=1;l<8;l++)s.fillStyle="rgba(96,22,34,.16)",s.fillRect(0,l*o/8,r,2);if(n){const l=[[.035,.46,.05,.1,-.14,"#fbe3bd","#46a3b6"],[.93,.36,.042,.075,.2,"#58aebb","#fff1dc"],[.965,.77,.055,.07,.1,"#f6c15a","#e8604a"],[.075,.27,.036,.06,.24,"#fff1dc","#e8604a"],[.89,.6,.032,.066,-.1,"#8fc6b4","#fff1dc"]];for(const[f,p,d,u,g,x,m]of l){s.save(),s.translate(f*r,c.y(p)),s.rotate(g);const h=d*r,_=u*o;s.fillStyle="rgba(80,16,30,.35)",s.fillRect(-h/2+4,-_/2+6,h,_),s.fillStyle=x,s.fillRect(-h/2,-_/2,h,_),s.fillStyle=m;for(let S=-2;S<=2;S++)for(let M=-2;M<=2;M++)s.beginPath(),s.arc(S*h/5.5,M*_/5.5,4,0,_t),s.fill();s.strokeStyle="#5b2b3a",s.lineWidth=3,s.setLineDash([11,8]),s.strokeRect(-h/2+6,-_/2+6,h-12,_-12),s.restore()}}})}const B_=new Float32Array([-1,0,0,1,0,0,-.85,.5,0,.85,.5,0,0,1,0]),k_=`vec3(${Bi.toArray().map(i=>i.toFixed(3)).join(",")})`;function Tf(i,e,t,n,s,r){const o=new Ol;o.setAttribute("position",new Sn(B_,3)),o.setIndex([0,1,2,2,1,3,2,3,4]);const a=new Float32Array(n*3),c=new Float32Array(n*3),l=new Float32Array(n*3),f=new Float32Array(n*3),p=new Float32Array(n),d=new Ue,u=new Ee,g=new Ee;for(let h=0;h<n;h++){const _=1-2*(h+.5)/n,S=h*2.39996+qe()*.5,M=Math.sqrt(1-_*_);u.set(M*Math.cos(S),_,M*Math.sin(S)),u.clone().multiply(t).toArray(a,h*3),u.divide(t).normalize();const T=Math.sin(a[h*3]*34+5*Math.sin(a[h*3+2]*19))+Math.sin(a[h*3+1]*31+a[h*3+2]*23);g.set(.3*Math.sin(T*3),-.8,-.45),g.addScaledVector(u,-g.dot(u)).normalize().applyAxisAngle(u,T*.6+(qe()-.5)),u.toArray(c,h*3),g.toArray(l,h*3),d.set(r).multiplyScalar(.84+qe()*.2+T*.055),d.toArray(f,h*3),p[h]=.75+qe()*.5+T*.12}for(const[h,_]of Object.entries({root:a,axis:c,grain:l,shade:f}))o.setAttribute(h,new Ei(_,3));o.setAttribute("size",new Ei(p,1));const x=new dt(o,new pn({side:Dt,uniforms:{len:{value:s}},vertexShader:`attribute vec3 root,axis,grain,shade;attribute float size;uniform float len;varying vec3 tint;
      void main(){
        float t=position.y,L=len*size;
        vec3 tip=axis*L*(.95-.5*t)+grain*L*(.35+.75*t);
        vec3 a=(modelViewMatrix*vec4(root,1.)).xyz,b=mat3(modelViewMatrix)*tip;
        vec3 side=normalize(cross(b,a));
        gl_Position=projectionMatrix*vec4(a+b*t+side*position.x*length(b)*.24*(1.-t*.4),1.);
        vec3 n=normalize(mat3(modelMatrix)*axis);
        float sun=max(0.,dot(n,${k_})*.85+.15);
        float rim=pow(1.-abs(dot(normalize(a),normalize(normalMatrix*axis))),2.5);
        tint=shade*(vec3(.74,.73,.71)+n.y*.14+vec3(.86,.70,.50)*sun)*(.58+.6*t)+vec3(.5,.40,.28)*rim*.22*t;
      }`,fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));x.position.copy(e),x.frustumCulled=!1,i.add(x);const m=new dt(new It(1,28,20),new wt({color:new Ue(r).multiplyScalar(.7),roughness:1}));return m.scale.copy(t),m.position.copy(e),m.castShadow=m.receiveShadow=!0,i.add(m),x}const Hs=new B;function xn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Hs.copy(e),Hs[n]=0,Hs.normalize();const l=.5*o/(o+a),f=1-Hs.angleTo(i)/c;return Math.sign(Hs[t])===1?f*l:a/(o+a)+l+l*(1-f)}class Vl extends ui{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new B,l=new B,f=new B(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,x=new B,m=.5/o;for(let h=0,_=0;h<p.length;h+=3,_+=2)switch(c.fromArray(p,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),p[h+0]=f.x*Math.sign(c.x)+l.x*r,p[h+1]=f.y*Math.sign(c.y)+l.y*r,p[h+2]=f.z*Math.sign(c.z)+l.z*r,d[h+0]=l.x,d[h+1]=l.y,d[h+2]=l.z,Math.floor(h/g)){case 0:x.set(1,0,0),u[_+0]=xn(x,l,"z","y",r,n),u[_+1]=1-xn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),u[_+0]=1-xn(x,l,"z","y",r,n),u[_+1]=1-xn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),u[_+0]=1-xn(x,l,"x","z",r,e),u[_+1]=xn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),u[_+0]=1-xn(x,l,"x","z",r,e),u[_+1]=1-xn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),u[_+0]=1-xn(x,l,"x","y",r,e),u[_+1]=1-xn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),u[_+0]=xn(x,l,"x","y",r,e),u[_+1]=1-xn(x,l,"y","x",r,t);break}}static fromJSON(e){return new Vl(e.width,e.height,e.depth,e.segments,e.radius)}}const G_=(...i)=>new B(...i),fs=Math.PI,H_=Math.sin,V_=Math.cos;function W_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function X_(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Nl(n);return s.colorSpace=rn,s.wrapS=s.wrapT=Fi,s.anisotropy=4,s}const ca=new Map;function ys(i,e){return ca.has(i)||ca.set(i,e()),ca.get(i)}const Fn=(i,e=.67,t=0,n={})=>new wt({color:i,roughness:e,metalness:t,...n});function q_(i){return i.isMaterial?i:ys(i,()=>Fn(i))}const Y_=Fn(16760152,.25,.65),Z_=Fn(16768649,.21,.5),fa=Fn(1062473,.35,.22),qr=Fn(16772543,.4),Ys=Fn(16775655,.21),Bn=Fn(14041141,.31,.12),Af=4204855,J_=10242353;function sn(i,e=0,t=0,n=0){const s=new dn;return i.add(s),s.position.set(e,t,n),s}function bs(i,e,t,n=0,s=0,r=0){const o=new dt(e,q_(t));return o.position.set(n,s,r),i.add(o),o.castShadow=o.receiveShadow=!0,o}function as(i,e,t,n,s,r,o,a,c=0,l=2){if(!c){const f=bs(i,ys("box",()=>new ui),e,t,n,s);return f.scale.set(r,o,a),f}return bs(i,ys(["b",r,o,a,c,l].join(),()=>new Vl(r,o,a,l,c)),e,t,n,s)}function Pt(i,e,t,n,s,r,o=r,a=r,c=20){const l=bs(i,ys("s"+c,()=>new It(1,c,Math.round(c*.7))),e,t,n,s);return l.scale.set(r,o,a),l}function Zs(i,e,t,n,s,r,o,a=r,c=28){const l=bs(i,ys(["c",a/r,c].join(),()=>new yt(1,a/r,1,c)),e,t,n,s);return l.scale.set(r,o,r),l}function $_(i,e,t,n,s,r,o,a=r,c){const l=Zs(i,e,t,n,s,r,o,a,c);return l.rotation.x=fs/2,l}function si(i,e,t,n,s,r,o,a=!1,c=36){const l=bs(i,ys(["r",o/r,c].join(),()=>new an(1,o/r,8,c)),e,t,n,s);return l.scale.setScalar(r),a&&(l.rotation.x=fs/2),l}function Rf(i,e,t,n=.03,s=18){return bs(i,new Zn(new Un(t.map(r=>G_(...r))),s,n,8,!1),e)}function ua(i){const e=new Map;i.updateWorldMatrix(!0,!0);const t=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.material.transparent)return;const s=[n.geometry.id,n.material.id,n.castShadow,n.receiveShadow].join();e.has(s)||e.set(s,[]),e.get(s).push(n)});for(const n of e.values()){if(n.length<2)continue;const s=n[0],r=new js(s.geometry,s.material,n.length);r.castShadow=s.castShadow,r.receiveShadow=s.receiveShadow,n.forEach((o,a)=>{r.setMatrixAt(a,new gt().multiplyMatrices(t,o.matrixWorld)),o.removeFromParent()}),i.add(r)}}function Wl(i,e=!1){const t=W_(84),n=X_(256,256,(s,r,o)=>{if(s.fillStyle="#fff",s.fillRect(0,0,r,o),e){s.fillStyle="#af243690";for(let a=0;a<4;a++)s.fillRect(a*64,0,32,o),s.fillRect(0,a*64,r,32)}for(let a=0;a<25e3;a++)s.fillStyle="rgba(52,14,48,"+t()*.106+")",s.fillRect(t()*r,t()*o,1,2)});return Fn(i,.91,0,{map:n})}const ls=Wl(16772562),ha=Wl(16159804),K_=Wl(3245784),Cf=Fn(16762158),Yu=Fn(3284265,.21),da=Fn(16545315,.39);function Q_(i,e,t,n){const s=sn(i,0,t,n);for(let r of[-1,1]){const o=sn(s,e*r,0,0);o.rotation.y=r*.32,Pt(o,Yu,0,0,0,.074,.097,.049),Pt(o,Ys,-.018,.042,.043,.022,.022,.012,12)}return s}function j_(i="chef"){const e=i==="ski",t=i==="chef",n=new dn,s=sn(n),r=sn(s,0,1.285,0),o=sn(r),a=sn(s),c=[],l=t?Ys:e?2463430:Cf,f=t?ha:e?ls:Cf;Pt(a,l,0,.62,0,.532,.621,.446);for(let u of[-1,1]){Pt(a,e?J_:t?ls:da,u*.283,.16,.177,.211,.166,.292);const g=sn(s,u*.443,.868,0);c.push(g),Pt(g,f,.098*u,-.19,.097,.156,.291,.222).rotation.z=u*.45,t&&Pt(g,ls,.172*u,-.324,.134,.154,.16,.189)}Pt(o,f,0,.069,0,.751,.632,.626,36);const p=Q_(r,.286,.074,.571);for(let u of[-1,1]){if(t){const x=sn(o,.493*u,.506,.022);x.rotation.z=-.38*u,Zs(x,ha,0,.047,0,.044,.525,.277,20),Pt(x,ha,0,.292,0,.056,.062,.054),Pt(x,16750976,0,.116,.122,.121,.17,.074).rotation.x=-.381;for(let m=0;m<2;m++)Rf(o,Af,[[u*.416,-.106-m*.074,.483],[u*.608,-.105-m*.124,.445],[u*.805,-.064-m*.184,.376]],.012)}else e&&(Pt(o,ls,u*.522,.443,.016,.216,.212,.18),Pt(o,12351067,u*.522,.457,.123,.122,.121,.083));const g=Pt(o,16746865,u*.435,-.073,.498,.116,.066,.041);g.rotation.y=u*.638}if(t||e){Pt(o,t?ls:16765595,0,-.153,.542,.274,.185,.102),Pt(o,Yu,0,-.051,.656,.092,.062,.044);for(let u of[-1,1])Rf(o,Af,[[0,-.076,.656],[u*.011,-.164,.651],[u*.087,-.182,.651],[u*.135,-.149,.636]],.017)}else Pt(o,da,0,-.139,.601,.218,.067,.193),Pt(o,da,0,-.072,.616,.24,.081,.212);const d=sn(s);if(t){for(let g=-1;g<=1;g++)Pt(o,13194532,g*.157,.425,.503-Math.abs(g)*.065,.048,.146,.049).rotation.x=-.612;for(const g of[-1,1])Pt(o,ls,g*.225,-.272,.375,.283,.202,.101);const u=sn(o,-.077,.613,-.037);u.rotation.z=.115,Zs(u,Ys,0,.113,0,.523,.372,.459),si(u,qr,0,.026,0,.466,.025,!0);for(let g=-1;g<=1;g++)Pt(u,Ys,g*.362,.433-Math.abs(g)*.069,.019,.339,.344,.421);for(let g=0;g<2;g++)Pt(a,Y_,.128,.506+g*.178,.439,.043);si(a,Bn,0,.891,0,.446,.073,!0);for(let g of[-1,1])Pt(a,Bn,g*.124,.842,.495,.143,.086,.06).rotation.z=g*.31}else if(e){const u=sn(o,-.091,.43,0);u.rotation.z=.12,Pt(u,K_,0,.135,0,.59,.431,.532),si(u,fa,0,.006,0,.543,.095,!0),si(u,6871535,0,.2,0,.53,.036,!0),Pt(u,qr,0,.591,0,.163);for(let x=0;x<16;x++)Pt(u,qr,.551*H_(x*fs/8),.276,.49*V_(x*fs/8),.033,.036,.032,10);si(a,Bn,0,.812,0,.502,.096,!0),as(a,Bn,.205,.581,.419,.206,.449,.111,.052).rotation.z=.236;const g=sn(d,-.551,.057,.582);g.rotation.z=.179;for(let x of[-1,1]){const m=sn(g,.097*x,0,x*.064);m.rotation.z=x*.057,as(m,Bn,0,1.023,0,.212,2.006,.094,.046),Pt(m,Bn,0,2.032,.062,.106,.145,.093),as(m,fa,0,.821,.061,.197,.397,.087,.039);for(let h=0;h<2;h++)as(m,h?qr:Z_,0,1.691+h*.132,.05,.214,.083,.018)}}else{const u=sn(o,.071,.475,0);u.rotation.z=-.144,Zs(u,16362560,0,.013,0,.783,.073,.811),Zs(u,16364362,0,.143,0,.449,.296,.54);for(let x=0;x<5;x++)si(u,15177518,0,.056+x*.051,0,.525-x*.016,.011,!0);si(u,Bn,0,.095,0,.514,.053,!0);for(let x of[-1,1])$_(o,fa,x*.239,.392,.501,.172,.059),si(o,Bn,x*.239,.392,.539,.164,.033),as(o,7785948,x*.231,.416,.534,.057,.206,.02).rotation.z=-.55;as(o,Bn,0,.424,.47,.164,.045,.065);const g=sn(d,0,.569,.03);si(g,Ys,0,0,0,.553,.182,!0,48);for(let x=0;x<6;x++){const m=new dt(new an(.553,.187,12,8,.51),Bn);m.rotation.x=fs/2,m.rotation.z=x*fs/3,g.add(m)}}return ua(o),ua(a),ua(d),{root:n,g:s,head:r,eye:p,arms:c,gear:d}}const Zu=2826276;function Xl(i,e,t,n,s,r){const o=Je(i,e,t,n);return o.rotation.y=r,Ve(o,$e(Zu,.2),0,0,0,s*.82,s,s*.5),Ve(o,$e(16777215,.2),s*.24,s*.36,s*.38,s*.3),Ve(o,$e(16777215,.2),-s*.24,-s*.34,s*.4,s*.13),o}const ul=new It(1,34,24);{const i=ul.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),s=i.getZ(e);const r=Math.max(0,-s);n+=r**2.4*.62-Math.max(0,s)**2*.05,t*=1-r**1.6*.62,s-=r**3*.18,i.setXYZ(e,t,n,s)}ul.computeVertexNormals()}const Pf=new It(1,12,8);function ev(i){const e=new dn,t=Je(e,0,.2,0),n=Je(t),s=Je(t,0,.35,.13),r=Je(s),o=$e([16775920,16768906,16775920,15983823,16775920,16768906][i%6],.86),a=$e([15655896,15976032,15655896,14138782,15655896,15976032][i%6],.9),c=$e(16091692,.42);Ne(n,ul,o,0,.11,0).scale.set(.225,.2,.275);for(let h=-1;h<=1;h++){const _=Ne(n,Pf,h?a:o,h*.035,.29,-.31);_.scale.set(.034,.03,.1),_.rotation.set(.85,h*.35,0)}Ve(r,o,0,.13,0,.182,.172,.176);for(const h of[-1,1])Ve(r,o,h*.078,.075,.075,.105,.09,.1),Xl(r,h*.102,.155,.142,.031,h*.62),Ve(r,16295320,h*.128,.092,.128,.03,.019,.016).rotation.y=h*.72;const f=Ve(r,c,0,.088,.212,.078,.026,.084);f.rotation.x=.1,Ve(r,c,0,.108,.166,.045,.034,.045),Ve(r,$e(14379554,.5),0,.064,.196,.06,.017,.066);for(const h of[-1,1])Ve(r,10700829,h*.022,.122,.205,.006,.004,.009);const p=[15621965,4169668,16170322,4169668,8240013,15621965][i%6],d=Ne(n,new an(.128,.034,10,28),$e(p,.9),0,.345,.115);if(d.rotation.x=ft/2-.1,i%2===0){const h=Ne(n,new po(.075,.15,3),$e(p,.9),0,.275,.247);h.rotation.set(ft+.32,0,0),h.scale.z=.3}const u=Je(r,0,.268,-.012);if(i%6===0)u.rotation.z=-.13,Ne(u,new yt(.21,.222,.018,30),$e(15912067,.9)),Ne(u,new yt(.105,.125,.09,26),$e(15912067,.9),0,.045),Ne(u,new yt(.126,.129,.032,26),$e(15621965,.9),0,.02),So(u,.11,.03,.08,.045,16774114);else if(i%6===2)u.position.y=.262,u.rotation.z=.2,Ve(u,$e(4163240,.95),.02,.018,0,.158,.056,.15),bt(u,4163240,[.02,.06,0],[.03,.105,0],.011);else if(i%6===3){for(const h of[-1,1])Ve(u,$e(15621965,.9),h*.07,.01,.03,.065,.045,.026).rotation.z=h*.45;Ve(u,$e(15621965,.9),0,.008,.035,.026)}else if(i%6===4)Ne(u,new yt(.1,.112,.11,26),$e(16773596,.9),0,.03),Ne(u,new yt(.114,.116,.03,26),$e(4169668,.9),0,0);else for(const h of[-1,1])Jn(u,o,[[0,-.01,0],[h*.01,.045,-.02],[h*.035,.07,-.05]],.011,6);Ft(n),Ft(r);const g=[-1,1].map(h=>{const _=Je(t,h*.2,.2,.03);for(let S=0;S<3;S++){const M=Ne(_,Pf,S?a:o,h*(.018-S*.005),-.035-S*.028,-.05-S*.045);M.scale.set(.034,.085-S*.012,.14-S*.018),M.rotation.x=-.32}return Ft(_)}),x=[-1,1].map(h=>{const _=Je(e,h*.088,.155,0);bt(_,c,[0,0,0],[0,-.13,0],.02);for(const S of[-.5,0,.5])Ve(_,c,Math.sin(S)*.055,-.142,.03+Math.cos(S)*.035,.021,.012,.055).rotation.y=S;return Ft(_)}),m=Je(t,0,.13,.33);return{root:e,head:s,hold:m,height:.75,pose(h,_,S){const M=h*11+i,T=1-_;x[0].rotation.x=Math.sin(M)*.7*_+S*.8,x[1].rotation.x=-Math.sin(M)*.7*_+S*.8,t.rotation.z=Math.sin(M)*.13*_,t.position.y=.2+Math.abs(Math.cos(M))*.025*_+Math.sin(h*2.3+i*2)*.006,t.rotation.x=-.1*S,g.forEach((v,y)=>{const N=S?.9+Math.sin(h*34)*.75:.06*Math.sin(h*2.1+i);v.rotation.z=(y?1:-1)*N});const w=Math.sin(h*.55+i*1.9);s.rotation.y=T*.55*Math.sign(w)*Math.max(0,Math.abs(w)-.35)*1.5,s.rotation.z=T*.12*Math.sin(h*.8+i*3),s.rotation.x=-.05+.05*Math.sin(h*1.6+i),s.position.z=.13+Math.sin(M*2)*.016*_}}}function tv(i){const e=new dn,t=Je(e,0,.44,0),n=Je(t,0,.245,.33),s=Je(n),r=[16774886,15981760,16775922][i%3],o=$e([16772829,14925204,7035482][i%3],.85),a=$e(12032632,.55);Tf(t,new Ee(0,0,-.03),new Ee(.235,.23,.35),3600,.078,r),Tf(t,new Ee(0,.13,.235),new Ee(.145,.19,.15),1300,.07,r),Ve(s,o,0,.1,.03,.128,.135,.145),Ve(s,o,0,.035,.155,.083,.078,.13).rotation.x=.24,Ve(s,$e(16103077,.7),0,.02,.263,.052,.04,.028);for(const _ of[-1,1]){Ve(s,8145474,_*.021,.027,.287,.009,.007,.006),Xl(s,_*.1,.112,.112,.03,_*.9);const S=Je(s,_*.115,.115,-.02);S.rotation.set(.1,_*.3,-_*.38),Ve(S,o,_*.075,0,0,.095,.03,.045),Ve(S,16103077,_*.08,-.004,.022,.066,.018,.028);const M=new Un([new Ee(_*.052,.19,0),new Ee(_*.082,.33,-.03),new Ee(_*.125,.385,-.14),new Ee(_*.17,.33,-.235)]),T=new Zn(M,26,.036,9),w=T.attributes.position,v=new Ee,y=new Ee;for(let N=0;N<w.count;N++){const R=Math.floor(N/10)/26;M.getPointAt(R,v),y.fromBufferAttribute(w,N).sub(v).multiplyScalar((1-R*.86)*(1+.1*Math.sin(R*70))).add(v),w.setXYZ(N,y.x,y.y,y.z)}T.computeVertexNormals(),Ne(s,T,a)}for(let _=0;_<5;_++)Ve(s,r,(_-2)*.034,.222-Math.abs(_-2)*.008,.045,.036,.042,.045);const c=Ne(s,new po(.042,.15,10),r,0,-.09,.17);c.rotation.x=ft+.12,Ft(s);const l=[15621965,4169668,16170322][i%3],f=Je(t),p=Ne(f,new an(.178,.026,10,30),$e(l,.85),0,.19,.27);p.rotation.x=ft/2-.5,Ve(f,new wt({color:15908181,metalness:.6,roughness:.3}),0,.075,.45,.042,.047,.042);const d=new It(1,28,8,0,_t,0,1.12);Ne(f,d,$e(l,.95),0,.03,-.08).scale.set(.325,.33,.225);const g=Ne(f,new an(.9,.055,6,40),$e(16773596,.95),0,.03+.33*Math.cos(1.12),-.08);g.rotation.x=ft/2,g.scale.set(.325,.225,.3),Ft(f);const x=[];for(const _ of[.19,-.23])for(const S of[-1,1]){const M=Je(e,S*.12,.34,_);bt(M,o,[0,.02,0],[0,-.27,0],.052,.036),bt(M,$e(5915968,.5),[0,-.27,.004],[0,-.34,.008],.04,.05),x.push(Ft(M))}const m=Je(t,0,.12,-.37);Ve(m,r,0,.05,-.02,.045,.085,.045);const h=Je(n,0,-.03,.3);return{root:e,head:n,hold:h,height:.95,pose(_,S,M){const T=_*9+i;x.forEach((v,y)=>{const N=y===0||y===3?0:ft;v.rotation.x=Math.sin(T+N)*.55*S+(y<2?-.9:.8)*M}),t.position.y=.44+Math.abs(Math.sin(T))*.022*S+Math.sin(_*2+i)*.004,t.rotation.x=-.14*M,m.rotation.z=Math.sin(_*9+i)*.35;const w=Math.max(0,Math.sin(_*.42+i*2.2))**6*(1-S)*(1-M);n.rotation.x=.05*Math.sin(_*1.5+i)+w*.55,n.rotation.y=(1-S)*.4*Math.sin(_*.5+i*1.4),n.rotation.z=w*Math.sin(_*16)*.03}}}function nv(i,e){const t=new dn,n=Je(t),s=Je(n,0,.52,0),r=$e(i,.92),o=Je(n);Ve(o,$e(e,.9),0,.27,0,.18,.235,.16),Ve(o,16774886,0,.27,.09,.12,.15,.085);for(const c of[-1,1])Ve(o,r,c*.1,.05,.075,.07,.05,.105),Ve(o,r,c*.17,.32,.08,.056,.12,.065).rotation.z=c*.45;Ft(o);const a=Je(s);Ve(a,r,0,.1,0,.2,.178,.178),Ve(a,16774886,0,.048,.138,.085,.056,.055),Ve(a,14707298,0,.075,.192,.022,.015,.012);for(const c of[-1,1]){Xl(a,c*.092,.122,.15,.029,c*.5),Ve(a,16295320,c*.132,.06,.122,.033,.019,.014).rotation.y=c*.8;const l=Je(a,c*.078,.24,-.02);l.rotation.z=-c*.17,Ve(l,r,0,.13,0,.052,.17,.036),Ve(l,16298916,0,.13,.025,.03,.125,.02)}return Ft(a),{root:t,body:n,head:s}}function iv(i){const e=j_(i);i==="ski"&&(e.gear.visible=!1),e.root.scale.setScalar(.4);for(const t of e.arms)Ft(t);return{root:e.root,body:e.g,head:e.head}}function sv(i){const e=i==="chef"||i==="ski"?iv(i):nv(...{rose:[16774374,15627360],honey:[14264440,6270621],ash:[12170941,16170322]}[i]),t=i.length;return{root:e.root,pose(n,s){e.head.rotation.y+=(s-e.head.rotation.y)*.06,e.head.rotation.z=.07*Math.sin(n*1.2+t),e.body.position.y=Math.abs(Math.sin(n*1.9+t))*.03}}}function rv(i){const e=Je(i),t=Je(e),n=$e(16775920,.9),s=Je(t,0,.02,-.42);Ve(s,n,0,.08,0,.17,.15,.17);const r=Ve(s,$e(16091692,.42),0,.12,.19,.075,.026,.085);r.rotation.x=-.3;for(const a of[-1,1])Jn(s,Zu,[[a*.055,.17,.128],[a*.085,.155,.128],[a*.115,.16,.105]],.007,6),Ve(s,16295320,a*.115,.09,.125,.026,.02,.014);const o=Je(s,0,.18,-.06);return o.rotation.x=-.35,Ve(o,2449791,0,.02,0,.15,.07,.14),Ne(o,new yt(.135,.14,.04,24),15623506,0,0,0),Ve(o,1522770,0,-.02,.13,.1,.012,.07),Ft(s),{g:e,head:s}}const ov=Kn(256,256,(i,e,t)=>{i.fillStyle="#7a4a2c",i.fillRect(0,0,e,t);const n=32;for(let s=0;s<t;s+=n/2)for(let r=-n;r<e+n;r+=n){const o=s/(n/2)%2*(n/2),a=i.createLinearGradient(0,s,0,s+n/2),c=qe()*14;a.addColorStop(0,`rgb(${150+c},${98+c},58)`),a.addColorStop(.35,`rgb(${232+c},${184+c},122)`),a.addColorStop(1,`rgb(${140+c},${86+c},50)`),i.fillStyle=a,i.beginPath(),i.roundRect(r+o+2,s+1,n-4,n/2-2,7),i.fill()}}),av=i=>{const e=ov.clone();return e.repeat.set(i,1),e.needsUpdate=!0,new wt({map:e,bumpMap:e,bumpScale:2.2,roughness:.82})};function ki(i,e,t,n=.42){const s=Math.cos(i),r=Math.sin(i);return[Math.sign(s)*Math.abs(s)**n*e,Math.sign(r)*Math.abs(r)**n*t]}const bo=(()=>{const e=[0];let[t,n]=ki(0,1.4,1);for(let s=1;s<=2880;s++){const[r,o]=ki(s/2880*_t,1.4,1);e.push(e[s-1]+Math.hypot(r-t,o-n)),t=r,n=o}return s=>{const r=(s%1+1)%1*e[2880];let o=0,a=2880;for(;a-o>1;){const c=o+a>>1;e[c]<=r?o=c:a=c}return(o+(r-e[o])/(e[a]-e[o]||1))/2880*_t}})();function lv(i,e,t,n=72){const s=[],r=[],o=[];t.forEach(([c,l,f],p)=>{for(let d=0;d<=n;d++){const[u,g]=ki(bo(d/n),i*l,e*l);if(s.push(u,c,g),r.push(d/n,f??p/(t.length-1)),d<n&&p<t.length-1){const x=p*(n+1)+d;o.push(x,x+n+1,x+1,x+1,x+n+1,x+n+2)}}});const a=new Rt;return a.setAttribute("position",new Ke(s,3)),a.setAttribute("uv",new Ke(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function pa(i,e,t,n){const s=new Un(Array.from({length:40},(r,o)=>{const[a,c]=ki(bo(o/40),i,e);return new Ee(a,t,c)}),!0);return new Zn(s,100,n,9,!0)}const Lf=new Ue(16773596);function cv(i,e,t,n,s){const o=[[.5,n+.02],[.52,n],[.72,yn(n,t,.42)-.035],[.95,yn(n,t,.8)-.02],[1.17,t],[1.175,t-.085],[1.17,t-.17]],a=[],c=[],l=[],f=new Ue,p=new Ue(s);o.forEach(([x,m],h)=>{for(let _=0;_<=144;_++){const[S,M]=ki(bo(_/144),i*x,e*x),T=_/144*24,w=h===o.length-1?Math.abs(Math.sin(T*ft))*.085-.03:0;if(a.push(S,m-w,M),f.copy(Math.floor(T+1e-4)%2?Lf:p),c.push(f.r,f.g,f.b),_<144&&h<o.length-1){const v=h*145+_;l.push(v,v+144+1,v+1,v+1,v+144+1,v+144+2)}}});const d=new Rt;d.setAttribute("position",new Ke(a,3)),d.setAttribute("color",new Ke(c,3)),d.setIndex(l),d.computeVertexNormals();const u=d.toNonIndexed(),g=u.attributes.color;for(let x=0;x<g.count;x+=6){const m=x/6%144;f.copy(Math.floor(m*24/144)%2?Lf:p);for(let h=0;h<6;h++)g.setXYZ(x+h,f.r,f.g,f.b)}return u}const fv=i=>new pn({uniforms:i,transparent:!0,depthWrite:!1,blending:Uf,blendSrc:Ff,blendDst:gl,vertexShader:`uniform float time,fire;varying vec2 q;varying float rim;
    void main(){q=vec2(atan(position.x,position.z),position.y);
      vec3 p=position;float lick=sin(time*21.+p.y*8.)*.05+sin(time*33.+p.y*15.+p.x*9.)*.035;
      p.x+=lick*p.y;p.z+=cos(time*26.+p.y*10.)*.04*p.y;p.y*=.45+fire*.75;
      vec4 mv=modelViewMatrix*vec4(p,1.);rim=abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));
      gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float fire;varying vec2 q;varying float rim;
    void main(){float y=clamp(q.y,0.,1.);
      vec3 c=mix(vec3(.10,.22,.70),vec3(.98,.36,.03),smoothstep(.0,.15,y));
      c=mix(c,vec3(.86,.12,.01),smoothstep(.42,.95,y));
      c=mix(c,vec3(.98,.78,.30),pow(rim,5.)*smoothstep(.03,.2,y)*(1.-smoothstep(.3,.72,y)));
      float a=pow(rim,1.3)*(1.-smoothstep(.55,1.,y))*(.62+.38*fire);
      gl_FragColor=vec4(c,a*.9);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb*=gl_FragColor.a;
    }`}),uv=new Fl([[0,0],[.09,.03],[.15,.16],[.155,.3],[.115,.52],[.055,.78],[0,1]].map(([i,e])=>new ce(i,e)),20),ma=$e(10242613,.6),Di=new wt({color:15776092,metalness:.75,roughness:.28}),Ni=$e(15324075,.95);function hv(i,e,t){const{R:n,W:s,D:r,trade:o,tone:a,gores:c,big:l}=e,f=Je(i),p=Je(f),d=Je(f),u=l?-.82:-.66,g=-.24,x=1.42,m=1.86,h=l?2.5:2.2,_={time:{value:t},fire:{value:.3}},S=av(l?9:7);Ne(p,lv(s,r,[[u,.82,0],[u+.04,.88,.1],[u*.5,.95,.5],[0,1,1]]),S).material.side=Dt;const M=Je(p);Ne(M,pa(s,r,0,.055),ma),Ne(M,pa(s*.83,r*.83,u,.045),ma),Ne(M,pa(s*.955,r*.955,u*.5,.022),Ni);for(let le=0;le<(l?26:20);le++){const[Oe,F]=ki(bo((le+.5)/(l?26:20)),s,r),st=Ne(M,new an(.06,.012,6,12),16112814,Oe,0,F);st.rotation.y=Math.abs(F)>r*.96?ft/2:0}const T=Ss(16177586),w=Math.ceil(s*1.8/.24);for(let le=0;le<w;le++){const Oe=((le+.5)/w-.5)*s*1.8;Ne(M,Mn(s*1.8/w-.012,.05,r*1.78,.012),T,Oe,g-.03,0)}const v=Ss(16767406),y=s*1.38;for(const le of[1,-1]){const Oe=Je(M,0,-.1,le*(r+.23));Oe.rotation.x=le*.14,Ne(Oe,Mn(y+.1,.045,.42,.015),v),Ne(Oe,Mn(y+.14,.1,.035,.012),v,0,.035,le*.21);for(const st of[-1,1])Ne(Oe,Mn(.035,.1,.42,.012),v,st*(y+.1)/2,.035,0),bt(M,ma,[st*y*.4,-.12,le*(r+.36)],[st*y*.4,u*.62,le*r*.95],.02);const F=Hl(o,y-.04);F.position.set(0,-.075,le*(r+.23)),F.rotation.set(le*.14,le>0?0:ft,0),p.add(Gu(F))}const N=[.25,.75,1.25,1.75].map(le=>ki(le*ft,s*.94,r*.94));for(const[le,Oe]of N){bt(M,12157783,[le,g,Oe],[le*.96,x+.1,Oe*.96],.035,.03),bt(M,12157783,[le*.96,x+.1,Oe*.96],[le*.5,m+.08,Oe*.5],.026),Ve(M,Di,le*.96,x+.1,Oe*.96,.05);const F=le*1.1,st=Oe*1.1;bt(M,Ni,[F,0,st],[F,-.18,st],.012),Ve(M,15982522,F,-.31,st,.085,.135,.085),Ne(M,new an(.05,.016,6,14),$e(a),F,-.2,st).rotation.x=ft/2}const R=Ne(M,new an(.3,.03,10,30),Di,0,m+.06,0);R.rotation.x=ft/2;for(const le of[-1,1])Jn(M,Di,[[le*.1,m-.1,0],[le*.13,m+.02,0],[le*.08,m+.13,0],[0,m+.17,0]],.022),Ne(M,new yt(.075,.075,.34,16),$e(4951972,.35),le*s*.32,g+.17,-r*.6),Ve(M,Di,le*s*.32,g+.36,-r*.6,.05);Ne(M,new yt(.12,.08,.1,20,1,!0),Di,0,m+.2,0).material.side=Dt;const D=Kn(256,96,le=>{le.fillStyle="#fff3df",le.fillRect(0,0,256,96),le.strokeStyle="#"+new Ue(a).getHexString(),le.lineWidth=9,le.strokeRect(8,8,240,80),le.fillStyle="#5a2c34",le.font='700 50px "Songti SC","Noto Serif SC",serif',le.textAlign="center",le.textBaseline="middle",le.fillText(e.sign,128,51)});for(const le of[1,-1]){const Oe=Ne(p,new bn(.72,.27),new wt({map:D,roughness:.8}),0,u*.56,le*(r*.96+.06));Oe.rotation.y=le>0?0:ft,Oe.castShadow=!1,Bt(M,11037250,0,u*.56,le*(r*.96+.035),.78,.33,.035,.012)}Ft(M);const I=new wt({vertexColors:!0,side:Dt,roughness:.85,emissive:16745526,emissiveIntensity:0});Ne(p,cv(s,r,x,m,a),I);const G=Je(p),P=[15621965,16773596,4169668,16170322],H=new As([new ce(-.055,0),new ce(.055,0),new ce(0,-.13)]),q=new mo(H,{depth:.008,bevelEnabled:!1});for(const le of[1,-1]){const[Oe,F]=[N[0][0]*.96,r*.94*le],st=at=>[yn(-Oe,Oe,at),x-.06-Math.sin(at*ft)*.17,F];Jn(G,Ni,[0,.25,.5,.75,1].map(st),.008,16,5);const tt=l?11:8;for(let at=0;at<tt;at++)Ne(G,q,P[(at+t)%4],...st((at+.5)/tt))}Ft(G);const V=sv(e.keeper);V.root.position.set(e.keeper==="chef"?-.06:0,g,-r*.42),p.add(V.root),d.position.y=h+1.5*n;const re=l?4096:2048;Ne(d,I_(c,10,l?130:84),F_(z_(e.dye,c,re,l),c,_)).scale.setScalar(n);const ee=Je(d),te=fo(0),Re=Ne(ee,new an(te.x*n*.9,.024,8,48),Ni,0,te.y*n+.035,0);Re.rotation.x=ft/2,Ne(ee,new It(.075,14,10),Di,0,.95*n,0),Ne(ee,new an(.1,.02,8,20),Ni,0,.945*n,0).rotation.x=ft/2,Ft(ee);const Ge=[],Q=new yt(1,1,1,5,1);N.forEach(([le,Oe])=>{for(const F of[-.32,.32]){const st=Math.atan2(le,Oe)+F,tt=Ne(f,Q,Ni);tt.receiveShadow=!1,Ge.push({m:tt,from:new Ee(le*.96,x+.12,Oe*.96),to:new Ee(Math.sin(st)*te.x*n,te.y*n,Math.cos(st)*te.x*n)})}});const A=new dt(uv,fv(_));A.position.y=m+.2,A.scale.set(1.15,l?1.35:1.1,1.15),A.renderOrder=3,p.add(A);const U=new vd(new cu({map:Gl,color:16752716,transparent:!0,depthWrite:!1,blending:xa}));U.position.y=m+.5,U.renderOrder=3,p.add(U);const z={time:_.time,wind:{value:new ce(.4,0)}},L=new bn(1,.17,22,1).translate(.5,0,0),K=new wt({color:a,side:Dt,roughness:.9});K.onBeforeCompile=le=>{Object.assign(le.uniforms,z),le.vertexShader=`uniform float time;uniform vec2 wind;
`+le.vertexShader.replace("#include <begin_vertex>",`float u=position.x;float blow=clamp(length(wind),0.,1.);vec2 dir=blow>.01?wind/length(wind):vec2(1.,0.);
        float reach=u*mix(.62,.96,blow);
        vec3 transformed=vec3(dir.x*reach,-u*mix(.6,.1,blow),dir.y*reach);
        float wave=sin(u*9.-time*mix(2.5,9.,blow))*.075*u;
        transformed+=vec3(-dir.y,0.,dir.x)*wave+vec3(0.,1.,0.)*(position.y*(1.-u*.7)+wave*.5);`)};const me=Ne(ee,L,K,0,.98*n,0);me.scale.setScalar(l?1.7:1.2),me.frustumCulled=!1,bt(ee,Di,[0,.93*n,0],[0,.93*n+.35,0],.022),me.position.y=.93*n+.3;let ae,he;l&&(ae=dv(d,n)),e.bed&&(he=pv(f,u));const Ce={W:s,D:r},J=Je(f),fe=new Ll({visible:!1}),ue=new dt(new It(n,20,14),fe);ue.position.y=d.position.y;const ve=new dt(new yt(n*.82,n*.36,n,16),fe);ve.position.y=d.position.y-n*.98;const ge=new dt(new ui(s*2.3,m-u+.3,r*2.7),fe);ge.position.y=(m+u)/2,J.add(ue,ve,ge);for(const le of J.children)le.userData.balloon=t;const We=new Ee,Fe=new Ee,je=new Ee;return{id:t,spec:e,root:f,base:p,pick:J,host:V,reach:Ce,floor:g,bottom:u,top:h+2.45*n,crown:d.position.y,fire:.3,light(le,Oe,F,st,tt){this.fire=qn(this.fire,st,st>this.fire?9:3,Oe);const at=this.fire*(.93+.07*Math.sin(le*27+t)*Math.sin(le*17));_.time.value=le+t*3,_.fire.value=at,I.emissiveIntensity=at*.3,U.scale.setScalar(1.1+at*1.9),U.material.opacity=.1+at*.3,z.wind.value.lerp(tt,Math.min(1,Oe*2)),We.x=qn(We.x,-F.x*.16,2.2,Oe),We.z=qn(We.z,-F.z*.16,2.2,Oe),We.y=qn(We.y,F.y*.035,3,Oe),d.position.x=We.x+.035*Math.sin(le*.6+t*2),d.position.z=We.z+.03*Math.sin(le*.5+t),d.position.y=h+1.5*n+We.y,d.rotation.z=We.x*-.1+.012*Math.sin(le*.7+t),d.rotation.x=We.z*.1+.01*Math.sin(le*.55+t),p.rotation.z=Lt(F.x*.03,-.08,.08)+.007*Math.sin(le*.9+t),p.rotation.x=Lt(-F.z*.03,-.08,.08),d.updateMatrix();for(const _e of Ge){Fe.copy(_e.from),je.copy(_e.to).applyMatrix4(d.matrix),_e.m.position.lerpVectors(Fe,je,.5);const Ct=Fe.distanceTo(je);_e.m.scale.set(.013,Ct,.013),_e.m.quaternion.setFromUnitVectors(Ju,je.sub(Fe).divideScalar(Ct))}ae?.(le,F),he?.(le,f.position.y)}}}const Ju=new Ee(0,1,0);function dv(i,e){const t=(l,f)=>{let p=0,d=.55;for(let g=0;g<18;g++){const x=(p+d)/2;fo(x).y<f?p=x:d=x}const u=fo(p).x*1.09;return new Ee(Math.sin(l)*u*e,f*e,Math.cos(l)*u*e)},n=[-.95,-.32,.32,.95],s=[];for(let l=0;l<3;l++)for(let f=0;f<9;f++){const p=f/9,d=ft+yn(n[l],n[l+1],p);s.push(t(d,.02-Math.sin(p*ft)*.045))}s.push(t(ft+n[3],.02));const r=new Un(s),o=Je(i);Ne(o,new Zn(r,90,.014,6),$e(15324075,.95));for(const l of n){const f=t(ft+l,.02),p=f.clone().multiplyScalar(.9);bt(o,$e(12157783),[p.x,f.y+.02,p.z],[f.x*1.01,f.y+.02,f.z*1.01],.025),Ve(o,$e(15776092,.4),f.x*1.01,f.y+.02,f.z*1.01,.035)}const a={shirt:[[-.2,0],[-.08,0],[0,-.05],[.08,0],[.2,0],[.34,-.2],[.24,-.27],[.18,-.2],[.19,-.58],[-.19,-.58],[-.18,-.2],[-.24,-.27],[-.34,-.2]],sock:[[-.07,0],[.07,0],[.07,-.26],[.2,-.32],[.2,-.41],[.02,-.41],[-.07,-.33]],towel:[[-.23,0],[.23,0],[.23,-.62],[-.23,-.62]],shorts:[[-.17,0],[.17,0],[.22,-.36],[.05,-.36],[0,-.17],[-.05,-.36],[-.22,-.36]]},c=[[.06,"towel",4169668],[.16,"sock",16170322],[.21,"sock",16170322],[.31,"shirt",16774890],[.43,"towel",16234408],[.54,"shorts",4169668],[.64,"sock",16774890],[.7,"sock",16774890],[.81,"shirt",9424832],[.93,"towel",16773596]].map(([l,f,p],d)=>{const u=new As(a[f].map(([_,S])=>new ce(_,S))),g=new mo(u,{depth:.014,bevelEnabled:!1,steps:1}),x=r.getPointAt(l),m=Je(i,x.x,x.y,x.z);m.rotation.order="YXZ",m.rotation.y=Math.atan2(x.x,x.z);const h=Je(m);if(Ne(h,g,$e(p,.95)),f==="towel")for(const _ of[-.46,-.52])Bt(h,15621965,0,_,.007,.462,.025,.02,.004);f==="sock"&&Bt(h,15621965,0,-.045,.007,.145,.045,.022,.004);for(const _ of f==="sock"?[0]:[-.13,.13])Bt(h,12157783,_,.005,.007,.022,.085,.04,.006);return Ft(h),{g:m,i:d}});return Ft(o),(l,f)=>{for(const{g:p,i:d}of c)p.rotation.x=-.07+.07*Math.sin(l*1.6+d*1.3)-Lt(f.y*.05,-.12,.05),p.rotation.z=.03*Math.sin(l*1.1+d)}}function pv(i,e){const t=Je(i),n=Je(t),s=Ss(15317386);Ne(n,Mn(.72,.09,1.3,.03),s,0,0,0);for(const[u,g]of[[-.66,.42],[.66,.26]]){Ne(n,Mn(.78,g,.06,.025),s,0,g/2-.05,u);for(const x of[-.36,.36])Ve(n,15776092,x,g-.04,u,.045)}Ne(n,Mn(.66,.14,1.22,.06),16774890,0,.1,0),Ne(n,Mn(.5,.12,.3,.055,4),16504006,0,.21,-.45),Ft(n);const r=Kn(256,256,u=>{const g=["#ee6552","#fff1dc","#4aa7ba","#f6bd52"];for(let x=0;x<5;x++)for(let m=0;m<5;m++)u.fillStyle=g[(x*2+m*3)%4],u.fillRect(x*51.2,m*51.2,51.2,51.2),u.strokeStyle="rgba(90,40,50,.5)",u.setLineDash([5,4]),u.strokeRect(x*51.2+4,m*51.2+4,43,43)}),o=new bn(.88,1.02,24,26).rotateX(-ft/2),a=o.attributes.position;for(let u=0;u<a.count;u++){const g=a.getX(u),x=a.getZ(u),m=Math.max(0,Math.abs(g)-.31),h=.2*Math.exp(-((g/.18)**2))*qt(x,-.47,-.3)*(1-qt(x,0,.4));a.setXYZ(u,g-Math.sign(g)*m*.75,.195+h-m*1.7+.012*Math.sin(x*26+g*9),x+.12)}o.computeVertexNormals();const c=Ne(t,o,new wt({map:r,side:Dt,roughness:.95})),{g:l}=rv(t);l.position.y=.21;const f=[-1,1].flatMap(u=>[-1,1].map(g=>({m:Ne(i,new yt(.013,.013,1,5),Ni),x:u*.36,z:g*.66}))),p=new Ee,d=new Ee;return(u,g)=>{const x=e-1.15,m=.12-g+.025*Math.sin(u*1.7);t.position.set(.05*Math.sin(u*.8),Math.max(x,Math.min(m,e-.52)),.03*Math.sin(u*.6)),t.rotation.z=.03*Math.sin(u*.8+1),c.scale.y=1+.03*Math.sin(u*1.9),l.position.y=.21+.006*Math.sin(u*1.9);for(const h of f){p.set(h.x,e+.02,h.z*.7),d.set(h.x,h.z<0?.39:.23,h.z).add(t.position);const _=Math.max(.02,p.distanceTo(d));h.m.position.lerpVectors(p,d,.5),h.m.scale.y=_,h.m.quaternion.setFromUnitVectors(Ju,p.sub(d).divideScalar(_))}}}const Yr=13,Zr=12,mv=[15621965,16773596,4169668,16170322].map(i=>new Ue(i));function gv(i){const e=new js(Mn(1,1,1,.08),Ss(16769204),Yr*Zr),t=new As([new ce(-.05,0),new ce(.05,0),new ce(0,-.13)]),n=new js(new go(t),new wt({side:Dt,roughness:.9}),Yr*Zr*2),s=new js(new yt(1,1,1,6),$e(15324075,.95),Yr*Zr*4);for(const u of[e,n,s])u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,i.add(u);for(let u=0;u<n.count;u++)n.setColorAt(u,mv[u%4]);const r=new kt,o=new Ee,a=new Ee,c=new Ee,l=new Ee,f=new Ee,p=new Ee(0,1,0),d=(u,g,x)=>{const m=u.a.distanceTo(u.b);return x.lerpVectors(u.a,u.b,g),x.y-=Math.sin(Lt(g,0,1)*ft)*m*.045*u.k,x};return{at:d,draw(u,g){let x=0,m=0,h=0;const _=(T,w,v)=>{f.subVectors(w,T);const y=f.length();r.position.lerpVectors(T,w,.5),r.quaternion.setFromUnitVectors(p,f.divideScalar(y||1)),r.scale.set(v,y,v),r.updateMatrix(),s.setMatrixAt(h++,r.matrix)},S=new Ee,M=new Ee;for(const T of u.slice(0,Zr)){if(T.k<=0)continue;o.subVectors(T.b,T.a);const w=o.length();o.divideScalar(w),a.set(-o.z,0,o.x).normalize();const v=Math.min(Yr,Math.max(5,Math.round(w/.21))),y=T.k*v;for(let N=0;N<v;N++){const R=Lt(y-N,0,1);if(!R)break;d(T,(N+.5)/v,c),c.y+=Math.sin(g*2+N*.7)*.006-.02+(1-R)*.35,d(T,(N+1)/v,l).sub(d(T,N/v,f)),r.position.copy(c),r.rotation.set(0,Math.atan2(-o.z,o.x),Math.atan2(l.y,Math.hypot(l.x,l.z))+(1-R)*2.2,"YXZ"),r.scale.set(w/v*.84*R,.045,.62),r.updateMatrix(),e.setMatrixAt(x++,r.matrix);for(const D of[-1,1]){const I=H=>.36-.1*Math.sin(H*ft),G=N/v,P=(N+R)/v;d(T,G,S).addScaledVector(a,D*.33),d(T,P,M).addScaledVector(a,D*.33),S.y-=.045,M.y-=.045,_(S,M,.016),S.y+=I(G)+.045,M.y+=I(P)+.045,_(S,M,.011),!(R<1)&&(r.position.lerpVectors(S,M,.5),r.rotation.set(.25*Math.sin(g*2.4+N+D),Math.atan2(-o.z,o.x),0,"YXZ"),r.scale.setScalar(1),r.updateMatrix(),n.setMatrixAt(m++,r.matrix))}}for(const[N,R]of[[0,T.a],[1,T.b]])if(T.k>N*.98)for(const D of[-1,1])S.copy(R).addScaledVector(a,D*.33),M.copy(S),S.y-=.12,M.y+=.42,_(S,M,.026)}e.count=x,n.count=m,s.count=h;for(const T of[e,n,s])T.instanceMatrix.needsUpdate=!0}}}const $u=2.25,hl=6.05,Df=_n.y,Nf=7.5,ga=3.35,xv=[{R:2.7,W:1.28,D:.86,big:!0,gores:20,dye:"coral",tone:15619397,trade:"bread",sign:"面包铺",keeper:"chef",home:[-.9,2.75,1.9]},{R:1.88,W:.95,D:.7,gores:16,dye:"cream",tone:15627360,trade:"flower",sign:"花 店",keeper:"rose",home:[3.95,3.75,-.1]},{R:2,W:.95,D:.7,gores:16,dye:"sky",tone:4169668,trade:"tea",sign:"茶 摊",keeper:"ski",home:[-6.3,4.7,-3.6]},{R:1.65,W:.9,D:.68,gores:14,dye:"butter",tone:15903039,trade:"fruit",sign:"果 铺",keeper:"honey",home:[-10.5,4.7,-4.9]},{R:1.6,W:.9,D:.68,gores:14,dye:"mint",tone:6270621,trade:"cheese",sign:"奶 酪",keeper:"ash",home:[1.9,5.7,-9.2]},{R:1.55,W:.9,D:.68,gores:14,dye:"blush",tone:15630190,trade:"cloth",sign:"布 庄",keeper:"rose",home:[6.4,4.5,-10.5]},{R:1.6,W:.9,D:.68,gores:14,dye:"dusk",tone:2449791,trade:"post",sign:"邮 局",keeper:"honey",bed:!0,home:[-5.1,3.1,-9]}],Vs=i=>i<$u?-1:i>hl?1:0;function _v(i,e,t,n){const s=xv.map((A,U)=>{const z=hv(i,A,U);z.pos=z.root.position,z.vel=new Ee,z.aim=0,z.held=!1,z.puff=0,z.wind=new ce;const L=A.big?[[.52,.46,.15],[-.6,.46,-.15],[.9,-.08,.35],[-.95,-.08,-.35]]:[[.55,.22,.15],[-.55,.22,-.15]];return z.spots=L.map(([K,me,ae])=>({at:new Ee(K,z.floor,me),yaw:ae,who:null,kind:"shop"})),z}),r=(A,U,z,L)=>({id:A,side:z,fixed:!0,pos:U,vel:new Ee,W:0,D:.5,gate:U,spots:L,base:i}),o=r("pier",new Ee(_n.x-.04,_n.y,_n.z),1,[]);for(let A=0;A<5;A++)o.spots.push({at:new Ee(_n.x-.62-A*.74,_n.y,_n.z+.12+A%2*.24),yaw:1.02-A%2*.35,who:null,kind:"duck"});for(let A=0;A<2;A++)o.spots.push({at:new Ee(_n.x-4.6-A*.95,_n.y,_n.z+.1),yaw:.8,who:null,kind:"goat"});const a=r("cliff",new Ee(vi.x+.04,vi.y,vi.z),-1,[]);t.forEach((A,U)=>a.spots.push({at:A,yaw:[-.75,-.55,-.35][U],who:null,kind:"roost"}));for(const[A,U,z]of[[7.4,1.05,-.8],[8.6,-.25,-.6],[7.55,-.6,-1.1]])a.spots.push({at:new Ee(A,vi.y,U),yaw:z,who:null,kind:"deck"});for(const[A,U,z]of[[8.2,.75,2.7],[8.95,.7,-2.9],[9.45,.15,-.6]])a.spots.push({at:new Ee(A,vi.y,U),yaw:z,who:null,kind:"duck"});const c=[...s,o,a];for(const A of c)A.links=[],A.half=A.fixed?0:A.spec.W;const l={"-1":o,1:a},f=[],p=gv(i),d=[];for(let A=0;A<c.length;A++)for(let U=A+1;U<c.length;U++)c[A].fixed&&c[U].fixed||d.push({p:c[A],q:c[U],a:new Ee,b:new Ee,k:0,on:!1});function u(A){const{p:U,q:z}=A,L=Math.sign(z.pos.x-U.pos.x)||1;A.s=L;const K=Lt(z.pos.z-U.pos.z,-1,1)*.22;A.a.set(U.pos.x+L*U.half,U.pos.y+.05,U.pos.z+(U.fixed?0:K)),A.b.set(z.pos.x-L*z.half,z.pos.y+.05,z.pos.z-(z.fixed?0:K)),A.gap=(A.b.x-A.a.x)*L,A.span=A.a.distanceTo(A.b),A.rise=Math.abs(A.a.y-A.b.y),A.fits=A.gap>.25&&A.span<ga&&(!U.fixed||U.side===L)&&(!z.fixed||z.side===-L)}const g=(A,U,z)=>A.links.some(L=>L!==z&&(L.p===A?L.s:-L.s)===U);function x(A){for(const U of d){u(U);const z=U.p.vel.lengthSq()<.12&&U.q.vel.lengthSq()<.12;if(U.on?(U.rise>.5||U.gap<.05||U.span>ga+.5)&&(U.on=!1):U.k===0&&U.fits&&U.rise<.22&&z&&!U.p.held&&!U.q.held&&!g(U.p,U.s,U)&&!g(U.q,-U.s,U)&&(U.on=!0,f.push(U),U.p.links.push(U),U.q.links.push(U)),U.on)U.k=Math.min(1,U.k+A/1.15);else if(U.k>0&&(U.k=Math.max(0,U.k-A/.4),U.k===0)){f.splice(f.indexOf(U),1);for(const L of[U.p,U.q])L.links.splice(L.links.indexOf(U),1)}}}const m=A=>A.on&&A.k===1,h=(A,U)=>A.p===U?A.q:A.p,_=new Ee,S=new Ee;function M(A,U,z){const L=l[U],K=U<0?1:-1;let me=L.gate.x+K*(.72+A.spec.W),ae=null;for(const he of z){if(ae){const Ce=Math.abs(ae.crown-he.crown),J=ae.spec.R+he.spec.R+.12;me+=K*Math.max(ae.spec.W+he.spec.W+.7,Math.sqrt(Math.max(0,J*J-Ce*Ce)))}else me=L.gate.x+K*(.72+he.spec.W);if(he===A)break;ae=he}return _.set(me,0,L.gate.z)}function T(A,U){const z={};for(const L of[-1,1]){const K=l[L].gate;z[L]=s.filter(me=>Vs(me.pos.y)===L).sort((me,ae)=>(me.moor??1e9)-(ae.moor??1e9)||Math.hypot(me.pos.x-K.x,me.pos.z-K.z)-Math.hypot(ae.pos.x-K.x,ae.pos.z-K.z))}for(const L of s){const K=Vs(L.pos.y),me=Lt((L.aim-L.pos.y)*2.6,-2.7,2.7);L.vel.y=qn(L.vel.y,me,5.5,U);let ae=0,he=0;if(K){const J=M(L,K,z[K]),fe=J.x-L.pos.x,ue=J.z-L.pos.z,ve=Math.hypot(fe,ue),ge=Math.min(2.3,ve*1.15);ae=fe/(ve||1)*ge,he=ue/(ve||1)*ge,ve<.35&&(L.moor??=A),L.wind.set(K*.9,0)}else{L.moor=void 0,L.wind.set(.12+.08*Math.sin(A*.4+L.id),.05);const J=z[1][0];if(J&&!L.held){const fe=a.gate.x-.72-J.half,ue=Math.hypot(J.pos.x-fe,J.pos.z-a.gate.z),ve=Math.abs(L.pos.z-a.gate.z),ge=fe-J.spec.R-L.spec.R*(1-qt(ve,4,9))-L.pos.x;ae=Lt(ge*1.5,-2.3,0)*(1-qt(ue,1,4))}}for(const J of s)if(J!==L)for(const[fe,ue]of[[L.crown,L.spec.R],[.3,L.spec.W+.25]])for(const[ve,ge]of[[J.crown,J.spec.R],[.3,J.spec.W+.25]]){S.set(L.pos.x-J.pos.x,L.pos.y+fe-J.pos.y-ve,L.pos.z-J.pos.z);const We=ue+ge+.04,Fe=We-S.length();if(Fe<=0)continue;const je=Math.hypot(S.x,S.z),le=je>.05?S.x/je:.3,Oe=je>.05?S.z/je:L.id<J.id?1:-1,F=L.moor!==void 0&&J.moor===void 0?.15:1,st=Math.min(3.4,Fe*6)*F;ae+=le*st,he+=(Oe+(Math.abs(Oe)<.12?L.id<J.id?.5:-.5:0))*st}L.vel.x=qn(L.vel.x,ae,2.6,U),L.vel.z=qn(L.vel.z,he,2.6,U),L.pos.addScaledVector(L.vel,U),L.pos.x=Lt(L.pos.x,-12.5,L.pos.z>-5?5.7:9),L.pos.z=Lt(L.pos.z,-12,6),L.pos.y=Lt(L.pos.y,Df,Nf),L.puff=Math.max(0,L.puff-U*1.6);const Ce=.36+Lt(L.vel.y*.5,0,.75)+L.puff*.8;L.light(A,U,L.vel,Math.min(1.1,Ce),L.wind),L.pos.y<2.1&&(Math.abs(L.vel.y)>.4||Math.abs(L.vel.x)>.7)&&A-(L.lap??0)>.6&&(L.lap=A,n(L.pos.x,L.pos.z,.8))}}const w=[],v=(A,U,z)=>A.spots.find(L=>!L.who&&(Array.isArray(U)?U.includes(L.kind):L.kind===U)),y=(A,U)=>U===o?A.kind:U===a?A.kind==="goat"?"deck":"duck":"shop";function N(A,U,z,L){const K=A==="duck"?ev(U):tv(U),me={kind:A,i:U,body:K,node:z,home:z,spot:L,first:[z,L],path:null,wait:0,seen:new Set,here:!0,yaw:L.yaw,at:new Ee,item:null,move:0,air:0,phase:0};return K.root.scale.setScalar(A==="duck"?1:.88),i.add(K.root),w.push(me),me}const R=new Map(cl.map(A=>[A,b_(A)]));function D(A,U){if(A.item!==U&&(A.body.hold.clear(),A.item=U,U)){const z=R.get(U).clone();z.scale.setScalar(A.kind==="duck"?1:1.15),A.body.hold.add(z)}}const I=(A,U,z)=>A&&!A.fixed?A.base.localToWorld(z.copy(U)):z.copy(U),G=new Ee,P=new Ee;function H(A,U,z,L){const K=A.node;A.spot.who=null,L.who=A,A.path=U?[{mode:K.fixed?"walk":"hop",a:[K,A.spot.at],b:[U,K]},{mode:"span",l:U,from:K,to:z},{mode:z.fixed?"walk":"hop",a:[U,z],b:[z,L.at]}]:[{mode:K===a?"leap":"walk",a:[K,A.spot.at],b:[z,L.at]}],A.next=[z,L],A.step=0,A.u=0}const q=(A,U)=>{const[z,L]=A;return z?.a&&z.b&&z.p?U.copy(z.p===L?z.a:z.b):I(z,L,U)};function V(A,U){const z=A.body.root.position.clone();let L=null;for(const K of U){const me=K===A.next?.[0]&&A.next[1].who===A?A.next[1]:v(K,y(A,K));if(!me)continue;const ae=I(K,me.at,G).distanceTo(z);(!L||ae<L.d)&&(L={node:K,spot:me,d:ae})}L&&(A.next&&A.next[1]!==L.spot&&A.next[1].who===A&&(A.next[1].who=null),L.spot.who=A,A.next=[L.node,L.spot],A.path=[{mode:"fly",a:[null,z],b:[L.node,L.spot.at]}],A.step=A.u=0)}function re(A,U){const z=new Set([A]),L=[[A,null]];for(const[K,me]of L){if(K!==A&&U(K))return me;for(const ae of K.links){const he=h(ae,K);!m(ae)||z.has(he)||(z.add(he),L.push([he,me??ae]))}}return null}const Z=()=>a.links.find(m);function ee(A){const U=A.node;if(!U.fixed&&!A.seen.has(U)){A.seen.add(U),D(A,U.spec.trade),A.wait=Ie(1.4,2.6);return}if(U.fixed&&U!==A.home&&A.seen.add(U),A.kind==="goat"&&U===a){if(!Z()){if(A.spot.kind!=="roost"){const ae=v(a,"roost");ae&&H(A,null,a,ae)}else A.wait=.3;return}if(A.spot.kind==="roost"){const ae=v(a,"deck");ae&&H(A,null,a,ae),A.wait=Ie(1.8,3);return}if(A.i!==0)return void(A.wait=.6)}let z=re(U,me=>!A.seen.has(me)&&me!==A.home);if(!z&&U!==A.home&&(z=re(U,me=>me===A.home)),!z){U===A.home?A.seen.size?(A.wait=Ie(5,8),A.seen.clear()):A.wait=.4:(A.wait=Ie(1.5,3),A.seen=new Set([U]));return}const L=h(z,U),K=v(L,y(A,L));K?H(A,z,L,K):A.wait=Ie(.6,1.3)}const te=(A,U,z)=>A+Math.atan2(Math.sin(U-A),Math.cos(U-A))*z;function Re(A,U,z){const L=A.body.root;let K=0,me=0,ae=A.spot.yaw;if(A.path){const he=A.path[A.step];if(he.mode==="span")if(!he.l.on)V(A,[he.from,he.to]);else{const Ce=he.l.p!==he.from;A.u+=z*.95/Math.max(.5,he.l.span),p.at(he.l,Ce?1-Math.min(1,A.u):Math.min(1,A.u),L.position),G.subVectors(Ce?he.l.a:he.l.b,Ce?he.l.b:he.l.a),ae=Math.atan2(G.x,G.z),K=1}else if(A.step===0&&A.path[1]?.l&&!A.path[1].l.on)V(A,[A.node]);else{q(he.a,G),q(he.b,P);const Ce=G.distanceTo(P),J=he.mode==="fly"?3:he.mode==="leap"?2.1:.95;A.u+=z*J/Math.max(.35,Ce);const fe=Math.min(1,A.u),ue=he.mode==="walk"?fe:qt(fe,0,1);L.position.lerpVectors(G,P,ue);const ve={walk:0,hop:.2,leap:.45+Ce*.16,fly:.55+Ce*.2}[he.mode];L.position.y+=Math.sin(fe*ft)*ve,Math.hypot(P.x-G.x,P.z-G.z)>.05&&(ae=Math.atan2(P.x-G.x,P.z-G.z)),K=he.mode==="walk"||he.mode==="hop"?1:0,me=he.mode==="fly"||he.mode==="leap"?Math.sin(fe*ft):0}if(A.u>=1&&(A.u=0,++A.step>=A.path.length)){const Ce=A.node;[A.node,A.spot]=A.next,A.path=A.next=null,A.wait=A.node.fixed?Ie(.5,1.4):Ie(1.2,2.2),Ce!==A.node&&A.node===a&&A.kind==="duck"&&(A.wait=4)}}else I(A.node,A.spot.at,L.position),A.wait-=z,A.wait<=0&&ee(A);A.yaw=te(A.yaw,ae,Math.min(1,z*7)),A.move=qn(A.move,K,12,z),A.air=me,L.rotation.y=A.yaw,A.body.pose(U,A.move,A.air)}for(let A=0;A<4;A++)N("duck",A,o,o.spots[A]);const Ge=N("duck",5,s[2],s[2].spots[0]);for(let A=0;A<3;A++)N("goat",A,a,a.spots[A]);function Q(){for(const A of s)A.pos.set(...A.spec.home),A.aim=A.pos.y,A.vel.set(0,0,0),A.held=!1,A.puff=0,A.lap=0,A.moor=void 0;for(const A of c){A.links.length=0;for(const U of A.spots)U.who=null}f.length=0;for(const A of d)A.on=!1,A.k=0;for(const[A,U]of w.entries())[U.node,U.spot]=U.first,U.spot.who=U,U.path=U.next=null,U.step=U.u=0,U.wait=1.2+A*.8,U.seen.clear(),U.yaw=U.spot.yaw,U.move=0,D(U,null);x(0);for(const A of f)A.k=1;Ge.wait=.8,e.update(0,0,null,!0)}return Q(),{balloons:s,links:f,cast:w,reset:Q,zoneOf:Vs,ceil:Nf,floor:Df,settle(A){const U=Vs(A.aim);if(U)return void(A.aim=U<0?_n.y:vi.y);let z=.75;for(const L of s){if(L===A||Vs(L.pos.y))continue;const K=Math.abs(L.pos.x-A.pos.x)-L.half-A.half,me=Math.abs(L.pos.z-A.pos.z),ae=Math.abs(L.aim-A.aim);K>.25&&Math.hypot(K,me)<ga+.2&&ae<z&&(z=ae,A.next=L.aim)}z<.75&&(A.aim=A.next)},update(A,U){T(A,U),i.updateMatrixWorld(),x(U);const z=Z();e.update(A,U,z?h(z,a).spec.trade:null);for(const L of w)Re(L,A,U);p.draw(f,A);for(const L of s){const K=L.spots.find(me=>me.who&&!me.who.path);L.host.pose(A,K?Lt(K.at.x*.9,-.7,.7):.35*Math.sin(A*.5+L.id))}}}}function vv(i){const t=new Ol().copy(new bn(1,1,40,1));t.instanceCount=30;const n=[],s=[];for(let a=0;a<30;a++){const c=a%3!==0;n.push(qe(),c?Ie(hl+.1,hl+2.6):Ie(.35,$u-.35),Ie(-9,5),qe()*_t),s.push(c?1:-1,Ie(2.2,4.6))}t.setAttribute("seat",new Ei(new Float32Array(n),4)),t.setAttribute("kind",new Ei(new Float32Array(s),2));const r={time:{value:0},show:{value:new ce(.3,.3)}},o=new dt(t,new pn({uniforms:r,transparent:!0,depthWrite:!1,side:Dt,vertexShader:`attribute vec4 seat;attribute vec2 kind;uniform float time;uniform vec2 show;varying vec2 q;varying float a;
      void main(){
        q=uv;float u=fract(seat.x+time*(.045+.012*sin(seat.w)));
        float x=mix(-15.,10.,u)*kind.x+position.x*kind.y*kind.x;
        vec3 w=vec3(x,seat.y+sin(x*.9+seat.w)*.16+position.y*.035,seat.z+cos(x*.5+seat.w)*.5);
        a=smoothstep(0.,.16,u)*(1.-smoothstep(.8,1.,u))*(kind.x>0.?show.x:show.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
      }`,fragmentShader:`varying vec2 q;varying float a;void main(){
        float body=smoothstep(0.,.75,q.x)*(1.-smoothstep(.93,1.,q.x))*(1.-abs(q.y*2.-1.));
        gl_FragColor=vec4(vec3(1.2),a*body);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return o.frustumCulled=!1,o.layers.set(1),o.renderOrder=5,i.add(o),(a,c,l)=>{r.time.value=a;const f=r.show.value;f.x+=((l===null?.34:l>0?.95:.55)-f.x)*Math.min(1,c*4),f.y+=((l===null?.3:l<0?.95:.55)-f.y)*Math.min(1,c*4)}}function Mv(i,e,t,n,s,r){const o=z=>document.querySelector(z),a=o("#layer"),c=o("#hand"),l=o("header"),f=new hp,p=new ce,d=new Ee,u=new Ee,g=new Ee,x=()=>innerWidth/innerHeight<.8,m=()=>x()?{az:.42,el:.012,zoom:1}:{az:.05,el:0,zoom:1},h=m(),_=new Ee,S=new Map;let M=null,T=1,w=null,v=!1,y=34,N=0;const R=()=>{const z=Math.max(...n.balloons.map(K=>K.pos.y+K.top)),L=Math.max(0,z-11.9);N=L,_.set(x()?-1:-.2,4.75+L*.42,0)};function D(){M?.b&&(M.b.aim=M.b.pos.y,I(M.b)),M=null;for(const z of S.keys())i.hasPointerCapture(z)&&i.releasePointerCapture(z);S.clear()}function I(z){z.held=!1,n.settle(z)}function G(){D();const z=innerWidth,L=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(34e5/(z*L)))),t.setSize(z,L,!1),e.aspect=z/L,r(z*t.getPixelRatio(),L*t.getPixelRatio())}const P=(z,L)=>{p.set(2*z/innerWidth-1,1-2*L/innerHeight),f.setFromCamera(p,e)};function H(z,L){P(z,L);const K=f.intersectObjects(n.balloons.map(me=>me.pick),!0)[0];return K&&n.balloons[K.object.userData.balloon]}const q=()=>{const[z,L]=S.values();return Math.max(1,Math.hypot(z.x-L.x,z.y-L.y))};function V(z,L){P(z,L),f.ray.intersectPlane(new Hn().setFromNormalAndCoplanarPoint(e.getWorldDirection(g),d),u),u.clamp(new Ee(-13,.4,-10),new Ee(13,14,5))}function re(z){const L=Lt(z,.72,5);L<=1?d.copy(_):L<h.zoom?d.lerp(_,(h.zoom-L)/(h.zoom-1)):d.lerp(u,1-Math.max(1,h.zoom)/L),h.zoom=L}i.onpointerdown=z=>{if(z.button!==0||S.size>=2)return;i.setPointerCapture(z.pointerId),w=null;const L=z.clientX,K=z.clientY;if(S.set(z.pointerId,{x:L,y:K}),S.size===2){M?.b&&(M.b.aim=M.b.pos.y,I(M.b)),M=null,T=q();const[ae,he]=S.values();V((ae.x+he.x)/2,(ae.y+he.y)/2);return}const me=H(L,K);M={b:me,x:L,y:K,from:me?.aim,far:0},me&&(g.copy(me.pos),g.y+=me.crown*.5,M.scale=2*e.position.distanceTo(g)*Math.tan(e.fov*ft/360)/innerHeight/e.zoom/Math.max(.35,Math.cos(h.el)),me.held=!0,M.from=me.aim=me.pos.y)},i.onpointermove=z=>{const L=S.get(z.pointerId),K=z.clientX,me=z.clientY;if(!L){z.pointerType==="mouse"&&(i.style.cursor=H(K,me)?"ns-resize":"grab");return}if(S.set(z.pointerId,{x:K,y:me}),S.size===2){const ae=q();re(h.zoom*ae/T),T=ae;return}if(M){if(M.far=Math.max(M.far,Math.hypot(K-M.x,me-M.y)),M.b){M.far>5&&(M.b.aim=Lt(M.from-(me-M.y)*M.scale,n.floor,n.ceil),v=!0);return}h.az-=(K-L.x)*_t/Math.min(innerWidth*1.15,1250),h.el=Lt(h.el+(me-L.y)*.0042,-.09,1.25)}},i.onpointerup=z=>{S.delete(z.pointerId)&&(M?.b&&(M.far<=5&&(M.b.puff=1),I(M.b)),M=null)},i.onpointercancel=D,i.onlostpointercapture=z=>S.has(z.pointerId)&&D(),i.onwheel=z=>{z.preventDefault(),w=null,V(z.clientX,z.clientY),re(h.zoom*Math.exp(-Lt(z.deltaY,-240,240)*.0013))},addEventListener("blur",D),addEventListener("resize",G),document.addEventListener("visibilitychange",D);function Z(z,L){D();const K=z.az-h.az;w={k:0,from:{...h},start:d.clone(),to:z,target:L,turn:Math.atan2(Math.sin(K),Math.cos(K))}}function ee(){D(),w=null,Object.assign(h,m()),R(),d.copy(_)}const[te,,,,,,Re]=n.balloons;function Ge(z,L,K){return K.map(([ae,he])=>{const Ce=new Ee(Math.sin(ae)*Math.cos(he),Math.sin(he),Math.cos(ae)*Math.cos(he)),J=new Ee(Ce.z,0,-Ce.x).normalize();let fe=0;for(const[ue,ve]of[[0,0],[-.7,0],[.7,0],[0,.5],[0,-.5]])f.set(g.copy(z).addScaledVector(J,ue).setY(z.y+ve),Ce),fe+=f.intersectObjects(L,!0).length?1:0;return{az:ae,el:he,blocked:fe}}).reduce((ae,he)=>he.blocked<ae.blocked?he:ae)}const Q=z=>n.balloons.filter(L=>L!==z).map(L=>L.pick);o("#back").onclick=()=>{if(Math.cos(h.az)<0)return Z(m(),()=>_);const z=()=>g.copy(te.pos).setY(te.pos.y+te.crown*.86),L=Ge(z().clone(),Q(te),[.07,-.2,.3,-.42,.55,-.65].map(K=>[ft+K,.02]));Z({az:L.az,el:L.el,zoom:x()?1.2:2},z)},o("#bed").onclick=()=>{const z=()=>g.copy(Re.pos).setY(Re.pos.y-1.35),L=Ge(z().clone(),Q(Re),[.1,.35,-.2,.65,-.5,1,-.9,1.4,-1.4,2.2,-2.2,3.1].flatMap(K=>[[K,.2],[K,.42]]));Z({az:L.az,el:L.el,zoom:x()?3:4.6},z)},o("#reset").onclick=()=>{s(),v=!1,ee()},G(),ee();const A={"-1":"贴水风　← 码头",0:"无风层　等高搭桥",1:"高空风　崖边 →"},U=(z,L,K)=>z.style.transform=`translate(-50%,-50%) translate(${Math.round(L)}px,${Math.round(K)}px)`;return{view:h,aim:d,get zone(){return M?.b&&M.far>5?n.zoneOf(M.b.aim):null},get held(){return M?.b?M.b.id:null},home:ee,update(z,L){if(R(),w){const Ce=w;Ce.k=Math.min(1,Ce.k+L/1.3);const J=qt(Ce.k,0,1);h.az=Ce.from.az+Ce.turn*J,h.el=yn(Ce.from.el,Ce.to.el,J),h.zoom=yn(Ce.from.zoom,Ce.to.zoom,J),d.lerpVectors(Ce.start,Ce.target(),J),Ce.k===1&&(w=null)}else h.zoom<=1.02&&!(M&&!M.b)&&(d.y=qn(d.y,_.y,1.6,L));const K=Math.tan(e.fov*ft/360),me=x()?17.2:23.4,ae=Math.max(16.6/(2*K),me/(2*K*e.aspect))*(1+N*.07);y=L?qn(y,ae,1.6,L):ae,e.zoom=h.zoom,e.position.set(Math.sin(h.az)*Math.cos(h.el),Math.sin(h.el),Math.cos(h.az)*Math.cos(h.el)).multiplyScalar(y).add(d),e.position.y=Math.max(.55,e.position.y),e.lookAt(d),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.classList.toggle("away",h.zoom>1.35),o("#back").textContent=Math.cos(h.az)<0?"回到湖边":"球囊背面";const he=M?.b;if(a.hidden=!he||M.far<=5,!a.hidden){const Ce=n.zoneOf(he.aim);a.dataset.zone!==String(Ce)&&(a.dataset.zone=Ce,a.textContent=A[Ce]),g.copy(he.pos).project(e),U(a,Lt((g.x+1)*innerWidth/2,92,innerWidth-92),Lt((1-g.y)*innerHeight/2-86,40,innerHeight-40))}return c.hidden=v||!!M||h.zoom>1.5||Math.cos(h.az)<.3,c.hidden||(g.copy(te.pos),g.y+=te.crown-te.spec.R*.42,g.project(e),U(c,(g.x+1)*innerWidth/2,(1-g.y)*innerHeight/2)),y}}}const Ku=document.querySelector("canvas"),mn=new o_({canvas:Ku,antialias:!0,powerPreference:"high-performance"});mn.toneMapping=xl;mn.toneMappingExposure=1;mn.shadowMap.enabled=!0;mn.shadowMap.type=Js;const cn=new ou,Cs=new Rn(26,1,1,400);Cs.layers.enable(1);cn.fog=new Pl(16777215,30,32);const Qu=u_(cn);{const i=new dr(mn),e=new ou;e.add(Qu.dome.clone()),cn.environment=i.fromScene(e,0,1,400).texture,cn.environmentIntensity=.38,i.dispose()}d_(cn);const Sv=h_(cn),Es=p_(cn),ws=R_(cn),ai=_v(cn,ws.market,ws.roost,Es.ripple),yv=vv(cn);let kn=0,dl=performance.now(),pl=2;const us=Mv(Ku,Cs,mn,ai,()=>{ai.reset(),Es.reset(),kn=0,pl=2,ql(0)},(i,e)=>Es.resize(i,e)),If=document.querySelector("footer strong");function bv(){const{balloons:i,cast:e}=ai,t=(s,r)=>e.some(o=>o.kind===s&&r(o));if(t("goat",s=>s.node.id==="pier"))return"山羊坐着气球，下到码头来了";if(t("duck",s=>s.node.id==="cliff"))return"鸭子逛到了崖上的早市";if(ws.market.open>.6)return"山羊下来了，崖边早市开张";if(t("duck",s=>typeof s.node.id=="number"&&s.i<5))return"鸭子登上吊篮，正在挑东西";const n=ai.links.find(s=>s.p===i[0]||s.q===i[0]);return n?n.q.fixed?"吊篮靠岸，木板搭过去了":"一样高的吊篮，自己搭上了木板":"上下拖动气球，看它被风带去哪里"}function ql(i){kn+=i,ai.update(kn,i),ws.sway(kn),Qu.update(kn),Sv(kn),Es.update(kn,i),yv(kn,i,us.zone),(pl-=i)<0&&(pl=1.6+qe()*2.6,Es.ripple(-12+qe()*18,1+qe()*5,.35));const e=us.update(kn,i);cn.fog.near=e-3;const t=bv();If.textContent!==t&&(If.textContent=t),mn.render(cn,Cs)}window.balloonMarket=()=>({az:us.view.az,el:us.view.el,zoom:us.view.zoom,held:us.held,t:kn,open:ws.market.open,trade:ws.market.trade,balloons:ai.balloons.map(i=>({name:i.spec.sign,x:i.pos.x,y:i.pos.y,z:i.pos.z,aim:i.aim,fire:i.fire,speed:i.vel.length()})),links:ai.links.map(i=>({a:i.p.id,b:i.q.id,k:i.k})),cast:ai.cast.map(i=>({kind:i.kind,i:i.i,node:i.node.id,spot:i.spot.kind,busy:!!i.path,item:i.item,high:i.body.root.position.y})),calls:mn.info.render.calls,screen:ai.balloons.map(i=>{const e=i.pos.clone();return e.y+=i.crown,e.project(Cs),[(e.x+1)*innerWidth/2,(1-e.y)*innerHeight/2]})});mn.setRenderTarget(Es.water.getRenderTarget());const Ev=mn.compileAsync(cn,Cs);mn.setRenderTarget(null);await Promise.all([Ev,mn.compileAsync(cn,Cs)]);dl=performance.now();ql(0);window.__GAME_LOADING__?.ready();mn.setAnimationLoop(i=>{const e=Math.max(0,Math.min(.05,(i-dl)/1e3));dl=i,document.hidden||ql(e)});
