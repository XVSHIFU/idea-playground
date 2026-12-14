const Ld="modulepreload",Dd=function(s,e){return new URL(s,e).href},J0={},Id=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");i=l(t.map(u=>{if(u=Dd(u,n),u in J0)return;J0[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(n)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===u&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":Ld,h||(d.as="script"),d.crossOrigin="",d.href=u,c&&d.setAttribute("nonce",c),document.head.appendChild(d),h)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Q0="attached",Nd="detached";const dn="srgb",on="srgb-linear",cc="linear",Gt="srgb";const eu="300 es";class so{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tu=1234567;const Ao=Math.PI/180,Jr=180/Math.PI;function Fi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function M0(s,e){return(s%e+e)%e}function Ud(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Fd(s,e,t){return s!==e?(t-s)/(e-s):0}function Ro(s,e,t){return(1-t)*s+t*e}function kd(s,e,t,n){return Ro(s,e,1-Math.exp(-t*n))}function Bd(s,e=1){return e-Math.abs(M0(s,e*2)-e)}function Od(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Gd(s,e){return s+Math.random()*(e-s)}function Vd(s){return s*(.5-Math.random())}function Wd(s){s!==void 0&&(tu=s);let e=tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(s){return s*Ao}function Xd(s){return s*Jr}function jd(s){return(s&s-1)===0&&s!==0}function $d(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Li(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const be={DEG2RAD:Ao,RAD2DEG:Jr,generateUUID:Fi,clamp:Mt,euclideanModulo:M0,mapLinear:Ud,inverseLerp:Fd,lerp:Ro,damp:kd,pingpong:Bd,smoothstep:Od,smootherstep:zd,randInt:Hd,randFloat:Gd,randFloatSpread:Vd,seededRandom:Wd,degToRad:qd,radToDeg:Xd,isPowerOfTwo:jd,ceilPowerOfTwo:$d,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:Zd,normalize:kt,denormalize:Li};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),T=Math.atan2(E,p*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}const _=a*y;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gc=new W,nu=new wt;class yt{constructor(e,t,n,i,r,o,a,c,l){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],_=i[7],E=i[2],T=i[5],C=i[8];return r[0]=o*v+a*y+c*E,r[3]=o*m+a*x+c*T,r[6]=o*p+a*_+c*C,r[1]=l*v+u*y+h*E,r[4]=l*m+u*x+h*T,r[7]=l*p+u*_+h*C,r[2]=f*v+d*y+g*E,r[5]=f*m+d*x+g*T,r[8]=f*p+d*_+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vc=new yt;function tf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kd(){const s=Xo("canvas");return s.style.display="block",s}const iu={};function jo(s){s in iu||(iu[s]=!0,console.warn(s))}function Jd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const su=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){const s={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(i.r=qr(i.r),i.g=qr(i.g),i.b=qr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?cc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[on]:{primaries:e,whitePoint:n,transfer:cc,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}const Lt=Qd();function gs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let wr;class e1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Xo("canvas")),wr.width=e.width,wr.height=e.height;const i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let t1=0;class b0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wc(i[o].image)):r.push(Wc(i[o]))}else r=Wc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?e1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n1=0;const qc=new W;class bn extends so{constructor(e=bn.DEFAULT_IMAGE,t=bn.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,c=1009,l=bn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Fi(),this.name="",this.source=new b0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=300;bn.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,i=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,E=(p+1)/2,T=(u+f)/4,C=(h+v)/4,w=(g+m)/4;return x>_&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=C/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i1 extends so{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new bn(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new b0(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends i1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nf extends bn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s1 extends bn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),ga.subVectors(this.max,uo),Tr.subVectors(e.a,uo),Er.subVectors(e.b,uo),Ar.subVectors(e.c,uo),Rs.subVectors(Er,Tr),Cs.subVectors(Ar,Er),Ks.subVectors(Tr,Ar);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Ks.z,Ks.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Ks.z,0,-Ks.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Ks.y,Ks.x,0];return!Xc(t,Tr,Er,Ar,ga)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,Tr,Er,Ar,ga))?!1:(va.crossVectors(Rs,Cs),t=[va.x,va.y,va.z],Xc(t,Tr,Er,Ar,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ts=[new W,new W,new W,new W,new W,new W,new W,new W],vi=new W,ma=new Oi,Tr=new W,Er=new W,Ar=new W,Rs=new W,Cs=new W,Ks=new W,uo=new W,ga=new W,va=new W,Js=new W;function Xc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Js.fromArray(s,r);const a=i.x*Math.abs(Js.x)+i.y*Math.abs(Js.y)+i.z*Math.abs(Js.z),c=e.dot(Js),l=t.dot(Js),u=n.dot(Js);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const r1=new Oi,ho=new W,jc=new W;class Xn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):r1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);const t=ho.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ho,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(jc)),this.expandByPoint(ho.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ns=new W,$c=new W,xa=new W,Ps=new W,Yc=new W,_a=new W,Zc=new W;class Tc{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub($c);const r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=Ps.dot(this.direction),c=-Ps.dot(xa),l=Ps.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($c).addScaledVector(xa,f),d}intersectSphere(e,t){ns.subVectors(e.center,this.origin);const n=ns.dot(this.direction),i=ns.dot(ns)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,i,r){Yc.subVectors(t,e),_a.subVectors(n,e),Zc.crossVectors(Yc,_a);let o=this.direction.dot(Zc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);const c=a*this.direction.dot(_a.crossVectors(Ps,_a));if(c<0)return null;const l=a*this.direction.dot(Yc.cross(Ps));if(l<0||c+l>o)return null;const u=-a*Ps.dot(Zc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,g,v,m){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,n){const i=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ls.crossVectors(n,ni),Ls.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ls.crossVectors(n,ni)),Ls.normalize(),ya.crossVectors(ni,Ls),i[0]=Ls.x,i[4]=ya.x,i[8]=ni.x,i[1]=Ls.y,i[5]=ya.y,i[9]=ni.y,i[2]=Ls.z,i[6]=ya.z,i[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],E=n[15],T=i[0],C=i[4],w=i[8],M=i[12],S=i[1],A=i[5],I=i[9],D=i[13],U=i[2],B=i[6],O=i[10],Z=i[14],q=i[3],se=i[7],ie=i[11],ve=i[15];return r[0]=o*T+a*S+c*U+l*q,r[4]=o*C+a*A+c*B+l*se,r[8]=o*w+a*I+c*O+l*ie,r[12]=o*M+a*D+c*Z+l*ve,r[1]=u*T+h*S+f*U+d*q,r[5]=u*C+h*A+f*B+d*se,r[9]=u*w+h*I+f*O+d*ie,r[13]=u*M+h*D+f*Z+d*ve,r[2]=g*T+v*S+m*U+p*q,r[6]=g*C+v*A+m*B+p*se,r[10]=g*w+v*I+m*O+p*ie,r[14]=g*M+v*D+m*Z+p*ve,r[3]=y*T+x*S+_*U+E*q,r[7]=y*C+x*A+_*B+E*se,r[11]=y*w+x*I+_*O+E*ie,r[15]=y*M+x*D+_*Z+E*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,E=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,T=t*y+n*x+i*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=y*C,e[1]=(v*f*r-h*m*r-v*i*d+n*m*d+h*i*p-n*f*p)*C,e[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*p+n*c*p)*C,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*C,e[4]=x*C,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*C,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*C,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*C,e[8]=_*C,e[9]=(g*h*r-u*v*r-g*n*d+t*v*d+u*n*p-t*h*p)*C,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*C,e[12]=E*C,e[13]=(u*v*i-g*h*i+g*n*f-t*v*f-u*n*m+t*h*m)*C,e[14]=(g*a*i-o*v*i-g*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,y=c*l,x=c*u,_=c*h,E=n.x,T=n.y,C=n.z;return i[0]=(1-(v+p))*E,i[1]=(d+_)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+x)*C,i[9]=(m-y)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Rr.set(i[0],i[1],i[2]).length();const o=Rr.set(i[4],i[5],i[6]).length(),a=Rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],xi.copy(this);const l=1/r,u=1/o,h=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=2e3,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===2e3)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===2001)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=2e3,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===2e3)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===2001)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Rr=new W,xi=new Ye,o1=new W(0,0,0),a1=new W(1,1,1),Ls=new W,ya=new W,ni=new W,ou=new Ye,au=new wt;class kn{constructor(e=0,t=0,n=0,i=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c1=0;const cu=new W,Cr=new wt,is=new Ye,Ma=new W,fo=new W,l1=new W,u1=new wt,lu=new W(1,0,0),uu=new W(0,1,0),hu=new W(0,0,1),fu={type:"added"},h1={type:"removed"},Pr={type:"childadded",child:null},Kc={type:"childremoved",child:null};class Ht extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new W,t=new kn,n=new wt,i=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new yt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(fo,Ma,this.up):is.lookAt(Ma,fo,this.up),this.quaternion.setFromRotationMatrix(is),i&&(is.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(is),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h1),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,u1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ht.DEFAULT_UP=new W(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new W,ss=new W,Jc=new W,rs=new W,Lr=new W,Dr=new W,du=new W,Qc=new W,el=new W,tl=new W,nl=new Et,il=new Et,sl=new Et;class Di{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_i.subVectors(i,t),ss.subVectors(n,t),Jc.subVectors(e,t);const o=_i.dot(_i),a=_i.dot(ss),c=_i.dot(Jc),l=ss.dot(ss),u=ss.dot(Jc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),ss.subVectors(e,t),_i.cross(ss).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),_i.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Di.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Lr.subVectors(i,n),Dr.subVectors(r,n),Qc.subVectors(e,n);const c=Lr.dot(Qc),l=Dr.dot(Qc);if(c<=0&&l<=0)return t.copy(n);el.subVectors(e,i);const u=Lr.dot(el),h=Dr.dot(el);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);tl.subVectors(e,r);const d=Lr.dot(tl),g=Dr.dot(tl);if(g>=0&&d<=g)return t.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Dr,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return du.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(du,a);const p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},ba={h:0,s:0,l:0};function rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=M0(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rl(o,r,e+1/3),this.g=rl(o,r,e),this.b=rl(o,r,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Lt.workingToColorSpace(Cn.copy(this),e),Math.round(Mt(Cn.r*255,0,255))*65536+Math.round(Mt(Cn.g*255,0,255))*256+Math.round(Mt(Cn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Cn.copy(this),t);const n=Cn.r,i=Cn.g,r=Cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=dn){Lt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,n=Cn.g,i=Cn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(ba);const n=Ro(Ds.h,ba.h,t),i=Ro(Ds.s,ba.s,t),r=Ro(Ds.l,ba.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new st;st.NAMES=rf;let f1=0;class Zi extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ni extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const us=d1();function d1(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function p1(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Mt(s,-65504,65504),us.floatView[0]=s;const e=us.uint32View[0],t=e>>23&511;return us.baseTable[t]+((e&8388607)>>us.shiftTable[t])}function m1(s){const e=s>>10;return us.uint32View[0]=us.mantissaTable[us.offsetTable[e]+(s&1023)]+us.exponentTable[e],us.floatView[0]}class pu{static toHalfFloat(e){return p1(e)}static fromHalfFloat(e){return m1(e)}}const un=new W,Sa=new Je;let g1=0;class An{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class S0 extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class of extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}}let v1=0;const li=new Ye,ol=new Ht,Ir=new W,ii=new Oi,po=new Oi,xn=new W;class It extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?of:S0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ii.min,po.min),ii.expandByPoint(xn),xn.addVectors(ii.max,po.max),ii.expandByPoint(xn)):(ii.expandByPoint(po.min),ii.expandByPoint(po.max))}ii.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)xn.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(e,l),xn.add(Ir)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new W,c[w]=new W;const l=new W,u=new W,h=new W,f=new Je,d=new Je,g=new Je,v=new W,m=new W;function p(w,M,S){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(A),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(A),a[w].add(v),a[M].add(v),a[S].add(v),c[w].add(m),c[M].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,M=y.length;w<M;++w){const S=y[w],A=S.start,I=S.count;for(let D=A,U=A+I;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new W,_=new W,E=new W,T=new W;function C(w){E.fromBufferAttribute(i,w),T.copy(E);const M=a[w];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(T,M);const A=_.dot(c[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,A)}for(let w=0,M=y.length;w<M;++w){const S=y[w],A=S.start,I=S.count;for(let D=A,U=A+I;D<U;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new W,r=new W,o=new W,a=new W,c=new W,l=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new An(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mu=new Ye,Qs=new Tc,wa=new Xn,gu=new W,Ta=new W,Ea=new W,Aa=new W,al=new W,Ra=new W,vu=new W,Ca=new W;class it extends Ht{constructor(e=new It,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(al.fromBufferAttribute(h,e),o?Ra.addScaledVector(al,u):Ra.addScaledVector(al.sub(t),u))}t.add(Ra)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(wa.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(wa,gu)===null||Qs.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const T=a.getX(_),C=a.getX(_+1),w=a.getX(_+2);i=Pa(this,p,e,n,l,u,h,T,C,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Pa(this,o,e,n,l,u,h,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=x;_<E;_+=3){const T=_,C=_+1,w=_+2;i=Pa(this,p,e,n,l,u,h,T,C,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;i=Pa(this,o,e,n,l,u,h,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function x1(s,e,t,n,i,r,o,a){let c;if(e.side===1?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===0,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ca);return l<t.near||l>t.far?null:{distance:l,point:Ca.clone(),object:s}}function Pa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ta),s.getVertexPosition(c,Ea),s.getVertexPosition(l,Aa);const u=x1(s,e,t,n,Ta,Ea,Aa,vu);if(u){const h=new W;Di.getBarycoord(vu,Ta,Ea,Aa,h),i&&(u.uv=Di.getInterpolatedAttribute(i,a,c,l,h,new Je)),r&&(u.uv1=Di.getInterpolatedAttribute(r,a,c,l,h,new Je)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,c,l,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new W,materialIndex:0};Di.getNormal(Ta,Ea,Aa,f.normal),u.face=f,u.barycoord=h}return u}class Wn extends It{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(v,m,p,y,x,_,E,T,C,w,M){const S=_/C,A=E/w,I=_/2,D=E/2,U=T/2,B=C+1,O=w+1;let Z=0,q=0;const se=new W;for(let ie=0;ie<O;ie++){const ve=ie*A-D;for(let fe=0;fe<B;fe++){const j=fe*S-I;se[v]=j*y,se[m]=ve*x,se[p]=U,l.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=T>0?1:-1,u.push(se.x,se.y,se.z),h.push(fe/C),h.push(1-ie/w),Z+=1}}for(let ie=0;ie<w;ie++)for(let ve=0;ve<C;ve++){const fe=f+ve+B*ie,j=f+ve+B*(ie+1),J=f+(ve+1)+B*(ie+1),oe=f+(ve+1)+B*ie;c.push(fe,j,oe),c.push(j,J,oe),q+=6}a.addGroup(d,q,M),d+=q,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function On(s){const e={};for(let t=0;t<s.length;t++){const n=Qr(s[t]);for(const i in n)e[i]=n[i]}return e}function _1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function af(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const y1={clone:Qr,merge:On};var M1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cf extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Is=new W,xu=new Je,_u=new Je;class Nn extends cf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,xu,_u),t.subVectors(_u,xu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Nr=-90,Ur=1;class lf extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Nn(Nr,Ur,e,t);i.layers=this.layers,this.add(i);const r=new Nn(Nr,Ur,e,t);r.layers=this.layers,this.add(r);const o=new Nn(Nr,Ur,e,t);o.layers=this.layers,this.add(o);const a=new Nn(Nr,Ur,e,t);a.layers=this.layers,this.add(a);const c=new Nn(Nr,Ur,e,t);c.layers=this.layers,this.add(c);const l=new Nn(Nr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uf extends bn{constructor(e=[],t=301,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hf extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new uf(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const o=new it(i,r),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new lf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class gt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const S1={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class w0 extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class w1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new W;class T0{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new T0(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const yu=new W,Mu=new Et,bu=new Et,T1=new W,Su=new Ye,La=new W,ll=new Xn,wu=new Ye,ul=new Tc;class ff extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Q0,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)!==!1&&(wu.copy(i).invert(),ul.copy(e.ray).applyMatrix4(wu),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ul)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Q0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Mu.fromBufferAttribute(i.attributes.skinIndex,e),bu.fromBufferAttribute(i.attributes.skinWeight,e),yu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=bu.getComponent(r);if(o!==0){const a=Mu.getComponent(r);Su.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(T1.copy(yu).applyMatrix4(Su),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class E0 extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ra extends bn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=1003,u=1003,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tu=new Ye,E1=new Ye;class Ec{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:E1;Tu.multiplyMatrices(a,t[r]),Tu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ec(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ra(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new E0),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class $o extends An{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fr=new Ye,Eu=new Ye,Da=[],Au=new Oi,A1=new Ye,mo=new it,go=new Xn;class mn extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,A1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Au.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Au)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),go.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fr),Eu.multiplyMatrices(n,Fr),mo.matrixWorld=Eu,mo.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){const c=Da[o];c.instanceId=r,c.object=this,t.push(c)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(i*this.count),i,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hl=new W,R1=new W,C1=new yt;class rr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=hl.subVectors(n,t).cross(R1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||C1.getNormalMatrix(e),i=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const er=new Xn,P1=new Je(.5,.5),Ia=new W;class js{constructor(e=new rr,t=new rr,n=new rr,i=new rr,r=new rr,o=new rr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],x=r[13],_=r[14],E=r[15];if(i[0].setComponents(l-o,d-u,p-g,E-y).normalize(),i[1].setComponents(l+o,d+u,p+g,E+y).normalize(),i[2].setComponents(l+a,d+h,p+v,E+x).normalize(),i[3].setComponents(l-a,d-h,p-v,E-x).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,E-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,E-_).normalize(),t===2e3)i[5].setComponents(l+c,d+f,p+m,E+_).normalize();else if(t===2001)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);const t=P1.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ia.x=i.normal.x>0?e.max.x:e.min.x,Ia.y=i.normal.y>0?e.max.y:e.min.y,Ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class df extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lc=new W,uc=new W,Ru=new Ye,vo=new Tc,Na=new Xn,fl=new W,Cu=new W;class A0 extends Ht{constructor(e=new It,t=new df){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)lc.fromBufferAttribute(t,i-1),uc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=lc.distanceTo(uc);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Ru.copy(i).invert(),vo.copy(e.ray).applyMatrix4(Ru);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=u.getX(v),y=u.getX(v+1),x=Ua(this,e,vo,c,p,y,v);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=Ua(this,e,vo,c,v,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){const p=Ua(this,e,vo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Ua(this,e,vo,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ua(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(lc.fromBufferAttribute(a,i),uc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,uc,fl,Cu)>n)return;fl.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(fl);if(!(l<e.near||l>e.far))return{distance:l,point:Cu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Pu=new W,Lu=new W;class L1 extends A0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Pu.fromBufferAttribute(t,i),Lu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pu.distanceTo(Lu);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class D1 extends A0{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class pf extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Du=new Ye,$l=new Tc,Fa=new Xn,ka=new W;class mf extends Ht{constructor(e=new It,t=new pf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;Du.copy(i).invert(),$l.copy(e.ray).applyMatrix4(Du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);ka.fromBufferAttribute(h,m),Iu(ka,m,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)ka.fromBufferAttribute(h,g),Iu(ka,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Iu(s,e,t,n,i,r,o){const a=$l.distanceSqToPoint(s);if(a<t){const c=new W;$l.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class R0 extends bn{constructor(e,t,n=1014,i,r,o,a=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new b0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gf extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class C0 extends It{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new W,u=new Je;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new C0(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class oi extends It{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){const _=new W,E=new W;let T=0;const C=(t-e)/n;for(let w=0;w<=r;w++){const M=[],S=w/r,A=S*(t-e)+e;for(let I=0;I<=i;I++){const D=I/i,U=D*c+a,B=Math.sin(U),O=Math.cos(U);E.x=A*B,E.y=-S*n+m,E.z=A*O,h.push(E.x,E.y,E.z),_.set(B,C,O).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-S),M.push(g++)}v.push(M)}for(let w=0;w<i;w++)for(let M=0;M<r;M++){const S=v[M][w],A=v[M+1][w],I=v[M+1][w+1],D=v[M][w+1];(e>0||M!==0)&&(u.push(S,A,D),T+=3),(t>0||M!==r-1)&&(u.push(A,I,D),T+=3)}l.addGroup(p,T,0),p+=T}function x(_){const E=g,T=new Je,C=new W;let w=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const A=g;for(let I=0;I<=i;I++){const U=I/i*c+a,B=Math.cos(U),O=Math.sin(U);C.x=M*O,C.y=m*S,C.z=M*B,h.push(C.x,C.y,C.z),f.push(0,S,0),T.x=B*.5+.5,T.y=O*.5*S+.5,d.push(T.x,T.y),g++}for(let I=0;I<i;I++){const D=E+I,U=A+I;_===!0?u.push(U,U+1,D):u.push(U+1,U,D),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends It{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new W,_=new W,E=new W;for(let T=0;T<t.length;T+=3)d(t[T+0],x),d(t[T+1],_),d(t[T+2],E),c(x,_,E,y)}function c(y,x,_,E){const T=E+1,C=[];for(let w=0;w<=T;w++){C[w]=[];const M=y.clone().lerp(_,w/T),S=x.clone().lerp(_,w/T),A=T-w;for(let I=0;I<=A;I++)I===0&&w===T?C[w][I]=M:C[w][I]=M.clone().lerp(S,I/A)}for(let w=0;w<T;w++)for(let M=0;M<2*(T-w)-1;M++){const S=Math.floor(M/2);M%2===0?(f(C[w][S+1]),f(C[w+1][S]),f(C[w][S])):(f(C[w][S+1]),f(C[w+1][S+1]),f(C[w+1][S]))}}function l(y){const x=new W;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){const y=new W;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],E=o[y+4],T=Math.max(x,_,E),C=Math.min(x,_,E);T>.9&&C<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const y=new W,x=new W,_=new W,E=new W,T=new Je,C=new Je,w=new Je;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),E.copy(y).add(x).add(_).divideScalar(3);const A=m(E);v(T,S+0,y,A),v(C,S+2,x,A),v(w,S+4,_,A)}}function v(y,x,_,E){E<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.vertices,e.indices,e.radius,e.details)}}class P0 extends oa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new P0(e.radius,e.detail)}}class Ts{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Je:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,i=[],r=[],o=[],a=new W,c=new Ye;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Mt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Mt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vf extends Ts{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Je){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class I1 extends vf{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function L0(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ba=new W,dl=new L0,pl=new L0,ml=new L0;class Ji extends Ts{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new W){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ba.subVectors(i[0],i[1]).add(i[0]),l=Ba);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ba.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),dl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),pl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),ml.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),pl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ml.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new W().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Nu(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function N1(s,e){const t=1-s;return t*t*e}function U1(s,e){return 2*(1-s)*s*e}function F1(s,e){return s*s*e}function Co(s,e,t,n){return N1(s,e)+U1(s,t)+F1(s,n)}function k1(s,e){const t=1-s;return t*t*t*e}function B1(s,e){const t=1-s;return 3*t*t*s*e}function O1(s,e){return 3*(1-s)*s*s*e}function z1(s,e){return s*s*s*e}function Po(s,e,t,n,i){return k1(s,e)+B1(s,t)+O1(s,n)+z1(s,i)}class H1 extends Ts{constructor(e=new Je,t=new Je,n=new Je,i=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Je){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(e,i.x,r.x,o.x,a.x),Po(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class G1 extends Ts{constructor(e=new W,t=new W,n=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new W){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(e,i.x,r.x,o.x,a.x),Po(e,i.y,r.y,o.y,a.y),Po(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class V1 extends Ts{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W1 extends Ts{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class q1 extends Ts{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Co(e,i.x,r.x,o.x),Co(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends Ts{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Co(e,i.x,r.x,o.x),Co(e,i.y,r.y,o.y),Co(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _f extends Ts{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Nu(a,c.x,l.x,u.x,h.x),Nu(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Je().fromArray(i))}return this}}var X1=Object.freeze({__proto__:null,ArcCurve:I1,CatmullRomCurve3:Ji,CubicBezierCurve:H1,CubicBezierCurve3:G1,EllipseCurve:vf,LineCurve:V1,LineCurve3:W1,QuadraticBezierCurve:q1,QuadraticBezierCurve3:xf,SplineCurve:_f});class zi extends oa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zi(e.radius,e.detail)}}class Ac extends It{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new W,f=new Je,d=new W,g=new W,v=new W;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){const x=n+y*u*i,_=Math.sin(x),E=Math.cos(x);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*E,o.push(h.x,h.y,h.z),f.x=y/t,f.y=T/(e.length-1),a.push(f.x,f.y);const C=c[3*T+0]*_,w=c[3*T+1],M=c[3*T+0]*E;l.push(C,w,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const _=x+y*e.length,E=_,T=_+e.length,C=_+e.length+1,w=_+1;r.push(E,T,w),r.push(C,w,T)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ac(e.points,e.segments,e.phiStart,e.phiLength)}}class D0 extends oa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new D0(e.radius,e.detail)}}class Sn extends It{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*f-o;for(let x=0;x<l;x++){const _=x*h-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),T=y+1+l*p;d.push(x,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends It{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new W,f=new W,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const T=E/t;h.x=-e*Math.cos(i+T*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],_=u[p][y],E=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&d.push(x,_,T),(p!==n-1||c<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ki extends It{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new W,h=new W,f=new W;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Rc extends It{constructor(e=new xf(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,c=new W,l=new Je;let u=new W;const h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),p()}function m(x){u=e.getPointAt(x/t,u);const _=o.normals[x],E=o.binormals[x];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,w=Math.sin(C),M=-Math.cos(C);c.x=M*_.x+w*E.x,c.y=M*_.y+w*E.y,c.z=M*_.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const E=(i+1)*(x-1)+(_-1),T=(i+1)*x+(_-1),C=(i+1)*x+_,w=(i+1)*(x-1)+_;g.push(E,T,w),g.push(T,C,w)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)l.x=x/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Rc(new X1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class $t extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qi extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class j1 extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $1 extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Oa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Y1(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Z1(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Uu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function yf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class aa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class K1 extends aa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,c=2*n-t;break;case 2402:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+y*o[l+E]+x*o[c+E]+_*o[h+E];return r}}class J1 extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Q1 extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Hi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Q1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new J1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new K1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Y1(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=2301;class ro extends Hi{constructor(e,t,n){super(e,t,n)}}ro.prototype.ValueTypeName="bool";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=2300;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Mf extends Hi{constructor(e,t,n,i){super(e,t,n,i)}}Mf.prototype.ValueTypeName="color";class eo extends Hi{constructor(e,t,n,i){super(e,t,n,i)}}eo.prototype.ValueTypeName="number";class ep extends aa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)wt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class to extends Hi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ep(this.times,this.values,this.getValueSize(),e)}}to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends Hi{constructor(e,t,n){super(e,t,n)}}oo.prototype.ValueTypeName="string";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=2300;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;class no extends Hi{constructor(e,t,n,i){super(e,t,n,i)}}no.prototype.ValueTypeName="vector";class tp{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ip(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Hi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Z1(c);c=Uu(c,1,u),l=Uu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new eo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,g,v){if(d.length!==0){const m=[],p=[];yf(d,m,p,g),m.length!==0&&v.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(const v in d){const m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new eo(".morphTargetInfluence["+v+"]",m,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(no,d+".position",f,"pos",i),n(to,d+".quaternion",f,"rot",i),n(no,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function np(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return eo;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return Mf;case"quaternion":return to;case"bool":case"boolean":return ro;case"string":return oo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ip(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=np(s.type);if(s.times===void 0){const t=[],n=[];yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const hs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class sp{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const rp=new sp;class Mr{constructor(e){this.manager=e!==void 0?e:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const os={};class op extends Error{constructor(e,t){super(e),this.response=t}}class I0 extends Mr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=hs.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:i});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=os[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let T=0,C=u.length;T<C;T++){const w=u[T];w.onProgress&&w.onProgress(E)}p.enqueue(_),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new op(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{hs.add(`file:${e}`,l);const u=os[e];delete os[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=os[e];if(u===void 0)throw this.manager.itemError(e),l;delete os[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const kr=new WeakMap;class ap extends Mr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=hs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=Xo("img");function c(){u(),t&&t(this);const h=kr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}kr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),hs.remove(`image:${e}`);const f=kr.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hs.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class cp extends Mr{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new ra,a=new I0(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:1001,o.wrapT=l.wrapT!==void 0?l.wrapT:1001,o.magFilter=l.magFilter!==void 0?l.magFilter:1006,o.minFilter=l.minFilter!==void 0?l.minFilter:1006,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=1008),l.mipmapCount===1&&(o.minFilter=1006),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}}class bf extends Mr{constructor(e){super(e)}load(e,t,n,i){const r=new bn,o=new ap(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Cc extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sf extends Cc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gl=new Ye,Fu=new W,ku=new W;class N0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lp extends N0{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Jr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class up extends Cc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Bu=new Ye,xo=new W,vl=new W;class hp extends N0{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),vl.copy(n.position),vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vl),n.updateMatrixWorld(),i.makeTranslation(-xo.x,-xo.y,-xo.z),Bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,n.coordinateSystem,n.reversedDepth)}}class fp extends Cc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pc extends cf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dp extends N0{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wf extends Cc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new dp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Tf extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const xl=new WeakMap;class pp extends Mr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=hs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(xl.has(o)===!0)i&&i(xl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hs.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xl.set(c,l),hs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});hs.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class mp extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const U0="\\[\\]\\.:\\/",gp=new RegExp("["+U0+"]","g"),F0="[^"+U0+"]",vp="[^"+U0.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",F0),_p=/(WCOD+)?/.source.replace("WCOD",vp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",F0),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",F0),bp=new RegExp("^"+xp+_p+yp+Mp+"$"),Sp=["material","materials","bones","map"];class wp{constructor(e,t,n){const i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(e){const t=bp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=wp;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ou(s,e,t,n){const i=Tp(n);switch(t){case 1021:return s*e;case 1028:return s*e/i.components*i.byteLength;case 1029:return s*e/i.components*i.byteLength;case 1030:return s*e*2/i.components*i.byteLength;case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:return s*e*4/i.components*i.byteLength;case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ep(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,_m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Em=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,h2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,f2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A2=`uniform sampler2D t2D;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`#include <common>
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
}`,I2=`#if DEPTH_PACKING == 3200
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
}`,N2=`#define DISTANCE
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
}`,U2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,H2=`uniform vec3 diffuse;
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
}`,G2=`#define LAMBERT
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
}`,V2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W2=`#define MATCAP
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
}`,q2=`#define MATCAP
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
}`,X2=`#define NORMAL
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
}`,j2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$2=`#define PHONG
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
}`,Y2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z2=`#define STANDARD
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
}`,K2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,J2=`#define TOON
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
}`,Q2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Ip,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:kp,beginnormal_vertex:Bp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:qp,color_fragment:Xp,color_pars_fragment:jp,color_pars_vertex:$p,color_vertex:Yp,common:Zp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:em,emissivemap_fragment:tm,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:cm,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:um,fog_pars_vertex:hm,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:vm,lights_pars_begin:xm,lights_toon_fragment:ym,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Em,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:qm,normal_pars_fragment:Xm,normal_pars_vertex:jm,normal_vertex:$m,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:e2,packing:t2,premultiplied_alpha_fragment:n2,project_vertex:i2,dithering_fragment:s2,dithering_pars_fragment:r2,roughnessmap_fragment:o2,roughnessmap_pars_fragment:a2,shadowmap_pars_fragment:c2,shadowmap_pars_vertex:l2,shadowmap_vertex:u2,shadowmask_pars_fragment:h2,skinbase_vertex:f2,skinning_pars_vertex:d2,skinning_vertex:p2,skinnormal_vertex:m2,specularmap_fragment:g2,specularmap_pars_fragment:v2,tonemapping_fragment:x2,tonemapping_pars_fragment:_2,transmission_fragment:y2,transmission_pars_fragment:M2,uv_pars_fragment:b2,uv_pars_vertex:S2,uv_vertex:w2,worldpos_vertex:T2,background_vert:E2,background_frag:A2,backgroundCube_vert:R2,backgroundCube_frag:C2,cube_vert:P2,cube_frag:L2,depth_vert:D2,depth_frag:I2,distanceRGBA_vert:N2,distanceRGBA_frag:U2,equirect_vert:F2,equirect_frag:k2,linedashed_vert:B2,linedashed_frag:O2,meshbasic_vert:z2,meshbasic_frag:H2,meshlambert_vert:G2,meshlambert_frag:V2,meshmatcap_vert:W2,meshmatcap_frag:q2,meshnormal_vert:X2,meshnormal_frag:j2,meshphong_vert:$2,meshphong_frag:Y2,meshphysical_vert:Z2,meshphysical_frag:K2,meshtoon_vert:J2,meshtoon_frag:Q2,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},qe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Xi={basic:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new st(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:On([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:On([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:On([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new st(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:On([qe.points,qe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:On([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:On([qe.common,qe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:On([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:On([qe.sprite,qe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:On([qe.common,qe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:On([qe.lights,qe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Xi.physical={uniforms:On([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const za={r:0,b:0,g:0},tr=new kn,og=new Ye;function ag(s,e,t,n,i,r,o){const a=new st(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const E=g(x);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===306)?(u===void 0&&(u=new it(new Wn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Qr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(tr)),u.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Gt,(h!==E||f!==E.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new it(new Sn(2,2),new fn({name:"BackgroundMaterial",uniforms:Qr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(za,af(s)),n.buffers.color.setClear(za.r,za.g,za.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:y}}function cg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,A,I,D,U){let B=!1;const O=h(D,I,A);r!==O&&(r=O,l(r.object)),B=d(S,D,I,U),B&&g(S,D,I,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(S,A,I,D),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,A,I){const D=I.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let B=U[A.id];B===void 0&&(B={},U[A.id]=B);let O=B[D];return O===void 0&&(O=f(c()),B[D]=O),O}function f(S){const A=[],I=[],D=[];for(let U=0;U<t;U++)A[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:S,attributes:{},index:null}}function d(S,A,I,D){const U=r.attributes,B=A.attributes;let O=0;const Z=I.getAttributes();for(const q in Z)if(Z[q].location>=0){const ie=U[q];let ve=B[q];if(ve===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),ie===void 0||ie.attribute!==ve||ve&&ie.data!==ve.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function g(S,A,I,D){const U={},B=A.attributes;let O=0;const Z=I.getAttributes();for(const q in Z)if(Z[q].location>=0){let ie=B[q];ie===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));const ve={};ve.attribute=ie,ie&&ie.data&&(ve.data=ie.data),U[q]=ve,O++}r.attributes=U,r.attributesNum=O,r.index=D}function v(){const S=r.newAttributes;for(let A=0,I=S.length;A<I;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){const I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[S]=1,D[S]===0&&(s.enableVertexAttribArray(S),D[S]=1),U[S]!==A&&(s.vertexAttribDivisor(S,A),U[S]=A)}function y(){const S=r.newAttributes,A=r.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==S[I]&&(s.disableVertexAttribArray(I),A[I]=0)}function x(S,A,I,D,U,B,O){O===!0?s.vertexAttribIPointer(S,A,I,U,B):s.vertexAttribPointer(S,A,I,D,U,B)}function _(S,A,I,D){v();const U=D.attributes,B=I.getAttributes(),O=A.defaultAttributeValues;for(const Z in B){const q=B[Z];if(q.location>=0){let se=U[Z];if(se===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){const ie=se.normalized,ve=se.itemSize,fe=e.get(se);if(fe===void 0)continue;const j=fe.buffer,J=fe.type,oe=fe.bytesPerElement,$=J===s.INT||J===s.UNSIGNED_INT||se.gpuType===1013;if(se.isInterleavedBufferAttribute){const Q=se.data,ge=Q.stride,xe=se.offset;if(Q.isInstancedInterleavedBuffer){for(let Te=0;Te<q.locationSize;Te++)p(q.location+Te,Q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Te=0;Te<q.locationSize;Te++)x(q.location+Te,ve/q.locationSize,J,ie,ge*oe,(xe+ve/q.locationSize*Te)*oe,$)}else{if(se.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,se.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Q=0;Q<q.locationSize;Q++)x(q.location+Q,ve/q.locationSize,J,ie,ve*oe,ve/q.locationSize*Q*oe,$)}}else if(O!==void 0){const ie=O[Z];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(q.location,ie);break;case 3:s.vertexAttrib3fv(q.location,ie);break;case 4:s.vertexAttrib4fv(q.location,ie);break;default:s.vertexAttrib1fv(q.location,ie)}}}}y()}function E(){w();for(const S in n){const A=n[S];for(const I in A){const D=A[I];for(const U in D)u(D[U].object),delete D[U];delete A[I]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const A=n[S.id];for(const I in A){const D=A[I];for(const U in D)u(D[U].object),delete D[U];delete A[I]}delete n[S.id]}function C(S){for(const A in n){const I=n[A];if(I[S.id]===void 0)continue;const D=I[S.id];for(const U in D)u(D[U].object),delete D[U];delete I[S.id]}}function w(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function lg(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ug(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==1023&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const w=C===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!w)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function hg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new rr,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=u(g,f,x,d);for(let E=0;E!==x;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function fg(s){let e=new WeakMap;function t(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hf(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gr=4,zu=[.125,.215,.35,.446,.526,.582],cr=20,_l=new Pc,Hu=new st;let yl=null,Ml=0,bl=0,Sl=!1;const or=(1+Math.sqrt(5))/2,Br=1/or,Gu=[new W(-or,Br,0),new W(or,Br,0),new W(-Br,0,or),new W(Br,0,or),new W(0,or,-Br),new W(0,or,Br),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],dg=new W;class Yl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=dg}=r;yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yl,Ml,bl),this._renderer.xr.enabled=Sl,e.scissorTest=!1,Ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:on,depthBuffer:!1},i=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=mg(r,e,t)}return i}_compileMaterial(e){const t=new it(this._lodPlanes[0],e);this._renderer.compile(t,_l)}_sceneToCubeUV(e,t,n,i,r){const c=new Nn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Hu),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const v=new Ni({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new it(new Wn,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(Hu),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const E=this._cubeSize;Ha(i,_*E,x>2?E:0,E,E),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ha(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,_l)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gu[(i-r-1)%Gu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new it(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cr-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);const p=[];let y=0;for(let C=0;C<cr;++C){const w=C/v,M=Math.exp(-w*w/2);p.push(M),C===0?y+=M:C<m&&(y+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[i],E=3*_*(i>x-Gr?i-x+Gr:0),T=4*(this._cubeSize-_);Ha(t,E,T,3*_,2*_),c.setRenderTarget(t),c.render(h,_l)}}function pg(s){const e=[],t=[],n=[];let i=s;const r=s-Gr+1+zu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Gr?c=zu[o-s+Gr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,w=T>2?0:-1,M=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];y.set(M,v*g*T),x.set(f,m*g*T);const S=[T,T,T,T,T,T];_.set(S,p*g*T)}const E=new It;E.setAttribute("position",new An(y,v)),E.setAttribute("uv",new An(x,m)),E.setAttribute("faceIndex",new An(_,p)),e.push(E),i>Gr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vu(s,e,t){const n=new ys(s,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function mg(s,e,t){const n=new Float32Array(cr),i=new W(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:k0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:k0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:k0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function k0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===303||c===304,u=c===301||c===302;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Yl(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Yl(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&jo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xg(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const E=y[x+0],T=y[x+1],C=y[x+2];f.push(E,T,T,C,C,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const E=x+0,T=x+1,C=x+2;f.push(E,T,T,C,C,E)}}else return;const m=new(tf(f)?of:S0)(f,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function _g(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Mg(s,e,t){const n=new WeakMap,i=new Et;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*E*4*h),C=new nf(T,_,E,h);C.type=1015,C.needsUpdate=!0;const w=x*4;for(let S=0;S<h;S++){const A=m[S],I=p[S],D=y[S],U=_*E*4*S;for(let B=0;B<A.count;B++){const O=B*w;d===!0&&(i.fromBufferAttribute(A,B),T[U+O+0]=i.x,T[U+O+1]=i.y,T[U+O+2]=i.z,T[U+O+3]=0),g===!0&&(i.fromBufferAttribute(I,B),T[U+O+4]=i.x,T[U+O+5]=i.y,T[U+O+6]=i.z,T[U+O+7]=0),v===!0&&(i.fromBufferAttribute(D,B),T[U+O+8]=i.x,T[U+O+9]=i.y,T[U+O+10]=i.z,T[U+O+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:C,size:new Je(_,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function bg(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Af=new bn,Xu=new R0(1,1),Rf=new nf,Cf=new s1,Pf=new uf,ju=[],$u=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function ao(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ju[i];if(r===void 0&&(r=new Float32Array(i),ju[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lc(s,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Sg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function wg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function Tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function Eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function Ag(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Ku.set(n),s.uniformMatrix2fv(this.addr,!1,Ku),vn(t,n)}}function Rg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Zu.set(n),s.uniformMatrix3fv(this.addr,!1,Zu),vn(t,n)}}function Cg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Yu.set(n),s.uniformMatrix4fv(this.addr,!1,Yu),vn(t,n)}}function Pg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Lg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function Dg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function Ig(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function Ng(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ug(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function Fg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function kg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function Bg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xu.compareFunction=515,r=Xu):r=Af,t.setTexture2D(e||r,i)}function Og(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cf,i)}function zg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pf,i)}function Hg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rf,i)}function Gg(s){switch(s){case 5126:return Sg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ig;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Vg(s,e){s.uniform1fv(this.addr,e)}function Wg(s,e){const t=ao(e,this.size,2);s.uniform2fv(this.addr,t)}function qg(s,e){const t=ao(e,this.size,3);s.uniform3fv(this.addr,t)}function Xg(s,e){const t=ao(e,this.size,4);s.uniform4fv(this.addr,t)}function jg(s,e){const t=ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $g(s,e){const t=ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Yg(s,e){const t=ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zg(s,e){s.uniform1iv(this.addr,e)}function Kg(s,e){s.uniform2iv(this.addr,e)}function Jg(s,e){s.uniform3iv(this.addr,e)}function Qg(s,e){s.uniform4iv(this.addr,e)}function e3(s,e){s.uniform1uiv(this.addr,e)}function t3(s,e){s.uniform2uiv(this.addr,e)}function n3(s,e){s.uniform3uiv(this.addr,e)}function i3(s,e){s.uniform4uiv(this.addr,e)}function s3(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Af,r[o])}function r3(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cf,r[o])}function o3(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pf,r[o])}function a3(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rf,r[o])}function c3(s){switch(s){case 5126:return Vg;case 35664:return Wg;case 35665:return qg;case 35666:return Xg;case 35674:return jg;case 35675:return $g;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return o3;case 36289:case 36303:case 36311:case 36292:return a3}}class l3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}}class u3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c3(t.type)}}class h3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function Ju(s,e){s.seq.push(e),s.map[e.id]=e}function f3(s,e,t){const n=s.name,i=n.length;for(wl.lastIndex=0;;){const r=wl.exec(n),o=wl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ju(t,l===void 0?new l3(a,s,e):new u3(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new h3(a),Ju(t,h)),t=h}}}class Qa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);f3(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Qu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const d3=37297;let p3=0;function m3(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const eh=new yt;function g3(s){Lt._getMatrix(eh,Lt.workingColorSpace,s);const e=`mat3( ${eh.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case cc:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function th(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m3(s.getShaderSource(e),a)}else return r}function v3(s,e){const t=g3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x3(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ga=new W;function _3(){Lt.getLuminanceCoefficients(Ga);const s=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function M3(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b3(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function wo(s){return s!==""}function nh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ih(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(s){return s.replace(S3,T3)}const w3=new Map;function T3(s,e){let t=_t[e];if(t===void 0){const n=w3.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}const E3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(s){return s.replace(E3,A3)}function A3(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function C3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P3(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function L3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function D3(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function I3(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=R3(t),l=C3(t),u=P3(t),h=L3(t),f=D3(t),d=y3(t),g=M3(r),v=i.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(m=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?_t.tonemapping_pars_fragment:"",t.toneMapping!==0?x3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,v3("linearToOutputTexel",t.outputColorSpace),_3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),o=Zl(o),o=nh(o,t),o=ih(o,t),a=Zl(a),a=nh(a,t),a=ih(a,t),o=sh(o),a=sh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,_=y+p+a,E=Qu(i,i.VERTEX_SHADER,x),T=Qu(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(A){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(v)||"",D=i.getShaderInfoLog(E)||"",U=i.getShaderInfoLog(T)||"",B=I.trim(),O=D.trim(),Z=U.trim();let q=!0,se=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,T);else{const ie=th(i,E,"vertex"),ve=th(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+ie+`
`+ve)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||Z==="")&&(se=!1);se&&(A.diagnostics={runnable:q,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(E),i.deleteShader(T),w=new Qa(i,v),M=b3(i,v)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,d3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let N3=0;class U3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new F3(e),t.set(e,n)),n}}class F3{constructor(e){this.id=N3++,this.code=e,this.usedTimes=0}}function k3(s,e,t,n,i,r,o){const a=new sf,c=new U3,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,A,I,D){const U=I.fog,B=D.geometry,O=M.isMeshStandardMaterial?I.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),q=Z&&Z.mapping===306?Z.image.height:null,se=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=ie!==void 0?ie.length:0;let fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let j,J,oe,$;if(se){const Tt=Xi[se];j=Tt.vertexShader,J=Tt.fragmentShader}else j=M.vertexShader,J=M.fragmentShader,c.update(M),oe=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);const Q=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),xe=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Ne=!!M.map,Ke=!!M.matcap,V=!!Z,rt=!!M.aoMap,Xe=!!M.lightMap,Ge=!!M.bumpMap,Fe=!!M.normalMap,ot=!!M.displacementMap,ce=!!M.emissiveMap,Se=!!M.metalnessMap,te=!!M.roughnessMap,Ue=M.anisotropy>0,k=M.clearcoat>0,N=M.dispersion>0,K=M.iridescence>0,he=M.sheen>0,ye=M.transmission>0,pe=Ue&&!!M.anisotropyMap,et=k&&!!M.clearcoatMap,Le=k&&!!M.clearcoatNormalMap,tt=k&&!!M.clearcoatRoughnessMap,nt=K&&!!M.iridescenceMap,Ae=K&&!!M.iridescenceThicknessMap,De=he&&!!M.sheenColorMap,Ze=he&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,Ee=!!M.specularColorMap,$e=!!M.specularIntensityMap,Y=ye&&!!M.transmissionMap,Re=ye&&!!M.thicknessMap,le=!!M.gradientMap,Oe=!!M.alphaMap,Ce=M.alphaTest>0,Me=!!M.alphaHash,Qe=!!M.extensions;let ft=0;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ft=s.toneMapping);const Ft={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:J,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:xe,instancingColor:xe&&D.instanceColor!==null,instancingMorph:xe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:on,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:Ke,envMap:V,envMapMode:V&&Z.mapping,envMapCubeUVHeight:q,aoMap:rt,lightMap:Xe,bumpMap:Ge,normalMap:Fe,displacementMap:f&&ot,emissiveMap:ce,normalMapObjectSpace:Fe&&M.normalMapType===1,normalMapTangentSpace:Fe&&M.normalMapType===0,metalnessMap:Se,roughnessMap:te,anisotropy:Ue,anisotropyMap:pe,clearcoat:k,clearcoatMap:et,clearcoatNormalMap:Le,clearcoatRoughnessMap:tt,dispersion:N,iridescence:K,iridescenceMap:nt,iridescenceThicknessMap:Ae,sheen:he,sheenColorMap:De,sheenRoughnessMap:Ze,specularMap:Ve,specularColorMap:Ee,specularIntensityMap:$e,transmission:ye,transmissionMap:Y,thicknessMap:Re,gradientMap:le,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Ce,alphaHash:Me,combine:M.combine,mapUv:Ne&&v(M.map.channel),aoMapUv:rt&&v(M.aoMap.channel),lightMapUv:Xe&&v(M.lightMap.channel),bumpMapUv:Ge&&v(M.bumpMap.channel),normalMapUv:Fe&&v(M.normalMap.channel),displacementMapUv:ot&&v(M.displacementMap.channel),emissiveMapUv:ce&&v(M.emissiveMap.channel),metalnessMapUv:Se&&v(M.metalnessMap.channel),roughnessMapUv:te&&v(M.roughnessMap.channel),anisotropyMapUv:pe&&v(M.anisotropyMap.channel),clearcoatMapUv:et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&v(M.sheenRoughnessMap.channel),specularMapUv:Ve&&v(M.specularMap.channel),specularColorMapUv:Ee&&v(M.specularColorMap.channel),specularIntensityMapUv:$e&&v(M.specularIntensityMap.channel),transmissionMapUv:Y&&v(M.transmissionMap.channel),thicknessMapUv:Re&&v(M.thicknessMap.channel),alphaMapUv:Oe&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Fe||Ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ne||Oe),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&Lt.getTransfer(M.map.colorSpace)===Gt,decodeVideoTextureEmissive:ce&&M.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(M.emissiveMap.colorSpace)===Gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)S.push(A),S.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(S,M),x(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const S=g[M.type];let A;if(S){const I=Xi[S];A=y1.clone(I.uniforms)}else A=M.uniforms;return A}function E(M,S){let A;for(let I=0,D=u.length;I<D;I++){const U=u[I];if(U.cacheKey===S){A=U,++A.usedTimes;break}}return A===void 0&&(A=new I3(s,S,M,r),u.push(A)),A}function T(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function C(M){c.remove(M)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:w}}function B3(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function O3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ah(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,v,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,g,v,m){const p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||O3),n.length>1&&n.sort(f||oh),i.length>1&&i.sort(f||oh)}function u(){for(let h=e,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function z3(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new ah,s.set(n,[o])):i>=r.length?(o=new ah,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function H3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new st};break;case"SpotLight":t={position:new W,direction:new W,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function G3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let V3=0;function W3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q3(s){const e=new H3,t=G3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const i=new W,r=new Ye,o=new Ye;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,E=0,T=0,C=0;l.sort(W3);for(let M=0,S=l.length;M<S;M++){const A=l[M],I=A.color,D=A.intensity,U=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*D,h+=I.g*D,f+=I.b*D;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],D);C++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Z=A.shadow,q=t.get(A);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=O,d++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(I).multiplyScalar(D),O.distance=U,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[v]=O;const Z=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,Z.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=Z.matrix,A.castShadow){const q=t.get(A);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=B,_++}v++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(I).multiplyScalar(D),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=O,m++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const Z=A.shadow,q=t.get(A);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=A.shadow.matrix,x++}n.point[g]=O,g++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(D),O.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==x||w.numSpotShadows!==_||w.numSpotMaps!==E||w.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,w.directionalLength=d,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=x,w.numSpotShadows=_,w.numSpotMaps=E,w.numLightProbes=C,n.version=V3++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function ch(s){const e=new q3(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function X3(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new ch(s),e.set(i,[a])):r>=o.length?(a=new ch(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const j3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Y3(s,e,t){let n=new js;const i=new Je,r=new Je,o=new Et,a=new j1({depthPacking:3201}),c=new $1,l={},u=t.maxTextureSize,h={0:1,1:0,2:2},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:j3,fragmentShader:$3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new It;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(T,C,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(0),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==3&&this.type===3,U=p===3&&this.type!==3;for(let B=0,O=T.length;B<O;B++){const Z=T[B],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const se=q.getFrameExtents();if(i.multiply(se),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/se.x),i.x=r.x*se.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/se.y),i.y=r.y*se.y,q.mapSize.y=r.y)),q.map===null||D===!0||U===!0){const ve=this.type!==3?{minFilter:1003,magFilter:1003}:{};q.map!==null&&q.map.dispose(),q.map=new ys(i.x,i.y,ve),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();const ie=q.getViewportCount();for(let ve=0;ve<ie;ve++){const fe=q.getViewport(ve);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),I.viewport(o),q.updateMatrices(Z,ve),n=q.getFrustum(),_(C,w,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===3&&y(q,w),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,S,A)};function y(T,C){const w=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ys(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,w,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,w,d,v,null)}function x(T,C,w,M){let S=null;const A=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=w.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const I=S.uuid,D=C.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let B=U[D];B===void 0&&(B=S.clone(),U[D]=B,C.addEventListener("dispose",E)),S=B}if(S.visible=C.visible,S.wireframe=C.wireframe,M===3?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=s.properties.get(S);I.light=w}return S}function _(T,C,w,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===3)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const D=e.update(T),U=T.material;if(Array.isArray(U)){const B=D.groups;for(let O=0,Z=B.length;O<Z;O++){const q=B[O],se=U[q.materialIndex];if(se&&se.visible){const ie=x(T,se,M,S);T.onBeforeShadow(s,T,C,w,D,ie,q),s.renderBufferDirect(w,null,D,ie,T,q),T.onAfterShadow(s,T,C,w,D,ie,q)}}}else if(U.visible){const B=x(T,U,M,S);T.onBeforeShadow(s,T,C,w,D,B,null),s.renderBufferDirect(w,null,D,B,T,null),T.onAfterShadow(s,T,C,w,D,B,null)}}const I=T.children;for(let D=0,U=I.length;D<U;D++)_(I[D],C,w,M,S)}function E(T){T.target.removeEventListener("dispose",E);for(const w in l){const M=l[w],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Z3={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function K3(s,e){function t(){let Y=!1;const Re=new Et;let le=null;const Oe=new Et(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!Y&&(s.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){Y=Ce},setClear:function(Ce,Me,Qe,ft,Ft){Ft===!0&&(Ce*=ft,Me*=ft,Qe*=ft),Re.set(Ce,Me,Qe,ft),Oe.equals(Re)===!1&&(s.clearColor(Ce,Me,Qe,ft),Oe.copy(Re))},reset:function(){Y=!1,le=null,Oe.set(-1,0,0,0)}}}function n(){let Y=!1,Re=!1,le=null,Oe=null,Ce=null;return{setReversed:function(Me){if(Re!==Me){const Qe=e.get("EXT_clip_control");Me?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Re=Me;const ft=Ce;Ce=null,this.setClear(ft)}},getReversed:function(){return Re},setTest:function(Me){Me?Q(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(Me){le!==Me&&!Y&&(s.depthMask(Me),le=Me)},setFunc:function(Me){if(Re&&(Me=Z3[Me]),Oe!==Me){switch(Me){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=Me}},setLocked:function(Me){Y=Me},setClear:function(Me){Ce!==Me&&(Re&&(Me=1-Me),s.clearDepth(Me),Ce=Me)},reset:function(){Y=!1,le=null,Oe=null,Ce=null,Re=!1}}}function i(){let Y=!1,Re=null,le=null,Oe=null,Ce=null,Me=null,Qe=null,ft=null,Ft=null;return{setTest:function(Tt){Y||(Tt?Q(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(Tt){Re!==Tt&&!Y&&(s.stencilMask(Tt),Re=Tt)},setFunc:function(Tt,tn,wn){(le!==Tt||Oe!==tn||Ce!==wn)&&(s.stencilFunc(Tt,tn,wn),le=Tt,Oe=tn,Ce=wn)},setOp:function(Tt,tn,wn){(Me!==Tt||Qe!==tn||ft!==wn)&&(s.stencilOp(Tt,tn,wn),Me=Tt,Qe=tn,ft=wn)},setLocked:function(Tt){Y=Tt},setClear:function(Tt){Ft!==Tt&&(s.clearStencil(Tt),Ft=Tt)},reset:function(){Y=!1,Re=null,le=null,Oe=null,Ce=null,Me=null,Qe=null,ft=null,Ft=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,E=null,T=null,C=new st(0,0,0),w=0,M=!1,S=null,A=null,I=null,D=null,U=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Z>=2);let se=null,ie={};const ve=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),j=new Et().fromArray(ve),J=new Et().fromArray(fe);function oe(Y,Re,le,Oe){const Ce=new Uint8Array(4),Me=s.createTexture();s.bindTexture(Y,Me),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<le;Qe++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(Re+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Me}const $={};$[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(3),Ge(!1),Fe(1),Q(s.CULL_FACE),rt(0);function Q(Y){u[Y]!==!0&&(s.enable(Y),u[Y]=!0)}function ge(Y){u[Y]!==!1&&(s.disable(Y),u[Y]=!1)}function xe(Y,Re){return h[Y]!==Re?(s.bindFramebuffer(Y,Re),h[Y]=Re,Y===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Re),Y===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function Te(Y,Re){let le=d,Oe=!1;if(Y){le=f.get(Re),le===void 0&&(le=[],f.set(Re,le));const Ce=Y.textures;if(le.length!==Ce.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,Qe=Ce.length;Me<Qe;Me++)le[Me]=s.COLOR_ATTACHMENT0+Me;le.length=Ce.length,Oe=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(le)}function Ne(Y){return g!==Y?(s.useProgram(Y),g=Y,!0):!1}const Ke={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Ke[103]=s.MIN,Ke[104]=s.MAX;const V={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function rt(Y,Re,le,Oe,Ce,Me,Qe,ft,Ft,Tt){if(Y===0){v===!0&&(ge(s.BLEND),v=!1);return}if(v===!1&&(Q(s.BLEND),v=!0),Y!==5){if(Y!==m||Tt!==M){if((p!==100||_!==100)&&(s.blendEquation(s.FUNC_ADD),p=100,_=100),Tt)switch(Y){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}y=null,x=null,E=null,T=null,C.set(0,0,0),w=0,m=Y,M=Tt}return}Ce=Ce||Re,Me=Me||le,Qe=Qe||Oe,(Re!==p||Ce!==_)&&(s.blendEquationSeparate(Ke[Re],Ke[Ce]),p=Re,_=Ce),(le!==y||Oe!==x||Me!==E||Qe!==T)&&(s.blendFuncSeparate(V[le],V[Oe],V[Me],V[Qe]),y=le,x=Oe,E=Me,T=Qe),(ft.equals(C)===!1||Ft!==w)&&(s.blendColor(ft.r,ft.g,ft.b,Ft),C.copy(ft),w=Ft),m=Y,M=!1}function Xe(Y,Re){Y.side===2?ge(s.CULL_FACE):Q(s.CULL_FACE);let le=Y.side===1;Re&&(le=!le),Ge(le),Y.blending===1&&Y.transparent===!1?rt(0):rt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Oe=Y.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(Y){S!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),S=Y)}function Fe(Y){Y!==0?(Q(s.CULL_FACE),Y!==A&&(Y===1?s.cullFace(s.BACK):Y===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),A=Y}function ot(Y){Y!==I&&(O&&s.lineWidth(Y),I=Y)}function ce(Y,Re,le){Y?(Q(s.POLYGON_OFFSET_FILL),(D!==Re||U!==le)&&(s.polygonOffset(Re,le),D=Re,U=le)):ge(s.POLYGON_OFFSET_FILL)}function Se(Y){Y?Q(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function te(Y){Y===void 0&&(Y=s.TEXTURE0+B-1),se!==Y&&(s.activeTexture(Y),se=Y)}function Ue(Y,Re,le){le===void 0&&(se===null?le=s.TEXTURE0+B-1:le=se);let Oe=ie[le];Oe===void 0&&(Oe={type:void 0,texture:void 0},ie[le]=Oe),(Oe.type!==Y||Oe.texture!==Re)&&(se!==le&&(s.activeTexture(le),se=le),s.bindTexture(Y,Re||$[Y]),Oe.type=Y,Oe.texture=Re)}function k(){const Y=ie[se];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function N(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(Y){j.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function Ze(Y){J.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function Ve(Y,Re){let le=l.get(Re);le===void 0&&(le=new WeakMap,l.set(Re,le));let Oe=le.get(Y);Oe===void 0&&(Oe=s.getUniformBlockIndex(Re,Y.name),le.set(Y,Oe))}function Ee(Y,Re){const Oe=l.get(Re).get(Y);c.get(Re)!==Oe&&(s.uniformBlockBinding(Re,Oe,Y.__bindingPointIndex),c.set(Re,Oe))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},se=null,ie={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,E=null,T=null,C=new st(0,0,0),w=0,M=!1,S=null,A=null,I=null,D=null,U=null,j.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ge,bindFramebuffer:xe,drawBuffers:Te,useProgram:Ne,setBlending:rt,setMaterial:Xe,setFlipSided:Ge,setCullFace:Fe,setLineWidth:ot,setPolygonOffset:ce,setScissorTest:Se,activeTexture:te,bindTexture:Ue,unbindTexture:k,compressedTexImage2D:N,compressedTexImage3D:K,texImage2D:nt,texImage3D:Ae,updateUBOMapping:Ve,uniformBlockBinding:Ee,texStorage2D:Le,texStorage3D:tt,texSubImage2D:he,texSubImage3D:ye,compressedTexSubImage2D:pe,compressedTexSubImage3D:et,scissor:De,viewport:Ze,reset:$e}}function J3(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,N){return d?new OffscreenCanvas(k,N):Xo("canvas")}function v(k,N,K){let he=1;const ye=Ue(k);if((ye.width>K||ye.height>K)&&(he=K/Math.max(ye.width,ye.height)),he<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const pe=Math.floor(he*ye.width),et=Math.floor(he*ye.height);h===void 0&&(h=g(pe,et));const Le=N?g(pe,et):h;return Le.width=pe,Le.height=et,Le.getContext("2d").drawImage(k,0,0,pe,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+pe+"x"+et+")."),Le}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){s.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(k,N,K,he,ye=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let pe=N;if(N===s.RED&&(K===s.FLOAT&&(pe=s.R32F),K===s.HALF_FLOAT&&(pe=s.R16F),K===s.UNSIGNED_BYTE&&(pe=s.R8)),N===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.R8UI),K===s.UNSIGNED_SHORT&&(pe=s.R16UI),K===s.UNSIGNED_INT&&(pe=s.R32UI),K===s.BYTE&&(pe=s.R8I),K===s.SHORT&&(pe=s.R16I),K===s.INT&&(pe=s.R32I)),N===s.RG&&(K===s.FLOAT&&(pe=s.RG32F),K===s.HALF_FLOAT&&(pe=s.RG16F),K===s.UNSIGNED_BYTE&&(pe=s.RG8)),N===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RG8UI),K===s.UNSIGNED_SHORT&&(pe=s.RG16UI),K===s.UNSIGNED_INT&&(pe=s.RG32UI),K===s.BYTE&&(pe=s.RG8I),K===s.SHORT&&(pe=s.RG16I),K===s.INT&&(pe=s.RG32I)),N===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),K===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),K===s.UNSIGNED_INT&&(pe=s.RGB32UI),K===s.BYTE&&(pe=s.RGB8I),K===s.SHORT&&(pe=s.RGB16I),K===s.INT&&(pe=s.RGB32I)),N===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),K===s.UNSIGNED_INT&&(pe=s.RGBA32UI),K===s.BYTE&&(pe=s.RGBA8I),K===s.SHORT&&(pe=s.RGBA16I),K===s.INT&&(pe=s.RGBA32I)),N===s.RGB&&(K===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),N===s.RGBA){const et=ye?cc:Lt.getTransfer(he);K===s.FLOAT&&(pe=s.RGBA32F),K===s.HALF_FLOAT&&(pe=s.RGBA16F),K===s.UNSIGNED_BYTE&&(pe=et===Gt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(k,N){let K;return k?N===null||N===1014||N===1020?K=s.DEPTH24_STENCIL8:N===1015?K=s.DEPTH32F_STENCIL8:N===1012&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===1014||N===1020?K=s.DEPTH_COMPONENT24:N===1015?K=s.DEPTH_COMPONENT32F:N===1012&&(K=s.DEPTH_COMPONENT16),K}function E(k,N){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==1003&&k.minFilter!==1006?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function T(k){const N=k.target;N.removeEventListener("dispose",T),w(N),N.isVideoTexture&&u.delete(N)}function C(k){const N=k.target;N.removeEventListener("dispose",C),S(N)}function w(k){const N=n.get(k);if(N.__webglInit===void 0)return;const K=k.source,he=f.get(K);if(he){const ye=he[N.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&M(k),Object.keys(he).length===0&&f.delete(K)}n.remove(k)}function M(k){const N=n.get(k);s.deleteTexture(N.__webglTexture);const K=k.source,he=f.get(K);delete he[N.__cacheKey],o.memory.textures--}function S(k){const N=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(N.__webglFramebuffer[he]))for(let ye=0;ye<N.__webglFramebuffer[he].length;ye++)s.deleteFramebuffer(N.__webglFramebuffer[he][ye]);else s.deleteFramebuffer(N.__webglFramebuffer[he]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[he])}else{if(Array.isArray(N.__webglFramebuffer))for(let he=0;he<N.__webglFramebuffer.length;he++)s.deleteFramebuffer(N.__webglFramebuffer[he]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let he=0;he<N.__webglColorRenderbuffer.length;he++)N.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[he]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const K=k.textures;for(let he=0,ye=K.length;he<ye;he++){const pe=n.get(K[he]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(K[he])}n.remove(k)}let A=0;function I(){A=0}function D(){const k=A;return k>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),A+=1,k}function U(k){const N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function B(k,N){const K=n.get(k);if(k.isVideoTexture&&Se(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&K.__version!==k.version){const he=k.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,k,N);return}}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+N)}function O(k,N){const K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){$(K,k,N);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+N)}function Z(k,N){const K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){$(K,k,N);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+N)}function q(k,N){const K=n.get(k);if(k.version>0&&K.__version!==k.version){Q(K,k,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+N)}const se={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},ie={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},ve={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function fe(k,N){if(N.type===1015&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===1006||N.magFilter===1007||N.magFilter===1005||N.magFilter===1008||N.minFilter===1006||N.minFilter===1007||N.minFilter===1005||N.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,se[N.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,se[N.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,se[N.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,ie[N.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,ie[N.minFilter]),N.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,ve[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===1003||N.minFilter!==1005&&N.minFilter!==1008||N.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,i.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function j(k,N){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",T));const he=N.source;let ye=f.get(he);ye===void 0&&(ye={},f.set(he,ye));const pe=U(N);if(pe!==k.__cacheKey){ye[pe]===void 0&&(ye[pe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ye[pe].usedTimes++;const et=ye[k.__cacheKey];et!==void 0&&(ye[k.__cacheKey].usedTimes--,et.usedTimes===0&&M(N)),k.__cacheKey=pe,k.__webglTexture=ye[pe].texture}return K}function J(k,N,K){return Math.floor(Math.floor(k/K)/N)}function oe(k,N,K,he){const pe=k.updateRanges;if(pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,N.width,N.height,K,he,N.data);else{pe.sort((Ae,De)=>Ae.start-De.start);let et=0;for(let Ae=1;Ae<pe.length;Ae++){const De=pe[et],Ze=pe[Ae],Ve=De.start+De.count,Ee=J(Ze.start,N.width,4),$e=J(De.start,N.width,4);Ze.start<=Ve+1&&Ee===$e&&J(Ze.start+Ze.count-1,N.width,4)===Ee?De.count=Math.max(De.count,Ze.start+Ze.count-De.start):(++et,pe[et]=Ze)}pe.length=et+1;const Le=s.getParameter(s.UNPACK_ROW_LENGTH),tt=s.getParameter(s.UNPACK_SKIP_PIXELS),nt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,N.width);for(let Ae=0,De=pe.length;Ae<De;Ae++){const Ze=pe[Ae],Ve=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),$e=Ve%N.width,Y=Math.floor(Ve/N.width),Re=Ee,le=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,$e,Y,Re,le,K,he,N.data)}k.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Le),s.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,nt)}}function $(k,N,K){let he=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(he=s.TEXTURE_3D);const ye=j(k,N),pe=N.source;t.bindTexture(he,k.__webglTexture,s.TEXTURE0+K);const et=n.get(pe);if(pe.version!==et.__version||ye===!0){t.activeTexture(s.TEXTURE0+K);const Le=Lt.getPrimaries(Lt.workingColorSpace),tt=N.colorSpace===""?null:Lt.getPrimaries(N.colorSpace),nt=N.colorSpace===""||Le===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Ae=v(N.image,!1,i.maxTextureSize);Ae=te(N,Ae);const De=r.convert(N.format,N.colorSpace),Ze=r.convert(N.type);let Ve=x(N.internalFormat,De,Ze,N.colorSpace,N.isVideoTexture);fe(he,N);let Ee;const $e=N.mipmaps,Y=N.isVideoTexture!==!0,Re=et.__version===void 0||ye===!0,le=pe.dataReady,Oe=E(N,Ae);if(N.isDepthTexture)Ve=_(N.format===1027,N.type),Re&&(Y?t.texStorage2D(s.TEXTURE_2D,1,Ve,Ae.width,Ae.height):t.texImage2D(s.TEXTURE_2D,0,Ve,Ae.width,Ae.height,0,De,Ze,null));else if(N.isDataTexture)if($e.length>0){Y&&Re&&t.texStorage2D(s.TEXTURE_2D,Oe,Ve,$e[0].width,$e[0].height);for(let Ce=0,Me=$e.length;Ce<Me;Ce++)Ee=$e[Ce],Y?le&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,Ee.width,Ee.height,De,Ze,Ee.data):t.texImage2D(s.TEXTURE_2D,Ce,Ve,Ee.width,Ee.height,0,De,Ze,Ee.data);N.generateMipmaps=!1}else Y?(Re&&t.texStorage2D(s.TEXTURE_2D,Oe,Ve,Ae.width,Ae.height),le&&oe(N,Ae,De,Ze)):t.texImage2D(s.TEXTURE_2D,0,Ve,Ae.width,Ae.height,0,De,Ze,Ae.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Y&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Ve,$e[0].width,$e[0].height,Ae.depth);for(let Ce=0,Me=$e.length;Ce<Me;Ce++)if(Ee=$e[Ce],N.format!==1023)if(De!==null)if(Y){if(le)if(N.layerUpdates.size>0){const Qe=Ou(Ee.width,Ee.height,N.format,N.type);for(const ft of N.layerUpdates){const Ft=Ee.data.subarray(ft*Qe/Ee.data.BYTES_PER_ELEMENT,(ft+1)*Qe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,ft,Ee.width,Ee.height,1,De,Ft)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,Ee.width,Ee.height,Ae.depth,De,Ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ce,Ve,Ee.width,Ee.height,Ae.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,Ee.width,Ee.height,Ae.depth,De,Ze,Ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ce,Ve,Ee.width,Ee.height,Ae.depth,0,De,Ze,Ee.data)}else{Y&&Re&&t.texStorage2D(s.TEXTURE_2D,Oe,Ve,$e[0].width,$e[0].height);for(let Ce=0,Me=$e.length;Ce<Me;Ce++)Ee=$e[Ce],N.format!==1023?De!==null?Y?le&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ce,0,0,Ee.width,Ee.height,De,Ee.data):t.compressedTexImage2D(s.TEXTURE_2D,Ce,Ve,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?le&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,Ee.width,Ee.height,De,Ze,Ee.data):t.texImage2D(s.TEXTURE_2D,Ce,Ve,Ee.width,Ee.height,0,De,Ze,Ee.data)}else if(N.isDataArrayTexture)if(Y){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Ve,Ae.width,Ae.height,Ae.depth),le)if(N.layerUpdates.size>0){const Ce=Ou(Ae.width,Ae.height,N.format,N.type);for(const Me of N.layerUpdates){const Qe=Ae.data.subarray(Me*Ce/Ae.data.BYTES_PER_ELEMENT,(Me+1)*Ce/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Me,Ae.width,Ae.height,1,De,Ze,Qe)}N.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,Ze,Ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,Ae.width,Ae.height,Ae.depth,0,De,Ze,Ae.data);else if(N.isData3DTexture)Y?(Re&&t.texStorage3D(s.TEXTURE_3D,Oe,Ve,Ae.width,Ae.height,Ae.depth),le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,De,Ze,Ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,Ae.width,Ae.height,Ae.depth,0,De,Ze,Ae.data);else if(N.isFramebufferTexture){if(Re)if(Y)t.texStorage2D(s.TEXTURE_2D,Oe,Ve,Ae.width,Ae.height);else{let Ce=Ae.width,Me=Ae.height;for(let Qe=0;Qe<Oe;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,Ve,Ce,Me,0,De,Ze,null),Ce>>=1,Me>>=1}}else if($e.length>0){if(Y&&Re){const Ce=Ue($e[0]);t.texStorage2D(s.TEXTURE_2D,Oe,Ve,Ce.width,Ce.height)}for(let Ce=0,Me=$e.length;Ce<Me;Ce++)Ee=$e[Ce],Y?le&&t.texSubImage2D(s.TEXTURE_2D,Ce,0,0,De,Ze,Ee):t.texImage2D(s.TEXTURE_2D,Ce,Ve,De,Ze,Ee);N.generateMipmaps=!1}else if(Y){if(Re){const Ce=Ue(Ae);t.texStorage2D(s.TEXTURE_2D,Oe,Ve,Ce.width,Ce.height)}le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,Ze,Ae)}else t.texImage2D(s.TEXTURE_2D,0,Ve,De,Ze,Ae);m(N)&&p(he),et.__version=pe.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function Q(k,N,K){if(N.image.length!==6)return;const he=j(k,N),ye=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+K);const pe=n.get(ye);if(ye.version!==pe.__version||he===!0){t.activeTexture(s.TEXTURE0+K);const et=Lt.getPrimaries(Lt.workingColorSpace),Le=N.colorSpace===""?null:Lt.getPrimaries(N.colorSpace),tt=N.colorSpace===""||et===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const nt=N.isCompressedTexture||N.image[0].isCompressedTexture,Ae=N.image[0]&&N.image[0].isDataTexture,De=[];for(let Me=0;Me<6;Me++)!nt&&!Ae?De[Me]=v(N.image[Me],!0,i.maxCubemapSize):De[Me]=Ae?N.image[Me].image:N.image[Me],De[Me]=te(N,De[Me]);const Ze=De[0],Ve=r.convert(N.format,N.colorSpace),Ee=r.convert(N.type),$e=x(N.internalFormat,Ve,Ee,N.colorSpace),Y=N.isVideoTexture!==!0,Re=pe.__version===void 0||he===!0,le=ye.dataReady;let Oe=E(N,Ze);fe(s.TEXTURE_CUBE_MAP,N);let Ce;if(nt){Y&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,$e,Ze.width,Ze.height);for(let Me=0;Me<6;Me++){Ce=De[Me].mipmaps;for(let Qe=0;Qe<Ce.length;Qe++){const ft=Ce[Qe];N.format!==1023?Ve!==null?Y?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,ft.width,ft.height,Ve,ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,$e,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,ft.width,ft.height,Ve,Ee,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,$e,ft.width,ft.height,0,Ve,Ee,ft.data)}}}else{if(Ce=N.mipmaps,Y&&Re){Ce.length>0&&Oe++;const Me=Ue(De[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,$e,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ae){Y?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,De[Me].width,De[Me].height,Ve,Ee,De[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,$e,De[Me].width,De[Me].height,0,Ve,Ee,De[Me].data);for(let Qe=0;Qe<Ce.length;Qe++){const Ft=Ce[Qe].image[Me].image;Y?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,Ft.width,Ft.height,Ve,Ee,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,$e,Ft.width,Ft.height,0,Ve,Ee,Ft.data)}}else{Y?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ve,Ee,De[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,$e,Ve,Ee,De[Me]);for(let Qe=0;Qe<Ce.length;Qe++){const ft=Ce[Qe];Y?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,Ve,Ee,ft.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,$e,Ve,Ee,ft.image[Me])}}}m(N)&&p(s.TEXTURE_CUBE_MAP),pe.__version=ye.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function ge(k,N,K,he,ye,pe){const et=r.convert(K.format,K.colorSpace),Le=r.convert(K.type),tt=x(K.internalFormat,et,Le,K.colorSpace),nt=n.get(N),Ae=n.get(K);if(Ae.__renderTarget=N,!nt.__hasExternalTextures){const De=Math.max(1,N.width>>pe),Ze=Math.max(1,N.height>>pe);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,pe,tt,De,Ze,N.depth,0,et,Le,null):t.texImage2D(ye,pe,tt,De,Ze,0,et,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),ce(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,ye,Ae.__webglTexture,0,ot(N)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,ye,Ae.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(k,N,K){if(s.bindRenderbuffer(s.RENDERBUFFER,k),N.depthBuffer){const he=N.depthTexture,ye=he&&he.isDepthTexture?he.type:null,pe=_(N.stencilBuffer,ye),et=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=ot(N);ce(N)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,pe,N.width,N.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,pe,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,pe,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,k)}else{const he=N.textures;for(let ye=0;ye<he.length;ye++){const pe=he[ye],et=r.convert(pe.format,pe.colorSpace),Le=r.convert(pe.type),tt=x(pe.internalFormat,et,Le,pe.colorSpace),nt=ot(N);K&&ce(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,tt,N.width,N.height):ce(N)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,tt,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,tt,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(k,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(N.depthTexture);he.__renderTarget=N,(!he.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),B(N.depthTexture,0);const ye=he.__webglTexture,pe=ot(N);if(N.depthTexture.format===1026)ce(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(N.depthTexture.format===1027)ce(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Ne(k){const N=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){const he=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),he){const ye=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,he.removeEventListener("dispose",ye)};he.addEventListener("dispose",ye),N.__depthDisposeCallback=ye}N.__boundDepthTexture=he}if(k.depthTexture&&!N.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const he=k.texture.mipmaps;he&&he.length>0?Te(N.__webglFramebuffer[0],k):Te(N.__webglFramebuffer,k)}else if(K){N.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[he]),N.__webglDepthbuffer[he]===void 0)N.__webglDepthbuffer[he]=s.createRenderbuffer(),xe(N.__webglDepthbuffer[he],k,!1);else{const ye=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=N.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,pe)}}else{const he=k.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=s.createRenderbuffer(),xe(N.__webglDepthbuffer,k,!1);else{const ye=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=N.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,pe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(k,N,K){const he=n.get(k);N!==void 0&&ge(he.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Ne(k)}function V(k){const N=k.texture,K=n.get(k),he=n.get(N);k.addEventListener("dispose",C);const ye=k.textures,pe=k.isWebGLCubeRenderTarget===!0,et=ye.length>1;if(et||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=N.version,o.memory.textures++),pe){K.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer[Le]=[];for(let tt=0;tt<N.mipmaps.length;tt++)K.__webglFramebuffer[Le][tt]=s.createFramebuffer()}else K.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer=[];for(let Le=0;Le<N.mipmaps.length;Le++)K.__webglFramebuffer[Le]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(et)for(let Le=0,tt=ye.length;Le<tt;Le++){const nt=n.get(ye[Le]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(k.samples>0&&ce(k)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Le=0;Le<ye.length;Le++){const tt=ye[Le];K.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Le]);const nt=r.convert(tt.format,tt.colorSpace),Ae=r.convert(tt.type),De=x(tt.internalFormat,nt,Ae,tt.colorSpace,k.isXRRenderTarget===!0),Ze=ot(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,De,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,K.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(K.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),fe(s.TEXTURE_CUBE_MAP,N);for(let Le=0;Le<6;Le++)if(N.mipmaps&&N.mipmaps.length>0)for(let tt=0;tt<N.mipmaps.length;tt++)ge(K.__webglFramebuffer[Le][tt],k,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt);else ge(K.__webglFramebuffer[Le],k,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);m(N)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(et){for(let Le=0,tt=ye.length;Le<tt;Le++){const nt=ye[Le],Ae=n.get(nt);let De=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(De=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(De,Ae.__webglTexture),fe(De,nt),ge(K.__webglFramebuffer,k,nt,s.COLOR_ATTACHMENT0+Le,De,0),m(nt)&&p(De)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Le=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,he.__webglTexture),fe(Le,N),N.mipmaps&&N.mipmaps.length>0)for(let tt=0;tt<N.mipmaps.length;tt++)ge(K.__webglFramebuffer[tt],k,N,s.COLOR_ATTACHMENT0,Le,tt);else ge(K.__webglFramebuffer,k,N,s.COLOR_ATTACHMENT0,Le,0);m(N)&&p(Le),t.unbindTexture()}k.depthBuffer&&Ne(k)}function rt(k){const N=k.textures;for(let K=0,he=N.length;K<he;K++){const ye=N[K];if(m(ye)){const pe=y(k),et=n.get(ye).__webglTexture;t.bindTexture(pe,et),p(pe),t.unbindTexture()}}}const Xe=[],Ge=[];function Fe(k){if(k.samples>0){if(ce(k)===!1){const N=k.textures,K=k.width,he=k.height;let ye=s.COLOR_BUFFER_BIT;const pe=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=n.get(k),Le=N.length>1;if(Le)for(let nt=0;nt<N.length;nt++)t.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);const tt=k.texture.mipmaps;tt&&tt.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let nt=0;nt<N.length;nt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);const Ae=n.get(N[nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,K,he,0,0,K,he,ye,s.NEAREST),c===!0&&(Xe.length=0,Ge.length=0,Xe.push(s.COLOR_ATTACHMENT0+nt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Xe.push(pe),Ge.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ge)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let nt=0;nt<N.length;nt++){t.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,et.__webglColorRenderbuffer[nt]);const Ae=n.get(N[nt]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const N=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[N])}}}function ot(k){return Math.min(i.maxSamples,k.samples)}function ce(k){const N=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Se(k){const N=o.render.frame;u.get(k)!==N&&(u.set(k,N),k.update())}function te(k,N){const K=k.colorSpace,he=k.format,ye=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==on&&K!==""&&(Lt.getTransfer(K)===Gt?(he!==1023||ye!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),N}function Ue(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=Ke,this.setupRenderTarget=V,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ce}function Q3(s,e){function t(n,i=""){let r;const o=Lt.getTransfer(i);if(n===1009)return s.UNSIGNED_BYTE;if(n===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===1012)return s.UNSIGNED_SHORT;if(n===1013)return s.INT;if(n===1014)return s.UNSIGNED_INT;if(n===1015)return s.FLOAT;if(n===1016)return s.HALF_FLOAT;if(n===1021)return s.ALPHA;if(n===1022)return s.RGB;if(n===1023)return s.RGBA;if(n===1026)return s.DEPTH_COMPONENT;if(n===1027)return s.DEPTH_STENCIL;if(n===1028)return s.RED;if(n===1029)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===1031)return s.RG_INTEGER;if(n===1033)return s.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`;class nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fn({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends so{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new nv,p={},y=t.getContextAttributes();let x=null,_=null;const E=[],T=[],C=new Je;let w=null;const M=new Nn;M.viewport=new Et;const S=new Nn;S.viewport=new Et;const A=[M,S],I=new mp;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=E[$];return Q===void 0&&(Q=new cl,E[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=E[$];return Q===void 0&&(Q=new cl,E[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=E[$];return Q===void 0&&(Q=new cl,E[$]=Q),Q.getHandSpace()};function B($){const Q=T.indexOf($.inputSource);if(Q===-1)return;const ge=E[Q];ge!==void 0&&(ge.update($.inputSource,$.frame,l||o),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Z);for(let $=0;$<E.length;$++){const Q=T[$];Q!==null&&(T[$]=null,E[$].disconnect(Q))}D=null,U=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(x),d=null,f=null,h=null,i=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,xe=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=y.stencil?1027:1026,xe=y.stencil?1020:1014);const Ne={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new ys(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new R0(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ys(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let Q=0;Q<$.removed.length;Q++){const ge=$.removed[Q],xe=T.indexOf(ge);xe>=0&&(T[xe]=null,E[xe].disconnect(ge))}for(let Q=0;Q<$.added.length;Q++){const ge=$.added[Q];let xe=T.indexOf(ge);if(xe===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=T.length){T.push(ge),xe=Ne;break}else if(T[Ne]===null){T[Ne]=ge,xe=Ne;break}if(xe===-1)break}const Te=E[xe];Te&&Te.connect(ge)}}const q=new W,se=new W;function ie($,Q,ge){q.setFromMatrixPosition(Q.matrixWorld),se.setFromMatrixPosition(ge.matrixWorld);const xe=q.distanceTo(se),Te=Q.projectionMatrix.elements,Ne=ge.projectionMatrix.elements,Ke=Te[14]/(Te[10]-1),V=Te[14]/(Te[10]+1),rt=(Te[9]+1)/Te[5],Xe=(Te[9]-1)/Te[5],Ge=(Te[8]-1)/Te[0],Fe=(Ne[8]+1)/Ne[0],ot=Ke*Ge,ce=Ke*Fe,Se=xe/(-Ge+Fe),te=Se*-Ge;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(te),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ue=Ke+Se,k=V+Se,N=ot-te,K=ce+(xe-te),he=rt*V/k*Ue,ye=Xe*V/k*Ue;$.projectionMatrix.makePerspective(N,K,he,ye,Ue,k),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ve($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Q=$.near,ge=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),I.near=S.near=M.near=Q,I.far=S.far=M.far=ge,(D!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=$.layers.mask|6,M.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const xe=$.parent,Te=I.cameras;ve(I,xe);for(let Ne=0;Ne<Te.length;Ne++)ve(Te[Ne],xe);Te.length===2?ie(I,M,S):I.projectionMatrix.copy(M.projectionMatrix),fe($,I,xe)};function fe($,Q,ge){ge===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let j=null;function J($,Q){if(u=Q.getViewerPose(l||o),g=Q,u!==null){const ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let xe=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let V=0;V<ge.length;V++){const rt=ge[V];let Xe=null;if(d!==null)Xe=d.getViewport(rt);else{const Fe=h.getViewSubImage(f,rt);Xe=Fe.viewport,V===0&&(e.setRenderTargetTextures(_,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(_))}let Ge=A[V];Ge===void 0&&(Ge=new Nn,Ge.layers.enable(V),Ge.viewport=new Et,A[V]=Ge),Ge.matrix.fromArray(rt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(rt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),V===0&&(I.matrix.copy(Ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(Ge)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const V=h.getDepthInformation(ge[0]);V&&V.isValid&&V.texture&&m.init(V,i.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let V=0;V<ge.length;V++){const rt=ge[V].camera;if(rt){let Xe=p[rt];Xe||(Xe=new gf,p[rt]=Xe);const Ge=h.getCameraImage(rt);Xe.sourceTexture=Ge}}}}for(let ge=0;ge<E.length;ge++){const xe=T[ge],Te=E[ge];xe!==null&&Te!==void 0&&Te.update(xe,Q,l||o)}j&&j($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const oe=new Ef;oe.setAnimationLoop(J),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}}const nr=new kn,sv=new Ye;function rv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,af(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,nr.copy(_),nr.x*=-1,nr.y*=-1,nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(nr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ov(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(g(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(y,E);const T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){const x=h();y.__bindingPointIndex=x;const _=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,S=w.length;M<S;M++){const A=w[M];if(d(A,T,M,E)===!0){const I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let B=0;B<D.length;B++){const O=D[B],Z=v(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,I+U,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,_,E){const T=y.value,C=x+"_"+_;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const w=E[C];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return E[C]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(y){const x=y.uniforms;let _=0;const E=16;for(let C=0,w=x.length;C<w;C++){const M=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,A=M.length;S<A;S++){const I=M[S],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,B=D.length;U<B;U++){const O=D[U],Z=v(O),q=_%E,se=q%Z.boundary,ie=q+se;_+=se,ie!==0&&E-ie<Z.storage&&(_+=E-ie),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Z.storage}}}const T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class av{constructor(e={}){const{canvas:t=Kd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=dn;let T=0,C=0,w=null,M=-1,S=null;const A=new Et,I=new Et;let D=null;const U=new st(0);let B=0,O=t.width,Z=t.height,q=1,se=null,ie=null;const ve=new Et(0,0,O,Z),fe=new Et(0,0,O,Z);let j=!1;const J=new js;let oe=!1,$=!1;const Q=new Ye,ge=new W,xe=new Et,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function Ke(){return w===null?q:1}let V=n;function rt(b,L){return t.getContext(b,L)}try{const b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),V===null){const L="webgl2";if(V=rt(L,b),V===null)throw rt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xe,Ge,Fe,ot,ce,Se,te,Ue,k,N,K,he,ye,pe,et,Le,tt,nt,Ae,De,Ze,Ve,Ee,$e;function Y(){Xe=new vg(V),Xe.init(),Ve=new Q3(V,Xe),Ge=new ug(V,Xe,e,Ve),Fe=new K3(V,Xe),Ge.reversedDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),ot=new yg(V),ce=new B3,Se=new J3(V,Xe,Fe,ce,Ge,Ve,ot),te=new fg(_),Ue=new gg(_),k=new Ep(V),Ee=new cg(V,k),N=new xg(V,k,ot,Ee),K=new bg(V,N,k,ot),Ae=new Mg(V,Ge,Se),Le=new hg(ce),he=new k3(_,te,Ue,Xe,Ge,Ee,Le),ye=new rv(_,ce),pe=new z3,et=new X3(Xe),nt=new ag(_,te,Ue,Fe,K,d,c),tt=new Y3(_,K,Ge),$e=new ov(V,ot,Ge,Fe),De=new lg(V,Xe,ot),Ze=new _g(V,Xe,ot),ot.programs=he.programs,_.capabilities=Ge,_.extensions=Xe,_.properties=ce,_.renderLists=pe,_.shadowMap=tt,_.state=Fe,_.info=ot}Y();const Re=new iv(_,V);this.xr=Re,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(O,Z,!1))},this.getSize=function(b){return b.set(O,Z)},this.setSize=function(b,L,F=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=b,Z=L,t.width=Math.floor(b*q),t.height=Math.floor(L*q),F===!0&&(t.style.width=b+"px",t.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(O*q,Z*q).floor()},this.setDrawingBufferSize=function(b,L,F){O=b,Z=L,q=F,t.width=Math.floor(b*F),t.height=Math.floor(L*F),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(A)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,L,F,H){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,L,F,H),Fe.viewport(A.copy(ve).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(fe)},this.setScissor=function(b,L,F,H){b.isVector4?fe.set(b.x,b.y,b.z,b.w):fe.set(b,L,F,H),Fe.scissor(I.copy(fe).multiplyScalar(q).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(b){Fe.setScissorTest(j=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,F=!0){let H=0;if(b){let G=!1;if(w!==null){const z=w.texture.format;G=z===1033||z===1031||z===1029}if(G){const z=w.texture.type,ae=z===1009||z===1014||z===1012||z===1020||z===1017||z===1018,re=nt.getClearColor(),ne=nt.getClearAlpha(),ue=re.r,_e=re.g,me=re.b;ae?(g[0]=ue,g[1]=_e,g[2]=me,g[3]=ne,V.clearBufferuiv(V.COLOR,0,g)):(v[0]=ue,v[1]=_e,v[2]=me,v[3]=ne,V.clearBufferiv(V.COLOR,0,v))}else H|=V.COLOR_BUFFER_BIT}L&&(H|=V.DEPTH_BUFFER_BIT),F&&(H|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),nt.dispose(),pe.dispose(),et.dispose(),ce.dispose(),te.dispose(),Ue.dispose(),K.dispose(),Ee.dispose(),$e.dispose(),he.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",wn),Re.removeEventListener("sessionend",$s),ti.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=ot.autoReset,L=tt.enabled,F=tt.autoUpdate,H=tt.needsUpdate,G=tt.type;Y(),ot.autoReset=b,tt.enabled=L,tt.autoUpdate=F,tt.needsUpdate=H,tt.type=G}function Ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Me(b){const L=b.target;L.removeEventListener("dispose",Me),Qe(L)}function Qe(b){ft(b),ce.remove(b)}function ft(b){const L=ce.get(b).programs;L!==void 0&&(L.forEach(function(F){he.releaseProgram(F)}),b.isShaderMaterial&&he.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,F,H,G,z){L===null&&(L=Te);const ae=G.isMesh&&G.matrixWorld.determinant()<0,re=da(b,L,F,H,G);Fe.setMaterial(H,ae);let ne=F.index,ue=1;if(H.wireframe===!0){if(ne=N.getWireframeAttribute(F),ne===void 0)return;ue=2}const _e=F.drawRange,me=F.attributes.position;let we=_e.start*ue,ke=(_e.start+_e.count)*ue;z!==null&&(we=Math.max(we,z.start*ue),ke=Math.min(ke,(z.start+z.count)*ue)),ne!==null?(we=Math.max(we,0),ke=Math.min(ke,ne.count)):me!=null&&(we=Math.max(we,0),ke=Math.min(ke,me.count));const Pe=ke-we;if(Pe<0||Pe===1/0)return;Ee.setup(G,H,re,F,ne);let Ie,He=De;if(ne!==null&&(Ie=k.get(ne),He=Ze,He.setIndex(Ie)),G.isMesh)H.wireframe===!0?(Fe.setLineWidth(H.wireframeLinewidth*Ke()),He.setMode(V.LINES)):He.setMode(V.TRIANGLES);else if(G.isLine){let Be=H.linewidth;Be===void 0&&(Be=1),Fe.setLineWidth(Be*Ke()),G.isLineSegments?He.setMode(V.LINES):G.isLineLoop?He.setMode(V.LINE_LOOP):He.setMode(V.LINE_STRIP)}else G.isPoints?He.setMode(V.POINTS):G.isSprite&&He.setMode(V.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),He.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))He.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Be=G._multiDrawStarts,lt=G._multiDrawCounts,ct=G._multiDrawCount,vt=ne?k.get(ne).bytesPerElement:1,ut=ce.get(H).currentProgram.getUniforms();for(let At=0;At<ct;At++)ut.setValue(V,"_gl_DrawID",At),He.render(Be[At]/vt,lt[At])}else if(G.isInstancedMesh)He.renderInstances(we,Pe,G.count);else if(F.isInstancedBufferGeometry){const Be=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,lt=Math.min(F.instanceCount,Be);He.renderInstances(we,Pe,lt)}else He.render(we,Pe)};function Ft(b,L,F){b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=1,b.needsUpdate=!0,nn(b,L,F),b.side=0,b.needsUpdate=!0,nn(b,L,F),b.side=2):nn(b,L,F)}this.compile=function(b,L,F=null){F===null&&(F=b),p=et.get(F),p.init(L),x.push(p),F.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),b!==F&&b.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const H=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const z=G.material;if(z)if(Array.isArray(z))for(let ae=0;ae<z.length;ae++){const re=z[ae];Ft(re,F,G),H.add(re)}else Ft(z,F,G),H.add(z)}),p=x.pop(),H},this.compileAsync=function(b,L,F=null){const H=this.compile(b,L,F);return new Promise(G=>{function z(){if(H.forEach(function(ae){ce.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){G(b);return}setTimeout(z,10)}Xe.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Tt=null;function tn(b){Tt&&Tt(b)}function wn(){ti.stop()}function $s(){ti.start()}const ti=new Ef;ti.setAnimationLoop(tn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){Tt=b,Re.setAnimationLoop(b),b===null?ti.stop():ti.start()},Re.addEventListener("sessionstart",wn),Re.addEventListener("sessionend",$s),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(L),L=Re.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,L,w),p=et.get(b,x.length),p.init(L),x.push(p),Q.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),J.setFromProjectionMatrix(Q,2e3,L.reversedDepth),$=this.localClippingEnabled,oe=Le.init(this.clippingPlanes,$),m=pe.get(b,y.length),m.init(),y.push(m),Re.enabled===!0&&Re.isPresenting===!0){const z=_.xr.getDepthSensingMesh();z!==null&&Ys(z,L,-1/0,_.sortObjects)}Ys(b,L,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,ie),Ne=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Ne&&nt.addToRenderList(m,b),this.info.render.frame++,oe===!0&&Le.beginShadows();const F=p.state.shadowsArray;tt.render(F,b,L),oe===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,G=m.transmissive;if(p.setupLights(),L.isArrayCamera){const z=L.cameras;if(G.length>0)for(let ae=0,re=z.length;ae<re;ae++){const ne=z[ae];Es(H,G,b,ne)}Ne&&nt.render(b);for(let ae=0,re=z.length;ae<re;ae++){const ne=z[ae];Sr(m,b,ne,ne.viewport)}}else G.length>0&&Es(H,G,b,L),Ne&&nt.render(b),Sr(m,b,L);w!==null&&C===0&&(Se.updateMultisampleRenderTarget(w),Se.updateRenderTargetMipmap(w)),b.isScene===!0&&b.onAfterRender(_,b,L),Ee.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],oe===!0&&Le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ys(b,L,F,H){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){H&&xe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);const ae=K.update(b),re=b.material;re.visible&&m.push(b,ae,re,F,xe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const ae=K.update(b),re=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xe.copy(b.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),xe.copy(ae.boundingSphere.center)),xe.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(re)){const ne=ae.groups;for(let ue=0,_e=ne.length;ue<_e;ue++){const me=ne[ue],we=re[me.materialIndex];we&&we.visible&&m.push(b,ae,we,F,xe.z,me)}}else re.visible&&m.push(b,ae,re,F,xe.z,null)}}const z=b.children;for(let ae=0,re=z.length;ae<re;ae++)Ys(z[ae],L,F,H)}function Sr(b,L,F,H){const G=b.opaque,z=b.transmissive,ae=b.transparent;p.setupLightsView(F),oe===!0&&Le.setGlobalState(_.clippingPlanes,F),H&&Fe.viewport(A.copy(H)),G.length>0&&Qt(G,L,F),z.length>0&&Qt(z,L,F),ae.length>0&&Qt(ae,L,F),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Es(b,L,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new ys(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const z=p.state.transmissionRenderTarget[H.id],ae=H.viewport||A;z.setSize(ae.z*_.transmissionResolutionScale,ae.w*_.transmissionResolutionScale);const re=_.getRenderTarget(),ne=_.getActiveCubeFace(),ue=_.getActiveMipmapLevel();_.setRenderTarget(z),_.getClearColor(U),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Ne&&nt.render(F);const _e=_.toneMapping;_.toneMapping=0;const me=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),oe===!0&&Le.setGlobalState(_.clippingPlanes,H),Qt(b,F,H),Se.updateMultisampleRenderTarget(z),Se.updateRenderTargetMipmap(z),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ke=0,Pe=L.length;ke<Pe;ke++){const Ie=L[ke],He=Ie.object,Be=Ie.geometry,lt=Ie.material,ct=Ie.group;if(lt.side===2&&He.layers.test(H.layers)){const vt=lt.side;lt.side=1,lt.needsUpdate=!0,As(He,F,H,Be,lt,ct),lt.side=vt,lt.needsUpdate=!0,we=!0}}we===!0&&(Se.updateMultisampleRenderTarget(z),Se.updateRenderTargetMipmap(z))}_.setRenderTarget(re,ne,ue),_.setClearColor(U,B),me!==void 0&&(H.viewport=me),_.toneMapping=_e}function Qt(b,L,F){const H=L.isScene===!0?L.overrideMaterial:null;for(let G=0,z=b.length;G<z;G++){const ae=b[G],re=ae.object,ne=ae.geometry,ue=ae.group;let _e=ae.material;_e.allowOverride===!0&&H!==null&&(_e=H),re.layers.test(F.layers)&&As(re,L,F,ne,_e,ue)}}function As(b,L,F,H,G,z){b.onBeforeRender(_,L,F,H,G,z),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(_,L,F,H,b,z),G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=1,G.needsUpdate=!0,_.renderBufferDirect(F,L,H,G,b,z),G.side=0,G.needsUpdate=!0,_.renderBufferDirect(F,L,H,G,b,z),G.side=2):_.renderBufferDirect(F,L,H,G,b,z),b.onAfterRender(_,L,F,H,G,z)}function nn(b,L,F){L.isScene!==!0&&(L=Te);const H=ce.get(b),G=p.state.lights,z=p.state.shadowsArray,ae=G.state.version,re=he.getParameters(b,G.state,z,L,F),ne=he.getProgramCacheKey(re);let ue=H.programs;H.environment=b.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(b.isMeshStandardMaterial?Ue:te).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,ue===void 0&&(b.addEventListener("dispose",Me),ue=new Map,H.programs=ue);let _e=ue.get(ne);if(_e!==void 0){if(H.currentProgram===_e&&H.lightsStateVersion===ae)return Zs(b,re),_e}else re.uniforms=he.getUniforms(b),b.onBeforeCompile(re,_),_e=he.acquireProgram(re,ne),ue.set(ne,_e),H.uniforms=re.uniforms;const me=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(me.clippingPlanes=Le.uniform),Zs(b,re),H.needsLights=Hc(b),H.lightsStateVersion=ae,H.needsLights&&(me.ambientLightColor.value=G.state.ambient,me.lightProbe.value=G.state.probe,me.directionalLights.value=G.state.directional,me.directionalLightShadows.value=G.state.directionalShadow,me.spotLights.value=G.state.spot,me.spotLightShadows.value=G.state.spotShadow,me.rectAreaLights.value=G.state.rectArea,me.ltc_1.value=G.state.rectAreaLTC1,me.ltc_2.value=G.state.rectAreaLTC2,me.pointLights.value=G.state.point,me.pointLightShadows.value=G.state.pointShadow,me.hemisphereLights.value=G.state.hemi,me.directionalShadowMap.value=G.state.directionalShadowMap,me.directionalShadowMatrix.value=G.state.directionalShadowMatrix,me.spotShadowMap.value=G.state.spotShadowMap,me.spotLightMatrix.value=G.state.spotLightMatrix,me.spotLightMap.value=G.state.spotLightMap,me.pointShadowMap.value=G.state.pointShadowMap,me.pointShadowMatrix.value=G.state.pointShadowMatrix),H.currentProgram=_e,H.uniformsList=null,_e}function jn(b){if(b.uniformsList===null){const L=b.currentProgram.getUniforms();b.uniformsList=Qa.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Zs(b,L){const F=ce.get(b);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.batchingColor=L.batchingColor,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.instancingMorph=L.instancingMorph,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function da(b,L,F,H,G){L.isScene!==!0&&(L=Te),Se.resetTextureUnits();const z=L.fog,ae=H.isMeshStandardMaterial?L.environment:null,re=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:on,ne=(H.isMeshStandardMaterial?Ue:te).get(H.envMap||ae),ue=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,_e=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),me=!!F.morphAttributes.position,we=!!F.morphAttributes.normal,ke=!!F.morphAttributes.color;let Pe=0;H.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const Ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,He=Ie!==void 0?Ie.length:0,Be=ce.get(H),lt=p.state.lights;if(oe===!0&&($===!0||b!==S)){const Xt=b===S&&H.id===M;Le.setState(H,b,Xt)}let ct=!1;H.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==lt.state.version||Be.outputColorSpace!==re||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==ne||H.fog===!0&&Be.fog!==z||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Le.numPlanes||Be.numIntersection!==Le.numIntersection)||Be.vertexAlphas!==ue||Be.vertexTangents!==_e||Be.morphTargets!==me||Be.morphNormals!==we||Be.morphColors!==ke||Be.toneMapping!==Pe||Be.morphTargetsCount!==He)&&(ct=!0):(ct=!0,Be.__version=H.version);let vt=Be.currentProgram;ct===!0&&(vt=nn(H,L,G));let ut=!1,At=!1,Kt=!1;const ht=vt.getUniforms(),dt=Be.uniforms;if(Fe.useProgram(vt.program)&&(ut=!0,At=!0,Kt=!0),H.id!==M&&(M=H.id,At=!0),ut||S!==b){Fe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(V,"projectionMatrix",b.projectionMatrix),ht.setValue(V,"viewMatrix",b.matrixWorldInverse);const ln=ht.map.cameraPosition;ln!==void 0&&ln.setValue(V,ge.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&ht.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,At=!0,Kt=!0)}if(G.isSkinnedMesh){ht.setOptional(V,G,"bindMatrix"),ht.setOptional(V,G,"bindMatrixInverse");const Xt=G.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ht.setValue(V,"boneTexture",Xt.boneTexture,Se))}G.isBatchedMesh&&(ht.setOptional(V,G,"batchingTexture"),ht.setValue(V,"batchingTexture",G._matricesTexture,Se),ht.setOptional(V,G,"batchingIdTexture"),ht.setValue(V,"batchingIdTexture",G._indirectTexture,Se),ht.setOptional(V,G,"batchingColorTexture"),G._colorsTexture!==null&&ht.setValue(V,"batchingColorTexture",G._colorsTexture,Se));const bt=F.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&Ae.update(G,F,vt),(At||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,ht.setValue(V,"receiveShadow",G.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(dt.envMap.value=ne,dt.flipEnvMap.value=ne.isCubeTexture&&ne.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(dt.envMapIntensity.value=L.environmentIntensity),At&&(ht.setValue(V,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&pa(dt,Kt),z&&H.fog===!0&&ye.refreshFogUniforms(dt,z),ye.refreshMaterialUniforms(dt,H,q,Z,p.state.transmissionRenderTarget[b.id]),Qa.upload(V,jn(Be),dt,Se)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qa.upload(V,jn(Be),dt,Se),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(V,"center",G.center),ht.setValue(V,"modelViewMatrix",G.modelViewMatrix),ht.setValue(V,"normalMatrix",G.normalMatrix),ht.setValue(V,"modelMatrix",G.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Xt=H.uniformsGroups;for(let ln=0,$n=Xt.length;ln<$n;ln++){const ci=Xt[ln];$e.update(ci,vt),$e.bind(ci,vt)}}return vt}function pa(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Hc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,L,F){const H=ce.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ce.get(b.texture).__webglTexture=L,ce.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:F,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){const F=ce.get(b);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0};const es=V.createFramebuffer();this.setRenderTarget=function(b,L=0,F=0){w=b,T=L,C=F;let H=!0,G=null,z=!1,ae=!1;if(b){const ne=ce.get(b);if(ne.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(V.FRAMEBUFFER,null),H=!1;else if(ne.__webglFramebuffer===void 0)Se.setupRenderTarget(b);else if(ne.__hasExternalTextures)Se.rebindTextures(b,ce.get(b.texture).__webglTexture,ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const me=b.depthTexture;if(ne.__boundDepthTexture!==me){if(me!==null&&ce.has(me)&&(b.width!==me.image.width||b.height!==me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(b)}}const ue=b.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(ae=!0);const _e=ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(_e[L])?G=_e[L][F]:G=_e[L],z=!0):b.samples>0&&Se.useMultisampledRTT(b)===!1?G=ce.get(b).__webglMultisampledFramebuffer:Array.isArray(_e)?G=_e[F]:G=_e,A.copy(b.viewport),I.copy(b.scissor),D=b.scissorTest}else A.copy(ve).multiplyScalar(q).floor(),I.copy(fe).multiplyScalar(q).floor(),D=j;if(F!==0&&(G=es),Fe.bindFramebuffer(V.FRAMEBUFFER,G)&&H&&Fe.drawBuffers(b,G),Fe.viewport(A),Fe.scissor(I),Fe.setScissorTest(D),z){const ne=ce.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+L,ne.__webglTexture,F)}else if(ae){const ne=L;for(let ue=0;ue<b.textures.length;ue++){const _e=ce.get(b.textures[ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ue,_e.__webglTexture,F,ne)}}else if(b!==null&&F!==0){const ne=ce.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ne.__webglTexture,F)}M=-1},this.readRenderTargetPixels=function(b,L,F,H,G,z,ae,re=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(ne=ne[ae]),ne){Fe.bindFramebuffer(V.FRAMEBUFFER,ne);try{const ue=b.textures[re],_e=ue.format,me=ue.type;if(!Ge.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-H&&F>=0&&F<=b.height-G&&(b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+re),V.readPixels(L,F,H,G,Ve.convert(_e),Ve.convert(me),z))}finally{const ue=w!==null?ce.get(w).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(b,L,F,H,G,z,ae,re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(ne=ne[ae]),ne)if(L>=0&&L<=b.width-H&&F>=0&&F<=b.height-G){Fe.bindFramebuffer(V.FRAMEBUFFER,ne);const ue=b.textures[re],_e=ue.format,me=ue.type;if(!Ge.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,we),V.bufferData(V.PIXEL_PACK_BUFFER,z.byteLength,V.STREAM_READ),b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+re),V.readPixels(L,F,H,G,Ve.convert(_e),Ve.convert(me),0);const ke=w!==null?ce.get(w).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,ke);const Pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Jd(V,Pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,we),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,z),V.deleteBuffer(we),V.deleteSync(Pe),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,F=0){const H=Math.pow(2,-F),G=Math.floor(b.image.width*H),z=Math.floor(b.image.height*H),ae=L!==null?L.x:0,re=L!==null?L.y:0;Se.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,F,0,0,ae,re,G,z),Fe.unbindTexture()};const Gi=V.createFramebuffer(),R=V.createFramebuffer();this.copyTextureToTexture=function(b,L,F=null,H=null,G=0,z=null){z===null&&(G!==0?(jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),z=G,G=0):z=0);let ae,re,ne,ue,_e,me,we,ke,Pe;const Ie=b.isCompressedTexture?b.mipmaps[z]:b.image;if(F!==null)ae=F.max.x-F.min.x,re=F.max.y-F.min.y,ne=F.isBox3?F.max.z-F.min.z:1,ue=F.min.x,_e=F.min.y,me=F.isBox3?F.min.z:0;else{const bt=Math.pow(2,-G);ae=Math.floor(Ie.width*bt),re=Math.floor(Ie.height*bt),b.isDataArrayTexture?ne=Ie.depth:b.isData3DTexture?ne=Math.floor(Ie.depth*bt):ne=1,ue=0,_e=0,me=0}H!==null?(we=H.x,ke=H.y,Pe=H.z):(we=0,ke=0,Pe=0);const He=Ve.convert(L.format),Be=Ve.convert(L.type);let lt;L.isData3DTexture?(Se.setTexture3D(L,0),lt=V.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Se.setTexture2DArray(L,0),lt=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(L,0),lt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,L.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,L.unpackAlignment);const ct=V.getParameter(V.UNPACK_ROW_LENGTH),vt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ut=V.getParameter(V.UNPACK_SKIP_PIXELS),At=V.getParameter(V.UNPACK_SKIP_ROWS),Kt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ue),V.pixelStorei(V.UNPACK_SKIP_ROWS,_e),V.pixelStorei(V.UNPACK_SKIP_IMAGES,me);const ht=b.isDataArrayTexture||b.isData3DTexture,dt=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){const bt=ce.get(b),Xt=ce.get(L),ln=ce.get(bt.__renderTarget),$n=ce.get(Xt.__renderTarget);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let ci=0;ci<ne;ci++)ht&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.get(b).__webglTexture,G,me+ci),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.get(L).__webglTexture,z,Pe+ci)),V.blitFramebuffer(ue,_e,ae,re,we,ke,ae,re,V.DEPTH_BUFFER_BIT,V.NEAREST);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||ce.has(b)){const bt=ce.get(b),Xt=ce.get(L);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,Gi),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,R);for(let ln=0;ln<ne;ln++)ht?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.__webglTexture,G,me+ln):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,G),dt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.__webglTexture,z,Pe+ln):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xt.__webglTexture,z),G!==0?V.blitFramebuffer(ue,_e,ae,re,we,ke,ae,re,V.COLOR_BUFFER_BIT,V.NEAREST):dt?V.copyTexSubImage3D(lt,z,we,ke,Pe+ln,ue,_e,ae,re):V.copyTexSubImage2D(lt,z,we,ke,ue,_e,ae,re);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else dt?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(lt,z,we,ke,Pe,ae,re,ne,He,Be,Ie.data):L.isCompressedArrayTexture?V.compressedTexSubImage3D(lt,z,we,ke,Pe,ae,re,ne,He,Ie.data):V.texSubImage3D(lt,z,we,ke,Pe,ae,re,ne,He,Be,Ie):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,z,we,ke,ae,re,He,Be,Ie.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,z,we,ke,Ie.width,Ie.height,He,Ie.data):V.texSubImage2D(V.TEXTURE_2D,z,we,ke,ae,re,He,Be,Ie);V.pixelStorei(V.UNPACK_ROW_LENGTH,ct),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,vt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ut),V.pixelStorei(V.UNPACK_SKIP_ROWS,At),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt),z===0&&L.generateMipmaps&&V.generateMipmap(lt),Fe.unbindTexture()},this.initRenderTarget=function(b){ce.get(b).__webglFramebuffer===void 0&&Se.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Se.setTextureCube(b,0):b.isData3DTexture?Se.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Se.setTexture2DArray(b,0):Se.setTexture2D(b,0),Fe.unbindTexture()},this.resetState=function(){T=0,C=0,w=null,Fe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}const pt=2*Math.PI,Mn=12,Ln=120*Mn/pt,P=(s=0,e=0,t=0)=>new W(s,e,t),je=P(0,1,0),ji=P(Ln),qn=(s,e)=>s-e*Math.floor(s/e);function Ut(s){return(e=0,t=1)=>(s^=s<<13,s^=s>>>17,s^=s<<5,e+(s>>>0)/4294967296*(t-e))}const Dc=new Ji(Array.from({length:Mn*40},(s,e)=>{const t=e*pt/40,n=t/Mn,i=Ln+1.12*Math.sin(t-.4)+.138*Math.sin(t*2+.8);return P(Ln-Math.cos(n)*i,.195*Math.sin(t+1.3)+.038*Math.sin(2*t),-Math.sin(n)*i)}),!0,"centripetal");Dc.arcLengthDivisions=Mn*512;Dc.updateArcLengths();const Kl=Dc.getLength(),mt=Kl/Mn,di=mt*.24,Do=s=>Dc.getPointAt(qn(s,Kl)/Kl);function Dt(s){const e=Do(s),t=Do(s+.1).sub(Do(s-.1)).normalize(),n=t.clone().cross(je).normalize();return{p:e,f:t,across:n,to:(i,r)=>e.clone().addScaledVector(n,i).addScaledVector(je,r)}}function Ic(s){const e=Do(s+4.9),t=Do(s-4.9),n=e.clone().sub(t).normalize(),i=n.clone().cross(je).normalize(),r=i.clone().cross(n),o=n.clone().negate(),a=new wt().setFromRotationMatrix(new Ye().makeBasis(i,r,o)),c=Dt(s+4).f.sub(Dt(s-4).f).dot(i)/8;return{p:e.lerp(t,.5).addScaledVector(r,1.105),orientation:a,curv:c}}const Gn=270,pn=mt*Mn,ai=Ic(Gn),Io=P(0,0,1).applyQuaternion(ai.orientation),qt=Math.atan2(Io.x,Io.z),jt=s=>s.clone().applyAxisAngle(je,qt).add(ai.p),pi=s=>s.clone().sub(ai.p).applyAxisAngle(je,-qt),Nc=new wt().setFromAxisAngle(je,-qt).multiply(ai.orientation),Lf=Io.y/Math.hypot(Io.x,Io.z),bs=s=>s*Lf-.032,cv=s=>s.clone().applyQuaternion(Nc),lv=s=>s.clone().applyQuaternion(Nc.clone().invert()),Tl=s=>Math.abs(Math.abs(s)-5.135)<.352,Vn=935,Un=Ic(Vn),No=P(0,0,1).applyQuaternion(Un.orientation),Yt=Math.atan2(No.x,No.z),uv=No.y/Math.hypot(No.x,No.z),Ci=s=>uv*s-.032,ec=new wt().setFromAxisAngle(je,-Yt).multiply(Un.orientation),ei=s=>s.clone().applyAxisAngle(je,Yt).add(Un.p),Df=s=>s.clone().sub(Un.p).applyAxisAngle(je,-Yt),hc=s=>Math.abs(qn(s,pn)-Vn)<.02,hv=s=>qn(s,pn)>Gn+.01&&qn(s,pn)<Vn+.01,ri=-7.46,zn=s=>86.77+.55*s-11.6*Math.exp(-(((s+7)/16)**2))+Math.sin((s-25)*.216)*1.37+Math.sin((s-25)*.504)*.34+be.smoothstep(s,-4,14)*(25-s)*.853,Jn=s=>-39+5.13*Math.exp(-(((s-48)/10)**2))+6*Math.exp(-(((s-82)/12)**2))+2.45*Math.sin(s*.098)+1.27*Math.cos(s*.216)-.008*Math.max(0,s-113)**2-.022*Math.min(0,s+6)**2,si=s=>4.49+.63*Math.sin(.33*s)+.36*Math.sin(s*.75)+be.smoothstep(-s,19,44)*4.3,fs=s=>ri+be.smoothstep(s,-39,43)*1.56+be.smoothstep(s,-27,-25)*.14+be.smoothstep(s,5,8)*.18+be.smoothstep(s,29,30)*.23,If=zn(-6),Nf=[{x:-5.15,z:-6.4,yaw:-Math.PI/2},{x:-35.96,z:48,yaw:2.33},{x:-47.57,z:87.53,yaw:2.42}],fv={x:-5.81,z:4.48},Uf=P(-33,-6.69,79),Ff=P(-48,-6.69,89),rn=(s,e,t)=>P(s,e,t),_r=[rn(-3.35,Ci(0),0),rn(-11,Ci(0),0),rn(-15,-.45,3),rn(-16,-1.31,14),rn(-14,-2.21,26),rn(-12,-3.14,37),rn(-14.3,-3.96,50),rn(-11,-4.6,57),rn(-6,-5.37,If-9)],Yo=[_r.at(-1),rn(-6,-5.37,If+9)],B0=[Yo[1],rn(-12,-5.78,82.5),rn(-21,-6.16,81.8),rn(-27,-6.55,80),Uf],O0=[Uf,Ff],Wi=[_r.at(-1),rn(-14,-5.87,61),rn(-24,-6.35,58.5),rn(-32,-6.43,55),rn(-35,-6.5,48),rn(-33.5,-6.32,40),rn(-30,-5.24,30),rn(-30,-3.86,20),rn(-28,-2.22,10),rn(-22,-1.13,5.2),_r[2]],dv=[_r,Yo,B0,O0,Wi],pv=[..._r,...Yo.slice(1),...B0.slice(1),Ff];[...O0.slice(0,-1).reverse(),...B0.slice(0,-1).reverse(),...Wi,..._r.slice(0,2).reverse()];const kf=dv.flatMap((s,e)=>s.slice(1).map((t,n)=>{const i=s[n],r=t.x-i.x,o=t.z-i.z,a=r*r+o*o;return{a:i,b:t,j:e,x:r,z:o,dd:a,r:[1.48,1.18,1.53,1.65,1.42][e]}}));function Ss(s,e){let t=1/0,n=0,i=0,r=0,o=0,a=0;for(const c of kf){const l=be.clamp(((s-c.a.x)*c.x+(e-c.a.z)*c.z)/c.dd,0,1),u=(s-c.a.x-l*c.x)**2+(e-c.a.z-l*c.z)**2;u<t&&(t=u,n=be.lerp(c.a.y,c.b.y,l),i=c.j,r=c.r,o=Math.atan2(c.x,c.z),a=l)}return{d:Math.sqrt(t),y:n,id:i,r,angle:o,t:a}}const z0=[[-7.42,17,7.8,7,.14],[-22.95,16,7.3,6,-.118],[-21,33,8.6,7.8,.04],[-5.15,43,7.13,8,-.14],[-22,49,8.5,7,.25],[-3.81,55,6.5,5.72,.11]];function mv(s,e){if(s>=-5.91&&s<=-1.665&&Math.abs(e)<12.36)return s<-4.61&&(Math.abs(e+6.4)<1.48||Math.abs(e-8.5)<1.45||Math.abs(e+10)<1.41)||s<-5.37&&Math.abs(e)>1.24||s<-4.38&&Math.abs(Math.abs(e)-3.11)<.42?void 0:Ci(e);const t=Ss(s,e);if(!(t.d>t.r-.263||s>-5.82&&e<9)&&!(e<1.5&&Math.abs(e)>1.23&&s>-11)&&!(t.id===3&&((s+48)*-.832+(e-89)*.555>-.32||Math.hypot(s+47.57,e-87.53)<.73))&&!(Math.abs(e-48)<1.16&&s<-35.44))return t.y}function Jl(s){const{id:e}=Ss(s.x,s.z);let t=pv;e===4&&(t=_r.slice(0,2).concat(Wi.slice(1).reverse()));const n=[P(-3.35,0,-5.135),...t];let i=1/0,r=0;for(let a=1;a<n.length;a++){const c=n[a-1],l=n[a],u=l.clone().sub(c);u.y=0;const h=c.clone().addScaledVector(u,be.clamp(s.clone().sub(c).dot(u)/u.lengthSq(),0,1)),f=Math.hypot(h.x-s.x,h.z-s.z);f<i&&(i=f,r=a-1)}s.x>-5.92&&(r=s.z<-1?0:1);const o=n.slice(0,r+1).reverse();return s.x>-5.92&&o.unshift(P(-3.35,0,s.z)),o.concat([P(-1.92,0,-5.135),P(-.24,0,-5.135)])}const Va=[[-80,9],[-55,3.58],[-35,.68],[0,0],[15,.08],[25,.47],[40,2.1],[55,5.2],[74,11.4],[86,17],[100,24.8],[114,33],[143,51],[180,84]];function tc(s){let e=1;for(;e<Va.length-1&&Va[e][0]<s;)e++;const[t,n]=Va[e-1],[i,r]=Va[e];return be.lerp(n,r,(s-t)/(i-t))}function Ei(s,e){const t=be.smoothstep,n=tc(e)-s,i=Math.abs(e-zn(s))-si(s),r=s-Jn(e),o=Math.sin(.27*s-.41*e)*.17+.056*Math.sin(s*2.1+e*.84)+.25*Math.sin(s*.67+e*.1),a=fs(s);let c=-.31-.079*Math.max(0,e)-.02*Math.max(0,-s-14)+o;if(c=Math.max(c,ri+.49+o),e>109&&(c+=t(e,109,137)*(3.5+o*1.7)),c=be.lerp(-1.93+t(-n,3,28)*(8+o*7),c,t(n,1,8)),s<-3&&s>-46&&e>-2&&e<87){const l=Ss(s,e);l.id!==1&&l.id!==3&&(c=be.lerp(l.y-.115+o*.12,c,t(l.d,l.r+.4,5.6)))}if(e<0&&(c+=t(-e,13,54)*(6+o*3)),c=be.lerp(a-.47+o*.31,c,t(i,-1.35,Math.min(8.8,3.4+Math.max(0,s)*.17))),s>5&&s<54&&(c=Math.min(c,a-.34+Math.max(i+.4,0)*.244+o*.41)),c=be.lerp(ri-.23+o*.21+Math.min(0,r)*.33,c,t(r,-.9,4.2)),Math.abs(n)<4&&e<86&&(c=Math.min(c,-1.71)),s<-34.88&&Math.abs(e-48)<8&&(c=Math.min(c,-6.54+Math.min(0,r)*.36)),s<-34.6&&e>51&&e<57&&(c=Math.max(c,-6.623-.23*((s+36.33)**2+(e-53.83)**2))),s<-38&&e>87&&(c=Math.min(c,ri-.35)),s>0&&e>71&&e<120&&(c=Math.min(c,a-.39+Math.max(0,i+.9)*.26)),s>-2&&s<30&&e>73&&(c=Math.min(c,a+.53+.12*Math.abs(e-77-.936*s)+o*.29)),e>130&&(c=be.lerp(c,-15,t(e,130,153))),s>-4&&s<4&&Math.abs(e-zn(s))<si(s)+2.3&&(c=Math.min(c,a-.23+Math.max(0,i)*.32)),e<1.1&&s>-31&&s<4){const l=Math.abs(s+10+Math.max(0,-e-52)*.114);c=be.lerp(Math.min(c,-1.53),c,t(l,6.71,18.86)*t(-e,14,46)+t(l,10,19)*(1-t(-e,14,46)))}return e<-48&&(c=be.lerp(c,Math.min(c,-1.69),t(-e,48,71))),c}const gv=JSON.parse("[0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,8,14,25,42,63,78,72,46,21,11,13,23,34,44,41,29,19,16,15,15,20,25,22,14,9,5,3,1,0,0,1,2,2,2,2,2,2,3,6,12,20,27,32,47,84,143,201,235,244,237,215,173,119,74,49,40,32,19,9,5,5,6,8,10,15,28,43,50,43,27,12,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,4,10,20,36,59,79,78,53,25,12,13,21,32,43,45,40,36,29,19,13,15,18,17,14,12,9,5,2,1,1,3,4,4,3,2,1,1,1,2,6,11,15,17,28,62,121,183,220,233,234,224,195,154,112,83,68,56,39,24,15,10,6,5,6,10,16,23,26,24,16,7,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,8,17,29,46,66,70,51,25,11,9,14,24,35,43,51,56,47,29,18,16,16,16,17,18,16,10,4,2,2,5,7,7,4,1,0,0,0,1,2,4,7,11,22,51,98,149,185,205,217,218,205,181,150,122,105,94,76,54,35,22,12,6,5,6,7,8,9,8,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,13,25,33,38,49,54,44,26,13,8,9,17,29,43,59,68,58,39,29,25,21,18,19,20,18,12,6,3,2,4,6,5,3,1,0,0,0,0,1,3,8,13,21,37,64,96,129,161,188,197,190,175,159,142,135,135,123,93,61,39,24,12,5,3,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,6,20,39,48,43,39,39,36,29,19,11,7,12,25,44,64,71,62,50,47,42,30,21,18,17,15,11,6,3,2,2,3,2,1,0,0,0,0,0,1,5,13,20,23,25,33,50,79,120,156,166,152,137,133,135,144,160,160,128,87,58,39,21,9,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,8,25,54,73,67,49,36,31,31,26,17,9,10,25,49,72,78,70,66,68,60,39,23,16,12,10,8,5,2,1,1,2,1,0,0,0,0,0,0,2,6,15,22,22,20,23,33,56,92,122,125,106,95,105,123,142,164,174,153,113,80,56,35,17,5,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,9,30,69,104,108,81,51,35,33,31,24,14,12,27,55,78,81,73,71,72,61,38,20,12,7,5,5,4,2,2,3,4,2,1,0,0,0,0,0,1,4,10,15,17,20,30,45,64,83,90,80,65,69,97,125,139,152,164,160,136,106,79,52,27,9,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,10,33,79,131,151,127,86,55,43,41,35,22,15,24,49,69,70,59,53,51,41,25,12,7,4,4,3,3,3,5,8,8,5,2,0,0,0,0,0,1,2,5,8,12,23,44,71,90,89,68,45,36,53,92,125,133,130,135,142,137,119,93,61,30,10,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,10,34,83,146,184,175,135,94,72,66,57,37,19,18,34,49,49,37,28,23,18,11,6,4,4,4,3,3,3,6,10,11,7,3,1,1,1,2,2,1,1,2,5,12,30,61,96,111,92,54,25,19,36,73,105,112,103,104,113,115,107,86,54,25,8,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,31,81,151,203,210,180,139,110,95,78,50,23,12,19,29,30,23,17,13,11,8,6,5,5,5,4,2,2,4,8,9,7,4,2,2,5,7,6,3,1,1,4,16,42,79,107,109,78,38,15,11,21,46,71,78,74,80,90,90,81,64,39,17,6,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,26,76,150,208,224,203,166,132,107,80,49,22,9,10,16,22,26,30,30,28,23,16,9,6,5,3,2,1,2,3,5,5,4,4,8,14,18,15,8,3,2,6,21,51,83,96,82,52,23,10,8,13,24,36,41,44,57,69,66,53,39,23,11,5,4,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,21,69,143,204,222,204,168,130,97,67,38,18,8,7,13,28,51,70,77,72,61,41,20,8,4,2,1,0,0,1,2,3,4,8,18,28,31,24,12,5,4,9,25,50,69,67,49,29,14,8,9,10,12,14,16,20,31,40,37,27,18,12,9,9,9,6,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,17,60,132,196,217,198,160,120,84,53,28,14,8,8,20,50,94,130,140,129,104,67,31,10,3,1,0,0,0,0,1,2,5,14,28,39,39,29,16,10,10,16,29,43,47,37,23,14,10,12,15,16,13,10,7,7,12,16,14,10,7,8,12,17,16,9,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,13,49,117,185,211,193,153,112,75,43,21,10,7,11,29,74,135,181,191,168,128,79,36,11,2,0,0,0,0,0,0,1,6,16,30,40,41,36,31,27,25,26,29,32,26,16,9,7,12,22,33,37,33,22,10,4,3,4,3,2,3,8,15,19,17,9,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,9,40,103,170,198,180,142,104,69,38,17,7,6,11,35,87,155,206,214,184,134,82,39,13,3,1,0,0,0,0,0,1,5,13,24,36,49,61,66,62,51,37,27,19,12,6,3,5,15,34,54,66,64,44,20,6,1,1,0,1,2,5,11,14,11,5,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,7,32,88,148,169,150,118,91,66,42,22,9,5,11,37,92,161,210,216,186,137,87,45,18,5,2,1,0,0,0,0,1,3,8,18,36,63,90,104,96,71,41,20,9,4,2,1,5,15,36,60,80,81,58,26,7,1,0,0,0,1,2,5,6,5,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,5,24,67,114,127,107,86,74,68,56,37,19,9,13,40,96,162,205,210,182,135,88,48,22,10,6,3,1,0,0,0,0,1,4,12,30,59,88,103,94,65,33,12,4,1,0,1,3,11,26,46,66,71,52,24,7,1,0,0,0,0,1,1,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,15,44,74,81,67,55,57,66,67,53,33,17,17,42,95,154,190,194,168,124,77,43,24,19,18,12,5,1,0,0,0,0,2,6,17,35,54,65,60,40,19,6,2,1,0,0,2,6,16,31,46,50,37,17,5,1,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,27,46,48,39,33,39,51,58,54,43,29,23,40,83,132,162,165,142,100,58,32,26,35,38,27,11,3,0,0,0,0,0,2,6,13,22,30,30,22,11,5,2,2,1,0,1,5,15,32,44,43,29,13,4,1,1,1,1,0,0,0,0,1,2,3,4,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,20,32,31,22,18,22,30,36,40,42,39,34,40,65,98,122,127,109,73,40,26,34,54,63,45,19,5,1,0,0,0,0,1,2,5,9,15,22,22,15,8,6,5,2,1,1,6,20,41,53,47,29,12,4,2,2,2,1,0,0,0,0,1,4,8,11,10,7,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,5,14,21,18,11,9,10,13,16,23,33,44,49,48,50,60,75,83,74,50,30,28,46,72,81,58,26,7,2,0,0,0,0,0,1,2,6,15,27,33,26,17,13,10,5,2,1,6,19,38,48,40,24,11,6,5,4,2,1,0,0,0,1,3,10,20,27,26,18,9,4,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,7,11,9,5,3,4,5,6,11,22,41,58,57,42,32,35,42,42,32,27,38,60,81,84,61,30,12,4,1,0,0,0,0,0,2,6,19,39,52,46,32,24,18,10,4,1,3,10,21,26,21,13,9,11,14,12,6,2,1,0,0,1,6,17,34,47,44,31,18,9,4,2,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,4,4,2,2,3,4,4,6,15,34,54,54,35,17,12,15,18,20,29,51,72,80,73,53,33,18,8,2,0,0,0,0,0,2,8,24,51,73,71,56,44,33,19,7,2,1,3,7,8,7,6,10,22,31,28,16,6,2,1,2,4,10,23,40,52,50,39,26,15,7,2,1,0,0,0,1,1,3,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,3,3,2,3,5,6,6,7,11,24,39,39,24,9,4,4,6,11,28,55,75,73,57,41,30,21,11,4,1,0,0,0,1,3,9,26,56,86,94,83,68,49,26,9,2,0,1,1,2,2,4,13,32,48,45,28,14,8,6,7,12,20,29,36,41,40,37,30,19,9,3,1,0,1,1,3,3,5,3,3,4,3,2,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,2,3,7,9,8,8,10,15,21,20,12,4,1,1,2,6,18,39,56,54,40,27,21,16,10,5,2,1,1,2,5,10,17,31,57,89,103,95,75,48,23,7,2,0,0,0,0,1,4,15,36,53,52,38,28,24,20,19,27,38,39,33,27,27,31,31,22,10,3,1,1,2,4,7,7,7,5,5,5,4,2,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,3,7,8,8,9,11,11,10,8,4,1,0,0,0,2,8,18,27,28,21,14,10,9,8,7,5,3,3,8,18,32,44,53,69,90,97,82,56,31,12,3,1,0,0,0,0,2,7,20,41,56,58,55,56,56,48,40,44,52,46,31,21,22,30,32,25,14,7,4,3,5,10,13,11,8,5,4,4,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,3,5,6,6,9,11,10,6,4,2,1,0,0,0,1,2,5,8,9,7,6,4,5,7,10,9,6,10,23,46,74,94,99,98,98,85,58,31,13,4,1,0,0,0,0,1,4,12,31,56,74,81,85,93,95,79,58,49,48,40,27,23,27,33,35,30,24,21,16,10,9,15,19,15,8,4,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,5,6,5,4,5,8,11,11,9,6,4,2,1,0,0,0,0,1,1,2,2,2,2,3,8,13,13,11,21,47,85,125,151,151,134,109,73,38,14,4,1,0,0,0,0,0,2,7,21,47,81,107,118,123,129,128,105,68,42,31,26,27,36,44,48,48,46,47,49,41,23,12,14,17,14,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,7,9,9,8,8,11,15,18,18,18,14,8,3,1,0,0,0,0,0,0,0,0,1,3,8,13,14,15,31,66,114,161,189,187,156,109,59,23,6,1,0,0,0,0,0,1,3,10,29,64,108,142,158,160,161,156,127,77,37,20,21,36,58,73,79,78,74,76,78,64,35,14,9,10,9,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,7,11,14,17,19,23,30,36,41,43,36,21,8,2,0,0,0,0,0,0,0,0,0,2,6,11,12,16,33,70,120,170,199,193,152,92,40,13,3,0,0,0,0,0,0,1,3,11,33,72,121,162,181,185,184,175,140,85,42,28,32,52,81,105,119,117,104,93,85,65,35,13,5,4,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,6,12,21,31,38,48,60,65,68,68,55,32,12,3,1,0,0,0,0,0,0,0,0,2,5,10,12,14,27,59,107,157,183,171,124,65,23,6,1,0,0,0,0,0,0,1,3,11,33,73,121,160,180,187,188,175,139,93,63,56,60,77,105,131,147,141,115,88,69,49,26,10,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,2,4,9,18,35,56,70,84,93,86,75,67,52,29,12,4,2,1,0,0,0,0,0,0,0,1,5,10,13,12,18,40,81,125,143,124,81,37,11,2,0,0,0,0,0,0,0,1,3,12,34,72,116,147,165,178,182,167,136,109,101,101,102,110,124,136,138,124,95,66,49,37,22,10,4,1,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,2,1,0,1,1,3,7,14,27,53,86,111,122,115,91,64,45,31,17,7,5,5,3,1,0,0,0,0,0,0,2,6,12,15,12,11,22,49,79,87,68,39,16,4,1,0,0,0,0,0,0,0,1,3,11,31,69,111,139,157,174,183,168,144,134,139,142,135,127,117,104,90,74,54,39,36,33,24,12,5,2,0,0,0,0,0,0,0,0,0,0,1,2,5,8,8,5,2,1,1,2,3,6,13,27,57,99,135,144,127,93,57,30,14,6,4,5,6,4,2,0,0,0,0,0,1,4,11,19,21,15,8,10,22,35,37,27,13,5,1,0,0,0,0,0,0,0,0,1,2,8,24,58,102,137,159,179,187,172,151,146,153,155,142,117,86,58,40,28,21,19,24,27,21,11,4,1,0,0,0,0,0,0,0,0,0,0,1,3,8,12,12,7,3,1,1,2,2,3,7,17,40,80,119,135,125,96,59,26,8,2,2,3,4,3,1,0,0,0,0,0,2,8,21,33,31,19,8,4,7,11,11,7,3,1,0,0,0,0,0,0,0,0,0,0,1,4,14,41,82,122,153,178,186,171,149,137,137,137,124,94,57,29,13,7,5,7,11,14,11,6,2,0,0,0,0,0,0,0,0,0,0,0,1,3,6,10,10,6,2,1,1,1,1,1,2,7,21,47,79,101,103,85,52,22,6,1,1,1,2,1,0,0,0,0,0,1,3,14,34,50,45,24,9,3,2,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,1,2,8,24,54,92,135,173,189,178,156,131,115,108,100,76,43,19,6,2,1,2,3,4,4,2,1,0,0,0,0,0,0,0,0,0,0,0,0,1,3,5,5,3,1,0,0,0,0,0,1,2,8,23,44,63,68,56,33,13,3,1,0,0,0,0,0,0,0,0,0,1,4,15,38,57,50,26,9,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,4,13,34,72,127,180,205,201,182,151,115,92,78,60,36,16,6,2,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,1,3,10,21,32,35,27,15,5,1,0,0,0,0,1,1,1,1,1,1,1,4,12,29,43,37,19,6,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,4,10,29,71,136,196,225,228,215,184,138,94,67,48,29,14,5,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,8,12,12,9,4,2,0,0,0,0,1,2,2,3,3,2,2,2,3,6,14,20,17,9,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,6,16,39,84,150,210,239,244,236,211,164,110,72,48,28,13,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,2,1,0,0,0,0,1,2,3,5,7,8,6,4,2,2,2,4,6,5,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,12,30,60,106,166,219,244,250,245,225,184,129,83,53,29,12,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,5,10,18,22,17,9,4,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,2,2,2,6,19,46,82,128,180,222,243,250,248,233,197,141,85,46,22,8,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,6,16,33,43,35,18,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,9,12,11,9,8,12,27,56,94,137,180,212,231,242,245,234,199,138,74,32,12,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,4,11,28,54,69,57,31,12,6,4,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,12,27,38,38,31,23,22,34,60,95,135,167,185,200,217,227,220,184,121,58,20,7,5,6,4,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,2,3,6,15,31,56,85,100,84,48,21,10,6,4,2,0,0,0,0,0,0,0,0,0,1,1,2,2,4,10,24,51,79,89,77,55,41,43,62,94,130,150,150,151,167,184,183,151,95,42,14,7,10,12,9,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,7,20,45,75,105,131,139,115,68,29,12,6,3,1,0,0,0,0,0,0,0,1,2,5,8,9,10,12,19,35,69,114,143,138,107,73,55,60,85,117,132,120,104,106,122,129,111,72,34,15,12,16,17,11,5,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,5,17,46,89,131,159,175,173,140,85,37,12,4,2,1,0,0,0,0,0,1,2,5,10,19,28,30,26,27,33,43,73,126,175,188,162,115,76,60,70,92,104,91,67,57,68,85,87,69,44,28,23,22,18,10,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,9,32,77,131,172,191,195,183,148,95,43,14,3,1,0,0,0,0,0,1,3,8,16,29,46,60,59,47,43,50,57,77,124,182,214,203,160,113,83,74,76,76,64,44,33,44,71,96,100,84,62,43,29,17,7,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,14,47,102,156,184,190,186,172,141,93,44,14,3,0,0,0,0,1,2,6,11,21,35,54,73,83,73,54,50,63,77,92,129,183,222,226,199,161,132,111,92,76,60,44,38,54,90,131,152,141,107,67,34,14,5,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,15,49,103,151,169,169,167,161,134,87,40,12,2,0,0,0,1,3,8,18,30,43,57,72,81,78,59,41,42,66,95,117,147,190,225,236,225,205,184,161,134,111,92,77,74,93,133,175,198,186,140,80,34,11,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,11,37,79,118,137,145,155,160,139,90,40,12,3,0,0,0,2,6,18,35,52,62,66,69,67,54,36,24,31,60,102,138,169,199,222,235,236,230,219,200,178,162,150,138,137,154,184,213,224,202,145,77,29,8,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,7,24,54,88,112,131,149,158,140,94,45,17,5,2,0,1,2,9,24,46,63,63,54,48,42,32,22,20,31,57,101,148,182,200,213,227,237,241,238,227,215,207,203,200,200,210,225,237,234,201,136,68,24,7,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,5,20,50,86,113,130,141,142,126,91,53,28,13,5,3,2,4,11,28,51,63,54,38,31,29,26,25,34,50,73,111,157,186,195,203,219,234,243,245,243,237,235,235,236,237,241,246,247,236,197,131,67,26,7,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,23,58,98,123,131,130,126,116,98,75,51,30,18,12,8,8,17,39,66,76,60,41,39,45,50,56,72,95,118,145,174,188,189,199,217,232,242,248,250,249,248,249,250,251,252,252,249,233,193,134,76,33,10,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,4,10,27,60,94,111,114,115,120,127,127,115,91,67,51,40,26,19,30,60,93,101,79,61,67,85,99,112,133,158,176,188,194,192,192,206,223,235,244,250,253,253,253,254,254,254,254,253,246,225,186,135,82,38,12,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,2,0,0,0,0,0,0,0,0,0,0,0,0,1,4,7,11,16,29,49,66,73,80,98,123,146,161,160,144,123,106,85,57,39,47,81,119,127,106,92,102,125,148,170,193,212,222,221,213,204,207,222,235,243,248,252,254,255,255,254,254,253,252,249,238,212,170,121,72,32,9,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,2,1,0,0,0,0,0,0,0,0,0,0,1,2,6,12,18,24,28,32,34,37,52,86,127,161,185,196,192,179,160,131,97,72,73,103,143,158,148,139,145,162,185,210,230,241,244,241,232,225,228,239,247,250,252,253,254,254,254,252,248,245,242,235,219,188,142,93,49,20,5,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,4,3,2,1,0,0,0,0,0,0,0,0,0,0,1,2,6,12,20,26,27,23,20,25,45,84,130,170,200,218,222,214,196,168,140,120,116,138,173,195,196,192,194,203,217,233,245,250,251,249,246,243,245,249,253,253,253,254,254,253,249,241,231,224,217,205,185,152,106,60,27,9,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,7,10,10,7,4,1,0,0,0,0,0,0,0,0,0,0,0,1,2,5,11,18,25,27,26,28,40,61,94,135,176,208,227,232,225,210,193,179,172,171,184,207,223,228,229,231,234,239,245,249,250,251,251,251,251,252,254,254,254,254,253,253,249,238,218,198,185,175,160,139,112,73,36,12,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,4,8,17,24,22,13,5,1,0,0,0,0,0,0,0,0,0,0,0,1,5,11,20,29,38,44,50,59,75,96,119,146,175,202,219,224,218,209,205,208,212,217,223,232,237,238,241,246,248,250,250,249,249,249,251,252,254,254,255,255,255,254,253,249,239,217,183,151,133,124,111,97,79,50,21,6,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,3,6,10,16,28,35,29,15,5,1,1,0,0,0,0,0,0,0,0,0,1,4,12,29,52,72,85,95,103,112,124,138,150,155,162,178,195,203,200,197,206,222,234,240,242,243,241,240,244,250,253,253,252,251,250,251,252,253,254,255,255,255,255,254,251,242,222,187,142,102,80,72,67,62,52,32,13,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,7,15,21,23,28,31,24,11,4,2,2,3,2,1,1,0,0,0,0,0,1,6,21,53,93,125,143,155,165,170,174,178,175,159,145,150,168,178,175,179,199,225,241,247,247,246,245,244,247,252,254,254,254,253,253,253,253,254,255,255,255,255,255,254,248,231,199,154,104,62,40,32,31,32,28,17,7,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,5,6,11,21,28,24,19,16,11,6,4,6,9,9,8,5,2,1,0,0,0,0,1,7,25,61,107,142,163,182,199,207,208,208,195,166,139,135,147,150,144,153,185,220,241,248,248,249,249,249,251,253,255,255,255,254,254,255,255,255,255,255,255,254,254,253,246,224,182,130,80,43,22,13,11,13,12,7,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,4,9,12,15,20,24,18,10,6,4,3,8,16,22,21,17,11,5,1,0,0,0,1,3,9,24,52,85,112,137,172,203,218,224,225,213,183,152,135,131,121,111,126,167,210,237,247,249,249,248,247,249,252,254,255,255,255,255,255,255,255,255,255,254,254,254,253,247,225,184,131,82,44,20,8,5,4,4,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,15,23,24,21,16,10,5,3,3,6,16,30,37,33,26,17,9,4,1,1,1,3,8,16,27,42,58,77,112,164,206,225,233,235,224,200,170,141,116,95,86,106,150,193,223,239,245,242,235,231,237,246,252,254,255,255,255,255,255,255,255,254,254,253,253,253,249,235,203,157,105,58,25,9,4,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,8,23,37,40,29,15,6,3,3,4,9,24,42,47,40,32,25,18,11,6,3,3,8,18,28,36,44,55,76,119,177,219,236,241,239,225,202,175,141,110,87,79,98,134,167,194,216,226,218,203,198,213,235,249,253,255,255,255,255,254,253,252,252,252,252,251,251,251,245,226,190,136,76,32,11,6,5,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,8,25,45,49,34,15,4,2,2,4,10,24,41,45,40,39,41,41,33,21,10,6,13,26,38,47,62,84,113,156,203,235,246,246,238,219,196,170,141,117,99,84,87,106,126,150,176,188,176,155,154,182,218,241,251,254,254,254,253,250,244,240,242,246,248,248,249,251,250,240,212,161,96,45,19,11,7,4,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,19,36,41,28,12,3,1,1,3,7,17,28,34,37,48,68,83,77,54,29,15,17,28,42,62,97,136,170,202,230,246,250,246,233,214,195,174,151,135,118,90,68,65,75,96,123,136,124,105,109,143,188,223,243,251,253,251,247,237,222,214,220,233,242,245,247,250,250,243,220,176,117,62,30,17,11,7,5,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,9,18,22,15,6,2,0,0,1,3,9,17,25,33,52,89,124,132,106,66,37,30,38,57,92,142,188,218,235,246,249,245,235,221,207,199,191,176,162,137,92,50,31,33,50,72,85,78,65,70,99,145,192,228,245,247,241,232,215,191,180,194,217,234,243,247,249,247,237,212,171,121,72,37,21,15,12,10,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,6,8,6,3,1,0,0,0,2,7,15,23,30,49,92,144,171,157,117,80,66,74,98,140,188,225,242,249,249,241,227,211,198,196,205,212,208,192,152,91,39,15,11,20,34,44,43,37,39,59,100,157,208,233,234,222,207,188,166,162,183,211,232,243,247,247,243,225,190,145,101,64,35,19,14,13,12,8,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,3,2,1,0,0,0,0,2,8,17,25,31,47,86,142,182,185,160,133,124,134,158,191,224,244,251,251,242,222,193,172,170,187,212,230,231,210,160,91,37,11,4,8,15,22,24,24,26,39,76,135,191,217,215,198,180,164,155,165,192,217,234,244,245,243,234,208,160,107,68,44,26,14,9,9,9,6,2,1,0,0,0,0,0,0,0,0,0,0,1,2,2,3,2,2,1,1,1,0,0,0,0,0,2,7,16,24,31,47,83,132,173,184,176,169,174,189,207,228,243,251,252,246,229,195,154,133,148,185,221,240,239,214,160,94,41,14,4,5,10,17,23,27,32,46,83,139,185,203,196,180,163,151,153,175,204,223,235,242,241,233,217,183,129,75,41,25,16,9,5,5,4,3,1,0,0,0,0,0,0,0,0,0,1,2,3,8,9,10,10,8,4,1,0,0,0,0,0,0,1,4,11,18,27,46,82,126,158,167,165,174,195,217,233,244,251,253,250,238,212,171,128,113,140,187,225,240,235,207,155,95,47,18,6,4,9,17,27,39,52,73,112,158,186,189,180,172,163,153,157,179,207,223,231,236,231,214,189,153,105,58,27,14,8,5,3,3,2,1,0,0,0,0,0,0,0,0,0,1,3,6,8,19,22,27,31,26,15,5,1,0,0,0,0,0,1,2,5,12,24,47,84,122,142,144,146,162,192,222,241,250,253,252,246,227,195,154,120,116,146,190,221,231,225,199,152,98,51,20,6,3,6,14,28,48,71,99,134,166,176,168,161,164,164,157,157,176,200,213,216,217,209,184,149,117,87,56,29,12,4,2,2,2,2,1,0,0,0,0,0,0,1,1,2,3,5,10,15,29,39,55,67,61,37,14,3,1,0,0,0,0,0,1,3,10,26,54,91,120,128,126,132,153,185,218,241,251,254,252,243,222,187,147,121,125,158,195,218,223,216,195,158,109,59,24,8,4,7,15,33,60,89,113,133,148,149,139,132,139,143,138,137,154,177,189,187,180,167,138,102,79,71,60,39,17,5,1,1,2,2,1,0,0,0,0,0,1,2,4,4,5,8,13,21,35,52,80,106,102,66,29,9,2,0,0,0,0,1,2,4,12,31,63,99,121,123,119,128,152,185,217,240,251,254,253,245,226,194,154,123,126,160,199,220,224,218,203,176,132,79,39,20,16,21,34,59,91,115,123,121,118,114,105,98,101,102,95,95,111,137,152,147,130,110,85,58,47,55,60,45,22,7,2,1,1,1,0,0,0,0,0,1,2,5,8,9,10,11,16,24,41,62,97,131,133,95,47,17,5,1,1,2,2,2,4,7,15,32,61,95,119,124,122,133,161,195,224,243,252,254,254,249,237,212,170,126,115,145,189,218,229,229,222,204,166,115,73,53,50,59,77,103,131,142,130,110,95,87,81,75,72,66,56,53,68,92,109,106,83,59,40,26,25,40,52,44,23,8,2,0,0,0,0,0,0,0,0,2,6,14,21,23,20,19,21,29,51,73,105,137,143,110,62,27,10,5,6,8,8,7,7,8,13,25,47,79,110,128,136,151,181,212,235,248,253,255,254,253,246,227,184,130,105,126,168,201,220,231,236,228,202,161,123,105,106,119,133,147,158,153,128,97,77,68,69,71,69,59,44,36,46,65,78,74,53,30,16,10,13,27,39,35,20,8,2,0,0,0,0,0,0,1,2,6,17,36,53,55,47,36,31,37,57,74,93,115,125,108,73,42,22,14,16,22,25,22,16,11,10,16,33,64,103,137,160,180,205,228,243,251,254,255,255,254,249,231,189,134,103,112,138,164,191,216,233,238,226,197,168,157,164,174,175,169,162,145,112,77,55,50,58,75,89,84,63,48,54,69,77,67,44,21,8,4,7,15,24,22,13,5,2,0,0,0,0,0,1,4,8,16,37,69,95,97,80,59,44,44,56,62,64,74,89,94,84,63,39,25,28,40,48,45,34,22,15,19,38,72,116,155,181,199,216,230,241,249,253,255,255,253,246,224,180,128,100,97,105,122,152,188,216,231,230,215,198,194,197,192,175,156,140,119,86,54,37,39,58,93,127,132,108,86,85,95,95,76,44,18,5,2,3,6,10,10,6,2,1,0,0,0,0,1,3,10,19,31,54,87,110,108,89,66,50,48,54,49,39,39,54,74,85,75,51,33,32,46,62,68,60,47,39,47,73,112,149,172,181,188,201,215,230,243,251,254,254,249,234,202,156,115,94,87,86,97,125,160,189,207,214,214,213,213,202,173,136,111,100,88,66,46,42,56,88,134,175,186,165,138,123,117,106,79,42,15,4,1,1,2,3,3,2,1,0,0,0,0,0,1,6,16,29,43,60,79,87,79,64,52,46,50,51,39,24,20,31,52,70,70,54,38,34,44,63,80,88,87,86,99,128,161,181,179,164,156,166,190,217,238,250,254,252,241,214,170,126,102,93,87,81,86,107,135,157,169,181,197,212,214,190,140,90,63,61,67,63,60,72,103,144,186,217,226,212,186,156,126,98,68,35,12,3,0,0,0,0,0,0,0,0,0,0,0,0,1,6,16,31,44,54,59,54,41,32,31,38,49,41,27,14,10,16,30,47,57,57,52,47,52,67,91,115,133,143,153,170,183,187,176,154,134,139,171,209,237,250,253,249,230,190,138,101,89,84,74,64,66,85,112,127,132,147,172,196,198,166,110,59,35,39,59,76,90,117,158,198,226,242,244,235,214,175,124,80,48,23,8,2,0,0,0,0,0,0,0,0,0,0,1,1,2,5,13,25,34,37,36,28,17,13,17,30,43,25,15,7,4,7,15,29,49,65,70,68,69,81,103,135,166,183,185,176,166,165,170,164,148,145,173,212,239,250,252,245,219,169,117,83,67,55,43,35,40,65,95,109,111,124,150,171,166,129,81,42,23,31,59,94,127,163,201,230,245,251,250,243,225,184,121,63,29,12,4,1,0,0,0,0,0,0,0,0,0,0,1,2,3,8,17,25,28,25,19,12,6,5,9,19,27,10,5,2,1,2,7,18,39,62,74,77,81,92,110,139,175,195,188,158,129,129,159,183,184,182,198,223,243,251,251,242,210,156,101,64,41,25,16,14,27,60,94,106,103,108,124,134,120,85,51,28,18,26,58,107,157,197,226,243,251,253,252,247,232,193,126,59,21,6,2,0,0,0,0,0,0,0,0,0,0,0,1,2,7,17,31,41,41,31,17,7,2,2,4,9,11,2,1,0,0,1,3,10,25,44,58,64,74,89,106,129,162,181,168,132,100,104,148,195,216,219,225,235,244,248,248,237,204,146,86,44,20,9,5,8,26,63,97,104,93,88,92,89,71,44,26,17,17,29,61,116,175,214,234,243,249,253,253,250,239,203,137,66,23,7,2,1,0,0,0,0,0,0,1,1,1,1,1,3,10,27,49,64,68,53,27,8,2,1,2,3,3,0,0,0,0,1,2,5,12,22,31,38,50,68,86,107,135,150,135,107,89,100,147,200,228,235,235,234,233,234,232,220,188,131,70,28,9,3,2,8,25,56,82,84,73,68,66,56,36,19,11,13,25,45,79,130,183,216,230,237,244,250,253,251,241,208,145,73,26,9,3,1,0,0,0,0,0,1,2,3,2,1,1,3,13,32,56,77,87,72,37,12,2,0,0,1,1,0,0,0,0,0,1,3,5,8,12,16,24,38,53,74,103,118,108,92,88,105,146,190,218,230,229,219,206,196,188,176,149,103,53,19,5,1,2,8,22,43,56,53,48,50,51,39,21,8,5,14,36,71,110,153,190,210,220,227,237,246,250,247,234,200,138,70,26,9,4,1,0,0,0,0,1,2,4,5,4,2,1,3,12,28,47,67,81,70,38,12,2,0,0,0,0,0,0,0,0,0,1,2,2,3,4,5,8,15,25,44,76,103,107,99,94,103,130,162,191,211,214,193,162,137,122,111,93,65,35,13,4,2,4,11,23,36,39,32,28,32,36,28,14,5,4,14,41,89,141,180,202,211,217,225,234,243,246,237,213,172,113,56,21,7,2,1,1,1,1,1,1,4,7,7,5,2,1,2,7,17,30,44,55,48,26,9,2,0,0,0,0,0,0,0,0,0,1,1,1,2,2,2,3,5,10,26,58,96,119,117,104,99,110,133,164,187,183,152,110,79,65,57,48,37,24,13,7,7,11,19,30,38,35,25,17,17,19,16,10,7,6,12,38,91,155,200,219,224,228,233,240,244,241,220,181,129,78,38,14,5,1,1,1,2,2,2,4,9,14,14,8,3,1,1,3,7,14,22,27,23,13,4,1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,2,3,5,14,39,77,108,114,105,99,105,124,147,154,134,97,60,39,32,30,31,33,32,26,21,22,28,36,42,42,34,22,12,8,7,8,10,14,13,13,33,84,150,201,225,234,240,244,247,248,237,205,152,96,57,33,17,6,1,1,2,5,5,5,9,21,34,34,21,8,3,1,1,2,4,8,9,8,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,3,7,20,45,69,80,85,94,107,122,128,112,80,47,25,16,16,22,37,54,61,58,52,51,54,56,53,43,29,16,8,4,3,5,12,19,18,15,27,67,126,177,207,225,239,248,251,249,235,196,138,87,65,53,32,12,3,1,3,6,8,10,20,44,68,67,43,19,8,4,2,2,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,1,2,7,18,30,42,59,81,100,107,97,70,39,18,8,5,8,21,47,77,92,91,85,81,77,68,53,36,20,10,4,2,1,3,9,15,15,12,18,45,89,133,167,196,223,242,250,249,234,197,144,104,94,85,54,21,5,1,2,5,8,14,33,68,99,96,62,32,18,13,9,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,3,6,11,21,42,66,81,80,61,36,16,6,2,2,5,19,46,77,94,96,94,93,86,70,48,28,13,5,2,1,0,1,4,7,7,7,12,27,54,86,116,150,191,225,244,248,238,209,168,136,126,110,68,27,6,1,1,3,6,14,36,74,104,99,66,42,35,31,24,15,8,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,5,6,8,17,35,52,58,49,31,15,6,3,3,3,5,13,32,55,69,72,75,81,79,63,40,21,9,3,1,0,0,0,1,2,3,4,9,18,32,50,70,101,146,192,224,239,241,227,200,173,152,121,73,29,8,2,1,2,3,10,27,57,80,76,56,48,53,53,42,26,12,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,5,9,11,14,24,39,50,46,31,15,6,5,7,10,12,11,11,18,32,42,46,50,58,57,45,28,15,7,2,0,0,0,0,0,1,2,3,6,12,19,28,40,62,99,143,183,215,235,238,227,205,176,132,78,34,13,7,5,3,2,5,15,32,45,45,39,47,63,66,53,33,14,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,5,11,15,23,36,53,64,56,34,14,7,9,16,24,29,26,17,14,18,23,27,31,37,35,25,15,8,4,1,0,0,0,0,1,2,2,2,4,7,11,18,27,40,59,88,128,177,219,240,241,228,199,150,93,49,27,20,15,8,4,3,6,14,20,21,25,40,59,66,54,33,14,4,1,0,0,0,0,0,0,0,0]"),Bf=P(2.18,1,-.95).applyAxisAngle(je,qt).normalize(),H0=P(-3.92,2.849,-7.83),vv=jt(H0);function Of(s,e,t){const n=t+.192*s-.096*e,i=.39+.35*Math.sin(n*.478)+.21*Math.sin(n*1.073+.84)+.27*Math.sin(.186*n+.011*e-1.06);return be.smoothstep(i,.055,1.15)}function zf(s){const{x:e,z:t}=vv,n=Of(e,t,s-.21),i=n*(.18+.24*Math.sin(s*6.13)+.123*Math.sin(s*4.74+.66));return{w:n,swing:i}}const co=`
float gust(vec2 p,float t){
 float s=t+.192*p.x-.096*p.y;
 float pulse=.39+.35*sin(s*.478)+.21*sin(s*1.073+.84)+.27*sin(.186*s+.011*p.y-1.06);
 return smoothstep(.055,1.15,pulse);
}`;function xv(s,e,t=Bf){const n=(s.x+7.25*e-s.y*t.x/Math.max(.097,t.y))*96/2750+92,i=(s.z-3.76*e-s.y*t.z/Math.max(.097,t.y))*96/2750+26,r=Math.floor(n),o=Math.floor(i),a=(u,h)=>gv[(u%96+96)%96+96*((h%96+96)%96)],c=be.lerp,l=c(c(a(r,o),a(r+1,o),n-r),c(a(r,o+1),a(r+1,o+1),n-r),i-o)/255;return 1-.824*be.smoothstep(l,.025,.925)}const Hf=`
uniform sampler2D uStrata;
vec2 deckUV(vec2 p){
 return vec2(92.5,26.5)/96.+(p+vec2(7.25,-3.76)*uTime)/2750.;
}
float cloudShadow(vec3 p){
 vec2 uv=deckUV(p.xz-uSun.xz*(p.y/max(.097,uSun.y)));
 return 1.-.824*smoothstep(.025,.925,textureLod(uStrata,uv,4.8).r);
}`;function _v(s,e){const t=[[ei(P(-4.15,2.86,0)),Yt,2.24,12.75],[ei(P(-7.4,2.71,0)),Yt,1.96,2.84],[jt(P(-4.3,3,0)),qt,2.85,11.7],[jt(P(-8.4,3,0)),qt,3.9,4.21],[Dt(830).p,Yt,2,17]];for(let[f,d,g,v,m]of z0)t.push([ei(P(f,Ei(f,d)+5.1,d)),Yt+m,g*.5+.66,v*.5+.63]);const n=Array.from({length:10},()=>new Et),i=n.map(()=>new Et),r=4200,o=Ut(1771),a=new Tf,c=new Sn(1,1);a.index=c.index,a.attributes={...c.attributes};const l=new Float32Array(r*4);for(let f=0;f<l.length;f++)l[f]=o();a.setAttribute("seed",new $o(l,4));const u=new fn({uniforms:{...e,cover:{value:n},dims:{value:i},dryCab:{value:new Ye}},transparent:!0,depthWrite:!1,side:2,vertexShader:`uniform float uTime,uTravel;uniform mat4 dryCab;uniform vec4 cover[10],dims[10],uDay,uStorm,uDrip;
 attribute vec4 seed; varying vec2 q;varying vec2 opacity;
 ${co}
 void main(){
 float k=uStorm.w,s=uTime*(1.+.35*seed.w),fall=mix(9.,.95,k);
 vec3 wind=vec3(-.74,-fall,.42);
 vec3 p=mod(seed.xyz*vec3(27.,14.,27.)+s*wind-cameraPosition+vec3(13.5,5.,13.5),vec3(27.,14.,27.))+cameraPosition-vec3(13.5,5.,13.5);
 p.x+=k*.38*sin(3.*s+seed.z*98.);
 float g=gust(p.xz,uTime);
 p.xz+=vec2(-.49,.26)*g;
 vec3 body=(dryCab*vec4(p,1.)).xyz;
 bool hide=abs(body.x)<1.485&&abs(body.z)<7.86&&body.y<2.94;
 if(uTravel-body.z>527.7&&uTravel-body.z<576.3&&abs(body.x)<3.9&&body.y<5.)hide=true;
 bool drip=seed.w<.043&&uDrip.x>.06&&cover[0].w>.0;
 for(int i=0;i<10;i++){
 vec4 a=cover[i],b=dims[i];if(a.w<0.)break;
 vec3 d=p-a.xyz;
 if(i==0&&drip){p=a.xyz+vec3(b.x*a.w, -2.92*fract(s*(1.504+seed.x)+seed.y),-b.y*a.w)+vec3(b.y,0.,b.x)*(seed.z-.5)*2.*b.z;continue;}
 if(d.y<.12&&abs(dot(d.xz,vec2(b.x,-b.y)))<a.w&&abs(dot(d.xz,b.yx))<b.z)hide=true;
 }
 if(hide||(!drip&&seed.x>max(uStorm.z,k)*.91+.09)||(!drip&&max(uStorm.z,k)<.005)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec4 v=viewMatrix*vec4(p,1.);
 float range=length(v.xyz);
 float width=(.005+.00062*range+.003*seed.y);
 vec2 slant=normalize((mat3(viewMatrix)*wind).xy+vec2(.0,.001));
 v.xy+=slant*position.y*(drip?.066:mix(.068+.18*seed.z,.023,k))+vec2(-slant.y,slant.x)*position.x*mix(width,.024,k);
 opacity=vec2(smoothstep(.39,1.61,range)*(1.-smoothstep(7.,13.,range))*(drip?uDrip.x*.41:mix(.11+.17*seed.z,.8,k)*smoothstep(.006,.13,max(k,uStorm.z))),k);
 q=uv*2.-1.;gl_Position=projectionMatrix*v;
 }`,fragmentShader:`varying vec2 opacity,q;uniform vec4 uDay;void main(){
 gl_FragColor=vec4(vec3(.69,.79,.92)*(.14+.779*uDay.z+.26*opacity.y),opacity.x*(1.-smoothstep(.14,1.25,dot(q,q))));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});u.forceSinglePass=!0;const h=new it(a,u);return h.frustumCulled=!1,h.renderOrder=3,s.add(h),{roofs:t,draw(f,d){if(h.visible=Math.max(e.uStorm.value.z,e.uStorm.value.w,e.uDrip.value.x)>.008,!h.visible)return;u.uniforms.dryCab.value.copy(d.matrixWorld).invert(),a.instanceCount=[1420,2860,r][e.uTier.value];const g=t.filter(v=>v[0].distanceToSquared(f)<(21+v[3])**2).sort((v,m)=>v[0].distanceToSquared(f)-m[0].distanceToSquared(f));n.forEach((v,m)=>{if(!g[m]){v.w=-1;return}const[p,y,x,_]=g[m];v.set(p.x,p.y,p.z,x),i[m].set(Math.cos(y),Math.sin(y),_,0)})}}}const Uc=[{label:"夏 · 青枫",title:"盛夏的云与风",sun:16772552,power:6.7,elevation:1,air:15073254,wind:1,snow:1.1},{label:"春 · 樱花",title:"樱花开往的方向",sun:16773076,power:6.1,elevation:.94,air:16773095,wind:.83,snow:.58},{label:"秋 · 红叶",title:"山间红叶",sun:16764817,power:6.6,elevation:.736,air:16772313,wind:1.18,snow:.86},{label:"冬 · 初雪",title:"第一场雪",sun:16771278,power:4.15,elevation:.68,air:13361151,wind:.61,snow:.36}],Ql=Uc.map(s=>{const e=Bf.clone();return e.y*=s.elevation,e.normalize()}),yv=()=>({mm:35,focus:8,blur:.12,ev:0,ratio:1.5});function Gf(s){return s>1?[1920,Math.round(1920/s)]:[Math.round(1920*s),1920]}const fc=["晴","阴","雾","小雨","大雨","雷阵雨","雪","自动"],Mv=["清晨","正午","午后","日落","蓝调","深夜"],bv=["春晨薄雾","盛夏午后","夏日阵雨","深秋晚霞","冬夜飘雪"],Hs=s=>{const e=[7.12,6.46,5.38,4.92][s];return[12-e+.28,12,15,12+e-.28,12+e+.42,22.5]};function Uo(s){let e=Math.floor(qn(s*60+1e-5,1440));return[Math.floor(e/60),e%60].map(t=>String(t).padStart(2,"0")).join(":")}const lh=[[0,0,0,0],[.81,.135,0,0],[.74,.94,0,0],[.88,.225,.29,0],[.98,.51,.87,0],[1,.62,1,0],[.91,.436,0,1]];class dc{hour=15;rate=0;weather=0;cover=0;fog=0;rain=0;snow=0;wet=0;glass=0;age=0;flash=0;lightning=!0;quietThunder=!1;set(e,t,n=!1){if(this.weather=e,this.age=0,this.flash=0,n){const[i,r,o,a]=lh[e===7?0:e];this.cover=i,this.fog=r,this.rain=o,this.snow=a,this.wet=o,this.glass=o}}preset(e){const t=[1,0,0,2,3][e];return this.hour=Hs(t)[[0,2,2,3,5][e]],this.rate=0,this.set([2,0,4,0,6][e],t,!0),t}step(e,t,n=0){this.hour=qn(this.hour+e*this.rate/3600,24),this.age+=e;const i=t===3?[0,1,6,6,1,2,0]:[0,1,3,4,5,4,3,1,2,0],r=i[Math.floor(this.age/63)%i.length],o=this.weather===7?r:this.weather,[a,c,l,u]=lh[o],h=(d,g,v)=>be.lerp(d,g,1-Math.exp(-e/v));this.cover=h(this.cover,a,5),this.fog=h(this.fog,c,9),this.rain=h(this.rain,l*be.smoothstep(this.cover,.32,.75),3.2),this.snow=h(this.snow,u,5),this.wet=h(this.wet,Math.min(1,this.rain*1.94+this.snow*.16),this.rain>.06?9:96),this.glass=h(this.glass,this.rain*(1-n),n>.2?35:this.rain>.04?2.6:23);const f=qn(this.age-12,39);return this.flash=o===5&&this.lightning?.28*Math.exp(-f*4.3)*this.rain:0,o===5&&f>=2.5&&f<2.5+e}frame(e){const{hour:t,cover:n,rain:i,snow:r,wet:o,glass:a,flash:c}=this,l=be.smoothstep(t,Hs(e)[0]-.05,Hs(e)[0]+1.95)*(1-be.smoothstep(t,12,16));return{hour:t,cover:n*(1-.53*l*this.fog),fog:this.fog*(1-.88*l),rain:i,snow:r,wet:o,glass:a,flash:c}}}const Vf=new dc().frame(0);function Wf(s,e){const t=s.hour,n=Hs(e)[3]+.28-12,i=Math.sin((n-Math.abs(t-12))*Math.PI/12),r=be.smoothstep(i,-.16,.245),o=Ql[e].clone().applyAxisAngle(je,(15-t)*Math.PI/12);o.y=Ql[e].y*i/Math.sin((n-3)*Math.PI/12),o.normalize();const a=Math.exp(-Math.pow((i-.012)/.17,2))*(1-.68*s.cover),c=be.smoothstep(i,.003,.33)*(1-.96*s.cover),l=1-be.smoothstep(i,-.19,.002),u=1-be.smoothstep(i,-.092,.115),h=be.clamp(r*(1-.49*s.cover)+.044*l*(1-.55*s.cover)+.095*a+s.flash,0,1.24);return{sun:o,day:r,dusk:a,power:c,night:l,lamp:u,visibility:h,height:i}}const Fc=`
uniform vec4 uDay,uStorm,uDrip;
uniform vec3 uMist;
vec3 airShade(vec3 rgb,vec3 p,float f,float height){
 float glow=uDay.y*(.32+.68*max(0.,dot(normalize(p-cameraPosition),uSun)));
 vec3 cold=mix(vec3(.63,.86,1.23),vec3(1.),uDay.x);
 vec3 col=mix(rgb,vec3(dot(rgb,vec3(.24,.66,.1)))*vec3(.87,.99,1.09),uStorm.x*.34)*cold*max(.012,uDay.z);
 col+=rgb*vec3(.69,.244,.094)*glow*(.66+.64*height);
 float haze=(1.-exp(-max(.0,f-4.)*(.018*uStorm.y+.003*uStorm.x)))*(.99-.35*height);
 return mix(col,uMist,clamp(haze,0.,.995));
}
`;function Sv(s){const e=new fn({name:"盛夏",depthWrite:!1,side:1,uniforms:s,vertexShader:`
 varying vec3 vRay;
 void main(){
   vRay=position;
   vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   gl_Position=clip.xyww;
 }`,fragmentShader:`
 varying vec3 vRay;
 uniform sampler2D uNyudo;
 uniform float uTime,uTier,uSeason;
 uniform vec3 uSun;
 ${Hf}
${Fc}
 void main(){
   vec3 dir=normalize(vRay);
   float h=max(.0,dir.y);
   float forward=max(0.,dot(dir,uSun));
   float halo=pow(forward,6.);
   vec3 horizon=mix(vec3(.345,.558,.836),vec3(.483,.692,.907),halo);
   vec3 sky=mix(vec3(.043,.179,.495),horizon,exp(-7.02*h));
   sky+=vec3(.019,.088,.182)*exp(-9.*(h-.21)*(h-.21))+
        vec3(.197,.203,.181)*halo+vec3(.90,.784,.546)*pow(forward,92.);
   vec2 slope=dir.xz/max(.04,h);
   float plane=1.-smoothstep(.43,.59,h);
   if(uTier>.5 && h>.06){
     vec2 p=(slope*6100.+cameraPosition.xz+vec2(19.,-5.)*uTime)/8620.;
     float w=texture2D(uStrata,p*vec2(.37,1.61)).b;
     float high=smoothstep(.09,.41,h)*smoothstep(.445,.822,w);
     sky=mix(sky,vec3(1.,1.25,1.44),.089*high);
   }
   // Distant buoyant towers. Never interpolate across the atan branch.
   if(h<.565){
     // Bound differential drift so the eye stays inside the cylindrical belt.
     vec2 xz=dir.xz+(cameraPosition.xz-vec2(118.,-170.))/5550.+
          vec2(.092*sin(.00991*uTime),-.083*sin(.00531*uTime));
     float az=atan(xz.x,xz.y)*.159154943+.488+.000143*uTime;
     float climb=(h+cameraPosition.y/5550.)/length(xz);
     vec2 uv=vec2(az,climb*1.635);
     vec2 warp=vec2(0.);
     if(uTier>.5){
       vec2 f=texture2D(uStrata,uv*vec2(3.,.43)+uTime*vec2(-.00035,.00082)).gb;
       warp=(f-.5)*vec2(.00175,.017);
       if(uTier>1.5)warp+=(texture2D(uStrata,uv*vec2(11.,1.62)-vec2(.0008,.001)*uTime).gb-.5)*vec2(.00094,.0076);
     }
     uv+=warp;
     uv.y=clamp(uv.y,.002,.996);
     vec2 dx=dFdx(uv),dy=dFdy(uv);
     dx.x-=round(dx.x);dy.x-=round(dy.x);
     vec3 cloud=textureGrad(uNyudo,uv,dx*.883,dy*.883).rgb;
     float optical=clamp(cloud.g,0.,1.);
     float illum=cloud.r/max(.03,optical);
     float rim=cloud.b/max(.03,optical);
     vec3 base=mix(vec3(.251,.351,.51),vec3(.452,.589,.768),smoothstep(.13,.42,h));
     vec3 top=base+vec3(1.24,1.184,1.08)*(pow(max(0.,illum),2.)+rim*.07)*(.54+.62*smoothstep(.127,.37,h));
     top+=vec3(.132,.14,.141)*pow(max(0.,illum),6.);
     sky=mix(sky,top,optical*plane*smoothstep(.016,.125,h));
   }
   // Lower cumulus fragments, sampled using the exact same intersection
   // that provides direct sunlight for this point on the ground.
   vec2 mid=deckUV(cameraPosition.xz+slope*(980.-cameraPosition.y)-980.*uSun.xz/max(.097,uSun.y));
   vec3 layer=texture2D(uStrata,mid).rgb;
   float alpha=smoothstep(.155,.494,h)*smoothstep(.16,1.,layer.r);
   sky=mix(sky,vec3(.31,.43,.61)+vec3(1.36,1.28,1.16)*layer.g,.768*alpha);
   if(uTier>.5&&h<.156){
     vec2 drift=(dir.xz*820.+cameraPosition.xz+vec2(1.62,-.82)*uTime)/766.;
     float strip=texture2D(uStrata,drift+vec2(.18,5.)*h).b;
     sky=mix(sky,vec3(.807,.933,1.013),.46*smoothstep(.395,.776,strip)*(1.-smoothstep(.028,.149,h)));
   }
   if(uSeason==1.)sky=mix(sky,vec3(.831,.903,1.04),.134);
   if(uSeason==2.)sky+=vec3(.132,.051,.003)*exp(-4.7*h);
   if(uSeason==3.)sky=mix(sky,vec3(.537,.632,.762),.523);
   float haze=exp(-4.83*h);
   float bank=texture2D(uStrata,dir.xz/(.24+h)*.305+vec2(.001,-.00039)*uTime).g;
   vec3 overcast=vec3(.264,.322,.397)*(.62+haze+bank*.46)+sky*.126;
   sky=mix(sky,overcast,uStorm.x);
   float rim=pow(forward,4.);
   float moon=max(0.,dot(-uSun,dir));
   vec3 dusk=mix(vec3(.092,.162,.308),vec3(1.65,.44,.099),haze*(.27+.71*rim));
   dusk+=vec3(.82,.258,.061)*rim*(.24+.76*bank);
   vec3 dark=vec3(.0045,.010,.027)+vec3(.038,.059,.111)*haze;
   float clouds=clamp(uStorm.x+.47*alpha+.22*bank,0.,1.);
   vec3 points=floor(dir*490.);
   float star=fract(sin(dot(points,vec3(15.14,33.8,92.7)))*1331.);
   dark+=vec3(.33,.418,.53)*(smoothstep(.99945,1.,star)*smoothstep(.08,.44,h)+pow(moon,136.)*.36+smoothstep(.99988,.99997,moon)*4.)*(1.-clouds);
   dark+=sky*.012;
   sky=mix(dark,sky,uDay.x);
   sky=mix(sky,dusk*(.46+.44*length(sky)+.24*bank),uDay.y*(.32+.68*haze));
   sky+=vec3(.055,.116,.245)*exp(-pow(abs(uSun.y+.075)*13.,2.))*haze;
   sky+=vec3(4.,2.77,1.44)*smoothstep(.99986,.99996,forward)*smoothstep(-.031,.009,uSun.y)*(1.-clouds);
   sky=mix(sky,uMist,clamp(uStorm.y*(.27+1.11*haze),0.,.999));
   sky+=vec3(.61,.712,.93)*uDrip.z*(.78+.63*bank);
   gl_FragColor=vec4(sky,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),t=new it(new Ms(1,32,16),e);return t.frustumCulled=!1,t.renderOrder=9,t}const uh=new WeakMap;function wv(s,e){let t=uh.get(s);if(t)return t;const n=new Map,i=s.index.array,r=s.attributes.position,o=new W,a=o.clone(),c=o.clone();for(let l=0;l<i.length;l+=3){o.fromBufferAttribute(r,i[l]),a.fromBufferAttribute(r,i[l+1]),c.fromBufferAttribute(r,i[l+2]);const u=Math.floor(o.x/e)+4096*Math.floor(o.z/e)+16777216*Math.floor(o.y/e);let h=n.get(u);h||(h={b:new Oi,list:[]},n.set(u,h)),h.list.push(i[l],i[l+1],i[l+2]),h.b.expandByPoint(o).expandByPoint(a).expandByPoint(c)}return t=[...n.values()].map(l=>({sphere:l.b.getBoundingSphere(new Xn),indices:new Uint32Array(l.list)})),uh.set(s,t),t}function G0(){const s=new Ye,e=new js,t=r=>e.setFromProjectionMatrix(s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),n=new Xn;function i(r,o,a=1){const c=new It,l=r.geometry;for(const g of Object.keys(l.attributes))c.setAttribute(g,l.attributes[g]);const u=new Uint32Array(l.index.count),h=new An(u,1);h.setUsage(35048),c.setIndex(h),r.geometry=c,r.frustumCulled=!1;let f;const d=[];return(g=l)=>{const v=wv(g,o);let m=f!==g,p=0,y=0;if(m)for(const x of Object.keys(g.attributes))c.setAttribute(x,g.attributes[x]);f=g;for(let x=0;x<v.length;x++){const _=v[x];n.copy(_.sphere).applyMatrix4(r.matrixWorld),n.radius+=a,e.intersectsSphere(n)&&((m||d[y]!==x)&&(u.set(_.indices,p),m=!0,d[y]=x),p+=_.indices.length,y++)}d.length=y,c.setDrawRange(0,p),m&&p&&(h.clearUpdateRanges(),h.addUpdateRange(0,p),h.needsUpdate=!0),r.visible=!!p}}return{mesh:i,start:t}}const Tv=[[0,23,-90,.87],[0,40,-15,1],[0,41,135,1],[0,42,135,.87],[0,43,75,1],[0,44,15,1],[1,19,105,1],[1,27,-120,.87],[1,28,105,1],[1,29,15,1],[1,30,-135,1],[1,31,-60,.78],[2,212,-15,1],[2,223,-60,1],[3,70,90,1],[3,73,-45,1],[3,75,15,1],[3,86,-90,1],[3,89,75,1],[3,99,45,1],[3,100,75,1],[3,104,-45,.94],[3,116,-135,1],[3,118,45,1],[3,142,-60,1],[3,202,135,1],[3,203,15,1],[3,204,-30,.78],[3,205,-60,.94],[3,207,-45,1],[3,208,15,1],[4,201,-75,.78],[4,215,-15,1],[4,221,0,.94],[4,229,120,1],[4,326,-30,.78],[4,341,60,.94],[4,362,45,.62],[4,491,15,1],[4,492,0,.94],[4,493,0,.87],[4,494,15,1],[4,495,0,.87],[4,496,-105,1],[4,497,15,1],[4,498,15,.94],[4,499,165,.48],[4,500,-15,.48],[4,501,120,.7],[4,502,150,.87],[4,505,-120,1],[4,510,15,1],[4,512,-30,.7]],gi=pi(Dt(195).to(-9.95,1.38));gi.y=.252;const Hn=1.075,yr=.151,vs=.407,ca=32,ze=ca*yr,We=ca*vs,zt=(s,e,t=0)=>P(s,t,-e).applyAxisAngle(je,Hn).add(gi),Xs=(s,e)=>{const t=s-gi.x,n=e-gi.z;return{u:t*Math.cos(Hn)-n*Math.sin(Hn),d:-t*Math.sin(Hn)-n*Math.cos(Hn)}},pc=new Ji([P(-10.44,bs(1),1),P(-14,.017,1),P(-16.67,.226,3.55),P(-16.94,.434,10),P(-14.04,.36,17.55),P(-12.65,.22,22.18),P(-13.51,.31,28.65),P(-12.3,.61,34.65),P(-9.4,.725,40.81),P(-8.1,.583,47.25),P(-8.62,.236,52.22),P(-6.42,.013,58.66),P(-2.11,.1,63.25),P(2.12,.164,67.27),P(4.45,.225,71.25),zt(2.2,-2.5),zt(0,-2.9)]);pc.arcLengthDivisions=600;const gr=pc.getLength();function Dn(s){const e=be.clamp(s/gr,0,1),t=pc.getPointAt(e),n=pc.getTangentAt(e),i=Math.atan2(-n.x,-n.z),r=P(-n.z,0,n.x).normalize();return{p:t,yaw:i,side:o=>t.clone().addScaledVector(r,o)}}const hh=Array.from({length:201},(s,e)=>Dn(gr*e/200).p);function Xr(s,e){let t=1e9,n=0,i=0;for(let r=0;r<200;r++){const o=hh[r],a=hh[r+1];if((s-o.x)**2+(e-o.z)**2>2*t+1)continue;const c=a.x-o.x,l=a.z-o.z,u=be.clamp(((s-o.x)*c+(e-o.z)*l)/(c*c+l*l),0,1),h=(s-o.x-u*c)**2+(e-o.z-u*l)**2;h<t&&(t=h,i=(r+u)*gr/200,n=o.y+(a.y-o.y)*u)}return{distance:Math.sqrt(t),s:i,h:n}}const Zo=Dn(45),Gs=Zo.side(-1.365);function Ev(s,e){const t=s-Gs.x,n=e-Gs.z,i=Math.cos(Zo.yaw),r=Math.sin(Zo.yaw),o=Math.abs(i*t-r*n),a=Math.abs(r*t+i*n);return Math.hypot(Math.max(0,o-.258),Math.max(0,a-1.09))<.214}const Av=(s,e)=>{const{u:t,d:n}=Xs(s,e),i=Math.abs(t);if(Math.abs(t+2.42)<.317&&n>-3.106&&n<-1.896||n>=-.31&&n<We+.18&&t>1.162&&t<1.692)return;if(n>=-4.54&&n<We&&i<(n<-.31?2.65:1.456)){const o=c=>c<=-.42?0:c>=.42?c:(c+.42)**2/1.68,a=n/vs+.46;return gi.y+(o(a)-o(a-ca))*yr}if(n>=We-.05&&n<=We+9.82&&i<=6.466){if(t>5.47&&Math.abs(n-We-2.32)<1.36||t>2.93&&t<5.65&&Math.abs(n-We-6.24)<.64||i<1.86&&n>We+5.974||i<3.71&&n>We+6.49||t<-3.45&&t>-6.15&&n>We+2.15&&n<We+4.32||i>1.516&&i<2.426&&n<We+.54||Math.hypot(i-2.32,n-We-4.8)<.66)return;if(n<We+.386&&i<1.51||n>=We+.386)return gi.y+ze}const r=Xr(s,e);if(r.distance<1.229&&!Ev(s,e))return r.h};function ls(s,e,t){const{u:n,d:i}=Xs(s,e),r=Math.abs(n),o=Xr(s,e),a=be.smoothstep,c=Math.min(Math.max((t-13)*.336,-.42),7),l=.26*Math.sin(1.62*s+.22*e)+.27*Math.cos(.312*s-.61*e)+.12*Math.sin(3.79*e-2.1*s);let u=-.077+c+l*1.19;if(e<18&&s>-14.5&&(u=be.lerp(u,bs(e)-.41,a(e,-23,-12)*(1-a(e,12,18))*a(s,-14.5,-11))),o.distance<6&&(u=be.lerp(o.h-.135+a(o.distance,1.1,3.25)*(.43+l),u,a(o.distance,2.65,6))),r<17&&i>-6&&i<We+19){const h=Math.min(Math.max(i/vs,0),ca)*yr,f=a(r,1.45,4.21),d=a(i,We+8,We+16),g=gi.y+h-.164+f*(.68+l*1.46)*(1-a(i,We-2,We+.25))+d*(2.9+l),v=(1-a(r,3.58+a(i,We-7,We)*4,12+a(i,We-7,We)*5))*a(i,-5.86,-1)*(1-a(i,We+14,We+19));u=be.lerp(u,g,v)}return o.distance<4.6&&(u=be.lerp(o.h-.233+a(o.distance,1.46,2.88)*(.49+l),u,a(o.distance,1.955,4.6))),r<3.6&&i>=-4.6&&i<1&&(u=Math.min(u,gi.y-.17+Math.max(0,i)*yr/vs)),u}function Rv(s,e,t,n){const i=Ut(12879),r=new Map;for(let o=0;o<4;o++)for(const a of e[o]){const c=pi(a.p),{x:l,z:u}=c,{u:h,d:f}=Xs(l,u);if(Xr(l,u).distance>8.3&&!(Math.abs(h)<12&&f>-7&&f<We+14)&&!(Math.abs(u)<17&&l>-17))continue;const d=Math.floor(l/9)+Math.floor(u/9)*100;let g=r.get(d);g||r.set(d,g={xyz:[],norm:[],tint:[],uv:[],tri:[]});const{xyz:v,norm:m,tint:p,uv:y,tri:x}=g,_=[.105,.11,.201,.238][o]*a.m.getMaxScaleOnAxis(),E=n(l,u)??c.y;for(let T=0;T<5;T++){const C=T*pt/5+i(-.23,.23),w=Math.cos(C),M=Math.sin(C),S=_*i(2.42,4.3),A=i(-.15,.15);for(let I=0;I<=5;I++){const D=I/5,U=A*Math.sin(D*Math.PI),B=P(l+w*S*D-M*U,0,u+M*S*D+w*U),O=n(B.x,B.z)??E,Z=_*(.52*(1-D)**1.7+.041);B.y=O+_*(1.46*(1-D)**6+.13*(1-D)-.37*D**5);const q=jt(B),se=jt(B.clone().add(P(-M,0,w))).sub(q);for(let ie=0;ie<=5;ie++){const ve=pt*ie/5,fe=v.length/3,j=se.clone().multiplyScalar(Math.cos(ve)).addScaledVector(je,Math.sin(ve));v.push(...q.clone().addScaledVector(j,Z).toArray()),m.push(...j.toArray()),p.push(o===3?2.6:1,.56+.17*(1-D),.84),y.push(ie/5,D*S*.8),ie&&I&&x.push(fe-7,fe-6,fe,fe-7,fe,fe-1)}}}}for(const o of r.values()){const a=new It;a.setAttribute("position",new at(o.xyz,3)),a.setAttribute("normal",new at(o.norm,3)),a.setAttribute("color",new at(o.tint,3)),a.setAttribute("uv",new at(o.uv,2)),a.setIndex(o.tri);const c=new it(a,t);c.renderOrder=2,s.add(c),a.computeBoundingSphere(),c.userData.roots=!0}}function Cv(s,e=!0){const t=Ut(2389),n=[[],[],[],[],[],[]],i=new Ht;function r(a,c,l,u,h=!1){let f=pi(Dt(a).to(-c,0));const{x:d,z:g}=f,{u:v,d:m}=Xs(d,g);if(Xr(d,g).distance<(l<4?2.58:1.91)*Math.max(1,u*.9)||Math.abs(v)<(m<We-2?3.94:8.97)&&m>-5&&m<We+12.871||Math.abs(g)<14.6&&d>-13.08||h&&a>173&&a<193||!h&&a>164&&a<203.7&&c<18&&l!==4&&l!==5||!h&&a>169&&a<198&&c<13&&u>.51)return;const y=ls(d,g,c);f.y=y-(l===5?u*.17:.234);const x=jt(f);i.position.copy(x),i.rotation.set(t(-.112,.105),t(-Math.PI,Math.PI),t(-.115,.112));const _=l===3||l===2,E=l===4;i.scale.set(u*t(.81,1.12),u*(l===5?t(.48,1.34):t(.873,1.186)),u*t(.86,1.13)),i.updateMatrix();const T=new st(t(.789,1.21),t(.736,1.165)*(E?.868:1.06),t(.831,1.2));n[l].push({p:x,m:i.matrix.clone(),c:T,r:(_?5.2:E?1.48:3.42)*u})}for(let a=139;a<300;a+=t(1.18,2.6)){r(a,t(3.67,6.34),t()<.22?3:Math.floor(t(0,2)),t(.868,1.166));for(let c=0;c<7;c++){const l=t(6.47,34);r(a+t(-.86,.93),l,t()<.4?3:l>14?2:Math.floor(t(0,3)),t(.82,1.27))}for(let c=0;c<14;c++){const l=t(2.93,27);r(a+t(-.892,.99),l,c<8?4:5,t(.27,c<8?1.085:1.48))}}for(const[a,c,l,u]of[[151,4.6,1,1.154],[156,5.1,2,1.18],[159,4.32,3,1.14],[161.92,4.68,1,.91],[165.35,4.15,3,.825],[169.72,4.4,0,1.19],[174.63,4.1,2,1.45],[179.22,6.43,3,1.061],[186.62,4.73,2,1.46],[194.11,4.67,3,1.11],[198.81,4.373,0,.968],[202.78,5.1,1,1.11],[206.54,4.5,3,.91],[209.81,4.812,0,1.05],[177,12,3,.91],[181,15,3,1.27],[185,13.3,2,1.37],[188.8,15.45,0,1.1],[191.51,18.2,2,1.101]])r(a,c,l,u,!0);const o=(a,c,l,u,h)=>{const f=jt(a);i.position.copy(f),i.rotation.set(t(-.063,.063),u,h),i.scale.set(l*t(1.08,1.24),l*t(.935,1.142),l*1.26),i.updateMatrix();const d=new st(t(.928,1.26),t(.936,1.27),t(.79,.943));Xr(a.x,a.z).distance<(c===4?1.85:3.12)||n[c].push({p:f,m:i.matrix.clone(),c:d,r:l*4})};for(const a of[-1,1]){for(let c=-1;c<8;c++){const l=zt(a*t(3.95,4.829)+(c===7?a*1.42:0),c*1.84-(c===7?1.36:0)),u=c%3===0?2:c%2?1:0,h=u===2?1.029:1.19;l.y=ls(l.x,l.z,13)-.32,Xr(l.x,l.z).distance>2.55&&!(a<0&&c<3)&&o(l,u,h,t(-3,3),t(-.17,.183))}for(let c=0;c<14;c++){const l=zt(a*t(2.69,3.31),c*.962);l.y=ls(l.x,l.z,14)-.194,!(a<0&&c<4)&&o(l,4,t(.79,1.311),t(0,6),0)}for(let c=0;c<13;c++){const l=zt(a*(t(7.72,10.27)+(c===6&&a>0?2.12:0)),12+c*.931);l.y=ls(l.x,l.z,22)-.283,o(l,c%3?2:3,t(1,1.42),t(0,6),.022)}}for(let a=0;a<18;a++){const c=zt(t(-10,10),t(25.82,29.62));c.y=ls(c.x,c.z,30)-.64,o(c,a%2?2:3,1.35,t(0,6),.009)}for(const[a,c,l,u,h]of[[-3.96,.82,0,-2.75,1.17],[3.79,2.79,0,-.68,1.18],[-4.12,5.2,0,.836,1.14],[3.95,7.78,0,.48,1.16]]){const f=zt(a,c);f.y=ls(f.x,f.z,13)-.23;const d=n[l].length;o(f,l,h,u,0);const g=n[l][d];if(g){const v=zt(0,c).sub(zt(a,c)).normalize(),m=new wt().setFromUnitVectors(je,v.multiplyScalar(.206).add(je).normalize());g.m.setPosition(0,0,0).premultiply(new Ye().makeScale(1,a>0?1.27:1.37,1)).premultiply(new Ye().makeRotationFromQuaternion(m)).setPosition(g.p)}}if(s)for(const[a,c]of n.entries())for(const l of c){const u=pi(l.p),h=s(u.x,u.z);if(h===void 0)continue;const f=l.m.getMaxScaleOnAxis(),d=[.15,.15,.23,.26,.032,.17][a]*f;let g=h;if(a<4)for(let v=0;v<8;v++){const m=v*Math.PI/4,p=s(u.x+Math.cos(m)*d,u.z+Math.sin(m)*d);p!==void 0&&(g=Math.min(g,p))}u.y=g-(a<4?.092+d*.15:d*(a===5?1.74:.83)),l.p.copy(jt(u)),l.m.setPosition(l.p)}if(s&&e)for(const[a,c,l,u]of Tv){const h=n[a][c];h.m.setPosition(0,0,0).premultiply(new Ye().makeRotationY(l*Math.PI/180)).premultiply(new Ye().makeScale(u,1,u)).setPosition(h.p)}if(s&&e)for(const[a,c]of n.entries()){if(a>3)break;for(const l of c){const u=pi(l.p),h=-12.3-u.x,f=u.z-70.14;if(h<3.3||h>25)continue;const d=Math.abs(f-.436*h)/(.3*h+2.85);if(d>=1.28)continue;const g=be.clamp((6.24-.09*h-u.y)/((a===3?17:12)*l.m.getMaxScaleOnAxis()),.26,.75),v=be.lerp(g,1,be.smoothstep(d,.89,1.28));l.m.scale(P(v,v,v))}}return n}function Pv(s,e,t,n){const i=Cv(n);Rv(s,i,e.wood,n);const r=s.children.filter(h=>h.userData.roots);let o=t?0:2;const a=new js,c=new Ye,l=new Xn,u=[];for(let h=0;h<i.length;h++){const f=i[h];if(f.length)for(let d=0;d<=(h===5?0:1);d++){const v=(h===5?[e.stone]:e.blueprints[d][h]).map((p,y)=>{const x=p.userData.roots;if(x&&x[1]>x[0]){const E=new It;E.attributes=p.attributes;const T=p.index.array;E.setIndex([...T.slice(0,x[0]),...T.slice(x[1])]),p=E}const _=new mn(p,h===5?e.rockMat:y?e.foliage:e.wood,f.length);return _.frustumCulled=!1,_.renderOrder=y?4:2,_.instanceMatrix.setUsage(35048),_.setColorAt(0,new st),_.instanceColor.setUsage(35048),s.add(_),_}),m=[];u.push(p=>{let y=0,x=!1;for(let _=0;_<f.length;_++){const{p:E,r:T,m:C,c:w}=f[_],M=E.distanceTo(p);if(M>(h>=4?[19,26,38][o]:[41,65,92][o])+T)continue;const S=[6.74,10.36,13.85][o]*(h===3?1.4:1);if(h!==5&&M<S!=(d===0))continue;const A=h===3?8:h===2?5.7:h<2?3.6:1;if(l.center.copy(E),l.center.y+=A,l.radius=Math.max(A*1.32,T)+1,!!a.intersectsSphere(l)){if(m[y]!==_){x=!0,m[y]=_;for(const I of v)I.setMatrixAt(y,C),I.setColorAt(y,w)}y++}}for(const _ of v)_.visible=!!y,_.count=y,x&&(_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0)})}}return(h,f,d)=>{o=d;for(const g of r){const v=g.geometry.boundingSphere;g.visible=v.center.distanceTo(h)<v.radius+[12,18,25][o]}a.setFromProjectionMatrix(c.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)),u.forEach(g=>g(h))}}function Lv(s){const e=new Map,t=n=>Math.floor(n*.5);return s.forEach((n,i)=>{const r=n.attributes.position,o=n.attributes.uv,a=[];for(let l=0;l<r.count;l++)o.getX(l)<-55||o.getX(l)>1||(a[l]=pi(P().fromBufferAttribute(r,l).sub(ji).applyAxisAngle(je,-(i+1)*pt/Mn).add(ji)));const c=n.index.array;for(let l=0;l<c.length;l+=3){const u=a[c[l]],h=a[c[l+1]],f=a[c[l+2]];if(!u||!h||!f)continue;const d=(h.x-u.x)*(f.z-u.z)-(h.z-u.z)*(f.x-u.x);if(Math.abs(d)<1e-9)continue;const g={a:u,b:h,c:f,inv:1/d};for(let v=t(Math.min(u.x,h.x,f.x));v<=t(Math.max(u.x,h.x,f.x));v++)for(let m=t(Math.min(u.z,h.z,f.z));m<=t(Math.max(u.z,h.z,f.z));m++){const p=v+1024*m;let y=e.get(p);y||e.set(p,y=[]),y.push(g)}}}),(n,i)=>{const r=e.get(t(n)+1024*t(i));if(!r)return;let o;for(const{a,b:c,c:l,inv:u}of r){const h=((n-a.x)*(l.z-a.z)-(i-a.z)*(l.x-a.x))*u;if(h<-1e-6||h>1.000001)continue;const f=((i-a.z)*(c.x-a.x)-(n-a.x)*(c.z-a.z))*u;f<-1e-6||h+f>1.000001||(o=Math.max(o??-1/0,a.y*(1-h-f)+c.y*h+l.y*f))}return o}}const fh=zt(6.02,We+2.32),V0=[{x:-5.24,z:-4.8,yaw:-Math.PI/2},{x:-5.25,z:7.2,yaw:-Math.PI/2},{x:Gs.x,z:Gs.z,yaw:Zo.yaw-Math.PI/2},{x:fh.x,z:fh.z,yaw:Hn+Math.PI/2}],Dv=(s,e)=>V0.find(t=>Math.hypot(t.x-s,t.z-e)<1.37),Iv={x:-5.84,z:-1.32};function qf(s,e){if(s<=-1.67&&s>=-5.72&&Math.abs(e)<12.35)return V0.some(t=>Math.abs(s-t.x)<.53&&Math.abs(e-t.z)<1.32)||s<-4.955&&[-9.85,10.77].some(t=>Math.abs(e-t)<1.36)||s<-5.105&&[-11.74,8.9,-7.46].some(t=>Math.abs(e-t)<.82)||s<-4.82&&e>2.8&&e<4.42||Math.abs(s+4.79)<.333&&[-8.82,-2.92,5.22,9.46].some(t=>Math.abs(e-t)<.344)?void 0:bs(e);if(s<-5.64&&s>-11.7&&Math.abs(e-1)<1.012)return bs(e);if(e>12.1||s<-10.62)return Av(s,e)}const Nv=(s,e)=>s===2&&e<6||s===1&&e>=2;function Uv(s,e){const t=s.attributes.position,n=s.attributes.uv;for(let i=0;i<t.count;i++){const r=-n.getX(i),o=e*mt+n.getY(i);if(o<134||o>307||r<1.98||r>38)continue;const a=P().fromBufferAttribute(t,i).sub(ji).applyAxisAngle(je,-e*pt/Mn).add(ji),c=pi(a),l=be.smoothstep(o,134,149)*(1-be.smoothstep(o,288,302))*be.smoothstep(r,2,4)*(1-be.smoothstep(r,30,38)),u=ai.p.y+ls(c.x,c.z,r);let h=be.lerp(a.y,u,l)-ai.p.y;c.x>-13.1&&c.x<-2.3&&c.z>-13.2&&c.z<13.2&&(h=Math.min(h,bs(c.z)-.23));const{u:f,d}=Xs(c.x,c.z);Math.abs(f)<8.35&&d>We-1.45&&d<We+11.58&&(h=Math.min(h,gi.y+ze-.172)),Math.abs(f)<4.06&&d>-5.93&&d<We+.9&&(h=Math.min(h,gi.y-.21+Math.max(0,d)*yr/vs)),t.setY(i,ai.p.y+h)}return s.computeVertexNormals(),s}function Fv(){const s=new js,e=new Ye,t=new Xn,n=new Ye,i=new WeakMap,r=c=>{c.updateWorldMatrix(!0,!1),s.setFromProjectionMatrix(e.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse))},o=c=>{const l=[];return c.traverse(u=>{if(!(u instanceof mn))return;const{geometry:h,instanceMatrix:f,instanceColor:d,count:g}=u;h.boundingSphere||h.computeBoundingSphere();const v=f.array.slice(),m=d?.array.slice(),p=new Int32Array(g).fill(-1),y=Array.from({length:g},(x,_)=>{const E=h.boundingSphere.clone().applyMatrix4(n.fromArray(v,16*_));return E.radius+=u.material.name==="rock"?.02:.38,E});f.setUsage(35048),d?.setUsage(35048),l.push(()=>{let x=0,_=!1;for(let E=0;E<g;E++)s.intersectsSphere(t.copy(y[E]).applyMatrix4(u.matrixWorld))&&(p[x]!==E&&(p[x]=E,f.array.set(v.subarray(E*16,E*16+16),x*16),m&&d&&d.array.set(m.subarray(E*3,E*3+3),x*3),_=!0),x++);u.count=x,u.visible=x>0,_&&(f.clearUpdateRanges(),f.addUpdateRange(0,16*x),f.needsUpdate=!0,d&&(d.clearUpdateRanges(),d.addUpdateRange(0,3*x),d.needsUpdate=!0))})}),i.set(c,l),l};return{start:r,run:c=>{for(let l of i.get(c)??o(c))l()}}}const kv=s=>({uDay:{value:new Et(1,0,1,0)},uStorm:{value:new Et},uDrip:{value:new Et},uMist:{value:new W(.48,.59,.64)},uDairy:{value:1},uHillside:{value:s.woodlight},uCanopy:{value:s.transmittance},uTime:{value:0},uTravel:{value:0},uSeason:{value:0},uTier:{value:1},uBeam:{value:1},uNyudo:{value:s.nyudo},uStrata:{value:s.strata},uLeaves:{value:s.aoba},uBark:{value:s.kaede},uSugi:{value:s.sugi},uMoss:{value:s.moss},uSoil:{value:s.scree},uSun:{value:new W},uFill:{value:1},uMotion:{value:0},uCoverage:{value:1},uRefs:{value:null}}),W0=`
uniform sampler2D uCanopy,uHillside;
uniform float uTime,uBeam,uTier,uSeason;
uniform vec3 uSun;
${co}
${Hf}
${Fc}
vec2 field(vec3 p){
 vec2 q=vec2(${Ln}-p.x,-p.z);
 return vec2(${Ln}-length(q),atan(q.y,q.x)*${mt*6/Math.PI});
}
float leafLight(vec3 w){
 vec2 x=field(w);
 // Move the mask in its projection plane rather than sliding light
 // independently over each object. Tree trunks are nearly stationary.
 vec2 q=w.xz-uSun.xz/max(.097,uSun.y)*(w.y-3.);
 float crest=uTier<.5?.35:gust(q+uSun.xz*7.,uTime+.75);
 float wave=sin(.23*q.x+.19*q.y-uTime*2.43);
 vec2 wind=vec2(-1.,.46)*(.013+.138*crest)*(.59+.35*wave)+
  (.006+.028*crest)*vec2(sin(q.y*1.94+uTime*3.89),cos(q.x*1.38-uTime*3.31));
 vec2 r=vec2(${Ln},.0)-q+wind;
 float along=fract(atan(r.y,r.x)*.15915494309)*4.;
 float crossway=(${Ln}-length(r)+16.)/32.;
 vec2 st=vec2((fract(along)*6144.+16.)/6176.,(floor(along)*256.+8.+240.*clamp(crossway,.001,.999))/1024.);
 vec3 t=texture2D(uCanopy,st,.26+(1.-uBeam)*1.91).rgb;
 float a=mix(t.r,t.g,smoothstep(.69,3.4,w.y));
 a=mix(a,t.b,smoothstep(3.4,6.35,w.y));
 float base=mix(a,1.,smoothstep(.41,.53,abs(crossway-.5)));
 if(w.x>413.&&abs(w.z)<97.)base=mix(base,.968,1.-smoothstep(64.,94.,abs(w.z)));
 if(w.x>310.&&w.z>83.)base=mix(base,.90,.84*smoothstep(83.,116.,w.z));
 if(uSeason>2.5)base=.54+.46*base;
 if(x.y<125.||x.y>312.)return base;
 vec3 o=w-vec3(${ai.p.x},${ai.p.y},${ai.p.z});
 vec2 local=mat2(${Math.cos(qt)},${Math.sin(qt)},${-Math.sin(qt)},${Math.cos(qt)})*(o.xz-wind);
 vec2 proj=(local-vec2(2.18,-.95)*o.y+vec2(62.,36.))/vec2(96.,192.);
 vec3 b=texture2D(uHillside,clamp(proj,.003,.997),.04+(1.-uBeam)*1.64).rgb;
 float through=mix(b.r,b.g,smoothstep(.59,3.6,o.y));
 through=mix(through,b.b,smoothstep(3.8,6.9,o.y));
 float f=smoothstep(125.,144.,x.y)*(1.-smoothstep(288.,312.,x.y))*(1.-smoothstep(24.,38.,abs(x.x)));
 float leaf=mix(.044+.058*base+.931*through,base,smoothstep(6.,13.,o.y));
 return mix(base,clamp(leaf,.0,1.),f*(uSeason>2.5?.31:1.));
}`;function mi(s,e){const t=e==="leaf",n=e==="ridge";return new fn({name:e,uniforms:s,side:2,vertexColors:!0,vertexShader:`
 uniform float uTime,uTier,uSeason;
 ${co}
 varying vec3 vTint,vP,vN;
 varying vec2 vUv;
 varying float vD;
 void main(){
  vUv=uv;
  vTint=color;
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
   vTint*=instanceColor;
  #endif
  vec4 w=modelMatrix*p;
  vN=normalize(mat3(modelMatrix)*n);
  ${e==="land"?`
    if(uv.x < -142.)w.y+=color.b*(1.-smoothstep(183.,194.,length(w.xz-cameraPosition.xz)));
  `:n?`
    if(vTint.r>1.5)w.y-=18.*smoothstep(183.,194.,length(w.xz-cameraPosition.xz));
  `:""}
  ${t||e==="wood"?`
   #ifdef USE_INSTANCING
    vec2 nr=vec2(w.x-${Ln},w.z);
    float a=atan(-nr.y,-nr.x)*12.;
    float dx=length(nr)-${Ln}-1.12*sin(a-.4)-.138*sin(a*2.+.8);
    float edge=1.94+.058*cos(w.y*1.5);
    float falloff=(1.-smoothstep(4.13,6.25,w.y));
    // A wide, drooping cedar branch can extend past the centre line.
    // Keep every vertex on the side occupied by the root, including tips.
    vec3 root=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
    // Stem and leaf shaders share the exact branch displacement. Height
    // anchors the footing, radial distance weights lateral twig bending.
    float h=max(w.y-root.y,0.);
    float reach=length(w.xz-root.xz);
    float phase=dot(root.xz,vec2(.763,1.296));
    ${t?`vTint.b+=3.*fract(phase*.732);
    if(uSeason>2.5&&color.r>=0.&&length(instanceMatrix[1].xyz)>.09){gl_Position=vec4(2.,2.,2.,1.);return;}`:""}
    float bush=1.-smoothstep(.33,.75,length(instanceMatrix[1].xyz)*length(position)*.35);
    float flow=gust(mix(root.xz,w.xz,.59),uTime+.108*h);
    float wide=(.06+.94*flow)*(.63+.41*sin(uTime*.896+phase)+.16*sin(1.91*uTime+.512*phase));
    float flex=smoothstep(.12,2.04,h)*(.0039*h+.026*reach);
    flex+=.045*bush*min(1.,reach*2.)*smoothstep(.04,.77,h);
    float bend=wide*flex*(uSeason>2.5?.63:uSeason==2.?1.18:1.);
    if(uTier>.5){
      bend+=flow*.018*min(2.,reach)*sin(uTime*2.75+phase+position.x+position.z*.5);
    }
    w.xz+=vec2(-.891,.453)*bend;
    w.y+=.18*bend*sign(w.x-root.x);
    ${t?`
    float tip=sin(5.76*uTime+dot(w.xyz,vec3(1.312,1.87,-1.055)))+ .41*sin(uTime*8.793+phase+position.z*4.);
    float f=(.04+flow)*tip;
    w.xyz+=vec3(-.009,.016,.005)*f;
    vN=normalize(vN+vec3(-.163,.102,.056)*f);
    `:""}
    float side=sign(length(vec2(root.x-${Ln},root.z))-${Ln});
    float offset=side*dx;
    if(offset<edge+.7) w.xz+=side*normalize(nr)*(max(0.,edge-offset)+.086*(1.-smoothstep(edge,edge+.7,offset)))*falloff;
   #else
    ${t?`
    float blade=fract(uv.y*4.);
    float grass=step(.82,color.r);
    float air=gust(w.xz,uTime+.04*w.y);
    float flutter=(.043+.957*air)*(.71+.37*sin(w.x*2.1+w.z*1.94-uTime*4.4));
    w.xyz+=vec3(-.889,-.114,.454)*flutter*blade*mix(.115,.064,grass);
    vN=normalize(vN+vec3(-.18,.056,.1)*flutter*blade);
    `:""}
   #endif`:""}
  ${n?`
    vec2 pos=vec2(${Ln}-w.x,-w.z);
    float along=atan(pos.y,pos.x)*${mt*6/Math.PI};
    vec2 rootField=vec2(${Ln}-length(pos),along);
    if(rootField.x<0.&&length(pos)<${Ln+50})w.y-=32.*smoothstep(118.,135.,along)*(1.-smoothstep(306.,322.,along));
  `:""}
  ${n?`
  if(w.x>452.)w.y-=111.*smoothstep(452.,472.,w.x)*(1.-smoothstep(.344,.496,abs(w.z)/(w.x-229.)));`:""}
  vP=w.xyz;
  vec4 mv=viewMatrix*w;
  vD=-mv.z;
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 varying vec3 vTint,vP,vN;
 varying vec2 vUv;
 varying float vD;
 uniform float uCoverage,uMotion,uFill;
 uniform sampler2D uLeaves,uBark,uSugi,uMoss,uSoil;
 ${W0}
 void main(){
 ${t||e==="wood"||e==="rock"?`
 if(uCoverage<1.){
 float order=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 if(uCoverage<0.?order<1.+uCoverage:order>uCoverage)discard;
 }`:""}
 ${t||n?`
 #ifdef RAIL_ECO
 // The small output buffer already limits detail. Use a single biased
 // lookup in this pass rather than reconstructing the anisotropic cone.
 vec4 tex=texture2D(uLeaves,vUv,-.58);
 #else
 vec2 sx=dFdx(vUv),sy=dFdy(vUv);
 // Keep the leaf edge on oblique twigs instead of taking one large, square mip footprint.

 float k=clamp(length(sx+sy)*length(sx-sy)/max(abs(sx.x*sy.y-sx.y*sy.x),.000000001),1.,6.);
 float taper=.86*inversesqrt(k);
 vec4 tex=textureGrad(uLeaves,vUv,sx*taper,sy*taper);
 #endif
 if(tex.a<${t?".435":".4"})discard;
 `:""}
 vec3 n=normalize(vN),look=normalize(cameraPosition-vP);
 float back=pow(max(0.,dot(-look,uSun)),4.);
 float elev=smoothstep(.24,9.7,vP.y);
 float fog=smoothstep(13.,137.,vD);
 float green=texture2D(uMoss,vP.xz*.092+vP.y*.041).r;
 float diff=.31+.69*max(0.,dot(n,uSun));
 float sun=${n?"1.":"leafLight(vP)"};
 float sunlight=${n||e==="land"?"uTier<.5 ? uBeam : cloudShadow(vP)":"uBeam"};
 sunlight*=${n||e==="land"?"(uTier<.5 ? 1. : uDrip.w)":"1."};
 sun*=sunlight;
 vec3 col;
 ${t?`
 bool fir=vTint.r<0.;
 float family=clamp((vTint.b-.91)*.324,0.,1.);
 float relief=clamp((tex.g-.01)*1.94,.21,1.53);
 float branch=1.-smoothstep(-.036,.036,tex.g-tex.r*.82);
 float incidence=dot(n,uSun);
 float under=gl_FrontFacing?0.:1.;
 float trans=.246+.414*abs(incidence)+.314*under+.934*back;
 #ifdef RAIL_ECO
 float mass=.50+.69*(green-.50)+.04*(clamp(vTint.b,.82,1.12)-1.);
 #else
 float mass=texture2D(uMoss,vec2(dot(vP,vec3(.193,.124,.052)),dot(vP,vec3(-.051,.137,.162)))).r;
 #endif
 float dapple=smoothstep(.282,.711,mass+.18*(vTint.g-.88)+.14*(n.y-.65));
 float lit=clamp(sun*(.185+.71*dapple)+sunlight*(elev*.154+.69*(green-.49)+.103*(n.y-.56)),0.,1.);
 float hue=clamp(.58+(vTint.r-.93)*.76+(tex.r-.395)*.86+(green-.5)*.5,.14,.87);
 if(fir) hue=.22;
 vec3 cool=mix(vec3(.012,.065,.038),vec3(.043,.144,.059),hue);
 vec3 warm=mix(vec3(.125,.532,.063),vec3(.496,.954,.072),hue);
 vec3 shade=cool*(.59+.26*elev+.71*green)*mix(1.,1.127,under);
 vec3 beam=warm*(.59+.53*trans)*(.69+.38*abs(incidence));
 col=(shade+beam*lit)*vTint.g*pow(relief,1.77)*(.66+.51*dapple);
 float rim=(1.-smoothstep(.43,.98,tex.a))*trans*(1.-branch);
 col+=vec3(.166,.127,.029)*rim*(.177+.823*lit);
 float underCanopy=(1.-lit)*(.169+.116*under);
 col=mix(col,vec3(dot(col,vec3(.24,.68,.08))),underCanopy*.56);
 col.r*=.609+tex.r*.81;
 col.b*=clamp(vTint.b,.85,1.11)*(1.037+tex.b*.75);
 #ifndef RAIL_ECO
 col+=vec3(.076,.104,.064)*pow(abs(dot(n,normalize(look+uSun))),18.)*sun;
 #endif
 if(!fir&&uSeason==1.)col*=vec3(1.49,1.135,.944);
 if(!fir&&uSeason==2.){
   float seed=family+.15*(green-.5)+.16*(hue-.44);
   vec3 autumn=mix(vec3(.497,.03,.006),vec3(.976,.193,.013),smoothstep(.23,.59,seed));
   autumn=mix(autumn,vec3(1.15,.731,.055),smoothstep(.59,.93,seed));
   col=mix(col,autumn*(.115+.91*lit)*(.6+.41*dapple)*pow(relief,1.33)*vTint.g,smoothstep(.03,.19,seed));
 }
 if(uSeason>2.5){
   col*=vec3(.68,.79,.764);
   col=mix(col,vec3(.477,.598,.681)*(.6+lit)*relief,smoothstep(.55,.825,.38*n.y+.49*tex.g+green*.49));
 }
 col=mix(col,vec3(.039,.022,.009)*(.51+sun*1.79),branch);
 `:n?`
 float light=(.59+.71*green)*vTint.g*pow(tex.g*1.85,1.47);
 col=mix(vec3(.016,.084,.053),vec3(.113,.292,.103),smoothstep(.17,.87,green))*light;
 `:e==="wood"?`
 vec3 b=(vTint.r>1.49?texture2D(uSugi,vUv):texture2D(uBark,vUv)).rgb;
 float moss=smoothstep(.54,.77,green+.088*n.y-.043*max(0.,vP.y-.6));
 float relief=clamp(b.r*1.82+(b.g-.5)*.46-(b.b-.5)*.21,.19,1.67);
 float edge=.19+.54*max(0.,n.y)+.22*max(0.,dot(n,-uSun));
 col=mix(vTint.r>1.49?vec3(.081,.048,.027):vec3(.104,.082,.063),vec3(.076,.14,.051),moss);
 col*=vTint.g*pow(relief,1.58)*(vec3(.81,1.,1.08)*edge+sun*diff*2.29+.126*elev);
 col*=.882+.304*clamp(b.g*1.57,.0,1.);
 col+=vec3(.0032,.0046,.004);
 `:e==="rock"?`
 vec3 axes=pow(abs(n),vec3(3.));
 axes/=dot(axes,vec3(1.));
 vec3 stone=vP*.6;
 float crag=dot(axes,vec3(texture2D(uSoil,stone.yz).b,texture2D(uSoil,stone.xz).b,texture2D(uSoil,stone.xy).b));
 float grain=texture2D(uSoil,vec2(dot(vP,vec3(.16,.52,1.2)),dot(vP,vec3(.94,-.87,.24)))).b;
 float moss=smoothstep(.24,.72,green+n.y*.28+grain*.53-.36);
 col=mix(vec3(.165,.16,.13),vec3(.077,.135,.037),moss)*pow(crag*1.82,1.68)*(.45+grain)*(.24+sun*diff*1.86);
 `:e==="land"?`
 vec3 grit=texture2D(uSoil,vUv*vec2(.254,.25),-1.32).rgb;
 float rock=texture2D(uSoil,vUv*.238).b;
 float soil=texture2D(uSoil,vUv*.389).g;
 vec3 ground=mix(vec3(.114,.078,.036),vec3(.059,.159,.032),smoothstep(.28,.69,green+rock*.51-.195));
 vec3 stone=vec3(.156,.15,.144)*pow(grit.r*2.21,2.97);
 float base=smoothstep(1.15,1.72,vTint.r+.55*(rock-.5)+.65*(grit.r-.38));
 col=mix(ground*pow(soil*1.83,2.)*(rock+.56),stone,base)*vTint.g*(.25+sun*diff*1.72);
 if(vUv.x>810.){float patchM=texture2D(uMoss,vP.xz*.27+vP.y*.21).r; col*=.66+.81*patchM; col=mix(col,stone*(.15+.47*diff*sun),.81*(1.-smoothstep(-6.6,-5.8,vP.y+green-.51)));}
 else if(abs(vUv.x)>14.){
    vec3 weights=max(abs(n),vec3(.001));
    weights/=dot(weights,vec3(1.));
    vec2 fp=field(vP);
    vec3 axes=vec3(fp.x,vP.y,fp.y)*vec3(.091,.117,.099906);
    vec3 sunlit=vec3(texture2D(uMoss,axes.zy).r,texture2D(uMoss,axes.xz).r,texture2D(uMoss,axes.xy).r);
    float grain=texture2D(uMoss,vec2(.17*fp.x+vP.y*.381,fp.y*.208137+vP.y*.181)).r;
    float flank=dot(sunlit,weights)+.62*(grain-.5);
    vec3 distant=mix(vec3(.014,.055,.047),vec3(.092,.227,.106),smoothstep(.235,.74,flank));
    col=mix(col,distant*(.74+.44*grain),smoothstep(14.,24.,abs(vUv.x)));
    if(abs(vUv.x)>142.){
      float fine=1.-smoothstep(183.,194.,length(vP.xz-cameraPosition.xz));
      col=vec3(.038,.138,.162)*(.85+.52*flank+fine*(flank*2.3-1.08));
    }
 }
 if(vP.x>460.&&abs(vP.z)<152.)col*=.81;
 if(vP.z>88.&&vP.x>310.&&vP.y<.35){
   vec2 outcrop=vec2(dot(vP.xz,vec2(.81,-.494)),vP.y);
   vec3 grit2=texture2D(uSoil,outcrop*.354).rgb;
   float steep=1.-smoothstep(.59,.916,abs(n.y));
   vec3 bed=mix(vec3(.087,.069,.05),vec3(.043,.089,.024),smoothstep(.31,.66,green));
   vec3 cliff=mix(bed,vec3(.107,.109,.093),smoothstep(.329,.62,grit2.b));
   col=mix(col*vec3(.83,.73,.71),cliff*pow(.22+grit2.r*1.52,1.79)*(.52+.62*sun),.86*steep);
 }
 if(abs(vUv.x)<1.39)col*=.61+.39*smoothstep(.01,.131,abs(fract(vUv.y*1.4986+.5)-.5)-.14);
 `:`
 float spec=pow(max(0.,dot(normalize(look+uSun),n)),21.);
 float grain=texture2D(uBark,vP.xz*vec2(.841,1.47),-1.).r;
 col=vTint*(.16+.31*max(n.y,0.)+1.38*diff*sun)*(.28+.45*green+grain)+spec*(sun+.14)*.44;
 if(abs(vTint.r-vTint.b)<.034&&vTint.r>.25)col+=vec3(.111,.124,.136)*max(0.,n.y);
 `}
 ${n||e==="land"?`
 if(uSeason==2.) col=mix(col,col.grb*vec3(1.13,1.64,.6),smoothstep(.384,.61,green)*.81);
 if(uSeason>2.5)col=mix(col*vec3(.68,.76,.925),vec3(.494,.64,.783)*(.54+.435*sunlight+.17*green),smoothstep(.28,.95,green+n.y*.58));
 col*=mix(1.,.42+.64*sunlight,smoothstep(16.,37.,vD));
 `:""}
 ${e==="rock"||e==="wood"||e==="rail"?`
 if(uSeason>2.5)col=mix(col,vec3(.53,.67,.81)*(.51+.65*sunlight),smoothstep(.72,1.11,n.y+.31*green));`:""}
 vec3 air=vec3(.204,.414,.526)+back*.163;
 col=mix(col,air,(vP.x>416.?.35:.605)*fog);if(uSeason>2.5)col=mix(col,vec3(.53,.63,.745),.51*smoothstep(12.,119.,vD));
 if(fog>.99&&vD>138.)col=mix(col,vec3(.278,.536,.763),(vP.x>416.?.213:.522)*smoothstep(138.,181.,vD));
 ${n?`
 if(vTint.r>1.5){
   float t=1.-smoothstep(183.,194.,length(vP.xz-cameraPosition.xz));
   if(t<=.01)discard;
   col=mix(col,vec3(.171,.373,.405)*(.92+.33*light),.49*t);
 }
 `:""}
 ${n||e==="land"?`
 if(uTier>.5&&vD>43.){
   vec2 v=(vP.xz+vec2(1.62,-.82)*uTime)/412.;
   float mist=smoothstep(.442,.809,texture2D(uStrata,v+vec2(.003,.021)*vP.y).b);
   float bank=1.-smoothstep(2.,23.,abs(vP.y-10.));
   col=mix(col,vec3(.603,.762,.876),mist*bank*(vP.x>405.?.113:.41)*smoothstep(43.,123.,vD));
 }
 `:""}
 col+=vec3(.028,.068,.069)*smoothstep(9.,52.,vD)*(.37+.58*back);
 col*=1.-uDrip.x*${e==="rock"?".43":e==="wood"?".39":e==="rail"?".19":".25"};
 col=airShade(col,vP,vD,clamp(vP.y*.019,0.,1.));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}const _o=new W;function ui(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;_o.copy(e),_o[n]=0,_o.normalize();const l=.5*o/(o+a),u=1-_o.angleTo(s)/c;return Math.sign(_o[t])===1?u*l:a/(o+a)+l+l*(1-u)}class la extends Wn{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new W,l=new W,u=new W(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,v=new W,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[y+0]=ui(v,l,"z","y",r,n),d[y+1]=1-ui(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-ui(v,l,"z","y",r,n),d[y+1]=1-ui(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-ui(v,l,"x","z",r,e),d[y+1]=ui(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-ui(v,l,"x","z",r,e),d[y+1]=1-ui(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-ui(v,l,"x","y",r,e),d[y+1]=1-ui(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=ui(v,l,"x","y",r,e),d[y+1]=1-ui(v,l,"y","x",r,t);break}}static fromJSON(e){return new la(e.width,e.height,e.depth,e.segments,e.radius)}}function mc(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new It;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=dh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const g=dh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function dh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new An(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){const v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Xf(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){const _=a[y],E=s.attributes[_];c[_]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const T=s.morphAttributes[_];T&&(l[_]||(l[_]=[]),T.forEach((C,w)=>{const M=new C.array.constructor(C.count*C.itemSize);l[_][w]=new C.constructor(M,C.itemSize,C.normalized)}))}const d=e*.5,g=Math.log10(1/e),v=Math.pow(10,g),m=d*v;for(let y=0;y<r;y++){const x=n?n.getX(y):y;let _="";for(let E=0,T=a.length;E<T;E++){const C=a[E],w=s.getAttribute(C),M=w.itemSize;for(let S=0;S<M;S++)_+=`${~~(w[h[S]](x)*v+m)},`}if(_ in t)u.push(t[_]);else{for(let E=0,T=a.length;E<T;E++){const C=a[E],w=s.getAttribute(C),M=s.morphAttributes[C],S=w.itemSize,A=c[C],I=l[C];for(let D=0;D<S;D++){const U=h[D],B=f[D];if(A[B](o,w[U](x)),M)for(let O=0,Z=M.length;O<Z;O++)I[O][B](o,M[O][U](x))}}t[_]=o,u.push(o),o++}}const p=s.clone();for(const y in s.attributes){const x=c[y];if(p.setAttribute(y,new x.constructor(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in l)for(let _=0;_<l[y].length;_++){const E=l[y][_];p.morphAttributes[y][_]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function ph(s,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===2||e===1){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===2)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const q0=["shiomi","tide","tideBack","toTide","toMaple","seaShop","toSand","toStation","shut","lineB","tideBoard","eki","mizu","mizuNext","mizuBoard","lakeWay","lakeHome","shelf","ema","kuji","journeyPrint","drink0","drink1","drink2","poem0","poem1","poem2","poem3","station","shrineSign","way","returnSign","drinks","board","aomap","nextStop"],Bv=["hinoki","hinokiN","hinokiR","andesite","andesiteN","andesiteR",...q0],xt=Math.PI,Ov={pane:[2372664,.25,.36],cedar:[6306853,.79],bark:[3679773,.8],vermilion:[10107165,.59],roof:[3423293,.59,.22],copper:[5791834,.54,.48],chalk:[15392702,.92],ink:[1581859,.56],paper:[16773838,.94],moss:[6649655,.94],stone:[9079161,.83],mortar:[11184279,.91],slate:[6843233,.76],leaf:[5406258,.74],dust:[10060130,.96],steel:[10068377,.42,.71],brass:[11175248,.41,.64],gold:[15578170,.65],white:[14933712,.51,.12]},mh=new Wn,zv=Xf(new la(1,1,1,1,.047)),Hv=new oi(1,1,1,10),Gv=new oi(.52,1,1,8),Vv=new oi(1,1,1,24),Wv=new wt;function br(s,e){const t=new Map;return n=>{if(t.has(n))return t.get(n);const i=q0.includes(n)||n.endsWith("Print"),[r,o,a=0]=Ov[n]??[16381678,.87],c=["cedar","vermilion","bark"].includes(n),l=c?"hinoki":"andesite",u=new $t({name:n,color:r,roughness:o,metalness:a,side:2,map:s[i?n:l],normalMap:i?null:s[l+"N"],roughnessMap:i?null:s[l+"R"],aoMap:i?null:s[l+"R"],envMapIntensity:i?.3:.25}),h=c?.39:["mortar","stone","moss","slate","dust"].includes(n)?.69:.16;return u.normalScale.setScalar(h),u.customProgramCacheKey=()=>"mountain"+[i,c,n==="paper",n==="leaf",n==="vermilion",n==="roof",n==="stone"||n==="slate"||n==="mortar"].join(),u.onBeforeCompile=f=>{Object.assign(f.uniforms,e),f.vertexShader=`varying vec3 vSite; varying float upFace; uniform float uSeason;
`+(n==="leaf"?`uniform float uTime;
`+co+`
`:"")+f.vertexShader.replace("#include <project_vertex>",`
        ${n==="leaf"?`
        #ifdef USE_INSTANCING
        vec2 p=(modelMatrix*instanceMatrix[3]).xz;
        float flex=gust(p,uTime)*smoothstep(.018,.7,length(position));
        float sw=flex*(.061+.027*sin(uTime*4.3+dot(p,vec2(1.37,2.18)))+.01*sin(uTime*7.2+position.x*3.1));
        transformed+=vec3(-.89,-.25,.446)*sw*mat3(modelMatrix*instanceMatrix);
        #endif`:""}
        #include <project_vertex>
        vec4 site=vec4(transformed,1.);
        vec3 dim=vec3(1.);
        #ifdef USE_INSTANCING
        site=instanceMatrix*site;
        dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        #endif
        vSite=(modelMatrix*site).xyz;
        vec3 lifted=normal;
        #ifdef USE_INSTANCING
          lifted=mat3(instanceMatrix)*(normal/max(dim*dim,vec3(.000001)));
        #endif
        upFace=normalize(mat3(modelMatrix)*lifted).y;
        ${n==="roof"?"if(uSeason>2.5 && upFace>.48)gl_Position=projectionMatrix*viewMatrix*vec4(vSite+vec3(.0,.045,0.),1.);":""}
        ${i?"":`
         vec3 local=position*dim;
         vec2 laid=abs(normal.y)>.66?local.xz:abs(normal.x)>.66?local.zy:local.xy;
         vec2 uvSite=laid*${c?"vec2(.98,.36)":"vec2(.62)"}+.094*site.xz;
         vMapUv=uvSite; vRoughnessMapUv=uvSite; vNormalMapUv=uvSite;vAoMapUv=uvSite;
        `}
     `),f.fragmentShader=`varying vec3 vSite; varying float upFace; uniform sampler2D uMoss;
`+W0+`
`+f.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${i?"":"diffuseColor.rgb*=1.92;"}
      float opening=leafLight(vSite);
      vec2 ground=vSite.xz-uSun.xz*vSite.y/max(.097,uSun.y);
      float wind=gust(ground+uSun.xz*8.,uTime+.72);
      vec2 motion=wind*vec2(.068,-.033)*(.54+.46*sin(uTime*2.21+ground.x*.27));
      float screenLeaf=texture2D(uMoss,(ground+motion)*.167).r;
      float breaks=texture2D(uMoss,(ground+motion)*.056).r;
      float grain=texture2D(uMoss,vSite.xz*.601+vSite.y*.43).r;
      float scratch=texture2D(uMoss,vSite.xz*vec2(4.5,.64)+vSite.y*.47).b;
      ${c?"diffuseColor.rgb*=.841+.287*grain+.305*max(0.,scratch-.46);":""}
      ${n==="vermilion"?"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.14,.062,.033),.66*smoothstep(.517,.806,grain+scratch*.27));":""}
      ${n==="stone"||n==="slate"||n==="mortar"?`
      // Dark, porous borders and a worn centre aisle, measured along the stair.
      vec2 aisle=vSite.xz-vec2(${jt(zt(0,0)).x},${jt(zt(0,0)).z});
      float edge=abs(dot(aisle,vec2(${Math.cos(qt+Hn)},${-Math.sin(qt+Hn)})));
      float mossy=smoothstep(.99,1.6,edge)*(1.-smoothstep(1.81,2.21,edge))*smoothstep(.508,.816,grain+.13*scratch);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.88+.26*grain+.086*(1.-smoothstep(.2,1.4,edge))),vec3(.047,.079,.021),mossy*.89);`:""}
      ${!i&&n!=="paper"?`
      if(uSeason>2.5){
        float roof=${n==="roof"?"1.":"0."};
        float pocket=grain*.55+.22*scratch+.22*opening+.11*breaks;
        float cover=smoothstep(.51-.33*roof,.673-.18*roof,pocket)*smoothstep(.32,.84,upFace);
        vec2 local=mat2(${Math.cos(qt)},${Math.sin(qt)},${-Math.sin(qt)},${Math.cos(qt)})*(vSite.xz-vec2(${jt(P()).x},${jt(P()).z}));
        if(local.x< -2.7&&local.x> -12.&&abs(local.y-1.)<9.8&&vSite.y<4.)cover=0.;
        ${n==="stone"||n==="slate"||n==="mortar"?"cover*=.12+.88*smoothstep(.47,1.29,edge+.23*grain);":""}
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.704,.785,.88),vec3(.81,.922,1.05)*(.92+.25*grain),cover);
      }`:""}
      float soak=pow(max(.0001,uDrip.x),${c?".65":n==="steel"||n==="copper"?"2.2":"1."})*${i?"0.":c?".84":".94"};
      diffuseColor.rgb*=1.-soak*.414;
      float patchy=smoothstep(.422,.698,screenLeaf+.64*(breaks-.5));
      // Preserve broad pools of shade and narrow sunflecks beneath the boughs.
      float lit=mix(.021,.976,smoothstep(.48,1.25,.672*opening+.796*patchy));
      vec2 delta=vSite.xz-vec2(80.,-190.);
      float underCrown=1.-smoothstep(9.,24.,length(delta));
      float shade=smoothstep(.31,.656,breaks+.27*(screenLeaf-.5));
      lit*=mix(1.,.163+.847*shade,underCrown);

      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
             roughnessFactor=mix(roughnessFactor,.163,soak*(.39+.55*smoothstep(.408,.625,grain)));
             ${n==="stone"||n==="slate"||n==="mortar"?"roughnessFactor=clamp(roughnessFactor*(.79-.19*grain-.22*step(2.5,uSeason)),.24,.93);":""}`).replace("#include <aomap_fragment>",`
      #include <aomap_fragment>
      reflectedLight.directDiffuse*=lit*${n==="paper"?".355":".81"};
      reflectedLight.directSpecular*=lit*.69;
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.044,.059,.065);
      ${n==="paper"?"reflectedLight.indirectDiffuse+=diffuseColor.rgb*(.071+.107*lit*uBeam);":""}
      reflectedLight.indirectDiffuse*=mix(.461,.97,lit*uBeam)*vec3(.963,1.,1.032);
      float mist=smoothstep(22.,122.,length(vViewPosition));
      `).replace("#include <opaque_fragment>",`
      outgoingLight=mix(outgoingLight,vec3(.38,.542,.576)*uDay.z,mist*.8);
      float puddle=step(.5,uTier)*smoothstep(.948,.996,upFace)*smoothstep(.39,.88,soak)*smoothstep(.511,.607,grain+.24*(breaks-.5));
      outgoingLight+=puddle*(uMist*.34+vec3(.033,.021,.012)*uDay.w)*pow(1.-abs(normalize(cameraPosition-vSite).y),1.74);
      if(uDay.w>.001){
        vec2 pos=mat2(${Math.cos(qt)},${Math.sin(qt)},${-Math.sin(qt)},${Math.cos(qt)})*(vSite.xz-vec2(${jt(P()).x},${jt(P()).z}));
        vec2 st=vSite.xz-vec2(${jt(zt(0,0)).x},${jt(zt(0,0)).z});
        st=mat2(${Math.cos(qt+Hn)},${Math.sin(qt+Hn)},${-Math.sin(qt+Hn)},${Math.cos(qt+Hn)})*st;
        vec2 lamp=vec2(abs(st.x)-2.12,mod(st.y+.62,1.28)-.64);
        float lantern=exp(-.62*dot(lamp,lamp))*smoothstep(-16.,-12.,st.y)*(1.-smoothstep(.0,1.6,st.y));
        float door=exp(-.23*pow(abs(pos.x+4.),2.))*(1.-smoothstep(10.,13.,abs(pos.y)));
        vec2 hall=mat2(${Math.cos(Yt)},${Math.sin(Yt)},${-Math.sin(Yt)},${Math.cos(Yt)})*(vSite.xz-vec2(${Un.p.x},${Un.p.z}));
        door+=exp(-.2*pow(abs(hall.x+4.),2.))*(1.-smoothstep(10.,13.,abs(hall.y)))*(.74+.26*cos(hall.y*1.21));
        vec2 road=hall+vec2(182.,1160.);
        float harbor=0.;
        if(abs(road.x+56.)<85.&&abs(road.y-67.)<114.){
          vec2 gate=road+vec2(4.,0.);
          door+=exp(-.24*gate.x*gate.x)*(1.-smoothstep(10.,13.,abs(gate.y)))*(.72+.28*cos(gate.y*1.57));
          vec2 shop=road+vec2(30.,8.);
          door+=exp(-.056*dot(shop,shop))*1.29;
          float lane=road.y-8.*smoothstep(39.,65.,-road.x);
          float posts=mod(road.x+13.1,16.)-8.;
          harbor=exp(-.038*posts*posts-.095*lane*lane);
          vec2 basin=abs(road+vec2(102.,-130.));
          harbor+=exp(-.067*pow(abs(basin.y-25.),2.))*(.44+.56*cos(basin.x*.47))*step(basin.x,25.);
        }
        outgoingLight+=uDay.w*diffuseColor.rgb*vec3(1.06,.51,.18)*(lantern*.81+.54*door+.089+.654*harbor);
        ${i?"outgoingLight+=uDay.w*diffuseColor.rgb*.51;":n==="paper"?"outgoingLight+=vec3(1.29,.582,.18)*uDay.w;":n==="pane"?"outgoingLight+=vec3(.703,.385,.141)*smoothstep(.09,.87,uDay.w+sin(vSite.x*.482+vSite.z*.221)*.185)*(.59+.35*sin(vSite.z*.82+vSite.x*.62));":""}
      }
      outgoingLight=mix(outgoingLight,uMist,1.-exp(-.015*uStorm.y*max(0.,length(vViewPosition)-5.)));
      #include <opaque_fragment>`)},t.set(n,u),u}}class Vt{constructor(e,t,n=0,i=0,r=0,o=0){this.paint=e,this.root.position.set(n,i,r),this.root.rotation.y=o,t.add(this.root)}root=new gt;rand=Ut(29733);batches=new Map;part(e,t,n,i,r=new wt,o=1){const a=e+"_"+t.id;this.batches.has(a)||this.batches.set(a,{g:t,m:this.paint(e),items:[]});const c=o*this.rand(.924,1.046);this.batches.get(a).items.push([new Ye().compose(n,r,i),new st(c,c*this.rand(.973,1.015),c*this.rand(.95,1.05))])}block(e,t,n,i,r,o,a,c=1,l=0,u=0,h=0,f=!1){this.part(e,f?zv:mh,P(t,n,i),P(r,o,a),new wt().setFromEuler(new kn(u,l,h,"YXZ")),c)}beam(e,t,n,i,r=1,o=0){const a=n.clone().sub(t),c=a.length();this.part(e,[Hv,Gv,Vv,mh][o],t.clone().lerp(n,.5),P(i,c,i),Wv.setFromUnitVectors(je,a.normalize()),r)}post(e,t,n,i,r,o,a=1){this.beam(e,P(t,i,n),P(t,i+r,n),o,a)}finish(e=!0){for(const{g:t,m:n,items:i}of this.batches.values()){const r=new mn(t,n,i.length);i.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),r.receiveShadow=!0,r.castShadow=e,r.computeBoundingSphere(),this.root.add(r)}return this.batches.clear(),this.root}}function ua(s,e,t,n){for(let i of[-.79,.79])s.block("ink",e,t+.188,n+i,.43,.37,.074),s.block("ink",e-.212,t+.559,n+i,.048,.58,.06,1,0,0,.12),s.block("steel",e,t+.385,n+i,.51,.055,.082);for(let i=0;i<9;i++)s.block("dust",e+.098*(i%5-2),t+.461,n+.79*Math.sin(i*5.1),.0023,.0014,.043+.013*i,.64,.08*Math.sin(i));for(let i=-2;i<=2;i++)s.block("cedar",e+.098*i,t+.432,n,.089,.057,2.18,1.4,0,0,0,!0);for(let i=0;i<3;i++)s.block("cedar",e-.195-i*.017,t+.595+.113*i,n,.044,.099,2.18,1.4,0,0,.13,!0)}function Bi(s,e,t,n,i,r,o,a=!0){const c=Math.atan2(o,r/2),l=Math.hypot(r*.5,o);for(let u of[-1,1]){s.block("bark",e,t+o*.5-.111,n+u*r*.25,i,.145,l,.84,0,c*u),s.block("roof",e,t+o*.5,n+u*r*.25,i+.13,.112,l+.129,1,0,c*u);for(let h=0;h<=Math.floor(i/.32);h++){let f=e-i*.5+.32*h;s.block("cedar",f,t+o*.5-.21,n+u*r*.25,.082,.123,l,1,0,c*u)}if(a)for(let h=0;h<=Math.ceil(i/.167);h++){let f=e-i*.5+i*h/Math.ceil(i/.167);s.beam("roof",P(f,t+o+.044,n),P(f,t+.027,n+u*(r*.5+.081)),.054,s.rand(1.02,1.9))}for(let h=1;h<l/.268;h++)s.block("roof",e,t+o-h*.268*Math.sin(c)+.055,n+u*h*.268*Math.cos(c),i+.12,.041,.053,1.4,0,c*u);s.block("bark",e,t-.083,n+u*r*.5,i+.112,.17,.084),s.block("copper",e,t-.009,n+u*(r*.5+.068),i+.144,.066,.081);for(let h of[-1,1])s.block("chalk",e+h*(i*.5+.015),t+o*.5-.098,n+u*r*.25,.056,.172,l+.132,.67,0,c*u)}s.block("roof",e,t+o+.109,n,i+.274,.227,.224,1.12),s.beam("roof",P(e-i/2-.18,t+o+.24,n),P(e+i/2+.18,t+o+.24,n),.12,1.38)}const jf=s=>Math.abs(s-6*mt),qv=(s,e)=>s===5&&e>=4||s===6&&e<=7,nc=s=>40+6*Math.sin(.083*s)+3.1*Math.cos(.134*s);function $f(s,e){const t=Math.min(1,Math.max(0,(e-2)/7)),n=.64*Math.sin(s*.17+e*.21)+.65*Math.cos(s*.252-e*.123),i=-.27-Math.min(7.3,Math.max(0,e-2)*.191),r=be.smoothstep(e,60,149)*(11.5+4.7*Math.sin(e*.093+s*.053)+n*1.36),o=-6.72+.61*Math.cos(s*.115);return be.lerp(o,i+r+t*n,be.smoothstep(Math.abs(e-nc(s)),4,12))}function Xv(s,e){const t=s.attributes.position,n=s.attributes.uv,i=s.attributes.color;for(let r=0;r<t.count;r++){const o=e*mt+n.getY(r),a=-n.getX(r);if(a<=2)continue;const c=(1-be.smoothstep(jf(o),88,119))*be.smoothstep(a,2,3.1);t.setY(r,be.lerp(t.getY(r),$f(o,a),c)),a>142&&i.setZ(r,i.getZ(r)*(1-c))}return s.computeVertexNormals(),s}function jv(s,e){const t=e===0,n=t?392:250,i=t?92:14,r=t?"富士山":"山脈"+e,o=new Sn(1,1,n,i),a=o.attributes.position,c=Math.sin,l=Math.cos,u=Math.abs;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let v=g/n*2-1,m=d/i,p,y,x;if(t){const _=.039+1.28*m,E=1.74*v,T=E+.017*c(14*_+E*8)+.009*l(39*_+E*15),C=.048*c(19*T)+.024*c(37*T+1.1)+.011*c(77*T+.7)+.005*l(186*T),w=_*(1+C+.066*c(E*2.94))+.0019*l(343*T+m*231);p=16350-_*8040*l(E),x=1780+_*8970*c(E),y=2990*Math.pow(Math.max(0,1-(w-.039)*.93),2.02)-126+38*l(7*E)*Math.exp(-m*21)+17*c(E*19+m*43)+8*l(103*T+130*m)+C*470}else{const _=4-e,E=[0,3190,1590,780][e],T=v*13+e*17,C=T+.24*c(v*7+e*2.4)+.22*c(m*7+.3*T);p=460+E*(1.16-.54*m+.108*c(C*.47+m)),x=E*v*2.5,y=E*((.032+.019*l(5*v+e*4.4)+_*.018+c(C)*.016+.013*l(C*2.4)+.005*c(C*7.6)+.002*l(24*C)+.009*c(5*C+m*19)+.032*u(v))*(1-m)-.026*m)}a.setXYZ(d*(n+1)+g,p,y,x)}o.computeVertexNormals();const h=new fn({name:r,side:2,uniforms:s,vertexShader:`
 varying vec3 wn,wp;
 void main(){ wn=normal;wp=position;
 vec4 c=projectionMatrix*viewMatrix*vec4(position,1.);
 c.z=(.999989-${e}.0*.0000016)*c.w;
 gl_Position=c;}`,fragmentShader:`
 varying vec3 wn,wp;
 uniform float uTime,uSeason,uBeam;
 uniform vec3 uSun;
 uniform sampler2D uMoss,uStrata;
 ${Fc}
 void main(){
 vec3 n=normalize(wn); if(n.y<0.)n=-n;
 float shade=clamp(dot(n,normalize(vec3(-.51,.62,-.55)+uSun*.25)),0.,1.);
 vec2 uv=wp.zy;
 float fleck=texture2D(uMoss,uv*.008).r;
 float ice=texture2D(uStrata,uv*.00051).g;
 float mist=texture2D(uStrata,uv*vec2(.00018,.00062)+vec2(.0024,-.00045)*uTime).b;
 float winter=step(2.5,uSeason);
 ${t?`
 float slope=(wp.y+126.)/2990.;
 vec3 rock=mix(vec3(.085,.132,.215),vec3(.219,.273,.358),shade*shade)*(.90+fleck*.23);
 float edge=uSeason<.5?1.13:uSeason<1.5?.593:uSeason<2.5?.849:.373;
 float cap=smoothstep(edge-.03,edge+.013,slope+.126*(ice-.53)+.15*(fleck-.5)+.226*(n.y-.837)+.17*(.44-shade));
 vec3 snow=mix(vec3(.153,.246,.417),vec3(.993,1.08,1.14),shade*shade)*(.92+fleck*.18);
 vec3 c=mix(rock,snow,cap);
 c=mix(c,vec3(.385,.572,.761), .065+.47*(1.-smoothstep(.055,.66,slope)));
 float fog=smoothstep(.36,.69,mist)*(1.-smoothstep(.036,.139,abs(slope-.396-.073*sin(wp.z*.0011)-.076*(ice-.5))));
 c=mix(c,vec3(.98,1.135,1.39),fog*.345);
 `:`
 vec3 c=mix(vec3(.068,.166,.185),vec3(.272,.447,.594),${((3-e)*.269).toFixed(3)}+.18*mist);
 c*=.761+.196*shade+.246*fleck;
 c+=vec3(.044,.078,.088)*(1.-smoothstep(0.,${[0,272,114,67][e]}.,wp.y));
 c+=.056*winter+.037*mist;
 `}
 float summit=smoothstep(.019,.145,normalize(wp-cameraPosition).y);
 c=airShade(c,wp,40.+101.*(1.-summit),summit);
 c=mix(c,uMist,min(.993,uStorm.y*(.84+.316*mist)*(1.-.71*summit)));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),f=new it(o,h);return f.frustumCulled=!1,f.renderOrder=8-e,f}function $v(s,e,t){const n=new gt;s.add(n);const i=new gt;s.add(i);for(let u=0;u<4;u++)i.add(jv(t,u));const r=new Vt(br(e,t),n),o=(u,h)=>{const f=u*Math.PI/(6*mt),d=Ln+h+1.12*Math.sin(12*f-.4)+.138*Math.sin(24*f+.8);return P(Ln-d*Math.cos(f),$f(u,h),-d*Math.sin(f))},a=Ut(252741);for(let u=629;u<797;u+=1.5){const h=o(u,nc(u)),f=o(u+1.51,nc(u+1.51)),d=h.clone().lerp(f,.5),g=Math.atan2(f.x-h.x,f.z-h.z);r.block("slate",d.x,d.y-.182,d.z,4.7,.78,h.distanceTo(f)+.31,.965,g),r.block("chalk",d.x,d.y+.23,d.z,.092,.024,h.distanceTo(f)*.61,1,g),u%6<1.5&&r.post("copper",h.x-2,h.z,h.y,.85,.067)}for(const[u,h]of[[654,57],[666,58],[692,21],[729,59],[751,28],[773,65],[786,25]]){let f=function(y,x,_,E,T,C,w,M,S=0){r.block(y,d.x+x*Math.cos(g)+E*Math.sin(g),d.y+_,d.z+E*Math.cos(g)-x*Math.sin(g),T,C,w,M,g,S)};const d=o(u,h),g=a(-.41,.46),v=a(7,10),m=a(5.4,7),p=a(3.1,4.51);f("stone",0,-1,0,v+.21,2.81,m+.18,.71),f("chalk",0,p/2,0,v,p,m,a(.66,1.03));for(let y of[-1,1]){f("roof",0,p+.72,y*(m/4+.19),v+1.36,.23,(m*.5+.95)*1.108,1.65,y*.392),f("cedar",y*(v*.5+.07),p*.54,0,.13,1.92,m*.89,.77);for(let x=-2;x<=2;x++)f("ink",y*(v*.5+.164),p*.565,x*m*.168,.083,1.23,m*.146,2);f("bark",y*(v*.5+.19),p-.13,0,.24,.18,m+.12,1)}for(let y=0;y<16;y++)f("bark",0,p+.078*y,0,v,.102,(1-y/16)*m*.97,.93);for(const y of[-1,1]){for(let x=-2;x<=2;x++)f("cedar",x*v*.22,p*.5,m*.508*y,.13,p,.12,1);f("bark",0,p*.72,(m*.5+.24)*y,v+.13,.11,.59,.87),f("ink",0,p*.49,(m*.5+.04)*y,v*.72,1.4,.06,1)}f("roof",0,p+1.514,0,v+1.44,.28,.31,1.52)}const c=new Fn,l=new Fn;for(let u=0;u<890;u++){let h=a(637,791),f=a(14,119);if(Math.abs(nc(h)-f)<5||[654,666,692,729,751,773,786,798].some(m=>Math.abs(h-m)<5.9))continue;let d=o(h,f),g=a(1.74,6.8),v=a(.7,1.3);l.line(d.clone().add(P(0,-1.3,0)),d.clone().add(P(0,g,0)),g*.021,.035,P(1,.72,1),4);for(let m=0;m<5;m++){const p=m*2.4+u;c.blade(d.clone().add(P(Math.cos(p)*.56,g*(.388+m*.104),Math.sin(p)*.56)),P(.24*Math.cos(p),1,.24*Math.sin(p)).normalize(),g*.81,g*v*.68,12+(u+m)%4,P(.75,a(.6,1.26),1),p,!1)}}for(let u=0;u<113;u++){const h=a(642,799),f=a(3.1,10.69),d=o(h,f),g=a(.47,1.89);for(let v=0;v<11;v++)c.blade(d.clone().add(P(0,-.16,0)),P(Math.cos(v*2.4),1,Math.sin(v*2.4)).normalize(),g,g*.77,4+v%4,P(.78,a(.53,1.21),1),u*.33+v)}n.add(new it(c.build(),mi(t,"leaf")),new it(l.build(),mi(t,"wood"))),r.finish(!1);for(let u=644;u<=798;u+=2.77){const h=Dt(u).to(-2.46,-.01);r.post("copper",h.x,h.z,h.y-.91,1.61,.046);const f=Dt(u+2.77).to(-2.46,-.01);for(let d of[.34,.667])r.beam("steel",h.clone().add(P(0,d,0)),f.clone().add(P(0,d,0)),.016)}return r.finish(!1),{far:i,show:(u,h)=>{n.visible=jf(u)<285,i.visible=h.x>260}}}let de=Ut(89025);const an=(s,e=0)=>P(Math.cos(s),e,Math.sin(s)).normalize();class Fn{xyz=[];norm=[];uv=[];colors=[];indices=[];v(e,t,n,i,r){this.xyz.push(e.x,e.y,e.z),this.norm.push(t.x,t.y,t.z),this.uv.push(n,i),this.colors.push(r.x,r.y,r.z)}quad(e,t){this.indices.push(e,e+1,e+t,e+t,e+1,e+t+1)}get len(){return this.xyz.length/3}line(e,t,n,i,r,o=6){const a=t.clone().sub(e),c=a.length();a.normalize();const l=a.clone().cross(Math.abs(a.y)<.91?je:P(0,0,1)).normalize(),u=a.clone().cross(l);for(let h=0;h<=o;h++){const f=h*pt/o,d=l.clone().multiplyScalar(Math.sin(f)).addScaledVector(u,Math.cos(f));h&&this.quad(this.len-2,2),this.v(e.clone().addScaledVector(d,n),d,h/o,0,r),this.v(t.clone().addScaledVector(d,i),d,h/o,c/3,r)}}trunk(e,t,n,i=7,r=!1){let o=de(0,5),a=de(0,pt),c=e.length,l=an(a);const u=Array.from({length:i},()=>de(.914,1.084));for(let h=0;h<c;h++){const f=e[Math.min(c-1,h+1)].clone().sub(e[Math.max(0,h-1)]).normalize(),d=f.clone().cross(l).normalize();l=d.clone().cross(f).normalize();const g=h/(c-1),v=n+(t-n)*(1-g)**.82;h&&(o+=e[h].distanceTo(e[h-1])*.735);for(let m=0;m<=i;m++){const p=pt*m/i,y=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(d,Math.sin(p)),x=e[h].clone().addScaledVector(y,v*u[m%i]);m&&h&&this.quad(this.len-i-2,i+1),this.v(x,y,m/i*Math.max(1,Math.round(t*4.3)),o,P(r?2.6:1,.75+g*.24,.92))}}}blade(e,t,n,i,r,o,a,c=!0){const l=t.clone().cross(Math.abs(t.y)>.99?P(0,0,1):je).normalize().applyAxisAngle(t,a),u=l.clone().cross(t).normalize(),h=r%4*.25,f=.75-Math.floor(r/4)*.25,d=r<4?.264:r>11?.5:.008,g=c?2:1;for(let v=0;v<=g;v++){const m=v/g-d,p=e.clone().addScaledVector(t,m*n),y=r<4?.32:r>11?0:.224;c&&(p.y-=y*m*m*n);for(let x=0;x<=(r<4&&c?2:1);x++){const _=x/(r<4&&c?2:1),E=_-.5,T=r<4&&c?3:2,C=p.clone().addScaledVector(l,E*i);r<4&&(C.y-=Math.abs(E)*i*.173);const w=u.clone().addScaledVector(t,m*y).addScaledVector(l,E*.46).normalize();x&&v&&this.quad(this.len-T-1,T),this.v(C,w,h+.001+.248*_,f+.001+.248*(v/g),o)}}}build(){const e=new It;for(const[t,n,i]of[["position",this.xyz,3],["normal",this.norm,3],["uv",this.uv,2],["color",this.colors,3]])e.setAttribute(t,new at(n,i));return e.setIndex(this.indices),e.computeBoundingSphere(),e}}function Yv(s,e){const t=new Fn,n=new Fn,i=s===3,r=s===4,o=s===0||s===1,a=o&&!e,c=r?1.48:i?16.8:o?de(5.1,6.34):10.5,l=r?.031:i?.244:o?de(.085,.137):.214,u=r?4:i?13:9,h=[P()];let f=de(0,pt),d=an(de(0,pt)).multiplyScalar(i?.021:de(.044,.139));for(let E=0;E<u;E++)i||d.addScaledVector(an(de(0,pt)),.066).clampLength(0,.214),h.push(h[E].clone().addScaledVector(je,c/u).addScaledVector(d,c/u));t.trunk(h,l,.012,e?6:r?5:12,i);const g=t.indices.length;if(!r&&!e)for(let E=0;E<6;E++){const T=an(f+pt*E/6);t.trunk([h[0].clone().lerp(h[1],.64),T.clone().multiplyScalar(l*1.04).addScaledVector(je,.17),T.multiplyScalar(l*3.63).addScaledVector(je,-.038)],l*.62,.017,5,i)}const v=t.indices.length,m=E=>P(de(.76,1.12),E,de(.68,1.2)),p=P(.88,.61,.64);function y(E,T,C,w,M){let S=E;for(let A=0;A<4;A++){const I=T+de(-.14,.14),D=S.clone().addScaledVector(an(I,C+.15-.11*A),w*.25);t.line(S,D,.0045-8e-4*A,.0036-8e-4*A,p,3);for(let U of[-1,1]){let B=I+U*de(.66,1.46)*(A===3?.52:1);const O=D.clone().addScaledVector(an(B,de(-.33,.49)),de(.028,.069));t.line(D,O,.0016,72e-5,p,3);let Z=Math.floor(de(0,4)),q=de(.105,.173);n.blade(O,an(B+de(-.36,.36),de(-.82,.46)),q,q*de(.92,1.16),Z,m(M*de(.69,1.27)),de(-1.15,1.22))}S=D}}for(let E=1;E<=u;E++){const T=E/u;if(i){if(T<.29)continue;for(let C=0;C<(e?6:10);C++){f+=2.38;const w=de(1.5,3.01)*(1.48-T),M=an(f,de(-.71,.32)+T*.37),S=h[E].clone().lerp(h[E-1],(Math.sin(C*2+E)+1)*.449),A=de(-1.39,1.41);n.blade(S,M,w*1.14,w*1.06,10,P(.71,.37+.49*T,1.22),A,!e),n.blade(S,an(f+.39,-.74+.28*Math.sin(E-C)),w*.89,w*.9,10,P(.71,.33+.35*T,.987),-A*.83,!e)}continue}if(!(!r&&E<(s===0?2:s===1?3:4)))for(let C=0;C<(r?3:2);C++){f+=de(1.97,2.97);let w=h[E],M=f;const S=(r?de(.42,.68):o?de(.98,1.64):de(1.71,2.64))*(1.38-.68*T),A=de(-.21,.71),I=[w];for(let U=0;U<4;U++)M+=de(-.51,.51),w=w.clone().addScaledVector(an(M,A+de(-.32,.32)+(U===0?.46:-.11)),S*.25),I.push(w);const D=(r?.53+.37*T:.59+.56*T)*de(.81,1.22);t.trunk(I,l*.47*(1.18-T),.005,e?3:5);for(let U=1;U<=4;U++){const B=I[U],O=M+(U%2?1:-1)*de(.54,1.29),Z=S*de(.19,.5),q=B.clone().addScaledVector(an(O,de(-.05,.73)),Z*.64),se=q.clone().addScaledVector(an(O+de(-.63,.63),de(-.31,.42)),Z*.59);if(e||t.trunk([B,q,se],r?.006:.013,.0033,3),e){const ve=(r?.88:o?1.24:2.06)*de(.83,1.1);n.blade(B,an(O,de(-.52,.43)),ve,ve*.97,U%2+8,m(D),de(-1.26,1.16),!1);continue}const ie=a&&E<7&&U>1;for(let ve=0;ve<3;ve++){const fe=O+de(-1.23,1.23),j=de(-.49,.7),J=ve===0?q:se;if(ie&&ve===2)y(J,fe,j*.48,de(.21,.395),D);else{const oe=an(fe,j),$=(r?.43:o?.695:1.222)*de(.73,1.32),Q=(o||r?4:8)+Math.floor(de(0,o||r?4:2));n.blade(J,oe,$,$*de(.89,1.12),Q,m(D*de(.79,1.19)),de(-1.35,1.28),!r)}}}}}if(a){const E=de;de=Ut(759835+31*s);for(let T=0;T<6;T++){let C=h[3+T%3],w=pt*T/6+de(-.36,.25);for(let M=0;M<5;M++){w+=de(-.35,.33);const S=C.clone().addScaledVector(an(w,.55-.185*M),de(.29,.44));if(t.line(C,S,.034-.0056*M,.029-.0056*M,P(1,.72,.73),5),M>1)for(const A of[-1,1]){const I=w+A*de(.52,1.24),D=S.clone().addScaledVector(an(I,de(-.46,.22)),de(.18,.42));t.line(S,D,.007,.003,p,4),y(D,I,de(-.392,.18),de(.238,.35),de(.83,1.07)),y(D,I+A*.57,de(-.25,.31),de(.23,.334),de(.78,1.21))}C=S}}de=E}const x=t.build();x.userData.roots=[g,v];const _=n.build();if(i){const E=_.attributes.color;for(let T=0;T<E.count;T++)E.setX(T,-1)}return _.userData.tree=s,[x,_]}const ds=be.smoothstep;function To(s,e){const t=(s/mt%1+1)%1*120;return e<0?ds(t,59,72)*(1-ds(t,92,103)):ds(t,29,43)*(1-ds(t,60,73))}function dr(s,e){const t=s/mt*pt,n=Math.abs(e),i=Math.max(0,n-1.95),r=To(s,e),o=.41*Math.sin(4*t+e*.44)+.24*Math.sin(7*t-.71*e)+.148*Math.sin(13*t+1.1*e)+.067*Math.sin(37*t-.94*e),a=e<0?.171+.115*Math.cos(t*2+.2)-.61*r:.249+.153*Math.cos(3*t-1.51)-.43*r;let c=-.61+o*ds(i,0,3.52)+i*a+.38*Math.sin(e*1.45+t*5)*ds(i,1,5);if(n>13){const l=e<0?-11.2:-2;c=be.lerp(c,l+2.31*Math.cos(t*2-e*.14)+1.44*Math.sin(3*t+e*.34)+2.2*Math.cos(7*t+e*.23),ds(n,13,35));const u=(h,f)=>Math.exp(-(((n-h)/f)**2));c+=u(47+7*Math.sin(3*t),9)*(9.2+3.68*Math.sin(2*t+.2)+3*Math.cos(4*t-.73)),c+=u(84+8*Math.sin(t*3),15)*(20.6+4.7*Math.cos(2*t)+4.03*Math.sin(5*t+.26)),c+=u(133+9*Math.cos(2*t),23)*(31+6.5*Math.cos(t-.26)+4*Math.sin(4*t)),c+=o*2.12+.41*Math.sin(21*t+e*.99)}return n>146&&e<0&&(c+=Math.exp(-(((n-178)/14)**2))*(55.5+4.8*Math.sin(t*2+.3)+4*Math.cos(t*3-.94)+2.39*Math.sin(5*t+1.3))),c}function Yf(s,e){const t=s/mt*pt,n=38.7+3.34*Math.sin(t*2+.59)+2.31*Math.cos(t*3-.63),i=1.12*Math.sin(t*6+.62)+.88*Math.sin(t*9-1.65)+.58*Math.sin(t*17+.41)+.38*Math.cos(t*29-1.1)+.213*Math.cos(t*45);return n+i-.123*(e+178)**2}function El(s=!1,e=0){const t=new Fn,n=new Fn,i=[0,.74,1.19,1.46,1.77,2,2.3,2.75];for(let h=3;h<=160;h+=h<12?.66:h<32?1.32:h<66?1.9:3.4)i.push(h);const r=[-204,-197,-191,-186,-183,-180,-178,-176,-173,-170,-167,-164,-161,...i.slice(1).reverse().map(h=>-h),...i];for(let h=0;h<=230;h++){const f=h*mt/230;Dt(f);for(let d=0;d<r.length;d++){const g=r[d],v=Math.abs(g),m=v<=2,p=m?-.218-Math.max(0,v-1.15)*.45:dr(f,g),y=gc(f,g,p);h&&d&&t.quad(t.len-r.length-1,r.length);const x=P(m?2:1,de(.72,1.21),de(.81,1.21));g<=-173&&g>=-186?x.z=Yf(f,g)-p:g<-140&&(x.z=0),t.v(y,je,g,f,x)}}const o=P(.277,.282,.261),a=P(.137,.065,.039),c=P(.204,.161,.135),l=P(.038,.04,.037);for(let h of[-1,1]){let f=Dt(0).to(.7175*h,0);for(let d=1;d<=240;d++){let g=Dt(d*mt/240).to(.7175*h,0);n.line(f,g,.039,.039,o),n.line(f.clone().addScaledVector(je,-.064),g.clone().addScaledVector(je,-.064),.036,.036,a,4),f=g}}for(let h=0;h<180;h++){let f=h*mt/180,d=Dt(f);const g=n.len;for(let[v,m]of[[-1.154,-.104],[1.154,-.104],[-1.154,.104],[1.154,.104]])n.v(d.to(v,-.112).addScaledVector(d.f,m),je,0,0,c);n.quad(g,2);for(const v of[-1,1]){const m=n.len;for(const y of[-.112,-.231])for(const x of[-1,1])n.v(d.to(x*1.154,y).addScaledVector(d.f,v*.104),d.f.clone().multiplyScalar(v),x,y,c.clone().multiplyScalar(.38));n.quad(m,2);const p=n.len;for(const y of[-.112,-.231])for(const x of[-1,1])n.v(d.to(1.154*v,y).addScaledVector(d.f,x*.104),d.across.clone().multiplyScalar(v),x,y,c.clone().multiplyScalar(.58));n.quad(p,2)}for(let v of[-1,1])n.line(d.to(.59*v,-.106),d.to(.837*v,-.106),.026,.026,l,4)}for(let h=0;h<6;h++){let f=h*mt/6+8,d=Dt(f),g=s||h%3?2.83:-2.83;if(!(e===4&&f>46&&f<97)){const v=P(.28,.247,.184);n.line(d.to(g,-.64),d.to(g,6.94),.148,.092,v,10);for(let m of[.51,2.34,5.57,6.07])n.line(d.to(g,m),d.to(g,m+.087),.147,.147,l,9);for(let m=0;m<4;m++)n.line(d.to(g,.61+.205*m),d.to(g,.704+.205*m),.148,.148,P(.72,.497,.044),10);n.line(d.to(g,5.73),d.to(-.49*Math.sign(g),5.73),.043,.043,o),n.line(d.to(g,4.41),d.to(.94*Math.sign(g),5.73),.034,.034,o),n.line(d.to(0,5.73),d.to(0,5.12),.016,.016,l);for(let m=0;m<5;m++)n.line(d.to(.62*Math.sign(g),5.62-m*.073),d.to(.62*Math.sign(g),5.67-m*.073),.076,.069,o,8)}for(let v=0;v<12;v++){const m=(p,y)=>Dt(f+p*mt/6).to(0,y-(y>5.5?.31:.056)*Math.sin(p*Math.PI));for(let p of[5.12,5.76])n.line(m(v/12,p),m((v+1)/12,p),.01,.01,l,4)}}for(let h=0;h<11740;h++){const f=de(0,mt),d=de(-1.958,1.958);if(e*mt+f>=814&&e*mt+f<=846||Math.abs(d)<1.12&&Math.abs((f+mt/360)%(mt/180)-mt/360)<.1)continue;const g=Dt(f),v=de(.026,.074),m=-.222-Math.max(0,Math.abs(d)-1.15)*.45,p=g.to(d,m),y=P(.132,.129,.12).multiplyScalar(de(.51,1.76)),x=n.len;n.v(p.clone().addScaledVector(je,v*de(.41,1.08)),je,d,f,y);for(let _=0;_<4;_++){const E=_*pt/3+h,T=an(E,.14);n.v(p.clone().addScaledVector(T,v).addScaledVector(je,-.025),T,d,f,y.clone().multiplyScalar(.47)),_&&n.indices.push(x,x+_,x+_+1)}}const u=t.build();return u.computeVertexNormals(),[u,n.build()]}function Zv(){const s=new Fn;for(let e of[-1,1]){const t=e<0?154:100;for(let n=0;n<(e<0?8500:2780);n++){const i=de(0,mt),r=(e<0&&n>7100?de(25,64):de(18,t))*e,o=gc(i,r,dr(i,r)),a=de()<.26,c=de(0,pt),l=(a?de(3.3,6.78):de(2.65,4.91))*(1-.28*ds(Math.abs(r),45,140)),u=(.95+.34*Math.cos(2.6*r+i*.51)+de(-.33,.36))*(a?.74:1),h=P(de(.6,.97),u,de(.77,1.18)),f=12+Math.floor(de(0,4));for(let d=0;d<3;d++){const g=c+d*2.34,v=l*(1-d*.165),m=o.clone().addScaledVector(je,v*.55).addScaledVector(an(g),d*.492),p=P(.21*Math.cos(g),1,.21*Math.sin(g)).normalize();s.blade(m,p,v*1.18,v*(a?.61:1.115),f,h,g,!1)}}}for(let e=0;e<1740;e++){const t=de(0,mt),n=de(-179.7,-174.8),i=de(1.46,4.49),r=gc(t,n,Yf(t,n)+i*.264),o=de(-.135,.135),a=P(o,1,.062).normalize(),c=de(1.24,3.07);for(const l of[0,1.84])s.blade(r,a,i,c,12+Math.floor(de(0,4)),P(2,de(.27,1.71),1),l,!1)}return s.build()}function gc(s,e,t){const n=Dt(s),i=ds(Math.abs(e),12,40),r=s/mt*pt/Mn;return n.to(e,t).lerp(n.p.clone().addScaledVector(P(Math.cos(r),0,Math.sin(r)),e).addScaledVector(je,t),i)}function Kv(){const s=new zi(1,2),e=s.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),i=e.getY(t),r=e.getZ(t),o=1+.107*Math.sin(3*n+4*i)*Math.cos(6*r-1)+.054*Math.sin(12*n-4*i)*Math.sin(14*r+1);e.setXYZ(t,n*o+.22*i,i*o,r*o)}return s.computeVertexNormals(),s.setAttribute("color",new at(new Float32Array(e.count*3).fill(1),3)),s}function gh(s,e=!1){de=Ut(89025);const t=mi(s,"wood"),n=mi(s,"leaf"),i=mi(s,"rock"),r=Array.from({length:2},(l,u)=>Array.from({length:5},(h,f)=>Yv(f,u))),o=[],a=Kv(),c=12;for(let l=0;l<c;l++){const u=[new gt,new gt],h=l*mt/c,f=h+mt/c,d=Dt((h+f)/2).p,g=[[],[],[],[],[]],v=[],m=new Fn,p=new Fn,y=new Fn,x=new Ht;for(let w of[-1,1]){const M=(S,A,I,D)=>{const U=w*A,B=Dt(S);x.position.copy(B.to(U,dr(S,U)-.21)),x.rotation.set(de(-.034,.034),de(0,pt),de(-.039,.039)),x.scale.set(D*de(.88,1.1),D*de(.78,1.31),D),x.updateMatrix();const O=de(.76,1.17);g[I].push([x.matrix.clone(),new st(de(.91,1.08),O,de(.86,1.1))])};for(let S=0;S<(w>0?5:8);S++){const A=de(h,f),I=To(A,w),D=w<0&&A<34;if(de()<I*(w>0?1.24:.981))continue;const U=S<4,B=w<0&&A>29&&A<66,O=U?de(D?3.68:4.08,6.51):de(6.89,14.25),Z=de()<(D?.52:B?.108:.27),q=Z?3:U?Math.floor(de(0,2)):2;M(A,O,q,U&&!Z?de(.77,1.07):de(.76,1.32))}for(let S=0;S<(w>0?4:7);S++){const A=de(h,f),I=de(12.31,27.6);de()<To(A,w)*1.19||M(A,I,de()<.63?3:2,de(.88,1.49))}if(w>0)for(const S of[36.3,42.8,57.6,61.9,73,86,93,97,113])S>=h&&S<f&&M(S,4.6,0,.94);if(w<0)for(const S of[3,13.4,24,33,36,41,45,49.6,54.3,59,64,68,73,94,99,107,115])S>=h&&S<f&&M(S,de(3.92,5.35),0,de(.76,.92));for(let S=0;S<12;S++){const A=de(h,f),I=de(2.9,9.9);de()<.69*To(A,w)||M(A,I,4,de(.52,1.26))}for(let S=0;S<32;S++){const A=de(h,f),I=w*de(2.22,11.41),D=Dt(A),B=S<7&&Math.abs(I)>4?de(.98,2.19):de(.151,.89);x.position.copy(D.to(I,dr(A,I)-.16*B)),x.scale.set(B*de(.65,1.12),B*de(.39,.99),B*de(.53,1.3)),x.rotation.set(de(-.59,.59),de(0,pt),de(-.44,.44)),x.updateMatrix(),v.push(x.matrix.clone())}for(let S=0;S<141;S++){const A=de(h,f),I=w*de(1.98,5.23),D=Dt(A).to(I,dr(A,I)-.067),U=de(.24,.88)*(.77+.28*Math.sin(.86*A+I));let B=de(0,pt);for(let O=0;O<5;O++){const Z=U*de(.66,1.43);B+=2.38,m.blade(D,an(B,de(.45,3.58)),Z,Z*de(.49,1.21),O<4?11:7,P(.93,de(.49,.92),1),de(-.76,.7),!0)}}for(let S=0;S<(w>0?11:22);S++){const A=de(h,f),I=w*de(15,34);if(de()<To(A,w)*1.31)continue;const D=gc(A,I,dr(A,I)-.81),B=D.clone().addScaledVector(je,de(9,18)).clone().addScaledVector(an(de(0,pt)),de(.1,.69));y.line(D,B,de(.097,.362),.022,P(2.44,.8,.86),5);for(let O=0;O<4;O++)p.blade(B,an(O*1.78,de(.61,2.4)),3.3,3.7,8+O%2,P(.79,.68,.96),.87*O)}if(w===-1&&e){v.length=m.xyz.length=m.norm.length=m.uv.length=m.colors.length=m.indices.length=0,p.xyz.length=p.norm.length=p.uv.length=p.colors.length=p.indices.length=0,y.xyz.length=y.norm.length=y.uv.length=y.colors.length=y.indices.length=0;for(const S of g)S.length=0}}const _=new mn(a,i,v.length);v.forEach((w,M)=>_.setMatrixAt(M,w)),_.computeBoundingSphere();const E=new it(m.build(),n);E.renderOrder=5,u[0].add(_,E);const T=new it(p.build(),n);T.renderOrder=5,u[0].add(T),u[1].add(T.clone());const C=new it(y.build(),t);u[0].add(C),u[1].add(C.clone(),_.clone());for(let w=0;w<2;w++)for(let M=0;M<5;M++){const S=g[M];if(S.length)for(let A=0;A<2;A++){const I=new mn(r[w][M][A],A?n:t,S.length);S.forEach(([D,U],B)=>{I.setMatrixAt(B,D),I.setColorAt(B,U)}),I.computeBoundingSphere(),I.renderOrder=A?4:2,u[w].add(I)}}o.push({near:u[0],far:u[1],mid:d})}return{units:o,foliage:n,wood:t,rockMat:i,blueprints:r,stone:a}}function Wa(s,e,t=!1){const n=s.clone(),i=n.attributes.uv,r=n.attributes.position,o=n.attributes.color;for(let l=0;l<r.count;l++){const u=e*mt+i.getY(l),h=i.getX(l),f=be.smoothstep(u,792,813.9)*(1-be.smoothstep(u,t?1090:987,t?1100:1016)),d=be.smoothstep(u,813.54,814)*(1-be.smoothstep(u,846,846.46)),g=Math.max(d*(1-be.smoothstep(h,23,46)),f*be.smoothstep(-h,2,4));if(!g)continue;const m=-1.78-Math.min(15,.99*Math.max(0,-h-1.8))+.12*Math.sin(u*.56+h);r.setY(l,be.lerp(r.getY(l),be.lerp(m,-19,d),g)),h<-138&&o.setZ(l,o.getZ(l)*(1-g))}const a=n.index,c=[];for(let l=0;l<a.count;l+=3){const u=a.getX(l),h=a.getX(l+1),f=a.getX(l+2),d=(i.getY(u)+i.getY(h)+i.getY(f))/3+e*mt;d>=814&&d<=846&&i.getX(u)<15||c.push(u,h,f)}return n.setIndex(c),n.computeVertexNormals(),n}function Jv(s,e,t){const n=gh(e),{units:i,foliage:r}=n,[o,a]=El(),c=gh(e,!0),l=c.units,[,u]=El(!0),h=mi(e,"rail"),f=[1,2].map(O=>Uv(o.clone(),O)),d=Lv(f),g=[5,6].map(O=>Xv(o.clone(),O)),v=[Wa(g[1],6),Wa(o,7),Wa(o,8)],m={},p=new gt;s.add(p);const y=Pv(p,n,t,d),x=mi(e,"land"),_=new it(Zv(),mi(e,"ridge"));_.renderOrder=6;const E=Sv(e);E.layers.enable(2),s.add(E);const T=[],C=G0(),w=[],M=Fv(),S=new gt;S.position.copy(ji),s.add(S);for(let O=-1;O<=1;O++){const Z=new gt;Z.rotation.y=-O*pt/Mn;const q=new gt;q.position.copy(ji).negate(),Z.add(q);const se=new it(o,x),ie=new it(a,h),ve=_.clone();q.add(ve,se,ie),w.push({id:O,land:C.mesh(se,12,2),rail:C.mesh(ie,8,.1),ridge:(fe=>j=>{j?fe():ve.visible=!1})(C.mesh(ve,12,2))}),S.add(Z);for(let fe=0;fe<i.length;fe++)for(const j of[!0,!1]){const J=(j?i:l)[fe],oe=J.mid.clone().sub(ji).applyAxisAngle(je,Z.rotation.y).add(ji);let $=O?J.near.clone():J.near,Q=O?J.far.clone():J.far;$.traverse(xe=>{xe instanceof it&&xe.material.name==="leaf"&&(xe.renderOrder=4)}),Q.traverse(xe=>{xe instanceof it&&xe.material.name==="leaf"&&(xe.renderOrder=5)});const ge={weight:1};for(const xe of[$,Q])xe.traverse(Te=>{Te instanceof it&&(Te.onBeforeRender=(Ne,Ke,V,rt,Xe)=>{const Ge=Xe;if(!Ge.uniforms?.uCoverage)return;const Fe=ge.weight;Ge.uniforms.uCoverage.value=xe===$?Fe:Fe===0?1:Fe-1,Ge.uniformsNeedUpdate=!0},Te.onAfterRender=(Ne,Ke,V,rt,Xe)=>{const Ge=Xe;Ge.uniforms?.uCoverage&&(Ge.uniforms.uCoverage.value=1,Ge.uniformsNeedUpdate=!0)})});q.add($,Q),T.push({slot:O,q:fe,plain:j,near:$,far:Q,mid:oe,transition:ge})}}const A=[r,c.foliage];let I=!1,D=-1;const U=Wa(o,8,!0);return{show:(O,Z,q=t?0:2,se=!1)=>{if(q===0!==I){I=q===0;for(const fe of A)I?fe.defines.RAIL_ECO=1:delete fe.defines.RAIL_ECO,fe.needsUpdate=!0}O!==D&&(S.rotation.y=-O*pt/Mn,S.updateWorldMatrix(!0,!0),S.traverse(fe=>{fe!==S&&(fe.matrixAutoUpdate=!1)}),D=O),M.start(Z),C.start(Z);const ie=Z.getWorldPosition(P());y(ie,Z,q);const ve=ie.sub(ji).applyAxisAngle(je,O*pt/Mn).add(ji);for(let fe of w){const j=(fe.id+O+Mn)%Mn;fe.land(se&&j===8?U:v[j-6]||g[j-5]||f[j-1]||o),fe.ridge(j<5||j>8),(j===4||j===6||j===7)&&(m[j]??=El(j!==4,j)[1]),fe.rail(m[j]??([1,2,8].includes(j)?u:a))}for(let fe of T){const j=(O+fe.slot+Mn)%Mn,J=mt*(j+(fe.q+.5)/12),oe=Nv(j,fe.q)||qv(j,fe.q)||J>790&&J<990;if(se&&J>972||oe===fe.plain||J>796&&J<856||J>516&&J<588){fe.near.visible=fe.far.visible=!1;continue}const $=fe.mid.distanceTo(ve),Q=[8.6,15.5,24][q],ge=1-be.smoothstep($,Q-2.1,Q+2.1);fe.transition.weight=ge,fe.near.visible=ge>0,fe.far.visible=ge<1&&$<[45,66,87][q],fe.near.visible&&M.run(fe.near),fe.far.visible&&M.run(fe.far)}},surface:d,groveKit:n,stream:S,groveRoot:p}}function Qv(s,e){const t=new Vt(e,s),n=t.block.bind(t);n("stone",-3.88,Ci(0)-1.5,0,4.82,2.99,25.2,1,0,-Math.atan(Ci(1)-Ci(0)));for(let f=-12;f<=12;f++)n("mortar",-3.81,Ci(f)-.072,f,4.64,.139,.994,1,0,.00664),n("gold",-2.031,Ci(f)+.004,f,.204,.012,.995,.97,0,.00664),n("chalk",-1.574,Ci(f)+.002,f,.131,.017,.994,1,0,.00664),Math.abs(f)>1&&n("bark",-5.96,1.27,f,.14,2.91,.97,.9);for(const f of[-1,1]){for(let d=0;d<22;d++)n("cedar",-5.857,.57,f*(1.66+d*.487),.102,1.45,.48,1.27);for(let d of[1.52,3.11,7.8,12.1])n("bark",-5.74,1.41,d*f,.19,3.17,.18),d===3.11&&n("cedar",-4.85,1.47,d*f,.218,3.16,.218);n("bark",-4,2.58,f*3.11,4.36,.19,.157),n("bark",-6.94,1.19,f*1.58,2.12,2.53,.15);for(const d of[.42,.94])n("copper",-3.96,d,f*12.42,4.43,.05,.051);for(let d of[-2,-3.9,-5.91])t.post("copper",d,12.42*f,-.17,1.16,.046);n("mizu",-5.725,1.81,f*9.36,2.61,1.04,.046,.938,xt/2)}n("bark",-4.78,2.719,0,.244,.32,24.9),n("bark",-2.4,2.786,0,.17,.21,24.95),n("mizu",-4.714,2.329,0,1.52,.593,.077,.971,xt/2),n("mizu",-8.53,2.24,0,1.93,.748,.067,1,-xt/2),n("cedar",-8.41,2.72,0,.219,.25,5.48);for(let f of[-1,1])n("cedar",-8.41,1.26,1.69*f,.22,2.78,.22),n("stone",-8.41,.23,1.69*f,.29,.74,.29),n("bark",-8.41,1.34,2.15*f,.14,2.42,.811);for(let f of[-10,-5,0,5,10])n("paper",-3.53,2.61,f,.14,.08,1.38);Bi(t,-4.17,2.78,0,4.34,25.46,.77,!1),Bi(t,-7.41,2.673,0,3.58,5.47,.82),n("brass",-5.78,1.53,4.74,.18,1.38,1.096),n("mizuBoard",-5.671,1.53,4.74,.859,1.213,.04,1.39,xt/2),n("journeyPrint",-5.745,1.65,-3.94,.868,1.214,.033,1.15,xt/2);const i=new it(new Sn(.975,1.29),new $t({roughness:.07,metalness:.43,transparent:!0,opacity:.113,depthWrite:!1}));i.position.set(-5.637,1.54,4.74),i.rotation.y=xt/2,s.add(i);const r=new ki(.321,.021,6,39),o=new wt().setFromAxisAngle(je,xt/2),a=P(-7.14,.32,-2.18),c=P(-7.14,.32,-3.22),l=P(-7.14,.267,-2.68);for(const f of[a,c]){t.part("ink",r,f,P(1,1,1),o);for(let d=0;d<12;d++)t.beam("steel",f,f.clone().add(P(0,.309*Math.cos(d*xt/6),.309*Math.sin(d*xt/6))),.004);t.beam("copper",f,l,.017)}const u=P(a.x,.86,-2.59),h=P(a.x,.91,-3.104);for(const f of[a,l])t.beam("copper",f,u,.021);for(const f of[c,l,u])t.beam("copper",f,h,.023);t.beam("steel",h.clone().add(P(.225,0,0)),h.clone().add(P(-.225,0,0)),.022),n("bark",a.x,.89,-2.59,.14,.052,.24,1,0,0,0,!0),n("steel",a.x,.696,a.z,.169,.021,.41),t.finish()}function ex(s,e){const t=Ut(546174),n=[];for(const[i,[r,o,a,c,l]]of z0.entries()){const u=Ei(r,o)+.39,h=new Vt(e,s,r,u,o,l),f=h.block.bind(h),d=[3.51,4.36,3.74,4.77,3.64,3.04][i],g=t(.76,1.14);f("slate",0,-1.28,0,a+.09,2.71,c+.13,.773),f("chalk",0,d*.5,0,a,d,c,g),Bi(h,0,d+.039,0,a+1.29,c+1.28,t(1.1,1.73),i%3!==2);for(const v of[-1,1]){const m=(a*.5+.063)*v;f("bark",m,.405,0,.116,.68,c);for(let p=-1;p<=1;p++){f("pane",m,1.57,c*p*.286,.128,1.64,c*.261,.743);for(let y=0;y<=6;y++)f("cedar",m+v*.069,1.57,c*p*.286+(y-3)*c*.042,.052,1.69,y%3?.021:.058,1.5)}for(let p of[.77,1.35,2.37,2.69,d-.27])f("bark",m+v*.067,p,0,.103,.097,c+.17);for(let p=-2;p<=2;p++)f("cedar",m+v*.042,d*.48,p*c*.245,.151,d*.971,.142);f("roof",m+v*.347,2.61,0,.97,.098,c+.59,.95,0,0,-v*.22),f("cedar",0,1.022,v*c*.5,a+.14,1.89,.11,.89),f("bark",0,2.107,v*c*.5,a+.22,.18,.21);for(let p of[-1,1]){f("bark",p*a*.482,d*.48,v*c*.5,.17,d*.971,.17),f("pane",p*a*.271,1.58,v*(c*.5+.06),a*.282,1.38,.065);for(let y=-3;y<=3;y++)f("cedar",p*a*.271+y*a*.044,1.59,v*(c*.5+.13),.052,1.47,.08)}h.post("copper",m+v*.13,(c*.5+.66)*v,-.54,d+.53,.049);for(let p=0;p<20;p++)h.post("copper",m+v*.13,(c*.5+.66)*v,.15*p,.069,.064);for(let p=0;p<4;p++){if(i===1&&v===-1)continue;const y=P(m+v*.69,-.11,p*.53-.73);h.beam("vermilion",y.clone().add(P(0,.32,0)),y,.197,.55,1);for(let x=0;x<8;x++)h.beam("leaf",y.clone().add(P(0,.28,0)),y.clone().add(P(.167*Math.sin(x*2.41),t(.51,.81),.184*Math.cos(x*2.41))),.097,1.13,1)}for(let p=-1;p<=1;p++)f("mortar",0,1+p*.36,v*c*.5,a*.172,.25,.16,.55);f("cedar",m+v*.46,-.11,0,.86,.177,c*.777,.81)}n.push(h.finish())}return n}function tx(s,e){const t=new gt;s.add(t),Qv(t,e);const n=ex(s,e),i=new Vt(e,s),r=i.block.bind(i),o=Ut(2417),a=Wi.map((l,u)=>{const h=(g,v)=>v.clone().sub(g).setY(0).normalize().cross(je).negate(),f=u?h(Wi[u-1],l):h(l,Wi[1]),d=u+1<Wi.length?h(l,Wi[u+1]):f;return f.clone().add(d).multiplyScalar(1.42/(1+f.dot(d)))}),c=Wi.slice(1).map((l,u)=>{const h=new Wn,f=h.attributes.position;for(let d=0;d<f.count;d++){const g=u+ +(f.getZ(d)>0),v=Math.sign(f.getX(d)),m=Wi[g].clone().addScaledVector(a[g],v);f.setXYZ(d,m.x,m.y+(f.getY(d)-.5)*.31-.006,m.z)}return h.computeVertexNormals(),h});i.part("slate",mc(c),P(),P(1,1,1));for(const{a:l,b:u,x:h,z:f,j:d,r:g}of kf){const v=Math.atan2(h,f),m=-Math.atan2(u.y-l.y,Math.hypot(h,f)),p=l.distanceTo(u),y=l.clone().lerp(u,.5);if(d===1||d===3){const _=Math.ceil(p/.201);for(let E=0;E<_;E++){const T=l.clone().lerp(u,(E+.5)/_);if(r("cedar",T.x,T.y-.064,T.z,g*2+o(-.02,.016),.128,p/_-.006,o(.99,1.74),v),E%3===0)for(const C of[-1,1])i.post("copper",T.x+C*(g-.16)*Math.cos(v),T.z-C*(g-.16)*Math.sin(v),T.y-.012,.013,.012)}for(const E of[-1,1]){const T=P(E*(g-.108),0,0).applyAxisAngle(je,v),C=l.clone().add(T),w=u.clone().add(T);for(let S=0;S<=6;S++){const A=C.clone().lerp(w,S/6),I=d===1?.92:S===6?.22:.35;i.post("bark",A.x,A.z,ri-1.71,A.y-ri+1.71+I,.088,1.28),i.post("copper",A.x,A.z,A.y+I-.066,.076,.099)}const M=(S,A,I=0,D=1)=>i.beam("cedar",C.clone().lerp(w,I).add(P(0,S,0)),C.clone().lerp(w,D).add(P(0,S,0)),A,1.34,3);M(-.195,.178),d===1?(M(.846,.11),M(.45,.061),M(.19,.061)):(M(.092,.114),M(.271,.063,0,4/6))}continue}const x=d===2?"dust":d===4?"slate":"mortar";if(d!==4&&r(x,y.x,y.y-.156,y.z,2*g,.31,p+.058,d===0?.463:.809,v,m),d!==4)for(const _ of[l,u])i.beam(x,_.clone().add(P(0,-.32,0)),_.clone().add(P(0,-.005,0)),g,.86,2);for(const _ of[-1,1]){const E=P(_*(g-.081),0,0).applyAxisAngle(je,v);if(r("stone",y.x+E.x,y.y-.061,y.z+E.z,.17,.151,p,1.31,v,m),d||r("ink",y.x+E.x*.912,y.y-.004,y.z+E.z*.912,.066,.016,p,.67,v,m),d===0&&y.z>8&&y.z<56||d===4&&y.z<40||d===2&&_===1&&y.x<-9){const T=Math.ceil(p/.69),C=p/T;for(let w=0;w<T;w++){const M=l.clone().lerp(u,(w+.5)/T).addScaledVector(E,1.21),S=d===2?.265:.456;r("slate",M.x,M.y+S-.43,M.z,.427,.834,C-.012,o(.69,1.25),v,m),r("stone",M.x,M.y+S,M.z,.445,.068,C-.014,1.12,v,m)}}}}for(const[l,u,h,f]of[[-13,3.8,1.32,1],[-9,59.85,-.4,1],[-30.21,82.21,xt,1],[-32,39,xt*.4,0]]){const d=Ss(l,u).y;i.post("bark",l,u,d-1,2.47,.074),r(f?"lakeWay":"lakeHome",l,d+1.31,u,1.26,.31,.071,1,h)}for(const[l,u]of Nf.entries()){const h=l?Ss(u.x,u.z).y:Ci(u.z),f=new Vt(e,s,u.x,h,u.z,u.yaw+xt/2);ua(f,0,0,0),f.finish(),l===1&&r("stone",u.x,h-.33,u.z,2.47,.628,2.51,.94,u.yaw)}return i.finish(),l=>{t.visible=l.distanceToSquared(P())<127**2;for(const u of n)u.visible=u.position.distanceToSquared(l)<146**2}}const vh=s=>174+11*Math.sin(3*s)+9*Math.sin(7*s+.8)+4*Math.cos(11*s);function Zf(s,e){const t=Math.sin(s*1.166)*.54+Math.sin(e*1.738)*.39;return P(s,fs(s)-.059,zn(s)+t*si(s))}function nx(s,e,t,n){const i=new Nn(79,1.79,.094,304);i.layers.set(2);const r=new ys(2,2,{depthBuffer:!0});r.texture.colorSpace=dn;const o=new Ye,a={...n,projection:{value:o},mirror:{value:r.texture},hasMirror:{value:0}},c=Un.p.y+ri,l=P(),u=D=>{const U=D?342:154,B=D?14:62,O=new Sn(1,1,U,B),Z=O.attributes.position,q=O.attributes.uv,se=[],ie=Array.from({length:29},(J,oe)=>Zf(-33.19+oe*2.63,oe)),ve=[Yo,O0].flatMap(([J,oe])=>{const $=oe.clone().sub(J).cross(je).normalize().multiplyScalar(J===Yo[0]?1.072:1.542);return Array.from({length:7},(Q,ge)=>[1,-1].map(xe=>J.clone().lerp(oe,ge/6).addScaledVector($,xe))).flat()});for(let J=0;J<=B;J++)for(let oe=0;oe<=U;oe++){const $=J*(U+1)+oe,Q=J/B,ge=D?oe/U*110-45:Jn(-92+318*oe/U)+1.33-Q*Q*279,xe=D?zn(ge)+(2*Q-1)*(si(ge)+.85):-92+318*oe/U,Te=D?fs(ge)+.013:ri;Z.setXYZ($,ge,Te,xe);const Ne=D?si(ge)-Math.abs(xe-zn(ge)):Jn(xe)-ge,Ke=D?Math.max(0,(fs(ge+1.3)-fs(ge-.26))/.24):0;let V=0,rt=0;for(const Xe of D?ie:ve){const Ge=D?.84:1.54,Fe=Math.hypot((ge-Xe.x+(D?.44:0))*.79,xe-Xe.z)/Ge;V=Math.max(V,1-Fe),D&&(rt=Math.max(rt,1-Math.hypot((ge-Xe.x+1.11)*.53,(xe-Xe.z)*1.66)))}se.push(Math.max(0,V),Math.max(0,rt),Ke),q.setXY($,Ne,D?2*Q-1:xe)}O.setAttribute("wake",new at(se,3));const fe=new fn({name:D?"入湖溪":"水鏡湖",transparent:!0,depthWrite:!1,side:2,uniforms:a,defines:D?{RUNNING:1}:{},vertexShader:`attribute vec3 wake;varying vec3 world,ws,site; varying vec2 ed;
   void main(){ed=uv;site=position;ws=wake;world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`uniform vec4 uStorm,uDay,uDrip;uniform vec3 uMist;uniform float uTier;uniform float uTime,uSeason,uBeam,hasMirror; uniform sampler2D uStrata,uMoss,mirror; uniform vec3 uSun; uniform mat4 projection;
   varying vec3 world,ws,site; varying vec2 ed;
   ${co}
   void main(){
    vec3 eye=normalize(cameraPosition-world);
    float t=uTime;
    float distanceEye=distance(cameraPosition,world);
    float wind=gust(world.xz*.47,t*.83);
    float scale=1.-smoothstep(23.,128.,distanceEye);
    float b=max(ed.x,.0);
    vec2 drift=vec2(-.81,.42);
    vec2 coord=world.xz;
    float rough=1.21*uStorm.z+.19*uDrip.x+.039+.83*wind+.267*ws.x;
    #ifdef RUNNING
    coord=vec2(site.x+t*(.88-.39*ws.y)+.49*ed.y,ed.y*4.);
    drift=vec2(-1.,.0); rough=.53+.54*ws.z+.27*wind;
    #endif
    vec2 fine=texture2D(uStrata,coord*vec2(.201,.509)-drift*t*.12).rb-.5;
    vec2 noise=texture2D(uMoss,coord*.52+drift*t*.095).bg-.5;
    float longWave=dot(coord,vec2(.64,-.28))*3.-t*1.47+fine.x*.26;
    float small=sin(dot(coord,vec2(4.71,15.9))+.72*t+3.8*fine.y);
    vec2 slope=(.14*fine+.118*noise+.048*drift*cos(longWave)+.036*small)*rough*(.39+.61*scale);
    if(uTier>.5&&uStorm.z>.012){
      vec2 cell=world.xz*4.6;
      float seed=fract(sin(dot(floor(cell),vec2(23.62,62.74)))*482.41);
      float ring=fract(t*1.73+seed*6.);
      vec2 disk=fract(cell)-.5; float rr=length(disk);
      slope+=disk*.43*exp(-1250.*pow(abs(rr-ring*.44),2.))*(1.-ring)*step(seed,uStorm.z);
    }
    vec3 norm=normalize(vec3(slope.x,1.,slope.y));
    float cosA=max(.0,dot(eye,norm));
    float fres=.069+.931*pow(1.-cosA,3.38);
    vec3 ray=reflect(-eye,norm);
    float clouds=texture2D(uStrata,(world.xz+vec2(6.3,-2.71)*t)*.0017).b;
    float sparkle=pow(max(.0,dot(uSun,ray)),660.);
    vec3 deep=mix(vec3(.026,.206,.169),vec3(.013,.092,.112),smoothstep(.32,8.,b));
    deep*=.62+.64*uBeam+.32*clouds;
    vec3 sky=mix(vec3(.33,.528,.661),vec3(.056,.21,.46),smoothstep(.01,.79,ray.y));
    float winter=step(2.5,uSeason);
    sky+=.115*winter;
    deep*=uDay.z;sky*=uDay.z;sky+=vec3(.67,.22,.079)*uDay.y;
    #ifdef RUNNING
    float turbulence=.8*ws.x+.74*ws.z+.15*ws.y;
    float foam=smoothstep(.56,1.07,turbulence+noise.x*1.54+fine.y*1.18)*smoothstep(.05,.71,turbulence);
    float trace=smoothstep(.16,.57,noise.y+fine.x);
    vec3 c=mix(deep,sky,.09+.75*fres);
    c=mix(c,vec3(.94,1.09,1.18)*uDay.z,foam*.77+.18*trace);
    float alpha=clamp(.297+.37*fres+.29*foam+.14*trace+.18*smoothstep(.41,2.,b),.24,.97);
    alpha*=smoothstep(-.67,.16,ed.x)*smoothstep(-45.,-40.,site.x);
    #else
    vec4 h=projection*vec4(world,1.);
    vec2 st=h.xy/max(.001,h.w)*.5+.5;
    vec2 disturb=slope*vec2(.134,.319)*(.17+.83*smoothstep(.0,.21,eye.y));
    vec2 mask=smoothstep(vec2(.0),vec2(.04),.5-abs(st-.5));
    vec3 refl=texture2D(mirror,clamp(st+disturb,.001,.999)).rgb;
    sky=mix(sky,refl,hasMirror*mask.x*mask.y*step(.00001,h.w));
    float clear=smoothstep(-.9,4.5,b);
    vec3 c=mix(deep,sky,clamp(.16+fres*.79,.09,.953));
    if(uDay.w>.01&&uTier>.5){
       // Broken streaks use the bearings of the hamlets on the far rim.
       vec2 v=mat2(${Math.cos(Yt)},${Math.sin(Yt)},${-Math.sin(Yt)},${Math.cos(Yt)})*(cameraPosition.xz-vec2(${Un.p.x},${Un.p.z}));
       vec2 d=normalize(site.xz-v);
       float glint=0.;
       for(int j=0;j<5;j++){
         float a=(j==0?1.48:j==1?1.67:j==2?1.935:j==3?2.157:2.55);
         vec2 dir=normalize(vec2(-29.,66.)+vec2(cos(a),sin(a))*173.-v);
         float error=length(d-dir);
         glint+=exp(-22.*error)*(.16+.84*smoothstep(.08,.41,.65*noise.x+fine.y+small*.12));
       }
       c+=uDay.w*(1.-uStorm.y)*vec3(.47,.212,.049)*glint*exp(-12.*max(.0,eye.y-.009));
    }
    c+=vec3(.04,.056,.06)*uDay.z*rough*smoothstep(.45,.78,fine.x+noise.x);
    float alpha=mix(.33,.998,clamp(clear+fres*.81,.0,1.))*smoothstep(-1.,-.13,ed.x);
    #endif
    c+=sparkle*vec3(2.1,1.95,1.74)*uBeam;
    float driftFog=uStorm.y*(.81+.5*clouds);
    c=mix(c,uMist,1.-exp(-.027*driftFog*max(0.,distanceEye-2.)));
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});fe.forceSinglePass=!0;const j=new it(O,fe);return j.renderOrder=D?2:1,e.add(j),j},h=u(!1),f=u(!0),d=new mn(new C0(1,5),new Ni({side:2}),126),g=Ut(3125),v=Array.from({length:d.count},()=>[g(),g(-.89,.89),g(.02,.062)]),m=new Ht;e.add(d),d.frustumCulled=!1;let p=new Et(-1,-1,-1,-1),y=-100,x=-1,_=-1;const E=P(),T=P();function C(D,U,B){let O=0;for(let Z=-3;Z<=3;Z++)for(let q=-2;q<=2;q++){if(T.set(Z*.29,q*.42,.55).unproject(D).sub(U).applyAxisAngle(je,-Yt).normalize(),T.y>-.006)continue;const se=(ri-B.y)/T.y;if(se<.1||se>240)continue;const ie=B.x+T.x*se,ve=B.z+T.z*se;if(ie>Jn(ve)||ve<-90||ve>221)continue;let fe=!1;for(let j=2;j<se;j+=3.3){const J=B.x+T.x*j,oe=B.z+T.z*j;if(J<Jn(oe))break;if(Ei(J,oe)>B.y+j*T.y){fe=!0;break}}if(!fe&&++O>=5)return!0}return!1}const w={passes:0,width:0};h.userData.reflection=w;const M=ei(P(-95,ri,63)),S=new js,A=new Ye,I=[];for(let D=-65;D<205;D+=18)for(let U=-211;U<-19;U+=18){const B=Math.max(Jn(D),Jn(D+9),Jn(D+18));if(U>B+1.33)continue;const O=new Oi;for(const Z of[U,Math.min(U+18,B+1.33)])for(const q of[D,D+18])O.expandByPoint(ei(P(Z,ri,q)));I.push(O)}return(D,U,B,O,Z,q=!1)=>{const se=n.uTime.value,ie=n.uSeason.value,ve=D.getWorldDirection(P()),fe=U.distanceTo(M);d.visible=(ie===1||ie===2)&&B.distanceToSquared(P(-6,-4,70))<92**2,d.visible&&(d.material.color.setHex(ie===1?16764893:13522195),v.forEach(([Te,Ne,Ke],V)=>{const rt=51-(Te*93+se*.91)%93,Xe=se*.95+Te*618,Ge=zn(rt)+si(rt)*Ne+Math.sin(Xe)*.31;m.position.set(rt+.44*Math.sin(Xe),fs(rt)+.024,Ge),m.rotation.set(-1.57+.13*Math.sin(Xe),0,Xe),m.scale.set(Ke,Ke*.57,Ke),m.updateMatrix(),d.setMatrixAt(V,m.matrix)}),d.instanceMatrix.needsUpdate=!0),S.setFromProjectionMatrix(A.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse));const j=fe<225&&ve.y<.59&&I.some(Te=>S.intersectsBox(Te));if(h.visible=j,f.visible=B.distanceToSquared(P(0,0,75))<174**2,!j||q){a.hasMirror.value=0;return}const J=fe<143&&O===2&&!Z&&C(D,U,B),oe=Z?1152:J?704:O===0?256:416,$=se-y,Q=ve.clone().setY(0).normalize();if(Math.abs(p.x-n.uDay.value.z)+Math.abs(p.y-n.uStorm.value.x)+Math.abs(p.z-n.uStorm.value.y)+Math.abs(p.w-n.uSun.value.x)<.027&&x===ie&&oe===_&&$>=0&&$<(Z?.1:J?.126:O?.34:.72)&&Q.dot(E)>.93&&l.distanceToSquared(U)<2.56){a.hasMirror.value=1;return}p.set(n.uDay.value.z,n.uStorm.value.x,n.uStorm.value.y,n.uSun.value.x),w.passes++,w.width=oe,r.width!==oe&&r.setSize(oe,Math.round(oe/1.79)),i.position.copy(U),i.position.y=c*2-U.y,i.lookAt(i.position.clone().add(Q).add(P(0,.27,0))),i.updateMatrixWorld(),o.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),J||Z?i.layers.enable(3):i.layers.disable(3);const ge=t.getRenderTarget(),xe=t.shadowMap.autoUpdate;try{t.shadowMap.autoUpdate=!1,t.setRenderTarget(r),t.render(s,i)}finally{t.setRenderTarget(ge),t.shadowMap.autoUpdate=xe}a.hasMirror.value=1,y=se,x=ie,l.copy(U),E.copy(Q),_=oe}}const Al=(s,e)=>P(-29+(vh(s)+e)*Math.cos(s),ri+Math.max(-5,e*.159)*(.78+.25*Math.sin(15*s)+.25*Math.cos(9*s)+.12*Math.sin(31*s))+.37*Math.sin(53*s),66+(vh(s)+e)*Math.sin(s));function ix(s,e,t,n,i){const r=new gt;r.position.copy(Un.p),r.rotation.y=Yt,s.add(r);let o=Ut(881235);const a=new Fn,c=new Fn,l=tx(r,br(t,n)),u=new Ht,h=G0(),f=()=>P(1,o(.87,1.1),.96),d=[],g=[];for(let j=-180;j<=97;j+=j<-57?4:j>51?1.9:.473)d.push(j);for(let j=-73;j<=194;j+=j<-23||j>119?1.9:.442)g.push(j);g.forEach((j,J)=>d.forEach((oe,$)=>{const Q=Ei(oe,j),ge=Math.min(oe-Jn(j),Math.abs(j-zn(oe))-si(oe));if($&&J){const xe=a.len-d.length-1;(oe<tc(j)-.98||j>76&&j<124)&&oe>Jn(j)-4.2&&a.indices.push(xe,xe+d.length,xe+1,xe+1,xe+d.length,xe+d.length+1)}a.v(P(oe,Q,j),je,oe+1e3,j,P(1+be.smoothstep(-ge,-1.8,.52),o(.85,1.18),.9))}));const v=a.build();v.computeVertexNormals();const m=new it(v,mi(n,"land"));r.add(m);const p=h.mesh(m,12),y=new Fn;for(let j=0;j<7;j++)for(let J=0;J<=328;J++){const oe=1.19+J/328*3.85,$=Al(oe,[-13,0,2,7,15,30,52][j]);if(J&&j&&c.quad(c.len-330,329),c.v($,je,$.x,$.z,P(j<2?2:1,o(.45,.9),1)),j===2||j===4||j===5)for(let Q=0;Q<4;Q++){const ge=Al(oe+o(-.009,.009),j===2?o(1,5):j===4?o(6,16):o(19,31)),xe=o(1.72,6.49);y.blade(ge.add(P(0,xe*.38,0)),P(.05,1,.112).normalize(),xe*1.51,xe*o(.54,1.09),12+Q,f(),oe+o(-1.1,1.1),!1)}}const x=new It,_=[],E=[],T=Ut(8519);for(let j of[1.48,1.67,1.935,2.157,2.55,2.72,3.155,3.52,3.8,4.1])for(let J=0;J<12;J++){const oe=Al(j+T(-.068,.068),-.95);oe.y=ri+T(.71,1.94),_.push(...oe.toArray()),E.push(T(.23,1))}x.setAttribute("position",new at(_,3)),x.setAttribute("seed",new at(E,1));const C=new mf(x,new fn({transparent:!0,depthWrite:!1,uniforms:n,blending:2,vertexShader:"attribute float seed;varying float light;uniform vec4 uDay,uStorm;void main(){light=smoothstep(.19,.89,uDay.w+.39*(seed-.55))*seed*(1.-uStorm.y*.88);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=1.7+seed*2.1;}",fragmentShader:"varying float light;void main(){float m=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.521,.213,light*exp(-m*m*16.));}"}));r.add(C),C.layers.enable(2);const w=c.build();w.computeVertexNormals();const M=new it(w,mi(n,"land")),S=new it(y.build(),mi(n,"ridge"));for(const j of[M,S])j.layers.enable(2),r.add(j);const A=new Map;function I(j,J,oe,$,Q=Ei(j,J)){if(J<1&&j<-3.5&&j>-22.37||Q<=fs(j)+.07||j<-34&&J>=45&&J<53)return;const ge=Math.floor(j/29),xe=Math.floor(J/29),Te=[ge,xe,oe].join(":");A.has(Te)||A.set(Te,{p:P(ge*29+14,0,xe*29+14),k:oe,list:[]}),u.position.set(j,Q-.17,J),u.rotation.set(o(-.043,.043),o(0,pt),o(-.036,.036)),u.scale.set($,$*o(.86,1.22),$),u.updateMatrix(),A.get(Te).list.push(u.matrix.clone())}for(const[j,J,oe,$]of[[-33,44,0,1.04],[-33.7,51.4,2,.72],[-27,56,0,.81],[-34,65,2,.93],[-28,85.9,1,1],[-12,88,0,1.1],[-2.8,79.5,2,1.03],[-11,55,1,1],[-26,6.3,0,1.21],[-9,9,2,.81],[-6,-15,1,1.22],[-19,-9,2,1.16],[-36,20,3,.89],[-25,40,1,.86],[1,55,0,.69],[-32,90,0,1.32]])I(j,J,oe,$);const D=[],U=new Fn;for(const[j,J,oe,$]of[[1.54,81,0,.86],[-.32,82.62,3,1.06],[6.6,87.26,1,.84],[5.1,90.5,3,1],[3.13,81.36,2,.56],[2.28,82,0,.6],[3.2,86,0,.91],[6.5,99,1,1.1],[-14.9,77.2,1,.622],[-17.5,80.15,2,.63],[-34.4,57,1,.873],[1.2,91,2,.86],[-4,95,3,.82],[7,105,2,.83],[10,112,0,.81],[14,116,3,1.11],[23,118,2,1.26],[27,114,2,1.13],[7,65,1,.64],[5,73,1,.66]])I(j,J,oe,$);for(let j=0;j<45;j++){const J=o(-21,20),oe=o(117,129);J<Jn(oe)||I(J,oe,j%3?3:2,o(.46,1.17))}function B(j,J){u.position.copy(j),u.rotation.set(o(-.51,.51),o(0,pt),o(-.39,.39)),u.scale.set(J,J*o(.45,.98),o(.63,1.61)*J),u.updateMatrix(),D.push(u.matrix.clone())}for(let j=0;j<29;j++)B(Zf(-33.19+j*2.63,j),o(.24,.64));for(let j=0;j<1680;j++){const J=j<1100,oe=o(-35,63),$=J?zn(oe)+o(-1.5,1.5)*(si(oe)+.578):o(-3,128),Q=J?oe:Jn($)+o(-2.19,1.67),ge=Ei(Q,$);if(Ss(Q,$).d<2.25||Q<-33&&$>42&&$<55)continue;const xe=J?Math.abs($-zn(Q))-si(Q):Q-Jn($);B(P(Q,ge-.033,$),o(.042,.138)+(xe>-.51?o(0,.59):.08))}for(let j=0;j<186;j++){const J=o(-2,28),oe=zn(J)+si(J)+o(.13,1.65),$=P(J,Ei(J,oe)-.08,oe);j%3&&B($,o(.11,.72));for(let Q=0;Q<9;Q++)U.blade($,P(Math.cos(Q*2.4),o(.53,1.56),Math.sin(Q*2.4)).normalize(),o(.15,.79),o(.13,.46),4+Q%4,f(),Q)}const O=o;o=Ut(199723),I(-36.5,53.31,1,.683),I(-35.2,54.62,4,1.245);for(let j=0;j<29;j++){const J=o(-38.05,-35.67),oe=o(51.8,55.3);B(P(J,Ei(J,oe)-.12,oe),o(.19,.54))}o=O;const Z=new mn(new zi(1,0),i.rockMat,D.length),q=Z.geometry;q.setAttribute("color",new at(new Float32Array(q.attributes.position.count*3).fill(1),3)),D.forEach((j,J)=>Z.setMatrixAt(J,j)),Z.layers.enable(3),r.add(Z);const se=(j,J)=>J<1.5&&j>-22.37||j>-11&&Math.abs(J)<13||z0.some(([oe,$,Q,ge])=>Math.abs(j-oe)<Q/2+.99&&Math.abs(J-$)<ge/2+.86);for(let j=0;j<1690;j++){const J=o(-4,28),oe=o(71,120),$=Math.abs(oe-zn(J))-si(J),Q=tc(oe)-J;if($<.29||Q<2.46||oe>109&&Q<5)continue;const ge=Ei(J,oe);if(ge>fs(J)){j%4===0&&$>1.3&&I(J,oe,4,o(.41,.81)),j%3!==0&&B(P(J,ge-.157,oe),o(.21,1.23));for(let xe=0;xe<11;xe++)U.blade(P(J,ge-.051,oe),P(Math.cos(xe*2.39),1,Math.sin(xe*2.39)).normalize(),o(.22,.86),o(.21,.44),4+xe%4,f(),j*.66+xe)}}for(let j=0;j<38;j++){const J=o(88,113),oe=o(41,52);Math.abs(zn(oe)-J)>si(oe)+2&&I(oe,J,j%3?3:1,o(.52,1.15))}for(let j=0;j<4240;j++){const J=o(-47,146),oe=o(-57,66),$=tc(J)-oe;if(J>130||oe>-4&&J>66&&J<117&&oe<43||$<4.7&&!($<-5&&J>83&&J<117)||oe<Jn(J)||se(oe,J))continue;const Q=Ss(oe,J).d,ge=Math.abs(J-zn(oe))-si(oe);if(oe<-33.4&&J>42&&J<57||Q<1.68||ge<.47||oe>-13&&oe<28&&J>69&&J<102&&Math.abs(J-77-.932*oe)<4.65)continue;const xe=Ei(oe,J),Te=J<-1||J>99||oe<-43;if(Q>2.66&&ge>2&&o()<(Te?.195:.046)&&!(J>37&&J<78&&oe<-32)){I(oe,J,o()<.46?3:2,o(.63,1.24));continue}o()<.14&&Q>2.04&&I(oe,J,4,o(.37,.946));const Ne=o(.19,.73);for(let Ke=0;Ke<9;Ke++){const V=Ke*2.37+j,rt=P(Math.sin(V),o(.45,2),Math.cos(V)).normalize();U.blade(P(oe,xe-.046,J),rt,Ne*o(.71,1.56),Ne*.61,4+Ke%4,f(),V)}}const ie=new it(U.build(),i.foliage);r.add(ie);const ve=[...A.values()].map(({p:j,k:J,list:oe})=>{const $=[0,1].map(Q=>{const ge=new gt;for(let xe=0;xe<2;xe++){const Te=new mn(i.blueprints[Q][J][xe],xe?i.foliage:i.wood,oe.length);oe.forEach((Ne,Ke)=>{Te.setMatrixAt(Ke,Ne),Te.setColorAt(Ke,new st(.95+.12*Math.sin(Ke+1),.98+.18*Math.cos(3*Ke),1))}),J!==4&&j.x<-10&&j.z>0&&Te.layers.enable(J===3?3:2),ge.add(Te)}return r.add(ge),ge});return{p:j,k:J,lods:$}}),fe=nx(s,r,e,n);return(j,J,oe,$,Q,ge=-1)=>{const xe=Df(J);if(C.visible=n.uDay.value.w>.03,r.visible=ge<82&&xe.distanceToSquared(P(-17,0,60))<218**2,!!r.visible){r.updateWorldMatrix(!0,!0),h.start(j),p(),l(xe);for(const{p:Te,k:Ne,lods:[Ke,V]}of ve){const rt=Te.distanceTo(xe);Ke.visible=rt<[0,19,28][oe],V.visible=!Ke.visible&&rt<(Ne===4?41:78)+oe*12}fe(j,J,xe,oe,$,Q)}}}function sx(s,e,t){const n=br(e,t),i=new Vt(n,s),r=new Vt(n,s),o=new Sn(1,1,26,48),a=o.attributes.position,c=(f,d,g=2.7)=>{const v=Math.PI*(d-1)/24;return Dt(f).to(d===0?g:d===26?-g:g*Math.cos(v),d===0||d===26?-.9:3.78+g*Math.sin(v))};for(let f=528;f<=576;f++){for(let d=0;d<=26;d++){const g=c(f,d);a.setXYZ((f-528)*27+d,g.x,g.y,g.z),d&&f%4===0&&i.beam("slate",g,c(f,d-1),.073,.054,3)}if(f<576)for(const d of[-1,1]){const g=Dt(f),v=Dt(f+1.01);for(const m of[2.08,2.49])i.beam("stone",g.to(d*m,-.14),v.to(d*m,-.14),.18,.086,3);i.beam("copper",g.to(d*2.63,1.08),v.to(d*2.63,1.08),.042,.16),f%8===0&&(i.beam("white",g.to(d*2.62,2.5),v.to(d*2.62,2.5),.047,.39,3),i.beam("gold",g.to(d*2.6,.34),g.to(d*2.6,.61),.048,.38,3))}}o.computeVertexNormals();const l=new fn({side:2,uniforms:{...t,rock:{value:e.andesite}},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D rock,uMoss;void main(){
 vec2 m=st*vec2(16.,48.);float e=min(m.y,48.-m.y);float v=smoothstep(.0,.032,abs(fract(m.x*2.4)-.5));
 float t=texture2D(rock,m*.38).r;
 float damp=texture2D(uMoss,m*vec2(.1,.81)).r;
 float spill=.049+.92*exp(-e*.78)+.18*pow(max(0.,cos(m.y*.7854)),14.)*exp(-2.*abs(min(m.x,16.-m.x)-.73));
 vec3 c=vec3(.38,.454,.452)*(.18+t)*(.57+.59*damp)*(.57+.43*v)*spill;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});i.root.add(new it(o,l));for(const f of[528,576]){const d=Dt(f),g=Math.atan2(-d.f.x,-d.f.z),v=new Vt(n,i.root,d.p.x,d.p.y,d.p.z,g);for(const m of[-1,1]){v.block("slate",m*6.8,3.37,0,8,8.24,2.32,.68);for(let p=0;p<16;p++)v.block("stone",m*3.09,p*.443+.12,0,.77,.42,2.52,.61);for(let p=0;p<6;p++)v.block("moss",m*(9+p*2.67),3.8,0,4,8.91,11,.6,m*.16,0,m*-.18)}for(let m=0;m<36;m++){const p=(m+.5)*Math.PI/36;v.block("stone",3.05*Math.cos(p),3.78+3.05*Math.sin(p),0,.76,.27,2.55,.87,0,0,p);const y=Math.sqrt(Math.max(0,2.95**2-((m-17.5)*.16)**2));v.block("slate",(m-17.5)*.16,5.74+y*.5,0,.167,3.91-y,2,.64)}for(const m of[7.55,7.86])v.block("stone",0,m,0,18,.29,2.7,.75);v.block("moss",0,10.1,f===528?-6:6,38,4.28,12.6,.6),v.finish()}const u=(f,d,g)=>Dt(814+f).to(d,g);for(let f=0;f<16;f++){const d=2*f;for(const g of[-1,1]){const v=(p,y)=>u(d,p*g,y),m=(p,y)=>u(d+2.012,p*g,y);for(const p of[-.37,-1.35])r.beam("copper",v(1.56,p),m(1.56,p),.235,.83,3);r.beam("copper",v(1.56,-.35),v(1.56,-1.35),.128,1.26,3),r.beam("copper",v(1.56,f%2?-.35:-1.34),m(1.56,f%2?-1.34:-.35),.143,.85,3),r.beam("bark",v(.71,-.343),m(.71,-.343),.22,.76,3);for(const p of[.32,.71])r.beam("copper",v(1.82,p),m(1.82,p),.022,1.65);r.beam("copper",v(1.82,-.28),v(1.82,.74),.041),r.beam("steel",v(1.82,-.27),m(1.82,-.27),.114,.65,3)}r.beam("copper",u(d,-1.89,-.48),u(d,d===14?3.13:1.89,-.48),.248,.71,3),r.beam("copper",u(d,-1.56,-1.29),u(d+2,1.56,-1.29),.139,.6,3)}const h=Dt(6*120.113+108.094);r.beam("copper",h.to(1.48,-.58),h.to(3.07,-.58),.28,.88,3);for(const f of[0,32]){const d=u(f,0,-5.99),g=Math.atan2(Dt(f+814).f.x,Dt(f+814).f.z);r.block("slate",d.x,d.y,d.z,5.61,10.3,2.83,.97,g),r.block("stone",d.x,d.y+4.83,d.z,5.94,.63,3.08,1.08,g);for(let v=0;v<9;v++){const m=u(f,-2.81,-1.34-v*.55);r.block("stone",m.x,m.y,m.z,.09,.48,2.76,.74,g)}}for(const[f,d]of[[796,814],[846,888]])for(let g=f;g<d;g++){const v=Dt(g+.5),m=Math.atan2(v.f.x,v.f.z);for(let p=0;p<7;p++){const y=v.to(-2.48-p*.459,-.81-p*.49);r.block(p%3?"slate":"stone",y.x,y.y,y.z,1.26,.486,1.02,r.rand(.26,.48),m,0,-.13)}}return i.finish(!1),r.finish(!1),f=>{i.root.visible=f.distanceToSquared(Dt(552).p)<131**2,r.root.visible=f.distanceToSquared(Dt(830).p)<202**2}}function Fo(s,e,t=32){return new it(new Ac(s.map(([n,i])=>new Je(n,i)),t),e)}function xh(s,e,t=!1){const n=new gt,i=new $t({color:[16770481,8444641,14873815][s],envMapIntensity:1.87,metalness:.23,roughness:.145,transparent:!0,opacity:.33}),r=.033,a=[[0,0],[.026,0],[.031,.002],[r,.009],[.033,.017],[.031,.023],[.032,.03],[.032,.124],[.034,.127],[.033,.133],...s===1?[[.031,.139],[.023,.15],[.026,.158],[.026,.172],[.017,.189]]:[[.031,.149],[.028,.159],[.015,.18]],[.014,.196],[.017,.199],[.017,.203],[.014,.204],[.014,.21],[0,.21]],c=Fo([...a.slice(0,-4),[0,.192]],new $t({color:[7481353,2589854,11967508][s],envMapIntensity:1.46,roughness:.254,metalness:.17,opacity:s===0?.931:.649,transparent:!0}));c.scale.set(.94,.954,.94),n.add(c,Fo(a,i));const l=new it(new oi(.0329,.0329,.078,42,1,!0,Math.PI),new $t({map:e["drink"+s],color:12499636,roughness:.54,envMapIntensity:.6}));l.position.y=.081,n.add(l);const u=Fo([[0,.201],[.019,.201],[.019,.216],[.017,.218],[0,.218]],new $t({color:[7096609,619172,16050633][s],roughness:.38,metalness:.21}));if(u.name="cap",n.add(u),s===1){const h=new it(new Ms(.011,18,12),new $t({color:15136501,metalness:.45,roughness:.143}));h.position.y=.163,n.add(h)}if(t){const h=new mn(new Ms(1,6,4),new $t({color:14874358,metalness:.55,envMapIntensity:2,roughness:.072,transparent:!0,opacity:.59}),183),f=Ut(74812);for(let d=0;d<h.count;d++){const g=f(0,pt),v=f(42e-5,.00177);h.setMatrixAt(d,new Ye().makeScale(v,v*f(1,1.83),v).setPosition(r*Math.cos(g),f(.014,.137),r*Math.sin(g)))}n.add(h)}return n}function rx(s,e,t){const n=new gt,i=new gt,r=new gt;s.add(n,r),n.add(i),i.position.set(-5.508,bs(3.588),3.588),i.rotation.y=Math.PI/2;const o=new $t({color:7641239,metalness:.52,roughness:.147,transparent:!0,opacity:.117,envMapIntensity:1.07}),a=new it(new Sn(.966,.671),o);i.add(a),a.position.set(0,1.382,.493);const c=new it(new Sn(.998,1.39),o);c.position.set(-5.814,1.448,-1.32),c.rotation.y=Math.PI*.5,n.add(c);const l=[],u=[],h=[];for(let m=0;m<3;m++){const p=xh(m,t);for(let E=0;E<2;E++)for(let T=-1;T<=1;T++){const C=p.clone();C.position.set((m-1)*.322+T*.091,1.124+E*.298,.45),C.scale.setScalar(.928),i.add(C)}const y=xh(m,t,!0);e.add(y),l.push(y);const x=p.clone();i.add(x),u.push(x);const _=new it(new Wn(.154,.051,.022),new $t({color:12766156,metalness:.66,roughness:.31}));i.add(_),h.push(_)}const f=new gt;r.add(f),f.position.copy(zt(0,We+6.997,ze+2.446)),f.rotation.y=Hn;const d=new $t({color:13804631,metalness:.77,roughness:.39});f.add(Fo([[0,.15],[.08,.113],[.158,.039],[.173,-.034],[.151,-.104],[.069,-.121],[.044,-.139],[0,-.142]],d));for(let m=0;m<3;m++){const p=new Ji(Array.from({length:119},(y,x)=>P(.023*Math.sin(x*.54+m*pt/3),-.11-x*.0093,.023*Math.cos(x*.54+m*pt/3))));f.add(new it(new Rc(p,126,.021,5,!1),new $t({color:m===0?10367265:15517571,roughness:.87})))}f.add(Fo([[0,-1.175],[.06,-1.182],[.064,-1.259],[.106,-1.445],[.013,-1.44]],new $t({color:11897419})));const g=Array.from({length:4},(m,p)=>{const y=new it(new Sn(.145,.254,10,9),new Ni({map:t["poem"+p],color:16445660})),x=y.geometry.attributes.position;for(let _=0;_<x.count;_++)x.setZ(_,.007*Math.cos(x.getY(_)*31)+.003*Math.sin(x.getX(_)*44));return e.add(y),y}),v=be.smoothstep;return(m,p,y,x)=>{const{phase:_,item:E=0,time:T=0,spin:C=0,fortune:w=0}=p,M=_==="inspect",S=_==="sip",A=_==="dispensing";n.visible=m.distanceTo(i.getWorldPosition(P()))<14,r.visible=m.distanceTo(f.getWorldPosition(P()))<31;const I=_==="bow"?Math.sin(10.97*T)*Math.exp(-.938*T):0;f.rotation.z=I*.251,f.rotation.x=I*.114;const D=Math.max(.39,.178/Math.tan(x*Math.PI/360)/Math.min(1,y*1.51));for(let U=0;U<3;U++){const B=l[U],O=u[U];if(h[U].position.set((U-1)*.322,.961,.484-(A&&U===E&&T<.28?.027:0)),O.visible=U===E&&(!!p.ritual||_==="ready"||A&&T>1.368),O.visible){const Z=A?Math.max(0,.069-.813*(T-1.368)**2)+.029*Math.max(0,Math.sin(19*(T-1.671))):0;O.rotation.z=Math.PI*.5+(A?.099*Math.sin(T*11):0),O.position.set(.056,.278+Z,A?.478-.105*(1-v(T,1.368,1.57)):.478)}if(B.visible=U===E&&(M||S),B.visible){const Z=S?Math.sin(Math.PI*v(T,0,2.02)):0;B.getObjectByName("cap").visible=!S,B.rotation.set(Z*1.216,C+Math.sin(T*1.33)*.17,.052-Z*.101,"ZXY"),B.position.set(.027*(1-Z),-.117-(M?.34*(1-v(T,0,.51)):0)+.017*Z-.33*Number(S)*v(T,1.57,2.09),-D+Z*(D-.367))}}for(let U=0;U<4;U++){const B=g[U];B.visible=_==="paper"&&w===U,B.visible&&(B.position.set(0,-.51*(1-v(T,.1,.86)),-D),B.rotation.set(-.028,-.04,.024+.031*Math.sin(T*1.4)))}}}function ox(s){const t=new Uint8Array(262144),n=Ut(982331);for(let r=0;r<88;r++){const o=n(0,pt),a=n(0,111),c=n(0,pt),l=n(7,17),u=128+a*Math.cos(o)*.892,h=128+a*Math.sin(o),f=n(.59,1.1),d=s&&n()<.114;for(let g=-18;g<=18;g++)for(let v=-18;v<=18;v++){const m=Math.atan2(g,v)+c,p=Math.hypot(g,v)/l;if(s&&!d){if(p>.8+.231*Math.cos(5*m)-.079*Math.cos(10*m))continue}else if(p>1-.177*Math.pow(Math.cos(m*3.21),10)||Math.cos(m)<.42)continue;const y=4*(Math.round(u+v)+256*Math.round(h+g)),x=f*(.7+p*.34)*(1+.11*Math.cos((d||!s?48:5)*m));t[y]=Math.min(255,x*(d?105:s?252:248)),t[y+1]=Math.min(255,x*(d?147:s?p<.32?98:212:185)),t[y+2]=Math.min(255,x*(d?28:s?p<.32?121:224:13)),t[y+3]=255}}const i=new ra(t,256,256);return i.minFilter=1008,i.magFilter=1006,i.generateMipmaps=!0,i.needsUpdate=!0,i}function ax(s,e){const t=ox(s),n=new fn({uniforms:{...e,petals:{value:t}},side:2,vertexColors:!0,vertexShader:`
 uniform float uTime;
 varying vec2 st; varying float lum;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   float a=uTime+dot(p.xz,vec2(.19,-.24));
   p.xz+=vec2(-.034,.014)*(.53+.41*sin(a*.59))*sin(a*2.+position.y);
   st=uv;
   lum=color.g*(.88+.165*normal.y+.054*cos(7.*a));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,fragmentShader:`
 uniform sampler2D petals;
 uniform float uBeam;
 varying vec2 st; varying float lum;
 void main(){
   vec4 c=texture2D(petals,st,-.63);
   if(c.a<.321)discard;
   vec3 albedo=pow(c.rgb,vec3(1.48));
   gl_FragColor=vec4(albedo*lum*(.461+.655*uBeam)+vec3(.035,.039,.046),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});return{petals:t,material:n}}function _h(s,e){const t=Ut(e),n=new Fn,i=new Fn,r=P(.92,.669,.7),o=[P(0,-.19,0),P(.17,1,.064),P(.025,1.74,.25),P(-.31,2.29,.214),P(-.35,3.14,.134)];n.trunk(o,.159,.057,11,!1);for(let a=0;a<11;a++){const c=a*2.4,l=o[a<3?2:a<7?3:4],u=P(Math.cos(c),0,Math.sin(c)),h=u.clone().cross(je),f=t(1.81,3.17)*(s?1:.74),d=l.clone().addScaledVector(u,f*.44).add(P(.19,t(.64,1.06),.039));n.line(l,d,.086,.053,r,7);for(let g=-1;g<=1;g++){let v=d;const m=u.clone().addScaledVector(h,g*.86);for(let p=0;p<5;p++){const y=v.clone().addScaledVector(m,f*.167).addScaledVector(h,t(-.19,.19));y.y+=t(.13,.379)-p*(s?.095:.067),n.line(v,y,.045-.008*p,.038-.008*p,r,5);for(let x=0;x<3;x++){const _=y.clone().addScaledVector(h,t(-.492,.492)).addScaledVector(u,t(-.135,.244));_.y+=t(-.31,.423),n.line(y,_,.012,.0032,r,3);for(let E=0;E<2;E++){const T=t(.26,.551);let C=i.uv.length;for(i.blade(_,P(t(-.84,.84),t(-.6,.84),t(-1,1)).normalize(),T,T*1.12,12,P(1,t(.43,1.26),1),t(0,pt),!0);C<i.uv.length;)i.uv[C++]*=4}}v=y}}}return[n.build(),i.build()]}function cx(s,e,t){const n=[15,220,103,665][t],i=new Tf,r=new Sn(1,.734);i.index=r.index,i.attributes={...r.attributes};const o=Ut(37565),a=new Float32Array(n*4);for(let h=0;h<a.length;h++)a[h]=o();i.setAttribute("drift",new $o(a,4)),i.instanceCount=n;const c=new Ye,l=new fn({side:2,uniforms:{...e,inverseCar:{value:c}},vertexShader:`
 attribute vec4 drift;
 uniform float uTime,uSeason;
 uniform mat4 inverseCar;
 varying vec2 v;varying float shade;
 void main(){
   float seed=drift.w*42.;
   float clock=uTime*(.76+drift.y*.35);
   vec3 seedP=drift.xyz*vec3(24.,11.,24.);
   seedP+=vec3(-.422,-.623,.227)*clock+vec3(.52*sin(1.38*clock+seed),.178*cos(2.*clock),.321*cos(clock+seed));
   vec3 p=mod(seedP-cameraPosition+vec3(12.,3.,12.),vec3(24.,11.,24.))+cameraPosition-vec3(12.,3.,12.);
   vec3 car=(inverseCar*vec4(p,1.)).xyz;
   if(abs(car.x)<1.68 && abs(car.z)<7.97 && car.y<3.1){gl_Position=vec4(2.,2.,2.,1.);return;}
   float f=clock*3.5+seed,c=cos(f),s=sin(f);
   float dist=distance(p,cameraPosition);
   float width=(uSeason==1.?.039:uSeason==3.?.022:.076)*(.42+.72*drift.x);
   width*=smoothstep(.34,1.4,dist)*(1.-smoothstep(8.,12.,dist))*smoothstep(.1,2.,p.y);
   vec4 q=viewMatrix*vec4(p,1.);
   q.xy+=width*mat2(c,s,-s,c)*vec2(position.x,position.y*(.7+.3*sin(.79*f)));
   gl_Position=projectionMatrix*q;v=uv*2.-1.;shade=.681+.31*c;
 }`,fragmentShader:`
 varying vec2 v;varying float shade;uniform float uSeason;
 void main(){
  if(dot(v,v)>.91)discard;
  vec3 c=uSeason==1.?vec3(1.37,.821,.92):uSeason==3.?vec3(1.41):uSeason==2.?vec3(.781,.15,.006):vec3(.42,.55,.09);
  gl_FragColor=vec4(c*shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),u=new it(i,l);return u.frustumCulled=!1,s.add(u),c}function lx(s,e,t){let n=-1,i=new gt,r=new Ye;const o=[];let a;function c(l){n=l,s.remove(i);const u=new Set;i.traverse(_=>{_ instanceof it&&(u.add(_.geometry),u.add(_.material),_ instanceof mn&&_.dispose())}),u.forEach(_=>_.dispose()),a?.dispose(),a=void 0,i=new gt,s.add(i),o.length=0,r=l===3?new Ye:cx(i,e,l);const h=Ut(79212);if(l===1||l===2){const _=l===1,{petals:E,material:T}=ax(_,e);a=E;const C=mi(e,"wood"),w=[_h(_,39243),_h(_,86853)],M=(A,I)=>{const D=new gt,U=w[+(h()>.52)];D.add(new it(U[0],C),new it(U[1],T)),A.x>305&&D.children.forEach(B=>B.layers.enable(2)),D.position.copy(A),D.rotation.y=h(0,pt),D.scale.set(I,I*h(.861,1.17),I),i.add(D),o.push(D)};for(const A of[8,22,42,53,70,89,94,117,329,349,372,376,423,448,474,488,498,510,592,632,1006,1017,1026,1034,1040,1044,1050,1057,1063,1070,1076,1083,1224,1238,1245,1260,1327,1356,1368]){const I=(A%3?-1:1)*h(4.93,6.48);M(Dt(A).to(I,dr(A%mt,I)-.22),h(.814,1.05))}for(const[A,I,D]of[[-8.7,-6,.945],[-10.8,54.7,.89],[-30.1,53.35,1.1],[-14.6,85.42,.89],[-30.4,87,1.2],[-36.1,37.1,.86],[-36.63,54.28,.663]])M(ei(P(A,Ei(A,I)-.14,I)),D);const S=(A,I)=>{A.y=(t(A.x,A.z)??A.y)-.128,M(jt(A),I)};for(let A of[-11.9,-5.6,2.44,9.8])S(P(4.46,0,A),1.14);for(const A of[-13.74,13.81])S(P(-4.528,0,A),1.19);for(let A of[6,14,26.4,34,40,48,54,63,72,81])S(Dn(A).side(A%4===0?2.54:-2.59),h(.894,1.13));for(let A of[0,1,3,4])S(zt((A%2?1:-1)*4.34,A*2.43+1.29),h(.837,1.036));S(zt(7.4,We+1.79),1.16),S(zt(-7.62,We+6),1.14)}if(l===0)return;const f=l===3,d=l===1,g=new zi(1,0),v=new $t({roughness:.837,envMapIntensity:.43}),m=[],p=[],y=(_,E=1)=>{let T=(f?.12:d?.021:.049)*E*h(.65,1.38);m.push(new Ye().compose(_,new wt().setFromAxisAngle(je,h(0,pt)),P(T,f?.033:.004,T*.61))),p.push(new st(f?15069946:d?16764637:[13867555,11092499,10431504,8606499][Math.floor(h(0,4))]).multiplyScalar(f?1.16:h(.54,1.18)))};for(let _=0;_<32;_++)for(let E=0;E<(f?27:23);E++){const T=(E%2?1:-1)*(1.628-(f?.56:1.51)*h()**2);y(jt(zt(T,vs*(_+h(.07,.93)),(_+1)*yr+(f?-.006:.008))),f?1.51:1)}for(let _=0;_<1176;_++){const E=Dn(h(0,87)),T=E.side((_%2?1:-1)*h(f?1.07:.662,1.26));T.y+=f?.009:.017,y(jt(T))}if(!f)for(const _ of[-4.8,7.2])for(let E=0;E<24;E++){const T=_+h(-1,1);y(jt(P(-5.21+h(-.15,.15),bs(T)+.467,T)),.76),y(jt(P(h(-4.53,-2.14),bs(T)+.011,T))),y(jt(Dn(45+h(-.86,.86)).side(-1.37+h(-.12,.12)).setY(Gs.y+.466)))}if(!f)for(let _=0;_<342;_++)y(Dt(h(0,115)).to(-1.1,-.204));const x=new mn(g,v,m.length);m.forEach((_,E)=>{x.setMatrixAt(E,_),x.setColorAt(E,p[E])}),x.computeBoundingSphere(),i.add(x),x.userData.litter=!0}return(l,u,h)=>{n!==e.uSeason.value&&c(e.uSeason.value),r.copy(u.matrixWorld).invert();for(let f of o)f.visible=l.distanceToSquared(f.position)<[41**2,62**2,82**2][h];for(let f of i.children)f.userData.litter&&(f.visible=l.x<151&&l.z<15)}}const Ko=[{dpr:1,pixels:518400,floor:.6,shadow:640,texture:896,canopy:2048,aa:0},{dpr:1.35,pixels:1296e3,floor:.68,shadow:1216,texture:1536,canopy:3072,aa:0},{dpr:1.75,pixels:31e5,floor:.75,shadow:2048,texture:2048,canopy:8192,aa:4}];function ux(s,e){const t=Ko[e];return s==="transmittance"||s==="woodlight"?t.canopy:s.startsWith("poem")||s.startsWith("drink")||s==="ema"||s==="kuji"?600:s==="nyudo"?[2048,4096,6144][e]:s==="aoba"?Math.max(t.texture,1024):t.texture}class yh{constructor(e){this.level=e}scale=1;samples=0;elapsed=0;stable=0;skip=4;reset(){this.elapsed=this.samples=this.stable=0,this.skip=4}ratio(e,t,n){const i=Ko[this.level];return Math.min(n,i.dpr,Math.sqrt(i.pixels/Math.max(1,e*t)))*this.scale}sample(e){if(!Number.isFinite(e)||e<=0)return!1;if(this.skip>0)return this.skip--,!1;if(this.elapsed+=Math.min(e,300),this.samples++,this.elapsed<1250||this.samples<7)return!1;const t=this.elapsed/this.samples;this.elapsed=this.samples=0;const n=this.level===0;let i=this.scale;return t>(n?36:23.5)?(this.stable=0,i=Math.max(Ko[this.level].floor,this.scale-(t>50?.16:.075))):t<(n?26:17.9)?++this.stable>=3&&(i=Math.min(1,this.scale+.04),this.stable=0):this.stable=0,Math.abs(this.scale-i)<1e-5?!1:(this.scale=i,this.reset(),!0)}}function hx(s){s.updateWorldMatrix(!0,!0);const e=s.matrixWorld.clone().invert(),t=new js,n=new Ye,i=[],r=[],o=new Wn,a=new la(1,1,1,1,.08);s.traverse(u=>{if(!(u instanceof mn)||!u.instanceColor)return;const{instanceMatrix:h,instanceColor:f,count:d,geometry:g}=u;g.boundingBox||g.computeBoundingBox();const v=g.boundingBox,m=v.getSize(P()),p=v.getCenter(P()),y=new Ye().makeScale(m.x,m.y,m.z).setPosition(p),x=u.material.name,_=h.array.slice(),E=f.array.slice(),T=new Int32Array(d).fill(-1),C=e.clone().multiply(u.matrixWorld),w=[],M=new Ye,S=new Ye;for(let U=0;U<d;U++){M.fromArray(_,U*16),S.multiplyMatrices(u.matrixWorld,M);const B=P().setFromMatrixScale(M).multiply(m),O=Math.max(B.x,B.y,B.z);w.push(new Xn(p.clone().applyMatrix4(S),B.length()*.5+.008)),!(!u.castShadow||O<.152||Math.min(B.x,B.y,B.z)<.026||x==="leaf"||x==="gold"||x==="moss")&&i.push(C.clone().multiply(M).multiply(y))}const A=u.boundingSphere.clone().applyMatrix4(u.matrixWorld),I=g.userData.slab,D=x==="gold"||x==="steel"||x==="dust"||x==="moss";f.setUsage(35048),h.setUsage(35048),u.castShadow=!1,u.frustumCulled=!1,r.push((U,B)=>{if(!u.parent?.visible||!u.parent.parent?.visible||!t.intersectsSphere(A)){u.visible=!1;return}let O=0,Z=!1,q=1/0;const se=[.00215,.00125,68e-5][B];for(let ie=0;ie<d;ie++){const ve=w[ie];if(!t.intersectsSphere(ve))continue;const fe=ve.center.distanceTo(U);D&&ve.radius<se*fe||(q=Math.min(q,fe),T[O]!==ie&&(T[O]=ie,h.array.set(_.subarray(16*ie,16*ie+16),16*O),f.array.set(E.subarray(3*ie,3*ie+3),3*O),Z=!0),O++)}u.visible=!!O,u.count=O,Z&&(h.clearUpdateRanges(),h.addUpdateRange(0,O*16),h.needsUpdate=!0,f.clearUpdateRanges(),f.addUpdateRange(0,O*3),f.needsUpdate=!0),I&&(u.geometry=q>[32,47,62][B]?o:q>[8,14,25][B]?a:g)})});const c=new mn(o,new Ni({colorWrite:!1,depthWrite:!1}),i.length);i.forEach((u,h)=>c.setMatrixAt(h,u)),c.computeBoundingSphere(),c.computeBoundingBox(),c.count=0,c.castShadow=!0,c.onBeforeShadow=()=>{c.count=i.length},c.onAfterShadow=()=>{c.count=0},s.add(c);const l=c.boundingBox.clone().applyMatrix4(s.matrixWorld);return(u,h,f)=>{const d=l.distanceToPoint(h);if(c.visible=d<52,!(d>142)){t.setFromProjectionMatrix(n.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(const g of r)g(h,f)}}}function fx(s){const e=[],t=(c,l,u,h,f,d)=>e.push(new Wn(h,f,d).translate(c,l,u));t(0,2.365,0,2.71,.126,14.96),t(0,-.04,0,2.71,.08,14.96);for(const c of[-1,1]){const l=c*1.31;t(l,.416,0,.091,.84,8.86),t(l,2.14,0,.092,.38,14.94),t(l,1.361,0,.04,.053,8.812);for(let u=-3;u<=3;u++)t(l,1.398,u*1.47,.095,1.12,.134);for(const u of[-1,1])t(l,1.01,u*5.92,.088,2.02,.297),t(l,.413,u*6.743,.087,.838,1.36)}for(const c of[-1,1])t(c*1.189,.756,0,.138,.531,8.69),t(c*.963,.388,0,.479,.115,8.69);const n=new it(mc(e),new Ni({colorWrite:!1,depthWrite:!1}));n.castShadow=!0,n.frustumCulled=!1;const i=G0(),r=[],o=[],a=[];return s.traverse(c=>{if(!(!(c instanceof it)||c instanceof mn)&&(c.castShadow&&o.push(c),c.geometry.index?.count>3500&&!c.userData.dir)){const l=c.geometry,u=i.mesh(c,.945,.014),h=c.geometry;c.geometry=l,r.push(c),a.push(()=>{c.geometry=h,u()}),c.userData.originalShape=l}}),s.add(n),(c,l)=>{const u=c<2,h=!s.visible;n.visible=u&&!h;for(const f of o)f.castShadow=!u||!!f.userData.dir;if(h)for(const f of r)f.geometry=f.userData.originalShape,f.visible=!0;else{s.updateWorldMatrix(!0,!0),i.start(l);for(const f of a)f();if(!u)for(const f of o)f.userData.originalShape&&(f.geometry=f.userData.originalShape),f.visible=!0}}}function dx(s){const e=new $t({color:7351576,roughness:.69}),t=new $t({color:1401728,roughness:.23,metalness:.13}),n=new gt;s.add(n),n.position.copy(H0);const i=new gt,r=new gt;n.add(i),i.add(r),r.position.y=-.223;function o(g,v,m,p){const y=new it(v,m);return y.position.y=p,g.add(y),y}o(i,new oi(.0025,.0025,.195,6),e,-.096),o(i,new Ms(.0108,12,8),t,-.187);const a=new _f([[.047,-.04],[.058,-.023],[.06,.002],[.049,.031],[.029,.049],[.003,.055]].map(([g,v])=>new Je(g,v))),c=new $t({color:12512250,roughness:.112,metalness:.336,envMapIntensity:1.59,transparent:!0,opacity:.42,side:2,depthWrite:!1});c.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
    float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.65);
    diffuseColor.a=.213+.786*fres;
    outgoingLight+=vec3(.44,.65,.68)*fres;
    #include <opaque_fragment>`)},o(i,new Ac(a.getPoints(22),28),c,-.247),o(i,new ki(.047,.0028,6,28),t,-.287).rotation.x=Math.PI/2,o(r,new oi(.0019,.0019,.155,6),e,-.077),o(r,new Ms(.0142,10,8),e,-.07);const l=new $t({color:14281948,roughness:.93,side:2}),u=o(r,new Sn(.05,.192,1,8),l,-.246),h=u.geometry.attributes.position;for(let g=0;g<h.count;g++)h.setZ(g,Math.sin(h.getY(g)*37)*.0038);u.geometry.computeVertexNormals();const f=o(r,new Wn(.051,.022,.006),t,-.29),d=new W;return(g,v)=>{if(n.visible=n.getWorldPosition(d).distanceToSquared(g)<28**2,!n.visible)return;const{w:m,swing:p}=zf(v);i.rotation.z=-.097*p,i.rotation.x=-.27*p,r.rotation.x=-1.034*p,r.rotation.z=-.186*p,f.rotation.y=u.rotation.y=-.213+m*(.67*Math.sin(v*3.82)+.284*Math.sin(v*6.31))}}function Mh(s){const e=[],t=[],n=[],i=s?3:9;for(let o=0;o<(s?4:1);o++){const a=o*Math.PI/2;for(let c=0;c<=i;c++){const l=c/i,u=Math.pow(Math.sin(l*Math.PI),s?.58:.91)*(s?.45:.345)*(c%2?1:.95);for(let h=-1;h<=1;h++){const f=s?l*l*.25-Math.abs(h)*.083:Math.sin(l*Math.PI)*.18-l*.28+Math.abs(h)*.064,d=P(h*u,f,l).applyAxisAngle(je,a),g=e.length/3;e.push(...d.toArray()),t.push(h*.5+.5,l),c&&h>-1&&n.push(g-4,g-1,g,g-4,g,g-3)}}}const r=new It;return r.setAttribute("position",new at(e,3)),r.setAttribute("uv",new at(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function px(s,e){const t=Mh(!1),n=Mh(!0),i=Ut(190733),r=[];for(const o of[-11.74,8.9,-7.46]){const a=new Vt(e,s,-5.68,0,o);a.block("slate",0,.056,0,.494,.112,1.417,.74,0,0,0,!0),a.block("dust",0,.113,0,.461,.016,1.36,.38);for(let c=0;c<14;c++){const l=P(i(-.09,.09),.113,i(-.54,.54)),u=P(i(-.088,.142),i(.43,.875),l.z+i(-.097,.097));a.beam("leaf",l,u,.007,.48,1);let h=i(0,pt);for(let g=0;g<7;g++){const v=.14+g*.119;h+=2.373;const m=i(.13,.255),p=new wt().setFromEuler(new kn(i(-.51,.45),h,i(-.43,.43),"YXZ"));a.part("leaf",t,l.clone().lerp(u,v),P(m,m,m),p,i(.37,.985))}if(c%4===0)continue;const f=i(.081,.131),d=i(.25,.48);for(let g=0;g<38;g++){const v=(g+.32)/38,m=h+g*2.4,p=Math.sqrt(1-v*v),y=P(p*Math.sin(m),v,p*Math.cos(m)),x=new wt().setFromUnitVectors(je,y);x.multiply(new wt().setFromAxisAngle(je,i(0,pt)));const _=f*i(.252,.391),E=u.clone().addScaledVector(y,f*i(.81,.96));a.part("white",n,E,P(_,_,_),x),a.batches.get("white_"+n.id).items.at(-1)[1].setRGB(d,i(.38,.65),i(.75,1.06))}}r.push(a.finish(!1))}return r}const yn=Ut(1384);function Kf(){return Array.from({length:9},(s,e)=>{const t=Xf(new la(1,1,1,2,.092)),n=t.attributes.position,i=yn(-.39,.42),r=yn(-.41,.38),o=12+e*3;for(let a=0;a<n.count;a++){const c=n.getX(a),l=n.getY(a),u=n.getZ(a),h=Math.exp(-((c-i)**2+(u-.5)**2)*192),f=Math.exp(-((u-r)**2+(c+.5)**2)*122),d=.016*Math.sin(c*o+.83*e)*Math.cos(u*o);n.setXYZ(a,c+.026*f+.008*Math.sin(u*23+e),l+d-.131*h-.092*f,u-.089*h+.009*Math.cos(c*o))}return t.computeVertexNormals(),t.userData.slab=!0,t})}const ic=Kf(),mx=new D0(1),qi=Ut(1114),Jf=new oi(.079,.468,.21,4,1,!1,Math.PI/4),e0=new Ms(1,10,7),bh=new zi(1,1);function Rl(s,e,t,n,i){const r=yn(.744,1.048)*(.95+.111*Math.sin(e*5+n+i)),o=t+1.71+yn(-.029,.042),a=s.block.bind(s);a("slate",e,t-.124,n,.407,.676,.412,.8,0,0,0,!0),a("stone",e,t+.233,n,.326,.084,.326,1,0,0,0,!0),a("vermilion",e,(o+t+.206)/2,n,.158,o-t-.206,.158,r,0,0,0,!0);for(const c of[-1,1]){for(let l=0;l<4;l++)a("dust",e+c*.077,t+qi(.46,1.439),n+qi(-.071,.067),.005,qi(.031,.106),.011,.78,0,.048);a("copper",e,o-.312,n+.084*c,.173,.021,.011,.68)}for(const c of[-1,1])a("brass",e+c*.053,t+.341,n+.094,.027,.025,.009),a("copper",e,o+.019,n+c*.26,.464,.043,.012,.96),a("ink",e+c*.224,o+.013,n,.033,.042,.49);a("copper",e,t+.323,n,.182,.137,.18,.74);for(const c of[-1,1])a("vermilion",e,o-.169,n+c*.123,.071,.289,.084,r,0,c*.611),a("vermilion",e+c*.117,o-.174,n,.085,.259,.068,r,0,0,-c*.614);a("vermilion",e,o-.042,n,.59,.102,.572,r*.81),a("vermilion",e,o+.029,n,.5,.062,.493,r),a("paper",e,o+.27,n,.361,.401,.357,.821*r+.09);for(const c of[-1,1]){a("vermilion",e,o+.255,n+c*.197,.411,.021,.022,r*.9),a("vermilion",e+c*.197,o+.255,n,.022,.021,.411,r*.9);for(const l of[-1,1])a("vermilion",e+c*.195,o+.264,n+l*.195,.046,.459,.046,r);a("vermilion",e+c*.19,o+.26,n,.017,.415,.018,r*.77),a("vermilion",e,o+.26,n+c*.19,.018,.416,.017,r*.77)}a("vermilion",e,o+.486,n,.49,.068,.496,r*.68),a("bark",e,o+.53,n,.635,.046,.634,.623),a("roof",e,o+.565,n,.714,.045,.714,.68),s.part("roof",Jf,P(e,o+.689,n),P(1.08,1,1.08),void 0,.91),a("copper",e,o+.805,n,.127,.063,.129,.83),s.part("copper",e0,P(e,o+.873,n),P(.046,.08,.046))}function Qf(s,e,t,n){const i=(r,o)=>P(e*(r-.5),t+.32*((2*r-1)**2-1)+.023*Math.cos(o+r*81),n+.029*Math.sin(o+r*81));for(let r=0;r<3;r++)for(let o=0;o<98;o++)s.beam("dust",i(o/98,r*2.094),i((o+1)/98,r*2.094),.027,1.29);for(let r=1;r<12;r++){let o=i(r/12,0);if(r%2===1)for(let a=0;a<4;a++){const c=a%2?1:-1;s.block("paper",o.x+c*.028,o.y-.086-a*.089,o.z,.068,.137,.012,1,0,0,c*.56)}else for(let a=-3;a<=3;a++)s.beam("dust",o,P(o.x+a*.019,o.y-.267+yn(-.046,.046),n+.01),.012,1.26)}}function gx(s){const e=s.block.bind(s);for(const t of[-1,1]){const n=t*1.976;e("stone",n,ze+.1,-We,.652,.285,.632,.89,0,0,0,!0),e("bark",n,ze+1.586,-We,.305,2.97,.305,1.26),e("copper",n,ze+.337,-We,.337,.229,.345);for(let i=0;i<3;i++)e("cedar",n,ze+2.466+i*.166,-We,.586+i*.185,.134,.384+i*.145),e("bark",n,ze+2.517+i*.166,-We,.371,.106,.982+.127*i)}e("bark",0,ze+2.572,-We,4.99,.242,.274),e("cedar",0,ze+2.845,-We,5.246,.188,.327),e("brass",0,ze+2.575,-We+.149,.861,.29,.04),e("shrineSign",0,ze+2.576,-We+.182,.818,.25,.035),Bi(s,0,ze+3.005,-We,5.624,3.03,1.047),Qf(s,3.78,ze+2.535,-We+.139)}function vx(s){const e=s.block.bind(s);e("stone",0,ze-.492,-We-4.87,13.62,.941,10.22);for(let r=-6;r<=6;r++)for(let o=0;o<11;o++){const a=P(r*1.028,ze-.08,-We-.455-.908*o);s.part(Math.abs(r)<2?"mortar":"stone",ic[Math.floor(yn(0,9))],a,P(1.016,.145,.902),void 0,yn(.75,1.1))}for(let r of[-1,1]){for(let o=0;o<10;o++)s.post("bark",r*6.74,-We-.18-1.113*o,ze,1.04,.066);for(let o of[.384,.862])e("cedar",6.74*r,ze+o,-We-5,.1,.126,10.063);for(let o=0;o<6;o++)s.post("bark",r*(2.24+o*.88),-We-10.06,ze,1.09,.066);e("cedar",r*4.59,ze+.78,-We-10,4.67,.136,.121),e("cedar",r*4.59,ze+.396,-We-10,4.67,.116,.121),e("slate",4.46*r,ze+.074,-We,.36*13,.17,.32);for(let o=0;o<6;o++)s.post("bark",r*(2.2+o*.885),-We+.044,ze,.93,.064);e("bark",4.44*r,ze+.858,-We,4.55,.077,.07)}const t=-We-9.233;e("slate",0,ze+.178,t,6.98,.391,5.04),e("cedar",0,ze+.441,t,6.736,.22,4.84,.96);for(let r=0;r<4;r++)e("stone",0,ze+.054+.132*r,t+2.834-.195*r,3.25,.136,.42,.964);e("bark",0,ze+1.912,t-.406,6.28,2.813,3.08);for(let r=-3;r<=3;r++){const o=r*.997;if(e("cedar",o,ze+1.897,t+1.178,.167,2.92,.19),e("copper",o,ze+.703,t+1.181,.183,.225,.207),r===3)break;e("paper",o+.5,ze+2.219,t+1.146,.872,1.079,.014,.488);for(let a=1;a<10;a++)e("bark",o+a*.099,ze+2.181,t+1.174,.031,1.178,.056);for(let a=0;a<4;a++)e("cedar",o+.5,ze+1.612+.38*a,t+1.189,.926,.044,.063);e("cedar",o+.5,ze+1.047,t+1.141,.793,.746,.075,.763)}for(let r of[-1,1])for(let o of[-1,1]){const a=r*2.75;s.post("cedar",a,t+o*2.077,ze+.436,3,.135),e("bark",a,ze+3.114,t+o*2.072,.77,.299,.54),e("copper",a,ze+.764,t+o*2.078,.29,.274,.286)}e("cedar",0,ze+3.1,t+2.087,6.66,.262,.314),Bi(s,0,ze+3.429,t,8.37,6.424,1.809),Qf(s,5.5,ze+3.055,t+2.223),s.part("brass",e0,P(0,ze+2.487,t+2.233),P(.198,.202,.198));for(let r of[-1,1])for(let o=0;o<4;o++){const a=r*2.75;e("cedar",a,ze+2.69+o*.14,t+2.11,.43+o*.16,.117,.44+o*.18,1.25),e("brass",a,ze+2.695+o*.14,t+2.345+o*.09,.105,.078,.022)}for(let r=0;r<27;r++)e("cedar",(r-13)*.296,ze+3.219,t+3.01,.112,.136,.52,.98,0,.504),e("copper",(r-13)*.296,ze+3.104,t+3.241,.104,.071,.07);for(let r of[-1,1])e("brass",r*.583,ze+.924,t+2.612,.056,.631,.02);for(let r of[.7,1.162])e("bark",0,ze+r,t+2.611,1.31,.072,.032);e("cedar",0,ze+.919,t+2.32,1.29,.659,.563);for(let r=-5;r<=5;r++)e("bark",.113*r,ze+1.28,t+2.318,.063,.035,.583);for(const r of[-1,1]){const o=r*2.32,a=-We-4.8;for(const[c,l,u]of[[.08,.411,.16],[.224,.322,.13],[.592,.164,.66],[.921,.311,.094],[1.035,.375,.151]])s.post("stone",o,a,ze+c-u/2,u,l);e("ink",o,ze+1.318,a,.39,.443,.39);for(const c of[-1,1])for(const l of[-1,1])e("stone",o+c*.194,ze+1.32,a+l*.194,.1,.488,.1);s.part("slate",Jf,P(o,ze+1.709,a),P(1.45,1.656,1.45)),s.part("stone",e0,P(o,ze+1.973,a),P(.125,.17,.125))}const n=-4.81,i=-We-3.26;for(const r of[-1,1])for(const o of[-1,1])e("bark",n+r*1.048,ze+1.264,i+o*.747,.122,2.537,.122);Bi(s,n,ze+2.487,i,2.883,2.43,.757),e("slate",n,ze+.391,i,1.94,.716,1.178,.85,0,0,0,!0),e("copper",n,ze+.75,i,1.611,.037,.911);for(const r of[-1,1])e("stone",n+r*.889,ze+.795,i,.167,.181,1.137),e("stone",n,ze+.795,i+r*.517,1.756,.181,.146);s.beam("moss",P(n-.74,ze+.958,i-.425),P(n+.73,ze+.968,i-.421),.043,1.71);for(let r=-1;r<=1;r++)s.beam("dust",P(n+.346*r,ze+.902,i+.635),P(n+.346*r,ze+.969,i-.428),.019,1.5),s.post("brass",n+.346*r,i-.389,ze+.941,.109,.088)}function xx(s,e,t){const n=new gt;n.position.copy(gi),n.rotation.y=Hn,s.add(n);const i=new Vt(e,s);for(const[f,d]of[59.36,62.21,65.41,68.81,71.12,73.77,76.5,79.05,81.82].entries()){const g=Dn(d).side(1.893),v=t(g.x,g.z)??g.y-.27,m=Math.max(g.y-.036,v);i.block("slate",g.x,m-.252,g.z,.45,.592,.45,.79),Rl(i,g.x,m,g.z,f)}for(const[f,d]of[165.7,168.5,199.52,202.61,205.42,208.47,211.6,214.51,217.2].entries()){const g=f<2?7.6:5.53,v=pi(Dt(d).to(-g,0)),m=t(v.x,v.z)??ls(v.x,v.z,g);i.block("slate",v.x,m-.38,v.z,.616,.853,.598,.774,.11,0,0,!0),Rl(i,v.x,m,v.z,f)}i.finish();const r=new Vt(e,n),o=new Vt(e,n),a=1.42;for(let f=0;f<ca;f++){const d=(f+.5)*vs,g=yr*(f+1);if(f%3!==1){let p=P(Math.sin(f*34)*1.46,g+.003,-d+.196);for(let y=0;y<6;y++){const x=p.clone().add(P(.042*Math.sin(11*y+f),0,-.047));o.beam("ink",p,x,.0039-4e-4*y,.63,3),p=x}}const v=f%3===0?4:3;let m=-1.81;for(let p=0;p<v;p++){const y=p===v-1?1.81-m:3.62/v*yn(.82,1.13);r.part(f%5===1?"slate":"stone",ic[(f+p*2)%9],P(m+y/2,g-.144+yn(-.007,.005),-d),P(y-.007,.287,vs+.013),void 0,yn(.64,1.197)),m+=y}for(const p of[-1,1]){r.part("slate",ic[f%9],P(p*1.906,g-.108,-d),P(.302,.325,vs+.005),void 0,yn(.615,.922));const y=qi(.89,1.43);for(let x=0;x<5;x++){const _=qi(.029,.079),E=qi(0,xt*2);o.part(x%3?"dust":"moss",mx,P(p*(y+qi(-.071,.221)),g+.011,-d+qi(-.132,.063)),P(_,.008,.44*_),new wt().setFromEuler(new kn(.084,E,.062)),qi(.55,1.25))}if(f%4!==1&&o.part("moss",bh,P(p*1.555,g-.011,-d-.142),P(qi(.117,.243),.04,.076),void 0,.707),f%3===0){const x=g+.015*Math.sin(f*1.63+p);Rl(r,p*(2.124+yn(-.048,.035)),x,-d+.057*Math.sin(f*2.19+p),f)}for(let x=0;x<6;x++)o.part("moss",bh,P(p*yn(1.21,1.854),g-.011,-d+yn(-.202,-.123)),P(yn(.058,.149),.028,yn(.04,.114)),void 0,yn(.43,1.36))}f%3===0&&(r.post("vermilion",a,-d,g,.949,.028,.67),r.post("slate",a,-d,g,.101,.051))}r.beam("vermilion",P(a,.984,.111),P(a,ze+1.051,-We-.061),.038,.66),r.beam("bark",P(a,1.011,.111),P(a,ze+1.078,-We-.061),.031,1.1);for(let f=0;f<6;f++)for(let d=-2;d<3;d++)r.part("stone",ic[(f+d+4)%9],P(1.12*d,-.096,.389+f*.784),P(1.115,.18,.777),void 0,yn(.77,1.15));const c=new Vt(e,n,6.02,ze,-We-2.32,Math.PI);ua(c,0,0,0),c.finish();const l=4.27,u=-We-6.24;for(const f of[-1,1])r.post("cedar",l+f*1.025,u,ze,2.139,.074),r.block("stone",l+f*1.025,ze+.136,u,.233,.281,.237,1,0,0,0,!0),r.block("copper",l,ze+2.093,u+f*.165,2.48,.065,.41,1,0,f*.42);for(let f=0;f<2;f++){r.block("bark",l,ze+1.88-f*.348,u,2.241,.107,.097);for(let d=-4;d<=4;d++){const g=ze+1.837-f*.348,v=l+d*.213,m=Math.sin(f+d*8)*.06;r.beam("vermilion",P(v,g,u+.074),P(v+m,g-.089,u+.127),.005),r.block("ema",v+m,g-.146,u+.128,.17,.121,.019,1.26,0,0,m*3)}}r.block("bark",l,ze+.404,u+.089,1.204,.766,.524),r.block("cedar",l,ze+.803,u+.087,1.36,.094,.654),r.block("kuji",l,ze+.558,u+.369,.81,.33,.034);for(const f of[-1,1])r.post("vermilion",l+f*.31,u+.138,ze+.854,.31,.102);for(let f=-6;f<=6;f++)r.block("paper",l+(f%2?.312:-.312)+.012*f,ze+1.17,u+.125+.024*Math.sin(f*2.63),.018,.12,.045,1,0,0,-f*.043);gx(r),vx(r),r.finish(),o.finish(!1);const h=jt(gi);return f=>{const d=f.distanceTo(h);n.visible=d<116,i.root.visible=d<87,o.root.visible=d<43}}const Sh=Kf(),_x=new zi(1,0),vc=new zi(1,2),yo=vc.attributes.position;for(let s=0;s<yo.count;s++){const e=yo.getX(s),t=yo.getY(s),n=yo.getZ(s),i=1+.14*Math.sin(6*e-2*t+3*n)+.073*Math.cos(9*n-4*e);yo.setXYZ(s,e*i+.15*t,Math.min(.69+.14*e,t*i),n*i)}vc.computeVertexNormals();const Pt=Ut(1239);function yx(){const s=[],e=[],t=[];for(let i=0;i<7;i++){const r=i*2.375,o=Pt(.32,.71),a=Pt(.21,.58),c=P(Math.cos(r),0,Math.sin(r)),l=c.clone().cross(je),u=f=>c.clone().multiplyScalar(o*f).addScaledVector(je,a*(f*2.301-1.51*f*f)),h=(f,d,g,v)=>{const m=s.length/3;for(const p of[f,f.clone().lerp(d,.41).addScaledVector(g,v),f.clone().lerp(d,.47).addScaledVector(g,-v),d])s.push(...p.toArray());t.push(m,m+1,m+2,m+1,m+3,m+2),e.push(0,0,1,0,0,1,1,1)};for(let f=0;f<13;f++){const d=f/13;if(h(u(d),u(d+.079),l,.006),!(f<2))for(let g of[-1,1])h(u(d),u(d+.112).addScaledVector(l,g*.213*Math.sin(d*Math.PI)**.72).addScaledVector(je,.025),c,.018)}}const n=new It;return n.setAttribute("position",new at(s,3)),n.setAttribute("uv",new at(e,2)),n.setIndex(t),n.computeVertexNormals(),n}const Mx=yx();function wh(s,e,t=1){s.part("leaf",Mx,e,P(t,t,t),new wt().setFromAxisAngle(je,Pt(0,pt)),Pt(.685,1.29))}function Th(s,e,t,n){s.post("bark",e.x,e.z,e.y-.27,2.358,.08),s.block("cedar",e.x,e.y+1.642,e.z,1.784,.469,.148,1,t);const i=e.clone().addScaledVector(P(Math.sin(t),0,Math.cos(t)),.083);s.block(n,i.x,i.y+1.642,i.z,1.732,.426,.024,.853,t)}function bx(s,e,t){const n=[],i=u=>{const h=new Vt(e,s),f=new Vt(e,s);return n.push({p:jt(u),far:h.root,near:f.root}),[h,f]},r=(u,h=0)=>(u.y=(t(u.x,u.z)??u.y)-h,u),o=new Vt(e,s);Th(o,r(P(-17.1,0,-.652)),1.761,"way"),Th(o,r(Dn(79.3).side(-1.876)),Dn(79.3).yaw,"returnSign");const a=new Vt(e,s,Gs.x,Gs.y,Gs.z,Zo.yaw);ua(a,0,0,0),a.block("stone",0,-.28,0,1.01,.565,2.718),a.finish();for(let u=0;u<9;u++){const h=u*gr/9,f=(u+1)*gr/9,[d,g]=i(Dn((h+f)/2).p),v=new It,m=[],p=[],y=[];for(let _=0;_<=24;_++){const E=h+(f-h)*_/24,T=Dn(E);for(const C of[-2.36,-1.451,-1.13,0,1.13,1.451,2.36]){const w=T.side(C);w.y-=Math.abs(C)>2?.274:.021;const M=m.length/3;m.push(...w.toArray()),y.push(E*.31,C*.41),_&&C!==-2.36&&p.push(M-8,M-1,M,M-8,M,M-7)}}v.setAttribute("position",new at(m,3)),v.setAttribute("uv",new at(y,2)),v.setIndex(p),v.computeVertexNormals();const x=new it(v,e("dust"));x.receiveShadow=!0,d.root.add(x);for(let _=0;_<15;_++){const E=h+(f-h)*(_+.5)/15,T=Dn(E);for(let C of[-1,1]){const w=T.side(C*Pt(.462,.521));w.y-=.105,d.part(Pt()<.56?"slate":"stone",Sh[Math.floor(Pt(0,9))],w,P(Pt(.867,.996),Pt(.203,.228),Pt(.587,.706)),new wt().setFromAxisAngle(je,T.yaw+Pt(-.11,.12)),Pt(.792,1.138));const M=Pt(1.84,2.19),S=T.side(C*M);if(S.y=Math.max(t(S.x,S.z)??S.y,S.y-.021-.274*(M-1.451)/.909)-Pt(.062,.135),d.part(_%3?"moss":"slate",vc,S,P(Pt(.191,.391),Pt(.165,.54),Pt(.248,.563)),new wt().setFromAxisAngle(je,T.yaw+.16*Math.cos(E)),Pt(.618,1.123)),_%2){const A=T.side(C*Pt(1.619,1.91));A.y=Math.max(t(A.x,A.z)??A.y,A.y-.142)-.034,wh(g,A,Pt(.618,1.24))}if((C===-1&&u<4||C===1&&u>5)&&_%3===0){const A=T.side(C*1.559);d.post("bark",A.x,A.z,A.y-.32,1.334,.062);const I=Dn(E+gr/9*3/15).side(C*1.559);for(const D of[.576,.92])d.beam("cedar",A.clone().addScaledVector(je,D),I.clone().addScaledVector(je,D),.088,1.23,3)}for(let A=0;A<7;A++){const I=Dn(E+Pt(-.31,.31)).side(C*Pt(.41,1.515));I.y-=Pt(.014,.023),g.part(A%4===0?"moss":A%2?"dust":"slate",_x,I,P(Pt(.018,.055),.009,Pt(.012,.034)),new wt().setFromAxisAngle(je,Pt(0,6)),Pt(.54,1.381))}Pt()}}d.finish(),g.finish(!1)}const[c,l]=i(zt(0,6));for(let u=0;u<105;u++){const h=Pt(-1.5,We),f=u%2?1:-1,d=zt(f*Pt(2.36,3.65),h);d.y=(t(d.x,d.z)??ls(d.x,d.z,16))-.041,wh(l,d,Pt(.62,1.186)),d.y-=.217,c.part(u%4?"moss":"stone",vc,d,P(Pt(.198,.54),Pt(.287,.579),Pt(.317,.51)),void 0,Pt(.52,1.091))}for(let u=0;u<3;u++){const h=zt(-2.42,-2.73+u*.254);h.y+=.152*u,c.part("stone",Sh[u],h,P(.186,.532,.29))}return c.finish(),l.finish(!1),o.finish(),u=>{for(const h of n){const f=u.distanceTo(h.p);h.far.visible=f<66,h.near.visible=f<22}o.root.visible=u.distanceTo(n[4].p)<114,a.root.visible=u.distanceTo(n[4].p)<65}}function Sx(s,e,t,n){const i=br(e,t),r=new gt,o=Ut(723),a=xx(s,i,n),c=bx(s,i,n);s.add(r),r.position.y=-.032,r.rotation.x=-Math.atan(Lf);const l=new Vt(i,r),u=l.block.bind(l);u("slate",-4,-.78,0,5.06,1.42,25.52),u("mortar",-3.98,-.092,0,5.07,.18,25.42);for(let m=-15;m<=15;m++){const p=m*.816;u("stone",-1.69,-.094,p,.508,.2,.808,o(.94,1.24),0,0,0,!0),u("chalk",-1.946,.006,p,.08,.011,.81),u("gold",-2.122,.006,p,.23,.018,.807,.89);for(let y=-3;y<=3;y++)for(let x of[-1,0,1])l.post("gold",-2.122+x*.074,p+y*.104,.012,.008,.017);u("ink",-5.67,.002,p,.15,.009,.814);for(let y=-8;y<=8;y++)u("steel",-5.67,.008,p+y*.047,.146,.009,.024,.57);m%2===0&&u("ink",-3.86,.001,p,3.22,.005,.007)}for(let m of V0.slice(0,2))ua(l,m.x,0,m.z);for(let m of[-1,1]){for(let p=0;p<6;p++)l.post("steel",-1.8-p*.807,m*12.58,0,1.1,.033);for(let p=0;p<4;p++)l.post("steel",-6.1,m*(8.23+p*1.45),0,1.1,.033);for(const p of[.36,.72,1.092])l.beam("steel",P(-1.8,p,12.58*m),P(-6.1,p,12.58*m),.03),l.beam("steel",P(-6.1,p,12.58*m),P(-6.1,p,8.2*m),.03)}for(const m of[-1,1]){const p=1+m*4.525;u("chalk",-8.35,1.51,p,4.66,3.01,6.362,.73);for(let y of[-6.007,-10.699]){for(let x=0;x<30;x++)u("cedar",y,.475,p+(x-14.5)*.212,.092,.95,.206,o(.73,1.17));for(const x of[.082,.959,2.36,2.91])u("bark",y,x,p,.18,.112,6.37);for(let x=-3;x<=3;x+=1.5)u("bark",y,1.53,p+x,.16,3.06,.119);u("bark",y,1.61,p+m*.89,.169,1.211,2.794);for(let x=0;x<5;x++)for(let _=0;_<2;_++)u("copper",y,1.34+_*.532,p+m*.89+(x-2)*.525,.182,.486,.477,.56)}for(let y=0;y<25;y++)u("cedar",-6.09-y*.185,1.34,1+m*1.329,.179,2.68,.103,o(.72,1.1));for(const y of[-6.024,-8.332,-10.66])u("bark",y,1.51,1+m*1.328,.196,3.02,.193)}u("slate",-8.565,-.532,1,4.604,1.013,15.88),u("mortar",-8.88,-.395,1,5.91,.79,2.69);for(const m of[-6,-10.68])u("bark",m,2.701,1,.21,.578,15.97);const h=new Vt(i,r,-8.351,0,1,xt*.5);Bi(h,0,3.13,0,16.47,6.46,1.391),h.block("station",0,2.641,2.501,2.292,.55,.075),h.block("station",0,2.641,-2.49,2.292,.55,.076,1,xt),h.block("board",2.32,1.46,2.45,.978,1.41,.061),h.block("forestPrint",4.13,1.527,1.53,1.32,.39,.012),h.block("bark",0,2.981,0,15.48,.091,4.95);for(let m of[-2,-1,0,1,2])h.block("cedar",0,2.813,m,2.66,.204,.187);h.finish();for(const m of[-8.82,-2.92,5.22,9.46])u("cedar",-4.79,1.387,m,.146,2.774,.157),u("slate",-4.79,.142,m,.26,.284,.26),u("bark",-4.391,2.802,m,3.18,.195,.162),l.beam("cedar",P(-4.79,2.124,m),P(-3.77,2.74,m),.118,1,3);for(let m=0;m<28;m++)u("bark",-4.53,2.966,m*.69-9.128,3.64,.096,.096);u("copper",-4.531,3.032,.19,3.68,.088,19.78,1.15,0,0,.077);for(let m of[-2.71,-3.92,-5.1])u("bark",m,2.93,.19,.122,.18,19.84);for(let m of[-6.43,1.1,6.87])u("steel",-3.812,2.667,m,.262,.085,1.684),u("paper",-3.81,2.606,m,.168,.053,1.57);for(const m of[-9.85,10.77]){for(const p of[-1,1])l.post("steel",-5.31,m+p*.993,0,2.116,.055);u("ink",-5.31,1.619,m,.15,.953,2.364),u("eki",-5.214,1.619,m,2.312,.918,.052,1,xt/2)}const f=new Vt(i,r,-5.508,0,3.588,xt/2);f.block("white",0,.953,0,1.067,1.829,.739,.858,0,0,0,!0),f.block("ink",0,1.382,.38,1.012,.739,.033),f.block("shelf",0,1.382,.405,.976,.681,.016),f.block("vermilion",0,.538,.376,1.03,.884,.023),f.block("steel",.34,.804,.416,.269,.297,.052),f.block("ink",.36,.862,.452,.125,.048,.033),f.block("ink",-.08,.277,.405,.736,.181,.061),f.block("ink",0,.042,0,.974,.091,.668);for(let m=0;m<3;m++){const p=.321*(m-1);f.block("ink",p,.964,.421,.201,.074,.054),f.block("steel",p,.964,.457,.153,.05,.023,1.15,0,0,0,!0),f.block("gold",p,.965,.471,.083,.015,.009)}f.block("steel",-.08,.391,.423,.781,.028,.089),f.block("ink",.37,.778,.452,.159,.017,.026),f.finish(),h.block("journeyPrint",5.55,1.54,2.454,.789,1.134,.052);for(const m of[-1,1])h.block("bark",2.32+m*.52,1.46,2.49,.046,1.521,.096),h.block("bark",2.32,1.46+m*.732,2.49,1.052,.043,.08);h.finish(),l.part("steel",new oi(.155,.13,.27,18),P(-5.709,.141,-8.164),P(1,1,1)),l.post("ink",-5.709,-8.164,.275,.002,.142),l.beam("cedar",P(-5.61,.118,-8.73),P(-5.918,1.419,-8.83),.018);for(let m=-7;m<=7;m++)l.beam("dust",P(-5.674,.311,-8.737),P(-5.55,.023,-8.69+m*.019),.014);for(let m=0;m<16;m++)l.beam("ink",P(-3.22-.047*m,.0015,5.8+Math.cos(m)*.03),P(-3.267-.047*m,.0015,5.8+Math.cos(m+1)*.03),.003,.7,3);const d=dx(r),g=px(r,i),v=new zi(1,0);for(let m=0;m<198;m++){const p=o(-5.9,-2.86);l.part(m%3?"dust":"moss",v,P(p,.007,o(-12,12)),P(.049,.007,.023),new wt().setFromAxisAngle(P(0,1,0),o(0,6)))}return l.finish(),m=>{if(d(m,t.uTime.value),r.visible=m.distanceTo(ai.p)<87,r.visible)for(const p of g)p.visible=t.uSeason.value===0&&p.getWorldPosition(P()).distanceToSquared(m)<34**2;a(m),c(m)}}function wx(s,e,t){const n=new Vt(br(e,t),s),i=n.block.bind(n);i("ink",0,-.25,0,2.52,.402,14.87),i("steel",0,2.44,0,2.79,.157,15.02,.68,0,0,0,!0);for(const r of[-1,1]){i("ink",r*1.356,2.322,0,.089,.145,15.05),i("copper",r*1.382,2.146,0,.018,.291,14.938);for(const o of[-6.66,0,6.66]){const a=o===0?8.847:1.43;i("copper",r*1.379,.396,o,.011,.782,a),i("chalk",r*1.389,.593,o,.008,.104,a),i("brass",r*1.39,.495,o,.009,.023,a),i("steel",r*1.372,.028,o,.045,.068,a)}for(let o=-3;o<=3;o++)i("copper",r*1.376,1.391,o*1.47,.017,1.196,.128);for(let o of[-5.136,5.136])i("steel",r*1.337,-.027,o,.168,.067,1.31),n.beam("ink",P(-1.21,-.711,o),P(1.21,-.711,o),.394,1,2);i("copper",0,.354,r*7.486,2.674,.756,.04),i("chalk",0,.594,r*7.511,2.655,.102,.022),i("copper",0,2.14,r*7.486,2.741,.326,.019),i("nextStop",0,2.159,r*7.5,1.128,.256,.026,1,r===1?0:xt);for(let o of[-.867,.867])n.beam("steel",P(o,.41,r*7.507),P(o,.41,r*7.586),.141,1,2),n.beam("paper",P(o,.41,r*7.58),P(o,.41,r*7.599),.11,1,2)}return n.finish(!1)}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var fi=Uint8Array,Vr=Uint16Array,Tx=Int32Array,ed=new fi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),td=new fi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ex=new fi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nd=function(s,e){for(var t=new Vr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Tx(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},id=nd(ed,2),sd=id.b,Ax=id.r;sd[28]=258,Ax[258]=28;var Rx=nd(td,0),Cx=Rx.b,t0=new Vr(32768);for(var Zt=0;Zt<32768;++Zt){var Ns=(Zt&43690)>>1|(Zt&21845)<<1;Ns=(Ns&52428)>>2|(Ns&13107)<<2,Ns=(Ns&61680)>>4|(Ns&3855)<<4,t0[Zt]=((Ns&65280)>>8|(Ns&255)<<8)>>1}var ko=(function(s,e,t){for(var n=s.length,i=0,r=new Vr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new Vr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new Vr(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],u=e-s[i],h=o[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[t0[h]>>c]=l}else for(a=new Vr(n),i=0;i<n;++i)s[i]&&(a[i]=t0[o[s[i]-1]++]>>15-s[i]);return a}),ha=new fi(288);for(var Zt=0;Zt<144;++Zt)ha[Zt]=8;for(var Zt=144;Zt<256;++Zt)ha[Zt]=9;for(var Zt=256;Zt<280;++Zt)ha[Zt]=7;for(var Zt=280;Zt<288;++Zt)ha[Zt]=8;var rd=new fi(32);for(var Zt=0;Zt<32;++Zt)rd[Zt]=5;var Px=ko(ha,9,1),Lx=ko(rd,5,1),Cl=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},yi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Pl=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Dx=function(s){return(s+7)/8|0},Ix=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new fi(s.subarray(e,t))},Nx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ti=function(s,e,t){var n=new Error(e||Nx[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Ti),!t)throw n;return n},Ux=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new fi(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new fi(i*3));var l=function(Ne){var Ke=t.length;if(Ne>Ke){var V=new fi(Math.max(Ke*2,Ne));V.set(t),t=V}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,m=e.n,p=i*8;do{if(!d){u=yi(s,h,1);var y=yi(s,h+1,3);if(h+=3,y)if(y==1)d=Px,g=Lx,v=9,m=5;else if(y==2){var T=yi(s,h,31)+257,C=yi(s,h+10,15)+4,w=T+yi(s,h+5,31)+1;h+=14;for(var M=new fi(w),S=new fi(19),A=0;A<C;++A)S[Ex[A]]=yi(s,h+A*3,7);h+=C*3;for(var I=Cl(S),D=(1<<I)-1,U=ko(S,I,1),A=0;A<w;){var B=U[yi(s,h,D)];h+=B&15;var x=B>>4;if(x<16)M[A++]=x;else{var O=0,Z=0;for(x==16?(Z=3+yi(s,h,3),h+=2,O=M[A-1]):x==17?(Z=3+yi(s,h,7),h+=3):x==18&&(Z=11+yi(s,h,127),h+=7);Z--;)M[A++]=O}}var q=M.subarray(0,T),se=M.subarray(T);v=Cl(q),m=Cl(se),d=ko(q,v,1),g=ko(se,m,1)}else Ti(1);else{var x=Dx(h)+4,_=s[x-4]|s[x-3]<<8,E=x+_;if(E>i){c&&Ti(0);break}a&&l(f+_),t.set(s.subarray(x,E),f),e.b=f+=_,e.p=h=E*8,e.f=u;continue}if(h>p){c&&Ti(0);break}}a&&l(f+131072);for(var ie=(1<<v)-1,ve=(1<<m)-1,fe=h;;fe=h){var O=d[Pl(s,h)&ie],j=O>>4;if(h+=O&15,h>p){c&&Ti(0);break}if(O||Ti(2),j<256)t[f++]=j;else if(j==256){fe=h,d=null;break}else{var J=j-254;if(j>264){var A=j-257,oe=ed[A];J=yi(s,h,(1<<oe)-1)+sd[A],h+=oe}var $=g[Pl(s,h)&ve],Q=$>>4;$||Ti(3),h+=$&15;var se=Cx[Q];if(Q>3){var oe=td[Q];se+=Pl(s,h)&(1<<oe)-1,h+=oe}if(h>p){c&&Ti(0);break}a&&l(f+131072);var ge=f+J;if(f<se){var xe=r-se,Te=Math.min(se,ge);for(xe+f<0&&Ti(3);f<Te;++f)t[f]=n[xe+f]}for(;f<ge;++f)t[f]=t[f-se]}}e.l=d,e.p=fe,e.b=f,e.f=u,d&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?Ix(t,0,f):t.subarray(0,f)},Fx=new fi(0),kx=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Ti(6,"invalid zlib data"),(s[1]>>5&1)==1&&Ti(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function qa(s,e){return Ux(s.subarray(kx(s),-4),{i:2},e,e)}var Bx=typeof TextDecoder<"u"&&new TextDecoder,Ox=0;try{Bx.decode(Fx,{stream:!0}),Ox=1}catch{}class zx extends cp{constructor(e){super(e),this.type=1016,this.outputFormat=1023}parse(e){const M=Math.pow(2.7182818,2.2);function S(R,b){let L=0;for(let H=0;H<65536;++H)(H==0||R[H>>3]&1<<(H&7))&&(b[L++]=H);const F=L-1;for(;L<65536;)b[L++]=0;return F}function A(R){for(let b=0;b<16384;b++)R[b]={},R[b].len=0,R[b].lit=0,R[b].p=null}const I={l:0,c:0,lc:0};function D(R,b,L,F,H){for(;L<R;)b=b<<8|Ve(F,H),L+=8;L-=R,I.l=b>>L&(1<<R)-1,I.c=b,I.lc=L}const U=new Array(59);function B(R){for(let L=0;L<=58;++L)U[L]=0;for(let L=0;L<65537;++L)U[R[L]]+=1;let b=0;for(let L=58;L>0;--L){const F=b+U[L]>>1;U[L]=b,b=F}for(let L=0;L<65537;++L){const F=R[L];F>0&&(R[L]=F|U[F]++<<6)}}function O(R,b,L,F,H,G){const z=b;let ae=0,re=0;for(;F<=H;F++){if(z.value-b.value>L)return!1;D(6,ae,re,R,z);const ne=I.l;if(ae=I.c,re=I.lc,G[F]=ne,ne==63){if(z.value-b.value>L)throw new Error("Something wrong with hufUnpackEncTable");D(8,ae,re,R,z);let ue=I.l+6;if(ae=I.c,re=I.lc,F+ue>H+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ue--;)G[F++]=0;F--}else if(ne>=59){let ue=ne-59+2;if(F+ue>H+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ue--;)G[F++]=0;F--}}B(G)}function Z(R){return R&63}function q(R){return R>>6}function se(R,b,L,F){for(;b<=L;b++){const H=q(R[b]),G=Z(R[b]);if(H>>G)throw new Error("Invalid table entry");if(G>14){const z=F[H>>G-14];if(z.len)throw new Error("Invalid table entry");if(z.lit++,z.p){const ae=z.p;z.p=new Array(z.lit);for(let re=0;re<z.lit-1;++re)z.p[re]=ae[re]}else z.p=new Array(1);z.p[z.lit-1]=b}else if(G){let z=0;for(let ae=1<<14-G;ae>0;ae--){const re=F[(H<<14-G)+z];if(re.len||re.p)throw new Error("Invalid table entry");re.len=G,re.lit=b,z++}}}return!0}const ie={c:0,lc:0};function ve(R,b,L,F){R=R<<8|Ve(L,F),b+=8,ie.c=R,ie.lc=b}const fe={c:0,lc:0};function j(R,b,L,F,H,G,z,ae,re){if(R==b){F<8&&(ve(L,F,H,G),L=ie.c,F=ie.lc),F-=8;let ne=L>>F;if(ne=new Uint8Array([ne])[0],ae.value+ne>re)return!1;const ue=z[ae.value-1];for(;ne-- >0;)z[ae.value++]=ue}else if(ae.value<re)z[ae.value++]=R;else return!1;fe.c=L,fe.lc=F}function J(R){return R&65535}function oe(R){const b=J(R);return b>32767?b-65536:b}const $={a:0,b:0};function Q(R,b){const L=oe(R),H=oe(b),G=L+(H&1)+(H>>1),z=G,ae=G-H;$.a=z,$.b=ae}function ge(R,b){const L=J(R),F=J(b),H=L-(F>>1)&65535,G=F+H-32768&65535;$.a=G,$.b=H}function xe(R,b,L,F,H,G,z){const ae=z<16384,re=L>H?H:L;let ne=1,ue,_e;for(;ne<=re;)ne<<=1;for(ne>>=1,ue=ne,ne>>=1;ne>=1;){_e=0;const me=_e+G*(H-ue),we=G*ne,ke=G*ue,Pe=F*ne,Ie=F*ue;let He,Be,lt,ct;for(;_e<=me;_e+=ke){let vt=_e;const ut=_e+F*(L-ue);for(;vt<=ut;vt+=Ie){const At=vt+Pe,Kt=vt+we,ht=Kt+Pe;ae?(Q(R[vt+b],R[Kt+b]),He=$.a,lt=$.b,Q(R[At+b],R[ht+b]),Be=$.a,ct=$.b,Q(He,Be),R[vt+b]=$.a,R[At+b]=$.b,Q(lt,ct),R[Kt+b]=$.a,R[ht+b]=$.b):(ge(R[vt+b],R[Kt+b]),He=$.a,lt=$.b,ge(R[At+b],R[ht+b]),Be=$.a,ct=$.b,ge(He,Be),R[vt+b]=$.a,R[At+b]=$.b,ge(lt,ct),R[Kt+b]=$.a,R[ht+b]=$.b)}if(L&ne){const At=vt+we;ae?Q(R[vt+b],R[At+b]):ge(R[vt+b],R[At+b]),He=$.a,R[At+b]=$.b,R[vt+b]=He}}if(H&ne){let vt=_e;const ut=_e+F*(L-ue);for(;vt<=ut;vt+=Ie){const At=vt+Pe;ae?Q(R[vt+b],R[At+b]):ge(R[vt+b],R[At+b]),He=$.a,R[At+b]=$.b,R[vt+b]=He}}ue=ne,ne>>=1}return _e}function Te(R,b,L,F,H,G,z,ae,re){let ne=0,ue=0;const _e=z,me=Math.trunc(F.value+(H+7)/8);for(;F.value<me;)for(ve(ne,ue,L,F),ne=ie.c,ue=ie.lc;ue>=14;){const ke=ne>>ue-14&16383,Pe=b[ke];if(Pe.len)ue-=Pe.len,j(Pe.lit,G,ne,ue,L,F,ae,re,_e),ne=fe.c,ue=fe.lc;else{if(!Pe.p)throw new Error("hufDecode issues");let Ie;for(Ie=0;Ie<Pe.lit;Ie++){const He=Z(R[Pe.p[Ie]]);for(;ue<He&&F.value<me;)ve(ne,ue,L,F),ne=ie.c,ue=ie.lc;if(ue>=He&&q(R[Pe.p[Ie]])==(ne>>ue-He&(1<<He)-1)){ue-=He,j(Pe.p[Ie],G,ne,ue,L,F,ae,re,_e),ne=fe.c,ue=fe.lc;break}}if(Ie==Pe.lit)throw new Error("hufDecode issues")}}const we=8-H&7;for(ne>>=we,ue-=we;ue>0;){const ke=b[ne<<14-ue&16383];if(ke.len)ue-=ke.len,j(ke.lit,G,ne,ue,L,F,ae,re,_e),ne=fe.c,ue=fe.lc;else throw new Error("hufDecode issues")}return!0}function Ne(R,b,L,F,H,G){const z={value:0},ae=L.value,re=Ze(b,L),ne=Ze(b,L);L.value+=4;const ue=Ze(b,L);if(L.value+=4,re<0||re>=65537||ne<0||ne>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const _e=new Array(65537),me=new Array(16384);A(me);const we=F-(L.value-ae);if(O(R,L,we,re,ne,_e),ue>8*(F-(L.value-ae)))throw new Error("Something wrong with hufUncompress");se(_e,re,ne,me),Te(_e,me,R,L,ue,ne,G,H,z)}function Ke(R,b,L){for(let F=0;F<L;++F)b[F]=R[b[F]]}function V(R){for(let b=1;b<R.length;b++){const L=R[b-1]+R[b]-128;R[b]=L}}function rt(R,b){let L=0,F=Math.floor((R.length+1)/2),H=0;const G=R.length-1;for(;!(H>G||(b[H++]=R[L++],H>G));)b[H++]=R[F++]}function Xe(R){let b=R.byteLength;const L=new Array;let F=0;const H=new DataView(R);for(;b>0;){const G=H.getInt8(F++);if(G<0){const z=-G;b-=z+1;for(let ae=0;ae<z;ae++)L.push(H.getUint8(F++))}else{const z=G;b-=2;const ae=H.getUint8(F++);for(let re=0;re<z+1;re++)L.push(ae)}}return L}function Ge(R,b,L,F,H,G){let z=new DataView(G.buffer);const ae=L[R.idx[0]].width,re=L[R.idx[0]].height,ne=3,ue=Math.floor(ae/8),_e=Math.ceil(ae/8),me=Math.ceil(re/8),we=ae-(_e-1)*8,ke=re-(me-1)*8,Pe={value:0},Ie=new Array(ne),He=new Array(ne),Be=new Array(ne),lt=new Array(ne),ct=new Array(ne);for(let ut=0;ut<ne;++ut)ct[ut]=b[R.idx[ut]],Ie[ut]=ut<1?0:Ie[ut-1]+_e*me,He[ut]=new Float32Array(64),Be[ut]=new Uint16Array(64),lt[ut]=new Uint16Array(_e*64);for(let ut=0;ut<me;++ut){let At=8;ut==me-1&&(At=ke);let Kt=8;for(let dt=0;dt<_e;++dt){dt==_e-1&&(Kt=we);for(let bt=0;bt<ne;++bt)Be[bt].fill(0),Be[bt][0]=H[Ie[bt]++],ot(Pe,F,Be[bt]),ce(Be[bt],He[bt]),Se(He[bt]);te(He);for(let bt=0;bt<ne;++bt)Ue(He[bt],lt[bt],dt*64)}let ht=0;for(let dt=0;dt<ne;++dt){const bt=L[R.idx[dt]].type;for(let Xt=8*ut;Xt<8*ut+At;++Xt){ht=ct[dt][Xt];for(let ln=0;ln<ue;++ln){const $n=ln*64+(Xt&7)*8;z.setUint16(ht+0*bt,lt[dt][$n+0],!0),z.setUint16(ht+2*bt,lt[dt][$n+1],!0),z.setUint16(ht+4*bt,lt[dt][$n+2],!0),z.setUint16(ht+6*bt,lt[dt][$n+3],!0),z.setUint16(ht+8*bt,lt[dt][$n+4],!0),z.setUint16(ht+10*bt,lt[dt][$n+5],!0),z.setUint16(ht+12*bt,lt[dt][$n+6],!0),z.setUint16(ht+14*bt,lt[dt][$n+7],!0),ht+=16*bt}}if(ue!=_e)for(let Xt=8*ut;Xt<8*ut+At;++Xt){const ln=ct[dt][Xt]+8*ue*2*bt,$n=ue*64+(Xt&7)*8;for(let ci=0;ci<Kt;++ci)z.setUint16(ln+ci*2*bt,lt[dt][$n+ci],!0)}}}const vt=new Uint16Array(ae);z=new DataView(G.buffer);for(let ut=0;ut<ne;++ut){L[R.idx[ut]].decoded=!0;const At=L[R.idx[ut]].type;if(L[ut].type==2)for(let Kt=0;Kt<re;++Kt){const ht=ct[ut][Kt];for(let dt=0;dt<ae;++dt)vt[dt]=z.getUint16(ht+dt*2*At,!0);for(let dt=0;dt<ae;++dt)z.setFloat32(ht+dt*2*At,le(vt[dt]),!0)}}}function Fe(R,b,L,F,H,G){const z=new DataView(G.buffer),ae=L[R],re=ae.width,ne=ae.height,ue=Math.ceil(re/8),_e=Math.ceil(ne/8),me=Math.floor(re/8),we=re-(ue-1)*8,ke=ne-(_e-1)*8,Pe={value:0};let Ie=0;const He=new Float32Array(64),Be=new Uint16Array(64),lt=new Uint16Array(ue*64);for(let ct=0;ct<_e;++ct){let vt=8;ct==_e-1&&(vt=ke);for(let ut=0;ut<ue;++ut)Be.fill(0),Be[0]=H[Ie++],ot(Pe,F,Be),ce(Be,He),Se(He),Ue(He,lt,ut*64);for(let ut=8*ct;ut<8*ct+vt;++ut){let At=b[R][ut];for(let Kt=0;Kt<me;++Kt){const ht=Kt*64+(ut&7)*8;for(let dt=0;dt<8;++dt)z.setUint16(At+dt*2*ae.type,lt[ht+dt],!0);At+=16*ae.type}if(ue!=me){const Kt=me*64+(ut&7)*8;for(let ht=0;ht<we;++ht)z.setUint16(At+ht*2*ae.type,lt[Kt+ht],!0)}}}ae.decoded=!0}function ot(R,b,L){let F,H=1;for(;H<64;)F=b[R.value],F==65280?H=64:F>>8==255?H+=F&255:(L[H]=F,H++),R.value++}function ce(R,b){b[0]=le(R[0]),b[1]=le(R[1]),b[2]=le(R[5]),b[3]=le(R[6]),b[4]=le(R[14]),b[5]=le(R[15]),b[6]=le(R[27]),b[7]=le(R[28]),b[8]=le(R[2]),b[9]=le(R[4]),b[10]=le(R[7]),b[11]=le(R[13]),b[12]=le(R[16]),b[13]=le(R[26]),b[14]=le(R[29]),b[15]=le(R[42]),b[16]=le(R[3]),b[17]=le(R[8]),b[18]=le(R[12]),b[19]=le(R[17]),b[20]=le(R[25]),b[21]=le(R[30]),b[22]=le(R[41]),b[23]=le(R[43]),b[24]=le(R[9]),b[25]=le(R[11]),b[26]=le(R[18]),b[27]=le(R[24]),b[28]=le(R[31]),b[29]=le(R[40]),b[30]=le(R[44]),b[31]=le(R[53]),b[32]=le(R[10]),b[33]=le(R[19]),b[34]=le(R[23]),b[35]=le(R[32]),b[36]=le(R[39]),b[37]=le(R[45]),b[38]=le(R[52]),b[39]=le(R[54]),b[40]=le(R[20]),b[41]=le(R[22]),b[42]=le(R[33]),b[43]=le(R[38]),b[44]=le(R[46]),b[45]=le(R[51]),b[46]=le(R[55]),b[47]=le(R[60]),b[48]=le(R[21]),b[49]=le(R[34]),b[50]=le(R[37]),b[51]=le(R[47]),b[52]=le(R[50]),b[53]=le(R[56]),b[54]=le(R[59]),b[55]=le(R[61]),b[56]=le(R[35]),b[57]=le(R[36]),b[58]=le(R[48]),b[59]=le(R[49]),b[60]=le(R[57]),b[61]=le(R[58]),b[62]=le(R[62]),b[63]=le(R[63])}function Se(R){const b=.5*Math.cos(.7853975),L=.5*Math.cos(3.14159/16),F=.5*Math.cos(3.14159/8),H=.5*Math.cos(3*3.14159/16),G=.5*Math.cos(5*3.14159/16),z=.5*Math.cos(3*3.14159/8),ae=.5*Math.cos(7*3.14159/16),re=new Array(4),ne=new Array(4),ue=new Array(4),_e=new Array(4);for(let me=0;me<8;++me){const we=me*8;re[0]=F*R[we+2],re[1]=z*R[we+2],re[2]=F*R[we+6],re[3]=z*R[we+6],ne[0]=L*R[we+1]+H*R[we+3]+G*R[we+5]+ae*R[we+7],ne[1]=H*R[we+1]-ae*R[we+3]-L*R[we+5]-G*R[we+7],ne[2]=G*R[we+1]-L*R[we+3]+ae*R[we+5]+H*R[we+7],ne[3]=ae*R[we+1]-G*R[we+3]+H*R[we+5]-L*R[we+7],ue[0]=b*(R[we+0]+R[we+4]),ue[3]=b*(R[we+0]-R[we+4]),ue[1]=re[0]+re[3],ue[2]=re[1]-re[2],_e[0]=ue[0]+ue[1],_e[1]=ue[3]+ue[2],_e[2]=ue[3]-ue[2],_e[3]=ue[0]-ue[1],R[we+0]=_e[0]+ne[0],R[we+1]=_e[1]+ne[1],R[we+2]=_e[2]+ne[2],R[we+3]=_e[3]+ne[3],R[we+4]=_e[3]-ne[3],R[we+5]=_e[2]-ne[2],R[we+6]=_e[1]-ne[1],R[we+7]=_e[0]-ne[0]}for(let me=0;me<8;++me)re[0]=F*R[16+me],re[1]=z*R[16+me],re[2]=F*R[48+me],re[3]=z*R[48+me],ne[0]=L*R[8+me]+H*R[24+me]+G*R[40+me]+ae*R[56+me],ne[1]=H*R[8+me]-ae*R[24+me]-L*R[40+me]-G*R[56+me],ne[2]=G*R[8+me]-L*R[24+me]+ae*R[40+me]+H*R[56+me],ne[3]=ae*R[8+me]-G*R[24+me]+H*R[40+me]-L*R[56+me],ue[0]=b*(R[me]+R[32+me]),ue[3]=b*(R[me]-R[32+me]),ue[1]=re[0]+re[3],ue[2]=re[1]-re[2],_e[0]=ue[0]+ue[1],_e[1]=ue[3]+ue[2],_e[2]=ue[3]-ue[2],_e[3]=ue[0]-ue[1],R[0+me]=_e[0]+ne[0],R[8+me]=_e[1]+ne[1],R[16+me]=_e[2]+ne[2],R[24+me]=_e[3]+ne[3],R[32+me]=_e[3]-ne[3],R[40+me]=_e[2]-ne[2],R[48+me]=_e[1]-ne[1],R[56+me]=_e[0]-ne[0]}function te(R){for(let b=0;b<64;++b){const L=R[0][b],F=R[1][b],H=R[2][b];R[0][b]=L+1.5747*H,R[1][b]=L-.1873*F-.4682*H,R[2][b]=L+1.8556*F}}function Ue(R,b,L){for(let F=0;F<64;++F)b[L+F]=pu.toHalfFloat(k(R[F]))}function k(R){return R<=1?Math.sign(R)*Math.pow(Math.abs(R),2.2):Math.sign(R)*Math.pow(M,Math.abs(R)-1)}function N(R){return new DataView(R.array.buffer,R.offset.value,R.size)}function K(R){const b=R.viewer.buffer.slice(R.offset.value,R.offset.value+R.size),L=new Uint8Array(Xe(b)),F=new Uint8Array(L.length);return V(L),rt(L,F),new DataView(F.buffer)}function he(R){const b=R.array.slice(R.offset.value,R.offset.value+R.size),L=qa(b),F=new Uint8Array(L.length);return V(L),rt(L,F),new DataView(F.buffer)}function ye(R){const b=R.viewer,L={value:R.offset.value},F=new Uint16Array(R.columns*R.lines*(R.inputChannels.length*R.type)),H=new Uint8Array(8192);let G=0;const z=new Array(R.inputChannels.length);for(let ke=0,Pe=R.inputChannels.length;ke<Pe;ke++)z[ke]={},z[ke].start=G,z[ke].end=z[ke].start,z[ke].nx=R.columns,z[ke].ny=R.lines,z[ke].size=R.type,G+=z[ke].nx*z[ke].ny*z[ke].size;const ae=Oe(b,L),re=Oe(b,L);if(re>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(ae<=re)for(let ke=0;ke<re-ae+1;ke++)H[ke+ae]=Ee(b,L);const ne=new Uint16Array(65536),ue=S(H,ne),_e=Ze(b,L);Ne(R.array,b,L,_e,F,G);for(let ke=0;ke<R.inputChannels.length;++ke){const Pe=z[ke];for(let Ie=0;Ie<z[ke].size;++Ie)xe(F,Pe.start+Ie,Pe.nx,Pe.size,Pe.ny,Pe.nx*Pe.size,ue)}Ke(ne,F,G);let me=0;const we=new Uint8Array(F.buffer.byteLength);for(let ke=0;ke<R.lines;ke++)for(let Pe=0;Pe<R.inputChannels.length;Pe++){const Ie=z[Pe],He=Ie.nx*Ie.size,Be=new Uint8Array(F.buffer,Ie.end*2,He*2);we.set(Be,me),me+=He*2,Ie.end+=He}return new DataView(we.buffer)}function pe(R){const b=R.array.slice(R.offset.value,R.offset.value+R.size),L=qa(b),F=R.inputChannels.length*R.lines*R.columns*R.totalBytes,H=new ArrayBuffer(F),G=new DataView(H);let z=0,ae=0;const re=new Array(4);for(let ne=0;ne<R.lines;ne++)for(let ue=0;ue<R.inputChannels.length;ue++){let _e=0;switch(R.inputChannels[ue].pixelType){case 1:re[0]=z,re[1]=re[0]+R.columns,z=re[1]+R.columns;for(let we=0;we<R.columns;++we){const ke=L[re[0]++]<<8|L[re[1]++];_e+=ke,G.setUint16(ae,_e,!0),ae+=2}break;case 2:re[0]=z,re[1]=re[0]+R.columns,re[2]=re[1]+R.columns,z=re[2]+R.columns;for(let we=0;we<R.columns;++we){const ke=L[re[0]++]<<24|L[re[1]++]<<16|L[re[2]++]<<8;_e+=ke,G.setUint32(ae,_e,!0),ae+=4}break}}return G}function et(R){const b=R.viewer,L={value:R.offset.value},F=new Uint8Array(R.columns*R.lines*(R.inputChannels.length*R.type*2)),H={version:$e(b,L),unknownUncompressedSize:$e(b,L),unknownCompressedSize:$e(b,L),acCompressedSize:$e(b,L),dcCompressedSize:$e(b,L),rleCompressedSize:$e(b,L),rleUncompressedSize:$e(b,L),rleRawSize:$e(b,L),totalAcUncompressedCount:$e(b,L),totalDcUncompressedCount:$e(b,L),acCompression:$e(b,L)};if(H.version<2)throw new Error("EXRLoader.parse: "+es.compression+" version "+H.version+" is unsupported");const G=new Array;let z=Oe(b,L)-2;for(;z>0;){const Pe=Le(b.buffer,L),Ie=Ee(b,L),He=Ie>>2&3,Be=(Ie>>4)-1,lt=new Int8Array([Be])[0],ct=Ee(b,L);G.push({name:Pe,index:lt,type:ct,compression:He}),z-=Pe.length+3}const ae=es.channels,re=new Array(R.inputChannels.length);for(let Pe=0;Pe<R.inputChannels.length;++Pe){const Ie=re[Pe]={},He=ae[Pe];Ie.name=He.name,Ie.compression=0,Ie.decoded=!1,Ie.type=He.pixelType,Ie.pLinear=He.pLinear,Ie.width=R.columns,Ie.height=R.lines}const ne={idx:new Array(3)};for(let Pe=0;Pe<R.inputChannels.length;++Pe){const Ie=re[Pe];for(let He=0;He<G.length;++He){const Be=G[He];Ie.name==Be.name&&(Ie.compression=Be.compression,Be.index>=0&&(ne.idx[Be.index]=Pe),Ie.offset=Pe)}}let ue,_e,me;if(H.acCompressedSize>0)switch(H.acCompression){case 0:ue=new Uint16Array(H.totalAcUncompressedCount),Ne(R.array,b,L,H.acCompressedSize,ue,H.totalAcUncompressedCount);break;case 1:const Pe=R.array.slice(L.value,L.value+H.totalAcUncompressedCount),Ie=qa(Pe);ue=new Uint16Array(Ie.buffer),L.value+=H.totalAcUncompressedCount;break}if(H.dcCompressedSize>0){const Pe={array:R.array,offset:L,size:H.dcCompressedSize};_e=new Uint16Array(he(Pe).buffer),L.value+=H.dcCompressedSize}if(H.rleRawSize>0){const Pe=R.array.slice(L.value,L.value+H.rleCompressedSize),Ie=qa(Pe);me=Xe(Ie.buffer),L.value+=H.rleCompressedSize}let we=0;const ke=new Array(re.length);for(let Pe=0;Pe<ke.length;++Pe)ke[Pe]=new Array;for(let Pe=0;Pe<R.lines;++Pe)for(let Ie=0;Ie<re.length;++Ie)ke[Ie].push(we),we+=re[Ie].width*R.type*2;ne.idx[0]!==void 0&&re[ne.idx[0]]&&Ge(ne,ke,re,ue,_e,F);for(let Pe=0;Pe<re.length;++Pe){const Ie=re[Pe];if(!Ie.decoded)switch(Ie.compression){case 2:let He=0,Be=0;for(let lt=0;lt<R.lines;++lt){let ct=ke[Pe][He];for(let vt=0;vt<Ie.width;++vt){for(let ut=0;ut<2*Ie.type;++ut)F[ct++]=me[Be+ut*Ie.width*Ie.height];Be++}He++}break;case 1:Fe(Pe,ke,re,ue,_e,F);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(F.buffer)}function Le(R,b){const L=new Uint8Array(R);let F=0;for(;L[b.value+F]!=0;)F+=1;const H=new TextDecoder().decode(L.slice(b.value,b.value+F));return b.value=b.value+F+1,H}function tt(R,b,L){const F=new TextDecoder().decode(new Uint8Array(R).slice(b.value,b.value+L));return b.value=b.value+L,F}function nt(R,b){const L=De(R,b),F=Ze(R,b);return[L,F]}function Ae(R,b){const L=Ze(R,b),F=Ze(R,b);return[L,F]}function De(R,b){const L=R.getInt32(b.value,!0);return b.value=b.value+4,L}function Ze(R,b){const L=R.getUint32(b.value,!0);return b.value=b.value+4,L}function Ve(R,b){const L=R[b.value];return b.value=b.value+1,L}function Ee(R,b){const L=R.getUint8(b.value);return b.value=b.value+1,L}const $e=function(R,b){let L;return"getBigInt64"in DataView.prototype?L=Number(R.getBigInt64(b.value,!0)):L=R.getUint32(b.value+4,!0)+Number(R.getUint32(b.value,!0)<<32),b.value+=8,L};function Y(R,b){const L=R.getFloat32(b.value,!0);return b.value+=4,L}function Re(R,b){return pu.toHalfFloat(Y(R,b))}function le(R){const b=(R&31744)>>10,L=R&1023;return(R>>15?-1:1)*(b?b===31?L?NaN:1/0:Math.pow(2,b-15)*(1+L/1024):6103515625e-14*(L/1024))}function Oe(R,b){const L=R.getUint16(b.value,!0);return b.value+=2,L}function Ce(R,b){return le(Oe(R,b))}function Me(R,b,L,F){const H=L.value,G=[];for(;L.value<H+F-1;){const z=Le(b,L),ae=De(R,L),re=Ee(R,L);L.value+=3;const ne=De(R,L),ue=De(R,L);G.push({name:z,pixelType:ae,pLinear:re,xSampling:ne,ySampling:ue})}return L.value+=1,G}function Qe(R,b){const L=Y(R,b),F=Y(R,b),H=Y(R,b),G=Y(R,b),z=Y(R,b),ae=Y(R,b),re=Y(R,b),ne=Y(R,b);return{redX:L,redY:F,greenX:H,greenY:G,blueX:z,blueY:ae,whiteX:re,whiteY:ne}}function ft(R,b){const L=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],F=Ee(R,b);return L[F]}function Ft(R,b){const L=De(R,b),F=De(R,b),H=De(R,b),G=De(R,b);return{xMin:L,yMin:F,xMax:H,yMax:G}}function Tt(R,b){const L=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],F=Ee(R,b);return L[F]}function tn(R,b){const L=["ENVMAP_LATLONG","ENVMAP_CUBE"],F=Ee(R,b);return L[F]}function wn(R,b){const L=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],F=["ROUND_DOWN","ROUND_UP"],H=Ze(R,b),G=Ze(R,b),z=Ee(R,b);return{xSize:H,ySize:G,levelMode:L[z&15],roundingMode:F[z>>4]}}function $s(R,b){const L=Y(R,b),F=Y(R,b);return[L,F]}function ti(R,b){const L=Y(R,b),F=Y(R,b),H=Y(R,b);return[L,F,H]}function Ys(R,b,L,F,H){if(F==="string"||F==="stringvector"||F==="iccProfile")return tt(b,L,H);if(F==="chlist")return Me(R,b,L,H);if(F==="chromaticities")return Qe(R,L);if(F==="compression")return ft(R,L);if(F==="box2i")return Ft(R,L);if(F==="envmap")return tn(R,L);if(F==="tiledesc")return wn(R,L);if(F==="lineOrder")return Tt(R,L);if(F==="float")return Y(R,L);if(F==="v2f")return $s(R,L);if(F==="v3f")return ti(R,L);if(F==="int")return De(R,L);if(F==="rational")return nt(R,L);if(F==="timecode")return Ae(R,L);if(F==="preview")return L.value+=H,"skipped";L.value+=H}function Sr(R,b){const L=Math.log2(R);return b=="ROUND_DOWN"?Math.floor(L):Math.ceil(L)}function Es(R,b,L){let F=0;switch(R.levelMode){case"ONE_LEVEL":F=1;break;case"MIPMAP_LEVELS":F=Sr(Math.max(b,L),R.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return F}function Qt(R,b,L,F){const H=new Array(R);for(let G=0;G<R;G++){const z=1<<G;let ae=b/z|0;F=="ROUND_UP"&&ae*z<b&&(ae+=1);const re=Math.max(ae,1);H[G]=(re+L-1)/L|0}return H}function As(){const R=this,b=R.offset,L={value:0};for(let F=0;F<R.tileCount;F++){const H=De(R.viewer,b),G=De(R.viewer,b);b.value+=8,R.size=Ze(R.viewer,b);const z=H*R.blockWidth,ae=G*R.blockHeight;R.columns=z+R.blockWidth>R.width?R.width-z:R.blockWidth,R.lines=ae+R.blockHeight>R.height?R.height-ae:R.blockHeight;const re=R.columns*R.totalBytes,ue=R.size<R.lines*re?R.uncompress(R):N(R);b.value+=R.size;for(let _e=0;_e<R.lines;_e++){const me=_e*R.columns*R.totalBytes;for(let we=0;we<R.inputChannels.length;we++){const ke=es.channels[we].name,Pe=R.channelByteOffsets[ke]*R.columns,Ie=R.decodeChannels[ke];if(Ie===void 0)continue;L.value=me+Pe;const He=(R.height-(1+ae+_e))*R.outLineWidth;for(let Be=0;Be<R.columns;Be++){const lt=He+(Be+z)*R.outputChannels+Ie;R.byteArray[lt]=R.getter(ue,L)}}}}}function nn(){const R=this,b=R.offset,L={value:0};for(let F=0;F<R.height/R.blockHeight;F++){const H=De(R.viewer,b)-es.dataWindow.yMin;R.size=Ze(R.viewer,b),R.lines=H+R.blockHeight>R.height?R.height-H:R.blockHeight;const G=R.columns*R.totalBytes,ae=R.size<R.lines*G?R.uncompress(R):N(R);b.value+=R.size;for(let re=0;re<R.blockHeight;re++){const ne=F*R.blockHeight,ue=re+R.scanOrder(ne);if(ue>=R.height)continue;const _e=re*G,me=(R.height-1-ue)*R.outLineWidth;for(let we=0;we<R.inputChannels.length;we++){const ke=es.channels[we].name,Pe=R.channelByteOffsets[ke]*R.columns,Ie=R.decodeChannels[ke];if(Ie!==void 0){L.value=_e+Pe;for(let He=0;He<R.columns;He++){const Be=me+He*R.outputChannels+Ie;R.byteArray[Be]=R.getter(ae,L)}}}}}}function jn(R,b,L){const F={};if(R.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");F.version=R.getUint8(4);const H=R.getUint8(5);F.spec={singleTile:!!(H&2),longName:!!(H&4),deepFormat:!!(H&8),multiPart:!!(H&16)},L.value=8;let G=!0;for(;G;){const z=Le(b,L);if(z==="")G=!1;else{const ae=Le(b,L),re=Ze(R,L),ne=Ys(R,b,L,ae,re);ne===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${ae}'.`):F[z]=ne}}if((H&-7)!=0)throw console.error("THREE.EXRHeader:",F),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return F}function Zs(R,b,L,F,H,G){const z={size:0,viewer:b,array:L,offset:F,width:R.dataWindow.xMax-R.dataWindow.xMin+1,height:R.dataWindow.yMax-R.dataWindow.yMin+1,inputChannels:R.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:on};switch(R.compression){case"NO_COMPRESSION":z.blockHeight=1,z.uncompress=N;break;case"RLE_COMPRESSION":z.blockHeight=1,z.uncompress=K;break;case"ZIPS_COMPRESSION":z.blockHeight=1,z.uncompress=he;break;case"ZIP_COMPRESSION":z.blockHeight=16,z.uncompress=he;break;case"PIZ_COMPRESSION":z.blockHeight=32,z.uncompress=ye;break;case"PXR24_COMPRESSION":z.blockHeight=16,z.uncompress=pe;break;case"DWAA_COMPRESSION":z.blockHeight=32,z.uncompress=et;break;case"DWAB_COMPRESSION":z.blockHeight=256,z.uncompress=et;break;default:throw new Error("EXRLoader.parse: "+R.compression+" is unsupported")}const ae={};for(const me of R.channels)switch(me.name){case"Y":case"R":case"G":case"B":case"A":ae[me.name]=!0,z.type=me.pixelType}let re=!1,ne=!1;if(ae.R&&ae.G&&ae.B)z.outputChannels=4;else if(ae.Y)z.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(z.outputChannels){case 4:G==1023?(re=!ae.A,z.format=1023,z.colorSpace=on,z.outputChannels=4,z.decodeChannels={R:0,G:1,B:2,A:3}):G==1030?(z.format=1030,z.colorSpace=on,z.outputChannels=2,z.decodeChannels={R:0,G:1}):G==1028?(z.format=1028,z.colorSpace=on,z.outputChannels=1,z.decodeChannels={R:0}):ne=!0;break;case 1:G==1023?(re=!0,z.format=1023,z.colorSpace=on,z.outputChannels=4,z.shouldExpand=!0,z.decodeChannels={Y:0}):G==1030?(z.format=1030,z.colorSpace=on,z.outputChannels=2,z.shouldExpand=!0,z.decodeChannels={Y:0}):G==1028?(z.format=1028,z.colorSpace=on,z.outputChannels=1,z.decodeChannels={Y:0}):ne=!0;break;default:ne=!0}if(ne)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(z.type==1)switch(H){case 1015:z.getter=Ce;break;case 1016:z.getter=Oe;break}else if(z.type==2)switch(H){case 1015:z.getter=Y;break;case 1016:z.getter=Re}else throw new Error("EXRLoader.parse: unsupported pixelType "+z.type+" for "+R.compression+".");z.columns=z.width;const ue=z.width*z.height*z.outputChannels;switch(H){case 1015:z.byteArray=new Float32Array(ue),re&&z.byteArray.fill(1,0,ue);break;case 1016:z.byteArray=new Uint16Array(ue),re&&z.byteArray.fill(15360,0,ue);break;default:console.error("THREE.EXRLoader: unsupported type: ",H);break}let _e=0;for(const me of R.channels)z.decodeChannels[me.name]!==void 0&&(z.channelByteOffsets[me.name]=_e),_e+=me.pixelType*2;if(z.totalBytes=_e,z.outLineWidth=z.width*z.outputChannels,R.lineOrder==="INCREASING_Y"?z.scanOrder=me=>me:z.scanOrder=me=>z.height-1-me,R.spec.singleTile){z.blockHeight=R.tiles.ySize,z.blockWidth=R.tiles.xSize;const me=Es(R.tiles,z.width,z.height),we=Qt(me,z.width,R.tiles.xSize,R.tiles.roundingMode),ke=Qt(me,z.height,R.tiles.ySize,R.tiles.roundingMode);z.tileCount=we[0]*ke[0];for(let Pe=0;Pe<me;Pe++)for(let Ie=0;Ie<ke[Pe];Ie++)for(let He=0;He<we[Pe];He++)$e(b,F);z.decode=As.bind(z)}else{z.blockWidth=z.width;const me=Math.ceil(z.height/z.blockHeight);for(let we=0;we<me;we++)$e(b,F);z.decode=nn.bind(z)}return z}const da={value:0},pa=new DataView(e),Hc=new Uint8Array(e),es=jn(pa,e,da),Gi=Zs(es,pa,Hc,da,this.type,this.outputFormat);if(Gi.decode(),Gi.shouldExpand){const R=Gi.byteArray;if(this.outputFormat==1023)for(let b=0;b<R.length;b+=4)R[b+2]=R[b+1]=R[b];else if(this.outputFormat==1030)for(let b=0;b<R.length;b+=2)R[b+1]=R[b]}return{header:es,width:Gi.width,height:Gi.height,data:Gi.byteArray,format:Gi.format,colorSpace:Gi.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}setOutputFormat(e){return this.outputFormat=e,this}load(e,t,n,i){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=1006,o.magFilter=1006,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,i)}}function Hx(s,e,t){const n=new Je,i=s.extensions.has("EXT_color_buffer_float"),r=s.getContext(),o=r.getInternalformatParameter?.(r.RENDERBUFFER,i?r.RGBA16F:r.RGBA8,r.SAMPLES),a=o?.length?Math.min(4,o[0],s.capabilities.maxSamples):0,c=new ys(2,2,{type:i?1016:1009,depthTexture:new R0(2,2,1014),samples:t?0:Math.min(4,a)}),l=new fn({depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:c.texture},optics:{value:new W(0,1,1)},tZ:{value:c.depthTexture},invProj:{value:new Ye},toBody:{value:new Ye},motion:{value:new Et},resolution:{value:n},uMotion:e.uMotion,uDrip:e.uDrip,uTime:e.uTime,uDoor:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 vUv;
    uniform mat4 invProj,toBody;
    uniform vec4 motion;
    uniform vec2 resolution;
    uniform vec3 optics;
    uniform sampler2D tColor,tZ;
    uniform float uMotion,uTime,uDoor;
    uniform vec4 uDrip;
    float filmHash(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.143,.177,.19));v+=dot(v,v.yzx+12.67);return fract((v.x+v.y)*v.z);}
    vec3 beads(vec2 pane,float freq,float wet,float slide){
      vec2 uv=pane*freq;
      float id=filmHash(vec2(floor(uv.x),.63));
      float phase=uTime*(.121+id*.195)*slide;
      uv.y+=phase*1.16+.2*sin(phase*4.);
      vec2 cell=floor(uv);float hash=filmHash(cell);
      vec2 off=fract(uv)-.5+.51*(vec2(hash,filmHash(cell+3.71))-.5);
      off.y*=1.-.23*slide;
      float rad=.055+.163*filmHash(cell-1.81)*(.46+wet);
      float cov=smoothstep(hash,hash+.16,wet*1.06)*smoothstep(.0,.36,wet*3.);
      float fill=(1.-smoothstep(.66,1.,length(off)/rad))*cov;
      float tail=(1.-smoothstep(.009,.046,abs(off.x)))*smoothstep(.08,.196,off.y)*(1.-smoothstep(.25,.55,off.y))*slide*cov;
      return vec3(off/rad*(fill+.2*tail), fill+tail*.36);
    }
    void main(){
      vec3 c=texture2D(tColor,vUv).rgb;
      #ifdef RAIL_ECO
      if(uMotion>.01){
      #endif
      float depth=texture2D(tZ,vUv).x;
      vec4 pt=invProj*vec4(vUv*2.-1.,depth*2.-1.,1.);
      pt/=pt.w;
      vec3 local=(toBody*pt).xyz;
      float d=length(pt.xyz);
      float outside=max(abs(local.x)-1.4,abs(local.z)-7.67);
      float span=uMotion*(1.-smoothstep(5.,16.,d))*smoothstep(0.,.39,outside);
      vec2 delta=(motion.xy-(vUv*2.-1.)*motion.w)*(.5*span/max(.3,-pt.z));
      delta*=min(1.,7.8/max(.01,length(delta*resolution)));
      if(span>.01){
        float total=1.;
        #ifdef RAIL_ECO
        for(int j=-2;j<=2;j+=2){
        #else
        for(int j=-3;j<=3;j++){
        #endif
          if(j==0)continue;
          vec2 t=vUv+delta*(float(j)/6.);
          float z=texture2D(tZ,t).r;
          float w=step(depth-(1.-depth)*.46,z)*(1.-.165*abs(float(j)));
          c+=w*texture2D(tColor,t).rgb;
          total+=w;
        }
        c/=total;
      }
      #ifdef RAIL_ECO
      }
      vec2 t=.45/resolution;
      vec3 mean=(texture2D(tColor,vUv+t).rgb+texture2D(tColor,vUv-t).rgb)*.5;
      c=mix(c,mean,.20);
      #else
      // A subpixel reconstruction filter softens thin, backlit silhouettes.
      vec2 t=.53/resolution;
      vec3 mean=(texture2D(tColor,vUv+t).rgb+texture2D(tColor,vUv-t).rgb+
        texture2D(tColor,vUv+vec2(t.x,-t.y)).rgb+texture2D(tColor,vUv+vec2(-t.x,t.y)).rgb)*.25;
      float edge=length(c-mean)/(length(c)+length(mean)+.05);
      c=mix(c,mean,.15+.34*smoothstep(.04,.39,edge));
      #endif
      // Gather a depth-aware aperture disc only in the camera mode.
      if(optics.x>.001){
        float z0=texture2D(tZ,vUv).r;
        vec4 eye=invProj*vec4(vUv*2.-1.,z0*2.-1.,1.);
        float metre=max(.07,-eye.z/eye.w);
        float coc=clamp(abs(1./metre-1./optics.y)*optics.z,0.,1.)*optics.x;
        if(coc>.49){
          vec2 ray=vec2(1.,0.);float weight=1.;
          for(int j=0;j<24;j++){
            ray=mat2(-.737369,.67549,-.67549,-.737369)*ray;
            vec2 at=vUv+ray*coc*sqrt((.5+float(j))/24.)/resolution;
            float z=texture2D(tZ,at).r;
            float w=1.-smoothstep(.00031,.0031,abs(z0-z))*.72;
            c+=texture2D(tColor,at).rgb*w;weight+=w;
          }
          c/=weight;
        }
      }
      // Intersect a world ray with the actual side or end plane of the coach.
      // The opaque depth rejects seats, pillars, the door jambs and hand straps.
      if(uDrip.y>.004){
        vec3 src=toBody[3].xyz;
        if(abs(src.x)<1.3&&abs(src.z)<7.45){
          vec4 dp=invProj*vec4(vUv*2.-1.,texture2D(tZ,vUv).x*2.-1.,1.);
          vec3 farP=mat3(toBody)*(dp.xyz/dp.w);
          vec2 fac=(sign(farP.xz)*vec2(1.26,7.23)-src.xz)/(farP.xz+.0000001);
          float s=min(fac.x,fac.y);
          vec3 hit=src+farP*s;
          bool side=fac.x<fac.y;
          float drift=side?uMotion*sign(hit.x)*.33:.0;
          if(s>.0&&s<.997&&hit.y>.735&&hit.y<2.09&&!(side&&abs(abs(hit.z)-5.135)<uDoor*.576)){
            vec2 uv=vec2(side?hit.z+sign(hit.x)*27.2:hit.x,hit.y);
            vec3 q=beads(uv,41.,uDrip.y,0.)+beads(vec2(uv.x+drift*uv.y,uv.y),14.,uDrip.y*.889,1.);
            if(q.z>.01){
              vec2 offset=q.xy*vec2(.007,.014)*min(1.52,1.68/length(farP*s));
              c=mix(c,texture2D(tColor,vUv+offset).rgb*.81+vec3(.069,.087,.095)*max(.0,q.y+q.x),min(.86,q.z));
              c+=vec3(.37,.39,.43)*pow(max(.0,-q.y*.81+q.x*.63),4.);
            }
          }
        }
      }
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
      gl_FragColor.rgb=gl_FragColor.rgb*vec3(.99,.999,.987)+vec3(.006,.009,.013)+noise*.013;
    }`}),u=new w0,h=new Pc(-1,1,1,-1,0,1),f=new it(new Sn(2,2),l);f.frustumCulled=!1,u.add(f);const d=new Ye;return(g,v,m,p=t?0:2,y)=>{p===0!=!!l.defines.RAIL_ECO&&(p===0?l.defines.RAIL_ECO=1:delete l.defines.RAIL_ECO,l.needsUpdate=!0);const x=Math.min(a,Ko[p].aa);c.samples!==x&&(c.dispose(),c.samples=x),s.getDrawingBufferSize(n),l.uniforms.optics.value.set((y?.blur??0)*Math.max(n.x,n.y)*.0075,y?.focus??1,((y?.mm??35)/24)**1.5),(n.x!==c.width||n.y!==c.height)&&c.setSize(n.x,n.y),s.setRenderTarget(c),s.render(g,v);const _=l.uniforms;_.uDoor.value=m.userData.door??0,_.invProj.value.copy(v.projectionMatrixInverse),_.toBody.value.copy(m.matrixWorld).invert().multiply(v.matrixWorld),d.copy(_.toBody.value).invert(),_.motion.value.set(0,0,.02288,0).applyMatrix4(d).applyMatrix4(v.projectionMatrix),s.setRenderTarget(null),s.render(u,h)}}class Gx extends Mr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new i4(t)}),this.register(function(t){return new s4(t)}),this.register(function(t){return new r4(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new e4(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new n4(t)}),this.register(function(t){return new t4(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new o4(t)}),this.register(function(t){return new a4(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Lo.extractUrlBase(e);o=Lo.resolveURL(l,this.path)}else o=Lo.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new I0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===od){try{o[Ct.KHR_BINARY_GLTF]=new c4(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new M4(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ct.KHR_MATERIALS_UNLIT:o[h]=new qx;break;case Ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new l4(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:o[h]=new u4;break;case Ct.KHR_MESH_QUANTIZATION:o[h]=new h4;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Vx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Wx{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new st(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],on);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wf(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fp(u),l.distance=h;break;case"spot":l=new up(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class qx{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ni}extendParams(e,t,n){const i=[];e.color=new st(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dn))}return Promise.all(i)}}class Xx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class jx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(a,a)}return Promise.all(r)}}class $x{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Zx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Kx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Jx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(a[0],a[1],a[2],on),Promise.all(r)}}class Qx{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class e4{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dn)),Promise.all(r)}}class t4{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class n4{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class i4{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class s4{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class r4{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class o4{constructor(e){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class a4{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==hi.TRIANGLES&&l.mode!==hi.TRIANGLE_STRIP&&l.mode!==hi.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const g of h){const v=new Ye,m=new W,p=new wt,y=new W(1,1,1),x=new mn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,v.compose(m,p,y));for(const _ in c)if(_==="_COLOR_0"){const E=c[_];x.instanceColor=new $o(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Ht.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const od="glTF",Mo=12,Eh={JSON:1313821514,BIN:5130562};class c4{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Mo,r=new DataView(e,Mo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Eh.JSON){const l=new Uint8Array(e,Mo+o,a);this.content=n.decode(l)}else if(c===Eh.BIN){const l=Mo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class l4{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=n0[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=n0[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=jr[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const g in d.attributes){const v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},a,l,on,f)})})}}class u4{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class h4{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}}class ad extends aa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+h;for(let _=0;_!==a;_++){const E=o[v+_+a],T=o[v+_+c]*u,C=o[g+_+a],w=o[g+_]*u;r[_]=y*E+x*T+m*C+p*w}return r}}const f4=new wt;class d4 extends ad{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return f4.fromArray(r).normalize().toArray(r),r}}const hi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ah={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Rh={33071:1001,33648:1002,10497:1e3},Ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},n0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},p4={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Dl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function m4(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),s.DefaultMaterial}function ir(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function g4(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function v4(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x4(s){let e;const t=s.extensions&&s.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Il(t.attributes):e=s.indices+":"+Il(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Il(s.targets[n]);return e}function Il(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function i0(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _4(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const y4=new Ye;class M4{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new bf(this.options.manager):this.textureLoader=new pp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new I0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ir(r,a,i),Vi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Lo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ll[i.type],a=jr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new An(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ll[i.type],l=jr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,m;if(d&&d!==h){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(y);x||(v=new l(a,p*d,i.count*d/u),x=new w1(v,d/u),t.cache.add(y,x)),m=new T0(x,c,f%d/u,g)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),m=new An(v,c,g);if(i.sparse!==void 0){const p=Ll.SCALAR,y=jr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new y(o[1],x,i.sparse.count*p),T=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new An(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,w=E.length;C<w;C++){const M=E[C];if(m.setX(M,T[C*c]),c>=2&&m.setY(M,T[C*c+1]),c>=3&&m.setZ(M,T[C*c+2]),c>=4&&m.setW(M,T[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ah[f.magFilter]||1006,u.minFilter=Ah[f.minFilter]||1008,u.wrapS=Rh[f.wrapS]||1e3,u.wrapT=Rh[f.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){const m=new bn(v);m.needsUpdate=!0,f(m)}),t.load(Lo.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Vi(h,o),h.userData.mimeType=o.mimeType||_4(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new pf,Zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new df,Zi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $t}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ct.KHR_MATERIALS_UNLIT]){const h=i[Ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new st(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,dn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=2);const u=r.alphaMode||Dl.OPAQUE;if(u===Dl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Dl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ni&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ni&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ni){const h=r.emissiveFactor;a.emissive=new st().setRGB(h[0],h[1],h[2],on)}return r.emissiveTexture!==void 0&&o!==Ni&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dn)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Vi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ir(i,h,r),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ch(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=x4(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ch(new It,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?m4(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){const v=u[d],m=o[d];let p;const y=l[d];if(m.mode===hi.TRIANGLES||m.mode===hi.TRIANGLE_STRIP||m.mode===hi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ff(v,y):new it(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===hi.TRIANGLE_STRIP?p.geometry=ph(p.geometry,1):m.mode===hi.TRIANGLE_FAN&&(p.geometry=ph(p.geometry,2));else if(m.mode===hi.LINES)p=new L1(v,y);else if(m.mode===hi.LINE_STRIP)p=new A0(v,y);else if(m.mode===hi.LINE_LOOP)p=new D1(v,y);else if(m.mode===hi.POINTS)p=new mf(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v4(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vi(p,r),m.extensions&&ir(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ir(i,h[0],r),h[0];const f=new gt;r.extensions&&ir(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(be.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Pc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ec(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],g=i.samplers[d.sampler],v=d.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let x=0,_=f.length;x<_;x++){const E=f[x],T=d[x],C=g[x],w=v[x],M=m[x];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const S=n._createAnimationTracks(E,T,C,w,M);if(S)for(let A=0;A<S.length;A++)p.push(S[A])}const y=new tp(r,void 0,p);return Vi(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,y4)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new E0:l.length>1?u=new gt:l.length===1?u=l[0]:u=new Ht,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Vi(u,r),r.extensions&&ir(n,u,r),r.matrix!==void 0){const h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new gt;n.name&&(r.name=i.createUniqueName(n.name)),Vi(r,n),n.extensions&&ir(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Zi||f instanceof bn)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Us[r.path]===Us.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Us[r.path]){case Us.weights:l=eo;break;case Us.rotation:l=to;break;case Us.translation:case Us.scale:l=no;break;default:switch(n.itemSize){case 1:l=eo;break;case 2:case 3:default:l=no;break}break}const u=i.interpolation!==void 0?p4[i.interpolation]:2301,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Us[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=i0(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof to?d4:ad;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function b4(s,e,t){const n=e.attributes,i=new Oi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new W(c[0],c[1],c[2]),new W(l[0],l[1],l[2])),a.normalized){const u=i0(jr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new W,c=new W;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const v=i0(jr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ch(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=n0[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Lt.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),Vi(s,e),b4(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?g4(s,e.targets,t):s})}const X0=["forestPrint","localPrint","bluePrint","schedule","sticker","map","gauge","warn","cab","fare","notice","timetable","emergency","number"],S4={floor:[6907498,.37,.146,"fleck"],trim:[8552048,.46,.26],ceiling:[15525583,.5,.13,"wear"],cream:[15065033,.47,.16,"wear"],dado:[13027767,.5,.21,"wear"],endpanel:[9934730,.48,.19,"wear"],chrome:[12765384,.227,.92,"wear"],aluminium:[12239549,.296,.82,"wear"],roller:[12103570,.66,.12],brass:[15244576,.44,.3],red:[16004377,.44],flint:[6643540,.49,.32],grille:[2104857,.78,.12],seal:[1514524,.8],gasket:[2697252,.73],crevice:[1841431,.78],badge:[2499882,.57,.23],console:[5468015,.38,.29],driver:[3424327,.68],moquette:[1526417,.877,0,"pile"],back:[1328007,.856,0,"pile"],piping:[3435452,.72],strap:[12236193,.67],porcelain:[15460825,.41,.05,"wear"],steelClip:[12106674,.38,.82,"wear"],tube:[16645617,.44],display:[8773569,.38]};async function w4(s,e,t,n,i,r){new Uint8Array(s)[0]===31&&(s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());const o=(await new Gx().parseAsync(s,"")).scene,a=new Map;function c(M,S=!0){if(a.has(M))return a.get(M);const[A,I,D=0,U]=S4[M]||[16777215,.59,0],B=X0.includes(M)?e[M]:null,O=U==="pile",Z=D>.68,q=M==="floor",se=new $t({color:A,roughness:I,metalness:D,vertexColors:S,map:B,side:2});return M==="tube"&&se.emissive.setRGB(.985,1.16,1.014),M==="display"&&se.emissive.setRGB(.147,.51,.356),(M==="timetable"||M==="gauge")&&(se.emissive.setScalar(M==="timetable"?.692:.183),se.emissiveMap=B),se.envMap=i,se.envMapIntensity=Z?.43:q?.114:.027,se.customProgramCacheKey=()=>["natsu",U,Z,q,!!B].join(),se.onBeforeCompile=ie=>{Object.assign(ie.uniforms,t,{tMarks:{value:e[U||"wear"]}}),ie.vertexShader=`varying vec3 wP; varying vec3 lP; varying vec2 vCoords; varying vec3 localEye; varying vec3 localN;
`+ie.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 vec4 base=vec4(transformed,1.);
 localN=normal;
 #ifdef USE_INSTANCING
   base=instanceMatrix*base;localN=mat3(instanceMatrix)*localN;
 #endif
 localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 wP=(modelMatrix*base).xyz;
 lP=base.xyz;
 vCoords=uv;`),ie.fragmentShader=`varying vec3 wP; varying vec3 lP; varying vec2 vCoords; varying vec3 localEye; varying vec3 localN; uniform samplerCube uRefs; uniform sampler2D tMarks; uniform float uFill,uTravel;
`+W0+`
`+ie.fragmentShader,ie.fragmentShader=ie.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 ${S?`diffuseColor.rgb+=diffuse*vec3(.042,.046,.052)${B?"*sampledDiffuseColor.rgb":""};`:""}
 vec2 pat=${O?"vCoords*.985":q?"lP.xz*.65":"(abs(localN.y)>.52?lP.zx:lP.zy+vec2(lP.x,0.))*vec2(.52,1.04)"};
 vec3 texel=texture2D(tMarks,pat,-.56).rgb-.5;
 float nap=texel.r;
 ${U?`diffuseColor.rgb*=1.+nap*${O?"1.53":q?".86":Z?".24":".11"}+texel.g*${O?".49":".26"};`:""}
 ${O?`
 float panel=fract(vCoords.x/.48);
 float groove=smoothstep(.0,.045,min(panel,1.-panel));
 diffuseColor.rgb*=mix(.65,1.,groove)*(.923+.071*sin(vCoords.x*31.1+vCoords.y*18.));
 diffuseColor.rgb+=vec3(.002,.004,.007)*max(0.,texel.b+.4);`:""}
 float dapples=leafLight(wP);`).replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+nap*.10+texel.g*${Z?".49":q?".41":".22"},.113,1.);`).replace("#include <normal_fragment_maps>",`
 #include <normal_fragment_maps>
 ${Z||O||q?`
 vec3 along=normalize(dFdx(-vViewPosition)+vec3(.000001));
 vec3 across=normalize(cross(normal,along));
 normal=normalize(normal+along*texel.r*${O?".39":Z?".105":".123"}+across*texel.${O?"b":"g"}*${O?".44":".19"});
 `:""}`).replace("#include <lights_fragment_end>",`
 #include <lights_fragment_end>
 reflectedLight.directDiffuse*=mix(vec3(.93,1.03,1.), vec3(1.),dapples);
 `).replace("#include <aomap_fragment>",`
 #include <aomap_fragment>
 if(uSeason>2.5)reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.136,.079,.035);
 float sideBounce=pow(max(0.,(abs(lP.x)-.42)/.88),2.)*smoothstep(.03,.97,lP.y)*(1.-smoothstep(1.45,2.19,lP.y));
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*sideBounce*vec3(.022,.044,.047)*uFill;
 reflectedLight.directDiffuse*=${O?"1.284":"1.04"};
 // Very soft sky and floor bounce through the windows.
 float reach=smoothstep(.12,1.03,abs(lP.x))*(1.-smoothstep(1.76,2.38,lP.y));
 float sweep=(.13+.87*dapples*uBeam)*(.41+.59*reach);
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.039,.052,.028)*sweep;
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.023,.034,.041)*uFill;
 ${O?`
 float plush=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);
 vec3 velvet=vec3(.015,.041,.094)*(.65+plush*2.61)*(.66+texel.b*1.63+texel.g*.85);
 reflectedLight.indirectDiffuse+=velvet*(.175+.54*length(reflectedLight.directDiffuse))*(.47+.53*uFill);
 reflectedLight.directSpecular*=.72+texel.g*2.1;
 `:""}
 ${Z||q?`
 vec3 ro=normalize(lP-localEye);
 vec3 rr=reflect(ro,normalize(localN));
 ${q?`
 vec3 planeHit=lP+rr*((sign(rr.x)*1.291-lP.x)/(rr.x+.00001));
 float glow=smoothstep(.48,1.32,planeHit.y)*(1.-smoothstep(1.65,2.44,planeHit.y));
 glow*=1.-smoothstep(4.3,7.7,abs(planeHit.z));
 reflectedLight.indirectSpecular+=vec3(.028,.034,.03)*glow*(.4+pow(1.-abs(ro.y),3.))*uFill*(.58+.27*texel.g+.42*texel.r);
 `:""}
 vec3 rel=lP-vec3(0.,1.23,0.);
 vec3 ends=(sign(rr)*vec3(1.383,1.255,7.76)-rel)/(rr+.000001);
 vec3 probeDir=rel+rr*min(ends.x,min(ends.y,ends.z));
 vec3 mirror=textureCube(uRefs,normalize(probeDir),${q?"4.6":"1.84"}).rgb;
 float grazing=pow(1.-abs(dot(ro,normalize(localN))),3.);
 reflectedLight.indirectSpecular*=${q?".55":".56+.41*diffuseColor.r"};
 reflectedLight.indirectSpecular+=mirror*${q?"(.136+.392*grazing)":"(.34+.34*grazing)"}*(.85+texel.g*.51)*uFill;
 `:""}
 float bore=smoothstep(525.9,530.8,uTravel-lP.z)*(1.-smoothstep(573.2,578.1,uTravel-lP.z));
 reflectedLight.directDiffuse*=1.-bore;
 reflectedLight.directSpecular*=1.-bore;
 reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*vec3(.068,.091,.095)*(.77+.28*lP.y)+reflectedLight.indirectDiffuse*.18,bore);
 reflectedLight.indirectSpecular*=1.-.69*bore;
 reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.214,.174,.127)*uDay.w*(.641+.34*max(0.,lP.y));
 totalEmissiveRadiance*=1.+.65*uDay.w;
 `).replace("#include <lights_fragment_begin>",_t.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= dapples;"))},a.set(M,se),se}const l=[],u=[];o.traverse(M=>{if(!(M instanceof it))return;const S=M.material.name||M.name,A=S.replace(/^slide[NP]_/,"");if(A!==S&&(l.push(M),M.userData.dir=S.startsWith("slideN")?-1:1),A==="glass"){M.visible=!1,u.push(M);return}M.material=c(A),M.receiveShadow=!0,M.castShadow=["cream","ceiling","dado","gasket","aluminium","back","moquette","roller","floor","endpanel"].includes(A)});let h=38;const f=new ki(.064,.00774,12,44),d=mc([new Wn(.026,.226,.0045).translate(0,-.126,.009),new Wn(.026,.226,.0045).translate(0,-.126,-.009),new oi(.0225,.0225,.033,16).rotateZ(Math.PI/2)]),g=mc([new oi(.005,.005,.028,9).rotateX(Math.PI/2).translate(0,-.192,0),new oi(.005,.005,.028,9).rotateX(Math.PI/2).translate(0,-.161,0),new Wn(.028,.02,.023).translate(0,-.234,0)]),v=[f.translate(0,-.305,0),d,g].map((M,S)=>{const A=new mn(M,c(["porcelain","strap","steelClip"][S],!1),h);return A.frustumCulled=!1,A.receiveShadow=!0,o.add(A),A}),m=new Ht,p=Ut(195),y=Array.from({length:h},()=>{const M=p(-.71,.77),S=p(-.041,.046),A=p(-.039,.042);return{a:M,b:S,c:A,len:p(.962,1.032),phase:p(-.71,.71)}});for(const M of v)for(let S=0;S<h;S++){const A=p(.825,1.016);M.setColorAt(S,new st(A,A*p(.963,1.02),A*p(.904,.992)))}const x=[new ki(.064,.00774,6,22).translate(0,-.305,0),new ki(.064,.00774,8,30).translate(0,-.305,0),f],_=(M,S,A,I=2)=>{v[0].geometry=x[I];for(let D=0;D<h;D++){let U=D<19?-1:1,B=(D%19-9)*.481;m.position.set(U*.653,2.084,B);const{a:O,b:Z,c:q,len:se,phase:ie}=y[D];m.scale.set(1,se,1),m.rotation.set(Z+.017*Math.sin(16*Math.PI/15*S+.25*B+ie)+.006*Math.sin(M*20*Math.PI/mt),O+.08*U,q+.016*Math.cos(14*Math.PI/15*S+.33*B+ie)+A*.65,"YXZ"),m.updateMatrix();for(const ve of v)ve.setMatrixAt(D,m.matrix)}for(const D of v)D.instanceMatrix.needsUpdate=!0};_(0,0,0);const E=new hf(384,{type:1009,generateMipmaps:!0,minFilter:1008}),T=new lf(.035,20,E),C=new w0;C.environment=i,C.background=new st(.055,.095,.064),C.add(o,new Sf(15466476,11710359,.58)),T.position.y=1.3,T.update(n,C),t.uRefs.value=E.texture;const w=new fn({transparent:!0,depthWrite:!1,side:2,uniforms:{uDay:t.uDay,uTravel:t.uTravel,uRefs:t.uRefs,uFill:t.uFill,tDust:{value:e.wear}},vertexShader:`
 varying vec3 eye, norm, pos; varying vec2 pane;
 void main(){
 pane=uv;pos=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
 norm=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec3 eye,norm,pos; varying vec2 pane;
 uniform samplerCube uRefs;
 uniform sampler2D tDust;
 uniform float uFill,uTravel;uniform vec4 uDay;
 void main(){
 vec3 i=normalize(pos-eye),n=normalize(norm),r=reflect(i,n);
 float f=pow(1.-abs(dot(i,n)),3.);
 vec3 o=pos-vec3(0.,1.19,0.);
 vec3 dist=(sign(r)*vec3(1.31,1.19,6.)-o)/(r+vec3(1.e-6));
 vec3 uv=o+r*min(dist.x,min(dist.y,dist.z));
 vec3 reflected=textureCube(uRefs,normalize(uv)).rgb;
 vec2 dustUV=(pos.xy+vec2(pos.z,0.))*.884;
 vec3 debris=texture2D(tDust,dustUV).rgb;
 float dust=max(0.,debris.b-.218)+.16*abs(debris.g-.53);
 float edge=1.-smoothstep(.003,.058,min(min(pane.x,pane.y),min(1.-pane.x,1.-pane.y)));
 float dim=1.-smoothstep(.81,1.33,uFill);
 vec3 c=reflected*(1.19+.69*dim)+vec3(.021,.039,.029)+dust*.31+.026*edge;
 float tunnel=smoothstep(526.,530.,uTravel-pos.z)*(1.-smoothstep(574.,578.,uTravel-pos.z));
 tunnel=max(tunnel,.46*uDay.w);
 c=mix(c,reflected*.64+vec3(.009,.014,.017),tunnel);
 gl_FragColor=vec4(c,clamp(.031+.124*f+.038*dim+.037*dust+.089*edge+.51*tunnel,.022,.711));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});w.forceSinglePass=!0;for(let M of u)M.visible=!0,M.material=w;return{car:o,swing:_,board:M=>{const S=a.get("timetable");S&&(S.map=S.emissiveMap=M)},doors:M=>{for(const S of l)S.position.set(-.116*Math.min(1,M*6),0,S.userData.dir*.666*M)}}}const Jo=P(-10,0,-25),ps=P(-182,0,-1160),Vs=-5.6,T4=[[-10,0,-25],[-10,0,-56],[-15,.17,-96],[-47,.75,-161],[-68,2.8,-234],[-65,4,-305],[-91,6.3,-383],[-149,8.7,-476],[-168,9.2,-544],[-167,8.7,-617],[-190,7,-698],[-231,5.4,-773],[-243,4.2,-841],[-234,3.1,-905],[-200,1.8,-999],[-182,.5,-1081],[-182,0,-1124],[-182,0,-1160]],kc=new Ji(T4.map(([s,e,t])=>P(s,e,t)));kc.arcLengthDivisions=3200;kc.updateArcLengths();const cn=kc.getLength();function _n(s){const e=r=>r<0?Jo.clone().add(P(0,0,-r)):r>cn?ps.clone().add(P(0,0,cn-r)):kc.getPointAt(r/cn),t=e(s),n=e(s+.3).sub(e(s-.3)).normalize(),i=n.clone().cross(je).normalize();return{p:t,f:n,x:i,angle:Math.atan2(-n.x,-n.z),point:(r,o)=>t.clone().addScaledVector(i,r).addScaledVector(je,o)}}function E4(s){const e=_n(s+4.9),t=_n(s-4.9),n=e.p.clone().sub(t.p).normalize(),i=n.clone().cross(je).normalize(),r=i.clone().cross(n),o=new wt().setFromRotationMatrix(new Ye().makeBasis(i,r,n.clone().negate()));return{p:e.p.lerp(t.p,.5),orientation:o,curv:e.f.sub(t.f).dot(i)/9.8}}function s0(s){const{p:e,orientation:t,curv:n}=E4(s);return{p:ei(e),orientation:new wt().setFromAxisAngle(je,Yt).multiply(t),curv:n}}const A4=(s,e)=>s>=-15.44&&s<=-12.59&&e<1.09&&e>=-14.68||s>=-13.95&&s<=-10.27&&Math.abs(e)<1.01,cd=(s,e)=>s>=-15.72&&s<=-11.625&&Math.abs(e+25)<11.9&&!(s<-15.07&&Math.abs(e+25)<8),Bo=(s,e)=>A4(s,e)||cd(s,e);function R4(s,e){const t=[],n=Bo(s.x,s.z)&&s.z<-.8;if(n!==e)if(n)t.push(P(-14,0,s.z),P(-14,0,0),P(-10.65,0,0));else{const i=Jl(s);s.x<-10.5&&s.z>1.22?t.push(...i.slice(0,-4)):s.x>=-5.91&&t.push(P(-3.35,0,s.z),P(-3.35)),t.push(P(-10.6),P(-14))}return e?(n&&t.push(P(-14,0,s.z)),!n&&s.x<-11.3&&s.z>-.8&&s.z<1.21&&s.x>-15.73&&t.splice(0,t.length,P(-14)),t.push(P(-14,0,-19.865),P(-11.88,0,-19.865),P(-10.21,0,-19.865)),t):n?[...t,P(-3.35),P(-3.35,0,-5.135),P(-.24,0,-5.135)]:Jl(s)}function $r(s){return-96.4+2.6*Math.sin(s*.057)+1.47*Math.cos(s*.119)+Math.min(32,Math.max(0,-s-36)*.278)+Math.min(40,Math.max(0,s-201)*.46)}function r0(s,e){const t=$r(e),n=-.24-4.12*be.smoothstep(-s,4,70),i=be.smoothstep(e,80,96);return be.lerp(n,Vs-.025+(s-t)*.083,be.smoothstep(-s,73,95)*(1-i))}const C4=[[-3.4,0],[-13,0],[-22,0],[-30,0],[-47,1],[-66,9],[-75,9],[-89,11],[-91,29],[-92,49],[-84,66],[-82,87],[-82,105],[-99,105],[-124,105],[-124,156],[-103,158],[-80,159],[-65,149],[-56,118],[-47,92],[-38,75],[-24,57],[-19,25],[-13,0],[-3.4,0]],Ki=C4.map(([s,e],t)=>P(s,t>=12&&t<=17?-4.129:t===11?-4.14:r0(s,e)+.218,e)),xs=[P(-30,Ki[3].y,0),P(-30,Ki[3].y,-4.25),P(-30,Ki[3].y,-7.73)];Ki.slice(1).reduce((s,e,t)=>s+e.distanceTo(Ki[t]),0);const ld=[...Ki.slice(1).map((s,e)=>({a:Ki[e],b:s,i:e,r:e>=6&&e<=9?3.2:e>=12&&e<=16?1.83:2.09})),...xs.slice(1).map((s,e)=>({a:xs[e],b:s,i:25+e,r:1.3}))];function Os(s,e){let t=1/0,n=0,i=0,r=0,o=0,a=0;for(const c of ld){const l=c.b.x-c.a.x,u=c.b.z-c.a.z,h=be.clamp(((s-c.a.x)*l+(e-c.a.z)*u)/(l*l+u*u),0,1),f=Math.hypot(s-c.a.x-h*l,e-c.a.z-h*u);f-c.r<t&&(t=f-c.r,n=c.i,i=f,a=c.r,r=be.lerp(c.a.y,c.b.y,h),o=Math.atan2(-u,l))}return{id:n,dist:i,y:r,angle:o,r:a}}const j0=[[-5.4,-6.57],[-50,-.04],[-80.69,76],[-108,159.32],[-23.87,46]].map(([s,e])=>({x:s,z:e,yaw:Math.PI/2})),Qo=s=>s>=6&&s<20,Oo=(s,e)=>Math.abs(s+30)<4.06&&e<-4.22&&e>-10.71,P4=(s,e)=>Math.abs(s+30)<2.73&&e<-7.2&&e>=-9.51;function L4(s,e){if(s>-1.63||j0.some(n=>Math.abs(s-n.x)<.6&&Math.abs(e-n.z)<1.32))return;if(s>=-6.05&&Math.abs(e)<12.2)return-.032;if(s>=-11.65&&Math.abs(e)>1.32)return;if(Oo(s,e)&&e>-9.38)return xs[0].y;const t=Os(s,e);if(!(t.dist>t.r-.27)&&!(t.id>=25&&e<-3&&Math.abs(s+30)>.94))return t.y}function D4(s){const{id:e}=Os(s.x,s.z),t=e>=25?[xs[2],xs[1],...Ki.slice(0,4).reverse()]:e<=11?Ki.slice(0,e+1).reverse():Ki.slice(e+1);return s.x>=-6&&t.splice(0,t.length,P(-3.35,0,s.z)),t.concat([P(-3.35,0,-5.135),P(-.26,0,-5.135)])}const I4={name:"汐見",m:-1,platform:s=>-.032,walkFloor:L4,nearBench:(s,e)=>j0.find(t=>Math.hypot(s-t.x,e-t.z)<1.6),timetable:{x:-5.79,z:4},atLanding:s=>s.clone(),inCar:s=>s.clone(),returnWaypoints:D4,dockRotation:new wt,board:"tideBoard",sign:"tide",cue:"seaArrive",next:0},{sin:Bt,cos:Pn,PI:cs,abs:o0,exp:N4,pow:U4}=Math,lr=2*cs,{lerp:pr,smoothstep:In}=be,Wt=s=>N4(-s*s),Ph=(s,e)=>Math.sign(s)*U4(o0(s),e);class F4{pos=[];color=[];index=[];far=[];ids=[];weights=[];bones=[];detail;colors=new Map;constructor(e=!0){this.detail=e}joint(e,t=P()){const n=new E0;n.position.copy(t),n.name=e;const i=this.bones.push(n)-1;return{base:t,bone:i}}point(e,t,n,i=1,r,o=0){let a=this.colors.get(n);a||(a=new st(n),this.colors.set(n,a)),this.pos.push(t.x+e.base.x,t.y+e.base.y,t.z+e.base.z),this.color.push(a.r*i,a.g*i,a.b*i),this.ids.push(e.bone,r?.bone??0,0,0),this.weights.push(1-o,o,0,0)}grid(e,t,n,i=!0,r=!1){const o=this.pos.length/3,a=i?t:t+1;for(let u=0;u<e;u++)for(let h=0;h<a;h++)if(n(u,h),u>0&&h<t){const f=o+a*(u-1)+h,d=f-h+(h+1)%a,g=f+a,v=d+a;r?this.index.push(f,g,d,g,v,d):this.index.push(f,d,g,g,d,v)}const c=e>9?2:1,l=t>10?2:1;for(let u=0;u<e-1;u+=c)for(let h=0;h<t;h+=l){const f=Math.min(u+c,e-1)*a+o,d=Math.min(t,h+l)%a,g=o+u*a+h,v=o+u*a+d,m=f+h,p=f+d;r?this.far.push(g,m,v,m,p,v):this.far.push(g,v,m,m,v,p)}}form(e,t,n,i=18,r=1,o,a,c=0){const l=this.detail?i:Math.max(6,Math.floor(i*.55));this.grid(n.length,l,(u,h)=>{const[f,d,g,v=0,m=0,p=1]=n[u],y=h*lr/l,x=P(m+d*Ph(Bt(y),r),f,v+g*Ph(Pn(y),r)),_=o?o(x,y,f):1;this.point(e,x,t,p*_,a,a?1-In(f,c-.058,c+.058):0)},!0,n[0][0]>n.at(-1)[0])}tube(e,t,n,i,r=5,o=5,a=1,c=0){const l=new Ji(n),u=l.computeFrenetFrames(r,!1),h=l.getPoints(r);this.grid(r+1,o,(f,d)=>{const g=d*lr/o,v=i*(1-c*Math.pow(f/r,2));this.point(e,h[f].clone().addScaledVector(u.normals[f],Pn(g)*v).addScaledVector(u.binormals[f],Bt(g)*v),t,a)})}ribbon(e,t,n,i,r=2,o=1){this.grid(n+1,r,(a,c)=>this.point(e,i(a/n,2*c/r-1),t,o*(c===r?.83:1)),!1)}mesh(){const e=new It;e.setIndex(this.index),e.setAttribute("position",new at(this.pos,3)),e.setAttribute("color",new at(this.color,3)),e.setAttribute("skinIndex",new S0(this.ids,4)),e.setAttribute("skinWeight",new at(this.weights,4)),e.computeVertexNormals();const t=new $t({vertexColors:!0,roughness:.81,metalness:0,side:2});t.shadowSide=0;const n=new ff(e,t),i=new It;return i.attributes=e.attributes,i.setIndex(this.far),n.userData.coarse=i,n.add(...this.bones),n.bind(new Ec(this.bones)),n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,n}}const Nl=[[-.115,.007,.009,.044],[-.11,.032,.034,.042],[-.094,.048,.06,.024],[-.073,.061,.074,.009],[-.045,.066,.083,.003],[-.024,.071,.088,-.001],[0,.072,.09,-.004],[.035,.074,.094,-.006],[.063,.072,.09,-.01],[.085,.062,.078,-.012],[.103,.048,.059,-.013],[.117,.023,.026,-.013],[.12,.001,.001,-.013]];function Ul(s){const e=Math.max(1,Nl.findIndex(r=>r[0]>=Math.min(.12,s))),t=Nl[e-1],n=Nl[e],i=Math.max(0,(s-t[0])/(n[0]-t[0]));return[pr(t[1],n[1],i),pr(t[2],n[2],i),pr(t[3],n[3],i)]}function k4(s,e,t,n){const i=t?2957598:2301728,r=t?3680292:2499364,o=t?.963:1;function a(f,d){const[g,v,m]=Ul(d),p=o0(f)/o,y=m+v*Math.pow(Math.max(0,1-Math.pow(p/g,2.38)),.49),x=Wt((p-.031)/.019)*Wt(d/.013),_=Wt(p/.0103)*Wt((d+.016)/.031),E=Wt(p/.009)*Wt((d+.034)/.009),T=Wt((p-.011)/.006)*Wt((d+.037)/.006);return y-.0061*x+.0043*Wt((p-.031)/.023)*Wt((d-.015)/.01)+(.013*_+.011*E+.008*T)*(t?.87:1)+.005*Wt((p-.039)/.022)*Wt((d+.027)/.017)+.007*Wt(p/.022)*Wt((d+.063)/.012)+.0054*Wt(p/.021)*Wt((d+.095)/.013)}const c=s.detail?76:38,l=s.detail?66:37;s.grid(l+1,c,(f,d)=>{const g=lr*d/c,v=pr(-.115,.12,f/l),[m,p,y]=Ul(v),x=m*Bt(g)*o,_=o0(x),T=.98-.25*(Wt((_-.032)/.022)*Wt((v-.001)/.013))-.27*Wt(_/.016)*Wt((v+.042)/.004)-.11*In(-v,.072,.096)*(t?.3:1)-.18*In(v,.036,.08);s.point(e,P(x,v,Pn(g)>=0?a(x,v):y+p*Pn(g)),n,T)});const u=(f,d,g=.001)=>P(f,d,a(f,d)+g);for(const f of[-1,1]){const d=x=>.017+.0038*Bt(x*cs)-x*x*.004+(t?.003:0),g=x=>.002*x-.002,v=t?-.05:-.125;s.ribbon(e,4469291,17,(x,_)=>u(f*(.013+x*.041),d(x)+_*.0031*(1-x**3),.0015),3),s.grid(8,23,(x,_)=>{const E=_/11.5-1,T=Math.sin(cs*_/23)**.69,C=x/7,w=g(E)+T*pr(-.0033,t?.0052:.0043,C),M=f*.031+E*.0138,S=Math.hypot((E-v)*.0138,w+.0015);s.point(e,u(M,w,.0019+.0015*T*Bt(cs*C)),S<.0027?1511181:S<.0057?5322794:13350822,.84)},!1);const m=x=>Array.from({length:11},(_,E)=>{const T=E/5-1;return u(f*.031+T*.0146,g(T)+(t?.0052:.0043)*Bt(E*cs/10)**.69+x,.0025)});s.tube(e,i,m(0),.00117,12,5),s.tube(e,10184272,m(.004),57e-5,11,4);const p=.031*f+v*.0138;s.tube(e,15456439,[u(p-.001,0,.0036),u(p,6e-4,.0037)],53e-5,2,4),s.tube(e,8475456,[u(f*.005,-.04),u(f*.009,-.039),u(f*.012,-.04)],98e-5);const y=(x,_)=>P(f*(.069*o+.009*_+.002*Bt(x)),.025*_*Pn(x)-.018,-.008+.015*_*Bt(x)-.005*Pn(x));s.grid(7,18,(x,_)=>s.point(e,y(_*lr/18,x/6),n,.57+.42*x/6)),s.tube(e,n,Array.from({length:14},(x,_)=>y(_*lr/13,1)),.0036,21,6,.89),s.tube(e,n,[y(.3,.5),y(2,.58),y(3.55,.61)],.0027,9,5,.87)}s.grid(6,24,(f,d)=>{const g=d/12-1,v=f/5,m=-.062+g*g*(t?.0036:.0012),p=(1-g*g)*(.0043-.0018*Wt(g/.21));s.point(e,u(g*.023,m+pr(-.0043*(1-g*g),p,v),.0018+Bt(cs*v)*.001),f===3?7225138:t?12021857:11762019,f<3?1:.81)},!1);const h=(f,d,g=0)=>{const v=Pn(f),m=Bt(f),p=-.015+.077*In(v,.08,.77)-.047*In(-v,0,.56)-.016*Wt((v-.19)/.08)+.007*Bt(5*f)+.005*Pn(9*f-.3)+.007*Bt(3*f-.7),y=pr(p,.139,d),[x,_,E]=Ul(Math.min(.12,y-(y>0?.019*In(y,.005,.135):0))),T=(.006+.011*Bt(cs*d)+.002*Pn(8*f+4*d)+g)*(1-In(d,.945,1));return P(m*(o*x+T)+.011*d*d,y,E+v*(_+T)-.006*d)};s.grid(24,60,(f,d)=>s.point(e,h(d*lr/60,f/23),i,.86+.15*Pn(d*5+f*.23)));for(let f=0;f<54;f++){const d=f*lr/54;s.ribbon(e,f%4?r:i,11,(g,v)=>{const m=Pn(d),p=In(m,.47,.85),y=h(d+v*.104*(.47+.53*Bt(cs*g)**.56)+(.32+.13*Bt(f*1.32))*g*(.3+p),g*.94,4e-4+75e-5*(1-v*v));return y.y-=(.002+.008*(.5+.5*Pn(f*33.35))+(t?.016:.011)*p)*(1-g)**4,y.x-=(t?.006:.013)*p*(1-g)**3,y.z+=.004*p*(1-g)**2,y},3,.84+.115*(.5+.5*Pn(32.1*f)))}if(t){s.form(e,r,[[-.105,.012,.011,-.12],[-.098,.039,.037,-.12],[-.069,.055,.049,-.12],[-.043,.049,.046,-.118],[-.023,.025,.03,-.111],[-.02,.001,.001,-.11]],24,1,(f,d)=>1+.13*Bt(d*12+f.y*19));for(const f of[-1,1])s.tube(e,i,[P(.06*f,.053,.046),P(.066*f,.005,.041),P(.061*f,-.051,.029)],.004,10,5,1,.93)}}const{smoothstep:Ai,lerp:xc,clamp:Fl}=be,vr=-3.884,B4=-5.135,O4=5.44,as=Math.PI/2,Bc=[[-3.118,-5.135,as],[-2.768,-5.135,as],[-2.208,-5.135,as],[-1.656,-5.135,as],[-1.077,-5.135,as],[-.534,-5.135,as],[-.073,-5.088,1.06],[.112,-4.81,.185],[.078,-4.486,0],[.099,-4.172,-.12],[.194,-3.941,-.68],[.404,vr,-1.275],[.472,vr,-as],[.472,vr,-as]],Eo=Bc.length-1,ud=s=>-.032*(1-Ai(s,-1.57,-1.26)),z4=new Ji(Bc.map(([s,e])=>P(s,ud(s),e)),!1,"catmullrom",.44),a0=(s,e)=>{const t=Bc[s][2];return e?xc(t-Math.PI,-as,Ai(s,8.87,11.76)):t};function Lh(s,e,t){const[n,i]=Bc[s],r=a0(s,t),o=Ai(s,10,12);return{sole:P(n,ud(n),i).add(P(e*(.083+.037*o),0,-.049*e*o).applyAxisAngle(je,r)),angle:r+e*(.036+o*.092)}}function Dh(s,e,t){let n=0,i=0;for(let h=1;h<=Eo;h++)if((h%2===0?1:-1)===e){if(i=h,s<h)break;n=h}const r=Lh(n,e,t),o=Lh(i,e,t),a=n===i?0:Ai(s-i+1,.06,.94),c=Math.sin(Math.PI*a),l=r.sole.distanceTo(o.sole),u=r.sole.lerp(o.sole,a);return u.y+=c*(.024+.055*Math.min(1,l)),{sole:u,angle:xc(r.angle,o.angle,a),contact:a===0||a===1,anchor:a===1?i:n,lift:c}}function hd(s,e=!1){const t=Fl(s/.797,0,1)*Eo,n=Ai(s,.799,1),i=Dh(t,-1,e),r=Dh(t,1,e),o=Fl(t-.445*Ai(t,0,1)*(1-Ai(t,11,13)),0,Eo),a=Math.min(Eo-1,Math.floor(o)),c=xc(a0(a,e),a0(a+1,e),o-a),l=z4.getPoint(o/Eo),u=.021*Math.sin(t*Math.PI)*Ai(t,0,1)*(1-Ai(t,11,13));l.add(P(u,0,0).applyAxisAngle(je,c)),l.x+=.477*n,l.z+=.012*n;const h=Ai(t,0,.8)*(1-Ai(t,10.5,13));l.y+=xc(.911-.029*h+.012*h*Math.cos(t*Math.PI*2),.557,n);const f=i.sole.clone().sub(r.sole).applyAxisAngle(je,-c).z;return{hip:l,a:c,sit:n,feet:[i,r],swing:Fl(f*1.75,-1,1)*h}}function Ih(s,e,t,n,i){const r=e.clone().sub(s),o=Math.max(.001,r.length());r.multiplyScalar(1/o),t.addScaledVector(r,-t.dot(r)).normalize();const a=(n**2-i**2+o**2)/(2*o),c=Math.sqrt(Math.max(16e-5,n**2-a**2));return s.clone().addScaledVector(r,a).addScaledVector(t,c)}const Nh=P(0,-1,0),fd=2963012,H4=9340792,G4=4274995;function $0(s,e,t){const n=Bt(13*e+3.2*Bt(t*7+e))*.48+.26*Bt(7*e+t*22)+.26*Bt(32*e+16*t),i=.3+.7*Wt((t-.11)/.21);return s.z+=.006*n*i,s.x+=.004*Bt(e*8-t*9),1+i*.167*n}function V4(s,e,t,n,i){const r=t?12497310:4018274,o=t?.89:1;if(s.form(e,n,[[-.004,.193,.129,0,0,.55],[.008,.197,.129,0,0,.78],[.017,.195,.131],[.038,.185,.122],[.069,.184,.123],[.091,.179,.12,0,0,.86],[.11,.184,.127],[.135,.178,.119],[.155,.18,.122],[.189,.174,.116],[.23,.177,.114],[.28,.184,.124],[.332,.19,.129],[.37,.197,.127],[.42,.218,.113],[.443,.218,.103],[.467,.184,.091],[.493,.121,.076],[.502,.081,.065],[.501,.01,.011]],41,.864,(l,u,h)=>(l.x*=o,l.y-=.009*Pn(u)*In(h,.46,.5),$0(l,u,h))),s.form(e,i,[[.463,.076,.066],[.498,.063,.058],[.529,.054,.053],[.57,.055,.051,.011],[.606,.066,.059,.008]],25,1,(l,u,h)=>.56+.28*In(h,.49,.56)),s.form(e,r,[[.493,.094,.078],[.497,.092,.077],[.506,.081,.071],[.505,.063,.059]],31,1,(l,u)=>(l.y-=.012*Pn(u),1)),!t){const l=new Ji([P(-.151,.392,-.084),P(-.147,.487,-.042),P(-.133,.497,.039),P(-.111,.45,.101),P(-.063,.397,.135),P(.048,.275,.137),P(.155,.139,.128)]);s.ribbon(e,7431250,28,(u,h)=>l.getPoint(u).add(P(.022*h,.012*h*In(u,.3,.7),0)),4);for(const u of[-1,1])s.tube(e,12494205,l.getPoints(18).map((h,f)=>h.add(P(u*.017,u*.011*In(f/18,.3,.7),.0018))),.0014,18,4);return}const a=3427934;for(const l of[-1,1]){const u=new Ji([P(.124*l,.22,-.101),P(.13*l,.399,-.103),P(.128*l,.489,-.037),P(.119*l,.491,.046),P(.113*l,.455,.085),P(.111*l,.406,.116),P(.095*l,.373,.14)]);s.ribbon(e,a,28,(h,f)=>u.getPoint(h).add(P(f*.019,0,0)),5),s.ribbon(e,n,6,(h,f)=>P(l*(.024+h*.073+f*.021),.499-.068*h+.016*f,.072+.038*h+.008*f))}const c=(l,u)=>{const h=u*(.124+.061*In(l,.12,.32)+.034*l);return P(h,.393-.819*l+.008*Bt(u*4)*l*l,.154+.012*In(l,.55,1)-.003*Wt((l-.24)/.064)-(.022+.052*In(l,.08,.28))*u*u+.007*Pn(14*u+l*4)*l)};s.grid(27,27,(l,u)=>s.point(e,c(1-l/26,u/13.5-1),a,.9+.13*Bt(u*1.056+l*.21)),!1);for(const l of[0,.245,.26,.98])s.tube(e,5400949,Array.from({length:23},(u,h)=>c(l,h/11-1)),l===.245?.007:.002,24);s.ribbon(e,4218221,10,(l,u)=>c(.49-.106*l,.4+u*.255).add(P(0,0,.006)),9)}function W4(s,e){s.form(e,12429189,[[-.086,.125,.032,0,0,.64],[-.078,.153,.054],[-.069,.163,.063],[-.043,.166,.064],[.049,.162,.063],[.078,.151,.05],[.086,.138,.039],[.09,0,0]],30,.36,$0),s.ribbon(e,13350802,12,(n,i)=>P(i*.147,-.015+n*.109+.007*i*i,.073-.018*i*i*i*i-.025*In(n,.76,1)),18);for(const n of[-1,1])s.tube(e,8021840,[P(.155*n,-.068,.051),P(.16*n,.052,.047),P(.145*n,.08,.031)],.002),s.ribbon(e,7823685,5,(i,r)=>P(.095*n+r*.012,-.055+i*.105,.072),3),s.form(e,11769708,[[-.028,.011,.005,.078,.095*n],[-.014,.012,.005,.078,.095*n]],10,.34);s.tube(e,8021840,[P(-.145,-.008,.058),P(0,-.017,.074),P(.145,-.008,.058)],.002,10)}function Uh(s,e,t,n,i){const r=s.joint("thigh"+e,P(.092*e)),o=s.joint("shin"+e,P(.092*e,-.436)),a=s.joint("shoe"+e,P(.092*e,-.857)),c=s.joint("sleeve"+e,P((t?.165:.196)*e,.405)),l=s.joint("arm"+e,c.base.clone().add(P(0,-.279))),u=s.joint("hand"+e,l.base.clone().add(P(0,-.248)));s.form(r,fd,[[.072,.075,.074],[.03,.096,.106],[0,.098,.111],[-.056,.096,.106],[-.152,.093,.101],[-.228,.085,.087],[-.312,.081,.08],[-.39,.074,.077],[-.421,.072,.075],[-.436,.075,.077],[-.451,.077,.073],[-.48,.072,.073],[-.526,.071,.072],[-.58,.071,.074,-.007],[-.642,.068,.068,-.008],[-.728,.061,.061],[-.782,.062,.061],[-.794,.066,.061],[-.808,.064,.06],[-.833,.067,.064],[-.836,0,0]],23,.94,(f,d,g)=>(f.y+=.004*Bt(6*d)*Wt((g+.78)/.11),.89+.1*Bt(9*d+g*5)+.11*Bt(105*g+3*d)*(Wt((g+.8)/.075)+Wt((g+.43)/.06))),o,-.436),s.form(a,G4,[[-.059,.055,.132,.049],[-.037,.056,.132,.049],[-.023,.054,.127,.046],[-.016,.054,.112,.035],[.002,.053,.085,.009],[.024,.052,.061,-.008],[.035,.049,.054,-.009],[.036,.001,.001]],21,.74),s.form(a,H4,[[-.079,.001,.001,.049],[-.079,.051,.126,.049],[-.074,.056,.133,.049],[-.057,.057,.134,.049],[-.053,.054,.131,.049]],22,.72);for(let f=0;f<4;f++)s.tube(a,9799027,[P(-.031,.005-.007*f,.052+.011*f),P(0,.017-.007*f,.057+.011*f),P(.03,.007-.007*f,.064+.011*f)],.0027,5);const h=t?.896:1;s.form(c,i,[[.055,.031,.031],[.038,.06,.059],[.012,.068,.073],[-.018,.075,.08],[-.057,.075,.079],[-.127,.073,.079],[-.151,.075,.079],[-.17,.077,.081],[-.185,.076,.08],[-.184,.056,.057,0,0,.46]],24,.96,$0),s.form(c,n,[[-.135,.058,.061],[-.182,.053,.055,0,0,.53],[-.22,.052,.053],[-.26,.043,.044],[-.279,.042,.043],[-.298,.044,.046],[-.34,.046,.048],[-.391,.042,.043],[-.474,.031,.031],[-.51,.032,.027],[-.527,.03,.026],[-.538,.026,.023],[-.55,.002,.002]],21,1,f=>(f.x*=h,f.z*=h,.94),l,-.279),s.form(u,n,[[.035,.002,.002],[.029,.029,.022],[.012,.032,.025],[0,.032,.024],[-.037,.042,.022],[-.069,.04,.02,.004],[-.083,.034,.015,.006],[-.087,.003,.003,.007]],16,.86);for(let f=0;f<4;f++){const d=(1.5-f)*.0187,g=[.148,.157,.15,.132][f];s.form(u,n,[[-.066,.011,.016,.005,d],[-.091,.0098,.012,.01,d],[-.113,.0097,.009,.019,d],[-g+.007,.008,.008,.034,d],[-g,.003,.004,.038,d]],9,1)}return s.tube(u,n,[P(-e*.025,-.015,.004),P(-e*.041,-.041,.022),P(-e*.045,-.066,.04)],.014,7,8,1,.38),{thigh:r,leg:o,foot:a,upper:c,arm:l,hand:u}}function Xa(s,e=!1){const t=new F4,n=e?15185043:13869186,i=e?15394006:5795200,r=t.joint("pelvis"),o=t.joint("spine"),a=t.joint("head",P(0,.654,.026)),c=t.joint("canvas");t.form(r,fd,[[-.087,.133,.077],[-.056,.178,.101],[-.005,.181,.107],[.074,.165,.101]]),V4(t,o,e,i,n),e||W4(t,c),k4(t,a,e,n);const l=[Uh(t,-1,e,n,i),Uh(t,1,e,n,i)],u=t.mesh(),h=u.geometry,f=u.userData.coarse;delete u.userData.coarse;function d(y){y>3.91?u.geometry=f:y<3.5&&(u.geometry=h)}u.name=e?"汐見・店員":"青楓線・旅客",s.add(u);const g=y=>u.skeleton.bones[y.bone];function v(y,x,_,E){const T=_.clone().sub(x),C=g(y);C.position.copy(x),C.scale.y=T.length()/E,C.quaternion.setFromUnitVectors(Nh,T.normalize())}function m(y,x){const{sit:_,hip:E,a:T,feet:C,swing:w}=y;u.position.copy(E),u.rotation.y=T;const M=Bt(_*cs),S=Bt(x*1.8),A=g(o);A.rotation.set(.024+.045*_+.31*M+.004*S,e?.025:-.07*_+.042*w,.02*_,"YXZ");const I=g(a);I.position.copy(a.base).applyQuaternion(A.quaternion),I.rotation.set(.07+.17*M-.043*_+.008*S,e?.037+.023*Bt(x*.49):-.33*_-.036,.016-.049*_,"YXZ"),g(c).position.set(.034*(1-_),.15+.032*_+.077*M,.192+.036*_+.071*M),g(c).rotation.set(.02+.074*_,-.076*_,-.024*w-.044*_);for(let D=0;D<2;D++){const U=D*2-1,{thigh:B,leg:O,foot:Z,upper:q,arm:se,hand:ie}=l[D],ve=C[D].sole.clone().sub(E).applyAxisAngle(je,-T).add(P(0,.079)),fe=Ih(B.base,ve,P(U*.073,0,1),.436,.421);v(B,B.base,fe,.436),v(O,fe,ve,.421),g(Z).position.copy(ve),g(Z).rotation.y=C[D].angle-T;const j=q.base.clone().applyQuaternion(A.quaternion),J=e?P(U*.135,-.016+.025*U,.268+U*.046):P(U*.239,-.095,.05-.138*U*w).lerp(P(.174*U,.277-.02*U,.317+.004*U),_);J.z+=.067*M,J.y+=.061*M;const oe=Ih(j,J,P(U*.27,-.91,-1+.55*_),.279,.248);v(q,j,oe,.279),v(se,oe,J,.248);const $=e?P(-U*.104,-.033,.064):P(-U*.007,-.13,.013).lerp(P(-U*.099,-.061,.019),_),Q=g(ie);Q.position.copy(J),Q.quaternion.setFromUnitVectors(Nh,$.normalize()),Q.rotateY(-U*(e?2.65:1.5+1.76*_))}}const p=hd(0);return{model:u,pose:m,detailAt:d,serve(y,x,_,E){m(p,E),u.position.set(y,x+.91,_),u.rotation.y=.107}}}const q4=new ki(.213,.064,8,24),X4=new ki(.149,.019,5,20),j4=new ki(.247,.054,8,28),$4=new wt().setFromAxisAngle(P(1),xt/2);function dd(s){const e=Math.max(0,(s+3.58)/8);return 1.365*(.847+.21*Math.sin(e*xt*.799)-.968*Math.pow(e,4.57))}const pd=s=>.789+.011*(s+1)**2+.158*Math.max(0,s/4.42)**3,c0=(s,e,t)=>P(dd(s)*e,pd(s)+t,s);function fa(s,e=!1){const t=[],n=[],i=[];for(let o=0;o<=37;o++){const a=-3.58+8*o/37;for(const[c,[l,u]]of s.entries()){const h=c0(a,l,u);e&&(h.y=u+.059*(a/4.42)**3),t.push(...h.toArray()),n.push(1.7*o/37,c/(s.length-1));const f=o*s.length+c,d=s.length;o&&c&&i.push(f-d-1,f-1,f,f-d-1,f,f-d)}}const r=new It;return r.setAttribute("position",new at(t,3)),r.setAttribute("uv",new at(n,2)),r.setIndex(i),r.computeVertexNormals(),r}const Y4=fa([[-.91,-.252],[.91,-.252]]),Z4=fa([[.83,-.17],[.925,.036],[.947,.121]],!0),l0=fa([[.936,-.282],[.936,-.028],[1,-.026]]),K4=fa([[1,-.059],[1.031,-.034],[1.03,.014],[.97,.021],[.928,-.005]]),J4=fa([[.999,-.028],[.938,-.044],[.897,-.26]]);{const s=l0.getAttribute("position");for(let e=0;e<s.count;e+=3)s.setY(e,.116+.059*(s.getZ(e)/4.42)**3),s.setY(e+1,.315+.45*(pd(s.getZ(e))-.78)),s.setX(e+1,dd(s.getZ(e))*.975);l0.computeVertexNormals()}function Q4(s){const e=s.clone();e.scale(-1,1,1);const t=e.index.array;for(let n=0;n<t.length;n+=3)[t[n],t[n+1]]=[t[n+1],t[n]];return e}const e_=[Z4,l0,J4,K4].map(s=>[Q4(s),s]);function t_(s,e){const t=[];for(let n=0;n<6;n++){const i=-116+n%3*8.92,r=n<3?111.6:149.4,o=[.94,.826,1,.744,1.04,.918][n],a=[-.139,.19,-.095,.083,-.125,-.088][n]+(n>=3?xt:0),c=new Vt(e,s,i,Vs,r,a),l=c.block.bind(c),u=["vermilion","ink","copper","ink","copper","vermilion"][n],h=n%3===0?"chalk":n%3===1?"copper":"white",f=P(1,1,1);c.part("slate",Y4,P(),f);for(const g of[-1,1]){for(let x=0;x<4;x++)c.part([u,h,"mortar","ink"][x],e_[x][(g+1)/2],P(),f);const v=(x,_)=>c0(x,.94*g,_);for(let x of[-3.38,-2.26,1.78,2.44,3.12,3.77,4.33])c.beam("steel",v(x,0),v(x,.346),.018);for(const[x,_]of[[-3.38,-2.26],[1.78,2.44],[2.44,3.12],[3.12,3.77],[3.77,4.33]])c.beam("steel",v(x,.346),v(_,.346),.021);const m=new wt().setFromAxisAngle(je,xt/2);for(const x of[-2.71,-1.27,1.43]){const _=c0(x,1.053*g,-.353);c.part("ink",q4,_,f,m),c.beam("bark",v(x,.044),_.clone().add(P(0,.209,0)),.016)}const p=P(g*1.92,1.561,n<3?-6.35:-5.29).applyAxisAngle(je,n>=3?xt-a:-a);p.x/=o,p.z/=o,c.post("ink",p.x,p.z,1.442,.203,.082),c.post("copper",p.x,p.z,1.61,.042,.122);const y=new Ji([v(-3.32,.066),v(-3.615,.02),v(-3.62,-.178).lerp(p,.4).add(P(0,-.379,0)),p]);c.part("dust",new Rc(y,14,.022,6),P(),f),c.post("steel",g*.805,-3.33,.729,.157,.048);for(let x of[-.44,1.11])c.post("white",g*.773,x,.892,1.02,.047),l("white",g*.818,1.249,x,.063,1.186,.094,1)}l(h,0,.391,-3.584,2.284,.765,.093,.94),l("ink",0,.791,-3.592,2.389,.074,.133),l(u,0,.082,-3.64,2.247,.136,.062),l("copper",0,.781,-2.61,1.11,.437,.705,.71,0,0,0,!0),l("slate",0,.996,-2.61,1.16,.054,.782);for(let g=0;g<6;g++)c.part("dust",X4,P(-.21,1.041+g*.029,-2.65),f,$4);l(h,0,.874,.35,1.619,.674,1.582,1,0,0,0,!0),l("pane",0,1.487,.35,1.56,.59,1.48,.86);for(let g of[-1,1])l("steel",g*.786,1.505,.33,.075,.615,.045),l(h,.24*g,1.49,-.407,.04,.61,.066),l(h,.289*g,1.49,1.104,.049,.61,.043),l("ink",.28*g,1.42,-.44,.046,.636,.043);l("cedar",0,1.079,-.498,.496,1.352,.086),l("pane",0,1.426,-.546,.407,.457,.031),l("steel",.157,1.065,-.576,.044,.25,.045),l(h,0,1.836,.3,1.974,.102,2.075,1,0,0,0,!0),l(u,0,1.91,.3,2.005,.063,2.105);for(let g=0;g<2;g++)l("ink",0,1.851+g*.61,.36,.12,.061,.117);c.post("steel",0,.41,1.913,1.532,.031),l("steel",0,2.663,.4,1.364,.034,.057),c.beam("ink",P(-.47,1.891,.5),P(-.68,3.101,.5),.011),c.beam("steel",P(.38,1.928,.51),P(0,2.92,.4),.019),c.post("white",0,.41,3.359,.119,.055),c.part("vermilion",j4,P(-.554,.966,-.527),f);for(let g=0;g<4;g++){const v=xt*.5*g;l("chalk",-.554+.248*Math.cos(v),.966+.248*Math.sin(v),-.53,.115,.061,.111,1,0,0,v)}const d=c.finish();d.scale.set(o,1,o),t.push(d)}return t}function n_(s,e){const t=[-2720,-1150,-792,-493,-330,-255,-201,-162,-144,-133,-125,-116,-107,-99,-90,-78,-72,-67,-60,-54,-48,-41,-36,-30,-26,-16,-8,-3,0,1,2,3,4,6,9],n=[],i=[],r=[];for(let l=0;l<=331;l++){const u=l===0?-2800:l===331?3100:-372+l*3.5;t.forEach((h,f)=>{const d=$r(u);if(n.push(d+h,Vs,u),r.push(h,u),l*f){const g=n.length/3-1,v=t.length;i.push(g,g-1,g-v-1,g-v-1,g-v,g)}})}const o=new It;o.setAttribute("position",new at(n,3)),o.setAttribute("uv",new at(r,2)),o.setIndex(i);const a=new fn({uniforms:e,side:2,vertexShader:`uniform float uTime;
 varying vec3 wp;varying vec2 beach;varying float bay;
 void main(){
 beach=uv;
 bay=smoothstep(91.,105.,uv.y)*(1.-smoothstep(154.,163.,uv.y))*smoothstep(-129.,-121.,position.x);
 vec3 p=position;float t=uTime;
 float roller=sin(.41*p.x+.12*p.z-1.32*t)+.54*sin(.265*p.x-.116*p.z-.89*t);
 p.y+=roller*(1.-bay*.91)*.19*(1.-smoothstep(-22.,-4.,uv.x))*(1.-smoothstep(-54.,-31.,-abs(uv.x))*.54);
 wp=(modelMatrix*vec4(p,1.)).xyz;
 vec4 q=projectionMatrix*viewMatrix*vec4(wp,1.);
 q.z=min(q.z,q.w*.999997);
 gl_Position=q;
 }`,fragmentShader:`uniform sampler2D uStrata,uMoss;uniform vec3 uSun;uniform float uTime,uBeam,uTier,uSeason;
 varying vec3 wp;varying vec2 beach; varying float bay;
 ${Fc}
 ${co}
 void main(){
 vec3 eye=normalize(cameraPosition-wp);
 float t=uTime;
 vec2 p=wp.xz;
 float d=distance(wp,cameraPosition);
 float reach=1.-smoothstep(50.,422.,d);
 float wind=gust(p*.52,t*.76);
 vec2 swell=texture2D(uStrata,p*vec2(.045,.012)+vec2(-.027,.005)*t).gb-.5;
 vec2 fine=texture2D(uMoss,p*vec2(.36,.67)+swell*.081+vec2(.082,.17)*t).br-.5;
 vec2 ripple=.57*swell+fine*(.49+.36*uStorm.z)*reach;
 vec2 slopes=ripple*(.38+.48*wind+.28*uStorm.z)*(1.-bay*.56);
 float waves=sin(beach.x*.52+beach.y*.051-t*1.504+swell.x*1.21);
 vec3 n=normalize(vec3(slopes.x+.053*(1.-bay)*waves,1.,slopes.y));
 vec3 r=reflect(-eye,n);
 float glint=pow(max(.0,dot(r,uSun)),352.);
 float rim=pow(1.-max(.0,dot(eye,n)),3.4);
 vec3 sky=mix(vec3(.157,.327,.569),vec3(.568,.731,.864),rim)*uDay.z+vec3(1.56,.38,.097)*uDay.y*pow(max(.0,dot(r,uSun)),11.);
 float depth=smoothstep(-1.,42.,-beach.x+3.*swell.y);
 vec3 sea=mix(vec3(.037,.348,.301),vec3(.009,.097,.169),depth);
 sea=mix(sea,vec3(.018,.131,.159),.47*bay);
 float shade=texture2D(uStrata,p*.002+vec2(.0014,-.00077)*t).g;
 vec3 c=sea*(.81+.44*shade+.338*waves*(1.-bay)+.45*wind)*uDay.z;
 c=mix(c,sky,.075+.49*rim);
 c+=vec3(1.42,1.25,.91)*(glint*2.93+.237*smoothstep(.986,.997,dot(r,uSun)))*uBeam;
 float lace=texture2D(uStrata,p*.39+fine*.33+vec2(.053,.024)*t).b;
 float edge=1.53+1.66*sin(t*1.47-.061*beach.y+.89*swell.x)+.91*cos(t*.52-.21*beach.y)+.43*lace;
 float coast=1.-smoothstep(74.,97.,beach.y);
 float white=exp(-abs(beach.x-edge)*2.7)*(.79+.61*lace)+.623*smoothstep(.79,1.16,waves+.46*lace)*smoothstep(-19.,-4.,beach.x);
 c=mix(c,vec3(.847,.934,.962)*uDay.z,clamp(white*coast+.13*smoothstep(.88,1.03,waves)*smoothstep(.64,.93,lace)*reach*(1.-bay),0.,.98));
 if(beach.x>edge&&coast>.01){
 float damp=1.-smoothstep(2.,8.,beach.x);
 c=mix(vec3(.416,.316,.218)*uDay.z*(.77+.64*lace),sky,.46*damp*(.53+rim));
 }
 if(bay>.0){
 float lamp=0.;
 for(int j=0;j<4;j++){
 vec2 pole=vec2(-122.8,108.+float(j)*15.);
 vec2 here=beach+vec2(-96.4,0.);
 vec2 diff=here-pole;
 lamp+=exp(-1.1*abs(diff.y+6.*fine.r)-.125*abs(diff.x));
 }
 c+=vec3(1.,.364,.101)*lamp*bay*uDay.w*(.56+.66*lace);
 }
 float line=smoothstep(175.,2052.,d);
 c=mix(c,mix(vec3(.149,.321,.461)*uDay.z,sky,.185),line);
 c=mix(c,uMist,1.-exp(-max(0.,d-9.)*(.0095*uStorm.y+.00092*uStorm.x)));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),c=new it(o,a);return c.frustumCulled=!1,s.add(c),c}const Mi=be.smoothstep,i_=(()=>{const s=[];for(let t=0;t<9;t++){const n=t/9,i=.028+.13*Math.sin(Math.PI*(.24+.74*n)),r=.065+.57*n-.274*n*n;for(const o of[1,-1]){const a=P(0,r,n*.43),c=P(o*i,r+.047,n*.43+.091),l=P(0,r+.031,n*.43+.064),u=a.clone().lerp(c,.42).add(P(0,.026,.028));for(const h of[a,c,u,u,c,l,l,a,u])s.push(...h.toArray())}}const e=new It;return e.setAttribute("position",new at(s,3)),e.setAttribute("uv",new at(s.flatMap((t,n)=>n%3===0?[t,s[n+2]]:[]),2)),e.computeVertexNormals(),e})(),s_=new zi(1,0);function md(s,e,t){const n=new Vt(e,s),i=n.block.bind(n);i("slate",-3.97,-1,0,4.97,1.89,25),i("mortar",-3.97,-.113,0,4.95,.16,25);for(let r=-12;r<=12;r++)i("gold",-2,-.025,r,.207,.017,.95),i("chalk",-1.584,-.024,r,.079,.017,.97),i("ink",-3.89,-.034,r,4.68,.006,.015),r%4===0&&Math.abs(r)>1&&(i("cedar",-5.94,1.54,r,.142,3.213,.16),i("brass",-4.21,2.76,r,4.6,.146,.147),i("paper",-3.53,2.619,r,.158,.118,1.38),n.beam("copper",P(-5.94,1.72,r),P(-4.51,2.75,r),.059,1,3));for(let r of[-1,1])if(i("bark",-6.231,.57,r*6.87,.24,1.56,10.19),i("cedar",-6.11,1.44,r*6.87,.086,.068,10.31),i(t?"shiomi":"lineB",-5.96,2.04,r*7.93,2.69,.78,.08,1.08,xt/2),!(!t&&r>0)){i("steel",-3.9,.575,r*12.39,4.76,.083,.055);for(let o of[-6.2,-4,-1.83])n.post("steel",o,r*12.39,-.04,1.17,.04);i("steel",-3.9,1.11,r*12.39,4.68,.05,.051)}if(Bi(n,-4.13,2.94,0,5.42,24.96,.69,!1),t){for(let r of[-1.69,1.69]){i("chalk",-8.05,1.36,r,4.11,2.81,.23),i("cedar",-8.05,.481,r*.91,4.19,1.19,.163);for(let o of[-6.27,-8.21,-10.02])i("bark",o,1.44,r*.86,.18,3.09,.19)}i("mortar",-8.35,-.138,0,5.55,.214,4.04),Bi(n,-8.21,3,0,5.63,4.82,1.18),i("shiomi",-10.211,2.39,0,2.41,.69,.094,1,-xt/2),i("toSand",-6,2.32,0,2.16,.648,.073,1,xt/2),i("tideBoard",-5.864,1.681,4,.93,1.38,.052,1,xt/2)}else{i("slate",-3.884,-.37,18.23,2.83,.674,14.75),i("slate",-2,-.37,25,6.35,.674,2.68);for(let r=12;r<25;r+=.273)i("cedar",-3.9,-.047,r,2.76,.039,.256,1.72);for(let r=12;r<=26;r+=3){for(let o of[-5.22,-2.53])i("copper",o,1.33,r,.088,2.8,.112),r<=21&&i("steel",o,.91,r+1.5,.058,.064,3.01);i("brass",-3.88,2.56,r,3,.092,.122)}i("roof",-3.899,2.7,18.86,3.213,.12,14.4),i("toTide",-3.94,2.09,21.86,2.23,.623,.104,1),i("toMaple",-3.94,2.114,21.78,2.23,.623,.044,1,xt),n.post("bark",-2.978,26.4,-.62,2.05,.058),i("toTide",-2.978,1.47,26.4,2.57,.72,.08,1,xt/2),i("tide",-3.96,2.22,5.811,1.87,.522,.086,1),i("toMaple",-3.96,2.22,5.732,1.87,.522,.043,1,xt),i("toTide",1.16,2.09,23.53,1.623,.46,.08,1,xt/2),i("brass",1.155,1.036,23.525,.078,2.173,.077)}return n.finish()}function Fh(s,e,t,n=!1){const i=Ut(221);for(let r=0;r<5;r++){const o=t.filter(a=>a[3]===r);if(o.length)for(let a=0;a<2;a++){const c=new mn(e.blueprints[n?0:1][r][a],a?e.foliage:e.wood,o.length);o.forEach(([l,u,h,f,d,g],v)=>{c.setMatrixAt(v,new Ye().makeRotationY(g).scale(P(d,d*(.94+.122*Math.cos(l)),d)).setPosition(l,u-.16,h)),c.setColorAt(v,new st(.77+.3*i(),.88+.2*i(),.99))}),s.add(c)}}}function zo(s,e,t,n,i){const r=new Sn(1,1,t.length-1,n.length-1);n.forEach((a,c)=>t.forEach((l,u)=>{const h=i(l,a);r.attributes.position.setXYZ(c*t.length+u,h.x,h.y,h.z),r.attributes.uv.setXY(c*t.length+u,h.x,h.z)})),r.computeVertexNormals();const o=new it(r,e);return o.receiveShadow=!0,s.add(o),o}function r_(s,e,t,n,i){const r=new gt;s.add(r),r.position.copy(Un.p),r.rotation.y=Yt;const o=br(e,t),a=new gt;a.position.copy(Jo),r.add(a),md(a,o,!1),i.push([ei(Jo.clone().add(P(-4,3))),Yt,2.81,12.47],[ei(P(-13.92,2.7,-6.2)),Yt,1.65,7.18]);const c=new gt;r.add(c),c.position.copy(ps);const l=n_(c,t);for(const[v,m,p,y]of[[-182,425,156,29],[-194,-59,123,21],[-155,729,113,27],[-94,767,88,49],[-194,168,36,6]]){const x=zo(c,o("moss"),Array.from({length:20},(_,E)=>E/9.5-1),Array.from({length:50},(_,E)=>E/24.5-1),(_,E)=>{const T=(1-_*_-E*E)*(.62+.16*Math.cos(_*7+E*10)+.11*Math.sin(_*12-E*18)+.06*Math.sin(_*33+E*34));return P(v+_*p*.47,Vs-1.2+y*T,m+E*p)});x.castShadow=!1}const u=new Map,h=(v,m)=>{const p=Math.abs(v),y=Mi(m,286,443)*(1-Mi(m,527,692)),x=Mi(m,568,726),_=4.8*Math.sin(m*.033+v*.085)+1.55*Math.sin(v*.46+m*.099)+1.04*Math.sin(v*.13-m*.239);if(p<2)return-1.54+.009*Math.sin(m);if(m<51&&p<9)return-1.66;const E=v>0?.42+.82*x:1-x,T=Mi(p,3,22+y*6)*(3.9+_*.59+13*y+12*x),C=Mi(p,35,100)*(19+18*y+2.41*_+9*Math.cos(m*.054)),w=Mi(m,64,149)*(1-Mi(m,291,358)),M=-1.59+E*(T*(1-w)+C)+w*Mi(p,4,43)*.77;if(v<0){const S=_n(m).point(v,0),A=$r(S.z-ps.z)+ps.x,I=Vs-S.y,D=Mi(A+1-S.x,-22,0);return be.lerp(M,I-1.17,D*x)}return M};function f(v){const m=new gt,p=new Vt(o,m),y=p.block.bind(p),x=Ut(41192+v*193),_=v*50-10,E=Math.min(cn+10,_+50),T=[];r.add(m);const C=[-123,-95,-70,-58,-46,-37,-30,-24,-19,-15,-12,-9,-7,-5,-3,-1.65,0,1.65,3,5,8,11,15,19,24,30,37,46,58,70,95,123];_<cn-176&&zo(m,o("moss"),C,Array.from({length:25},(w,M)=>E-(E-_)*M/24),(w,M)=>_n(M).point(w,h(w,M))),zo(m,o("slate"),[-2.35,-1.62,-1.31,1.31,1.62,2.35],Array.from({length:26},(w,M)=>E-(E-_)*M/25),(w,M)=>_n(M).point(w,-1.293-.34*Mi(Math.abs(w),1.31,2.35)));for(let w=_;w<E;w+=.66666666667){const M=_n(w);y("bark",M.p.x,M.p.y-1.251,M.p.z,2.21,.113,.242,1,M.angle)}for(let w=_;w<E;w+=2.5)for(let M of[-.536,.536]){const S=_n(w).point(M,-1.127),A=_n(Math.min(w+2.5,E)).point(M,-1.127);p.beam("steel",S,A,.119,.89,3),p.beam("white",S.clone().add(P(0,.066)),A.clone().add(P(0,.066)),.063,.71,3)}for(let w=_;w<E;w+=25){const M=_n(w),S=M.point(w%100<46||w<53||w>cn-39?2.22:-2.68,0);w>15&&w<cn-13&&(p.post("slate",S.x,S.z,S.y-2.38,8.08,.126),p.beam("steel",S.clone().add(P(0,4.73)),M.point(0,4.57),.049));const A=_n(Math.min(w+25,E));for(let I of[3.893,4.49])p.beam("ink",M.point(0,I),A.point(0,I),.011);if(w>132&&w<310)for(let I of[-1,1]){const D=M.point(I*16,h(I*16,w)+.061);y(I===1?"moss":"gold",D.x,D.y,D.z,21,.11,24.8,I===1?.773:.54,M.angle);for(let U=-10;U<=10;U+=2){const B=M.point(I*16+U,h(I*16+U,w)+.148);y("leaf",B.x,B.y,B.z,.25,.17,23.97,.84,M.angle)}}}if(_>550&&_<cn-48){for(let w=_;w<E;w+=2.5){const M=_n(w).point(-2.61,-1.31),S=_n(w+2.5).point(-2.61,-1.31);p.post("slate",M.x,M.z,M.y-.86,1.86,.068);for(let A of[.71,1.41])p.beam("steel",M.clone().add(P(0,A)),S.clone().add(P(0,A)),.042)}if(v%3!==2&&_<cn-210){const w=_n(_+26),M=-13-x()*9,S=-2.77+x()*.42,A=w.point(M,S);y("chalk",A.x,A.y-.913,A.z,6.21,7.39,9,1,w.angle);const I=w.point(M+3.19,S+1.51);y("pane",I.x,I.y,I.z,.114,1.15,7.42,.94,w.angle);for(let D=-3;D<=3;D++)p.post("bark",I.x+.08+D*w.f.x,I.z+D*w.f.z,I.y-.56,1.19,.041);y("cedar",A.x,A.y+1.209,A.z,6.39,1.76,9.13,1,w.angle);for(let D of[-1,1])y("roof",A.x+1.86*D,A.y+3.159,A.z,4.41,.18,10.2,.87,w.angle,0,-D*.26)}}for(let w=0;w<116;w++){const M=x(_,E),S=x(4.68,49)*(x()<.49?-1:1);if(M<62||M>cn-170||M<299&&M>105&&Math.abs(S)<28||S<0&&M>642&&(x()<.967||S<-28)||Math.abs(S)<7&&x()<.63||M<133&&Math.abs(S)<8.1)continue;const A=_n(M).point(S,h(S,M));A.y<Vs||T.push([A.x,A.y,A.z,x()<.48?3:w%3,x(.41,1.22),x(0,6)])}if(E>51&&_<359){const w=Ut(811+v*67);for(const M of[-1,1]){for(let S=Math.max(_,52);S<E;S+=w(.18,.5)){const A=M*w(1.65,3.72),I=h(A,S),D=Math.max(I,-1.293-.34*Mi(Math.abs(A),1.31,2.35)),U=w(.041,.184),B=_n(S).point(A,D-.017);p.part(w()<.42?"stone":"slate",s_,B,P(U*1.296,U*.69,U),new wt().setFromEuler(new kn(w(-.2,.48),w()*6,.27)),w(.37,.91))}for(let S=Math.max(_,54);S<E;S+=w(1.9,4.71)){const A=M*w(2.95,4.96),I=_n(S).point(A,h(A,S)-.029),D=w(.55,1.1);for(let U=0;U<7;U++){const B=w(.64,1.84);p.part(U%3?"leaf":"moss",i_,I,P(B,B*w(.76,1.13),B),new wt().setFromEuler(new kn(w(-.41,.26),U*2.4,.12,"YXZ")),D*w(.69,1.37))}}for(let S=0;S<4;S++){const A=w(Math.max(56,_),E),I=M*w(4.08,6.23);if(A>115&&A<305&&S%3!==0)continue;const D=_n(A).point(I,h(I,A));if(T.push([D.x,D.y,D.z,4,w(.45,1.18),w(0,6.2)]),S===3||S===1&&A<128){const U=M*w(8.19,12.97),B=_n(A).point(U,h(U,A));T.push([B.x,B.y,B.z,S===1?0:2,w(.75,1.02),w(0,6.2)])}}}}return Fh(m,n,T),p.finish(!1),u.set(v,m),m}let d;const g=Math.floor((cn+10)/50);return(v,m,p,y)=>{const x=Df(v),_=v.distanceToSquared(Un.p)<220**2;if(r.visible=m>=0||_,!r.visible)return;const E=Math.round(Math.max(0,m)/50);a.visible=_;const T=p===0?2:3;for(let C=0;C<=g;C++)if(Math.abs(C-E)<=T&&!(m<0&&C>1)){const w=u.get(C)??f(C);w.visible=!0}else if(u.has(C)){const w=u.get(C);w.visible=!1,Math.abs(C-E)>T+2&&(w.traverse(M=>{M instanceof mn?M.dispose():M instanceof it&&M.geometry.dispose()}),u.delete(C),r.remove(w))}c.visible=m>324,l.visible=m>387,m>cn-410&&!d&&(d=c_(c,o,t,(C,w,M)=>Fh(C,n,w,M),i)),d&&d(x.sub(ps),p,y,m>cn-362)}}const bo=be.smoothstep,o_=new zi(1,1),a_=new ki(.307,.024,6,28);function gd(s,e,t,n,i){const r=(l,u)=>P(l,u).applyAxisAngle(je,i).add(P(e,t,n)),o=(l,u,h,f,d="copper",g=.018)=>s.beam(d,r(l,u),r(h,f),g);for(const l of[-.527,.527]){s.part("ink",a_,r(l,.335),P(1,1,1),new wt().setFromAxisAngle(je,i));for(let u=0;u<8;u++)o(l,.335,l+.3*Math.sin(u*xt/4),.335+.3*Math.cos(u*xt/4),"steel",.005)}o(.527,.335,.342,.989),o(-.527,.335,0,.291),o(.352,.87,0,.291,"vermilion",.026),o(-.53,.33,-.185,.812),o(-.189,.871,0,.291,"vermilion",.026),o(-.18,.75,.32,.78,"vermilion");const a=r(.342,1);s.block("ink",a.x,a.y,a.z,.034,.048,.512,1,i);const c=r(-.18,.869);s.block("bark",c.x,c.y,c.z,.245,.069,.15,1,i)}function c_(s,e,t,n,i){const r=new gt;s.add(r),md(r,e,!0);const o=(w,M,S,A,I,D=0)=>i.push([ei(ps.clone().add(P(w,M,S))),Yt+D,A/2,I/2]);o(-4,2.95,0,5.42,24.9),o(-8,3,0,5.71,4.99);const a=new Vt(e,r),c=a.block.bind(a),l=Ut(451504),u=(w,M)=>{const S=$r(M),A=w-S,I=Math.abs(w+Math.max(0,M-58)**1.72*.0059);let D=r0(w,M);return w<-70&&M>89&&M<175&&(D-=4.7*bo(-w,75,82)*bo(M,89,103)*(1-bo(M,156,175))),w<-69&&(D=Math.min(D,Vs-.09+Math.max(A-5.1,0)*.105+Math.min(0,A)*.181)),w>-38&&(D-=1.57*(1-bo(I,2.1,4.6))),D+=bo(Math.max(w,-M-30),5,93)*(31+8*Math.sin(w*.06+M*.071)+3*Math.sin(w*.163+M*.191)),D},h=(w,M,S)=>Array.from({length:M},(A,I)=>w+I*S);zo(r,e("moss"),h(-75,102,2),h(-148,182,2),(w,M)=>P(w,u(w,M),M)),zo(r,e("dust"),h(-127,28,2),h(-148,182,2),(w,M)=>P(w,u(w,M)+.008,M));const f=[];for(let w=0;w<490;w++){const M=l(-76,67),S=l(-85,183);if(M<6&&(S<161&&Math.abs(M)<8||M<-5&&S>-19&&S<28||S>=161&&M>-44||M<-18&&l()<.85))continue;const A=Os(M,S);A.dist<A.r+1.62||f.push([M,u(M,S),S,w%5,l(.43,1.15),l(0,6)])}n(r,f);const d=[];for(let w=0;w<82;w++){const M=l(-56,167),S=M<13?l(-78,-57):l(-75.6,-70.5);Os(S,M).dist>4.42&&(M<109||M>150)&&d.push([S,u(S,M),M,3,l(.31,.72),l(0,6)])}n(r,d);for(const{a:w,b:M,i:S,r:A}of ld){if(S===24)continue;const I=M.clone().sub(w),D=w.clone().lerp(M,.5),U=Math.atan2(I.x,I.z),B=-Math.atan2(I.y,Math.hypot(I.x,I.z)),O=S>=12&&S<=16,Z=S>=6&&S<=9;if(Z)continue;const q=O?.922:Z?.21:.32;if(c(O?"stone":Z?"dust":"slate",D.x,D.y-q/2-.001*S*.041,D.z,A*2,q,I.length()+.57,O?.74:Z?1.54:1,U,B),!Z)for(let se of[-1,1]){const ie=D.x+se*(A-.122)*Math.cos(U),ve=D.z-se*(A-.122)*Math.sin(U);if(c(O?"mortar":"stone",ie,D.y+.007,ve,.241,.084,I.length(),.94,U,B),S>0&&S<=5){const fe=-se*.292*Math.cos(U),j=se*.292*Math.sin(U);c("ink",ie+fe,D.y+.014,ve+j,.249,.026,I.length(),.84,U,B);for(let J=.16;J<I.length();J+=.141){const oe=w.clone().lerp(M,J/I.length());c("slate",ie+fe+oe.x-D.x,oe.y+.034,ve+j+oe.z-D.z,.255,.03,.052,1.25,U,B)}}if(!O&&S!==0&&c("chalk",ie-se*.19*Math.cos(U),D.y+.016,ve+se*.19*Math.sin(U),.077,.018,I.length(),.91,U,B),O)for(let fe=0;fe<I.length();fe+=4.2){const j=w.clone().lerp(M,fe/I.length()),J=j.x+se*(A-.23)*Math.cos(U),oe=j.z-se*(A-.23)*Math.sin(U);a.post("ink",J,oe,j.y-.21,.56,.105),a.post("steel",J,oe,j.y+.294,.062,.147),(se===-1||S===14)&&c("slate",J,j.y-.51,oe,.79,1.34,.86,.79,U)}}if(S<5||S>17&&S<24||S===11||S===16||S===14||S===12){const se=D.x+2.37*Math.cos(U),ie=D.z-2.37*Math.sin(U);if(S===0)continue;a.post("copper",se,ie,D.y-1.83,6.03,.082),a.beam("steel",P(se,D.y+4.16,ie),P(se-.81,D.y+4.38,ie),.046),c("ink",se-.81,D.y+4.35,ie,.68,.11,.34),c("paper",se-.81,D.y+4.24,ie,.61,.136,.29),c("gold",se,D.y+.811,ie,.184,.298,.184)}}c("cedar",-9.65,-.89,-4.4,.11,3.97,4.5);for(let w of[3.1,4.26,5.31])gd(a,-10.51,r0(-10,w),w,.11+w*.053);const g=[[-18,-9,9,8],[-43,-9,11,8],[-56,-5,10,9],[-69,-3,10,8],[-22,12,6,8],[-35,11,10,9],[-50,16,10,9],[-62,23,9,11],[-55,38,9,9],[-46,38,7,8],[-39,58,8,8],[-17,66,9,8],[-34,89,9,9],[-40,104,9,9],[-64,105,8,10],[-71,122,7,9],[-72,136,6,9],[-44,136,9,9],[-14,35,6,8],[-51,165,9,7],[-67,73,8,11],[-62,56,9,9]];for(let w=0;w<g.length;w++){const[M,S,A,I]=g[w],D=u(M,S),U=w%4===0?2:1,B=U*3.1;c("chalk",M,D+B*.5-.46,S,A,B+.92,I,l(.58,1)),c(w%2?"cedar":"bark",M,D+.44,S,A+.1,1.01,I+.1,1.22),c("stone",M,D-.26,S,A+.17,.693,I+.17,.78);for(const O of[-1,1])c("ink",M,D+B-.042,S+O*(I*.5+.036),A+.21,.186,.12),w%3!==1&&c("steel",M+O*(.5*A-.191),D+B*.486,S+O*(I*.5+.125),.081,B,.086,.58);Bi(a,M,D+B+.09,S,A+.97,I+1.24,l(.82,1.89),w<9),o(M,D+B,S,A+.97,I+1.23);for(let O of[-1,1]){const Z=S+O*(I/2+.086);for(let q=0;q<U;q++){c("cedar",M,D+q*3+2.688,Z,A+.51,.143,.72,1.06,0,O*.177);for(let se of[-.302,0,.302]){const ie=M+A*se;if(c("bark",ie,D+1.721+q*3,Z,A*.25,1.47,.14),c("pane",ie,D+1.721+q*3,Z+O*.1,A*.228,1.333,.051,l(.54,1.33)),(w+q*2+Math.floor(se*10))%3===0)for(let ve=0;ve<4;ve++)c("cedar",ie,D+2.302+q*3-ve*.125,Z+O*.161,A*.231,.108,.074,1.215);else w%2&&c("chalk",ie-.057*A,D+1.71+q*3,Z+O*.144,.052*A,1.28,.024,.617);c("steel",ie,D+1.731+q*3,Z+O*.137,.067,1.442,.059),c("chalk",ie-.064*A,D+1.731+q*3,Z+O*.13,A*.063,1.331,.055,.51)}c("pane",M+A*.5*O,D+1.68+q*3,S,.061,1.38,I*.54),c("cedar",M+(A*.5+.09)*O,D+1.68+q*3,S,.067,1.44,.088)}if(a.post("slate",M-A*.47,Z,D,B,.067),w<8)for(let q=0;q<4;q++){const se=M+1.27+q*.401,ie=Z+O*.45;a.post("vermilion",se,ie,u(se,ie),.348,.157);for(let ve=0;ve<6;ve++)c("leaf",se,u(se,ie)+.395,ie,.096,.37,.071,l(.5,1.32),ve*1.274,l(.17,1.27))}}}const v=xs[0].y;c("cedar",-30,v-.406,-7.92,8.92,.809,7.7);for(let w of[-34.29,-25.71])c("chalk",w,v+1.55,-7.93,.255,3.29,7.63),c("bark",w,v+1.46,-4.083,.284,3.22,.292);c("cedar",-30,v+1.5,-11.68,8.9,3.33,.312);for(let w of[-32.76,-27.24])c("cedar",w,v+1.36,-4.18,3.03,3.18,.16),c("pane",w,v+1.42,-4.062,2.89,1.76,.08),c("brass",w,v+1.41,-3.99,.078,1.87,.088),c("journeyPrint",w,v+1.46,-3.956,.81,1.21,.06);c("cedar",-30,v+.43,-9.943,7.72,.92,.87),c("dust",-30,v+.94,-9.943,7.93,.12,1.05);for(let w of[.55,1.43,2.162]){c("bark",-30,v+w,-11.1,7.6,.089,.469),c("cedar",-30,v+w-.044,-10.877,7.55,.087,.054);for(let M=0;M<32;M++){const S=-33.48+M*.223,A=(M+Math.floor(w*10))%11,I=v+w+.044;if(A===6||A===7&&w>2)continue;if(A<3||A>8){const O=A>8?.241:.313;c(A>8?"vermilion":"dust",S,I+O/2,-11.058,.187,O,.176,.89),c(A>8?"chalk":"ink",S,I+O*.62,-10.964,.161,.068,.012),c("gold",S,I+O*.69,-10.959,.14,.008,.008);continue}const D=(A<6?.183:.108)+.018*Math.sin(M),U=A<6?"copper":"vermilion",B=-11.05+Math.cos(M*1.8)*.034;a.post(U,S,B,I,D,.069),a.post("chalk",S,B,I+.021,.077,.071),a.post(U,S,B,I+D-.004,.056,.031),a.post("brass",S,B,I+D+.05,.021,.036)}for(let M=0;M<6;M++){const S=-33.3+M*1.21;c("chalk",S,v+w,-10.839,.193,.081,.012),c("bark",S,v+w,-10.83,.121,.014,.008)}}for(const w of[-33.728,-31.5,-28.6,-26.28])c("cedar",w,v+1.426,-11.131,.091,2.786,.402);for(const w of[-1,1]){const M=-30+3.01*w;c("stone",M,v+.074,-4,3.182,.167,.36,.77),c("ink",M,v+2.448,-3.948,2.85,.17,.163,.79);for(let A=0;A<5;A++)c("cedar",M+.492*(A-2),v+.31,-3.972,.054,.39,.131);c("copper",M+w*1.169,v+1.462,-3.904,.075,2.954,.097);const S=M-.696*w;a.post("vermilion",S,-3.667,v,.266,.216,.66),a.post("ink",S,-3.667,v+.26,.019,.205);for(let A=0;A<11;A++){const I=A*2.4,D=P(S+.177*Math.cos(I),v+.52+.151*Math.sin(I*3),-3.667+.142*Math.sin(I));a.beam("moss",P(S,v+.22,-3.667),D,.022),a.part("leaf",o_,D,P(.091,.042,.17),new wt().setFromEuler(new kn(.8,I,.28)),.8+.34*Math.sin(I))}}c("steel",-30,v+.011,-4.046,2.489,.022,.239);for(let w=-1;w<2;w++)c("ink",-30,v+.024,-4.046+w*.061,2.481,.006,.012);for(let w=0;w<3;w++)c("drink"+w,-31.38+w*1.38,v+.5,-9.46,.55,.75,.061);c("seaShop",-30,v+2.55,-10.94,2.89,.793,.056),c("paper",-30,v+2.909,-8.35,1.83,.083,.15),c("seaShop",-30,v+2.911,-3.58,4.352,.95,.169),c("seaShop",-25.398,v+2.599,-3.42,2.8,.86,.098,1,xt/2),Bi(a,-30,v+3.24,-7.93,10.11,9.21,1.46),o(-30,v+3.24,-7.6,10,9.84);const m=new Vt(e,r,-30,v,-4.19);m.block("cedar",0,1.21,0,2.54,2.45,.127),m.block("shut",0,1.51,.1,1.06,.4,.08);const p=m.finish();for(const{x:w,z:M}of j0){const S=w>-6?-.032:Os(w,M).y,A=new Vt(e,r,w,S,M,xt);if(ua(A,0,0,0),A.finish(),w<-6){c("stone",w,S-.54,M,.996,1.08,2.59),c("roof",w+.42,S+2.375,M,2.77,.136,4.224);for(let I of[-1,1])c("bark",w+.425,S+.931,M+I*1.92,.113,2.92,.16);o(w+.42,S+2.38,M,2.77,4.23)}}for(const[w,M,S]of[[-15,-2.31,xt/2],[-71,6.27,xt/2],[-85,82,.05],[-74,158,-xt/2],[-23,34,xt]]){const A=u(w,M);a.post("cedar",w,M,A-.42,2.65,.054),c(M<9?"toSand":"toStation",w,A+1.88,M,2.1,.648,.086,1,S)}const y=new P0(1);for(let w=0;w<370;w++){const M=l(-35,86),S=$r(M)+l(-1,17),A=u(S,M);if(Os(S,M).dist<3.05)continue;const I=l(.033,.294);if(a.part("stone",y,P(S,A,M),P(I,I*.63,I*1.23),new wt().setFromAxisAngle(je,S),l(.28,.94)),S>$r(M)+10)for(let D=0;D<6;D++)c("leaf",S,A+.145,M,.045,l(.27,.63),.037,.86,D*.98,l(.24,1.1))}c("stone",-78,-5.8,130,8,3.13,57),c("slate",-128,-5.91,131,3,4.73,59);for(let w=0;w<27;w++)c("stone",-129.326,-5.42,104+w*2.099,2.72,1.77,2.15,.9,xt*l(),l(-.71,.52),l(-.3,.4));for(const w of[105,155])a.post("chalk",-127.75,w,-4.15,4.31,.307),a.post("vermilion",-127.75,w,-1.328,.718,.326),a.post("paper",-127.75,w,.182,.714,.28);a.finish();const x=t_(r,e),_=new Sn(1.38,1.88,8,8),E=new $t({map:e("seaShop").map,side:2});E.onBeforeCompile=w=>{w.uniforms.uTime=t.uTime,w.vertexShader=`uniform float uTime;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=.16*(.94-position.y)*sin(position.x*3.+position.y*2.8+3.4*uTime);`)};const T=new it(_,E);T.position.set(-33.45,v+1.83,-3.46),r.add(T);const C=new it(new Sn(4,1.4,16,5),E);return C.position.set(-69,-1.74,129),C.rotation.y=-xt/2,r.add(C),(w,M,S,A)=>{r.visible=A,A&&(p.visible=!Qo(S)&&!(w.z<-3.3&&Math.abs(w.x+30)<4.79),x.forEach((I,D)=>{I.visible=I.position.distanceToSquared(w)<(M?155:91)**2,I.position.y=Vs+.051*Math.sin(t.uTime.value*1.41+D),I.rotation.z=.018*Math.sin(D*2.21+1.67*t.uTime.value)}))}}const sr=be.smoothstep,Yr=be.lerp,l_=new Ms(1,12,9),u_=new $t({roughness:.87});function kh(s,e){const t=new mn(l_,u_,56);t.frustumCulled=!1,t.castShadow=!0,t.receiveShadow=!0,s.add(t);const n=12684135,i=2170397,r=e===3?10113601:9742499,o=2634049,a=new Ye;return{model:t,pose:(l,u,h,f,d,g=0,v=0,m=0,p=!1)=>{let y=0;t.position.set(l,u,h),t.rotation.y=f;const x=(S,A,I,D=new wt)=>{t.setMatrixAt(y,a.compose(A,D,I)),t.setColorAt(y++,new st(S))},_=(S,A,I,D,U=D)=>{const B=I.clone().sub(A);x(S,A.clone().lerp(I,.5),P(D,B.length()*.535+D*.42,U),new wt().setFromUnitVectors(je,B.normalize()))},E=.017*Math.cos(v*2)*m+.002*Math.sin(d*2),T=(p?.913:Yr(.932,.564,g))+E,C=(S,A,I,D,U,B,O)=>x(S,P(A,T+I,D),P(U,B,O));C(o,0,-.018,0,.183,.143,.15);const w=p?.211:.024+g*.043;_(r,P(0,T-.024,0),P(0,T+.497,w),.193,.129),C(r,0,.428,w,.228,.116,.119),C(r,0,.103,.014,.193,.133,.135),_(n,P(0,T+.477,w),P(0,T+.608,w),.062);const M=w+.023;C(n,0,.656,M,.097,.131,.108),C(i,0,.719,M-.016,.108,.099,.117),C(i,0,.67,M-.068,.106,.105,.069),C(n,0,.64,M+.097,.018,.018,.022);for(const S of[-1,1]){C(i,S*.038,.664,M+.098,.011,.005,.006),C(n,S*.097,.65,M,.014,.026,.017);const A=S*.095,I=S*Math.sin(v)*m,D=P(A,.078+(p?.204+.154*Math.sin(v)*S:.113*Math.max(0,Math.cos(v)*S)*m),p?.162+.154*S*Math.cos(v):g*.399+.294*I),U=P(A,p?.58+D.y*.37:Yr(.517+D.y*.131,.523,g),p?.442:Yr(.033+.173*I+.08*Math.abs(I),.408,g));_(o,P(A,T,0),U,.095,.102),_(o,U,D,.076,.077),x(1975334,D.clone().add(P(0,-.009,.048)),P(.064,.064,.132)),x(10722186,D.clone().add(P(0,-.053,.048)),P(.065,.016,.131));const B=P(S*.244,T+.197,w-.032-I*.086),O=P(S*(.221-.164*g),T-.027+.135*g,w+.095+.153*g-I*.195);p&&O.set(.199*S,1,.448),_(r,P(S*.17,T+.441,w),B,.073),_(n,B,O,.044),x(n,O,P(.038,.068,.045))}t.count=y,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}}}function h_(s,e,t,n){const i=new gt;i.position.copy(ei(ps)),i.rotation.y=Yt,s.add(i);let r,o;const a=kh(i,3),c=kh(i,4),l=new Vt(n,i);gd(l,0,0,0,0);const u=l.finish();P(-80.41,-4.15,77.36);const h=_=>{const E=[];return _.traverse(T=>{if(T instanceof it){const C=T.material=T.material.clone();C.alphaHash=!0,E.push(C)}}),T=>{for(const C of E)C.opacity=T;_.visible=T>.002}},f=h(a.model),d=h(u),g=h(c.model);let v=!1,m=!1;function p(_){if(typeof requestIdleCallback=="function"){if(_){if(o||m)return;m=!0}else{if(r||v)return;v=!0}requestIdleCallback(()=>{_?o||(o=Xa(i,!0),o.model.visible=!1):r||(r=Xa(e),r.model.visible=!1)})}}let y=0,x=0;return(_,E,T,C,w,M,S,A)=>{const I=_?.quiet||_?.unmanned,D=C>=5.5&&C<20.5,U=_?.aboard??0,B=M>.98&&((_?.s??-1)>1190||Math.abs(A%pn-Gn)<.05&&(_?.s??-1)<0),O=_?.rider!==!1&&!I&&(U>0||B);if(!O&&_?.rider&&!I&&!r&&p(!1),O&&(r??=Xa(e),r.pose(hd(U,(_?.s??-1)>=0?_.s<1:A%pn>800),T),r.detailAt(r.model.getWorldPosition(P()).distanceTo(E))),r&&(r.model.visible=O),i.visible=E.distanceTo(i.position)<249,!i.visible)return;const Z=i.worldToLocal(E.clone()),q=!_?.unmanned&&Qo(C)&&Z.distanceTo(xs[2])<28;!q&&!_?.unmanned&&Qo(C)&&Z.distanceTo(xs[2])<97&&p(!0),q&&(o??=Xa(i,!0),o.serve(-30.49,xs[0].y,-10.614,T),o.detailAt(o.model.position.distanceTo(Z))),o&&(o.model.visible=q);const se=qn(T+8,74),ie=-80.5+Math.min(40,Math.max(0,se-3)*1.266,Math.max(0,69-se)*1.266),ve=9-sr(ie,-67,-47)*8+.92,fe=Math.min(.1,Math.abs(T-x));x=T,y=Yr(y,w>.12?1:0,1-Math.exp(-fe*.67));const j=Yr(ie,-49,y),J=Yr(ve,1.64,y),oe=Math.hypot(Z.x-j,Z.z-J);f(!I&&D?sr(oe,10,15)*(1-sr(oe,S?55:28,S?62:32)):0),a.model.visible&&a.pose(j,Os(j,J).y,J,se<36?1.77:-1.38,T,0,ie*4.93,(ie>-80.44&&ie<-40.51?1:0)*(1-y));const $=qn(T,67),Q=$<33?-Math.PI/2:Math.PI/2,ge=-81-39*sr(Math.min($,66-$),.4,31),xe=105.87,Te=Math.hypot(Z.x-ge,Z.z-xe),Ne=!I&&D?sr(Te,11,16)*(1-sr(Te,S?66:34,S?74:40))*(1-sr(w,.18,.37)):0;g(Ne),d(Ne),u.visible&&(u.position.set(ge,-4.116,xe),u.rotation.y=Q-Math.PI/2,c.pose(ge,-4.119,xe,Q,T,0,ge*1.79,0,!0))}}const ja=[.0143,.0138,.0132,.0128,.0126,.0128,.0135,.015,.0174,.0208,.0253,.031,.0379,.0459,.0549,.0646,.0747,.0848,.0944,.1032,.1106,.1164,.1203,.1221,.1217,.1193,.115,.109,.1018,.0936,.0848,.0758,.0667,.058,.0497,.0421,.0351,.029,.0237,.0193,.0158,.0131,.0115,.0107,.0111,.0127,.0155,.0198,.0258,.0336,.0432,.0548,.0682,.0832,.0996,.1167,.134,.1509,.1665,.1802,.1914,.1997,.2051,.2078,.2082,.2072,.2058,.2053,.207,.212,.2214,.2361,.2565,.2827,.3144,.351,.3915,.4348,.4797,.5248,.5691,.6115,.6513,.688,.7215,.7517,.7788,.8032,.8253,.8453,.8637,.8807,.8964,.9109,.9242,.9362,.9469,.9562,.964,.9702,.9747,.9775,.9786,.9778,.9751,.9705,.9638,.9551,.9444,.9317,.9172,.9011,.8838,.8655,.8467,.8276,.8087,.7901,.772,.7543,.737,.7199,.7025,.6846,.6658,.6457,.6239,.6003,.5746,.5468,.5167,.4846,.4507,.4152,.3787,.3417,.3049,.2688,.2342,.2017,.1719,.1453,.1221,.1025,.0865,.074,.0647,.0581,.0538,.0513,.05,.0495,.0492,.0489,.0483,.0472,.0455,.0432,.0405,.0375,.0343,.0313,.0286,.0264,.0248,.0239,.0239,.0246,.0261,.0283,.031,.0341,.0373,.0405,.0434,.0459,.0478,.0491,.0496,.0496,.0492,.0485,.0479,.0476,.0479,.049,.0511,.0542,.0584,.0633,.0688,.0745,.0799,.0847,.0883,.0905,.0911,.0898,.0868,.0822,.0762,.0694,.062,.0546,.0475,.0413,.0362,.0326,.0306,.0306,.0327,.037,.0436,.0525,.0636,.0769,.092,.1086,.1262,.1441,.1616,.178,.1925,.2044,.2131,.2182,.2195,.2169,.2107,.2011,.1887,.1741,.158,.1411,.124,.1074,.0917,.0772,.0643,.0532,.0437,.0359,.0298,.025,.0215,.019,.0174,.0164,.0159,.0157,.0157,.0157,.0156,.0155,.0153,.0149],ms=[{name:"靠窗座位",p:P(-.255,1.231,1.495),yaw:.311,pitch:.06,focal:28.5},{name:"车厢中部",p:P(.071,1.434,2.71),yaw:.018,pitch:-.037,focal:28},{name:"前方观景",p:P(.021,1.51,-6.71),yaw:0,pitch:-.084,focal:30},{name:"侧窗静坐",p:P(.805,1.194,.792),yaw:1.439,pitch:.012,focal:31}],f_=["aoba","kaede","sugi","scree","nyudo","strata","moss","wear","pile","transmittance","fleck","woodlight",...X0,...Bv];function d_(s,e,t){s.aspect=e,s.fov=be.radToDeg(2*Math.atan(18/Math.min(2.27,Math.max(1.04,e))/t)),s.updateProjectionMatrix()}async function p_(s,e,t=!1){const{maps:n}=e;for(let[Ne,Ke]of Object.entries(n))!X0.includes(Ne)&&!q0.includes(Ne)?Ke.wrapS=Ke.wrapT=1e3:Ke.colorSpace=dn,Ke.generateMipmaps=!0,Ke.minFilter=1008,Ke.magFilter=1006,Ke.anisotropy=t?1:Ne==="aoba"||Ne==="pile"||Ne==="fleck"?4:2,Ke.needsUpdate=!0;n.nyudo.wrapT=1001,n.map=n.aomap,n.timetable=n.nextStop;const i=new zx().parse(e.hdr),r=new ra(i.data,i.width,i.height,1023,1016);r.mapping=303,r.minFilter=r.magFilter=1006,r.needsUpdate=!0;const o=new w0,a=new Nn(44,1,.043,259);s.toneMapping=4,s.toneMappingExposure=1;let c=new Yl(s),l=c.fromEquirectangular(r);r.dispose(),c.dispose(),o.environment=l.texture,o.background=new st(.42,.66,.754);const u=kv(n);u.uSun.value.copy(Ql[0]);const{car:h,swing:f,doors:d,board:g}=await w4(e.glb,n,u,s,l.texture),v=fx(h);let m=t?0:2;const p=new Sf(15073254,12503224,.38),y=new wf(16772552,6.7);s.shadowMap.enabled=!0,s.shadowMap.type=2,y.castShadow=!0,y.shadow.mapSize.set(t?640:2048,t?640:2048),Object.assign(y.shadow.camera,{left:-8.8,right:8.8,bottom:-4.2,top:4.2,near:1,far:36}),y.shadow.camera.updateProjectionMatrix(),y.shadow.radius=2,y.shadow.bias=-21e-5,y.shadow.normalBias=.008;const x=new gt;o.add(h,p,y,y.target),h.add(x),x.add(a);const _=new gt;_.position.copy(ai.p),_.rotation.y=qt,o.add(_);const E=new gt;_.add(E);const T=new gt;T.position.copy(Un.p),T.rotation.y=Yt,o.add(T);const C=wx(h,n,u),w=[];C.traverse(Ne=>{Ne instanceof it&&Ne.material.name==="nextStop"&&w.push(Ne.material)});const M=new gt;T.add(M),M.position.copy(ps),h.remove(x),d(1);const S=h.clone();d(0),h.add(x),o.add(S);const A=[];S.traverse(Ne=>{Ne instanceof it&&Ne.material?.name==="nextStop"&&(Ne.material=Ne.material.clone(),A.push(Ne.material))});const I=s0(0);let D;const{show:U,surface:B,groveKit:O,stream:Z,groveRoot:q}=Jv(o,u,t),se=lx(o,u,B),ie=$v(o,n,u);ie.far.traverse(Ne=>Ne.layers.enable(2));let ve;const fe=sx(o,n,u),j=Sx(_,n,u,B),J=hx(_),oe=rx(_,a,n),$=_v(o,u),Q=h_(o,h,_,br(n,u)),ge=Hx(s,u,t);return{scene:o,camera:a,draw:(Ne,Ke,V,rt=0,Xe=0,Ge=16/9,Fe=di,ot,ce=!0,Se={})=>{const te=qn(Ne,mt*Mn),Ue=Se.route?.s??-1,k=Ue>=0,N=Ue>cn-1e-4,K=Math.floor(te/mt),he=k?qn(Ue,mt):te-K*mt,ye=he*pt/mt,{p:pe,orientation:et,curv:Le}=k?s0(Ue):Ic(te),tt=qn(he,mt/10),nt=86e-5*Math.sin(5.12*tt)*Math.exp(-tt*1.62),Ae=ot?Math.min(1,ot.shake/.8):1,De=-Le*.24+78e-5*Math.sin(17*ye)*Ae;h.position.copy(pe);const Ze=Math.min(1,Fe*.42);h.position.y+=Ze*Ae*(nt+.00136*Math.sin(31*ye)),h.quaternion.copy(et),h.rotateZ(De*Ze),h.userData.door=ot?.doors??0,d(ot?.doors??0);const Ve=k?Se.route.dir<0?n.tideBack:n.tide:hv(te)?n.mizuNext:n.nextStop;g(Ve);for(const nn of w)nn.map=Ve;const Ee=ot?.outdoors?N?M:hc(te)?T:E:x;a.parent!==Ee&&Ee.add(a),x.position.set(.0018*Math.cos(14*ye),-56e-5*Math.cos(35*ye)+nt*.5,0),x.rotation.z=.00113*Math.sin(15*ye)+De*.108;const $e=ot??ms[V];ot&&(x.position.multiplyScalar(ot.shake*Ze),x.rotation.z*=ot.shake*Ze),a.position.copy($e.p);const Y=!Se.photo&&Ge<1.28&&V===0&&!ot?.outdoors?.097*(1-be.smoothstep($e.p.y,1.25,1.51)):0;if(a.rotation.set(be.clamp($e.pitch+Xe-(Se.phase==="bow"?.369*Math.sin(Math.PI*be.smoothstep(Se.time??0,1,3.934)):0),-1.48,1.48),$e.yaw+rt+Y,0,"YXZ"),!k&&ot&&!ot.outdoors&&ot.doors>0){const nn=new wt().slerp((hc(te)?ec:Nc).clone().invert(),be.smoothstep(-$e.p.x,.65,1.221));a.quaternion.premultiply(nn)}Se.photo?(a.aspect=Ge,a.fov=be.radToDeg(2*Math.atan(18/Math.max(1,Ge)/Se.photo.mm)),a.userData.lens=0,a.updateProjectionMatrix()):(a.aspect!==Ge||a.userData.lens!==$e.focal)&&(d_(a,Ge,$e.focal),a.userData.lens=$e.focal),f(he,Ke,Le*(Fe/3.6)**2/9.81*.18,m);const Re=Se.season??0,le=Uc[Re];u.uSeason.value=Re;const Oe=Se.air??Vf,{sun:Ce,day:Me,dusk:Qe,power:ft,lamp:Ft,visibility:Tt}=Wf(Oe,Re);u.uDay.value.set(Me,Qe,Tt,Ft),u.uStorm.value.set(Oe.cover,Oe.fog,Oe.rain,Oe.snow),u.uDrip.value.set(Oe.wet,Oe.glass,Oe.flash,ft),u.uMist.value.set(.51,.613,.716).multiplyScalar(Tt).addScaledVector(P(.57,.19,.073),Qe*.47),u.uSun.value.copy(Ce),o.environmentIntensity=.056+.944*Tt,o.background.setRGB(u.uMist.value.x,u.uMist.value.y,u.uMist.value.z),y.color.set(le.sun),y.color.lerp(new st(16750433),Qe),p.color.set(le.air).lerp(new st(8566527),1-Me),u.uTravel.value=te,u.uTier.value=m;const tn=!!ot?.outdoors;y.shadow.normalBias=tn?.027:.008,y.shadow.bias=tn?-71e-5:-14e-5;const wn=tn?a.getWorldPosition(P()):pe;if(tn!==!!y.userData.walk){y.userData.walk=tn;const nn=tn?15:8.8,jn=tn?11:4.2;Object.assign(y.shadow.camera,{left:-nn,right:nn,bottom:-jn,top:jn,far:tn?68:36}),y.shadow.camera.updateProjectionMatrix()}y.position.copy(wn).addScaledVector(u.uSun.value,tn?36:17),y.target.position.copy(wn),u.uTime.value=Ke,u.uBeam.value=xv(wn,Ke,Ce)*ft,y.intensity=le.power*u.uBeam.value,u.uMotion.value=ce?Fe/di:0;const $s=he/mt*ja.length,ti=Math.floor($s),Ys=be.lerp(ja[ti],ja[(ti+1)%ja.length],$s-ti),Sr=1-.315*be.smoothstep(te,123,143)*(1-be.smoothstep(te,151,168))-.216*be.smoothstep(te,193,207)*(1-be.smoothstep(te,233,247)),Es=(.778+Ys*.596)*Sr;u.uFill.value=Es*(.886+.114*u.uBeam.value),p.intensity=.321*Es*(1+.073*(1-u.uBeam.value)),p.intensity*=Math.max(.106,Tt),u.uFill.value*=.58+.42*Tt,s.toneMappingExposure=(1.033-.179*(Es-1))*2**(Se.photo?.ev??0),a.updateWorldMatrix(!0,!1);const Qt=a.getWorldPosition(P());h.updateWorldMatrix(!0,!1);const As=k?Un:I;if(S.visible=Qt.distanceToSquared(As.p)<(m?61:44)**2,S.visible){S.position.copy(As.p),S.quaternion.copy(As.orientation);for(const nn of A)nn.map=k?n.nextStop:n.tide}if((k||Qt.distanceToSquared(Un.p)<229**2)&&(D??=r_(o,n,u,O,$.roofs)),D?.(Qt,Ue,m,Oe.hour),Q(Se.route,Qt,Ke,Oe.hour,Oe.rain,ot?.doors??0,m,te),$.draw(Qt,h),se(Qt,h,m),_.visible=Qt.distanceToSquared(ai.p)<185**2,_.visible&&j(Qt),ie.show(te,Qt),fe(Qt),oe(Qt,Se,Ge,a.fov),J(a,Qt,m),C.visible=!!ot?.outdoors,h.visible=!ot?.outdoors||Qt.distanceTo(pe)<72,q.visible=Z.visible=Ue<125,Z.visible&&U(K,a,m,k),v(m,a),tn){const nn=[2,1.5,1][m],jn=wn.clone().divideScalar(nn).round().multiplyScalar(nn);y.target.position.copy(jn),y.position.copy(jn).addScaledVector(u.uSun.value,36);const Zs=jn.toArray().join(",")+"_"+m+"_"+Re+"_"+Math.floor(Oe.hour*30);y.shadow.autoUpdate=!1,y.shadow.needsUpdate=Zs!==y.userData.anchor,y.userData.anchor=Zs}else{const nn=Fe===0&&ot?.doors===1,jn="doors_"+m+"_"+Re+"_"+Math.floor(Oe.hour*30);y.shadow.autoUpdate=!nn,y.shadow.needsUpdate=nn&&y.userData.anchor!==jn,y.userData.anchor=nn?jn:""}!ve&&Qt.distanceToSquared(Un.p)<306**2&&(ve=ix(o,s,n,u,O)),ve?.(a,Qt,m,!!Se.photo,!!Se.reflectionOff,Ue),ge(o,a,h,m,Se.photo)},car:h,changeQuality:Ne=>{if(m===Ne)return;m=Ne;const Ke=Ko[m].shadow;y.shadow.mapSize.set(Ke,Ke),y.shadow.map&&(y.shadow.map.dispose(),y.shadow.map=null);for(const[V,rt]of Object.entries(n)){const Xe=m===0?1:["aoba","pile","fleck"].includes(V)?m*2:2;rt.anisotropy!==Xe&&(rt.anisotropy=Xe,rt.needsUpdate=!0)}},length:mt}}const m_={train:"M9 3V1.75h6V3 M7 3.5h10q3 0 3 3v10q0 2-3 2H7q-3 0-3-2v-10q0-3 3-3Z M4 7h16M4 13h16M12 7v6M7 15.65h1M16 15.65h1M8 19l-2 3M16 19l2 3M7 21h10",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2.3M12 20.7V23M1 12h2.3M20.7 12H23M4 4l1.8 1.8M18.2 18.2 20 20M4 20l1.8-1.8M18.2 5.8 20 4",sky:"M4 14a4.8 4.8 0 1 1 8.8-3.8 M3 5l1 1M8 2.7v1.1M13 5l-1 1M1 10h1.1 M8 20h10a3.8 3.8 0 0 0 .5-7.6 5.2 5.2 0 0 0-10 1A3.34 3.34 0 1 0 8 20Z",moon:"M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11ZM17 3v5M14.5 5.5h5",rain:"M5 15a4 4 0 0 1 1-8 6 6 0 0 1 11.6 1A3.5 3.5 0 0 1 19 15M9 14l-2 5M14 14l-3 8M18 17l-1 3",map:"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",camera:"M7 6l1.75-3h6.5L17 6h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18.7 9h.2",photo:"M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 17l5-5 3 3 5-6 5 6M10 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0 M11 15l3 3",mark:"M5 20.8V4q0-1.5 1.5-1.5h11Q19 2.5 19 4v16.8l-7-4.4zM9 7h6",book:"M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 5v15M17 4v6l1.5-1L20 10V4",eye:"M4 4l16 16M3 9l-1 3q5 8 13 6 M7 6q9-3 15 6l-3 4M9 9q-3 7 6 6",turn:"M3 8h17l-4-4M21 16H4l4 4",door:"M5 20V5q0-2 2-2h10q2 0 2 2v15M3 21h18M12 3v18M8 7v4M16 7v4",next:"M9 5l7 7-7 7",back:"M15 5l-7 7 7 7",close:"M5 5l14 14M5 19 19 5",settings:"M2 5h4m4 0h12M6 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 12h12m4 0h4M14 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 19h6m4 0h10M8 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0",check:"M4 12l5 5 11-11",arrow:"M3 12h18m-8-7 8 7-8 7",heart:"M12 21 4.5 14C-3 7 7 0 12 7 17 0 27 7 19.5 14Z",view:"M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",play:"M7 4l12 8-12 8Z"};function St(s){return`<svg aria-hidden="true" class="g g-${s}" viewBox="0 0 24 24"><path d="${m_[s]}"/></svg>`}const Fs=(s,e)=>Array.from({length:s},(t,n)=>e(n)).join("");function g_(s=!1){let e=423;const t=()=>(e=e*16807%2147483647)/2147483647,n=(c,l,u=1)=>`<path opacity="${u}" fill="var(--${l})" d="${c}"/>`,i=(c,l,u,h=1)=>`<path opacity="${h}" fill="none" stroke="var(--${l})" stroke-width="${u}" d="${c}"/>`,r=(c,l,u,h)=>n("M-1 90"+Fs(91,f=>{const d=c-h*(1+Math.sin(f/8+u)*.42+Math.sin(f/4+u)*.22+Math.cos(f/23)*.65+t()*.13);return"L"+(f*5-1)+" "+d.toFixed(1)})+"V116H-1Z",l),o=(c,l,u,h)=>`<g transform="translate(${c} ${l}) scale(${u/100})">${n("M0-100 -10-74 -6-76 -14-61 -10-62 -18-44 -11-46 -22-28 -15-30 -27-10 -17-12 -27-1 -2-5 -2 5 2 5 2-5 23 0 17-8 28-6 14-27 23-24 11-47 17-44 9-64 13-60 6-78 10-75Z",h)}</g>`,a=Fs(2,c=>`<g transform="translate(${119+c*77} 0)">
 ${n("M3 85v4h10v-4h45v4h10v-4z M20 85v3h26v-3z M9 64h23v-3H9ZM43 64v-3h18v3Z","ink")}
 ${n("M0 84V69Q0 64 4 64H70Q74 64 74 69V85H0","cream")}
 ${n("M0 80H74V85H0Z M0 67H74V69H0Z","ink")}
 ${n("M0 78H74V81H0Z M2 82H72V83H2Z","sun")}
 ${Fs(10,l=>n("M"+(2+l*7.15)+" 70h5.5v6.6h-5.5z",l%4?"ink":"mid"))}
 ${i("M8 84V69H16V84M58 84V69H66V84M0 84V69Q0 64 4 64H70Q74 64 74 69V85H0Z","ink",.86)}
 </g>`);return`<svg class="plate" viewBox="0 0 400 122" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
 <circle cx="${s?120:307}" cy="31" r="21" fill="var(--sun)"/>
 ${n("M6 23h31q6-6 12-2H93l-6 2H65l-8 2H6ZM260 21h50l7-2h16l11 3h40v2H274ZM232 35h77l9-3h21l8 2h34v2H232ZM89 9h32l9-2h26l7 2h31l-4 1H90Z","cream",.76)}
 ${i("M103 19q5-1 9 3 3-4 9-4M82 11q4 0 6 2 1-3 5-3M252 14q4-1 6 2 2-3 6-2","ink",1.25)}
 ${r(60,"distant",2.1,18)}
 ${s?n("M0 35l36 7 17 12 48 3 61 10h238V25l-57 11-12 14-22 1-21 12H0Z","mist"):n("M118 60Q160 47 192 15L208 14Q242 46 283 55L304 68H90Z","mid")+n("M166 45l26-30 16-1 31 25-24-10 10 9-18-8 4 8-16-9-17 16 7-13Z","cream")+n("M123 58L192 15 182 30 161 45 153 51ZM168 57l24-25-9 16 12-9-14 17Z","mist",.82)+n("M208 14l23 23 34 15 26 9-39 4-42-30 21 10-19-18 15 7Z","pine",.5)}
 ${r(68,"mist",4,12)}
 ${n("M0 59H400V124H0Z","lake")}
 ${Fs(58,c=>i("M"+(t()*400).toFixed(1)+" "+(60+t()*62).toFixed(1)+"h"+(6+Math.floor(42*t())),c%3?"cream":"mid",.6+t(),.7))}
 ${s?n("M268 70l13-5 7-6h15l10 4 12 1 9 6Z M287 33h12v-9h-12Z M285 24l8-6 8 6Z","ink")+n("M289 25h8v6h-8ZM288 34h10l3 26h-16Z","cream")+n("M287 42h12l1 8h-14Z","sun")+i("M283 33h20M284 31h18","ink",1.4):Fs(38,c=>o(c*5+(c<19?0:204),70,8+29*t(),"mid"))}
 ${n("M0 89H400V96H0ZM0 98H400V99H0Z","ink")}
 ${Fs(6,c=>n("M"+(c*73+12)+" 122v-16l-21-10h8l17 7 14-7h8l-18 10v16Z","ink"))}
 ${i("M22 52Q80 61 102 55Q186 62 279 55Q345 62 392 52 M102 90V50M98 55h18M279 90V50M270 55h16M137 64l-6-4 6-3h6l5 3-6 4","ink",1.15)}
 ${a}
 ${s?n("M0 109l43-4 65 5 17 5-17 7H0ZM400 86l-86 7-33 8 11 4-9 8 11 9h106Z","pine")+i("M134 112q20 4 44-1l22 1q18 1 36-3","cream",2):n("M0 84l40 7 29 17 48 14H0ZM400 80l-49 9-22 17-45 16h116Z","pine")}
 ${Fs(6,c=>o(c*15-6,116,110-c*10-t()*15,"pine")+o(404-c*15,112,94-c*10+t()*17,"pine"))}
 ${Fs(6,c=>o(c*14-9,125,105-c*12+t()*11,"ink")+o(404-c*14,123,113-c*12-t()*10,"ink"))}
 </svg>`}function ea(s){return document.getElementById("print-"+s)?.textContent||"./public/album/sea"+s+".webp"}class v_{ctx;season=0;insects;steel;echo;main;motor;roll;left;click;next=-1;random=Ut(68345);noise(e,t,n){const i=e.createBuffer(2,e.sampleRate*t,e.sampleRate);for(let r=0;r<2;r++){const o=i.getChannelData(r);let a=0;for(let c=0;c<o.length;c++)a=a*n+this.random(-1,1)*(1-n),o[c]=a*Math.min(1,Math.min(c,o.length-1-c)/420)}return i}get context(){return this.ctx}open(e){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}const t=this.ctx=e??new AudioContext;this.main=t.createGain(),this.main.gain.value=0,this.main.connect(t.destination);const n=this.main,i=(y,x,_,E,T,C=n)=>{const w=t.createBiquadFilter(),M=t.createGain();return w.type=x,w.frequency.value=_,w.Q.value=E,M.gain.value=T,y.connect(w),w.connect(M),M.connect(C),M},r=y=>{let x=t.createBufferSource();return x.buffer=y,x.loop=!0,x.start(),x},o=(y,x,_)=>{const E=t.createOscillator(),T=t.createGain();E.frequency.value=x,T.gain.value=_,E.connect(T),T.connect(y),E.start()};this.roll=r(this.noise(t,5.2,.81)),i(this.roll,"lowpass",163,.63,2.12),i(this.roll,"bandpass",412,1.71,.32);const a=i(this.roll,"bandpass",828,1.9,.112);o(a.gain,2.66,.026);const c=this.motor=t.createOscillator();c.type="triangle",c.frequency.value=76;const l=i(c,"lowpass",128,.51,.047);o(l.gain,.378,.005),o(c.frequency,2.27,.26),c.start();const u=r(this.noise(t,4.68,.37));i(u,"lowpass",1160,.44,.122);const h=this.left=t.createStereoPanner();h.pan.value=-.52,this.insects=t.createGain(),h.connect(this.insects).connect(n),this.steel=i(this.roll,"bandpass",231,5.62,0),this.echo=t.createGain(),this.echo.gain.value=0;for(const[y,x]of[[.048,.267],[.092,.17],[.19,.085],[.31,.049]]){const _=t.createDelay(.4);_.delayTime.value=y,n.connect(_),i(_,"lowpass",1960,.61,x,this.echo)}this.echo.connect(t.destination);const f=r(this.noise(t,3.47,0)),d=i(f,"bandpass",4830,19,.031,h);o(d.gain,.243,.012),o(d.gain,42.1,.006);const g=i(f,"bandpass",3730,21,.018,h);o(g.gain,.51,.009),o(g.gain,62,.003);const m=(this.click=t.createBuffer(1,Math.floor(.33*t.sampleRate),t.sampleRate)).getChannelData(0);let p=0;for(let y=0;y<m.length;y++){const x=y/t.sampleRate;p=p*.68+this.random(-.35,.35),m[y]=Math.min(1,1400*x)*(Math.exp(-42*x)*(p*.73+Math.sin(x*pt*173)*.17+Math.sin(x*pt*477)*.071)+.27*Math.sin(x*pt*67)*Math.exp(-23*x)+.03*Math.sin(x*pt*847)*Math.exp(-25*x))}}update(e,t,n,i,r,o){const a=this.ctx;if(!a||!this.main)return;const c=o??a.currentTime;this.main.gain.setTargetAtTime(r?n*(.062+.588*Math.min(1,t/8)):0,c,.088);const l=qn(e,mt*Mn),u=(f,d)=>Math.min(1,Math.max(0,.5+(d-Math.abs(l-f))*.218));if(this.echo.gain.setTargetAtTime(r?u(552,24):0,c,.114),this.steel.gain.setTargetAtTime(u(830,16)*1.34,c,.12),this.insects.gain.setTargetAtTime([1,.044,.211,0][this.season]*(1-u(552,26)),c,.163),!r)return;if(t<.22){this.roll.playbackRate.setTargetAtTime(.045,c,.21),this.motor.frequency.setTargetAtTime(39,c,.14);return}if(this.motor.frequency.setTargetAtTime(40+t*1.26,c,.21),this.roll.playbackRate.setTargetAtTime(.16+.84*t/di,c,.28),this.left.pan.setTargetAtTime(-.61*Math.cos(i),c,.26),t<3)return;const h=di/2.4;if((this.next<0||Math.abs(e-this.next)>h+.08)&&(this.next=(Math.floor(e/h)+1)*h),e>=this.next-.24){const f=c+Math.max(0,(this.next-e)/(t/3.6));for(let d=0;d<2;d++){let g=a.createBufferSource();g.buffer=this.click,g.playbackRate.value=this.random(.946,1.054);const v=a.createGain(),m=a.createStereoPanner();v.gain.value=this.random(.365,.47)*(d?.77:1),m.pan.value=(d?.26:-.31)*Math.cos(i),g.connect(v),v.connect(m),m.connect(this.main),g.start(f+d*2.05/(t/3.6))}this.next+=h}}}const x_={play:'<path d="M6.5 4.8a1 1 0 0 1 1.5-.86L20 11.1a1 1 0 0 1 0 1.8L8 20.06a1 1 0 0 1-1.5-.86Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8.6 5.4v13.2m6.8-13.2v13.2" stroke-width="3.1"/>',camera:'<rect x="2.3" y="5.2" width="19.4" height="13.8" rx="3.1"/><circle cx="12" cy="12" r="4.1"/><path d="M7 3.1h4.1M18.7 8.4h.1"/>',audio:'<path d="M11 4 5.9 8.4H3v7.2h2.9L11 20zM14.7 8.8a4.8 4.8 0 0 1 0 6.4M17.7 5.7a8.8 8.8 0 0 1 0 12.6"/>',mute:'<path d="M11 4 5.9 8.4H3v7.2h2.9L11 20zM15.9 9.2l5.6 5.6M15.9 14.8l5.6-5.6"/>',speed:'<path d="M3.7 18a9.6 9.6 0 1 1 16.6 0M6.2 13.5H5M8 9.3 7 8.35M12 7.6V6.3m5.9 7.2h1.28M12 14l4.6-5.2"/><circle cx="12" cy="14" r="1.3" fill="currentColor"/>',full:'<path d="M8.7 4H4v4.7M15.3 4H20v4.7M8.7 20H4v-4.7M15.3 20H20v-4.7"/>',small:'<path d="M4 8.7h4.7V4M20 8.7h-4.7V4M4 15.3h4.7V20M20 15.3h-4.7V20"/>',tick:'<path d="m5 12 4.5 4.5L19 7"/>'};function Ui(s){return'<svg aria-hidden="true" viewBox="0 0 24 24">'+x_[s]+"</svg>"}const ee=s=>document.getElementById(s),Ri=ee("controls"),Zn=ee("options"),Yn=ee("surface"),Kn=ee("scene"),ta=new v_,X={play:!0,vol:0,speed:di,view:0,yaw:0,pitch:0,version:0,film:!1,filmProgress:0,menu:!1,liveGuide:!1,sensitivity:1,invert:!1,spatial:1,ambience:.86,train:.87,quality:1},Ws=()=>X.menu&&!X.liveGuide,__=()=>xr(X.vol?0:Oc);let Bh=0,_s="",Oc=45,en=null,na=!1;const Y0=()=>{ee("loading").classList.add("ready"),ee("loading").setAttribute("aria-hidden","true")},vd=(s,e)=>ta.update(s,e,X.vol/100*X.train*X.spatial,X.film?ms[X.view].yaw+X.yaw:sn.yaw(),X.play&&!document.hidden&&!Ws());function Ho(){na=!1,ws(),ee("transport").classList.remove("expanded"),ee("moreBtn").setAttribute("aria-expanded","false")}function ws(){Zn.hidden=!0,Zn.textContent="",_s&&ee(_s).setAttribute("aria-expanded","false"),_s=""}function xd(){Ri.isConnected&&(na||en||_s||ee("transport").classList.contains("expanded")||ee("quietView").matches(":focus-visible")||Ri.querySelector(":focus-visible")||ee("hud").querySelector(":focus-visible")||(ws(),Kn.classList.remove("awake"),Ri.inert=!0))}function Go(){const s=en?.id;en=null,Yn.classList.remove("dragging"),s!==void 0&&Yn.hasPointerCapture(s)&&Yn.releasePointerCapture(s)}function y_(s){Go(),Kn.classList.toggle("locked",s),na=!1,s?(Ho(),xd()):!X.menu&&!document.hidden&&hn()}function hn(s=2450){document.pointerLockElement||X.menu||Kn.classList.contains("pure")||(Kn.classList.add("awake"),Ri.inert=!1,clearTimeout(Bh),Bh=window.setTimeout(xd,_s?3700:s))}function Oh(){X.play=!X.play,ee("play").innerHTML=Ui(X.play?"pause":"play"),ee("play").setAttribute("aria-label",X.play?"暂停":"播放"),X.version++,ws(),hn()}function xr(s){if(s>0&&(Oc=s,ta.open()),X.vol=s,ee("sound").innerHTML=Ui(s?"audio":"mute"),_s==="sound"){const e=Zn.querySelector("button");e.innerHTML=Ui(s?"audio":"mute"),e.setAttribute("aria-label",s?"静音":"取消静音"),Zn.querySelector("input").value=String(s),Zn.querySelector("output").value=s+"%"}}const sn={yaw:()=>0,preset:s=>{},look:(s,e)=>{},click:()=>{},esc:()=>{},activate:()=>{}};function _d(s){ee("position").hasAttribute("disabled")||Kn.classList.contains("special")||(sn.preset(s),X.view=s,ee("position").title=ms[s].name,X.yaw=X.pitch=0,X.version++,ws(),hn())}function M_(s){if(s===_s){ws(),hn();return}if(ws(),_s=s,hn(),Zn.hidden=!1,ee(s).setAttribute("aria-expanded","true"),Zn.className=s==="position"?"list":"",s==="position"){if(X.film&&(Zn.innerHTML="<small>夏季视频 · 步行需 WebGL 2</small>"),ms.forEach(({name:e},t)=>{const n=document.createElement("button");n.textContent=e,t===X.view&&(n.className="active",n.innerHTML+=Ui("tick")),n.onclick=()=>_d(t),Zn.append(n)}),X.film){const e=document.createElement("a");e.href="./report.html",e.textContent="试乘与旅行手记 ↗",e.rel="noopener",e.target="_blank",Zn.append(e)}}else{let e=s==="sound";Zn.innerHTML=(e?'<button class="round"></button>':'<label for="adjust">速度</label>')+'<input type="range" id="adjust" aria-label="'+(e?"音量":"车速")+'" min="'+(e?"0":"20")+'" max="'+(e?"100":"35")+'" step="1"><output for="adjust"></output>';const t=Zn.querySelector("input"),n=Zn.querySelector("output");e?(xr(X.vol),Zn.querySelector("button").onclick=()=>xr(X.vol?0:Oc)):(t.value=String(Math.round(X.speed)),n.value=t.value+" km/h"),t.oninput=()=>{e?xr(+t.value):(X.speed=+t.value,n.value=t.value+" km/h"),hn()}}}let zh=0;function u0(){const s=!!document.fullscreenElement||!!document.webkitFullscreenElement;ee("screen").innerHTML=Ui(s?"small":"full"),ee("screen").setAttribute("aria-label",s?"退出全屏":"全屏"),X.version++}async function h0(){ws(),hn();const s=document.documentElement,e=document;try{if(document.fullscreenElement)await document.exitFullscreen();else if(e.webkitFullscreenElement)e.webkitExitFullscreen?.();else if(document.fullscreenEnabled&&s.requestFullscreen)await s.requestFullscreen();else if(s.webkitRequestFullscreen)s.webkitRequestFullscreen();else{const t=Yn.querySelector("video");if(t?.webkitEnterFullscreen)t.webkitEnterFullscreen();else throw Error("Unavailable fullscreen mode")}u0()}catch(t){console.warn("Fullscreen request",String(t));const n=ee("feedback");n.textContent="当前浏览器未允许全屏",clearTimeout(zh),zh=window.setTimeout(()=>{n.textContent=""},2600)}}function b_(){ee("play").innerHTML=Ui("pause"),ee("position").innerHTML=St("view")+"视角",ee("position").title=ms[X.view].name,ee("routeBtn").innerHTML=St("map")+"换乘",ee("weatherBtn").innerHTML=St("sky")+"天气",ee("takeBtn").innerHTML=St("camera")+"摄影",ee("guide").innerHTML=St("book")+"手记",ee("quietView").innerHTML=St("eye"),ee("moreBtn").innerHTML=St("settings")+"控制";const s=()=>{Kn.classList.toggle("pure"),Ho(),Kn.classList.contains("pure")?(Kn.classList.remove("awake"),Ri.inert=!0,ee("surface").focus()):hn()};ee("quietView").onclick=s,document.addEventListener("focusin",t=>{t.target instanceof Element&&t.target.closest("#hud,#controls,#quietView")&&hn()}),ee("surface").addEventListener("click",t=>{Kn.classList.contains("pure")&&(s(),t.stopImmediatePropagation())},!0),ee("moreBtn").onclick=()=>{ws(),ee("moreBtn").setAttribute("aria-expanded",String(ee("transport").classList.toggle("expanded"))),hn()},Ri.addEventListener("focusout",()=>hn()),Ri.addEventListener("pointerup",t=>{t.pointerType!=="mouse"&&t.target instanceof HTMLButtonElement&&t.target.blur()});for(const t of Ri.querySelectorAll("button"))t.title||(t.title=t.ariaLabel||t.innerText);ee("sound").innerHTML=Ui("mute"),ee("speed").innerHTML=Ui("speed"),ee("screen").innerHTML=Ui("full"),ee("play").onclick=Oh,ee("screen").onclick=h0;for(let t of["position","speed","sound"])ee(t).onclick=()=>M_(t);document.addEventListener("fullscreenchange",u0),document.addEventListener("webkitfullscreenchange",u0),!document.fullscreenEnabled&&!("webkitRequestFullscreen"in Kn)&&!("webkitEnterFullscreen"in document.createElement("video"))&&(ee("screen").hidden=!0,ee("screen").style.display="none"),Ri.onpointerenter=t=>{na=t.pointerType==="mouse"},Ri.onpointerleave=()=>{na=!1,hn()},Ri.onpointerdown=()=>{hn()},window.onpointermove=()=>{!document.pointerLockElement&&!X.menu&&!Kn.classList.contains("special")&&hn()};let e=!1;Yn.onpointerdown=t=>{e=!1,X.film||sn.activate(),!(t.button!==0||en||X.menu||document.pointerLockElement)&&(Ho(),hn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Yn.setPointerCapture(t.pointerId),en={x:t.clientX,y:t.clientY,downX:t.clientX,downY:t.clientY,moved:!1,id:t.pointerId},Yn.classList.add("dragging"))},Yn.onpointermove=t=>{if(!en||t.pointerId!==en.id||document.pointerLockElement||X.menu||!en.moved&&t.pointerType==="mouse"&&Math.hypot(t.clientX-en.downX,t.clientY-en.downY)<4)return;en.moved=!0;const n=X.sensitivity*1.27/Math.max(520,Math.min(innerWidth,innerHeight*1.7)),i=X.invert&&t.pointerType==="mouse"?-1:1;sn.look((t.clientX-en.x)*n,i*(t.clientY-en.y)*n),X.yaw+=(t.clientX-en.x)*n,X.pitch+=(t.clientY-en.y)*n,X.pitch=Math.max(-1.465,Math.min(1.465,X.pitch)),X.film&&(X.yaw=Math.min(.55,Math.max(-.55,X.yaw)),X.pitch=Math.min(.31,Math.max(-.31,X.pitch))),en.x=t.clientX,en.y=t.clientY,X.version++},Yn.onpointerup=t=>{if(!en||t.pointerId!==en.id)return;const n=!en.moved&&t.button===0&&t.pointerType==="mouse"&&Math.hypot(t.clientX-en.downX,t.clientY-en.downY)<4;Go(),e=n,hn()},Yn.onclick=t=>{!e||t.button!==0||X.menu||X.film||(e=!1,Yn.focus({preventScroll:!0}),sn.click())},Yn.onpointercancel=Go,Yn.onlostpointercapture=t=>{en?.id===t.pointerId&&Go()},Yn.ondblclick=()=>{X.film&&(X.yaw=X.pitch=0,X.version++)},document.onkeydown=t=>{if(!(t.ctrlKey||t.metaKey||t.altKey)&&(document.pointerLockElement||hn(),t.key!=="Tab")){if(t.key==="Escape"){if(t.repeat){t.preventDefault();return}if(X.menu)return;t.preventDefault(),Kn.classList.contains("pure")?s():_s||ee("transport").classList.contains("expanded")?Ho():(!X.film||Kn.classList.contains("spatial"))&&sn.esc(),ws();return}if(!Kn.classList.contains("showcase")&&!(X.menu||t.target instanceof HTMLSelectElement||t.target instanceof HTMLInputElement)){if(t.key.toLowerCase()==="h"&&!document.pointerLockElement&&!t.repeat){s();return}t.key.startsWith("Arrow")&&!(t.target instanceof HTMLInputElement)&&sn.look(t.key==="ArrowLeft"?.07:t.key==="ArrowRight"?-.07:0,t.key==="ArrowUp"?.06:t.key==="ArrowDown"?-.06:0),!(t.target instanceof HTMLInputElement||t.target instanceof HTMLButtonElement&&["Enter"," "].includes(t.key))&&(t.key===" "?(Oh(),t.preventDefault()):t.key.toLowerCase()==="m"?xr(X.vol?0:Oc):t.key.toLowerCase()==="f"?h0():/^[1-4]$/.test(t.key)?_d(+t.key-1):t.key==="ArrowLeft"?X.yaw+=.07:t.key==="ArrowRight"?X.yaw-=.07:t.key==="ArrowUp"?X.pitch=Math.min(1.4,X.pitch+.06):t.key==="ArrowDown"&&(X.pitch=Math.max(-1.4,X.pitch-.06)),X.version++)}}},ee("retry").onclick=()=>location.reload()}const kl=[P(-2.4,0,-5.135),P(-3.18,0,-5.135),P(-3.18,0,-3),P(-3.18,0,1),P(-5.24,0,1),P(-7.22,0,1),P(-9.25,0,1),...Array.from({length:111},(s,e)=>Dn(e*gr/110).p),...Array.from({length:21},(s,e)=>zt(0,-2.1+e*.861)),zt(0,We+2.91),zt(0,We+5.45)];function Hh(s,e){const t=Math.ceil(Math.hypot(e.x-s.x,e.z-s.z)/.056);for(let n=0;n<=t;n++){const i=t?n/t:0;if(qf(s.x+i*(e.x-s.x),s.z+i*(e.z-s.z))===void 0)return!1}return!0}function S_(s){const e=o=>{let a=1/0,c=-1;for(let l=0;l<kl.length;l++){const u=kl[l],h=Math.hypot(u.x-o.x,u.z-o.z);h<a&&h<9&&Hh(o,u)&&(a=h,c=l)}return c},t=[P(-3.49,0,-10),P(-3.49,0,9),P(-3.49,0,5)];for(const o of[-1,1])for(const a of[1.29,3.16,5.7])for(const c of[1.25,5.78,9.1])t.push(zt(o*a,We+c));for(const o of[7.42,5.09,4.08])t.push(zt(6.088,We+o));for(const o of[-1,1])for(const a of[3.42,5.48])t.push(zt(o*4.88,We+a));let n=e(s),i=[];if(n===-1){const o=[{node:s,route:[]}],a=new Set(t);e:for(const{node:c,route:l}of o)for(const u of a){if(Math.hypot(c.x-u.x,c.z-u.z)>10||!Hh(c,u))continue;a.delete(u);const h=[...l,u];if(n=e(u),n!==-1){i=h;break e}o.push({node:u,route:h})}}return n===-1?[]:i.concat(kl.slice(0,n+1).reverse()).concat([P(-1.918,0,-5.135),P(-.267,0,-5.135)])}const w_=[{name:"青楓口",m:Gn,next:Vn-Gn,platform:bs,walkFloor:qf,nearBench:Dv,timetable:Iv,atLanding:cv,inCar:lv,returnWaypoints:S_,dockRotation:Nc,board:"board",sign:"nextStop",cue:"arrive"},{name:"水鏡",m:Vn,next:pn+Gn-Vn,platform:Ci,walkFloor:mv,nearBench:(s,e)=>Nf.find(t=>Math.hypot(s-t.x,e-t.z)<1.47),timetable:fv,atLanding:s=>s.clone().applyQuaternion(ec),inCar:s=>s.clone().applyQuaternion(ec.clone().invert()),returnWaypoints:Jl,dockRotation:ec,board:"mizuBoard",sign:"mizuNext",cue:"lakeArrive"}],Gh=s=>w_[Number(hc(s))],f0={forward:0,right:0,fast:!1},Bl=s=>be.smoothstep(s,0,1),Ol=(s,e)=>Math.atan2(Math.sin(e-s),Math.cos(e-s)),ur=.213,$a=1.638;function T_(s,e,t,n,i,r,o=ur){return(be.clamp(s,t,i)-s)**2+(be.clamp(e,n,r)-e)**2<o*o}function yd(s,e,t=!1){if(Math.abs(e)>5.866-ur||s>1.265-ur||s<-1.265+ur&&(!t||Math.abs(Math.abs(e)-5.135)>.583-ur)||T_(Math.abs(s),e,.683,-4.384,1.36,4.384))return!1;for(const n of[4.407,5.67])if(Math.hypot(Math.abs(s)-.653,Math.abs(e)-n)<ur+.046)return!1;return!0}class _c{branch=!1;bDistance=0;dir=1;reduced=!1;empty=!1;optionalGuest=!1;get rider(){return this.optionalGuest}set rider(e){this.optionalGuest=e,e||(this.cabinGuest=0)}get quiet(){return this.reduced}set quiet(e){this.reduced=e,e&&(this.cabinGuest=0)}get unmanned(){return this.empty}set unmanned(e){this.empty=e,e&&(this.cabinGuest=0)}hour=15;cabinGuest=0;get guestAtDoor(){return!this.quiet&&!this.unmanned&&this.cabinGuest>0&&this.cabinGuest<1}passenger(e){if(!this.docked||this.doors<.999||this.clock<.35)return;const t=!this.lakeside,n=this.eye.p;!this.rider||this.quiet||this.unmanned||t&&this.cabinGuest===1||!t&&this.cabinGuest===0||this.inDoor&&n.z<0||t&&!this.cabinGuest&&this.anim&&this.anim.b.x>.5&&Math.abs(this.anim.b.z-vr)<.75||t&&this.cabinGuest===0&&(!this.outside&&n.x>.5&&Math.abs(n.z-vr)<.75||Math.abs(n.z-B4)<1.07&&n.x>-3.4)||(this.cabinGuest=be.clamp(this.cabinGuest+(t?1:-1)*e/O4,0,1))}get coastEnd(){return this.branch&&this.bDistance>cn-1e-4}get seaCar(){return this.branch&&this.bDistance<1e-4}get lineName(){return this.branch?"潮風線":"青楓線"}get destination(){return this.branch?this.coastEnd?"水鏡":this.seaCar?"汐見":this.station.name:this.station.name}get label(){return this.outside?this.station.name+"駅":this.docked?this.station.name+"駅":this.lineName+" · "+this.destination+"方向"}startSea(){this.startLake(),this.travel=Vn,this.branch=!0,this.hold=!0,this.landed=!1,this.dir=1}travel=0;mode="ride";nextStop=Gn;get station(){return this.branch?(this.docked||this.phase==="closing"||this.phase==="settle"||this.phase==="opening"||this.phase==="start"?this.coastEnd:this.dir===1)?I4:Gh(Vn):Gh(this.nextStop)}get lakeside(){return this.station.m===Vn}startLake(){this.travel=Gn,this.nextStop=Vn,this.velocity=0,this.hold=!0}phase="cruise";hold=!1;clock=0;announced=!1;landed=!1;onCue=e=>{};rest;get doors(){return this.eye.doors}get docked(){return this.phase==="dwell"}get gap(){return this.branch?this.dir===1?cn-this.bDistance:this.bDistance:this.nextStop-this.travel}change(e){this.clock=0,this.phase=e,this.onCue(e)}leave(){return!this.docked||this.outside||this.inDoor||this.busy||this.guestAtDoor?!1:(this.hold=!1,this.change("closing"),!0)}velocity=di;speed=di;seconds=0;shake=.8;view=0;eye={...ms[0],p:ms[0].p.clone(),outdoors:!1,doors:0,shake:.8};targetYaw=this.eye.yaw;targetPitch=this.eye.pitch;seat=!0;step=0;stride=0;onStep=e=>{};onMessage=e=>{};motion=new Je;anim;home=[];stalled=0;returnHome(){return!this.outside||this.busy||!this.docked?!1:(this.seat&&this.stand(),this.home=this.lakeside?R4(this.anim?.b||this.eye.p,this.branch):this.station.returnWaypoints(this.anim?.b||this.eye.p),!this.home.length&&this.inDoor&&(this.home=[P(-.27,0,Math.sign(this.eye.p.z)*5.135)]),this.stalled=0,this.home.length>0)}follow(e,t){if((t.forward||t.right)&&(this.home=[]),!this.home.length)return t;const n=this.eye.p,i=this.eye.yaw;for(;this.home.length&&Math.hypot(this.home[0].x-n.x,this.home[0].z-n.z)<(this.home.length===1?.066:.164);)this.home.shift();if(!this.home.length)return this.onCue("returned"),f0;const r=this.home[0],o=r.x-n.x,a=r.z-n.z,c=Math.hypot(o,a),l=this.home[Math.min(1,this.home.length-1)];this.targetYaw+=be.clamp(Ol(this.targetYaw,Math.atan2(n.x-l.x,n.z-l.z)),-1.87*e,1.87*e),this.targetPitch+=((n.y>2?-.312:-.104)-this.targetPitch)*Math.min(1,e*4);const u=Math.max(c,this.home.length===1?.28:.036);return{right:(o*Math.cos(i)-a*Math.sin(i))/u,forward:(-o*Math.sin(i)-a*Math.cos(i))/u,fast:c>.37&&this.home.length>4}}get busy(){return!!this.anim}get outside(){return this.eye.outdoors}get inDoor(){return this.outside&&this.lakeside&&cd(this.eye.p.x-.8,this.eye.p.z)?this.eye.p.x>-11.81:this.eye.p.x<-.97&&this.eye.p.x>-1.81&&Math.abs(Math.abs(this.eye.p.z)-5.135)<.65}look(e,t){this.targetYaw+=e,this.targetPitch=be.clamp(this.targetPitch+t,-1.43,1.43)}aim(e,t){!Number.isFinite(e+t)||!e&&!t||(this.anim&&(this.anim.gaze=void 0),this.eye.yaw=this.targetYaw=this.eye.yaw+e,this.eye.pitch=this.targetPitch=be.clamp(this.eye.pitch+t,-1.43,1.43))}stopInput(){this.motion.set(0,0),this.anim&&(this.anim.gaze=void 0),this.targetYaw=this.eye.yaw,this.targetPitch=this.eye.pitch}shift(e,t,n=.81,i=28.5,r=!1){this.seat=t,this.motion.set(0,0),this.stride=0,this.anim={a:this.eye.p.clone(),b:e,t:0,len:n,from:this.eye.focal,to:i,arc:r}}preset(e){if(this.outside||this.inDoor||this.home.length)return;const t=this.branch&&this.dir<0&&e===2?{...ms[e],p:P(.057,1.51,5.38),yaw:Math.PI}:ms[e];this.view=e,this.shift(t.p.clone(),!0,.95,t.focal,!0),this.anim.gaze=[this.eye.yaw,this.eye.pitch],this.targetYaw=t.yaw,this.targetPitch=t.pitch}stand(){const e=this.eye.p;if(this.outside&&this.rest){this.shift(this.rest,!1);return}this.shift(P(be.clamp(e.x,-.325,.325),$a,be.clamp(e.z,-5.36,5.36)),!1)}get prompt(){if(this.busy)return"";if(this.home.length)return"停止带路";if(this.seat&&this.docked&&this.landed&&!this.outside)return"继续旅程";if(this.seat)return"起身";if(this.outside){const{x:i,z:r}=this.eye.p;return Math.hypot(i-this.station.timetable.x,r-this.station.timetable.z)<1.4?"查看时刻表":this.station.nearBench(i,r)?"坐在长椅上":""}if(this.mode==="ride"&&Math.abs(this.eye.p.z)>4.45){if(this.inDoor)return"";if(this.docked)return this.landed?"继续旅程":this.hold?"查看线路图":this.station.name+"下车";if(this.phase==="cruise"||this.phase==="brake")return this.hold?"查看线路图":this.station.name+"下车"}const{p:e,yaw:t,pitch:n}=this.eye;return Math.abs(e.z-1.09)<1.33&&Math.sin(t)>.52&&n>.16?"查看线路图":Math.abs(e.z)<4.44?"坐下":"查看线路图"}act(){if(this.busy)return;if(this.home.length){this.home=[];return}if(this.seat&&this.docked&&this.landed&&!this.outside&&this.prompt==="继续旅程"){this.leave();return}if(this.seat)return this.stand();if(this.outside){const r=this.eye.p;if(this.prompt==="查看时刻表")return this.onMessage("board");const o=this.station.nearBench(r.x,r.z);if(!o)return;this.rest=r.clone(),this.rest.y=(this.station.walkFloor(r.x,r.z)??this.station.platform(r.z))+$a,this.shift(P(o.x,(this.station.walkFloor(r.x,r.z)??this.station.platform(r.z))+1.185,o.z),!0);return}if(this.prompt==="继续旅程"){this.leave();return}if(this.prompt===this.station.name+"下车"){this.hold=!0,this.onCue("request");return}if(!this.prompt)return;if(this.prompt==="查看线路图")return this.onMessage("map");const{p:e,yaw:t}=this.eye,n=Math.abs(Math.sin(t))>.46?-Math.sign(Math.sin(t)):e.x>0?1:-1,i=be.clamp(Math.round(e.z/.48-.5),-9,8)*.48+.24;this.shift(P(.927*n,1.195,n>0&&this.cabinGuest>0&&Math.abs(i-vr)<.66?-3.12:i),!0)}free(e,t){if(!this.outside)return yd(e,t,this.docked)&&(e>=-1.1||Math.abs(Math.abs(t)-5.135)<(e<-1.3?.322:.302));if(this.lakeside&&(Bo(e,t)||this.docked&&e>=-11.68&&e<=-11.25&&Tl(t+25)))return!0;if(this.coastEnd&&!Qo(this.hour)&&Oo(e,t)&&!Oo(this.eye.p.x,this.eye.p.z))return!1;if(this.docked&&e>=-1.73&&e<=-1.25){const n=this.station.inCar(P(e,$a+this.station.platform(t),t));if(Math.abs(Math.abs(n.z)-5.135)<(e<-1.47?.3:.315))return!0}return this.station.walkFloor(e,t)!==void 0}transfer(){const e=this.eye.p;if(this.docked){if(this.outside&&this.lakeside&&e.x>-11.373&&e.x<-11.16&&Tl(e.z+25)){this.eye.outdoors=!1,this.cabinGuest=0,this.branch=!0,this.bDistance=0,this.dir=1,this.hold=this.landed=!0,this.home=this.home.length?[P(-.26,0,5.135)]:[],e.sub(Jo),this.onCue("toSea");return}Math.abs(e.z)>5.6||(!this.outside&&e.x<-1.387?(this.eye.outdoors=!0,this.seaCar?e.add(Jo):e.copy(this.station.atLanding(e)),this.hold=this.landed=!0,this.onCue("alight")):this.outside&&e.x>-1.372&&Tl(this.station.inCar(e).z)&&(this.eye.outdoors=!1,this.lakeside&&this.branch&&(this.branch=!1,this.bDistance=0,this.dir=1,this.landed=this.hold=!0,this.onCue("toRing")),e.copy(this.station.inCar(e)),this.onCue("board")))}}updateTrain(e){if(this.clock+=e,this.mode==="preview"){this.velocity+=(this.speed-this.velocity)*(1-Math.exp(-e*1.4)),this.travel=(this.travel+e*this.velocity/3.6)%(2*mt);return}if(this.phase==="cruise"||this.phase==="brake"){!this.announced&&this.gap<67&&(this.onCue(this.station.cue),this.announced=!0);const t=Math.sqrt(Math.max(0,2*.976*this.gap));let n=this.velocity/3.6;this.phase==="cruise"&&n>t-.01&&this.change("brake");const i=Math.min(t,this.speed/3.6);n=Math.min(t,n+be.clamp((i-n)*(1-Math.exp(-e*1.5)),-e*.97,e*.86)),this.branch?this.bDistance+=this.dir*Math.min(this.gap,n*e):this.travel+=Math.min(this.gap,n*e),this.velocity=n*3.6,this.gap<.001&&(this.branch?this.bDistance=this.dir===1?cn:0:this.travel=this.nextStop,this.velocity=0,this.change("settle"))}else if(this.phase==="settle")this.clock>.94&&this.change("opening");else if(this.phase==="opening")this.eye.doors=Bl((this.clock-.41)/1.64),this.eye.doors===1&&this.change("dwell");else if(this.docked)this.passenger(e),!this.hold&&this.clock>13&&!this.outside&&!this.inDoor&&this.leave();else if(this.phase==="closing"){if(this.inDoor||this.outside||this.guestAtDoor){this.eye.doors=1,this.hold=!0,this.change("dwell");return}this.eye.doors=1-Bl((this.clock-.7)/1.68),this.eye.doors===0&&this.change("start")}else this.phase==="start"&&this.clock>1.13&&(this.branch?(this.dir=this.coastEnd?-1:1,this.hold=!0):this.nextStop+=this.station.next,this.landed=!1,this.announced=!1,this.change("cruise"))}tick(e,t=f0,n=!0,i=!1){let r=e;for(;r>1e-8;){const o=Math.min(.011111111111111112,r);this.advance(o,t,n,i),r-=o}}advance(e,t,n,i){const r=this.eye,o=r.p;if(n&&(this.seconds+=e,this.updateTrain(e)),i)return;const a=1-Math.exp(-e*(this.anim?5:22));if(r.yaw+=Ol(r.yaw,this.targetYaw)*a,r.pitch+=(this.targetPitch-r.pitch)*a,r.shake=this.shake,this.anim){const A=this.anim;A.t+=e;const I=Bl(A.t/A.len);if(o.lerpVectors(A.a,A.b,I),A.arc){if(A.gaze){const[U,B]=A.gaze;r.yaw=U+Ol(U,this.targetYaw)*I,r.pitch=be.lerp(B,this.targetPitch,I)}const D=Math.sin(I*Math.PI);o.x*=1-D*.82,o.y+=D*.145}r.focal=be.lerp(A.from,A.to,I),I===1&&(this.anim=void 0);return}if(this.seat||!n)return;t=this.follow(e,t);const c=r.yaw,l=Math.sin(c),u=Math.cos(c),h=t.forward,f=t.right,d=(t.fast?2.54:1.48)/Math.max(1,Math.hypot(h,f)),g=(u*f-l*h)*this.motion.x+(-u*h-l*f)*this.motion.y<0,v=1-Math.exp(-e*(!f&&!h?17:g?14:10.8));this.motion.x+=((u*f-l*h)*d-this.motion.x)*v,this.motion.y+=((-u*h-l*f)*d-this.motion.y)*v;const m=o.x,p=o.z;let y=e*this.motion.x,x=e*this.motion.y;if(!this.outside)for(const A of[4.407,5.67]){const I=o.x-(o.x<0?-.653:.653),D=o.z-(o.z<0?-A:A),U=I*y+D*x,B=I*I+D*D;U<0&&(I+y)**2+(D+x)**2<(ur+.046)**2&&(y-=I*U/B,x-=D*U/B)}if(this.free(o.x+y,o.z+x))o.x+=y,o.z+=x;else{const A=this.outside&&!this.branch&&!this.lakeside?Xs(m,p):void 0,I=this.outside&&this.coastEnd?Os(m,p).angle:this.outside&&this.lakeside&&Bo(m,p)?0:this.outside&&this.lakeside&&m<-6?Ss(m,p).angle:A&&A.d>-4.6&&A.d<We+10.2&&Math.abs(A.u)<7?Hn:0,D=Math.cos(I),U=Math.sin(I),B=(O,Z)=>{const q=O*y+Z*x;if(Math.abs(q)<1e-10)return;const se=ve=>this.free(o.x+O*q*ve,o.z+Z*q*ve);let ie=1;if(!se(1)){let ve=1;ie=0;for(let j=0;j<5;j++){const J=.5*(ve+ie);se(J)?ie=J:ve=J}const fe=O*this.motion.x+Z*this.motion.y;this.motion.x-=O*fe,this.motion.y-=Z*fe}o.x+=O*q*ie,o.z+=Z*q*ie};B(D,-U),B(U,D)}const _=Math.hypot(o.x-m,o.z-p);this.home.length&&_<e*.054?(this.stalled+=e,this.stalled>.85&&(this.home=[],this.onCue("stuck"))):this.stalled=0;const E=Math.floor(this.step);this.step+=_/(t.fast?.764:.636),this.transfer();let T=this.outside&&this.lakeside&&Bo(o.x,o.z)?-.032:this.outside?this.station.walkFloor(o.x,o.z)??this.station.platform(o.z):0;if(this.docked&&this.inDoor){const A=be.smoothstep(-(o.x+(this.outside&&this.lakeside&&o.x<-10?10:0)),1.04,1.73);T=this.outside?(this.lakeside&&o.x<-10?-.032:this.station.platform(o.z))+(1-A)*.032:-A*.032}Math.floor(this.step)!==E&&this.onStep(this.outside?this.coastEnd?Oo(o.x,o.z)?"plank":o.x<-78&&o.z<66?"sand":o.x<-100?"gravel":"road":this.lakeside?[1,3].includes(Ss(o.x,o.z).id)?"plank":"stone":o.z>14&&o.z<70?"earth":"stone":"car");const C=this.outside&&!this.branch&&!this.lakeside&&o.z>55?Xs(o.x,o.z):void 0,w=C&&Math.abs(C.u)<2?be.smoothstep(C.d,-.8,.6)*(1-be.smoothstep(C.d,We-.65,We+.8)):0;this.stride+=(Math.min(1,_/e/1.42)-this.stride)*(1-Math.exp(-e*11));const M=this.stride*(.008-w*.0058)*Math.sin(this.step*2*Math.PI),S=$a+T+this.shake*M;o.y+=(S-o.y)*(1-Math.exp(-e*(17+4*w)))}}function ia(s){const e=s.j,{x:t,z:n}=e.eye.p,i=e.outside?e.coastEnd?n>98?"汐見渔港":t<-78?"汐見海岸":t<-12?"汐見街道":"汐見駅":e.lakeside?n<-12?"换乘站台":n>18?"水鏡湖":"水鏡駅":n>68?"神社":n>15?"青枫林道":"青楓口駅":e.docked?e.station.name+"駅":e.branch?e.bDistance>600?"海岸列车":"山口列车":e.travel%pn>640&&e.travel%pn<800?"富士見":e.station.name+"方向";return{line:e.lineName,place:i,season:Uc[s.season].label,time:Uo(s.calendar.hour),sky:fc[s.calendar.weather],mm:s.photo?.mm||35}}function zl(s){const e=s.j,t=s.calendar,{travel:n,branch:i,bDistance:r,dir:o,nextStop:a,seconds:c,clock:l,phase:u,velocity:h,speed:f,announced:d,hold:g,landed:v,cabinGuest:m,unmanned:p,rider:y,quiet:x,view:_,seat:E}=e,T=e.eye;return JSON.stringify({version:10,saved:Date.now(),title:ia(s),train:{travel:n,branch:i,bDistance:r,dir:o,nextStop:a,seconds:c,clock:l,phase:u,velocity:h,speed:f,announced:d,hold:g,landed:v,cabinGuest:m,unmanned:p,rider:y,quiet:x,view:_,seat:E},eye:{p:T.p.toArray(),angles:s.photo?s.lastLook:[T.yaw,T.pitch],focal:T.focal,rest:e.rest?.toArray(),out:e.outside,busy:e.busy},calendar:{...t},visit:{season:s.season,item:s.item,pending:s.phase==="dispensing"?s.item:s.pending,waiting:s.waiting||s.phase==="dispensing",fortune:s.fortune,drink:s.phase==="inspect"}})}function Tn(s){if(!s)throw Error("此存档不兼容或内容不完整，已保留原记录。")}const En=(s,e,t)=>Number.isFinite(s)&&s>=e&&s<=t,Or=(s,e)=>Number.isInteger(s)&&En(s,0,e);function Vh(s,e){Tn(e&&e.length<24e3);const t=JSON.parse(e);Tn(t?.version===10&&t.eye&&t.train&&t.calendar&&t.visit);const{train:n,eye:i,calendar:r,visit:o}=t,a=new _c,c=n.nextStop%pn;Tn(En(n.nextStop,Gn,1e8)&&Math.min(Math.abs(c-Gn),Math.abs(c-Vn))<.001),Tn(En(n.travel,Math.max(0,n.nextStop-pn),n.nextStop)&&En(n.seconds,0,1e9)&&En(n.clock,0,1e9)&&En(n.speed,19.9,35.1)&&En(n.velocity,0,35.1)),Tn(En(n.bDistance,0,cn)&&[1,-1].includes(n.dir)&&(!n.branch||Math.abs(n.travel-n.nextStop)<.002&&Math.abs(c-Vn)<.002)),Tn(["brake","cruise","opening","closing","settle","start","dwell"].includes(n.phase)),Tn(Or(n.view,3)&&En(n.cabinGuest,0,1));for(let d of[n.branch,n.quiet,n.hold,n.landed,n.announced,n.seat,i.out,i.busy,o.waiting,o.drink,r.lightning,r.quietThunder])Tn(typeof d=="boolean");Tn(Or(o.season,3)&&Or(o.fortune,3)&&Or(o.item,2)&&Or(o.pending,2)),Tn(En(r.hour,0,24)&&[0,1,10,60].includes(r.rate)&&Or(r.weather,7)&&En(r.age,0,1e9));for(const d of["wet","glass","cover","rain","fog","snow","flash"])Tn(En(r[d],0,1.00001));for(const d of[i.p,...i.rest?[i.rest]:[]])Tn(Array.isArray(d)&&d.length===3&&d.every(g=>En(g,-500,500)));Tn(Array.isArray(i.angles)&&En(i.angles[0],-1e8,1e8)&&En(i.angles[1],-1.5,1.5)&&En(i.focal,10,103));for(const d of["travel","branch","bDistance","dir","nextStop","seconds","clock","phase","velocity","speed","announced","hold","landed","cabinGuest","quiet","view","seat"])Reflect.set(a,d,n[d]);Tn(n.unmanned===void 0||typeof n.unmanned=="boolean"),a.unmanned=n.unmanned===!0,Tn(n.rider===void 0||typeof n.rider=="boolean"),a.rider=n.rider??!0,a.cabinGuest===1&&i.p[0]>.5&&Math.abs(i.p[2]-vr)<.66&&!i.out&&(a.cabinGuest=0);let l="";["brake","cruise"].includes(a.phase)?Tn(!i.out):(Tn(n.branch?Math.min(n.bDistance,cn-n.bDistance)<.001:Math.abs(n.nextStop-n.travel)<.002),a.docked||(l="车门操作已暂停，恢复至本站开门等候。"),a.phase="dwell",a.velocity=0,a.eye.doors=1,a.hold=!0,l&&(a.landed=!0)),a.eye.outdoors=i.out,a.targetYaw=a.eye.yaw=i.angles[0],a.targetPitch=a.eye.pitch=i.angles[1],a.eye.focal=i.focal,a.hour=r.hour;const u=a.eye.p.fromArray(i.p);i.rest&&(a.rest=P().fromArray(i.rest));const h=(d,g)=>a.lakeside&&Bo(d,g)?-.032:a.station.walkFloor(d,g);if(a.outside){a.landed=!0;const d=a.station.nearBench(u.x,u.z);if(a.inDoor||i.busy||!(a.seat?d&&Math.hypot(d.x-u.x,d.z-u.z)<.04&&a.rest&&h(a.rest.x,a.rest.z)!=null:h(u.x,u.z)!=null)){const g=a.lakeside&&u.z<-10;u.set(g?-14:-3.38,1.608,g?-21:0),a.seat=!1,a.rest=void 0,l="已从门区或过渡位置移到本站安全通道。"}else a.seat?u.y=h(a.rest.x,a.rest.z)+1.185:u.y=h(u.x,u.z)+1.638}else i.busy||a.inDoor||!a.seat&&!yd(u.x,u.z)||a.seat&&!(a.view===2&&u.distanceTo(P(.021,1.51,-6.71))<.02)&&!(Math.abs(u.z)<5.601&&Math.abs(u.x)<1.155&&En(u.y,.97,1.62))?(a.seat=!1,u.set(0,1.638,u.z>0?4.89:-4.89),l="已在同一辆列车内的过道恢复。"):a.seat||(u.y=1.638);a.guestAtDoor&&(a.cabinGuest=0,l+="乘客已退回站台。");const f=s.j;a.onCue=f.onCue,a.onMessage=f.onMessage,a.onStep=f.onStep,a.shake=f.shake,Object.assign(f,a);for(const d of Object.keys(s.calendar))Reflect.set(s.calendar,d,r[d]);return Object.assign(s,{season:o.season,item:o.item,waiting:o.waiting,pending:o.pending,fortune:o.fortune,photo:null,elapsed:0,spin:0,phase:o.drink?"inspect":o.waiting?"ready":"free"}),l||"已继续 "+a.lineName+" · "+ia(s).place}function Wh(s,e,t){s.setItem("natsu-maple-rail.natsu.10."+e,t)}const Bs=s=>localStorage.getItem("natsu-maple-rail.natsu.10."+s),qh=["六麦 · 冷麦茶","青空 · 玻璃瓶汽水","日向 · 柠檬苏打"],E_=[["旅の縁は 風にのる","风把新的相逢带来"],["木陰に 心を休めて","树荫下，安心歇一会儿"],["ゆっくりと 花ひらく","花开自有它的时节"],["雲の先に 道は続く","云的那一头，路还很长"]];class d0{constructor(e){this.j=e}calendar=new dc;season=0;phase="free";elapsed=0;item=0;spin=0;fortune=0;photo=null;lastLook=[0,0];get blocks(){return!!this.photo||!["free","ready","dispensing"].includes(this.phase)}get near(){const e=this.j;if(e.lakeside||!e.outside||e.busy||e.seat||e.home.length)return"";const{x:t,z:n}=e.eye.p;if(e.coastEnd)return P4(t,n)&&Qo(this.calendar.hour)?"shop":"";if(Math.hypot(t+5.071,n-3.588)<1.58)return"vend";const{u:i,d:r}=Xs(t,n);return Math.hypot(i-4.27,r-We-5.876)<1.77?"slip":Math.abs(i)<1.42&&r>We+4.31&&r<We+6.08?"pray":""}get prompt(){if(this.photo)return"";switch(this.phase){case"choose":return"确认选择";case"inspect":return"饮用";case"sip":case"paper":case"bow":return""}return this.near==="vend"?this.phase==="ready"?"取出饮料":this.phase==="dispensing"?"":"选择饮料":this.near==="shop"?this.j.unmanned?"自助取用":"向店主问好":this.near==="pray"?"摇铃参拜":this.near==="slip"?"抽一张御神签":this.j.prompt}waiting=!1;pending=0;localBottle=!1;buyBottle(e){this.phase==="shop"&&(this.localBottle=!0,this.item=e,this.spin=0,this.enter("inspect","pick"))}enter(e,t=""){this.phase=e,this.elapsed=0,this.blocks&&this.j.stopInput(),t&&this.j.onCue(t)}act(){if(!this.photo){if(this.phase==="shop"){this.buyBottle(1);return}if(this.phase==="paper"){this.dismiss();return}if(this.phase==="choose"){this.enter("dispensing","coin");return}if(this.phase==="inspect"){this.enter("sip","swallow");return}if(!this.blocks){if(this.near==="shop"){this.enter("shop","pick");return}if(this.near==="vend"){this.phase==="ready"?(this.item=this.pending,this.waiting=!1,this.spin=0,this.enter("inspect","pick")):this.phase==="free"&&this.enter("choose");return}if(this.near==="pray"||this.near==="slip"){if(this.phase==="dispensing")return;this.near==="pray"?this.enter("bow","pray"):(this.fortune=(this.fortune+1+Math.floor(Math.random()*3))%4,this.enter("paper","paper"));return}this.j.act()}}}dismiss(){["choose","shop","paper","inspect"].includes(this.phase)&&this.enter(this.waiting?"ready":"free")}choose(e){this.phase==="choose"&&e>=0&&e<3&&(this.item=e,this.act())}togglePhoto(){this.photo?(this.photo=null,this.j.eye.yaw=this.j.targetYaw=this.lastLook[0],this.j.eye.pitch=this.j.targetPitch=this.lastLook[1]):!this.blocks&&!this.j.busy&&!this.j.home.length&&(this.lastLook=[this.j.eye.yaw,this.j.eye.pitch],this.j.stopInput(),this.photo=yv())}step(e){this.phase!=="free"&&(this.elapsed+=e,this.phase==="dispensing"&&this.elapsed>=1.96&&(this.pending=this.item,this.waiting=!0,this.enter("ready")),(this.phase==="sip"&&this.elapsed>=2.1||this.phase==="bow"&&this.elapsed>=4.12)&&this.enter(this.waiting?"ready":"free"))}frame(){return{route:{s:this.j.branch?this.j.bDistance:-1,dir:this.j.dir,quiet:this.j.quiet,rider:this.j.rider,unmanned:this.j.unmanned,aboard:this.j.cabinGuest},season:this.season,air:this.calendar.frame(this.season),item:this.item,phase:this.phase,time:this.elapsed,spin:this.spin,ritual:this.waiting?1:0,fortune:this.fortune,photo:this.photo?{...this.photo}:null}}}let Md,Ii,bd=0,Sd=0,yc=!1;const wd=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Td(s){Md=s}function Vo(){window.clearTimeout(bd),Ii&&(Ii.remove(),Ii.width=Ii.height=0),Ii=void 0,yc=!1}function io(s=1080){if(typeof document>"u"||wd())return;const e=document.getElementById("surface"),t=e?.querySelector("canvas,video,img");if(!(!e||!t||!t.clientWidth||!t.animate))try{const n=Ii;t instanceof HTMLCanvasElement&&Md?.();const i=document.createElement("canvas"),r=Math.min(1.5,1500/Math.max(innerWidth,innerHeight),devicePixelRatio);i.width=Math.max(1,Math.round(innerWidth*r)),i.height=Math.max(1,Math.round(innerHeight*r));const o=i.getContext("2d",{alpha:!1});if(!o)return;const a=t.getBoundingClientRect(),c=getComputedStyle(t),l=t instanceof HTMLVideoElement?t.videoWidth:t instanceof HTMLImageElement?t.naturalWidth:t.width,u=t instanceof HTMLVideoElement?t.videoHeight:t instanceof HTMLImageElement?t.naturalHeight:t.height;if(!l||!u)return;const[h,f]=c.objectPosition.split(" ").map(g=>parseFloat(g)/100),d=Math.max(a.width/l,a.height/u);o.drawImage(t,(a.x+(a.width-l*d)*h)*r,(a.y+(a.height-u*d)*f)*r,l*d*r,u*d*r),n&&(o.globalAlpha=Number(getComputedStyle(n).opacity),o.drawImage(n,0,0,i.width,i.height)),Vo(),i.className="afterimage",i.setAttribute("aria-hidden","true"),i.style.pointerEvents="none",e.after(i),Ii=i,Sd=s,yc=!0,bd=window.setTimeout(Vo,6e3)}catch{Vo()}}function zc(){if(!Ii||!yc)return;yc=!1;const s=Ii;requestAnimationFrame(()=>{if(s!==Ii)return;const e=s.animate([{opacity:1},{opacity:.82,offset:.29},{opacity:.14,offset:.8},{opacity:0}],{duration:Sd,easing:"cubic-bezier(.32,0,.52,1)",fill:"forwards"});e.onfinish=()=>{Ii===s&&Vo()}})}let Hl=!1;function Ed(s){if(Hl)return;const e=document.querySelector("main");if(!e?.animate||wd()){location.assign(s);return}Hl=!0;const t=document.querySelector("dialog[open]"),n=[{opacity:1},{opacity:0}],i={duration:470,fill:"forwards",easing:"ease-in-out"},r=e.animate(n,i),o=t?.animate(n,{...i,duration:290});let a=!1;function c(){a||(a=!0,location.assign(s))}r.onfinish=c;const l=setTimeout(c,690);window.addEventListener("pageshow",()=>{clearTimeout(l),Hl=!1,r.cancel(),o?.cancel()},{once:!0})}function Ya(s){s.addEventListener("click",e=>{e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||(e.preventDefault(),Ed(s.href))})}const Ad=["auto","manual"],Gl=s=>s==="auto"?"自动记录":"手动存档",Wr="浏览器未能写入，请允许网站存储或释放空间后重试。";function sa(s,e){const t=document.createElement("a"),n=URL.createObjectURL(s);t.href=n,t.download=e,document.body.append(t);try{t.click()}finally{t.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}}function qs(s,e){return new Promise((t,n)=>{const i=indexedDB.open(new URLSearchParams(location.search).get("mode")==="book"?"natsu-maple-rail.natsu-samples":"natsu-maple-rail.natsu-album",1),r=()=>n(Error(Wr));i.onblocked=i.onerror=r,i.onupgradeneeded=()=>i.result.createObjectStore("prints",{keyPath:"id"}),i.onsuccess=()=>{const o=i.result;try{const a=o.transaction("prints",s),c=e(a.objectStore("prints"));a.oncomplete=()=>t(c.result),a.onabort=a.onerror=r}catch{r()}finally{o.close()}}})}async function A_(s,e){const t=await createImageBitmap(s),n=document.createElement("canvas"),i=360/Math.max(t.width,t.height);n.width=Math.round(i*t.width),n.height=Math.round(i*t.height),n.getContext("2d").drawImage(t,0,0,n.width,n.height),t.close();const r=await new Promise((a,c)=>n.toBlob(l=>l?a(l):c(),"image/jpeg",.8)),o={...e,id:Date.now(),favorite:!1,thumb:r,blob:s};return qs("readwrite",a=>a.add(o))}const Wo=s=>[s.place,s.line,s.season?.[0],s.time,s.sky,s.mm?s.mm+" mm":""].filter(Boolean).join(" · "),Qn=(s,e,t)=>{const n=document.createElement("button");return n.textContent=e,n.type="button",n.onclick=t,s.append(n),n};function iy(){const s=[],e=()=>{for(const u of s.splice(0))URL.revokeObjectURL(u)},t=(u,h,f)=>{const d=URL.createObjectURL(h),g=new Image;g.src=d,g.alt=f,s.push(d),u.append(g)},n=ee("album");let i="全部",r=0;const o=()=>{e(),n.replaceChildren();const u=document.createElement("small");u.textContent="旅の記憶　／　本机相册",n.append(u);const h=Qn(n,"返回手记",()=>n.close());h.className="exitAlbum"};function a(){o();const u=document.createElement("p");u.textContent=Wr+" 摄影时可直接下载 PNG。",n.append(u),Qn(n,"重试",c)}async function c(){n.open||n.showModal(),o();const u=++r;let h;try{h=(await qs("readonly",p=>p.getAll())).reverse()}catch{return a()}if(u!==r||!n.open)return;const f=document.createElement("h2");f.textContent="旅行相册　"+h.length,n.append(f);const d=document.createElement("select");d.setAttribute("aria-label","筛选相册");const g=new Set(["全部","收藏",...h.flatMap(p=>[p.line,p.place,p.season,p.sky])]);g.has(i)||(i="全部");for(const p of g)d.add(new Option(p,p));d.value=i,d.onchange=()=>{i=d.value,c()},n.append(d);const v=document.createElement("div");v.id="prints",n.append(v);for(const p of h){if(!["全部",p.favorite?"收藏":"",p.line,p.place,p.season,p.sky].includes(i))continue;const y=Qn(v,"",()=>l(p));t(y,p.thumb,p.place);const x=document.createElement("span");x.textContent=(p.favorite?"★ ":"")+p.place+"　"+p.time,y.append(x)}const m=document.createElement("p");m.textContent=h.length?"仅在这台设备的当前浏览器中。请及时导出留念。":"按 P 打开取景器，选择「存相册」留下第一张照片。",n.append(m),n.scrollTop=0}function l(u){o();const h=document.createElement("div");h.id="printLarge",n.append(h),t(h,u.blob,Wo(u));const f=document.createElement("p");f.textContent=Wo(u),n.append(f),Qn(n,"所有照片",c),Qn(n,u.favorite?"取消收藏":"收藏",async()=>{try{const d={...u,favorite:!u.favorite};await qs("readwrite",g=>g.put(d)),l(d)}catch{a()}}),Qn(n,"导出 PNG",()=>sa(u.blob,u.place+"-"+u.id+".png")),Qn(n,"删除",async()=>{if(confirm("确定从本机相册删除这张照片？"))try{await qs("readwrite",d=>d.delete(u.id)),c()}catch{a()}})}return n.onclose=()=>{r++,n.replaceChildren(),e()},c}function R_(s,e,t){const n=s.j,i=ee("quiet"),r=ee("rider"),o=ee("unmanned");function a(){o.checked=n.unmanned,i.checked=n.quiet,i.disabled=n.unmanned,r.disabled=n.unmanned||n.quiet,r.checked=n.rider}a(),r.onchange=o.onchange=i.onchange=()=>{io(560),n.rider=r.checked,n.quiet=i.checked,n.unmanned=o.checked,a(),X.version++};const c=document.createElement("div");c.className="records",c.innerHTML='<p>仅保存在此浏览器。清除网站数据前，请导出存档与照片。</p><div></div><p role="status"></p>';const l=c.querySelector("div"),u=c.lastElementChild;let h=!1,f=!1;try{h=!Bs("auto")||sessionStorage.getItem("natsu-maple-rail.natsu.restart")==="1",sessionStorage.removeItem("natsu-maple-rail.natsu.restart")}catch{}const d=()=>n.mode!=="preview"&&!X.film&&ee("loading").classList.contains("ready"),g=_=>{if(d())try{Wh(localStorage,_,zl(s)),f=!1,_==="manual"&&(x(),u.textContent="已保存手动存档。")}catch{u.textContent=Wr+"也可导出当前进度。",!f&&!X.menu&&(e("无法自动保存，可在手记中导出进度"),f=!0)}},v=()=>{h&&!n.busy&&n.seconds>2&&!X.menu&&g("auto")};setInterval(v,16e3),window.addEventListener("pagehide",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});const m=_=>{try{if(Vh(new d0(new _c),_),!c.isConnected||c.hidden||!confirm("用这份记录替换当前旅程？之后将更新自动进度，手动档和相册会保留。"))return;io(940);const E=Vh(s,_);X.speed=n.speed,X.view=n.view,h=!0,X.version++,a(),t(),e(E)}catch{Vo(),u.textContent="文件损坏或版本不兼容。原存档和旅程均已保留。"}},p=document.createElement("input");p.type="file",p.accept=".json,application/json",p.onchange=async()=>{const _=p.files?.[0];p.value="";try{_&&_.size<24e3?m(await _.text()):_&&(u.textContent="请选择旅行进度 JSON 文件。")}catch{u.textContent="读取失败，请重选文件。"}};const y=(_,E)=>{try{sa(new Blob([_],{type:"application/json"}),E+".json"),u.textContent="已请求下载。若未出现文件，请允许浏览器下载。"}catch{u.textContent="下载受限，请检查浏览器的下载权限。"}};function x(){l.replaceChildren();for(const _ of Ad){const E=document.createElement("section");l.append(E),E.innerHTML="<h3>"+Gl(_)+"</h3><p></p>";const T=E.querySelector("p");let C=null;try{C=Bs(_)}catch{T.textContent="当前浏览器无法读取此存档。";continue}if(C){const w=C;try{const{saved:M,title:S,version:A}=JSON.parse(C);T.textContent=A===10?[S.place,S.time,S.sky,new Date(M).toLocaleString()].filter(Boolean).join(" · "):"旧版记录，保留原件"}catch{T.textContent="无法读取，可先导出原件。"}Qn(E,"恢复",()=>m(w)),Qn(E,"导出",()=>y(w,"青楓線-"+_)),Qn(E,"删除",()=>{if(confirm("删除此浏览器的"+Gl(_)+"？此操作无法撤销。"))try{if(Bs(_)!==w)throw Error();localStorage.removeItem("natsu-maple-rail.natsu.10."+_),_==="auto"&&(h=!1),x(),u.textContent="已删除"+Gl(_)+(_==="auto"?"，本次不再自动记录。":"。")}catch{u.textContent="存档已变化或无法删除，请重新打开存档页。"}})}else T.textContent="尚无记录";_==="manual"&&Qn(E,"保存当前旅程",()=>{try{if(Bs("manual")&&!confirm("覆盖现有手动存档？旧手动档将无法恢复。"))return;g("manual")}catch{u.textContent=Wr}}),_==="auto"&&!h&&Qn(E,"启用自动记录",()=>{try{if(Bs("auto")&&!confirm("从现在起用本次旅程替换原自动进度？"))return;h=!0,g("auto"),x()}catch{u.textContent=Wr}})}l.insertAdjacentHTML("beforeend","<h3>导入与导出</h3>"),Qn(l,"导入存档",()=>p.click()),Qn(l,"导出当前进度",()=>y(zl(s),"青楓線-旅行进度"))}return ee("reset").onclick=()=>{if(confirm("从青楓線起点重新出发？将替换自动进度，保留手动存档和照片。")){try{Wh(localStorage,"auto",zl(new d0(new _c))),h=!1}catch{alert(Wr);return}try{sessionStorage.setItem("natsu-maple-rail.natsu.restart","1")}catch{}Ed("./")}},()=>(u.textContent="",x(),c)}function Xh(){try{const s=Math.max(...Ad.map(t=>{const n=Bs(t);return n&&+JSON.parse(n).saved||0}));if(!s)return"暂无记录";const e=new Date(s);return e.getMonth()+1+" 月 "+e.getDate()+" 日　"+e.toTimeString().slice(0,5)}catch{return"读取受限"}}const mr=(s,e="0 0 76 54")=>'<svg aria-hidden="true" class="etch" viewBox="'+e+'">'+s+"</svg>",jh=mr(`
  <circle cx="25" cy="25" r="23" stroke-width="1.45"/>
  <path d="M23 27 12 41m15-14 11 14M22 31h6m-9 4h12m-15 4.5h18"/>
  <path fill="currentColor" stroke="none" d="m25 30 .9-5 9 2-3.6-3.5 8.1-4.7-5.7.2 3.6-7.1-9.3 5.8.9-5.2-2 2L25 6l-2.7 8.5-2.5-2.2 1.2 5.6-9.2-6 3.6 7.1-6-.3 8.5 5-3.5 3.6 9.7-2.4z"/>
  <path d="M25 24V11m0 13-9-8m9 8 9-8" stroke="#684f2988" stroke-width=".8"/>`,"0 0 50 50"),C_=Array.from({length:12},(s,e)=>'<path transform="rotate('+e*30+' 31 23)" d="M31 6V1"/>').join(""),P_={map:mr(`
    <path fill="#426459" d="M6 12 25 4l21 9 22-8v37l-22 8-21-9-19 8Z"/>
    <path fill="#172f32" opacity=".55" d="m25 4 21 9v37l-21-9Z" stroke="none"/>
    <g opacity=".48" stroke-width=".8"><path d="m6 31 12-13 7 4 4-2 7 12 10-1 12 5 10-6M6 36l12-14 7 6 5-2 7 9 9-1 13 7 9-6M25 4v37m21-28v37"/></g>
    <path d="m12 39 9-8 12 1 6-7 12 2 12-13" stroke="#ee8442" stroke-width="2.7"/>
    <g fill="#bd4426"><circle cx="21" cy="31" r="3"/><circle cx="39" cy="25" r="3"/><circle cx="63" cy="14" r="2.6"/></g>`),sky:mr(`
    <g stroke="#efb450">${C_}<circle cx="31" cy="23" r="11.7" fill="#eba443"/></g>
    <path d="M3 41q0-9 9-9 1-9 12-8 6-1 10 5 3-10 13-9 10 0 11 10 13-2 13 11Z" fill="#ad9669"/>
    <g stroke="#f4d498" stroke-width="1"><path d="M9 41q2-9 11-6a9 9 0 0 1 17 0m0 5a10 10 0 0 1 20-1m-17 1a7 7 0 0 1 14-1m-11 1a4 4 0 0 1 8 0M60 38q1-5 6-2M4 45h59m-39 4h49M1 49h13"/></g>`),camera:mr(`
    <rect x="7" y="12" width="61" height="35" rx="4" fill="#102224"/>
    <path fill="#e6c48b" d="M8 15q0-3 3-3h54q3 0 3 3v6H8ZM13 8h12v4H13zm39-2h10v6H52zM8 43h59v2H8z"/>
    <path d="M10 26h12m-12 3h12m-12 3h12m-12 3h12m-12 3h12m30-12h13m-13 3h13m-13 3h13m-13 3h13m-13 3h13" stroke-width=".6" opacity=".55"/>
    <path stroke="#213e40" stroke-width="3" d="M54 16h9m-49 0h4"/>
    <circle cx="37" cy="30" r="16" fill="#223232"/><circle cx="37" cy="30" r="12.7" stroke-width="2.3"/>
    <circle cx="37" cy="30" r="8" fill="#102224" stroke="#c19451"/><path d="M32 30q0-5 5-5"/><circle cx="25" cy="17" r="2.1" fill="#c7462a" stroke="none"/>`),photo:mr(`
    <g transform="rotate(14 42 30)"><path fill="#d8bd8a" d="M24 10h46v35H24z"/><path fill="#5f8780" d="M27 13h40v27H27z"/></g>
    <g transform="rotate(-11 32 28)"><path fill="#f2d6a4" d="M7 6h48v38H7z"/><path fill="#6d938c" d="M10 9h42v30H10Z"/>
    <circle fill="#ecaa63" stroke="none" cx="19" cy="18" r="4"/><path stroke="none" fill="#254b4a" d="M10 32 34 13l18 16v10H10z"/><path fill="#ffedc7" stroke="none" d="m22 23 12-10 11 10-8-3-2 3-2-5-2 4-2-2Z"/>
    <path stroke-width=".7" d="M11 31h40m-36 3h18m4 0h7m-26 2h29"/></g>`)},L_=mr(`
  <g fill="#101f26" stroke="none">
    <path d="M6 35h88v4H6zM20 9h18V5H20zM61 9h15V5H61z"/>
    <circle cx="17" cy="38" r="4"/><circle cx="25" cy="38" r="4"/><circle cx="77" cy="38" r="4"/><circle cx="85" cy="38" r="4"/>
  </g>
  <rect x="2" y="8" rx="6" width="96" height="27" fill="#ffebbd" stroke="#38291d"/>
  <path stroke="none" fill="var(--paint,#dc5128)" d="M2 23h96v8q0 4-6 4H7q-5 0-5-4Z"/>
  <path stroke="#744424" d="M2 12h96M2 26h96" stroke-width="1.5"/>
  ${Array.from({length:9},(s,e)=>'<rect x="'+(5+e*10.2)+'" y="14" rx="1.1" width="7.8" height="8.6" stroke="none" fill="#152f35"/>').join("")}
  <path d="M14 12v21h10V12m51 0v21h10V12" stroke="#684537" stroke-width="1"/>
  <circle cx="94" cy="29" r="2" fill="#fffbd2"/><circle cx="6" cy="29" r="1.5" fill="#ef4030" stroke="none"/>`,"0 0 100 42"),D_=mr(`
  <g stroke="none" fill="currentColor">
    <path d="M3 23q5-5 18-4Q24 5 40 11 53 0 67 15q12-4 15 5h28l-6 3Z"/>
    <path d="M35 28h50l27-1-5 3H45zM12 33h52l-4 2H8z"/>
    <path opacity=".7" d="M152 14q6-3 17-3 5-8 11-4 4-6 12-5 8 1 10 6 13-3 18 5Zm16 4h37l-5 2h-38z"/>
  </g>
  <path d="M37 20q4-12 15-6m-7 7q3-5 9-3m20 2q-5-4-11 0" stroke="#74583d" stroke-width=".75"/>`,"0 0 225 39");function I_(s){if(s.branch)return Math.max(0,Math.min(1,s.bDistance/cn));const e=qn(s.travel,pn);return s.mode==="preview"?.28*(1-e/(2*mt)):e>=Gn&&e<=Vn?(e-Gn)/(Vn-Gn):qn(Gn-e,pn)/(pn-Vn+Gn)}const N_=s=>s?["水鏡","汐見"]:["青楓口","水鏡"];function $h(s,e=!1){const t=(n,i)=>{const r=e?"span":"button",o=e?"":'data-station="'+n+'" aria-label="查看'+n+'附近的照片" title="查看'+n+'附近的照片"';return"<"+r+' class="pin pin'+i+'" '+o+"><b>"+n+"</b></"+r+">"};return`<div class="panorama ${s?"sea":"grove"}">
    <div class="behind"><i class="disk"></i><span class="calligraphy">${D_}</span></div>
    <div class="vista" aria-hidden="true">
      <div class="distance"></div><div class="foreground"></div>
      <i class="course"></i><span class="trolley">${L_}</span>
      <span class="petals">${"<i></i>".repeat(7)}</span>
    </div>
    ${N_(s).map(t).join("")}
  </div>`}function U_(s){return/汐見|渔港|海岸|海边/.test(s)?"汐見":/水鏡|湖|富士|换乘|山口列车/.test(s)?"水鏡":/青楓|青枫|神社|参道|林道/.test(s)?"青楓口":""}const p0={save:(s=!1)=>{}};function F_(s,e,t,n){const i=ee("pausePoint"),r=ee("finder"),o=ee("scene"),a=ee("negative");let c="",l=!1,u=!1;const h=x=>ee(x);ee("keepPhoto").onclick=()=>{s.photo&&(t(),Z0.view())};const f=()=>{s.photo&&(t(),p0.save())},d=()=>{Go(),s.blocks&&(o.classList.contains("special")||(l=!!document.pointerLockElement),e.release()),o.classList.toggle("special",s.blocks),o.classList.toggle("finding",!!s.photo),r.hidden=!s.photo,i.hidden=!s.blocks||!!s.photo,X.version++,!s.blocks&&l&&(l=!1,u&&document.hasFocus()?e.request():n("单击画面继续自由转头")),s.blocks||(u=!1)},g=(x,_,E=!1)=>{const T=document.createElement("button");T.type="button",T.innerHTML=x,E&&(T.className="accept"),T.onclick=()=>{_(),m()},i.append(T)};function v(){const x=s.photo;if(!x)return;x.mm=+h("focal").value,x.ratio=+h("compose").value;const _=(E,T,C)=>{const w=ee(E),M=T(+w.value);return w.nextElementSibling.textContent=C(M),M};x.focus=_("focusDist",E=>10**E,E=>E>200?"∞":E.toFixed(E<10?1:0)+" m"),x.blur=_("bokeh",E=>E,E=>Math.round(E*100)+"%"),x.ev=_("ev",E=>E,E=>(E>0?"+":"")+E.toFixed(1)+" EV"),X.version++}function m(){const x=s.photo?"photo":s.phase;if(x!==c){if(c=x,d(),i.replaceChildren(),s.photo){v(),a.hasAttribute("data-keep")||(a.textContent="");return}if(s.phase==="choose")i.innerHTML="<p><small>つめたい</small>选一瓶饮料</p>",qh.forEach((_,E)=>g("<b>"+(E+1)+"</b>"+_,()=>s.choose(E))),g("取消",()=>s.dismiss());else if(s.phase==="shop")i.innerHTML=s.j.unmanned?"<small>汐見商店　／　セルフサービス</small><p>自助取用，选一件喜欢的吧。</p>":"<small>汐見商店　／　いらっしゃいませ</small><p>欢迎，喝点凉的再走吧。</p>",g("1　玻璃瓶汽水",()=>s.buyBottle(1),!0),g("2　柠檬苏打",()=>s.buyBottle(2)),g("改天再来",()=>s.dismiss());else if(s.phase==="inspect"){i.innerHTML="<p>"+qh[s.item]+'</p><input aria-label="转动瓶身" type="range" min="-3.14" max="3.14" step=".01" value="0">';const _=i.querySelector("input");_.oninput=()=>{s.spin=+_.value,X.version++},g("E　饮用",()=>s.act(),!0)}else if(s.phase==="paper"){const[_,E]=E_[s.fortune];i.innerHTML="<p><small>"+_+"</small>"+E+"</p>",g("E　收起",()=>s.act())}else i.childElementCount===0&&(i.hidden=!0)}}function p(){X.menu||X.film||(t(),!s.photo&&!s.blocks&&(u=!1),s.togglePhoto(),m(),!s.photo&&s.j.home.length&&n("请先按 E 停止带路"))}function y(x){if(s.photo&&x.code==="Enter"&&(x.ctrlKey||x.metaKey)){!X.menu&&!x.repeat&&p0.save(!0),x.preventDefault(),x.stopImmediatePropagation();return}if(!(x.altKey||x.ctrlKey||x.metaKey||X.menu||X.film)&&!(!s.blocks&&x.code!=="KeyP")&&(x.stopImmediatePropagation(),!(x.key==="Tab"||x.target instanceof HTMLSelectElement&&x.key==="Escape"))){if(s.phase==="inspect"&&["ArrowLeft","ArrowRight"].includes(x.key)){x.preventDefault(),s.spin+=x.key==="ArrowLeft"?-.17:.17,X.version++;return}if(x.code==="KeyP"||x.key==="Escape"||x.code==="KeyE"||x.key==="Enter"&&s.photo){if(x.key==="Enter"&&(x.target instanceof HTMLButtonElement||x.target instanceof HTMLSelectElement)||(x.preventDefault(),x.repeat))return;s.photo?x.key==="Enter"?f():x.code!=="KeyE"&&(x.key==="Escape"&&(u=!1),p()):x.code==="KeyP"?s.blocks||p():x.key==="Escape"?s.dismiss():x.code==="KeyE"&&s.act(),m()}else s.phase==="shop"&&/^[12]$/.test(x.key)&&!x.repeat?(x.preventDefault(),s.buyBottle(+x.key),m()):s.phase==="choose"&&/^[123]$/.test(x.key)&&!x.repeat&&(x.preventDefault(),s.choose(+x.key-1),m())}}window.addEventListener("keydown",y,!0);for(const x of["focal","compose","focusDist","bokeh","ev"])ee(x).oninput=v;return ee("focusSettings").onclick=()=>{ee("photoDials").hidden=!ee("photoDials").hidden},ee("snap").onclick=f,ee("closeCamera").onclick=p,{camera:p,update:m}}let Yh=0;function sc(s){ee("negative").textContent=s,window.clearTimeout(Yh),s&&(Yh=window.setTimeout(()=>ee("negative").textContent="",2400))}const m0=new Set;let Vl="全部";const Z0={view:s=>{}};async function k_(s,e,t,n=!1){const i=ee("negative");let r,o=!1;function a(){sc(""),i.toggleAttribute("data-keep",!r),i.textContent=r?"已存入本机相册":"未存入相册 · 请允许存储或释放空间";const l=(u,h)=>{const f=document.createElement("button");f.textContent=u,f.onclick=h,i.append(f)};if(r?l("查看",()=>Z0.view(r)):(l("重试",c),l("放弃",()=>{!o&&confirm("照片尚未保存，放弃这张照片吗？")&&(i.removeAttribute("data-keep"),i.replaceChildren())})),l("导出 PNG",()=>{try{sa(s,t)}catch{i.prepend("下载受限。")}}),r){let u=function(){if(i.firstElementChild===h){if(i.matches(":hover,:focus-within")){window.setTimeout(u,2e3);return}i.replaceChildren()}};const h=i.firstElementChild;window.setTimeout(u,7800)}}async function c(){if(!(o||r)){o=!0;try{r=Number(await A_(s,e)),m0.add(r)}catch{}finally{o=!1}a()}}if(n)try{sa(s,t)}catch{}await c()}function Wl(s,e,t=!1,n,i){let r=i?i+"沿线":t?"全部":Vl;const o=document.createElement("div");o.innerHTML='<div class="filters"><select aria-label="筛选相册"></select><button aria-pressed="false">本次拍摄</button></div><div class="gridShots"></div><p role="status">正在打开相册…</p>';const a=o.querySelector("select"),c=o.querySelector("button"),l=o.querySelector(".gridShots"),u=o.querySelector("p"),h=new Set;let f=!1;const d=[2,5,13,10,16,17],g=["富士見","雨中参道","汐見的海","水鏡晚霞","海岸街道","夜雨渔港"],v=()=>{for(const T of h)URL.revokeObjectURL(T);h.clear()},m=T=>{const C=URL.createObjectURL(T);return h.add(C),C};let p=[];const y="相册读取失败，请允许网站存储后重新打开。";function x(T,C){const w=document.createElement("div"),M=new Image;M.alt=Wo(T),M.src=t?ea(T.id):m(T.blob),w.className="bigShot";const S=document.createElement("p");S.textContent=Wo(T),w.append(M,S);const A=document.createElement("button");w.append(A);const I=()=>{A.setAttribute("aria-pressed",String(T.favorite)),A.innerHTML=St("heart")+(T.favorite?"取消收藏":"收藏"),C&&C.classList.toggle("loved",T.favorite)};if(I(),A.onclick=async()=>{A.disabled=!0;try{const D=!T.favorite;t||await qs("readwrite",U=>U.put({...T,favorite:D})),T.favorite=D,I()}catch{S.textContent="收藏失败。请允许网站存储或释放空间。"}A.disabled=!1},!t){const D=document.createElement("button");D.textContent="删除照片",D.onclick=async()=>{if(!(A.disabled||!confirm("从本机相册永久删除这张照片？"))){D.disabled=A.disabled=!0;try{if(await qs("readwrite",B=>B.delete(T.id)),m0.delete(T.id),f)return;p=p.filter(B=>B.id!==T.id);const U=document.querySelector(".counter");U&&(U.textContent=p.length+" 张"),w.isConnected&&!w.hidden&&ee("upPage").click(),_()}catch{D.disabled=A.disabled=!1,S.textContent="未能删除照片，原片仍在相册中。"}}},w.append(D)}s("相片",w,t?"返回相册":"导出 PNG",()=>{if(t){ee("upPage").click();return}try{sa(T.blob,"青楓線-"+T.id+".png"),S.textContent=Wo(T)+"　若未下载，请检查下载权限。"}catch{S.textContent="下载受限，请允许本站下载后重试。"}},()=>{t||(URL.revokeObjectURL(M.src),h.delete(M.src)),!f&&r==="收藏"&&!T.favorite&&_()})}function _(){v(),l.replaceChildren(),a.value=r==="本次拍摄"?"全部":r,c.setAttribute("aria-pressed",String(r==="本次拍摄"));for(const T of p){if(!["全部",T.favorite?"收藏":"",m0.has(T.id)?"本次拍摄":"",U_(T.place||"")+"沿线",T.place,T.line,T.season,T.sky].includes(r))continue;const C=document.createElement("button"),w=new Image,M=document.createElement("span");C.classList.toggle("loved",T.favorite),w.loading="lazy",w.src=t?ea(T.id):m(T.thumb||T.blob),w.alt="",M.textContent=[T.place,T.time].filter(Boolean).join("　")||"照片",C.append(w,M),C.insertAdjacentHTML("beforeend",St("heart")),C.onclick=()=>x(T,C),l.append(C)}u.textContent=t?"沿线原片试样，收藏只在当前页面有效。":p.length?l.childElementCount?"仅保存在此浏览器，记得导出喜欢的照片。":"这里还没有照片。":X.film?"本机还没有保存照片。进入实时三维后，可以在旅途中按 P 拍照。":"相册里还是空的。按 P 取景，留下沿途的第一张照片。"}s(t&&X.film?"沿线原片":"旅行相册",o,t||X.film?"返回":ee("finder").hidden?"去摄影":"回到取景器",t||X.film?()=>ee("upPage").click():e,()=>{f=!0,v(),p=[]});async function E(){try{if(p=t?d.map((w,M)=>({place:g[M],id:w,favorite:M===0||M===3})):(await qs("readonly",w=>w.getAll())).reverse(),f)return;const T=new Set(["全部","收藏","青楓口沿线","水鏡沿线","汐見沿线",...p.flatMap(w=>[w.line,w.place,w.season,w.sky].filter(Boolean))]);for(const w of T)a.add(new Option(w,w));!T.has(r)&&r!=="本次拍摄"&&(r="全部"),n&&(r="全部"),a.onchange=()=>{Vl=r=a.value,_()},c.onclick=()=>{Vl=r=r==="本次拍摄"?"全部":"本次拍摄",_()},(t||X.film)&&(c.hidden=!0),_();const C=p.findIndex(w=>w.id===n);C>=0&&!o.hidden&&x(p[C],l.children[C])}catch{u.textContent=y}}E()}function B_(s){const e=["mist","summer","rain","glow","snow"].indexOf(new URLSearchParams(location.search).get("sky")||"");e>=0&&(s.season=s.calendar.preset(e))}function O_(s){const e=Object.assign(new dc,s.calendar);let t=s.season;const n=document.createElement("div");n.className="forecast";const i=(c,l)=>`<select id="${c}">${l.map((u,h)=>`<option value="${h}">${u}</option>`).join("")}</select>`;n.innerHTML=`<div class="skies">${bv.map((c,l)=>`<button data-sky="${l}"><img src="${ea([7,0,3,16,6][l])}" alt=""><span>${c}</span></button>`).join("")}<button id="custom">自定义</button></div>
 <h3>当地时间 <output id="timeOut"></output></h3>
 <input aria-label="当地时间" id="localTime" min="0" max="1439" type="range">
 <div class="hourSet">${Mv.map((c,l)=>`<button data-at="${l}">${c}</button>`).join("")}</div>
 <label>沿线四季${i("season",Uc.map(c=>c.label))}</label>
 <label>天气${i("forecast",fc)}</label>
 <label>时间流速${i("clockRate",["固定","实时","10 倍","60 倍"])}</label>
 <label>闪电<input type="checkbox" id="bolt"></label><label>轻声雷鸣<input type="checkbox" id="soft"></label>
 <button class="flat" id="restoreSummer">恢复夏日</button><p>应用后生效。返回或关闭可放弃更改。</p>`;const r=c=>n.querySelector("#"+c);function o(){r("clockRate").value=String([0,1,10,60].indexOf(e.rate)),r("localTime").value=String(Math.floor(e.hour*60+1e-5)),r("forecast").value=String(e.weather),r("season").value=String(t),r("bolt").checked=e.lightning,r("soft").checked=e.quietThunder,r("timeOut").textContent=Uo(e.hour)+"　"+fc[e.weather];let c=!1;n.querySelectorAll("[data-sky]").forEach((l,u)=>{const h=new dc,f=h.preset(u)===t&&e.weather===h.weather&&Uo(e.hour)===Uo(h.hour)&&!e.rate;l.setAttribute("aria-pressed",String(f)),c||=f}),r("custom").setAttribute("aria-pressed",String(!c))}const a=c=>{t=e.preset(c),o()};return n.querySelectorAll("[data-sky]").forEach((c,l)=>c.onclick=()=>a(l)),n.querySelectorAll("[data-at]").forEach((c,l)=>c.onclick=()=>{e.hour=Hs(t)[l],o()}),r("custom").onclick=()=>{r("localTime").focus(),r("localTime").scrollIntoView({block:"center"})},r("restoreSummer").onclick=()=>a(1),r("season").onchange=()=>{t=+r("season").value,o()},r("clockRate").onchange=()=>{e.rate=[0,1,10,60][+r("clockRate").value],o()},r("localTime").oninput=()=>{e.hour=+r("localTime").value/60,o()},r("forecast").onchange=()=>{const c=+r("forecast").value,l=e.wet,u=e.glass;e.set(c,t,!0),c!==7&&(e.wet=Math.max(e.wet*.52,l),e.glass=Math.max(e.glass*.37,u)),o()},r("bolt").onchange=()=>{e.lightning=r("bolt").checked,e.lightning||(e.flash=0)},r("soft").onchange=()=>e.quietThunder=r("soft").checked,o(),{panel:n,apply:()=>{s.season=t,Object.assign(s.calendar,e),X.version++}}}const ks=s=>Math.max(-1,Math.min(s,1)),z_=["summer","spring","autumn","winter"];function H_(s,e,t){const n=s.j,i=ee("scene"),r=ee("case"),o=ee("menu"),a=ee("dockRoute"),c=ee("tripMix"),l=ee("guide"),u=ee("dockAction"),h=ee("drift"),f=matchMedia("(prefers-reduced-motion: reduce)");let d=!1,g=!1,v=0,m=0,p=!1,y=!1,x=-1,_="",E="",T="",C=null,w=n.eye.yaw,M=n.eye.pitch,S=0,A=0,I=0,D=-1e5;const U=()=>o.open&&r.classList.contains("homePage")&&d,B=(te,Ue,k)=>te.style.setProperty("--"+Ue,k);function O(){g=d&&h.checked&&!f.matches,i.classList.toggle("still",!g),h.disabled=f.matches,g||(v=m=S=A=0,Z())}h.checked=!0;try{h.checked=localStorage.getItem("natsu-maple-rail.railFloat")!=="0"}catch{}h.onchange=()=>{try{localStorage.setItem("natsu-maple-rail.railFloat",h.checked?"1":"0")}catch{}O()},f.addEventListener("change",O);function Z(){if(I=0,y&&g)return;const te=ks(v*.72+S),Ue=ks(m*.7+A);B(i,"look-x",te.toFixed(3)),B(i,"look-y",Ue.toFixed(3))}function q(){I||(I=requestAnimationFrame(Z))}function se(te,Ue){g&&(v=ks(2*te/innerWidth-1),m=ks(2*Ue/innerHeight-1),q())}window.addEventListener("pointermove",te=>{!d||y||document.pointerLockElement||te.pointerType==="touch"||o.open&&!U()||se(te.clientX,te.clientY)},{passive:!0}),window.addEventListener("pointerdown",te=>{d&&(y=!!te.target.closest("#case, #controls"))},!0);function ie(){y=!1,C=null,o.classList.remove("panning")}for(const te of["blur","pointerup","pointercancel"])window.addEventListener(te,ie);o.addEventListener("pointerdown",te=>{te.target!==o||!U()||te.button!==0||C||(te.preventDefault(),C={id:te.pointerId,x:te.clientX,y:te.clientY,moved:!1},o.setPointerCapture(te.pointerId))}),o.addEventListener("pointermove",te=>{if(!C||C.id!==te.pointerId||!U())return;const Ue=te.clientX-C.x,k=te.clientY-C.y;if(!C.moved&&Math.hypot(Ue,k)<5)return;C.moved=!0,o.classList.add("panning"),C.x=te.clientX,C.y=te.clientY;const N=X.sensitivity*1.27/Math.max(520,Math.min(innerWidth,innerHeight*1.7));X.film?(X.yaw=.55*ks((X.yaw+Ue*N)/.55),X.pitch=.31*ks((X.pitch+k*N)/.31)):e||sn.look(Ue*N,k*N*(X.invert&&te.pointerType==="mouse"?-1:1)),se(te.clientX,te.clientY),X.version++}),o.addEventListener("pointerup",te=>{C?.id===te.pointerId&&!C.moved&&U()&&t.close(),ie()}),o.addEventListener("lostpointercapture",te=>{C?.id===te.pointerId&&ie()});const ve=l.innerHTML;ee("crest").innerHTML=jh,ee("bookmarks").innerHTML=St("mark"),a.onclick=()=>{X.film||sn.activate(),t.open("map")};function fe(te){d=te,i.classList.toggle("spatial",te),ee("floatLabel").hidden=!te,O(),l.innerHTML=te?jh+"<b>乘车手记</b>"+St("next"):ve,te||(a.hidden=u.hidden=c.hidden=!0,X.liveGuide=!1),_=E="",Se()}function j(){const te=document.createElement("div");te.className="home glassHome";const Ue=(k,N,K,he)=>'<button data-page="'+k+'" aria-label="'+he+'" title="'+he+'">'+P_[N]+"<span>"+K+"</span></button>";te.innerHTML=$h(n.branch)+'<div class="interchange"><button class="toLine" data-page="transfer">'+St("turn")+"<span>换乘"+(n.branch?"青楓線":"潮風線")+"</span>"+St("next")+'</button><button class="way"></button></div><div class="engraved">'+Ue("map","map","线路","线路与换乘")+(X.film?Ue("films","sky","影片","观景影片"):Ue("sky","sky","时令","时令与天气"))+(X.film||e?Ue("prints","camera","原片","沿线原片"):Ue("shutter","camera","摄影","旅行摄影"))+Ue("photos","photo","相册","旅行相册")+"</div>";for(const k of te.querySelectorAll("[data-station]"))k.onclick=()=>t.album(k.dataset.station);return te}function J(){return X.film?U()?"replay":"film":n.mode==="preview"?"preview":n.outside?n.home.length?"cancel":"return":n.inDoor||n.guestAtDoor||n.busy&&n.docked?"wait":n.docked&&(n.hold||n.landed)?"depart":t.canReserve()?n.hold?"booked":"book":"transit"}function oe(){switch(!X.film&&!e&&sn.activate(),J()){case"book":case"booked":t.reserve();break;case"cancel":case"return":t.returnTrip();break;case"depart":t.leave();break;case"replay":{const te=ee("surface").querySelector("video");te?.readyState&&(te.currentTime>.15&&(io(745),te.addEventListener("seeked",zc,{once:!0})),te.currentTime=0),X.play||ee("play").click(),t.close();break}case"film":case"preview":o.open?t.page("journeys"):t.open("journeys");break}Se(),hn()}function $(te,Ue){const k=n.station.name,N=Ue==="booked"||Ue==="book",he={book:k+"下车",booked:k+"下车",return:"返回列车",cancel:"取消带路",depart:"关门发车",wait:n.busy?"请稍候":"请让出门区",transit:"即将发车",preview:"选择旅程",film:"观景影片",replay:"从头播放"}[Ue],ye=N?(n.hold?"已预约 · 点击取消在":"预约在")+k+"下车":he;te.onclick=oe,te.setAttribute("title",ye),te.setAttribute("aria-label",ye),te.classList.toggle("lit",Ue==="booked"),te.toggleAttribute("disabled",Ue==="wait"||Ue==="transit"),N?(te.setAttribute("role","switch"),te.setAttribute("aria-checked",String(n.hold))):(te.removeAttribute("role"),te.removeAttribute("aria-checked")),te.innerHTML="<b>"+(N?"<i></i>":"")+he+"</b>"}c.innerHTML=`<button class="mPlay"></button>
    <button class="mSpeed" aria-expanded="false" aria-label="调整列车巡航速度" title="调整巡航速度"></button>
    <button class="mSound"></button>
    <button class="volumeHandle" aria-label="调整主音量" aria-expanded="false">音量</button>
    <div class="volumeWell"><input class="mRange" type="range" aria-label="主音量" min="0" max="100"></div>
    <div class="speedLine" hidden><span>巡航速度</span><input aria-label="巡航速度" type="range" min="20" max="35" step=".1"><output></output></div>`;const Q=c.querySelector(".mPlay"),ge=c.querySelector(".mSpeed"),xe=c.querySelector(".mSound"),Te=c.querySelector(".mRange"),Ne=c.querySelector(".speedLine"),Ke=Ne.querySelector("input"),V=c.querySelector(".volumeWell"),rt=c.querySelector(".volumeHandle");function Xe(te){te&&Ge(!1),V.classList.toggle("extended",te),rt.setAttribute("aria-expanded",String(te)),te&&Te.focus({preventScroll:!0})}rt.onclick=()=>Xe(!V.classList.contains("extended"));function Ge(te){te&&Xe(!1),Ne.hidden=!te,ge.setAttribute("aria-expanded",String(te)),te&&Ke.focus({preventScroll:!0})}Q.onclick=()=>{ee("play").click(),ot()},xe.onclick=()=>{__(),ot()},Te.oninput=()=>{xr(+Te.value),ot()},ge.onclick=()=>Ge(Ne.hidden),Ke.oninput=()=>{X.speed=+Ke.value,ot()},o.addEventListener("pointerdown",te=>{!Ne.hidden&&!c.contains(te.target)&&Ge(!1),!V.contains(te.target)&&!rt.contains(te.target)&&Xe(!1)}),c.addEventListener("keydown",te=>{te.key==="Escape"&&V.classList.contains("extended")&&(te.preventDefault(),te.stopImmediatePropagation(),Xe(!1),rt.focus()),te.key==="Escape"&&!Ne.hidden&&(te.preventDefault(),te.stopPropagation(),Ge(!1),ge.focus())});let Fe="";function ot(){const te=[X.speed,X.vol,X.play,n.docked,n.outside].join("|");if(te===Fe)return;Fe=te,Q.innerHTML=Ui(X.play?"pause":"play"),Q.title=Q.ariaLabel=X.play?"暂停":"播放",xe.innerHTML=Ui(X.vol?"audio":"mute"),xe.title=xe.ariaLabel=X.vol?"静音":"取消静音",Te.value=String(X.vol),Te.style.setProperty("--fill",X.vol+"%"),Ke.value=String(X.speed);const Ue=X.speed.toFixed(1);ge.innerHTML=Ue+" <small>km/h</small>",Ne.querySelector("output").value=Ue+" km/h",U()&&!e&&(ee("resume").textContent=n.outside?"继续散步":"收起手记")}function ce(te){x=-1,ie(),Ge(!1),Xe(!1),c.hidden=!d||!te||e,r.classList.toggle("glassTop",d&&te),_=Fe="",Se()}function Se(){if(!d)return;const te=U(),Ue=n.branch,k=Ue?"sea":"grove";X.liveGuide=te&&!e&&!s.blocks&&(!n.docked||n.hold||n.outside)&&!n.home.length&&!n.busy,T!==k&&(T=k,a.innerHTML=$h(Ue,!0),x=-1),a.hidden=u.hidden=e;const N=J(),K=k+N+String(n.station.name)+n.dir;if(E!==K&&(E=K,$(u,X.film?"film":N)),te){const Ve=r.querySelector(".glassHome .way");if(Ve&&_!==K){_=K;const Ee=r.querySelector(".toLine"),$e=n.branch&&n.dir>0;Ee.dataset.page=$e?"stroll":"transfer",Ee.querySelector("span").textContent=$e?"汐見散步指南":n.branch?"换乘青楓線":"换乘潮風線",$(Ve,N)}ot()}if(!(te||i.classList.contains("awake")||e))return;const ye=performance.now();if(x<0||n.docked||ye-D>65){const Ve=X.film?X.filmProgress:I_(n);if(Ve!==x){const Ee=(te?r:a).querySelector(".trolley");Ee&&B(Ee,"location",(16+68*Ve).toFixed(3)+"%"),x=Ve}D=ye}const pe=s.calendar,et=Hs(s.season),Le=pe.hour<et[0]-.4||pe.hour>et[4],tt=pe.hour>=et[3]-.8&&!Le,nt=pe.snow>.1?"snow":pe.rain>.1?"rain":pe.fog>.2?"fog":pe.cover>.45?"cloudy":"sun",Ae=i.dataset,De=(Ve,Ee)=>{Ae[Ve]!==Ee&&(Ae[Ve]=Ee)};De("season",z_[s.season]),De("air",nt),De("sun",Le?"night":tt?"low":"day");const Ze=!n.branch&&n.travel%pn>528&&n.travel%pn<576;if(i.classList.toggle("subdued",Ze||Le),i.classList.toggle("paused",!X.play||!!document.hidden),i.classList.toggle("inStation",n.docked),g&&!y&&(te||!o.open)){const Ve=X.film?X.yaw:n.eye.yaw,Ee=X.film?X.pitch:n.eye.pitch,$e=Math.atan2(Math.sin(Ve-w),Math.cos(Ve-w)),Y=Ee-M;(Math.abs($e)+Math.abs(Y)>5e-4||p)&&(S=ks(S*.37-$e*5),A=ks(A*.37+Y*5),p=Math.abs(S)+Math.abs(A)>.004,p||(S=A=0),q()),w=Ve,M=Ee}}return{update:Se,build:j,page:ce,setStyle:fe,get enabled(){return d}}}const rc=new URLSearchParams(location.search),Jt=rc.get("mode")==="paper"||document.documentElement.hasAttribute("data-sample"),Zh={glass:"浮光玻璃",washi:"山间和纸",indigo:"靛蓝织布",walnut:"胡桃木"},ql=["夏","春","秋","冬"],Xl={青楓口:"Aokaedeguchi",水鏡:"Mizukagami",汐見:"Shiomi"},bi=(s,e="")=>{const t=document.createElement("div");return t.className=e,t.innerHTML=s,t},zr=(s,e)=>{const t=document.createElement("button");return t.innerHTML=s,t.onclick=e,t},Za=(s,e,t,n)=>`<button class="entry" data-page="${s}">${St(e)}<span>${t}</span><small>${n}</small>${St("next")}</button>`;function G_(s,e,t,n){const i=s.j,r=ee("menu"),o=ee("case"),a=ee("pages"),c=ee("prefs"),l=ee("scene"),u=[],h=()=>ql[s.season]+" · "+fc[s.calendar.weather],f=()=>Uo(s.calendar.hour),d=()=>i.lineName,g=()=>i.station.name,v=()=>i.branch&&i.dir<0?"右":"左",m=()=>i.branch?"青楓線":"潮風線",p=()=>i.branch?i.lakeside?"汐見":"水鏡":i.lakeside?"青楓口":"水鏡",y={cruise:"下一站",brake:"正在进站",settle:"已停稳",opening:"正在开门",dwell:"车门已开",closing:"正在关门",start:"即将发车"},x=()=>i.mode==="preview",_=()=>i.branch?"返回青楓線，沿有顶通道走到 ① 站台。直走前往湖畔。":"去汐見，出站房右转，沿有顶通道到 ② 潮風線。直走前往湖畔。";B_(s);let E=rc.get("finish")||"";if(!E&&!Jt)try{E=localStorage.getItem("natsu-maple-rail.railStock11")||""}catch{}const T=Object.keys(Zh).filter(ce=>!Jt||ce!=="glass"||E==="glass"),C=ce=>`<i class="swatch ${ce}"></i>${Zh[ce]}`,w=T.map(ce=>`<button data-stock="${ce}">${C(ce)}</button>`).join(""),M=ee("stockTray");Jt&&(l.classList.add("showcase"),M.hidden=!1,M.innerHTML=`<div class="traylabel">手记材质试样 <span>车厢原片 · 仅供试用</span></div><div class="choices">${w}</div><div class="sheetActions"><button id="flipTicket">${St("turn")}${i.branch?"看山线票":"看海线票"}</button><a id="tryLive">用这款乘车 ${St("arrow")}</a></div>`,Ya(ee("tryLive")),ee("flipTicket").onclick=()=>{const ce=i.hold;i.branch?(i.branch=!1,i.startLake()):i.startSea(),i.hold=ce;const Se=new URL(location.href);i.branch?Se.searchParams.set("line","sea"):Se.searchParams.delete("line");try{history.replaceState(null,"",Se)}catch{}ee("flipTicket").innerHTML=St("turn")+(i.branch?"看山线票":"看海线票");const te=ee("surface").querySelector("img");for(io(860),te.onload=te.onerror=zc,te.src=ea(i.branch?13:0);u.length;)O();S(E),Q()}),ee("finishes").innerHTML='<p>手记材质</p><div class="choices">'+w+"</div>";function S(ce,Se=!1){if(E=T.includes(ce)?ce:Jt?"washi":"glass",U.setStyle(E==="glass"),r.dataset.finish=E,r.querySelectorAll("[data-stock]").forEach(te=>te.setAttribute("aria-pressed",String(te.dataset.stock===E))),Jt){const te=new URL(location.href);te.searchParams.set("finish",E);try{history.replaceState(null,"",te)}catch{}ee("tryLive").href="./?finish="+E+(i.branch?"&mode=coast":"")}else if(Se)try{localStorage.setItem("natsu-maple-rail.railStock11",E)}catch{}}const A=()=>!X.film&&!x()&&!i.outside&&!i.landed&&i.phase!=="closing"&&i.phase!=="start"&&!i.inDoor&&!i.guestAtDoor;function I(){A()&&(i.hold=!i.hold,X.version++,$(),Fe(!0),r.open||n(i.hold?"已预约在"+g()+"下车 · 到站后列车等候":"下车预约已取消"))}function D(){const ce=!i.home.length;if(!ce)i.home=[];else if(!i.returnHome()){r.open&&B(),n("请先走到路面中央，再打开手记带路");return}r.open&&B(),ce&&!X.play&&ee("play").click(),n(ce?"沿原路返回 · 移动或按 E 取消":"已取消带路")}const U=H_(s,Jt,{open:Te,page:xe,reserve:I,canReserve:A,returnTrip:D,close:()=>B(),album:ce=>Wl(fe,J,Jt,void 0,ce),leave:()=>{i.leave()&&(r.open&&B(),X.play||ee("play").click())}});S(E,rc.has("finish")),ee("upPage").innerHTML=St("back"),ee("tune").innerHTML=St("settings"),ee("dismiss").innerHTML=St("close");const B=()=>{r.open&&r.close(),se()};function O(){const ce=u.pop();if(ce){if(ce.dispose?.(),ce.body.classList.contains("records")){const Se=a.querySelector("[data-page=records] small");Se&&(Se.textContent=Xh())}ce.body===c?(c.hidden=!0,r.append(c)):ce.body.remove()}}let Z,q;function se(){if(r.open||!u.length)return;for(;u.length;)O();ee("resume").onclick=null,ee("extra").replaceChildren(),l.classList.remove("reading"),X.menu=!1,X.liveGuide=!1,U.page(!1),X.version++,(!X.film||U.enabled)&&(Fe(!0),hn(),Z?.focus({preventScroll:!0}));const ce=q;q=void 0,ce?.()}r.onclose=se;const ie=Jt?null:R_(s,n,B);function ve(ce=!1){const Se=u[u.length-1],te=Se.body.classList.contains("home");o.classList.toggle("homePage",te),Se.body.hidden=!1,ee("heading").textContent=Se.title,ee("seal").hidden=!te,ee("seal").textContent=ql[s.season],ee("tune").hidden=!te,ee("upPage").hidden=te,ee("resume").innerHTML=Se.label,ee("resume").onclick=Se.go,ee("extra").replaceChildren(...Se.extras),r.open||r.showModal(),U.page(te),Se.body.scrollTop=Se.scroll,(u.length>1||ce)&&Se.body.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&Se.body.animate([{opacity:.12,transform:"translateX("+(ce?-10:11)+"px)"},{opacity:1,transform:"none"}],{duration:212,easing:"ease-out"}),ce&&Se.trigger?.isConnected?Se.trigger.focus({preventScroll:!0}):ee("heading").focus({preventScroll:!0})}function fe(ce,Se,te,Ue,k,N=[]){const K=u[u.length-1];K&&(K.trigger=document.activeElement,K.scroll=K.body.scrollTop,K.body.hidden=!0),u.push({title:ce,body:Se,label:te,go:Ue,dispose:k,extras:N,scroll:0}),a.append(Se),ve()}const j=()=>{if(u.length<=1)B();else{O();const ce=u[u.length-1];ce.body.classList.contains("home")&&ce.body.classList.contains("glassHome")!==U.enabled?(O(),Q()):ve(!0)}};r.oncancel=ce=>{ce.preventDefault(),j()},r.addEventListener("keydown",ce=>{ce.key==="Escape"&&!ce.isComposing&&(ce.stopPropagation(),ce.preventDefault(),ce.repeat||j())}),ee("upPage").onclick=j,ee("dismiss").onclick=B,ee("tune").onclick=()=>xe("settings"),r.addEventListener("click",ce=>{const Se=ce.target.closest("button");Se?.dataset.page&&xe(Se.dataset.page),Se?.dataset.stock&&(S(Se.dataset.stock,!0),Jt&&o.classList.contains("homePage")&&(O(),Q()))});const J=()=>{if(X.film||Jt){xe("journeys");return}s.photo||(q=t),B()};function oe(){if(!A())return;const ce=document.createElement("button");return ce.setAttribute("role","switch"),ce.className="reserve",ce.onclick=I,ce}function $(){for(const ce of a.querySelectorAll(".reserve"))ce.innerHTML=`<span>在${g()}下车<small>${i.hold?"已预约 · 到站后列车会等你":"开启后，到站时列车会等你"}</small></span><i>${St("check")}</i>`,ce.setAttribute("aria-checked",String(i.hold))}function Q(){if(U.enabled){fe("乘车手记",U.build(),Jt?"合上手记":"收起手记",B),Fe(!0);return}const ce=he=>`<div class="place">${he}<small>${Xl[he]}</small></div>`,Se=i.docked||i.phase==="start"||i.phase==="closing",te=bi(`<div class="ticket ${i.branch?"coastal":""}">
   <div class="print"><div class="stockRow">${St("train")}${d()} <span>普通</span><em>${x()?"試乗券":"乗車券"}</em></div>
    <div class="pair">${ce(Se?g():p())}<i></i>${ce(Se?p():g())}</div>
    ${g_(i.branch)}</div><div class="stub"></div>
   </div><div class="index">
   ${Za("map","map","线路与换乘","水鏡换乘"+m())}
   ${Za("sky","sky","时令与天气",'<span class="weatherSummary"></span>')}
   ${Za("photos","photo","旅行相册",'<span class="counter">读取中</span>')}
   ${Za("records","mark","旅行存档",Jt?"试样未记录":x()?"试乘不存档":Xh())}
   </div>`,"home"),Ue=oe(),k=te.querySelector(".stub");Ue?k.append(Ue):x()?k.append(zr("30 秒试乘 · 选择旅程 "+St("next"),()=>xe("journeys"))):i.outside?k.append(zr(St("turn")+(i.home.length?"取消带路":"沿原路返回列车"),()=>{const he=!i.home.length;if(!he)i.home=[];else if(!i.returnHome()){k.textContent="请先走到路面中央，再打开手记带路";return}B(),n(he?"沿原路返回 · 移动或按 E 取消":"已取消带路")})):k.textContent=i.inDoor||i.guestAtDoor?"请先让出门区":i.landed&&i.docked?"已上车 · 关门后继续旅程":y[i.phase];const N=[];X.play||N.push(zr("播放 "+St("play"),()=>{X.play||ee("play").click(),B()})),i.docked&&!i.outside&&!i.busy&&!i.inDoor&&!i.guestAtDoor&&!x()&&(N.push(zr("关门发车 "+St("arrow"),()=>{i.leave()&&(B(),X.play||ee("play").click())})),i.seat&&i.landed&&N.unshift(zr("起身",()=>{i.stand(),B()}))),fe("乘车手记",te,St("arrow")+(Jt?"合上手记":i.outside?"继续散步":i.docked||!X.play?"回到画面":"收起手记"),B,void 0,N),$();const K=te.querySelector(".counter");Jt?K.textContent="沿线原片":qs("readonly",he=>he.count()).then(he=>K.textContent=he+" 张").catch(()=>K.textContent="读取受限"),Fe(!0)}function ge(){const ce=(Ue,k,N="")=>`<li class="${N} ${g()===Ue&&!x()&&!X.film?"current":""}"><b>${Ue}</b>${x()||X.film?"":g()===Ue?" <em>"+y[i.phase]+(i.outside?" · 站外":" · "+v()+"侧开门")+"</em>":""}<small>${k}</small></li>`,Se=bi(`<div class="legend"><b>青楓線 · 环线</b><b>潮風線 · 往返</b></div>
  <p>${X.film?"观景影片 · 实时三维中可下车与换乘":x()?"试乘片段 · 循环不停站":i.outside?ia(s).place+" · 列车等候中":d()+"　"+(i.docked?"停靠 "+g():"开往 "+g())}</p>
  <ol class="routeLine">
  ${ce("青楓口","山间神社 · 青枫林道")}
  ${ce("富士見","车窗观景段 · 不停车。青楓口往水鏡方向看左窗。","passing")}
  ${ce("水鏡","① 青楓線　步行换乘　② 潮風線","hub")}
  ${ce("汐見","海滨小镇 · 沙滩 · 渔港","end")}
  </ol><div class="instructionCard">${St("turn")}<div>${_()}</div></div>`,"routeMap"),te=oe();te&&Se.append(te),fe("线路与换乘",Se,St("map")+"站内指引",()=>xe("transfer")),$()}function xe(ce,Se){if(ce==="shutter")J();else if(ce==="prints")Wl(fe,J,!0);else if(X.film&&ce==="settings"){const te=bi('<h3>观景影片</h3><button class="flat" id="filmFloat"></button><button class="flat" id="filmFull">全屏显示</button><button class="flat" data-page="films">选择影片</button><a class="linkRoute" href="./report.html">旅行指南</a>'),Ue=ee("drift"),k=te.querySelector("#filmFloat"),N=()=>{k.setAttribute("aria-pressed",String(Ue.checked&&!Ue.disabled)),k.textContent="面板随视角轻移　"+(Ue.checked&&!Ue.disabled?"已开启":"已关闭"),k.disabled=Ue.disabled};N(),k.onclick=()=>{Ue.click(),N()},te.querySelector("#filmFull").onclick=()=>ee("screen").click(),fe("设置",te,"完成",j)}else if(X.film&&(ce==="journeys"||ce==="sky"||ce==="films"||ce==="records")){const te=bi("<p>当前播放观景影片。自由探索、实时摄影与调整天气需要 WebGL 2。</p>");for(const[k,N]of[["青楓線 · 神社","film"],["青楓線 · 湖畔","lake"],["青楓線 · 夏日阵雨","lake&sky=rain"],["潮風線 · 汐見","coast"]]){const K=document.createElement("a");K.className="linkRoute",K.textContent=k,K.href="./?video=1&mode="+N,Ya(K),te.append(K)}te.insertAdjacentHTML("beforeend",'<a class="linkRoute" href="./?finish=glass">尝试进入实时列车</a><a class="linkRoute" href="./report.html">旅行指南</a>');const Ue=te.querySelector('a[href="./?finish=glass"]');Ue&&Ya(Ue),fe("观景影片",te,"返回",j)}else if(ce==="menu")Q();else if(ce==="map")ge();else if(ce==="stroll"){const te=bi(`<div class="stroll"><p class="printName">潮風線　／　SHIOMI</p>
       <h3>从左侧下车，出站向海走</h3>
       <div class="stripMap"><b>汐見駅</b><span>商店街</span><b>沙滩</b></div>
       <p>出站直走，右手边是汐見商店。沿街下坡，穿过海边步道就到沙滩。</p>
       <p>面朝海往左，顺着防波堤走到渔港。回程沿商店街上坡，原来的列车会等你。</p>
       <button class="flat" data-page="transfer">${St("turn")} 返程在水鏡换乘 ${St("next")}</button></div>`);fe("汐見散步指南",te,"返回手记",j)}else if(ce==="transfer"){const te=bi(`<h3>水鏡駅 · 步行换乘</h3><p>${_()}</p><div class="stripMap"><b>① 青楓線</b><span>有顶通道</span><b>② 潮風線</b></div><p>${i.branch?"从汐見返回水鏡需在列车行进方向的右侧下车。":"青楓線到站后从列车左侧下车。"}</p><h3>沿线站牌</h3><img class="timetable" alt="青楓線车内线路图" src="./public/mori/aomap.webp">`);fe("站内指引",te,u.at(-1)?.body.querySelector(".stroll")?"返回散步指南":u.at(-1)?.body.classList.contains("home")?"返回手记":"返回线路图",j)}else if(ce==="board")fe(g()+"駅 · 时刻表",bi(`<img class="timetable" alt="${g()}时刻表" src="./public/mori/${i.station.board}.webp"><p>自由探索期间，列车会在本站等候。</p>`),"回到画面",B);else if(ce==="settings")Jt?(fe("手记设置",bi('<h3>选择手记材质</h3><div class="choices">'+w+'</div><p>这里使用游戏原片试排。前往实景后，手记设置中还可以调整画质、音量和操作。</p><button class="flat" data-page="journeys">选择旅程</button>'),"返回手记",j),S(E)):fe("设置",c,"完成",j);else if(ce==="sky"){const te=O_(s);fe("时令与天气",te.panel,St("check")+"应用"+(Jt?"到手记":""),()=>{Jt||io(),te.apply(),Fe(!0),j()},void 0,[zr("取消",j)])}else if(ce==="photos")Wl(fe,J,Jt,Se);else if(ce==="records")x()||!ie?fe("旅行存档",bi("<p>"+(Jt?"材质试样不会读取或修改你的进度。":"试乘片段不记录进度。")+" 开始自由旅行后，可以在此管理自动进度与手动存档。</p>"),"返回",j):fe("旅行存档",ie(),"完成",j);else if(ce==="journeys"){const te=["自由旅行","林间试乘 · 30 秒","湖畔试乘 · 青楓口至水鏡","海岸试乘 · 水鏡至汐見"],Ue=bi("<p>选择后将打开新的旅程。原手动存档和相册会保留。</p>");for(const[k,N]of["","preview","lake","coast"].entries()){const K=document.createElement("a");K.textContent=te[k],K.className="linkRoute",K.href="./?finish="+E+(N?"&mode="+N:""),K.appendChild(bi(St("arrow"))),Ya(K),Ue.append(K)}fe("选择旅程",Ue,"返回",j)}}function Te(ce="menu",Se){X.film&&!U.enabled||r.open||(Z=document.activeElement,X.menu=!0,Ho(),e(),ee("instruction").hidden=!0,l.classList.remove("pure"),l.classList.add("reading"),xe(ce,Se))}Z0.view=ce=>Te("photos",ce);for(const[ce,Se]of Object.entries({guide:"menu",routeBtn:"map",weatherBtn:"sky",lineMark:"map",climateBtn:"sky"}))ee(ce).onclick=()=>{!Jt&&!X.film&&sn.activate(),Te(Se)};ee("takeBtn").onclick=t,Jt&&(sn.esc=()=>Te());for(const ce of["hud","arrival","quietView","takeBtn","routeBtn","weatherBtn"])ee(ce).hidden=!1;const Ne=ee("arrival");let Ke="",V=-1e5,rt=!1,Xe="",Ge=0;function Fe(ce=!1){const Se=performance.now();if(U.update(),!ce&&Se-V<155)return;V=Se;const te=s.calendar.hour<Hs(s.season)[0]-.4||s.calendar.hour>Hs(s.season)[4],Ue=i.outside?ia(s).place:g(),k=[h(),f(),i.lineName,Ue,i.phase,i.dir,i.hold,x(),i.landed,i.seat,X.film,i.travel%pn>=640&&i.travel%pn<801,te].join(",");if(!ce&&Ke===k)return;Ke=k;const N=i.outside?"步行":x()?"沿线试乘":y[i.phase];l.classList.toggle("ashore",i.outside),l.classList.toggle("sitting",i.seat),r.classList.toggle("night",te),ee("lineMark").innerHTML=St("train")+"<div>"+d()+"<small>"+(i.branch?"Shiokaze":"Aokaede")+" Line</small></div>",ee("climateBtn").innerHTML=St([3,4,5].includes(s.calendar.weather)?"rain":te?"moon":s.calendar.weather===0?"sun":"sky")+f()+"<span>"+h()+"</span>";const K=i.branch||i.travel%pn<640||i.travel%pn>=801?"":"左窗可见富士山",he=i.lakeside?"可换乘"+m():"",ye=x()?"30 秒循环 · 不停站":i.outside?i.lakeside&&Ue!=="水鏡湖"?_():"列车等候中":[St("door")+v()+"侧开门",i.hold&&!i.landed?"已预约":i.landed?"列车等候中":"",K||he&&St("turn")+he].filter(Boolean).join("<i></i>");if(Ne.innerHTML=`<div>${N} ${N==="下一站"?"<span>Next stop</span>":""}</div><strong>${x()?"青枫林":Ue}</strong> <small>${!x()&&!i.outside?Xl[Ue]:""}</small><p>${ye}</p>`,r.querySelectorAll(".weatherSummary").forEach(pe=>pe.textContent=h()+"　"+f()),ee("seal").textContent=ql[s.season],X.film){const pe=i.branch?"汐見":rc.get("mode")==="lake"?"水鏡":"青枫林";ee("climateBtn").setAttribute("aria-label","选择观景影片"),Ne.innerHTML="<div>观景影片</div><strong>"+pe+"</strong><small>"+(Xl[pe]||"Aokaede")+"</small>"}!i.outside&&!x()&&(i.phase!==Xe||!!K!==rt)&&(Xe&&ot(),Xe=i.phase,rt=!!K)}function ot(){l.classList.add("call"),clearTimeout(Ge),Ge=window.setTimeout(()=>l.classList.remove("call"),4e3)}return Fe(),{open:Te,update:Fe,signal:ot,film:()=>{U.enabled||S("glass"),Fe(!0)}}}function V_(s,e){let t=!1,n=!1,i=0;const r=()=>document.pointerLockElement===s,o=()=>{t&&(t=!1,e.enabled()&&e.denied())};function a(){t=!1,n=!1,e.clear(),r()&&document.exitPointerLock(),e.cursor(!1)}function c(){if(t||document.pointerLockElement||!e.enabled()||document.hidden)return;t=!0;const l=++i;try{if(typeof s.requestPointerLock!="function")return o();s.requestPointerLock()?.catch(()=>{i===l&&o()})}catch{o()}}return document.addEventListener("pointerlockerror",o),document.addEventListener("pointerlockchange",()=>{if(r()){if(n)return;if(!t||!e.enabled()||document.hidden)return a();t=!1,n=!0,e.cursor(!0)}else n&&a()}),document.addEventListener("mousemove",l=>{n&&r()&&e.enabled()&&e.move(l.movementX,l.movementY)}),window.addEventListener("blur",a),document.addEventListener("visibilitychange",()=>{document.hidden&&a()}),window.addEventListener("pagehide",a),{request:c,release:a,escape(){return!r()&&!n&&!t?!1:(a(),!0)}}}class W_{constructor(e){this.a=e,this.env=e.createGain(),this.engineer=e.createGain(),this.feet=e.createGain();for(const i of[this.engineer,this.env,this.feet])i.gain.value=0,i.connect(e.destination);this.chime=this.space(H0.clone().add(P(0,-.29,0)),this.env,4.9),this.air=e.createBuffer(1,e.sampleRate*4.5,e.sampleRate);const t=this.air.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=this.random(-1,1);for(const i of[390,1290,3500,165,2076]){const r=e.createBufferSource(),o=e.createBiquadFilter(),a=e.createGain();r.buffer=this.air,r.loop=!0,o.type="bandpass",o.frequency.value=i,o.Q.value=.57,r.connect(o).connect(a).connect(this.feet),a.gain.value=0,r.start(0,i*.001),this.bands.push(a)}const n=(i,r,o,a,c,l="bandpass",u=!1)=>{const h=e.createBufferSource(),f=e.createBiquadFilter(),d=e.createGain();h.buffer=this.air,h.loop=!0,f.type=l,f.frequency.value=r,f.Q.value=o;const g=e.createGain();u?this.streams.push(g):r>3e3?this.cicadas.push(g):this.rustle.push({p:jt(i),gain:g}),d.gain.value=a,h.connect(f).connect(d).connect(g).connect(this.space(i,this.env,r>3e3?12:18));const v=e.createOscillator(),m=e.createGain();v.frequency.value=c,m.gain.value=a*.53,v.connect(m).connect(d.gain),v.start(),h.start(0,this.random(0,3))};for(let i=0;i<8;i++){const r=Dn(i*12).side(i%2?6:-5);r.y+=3.9,n(r,this.random(3720,5635),this.random(18,28),.042,i%2?39.7:.681),n(r,this.random(761,1708),.792,.019,this.random(.095,.316))}n(zt(-7,We+5,ze),2268,.61,.049,.226),n(P(-7,4,10),561,1.52,.062,.32);for(const i of[25,6,-26]){const r=pi(ei(P(i,fs(i)+.22,zn(i))));n(r,470+i*3,.57,.112,.307,"lowpass",!0),n(r,i===6?2230:1530,.77,.048,.478+i*.009,"bandpass",!0)}for(const[i,r]of[[-12,5],[-22,58],[-32,41],[9,108]]){const o=pi(ei(P(i,1,r)));n(o,4144-r*4,21,.031,.41),n(o,1138,.83,.018,.236)}}season=0;airState=Vf;railS=-1;bands=[];cricket=0;thunder(e){const t=this.a.currentTime;this.puff(t,72,3.3,e?.081:.31,this.feet),this.puff(t+.31,128,2.5,e?.041:.16,this.feet)}cicadas=[];streams=[];env;engineer;feet;air;random=Ut(2219);rustle=[];chime;hit=-10;next=0;voice;last=-1;space(e,t,n=6){const i=this.a.createPanner();return i.panningModel="equalpower",i.distanceModel="inverse",i.refDistance=n,i.rolloffFactor=1.543,i.positionX.value=e.x,i.positionY.value=e.y,i.positionZ.value=e.z,i.connect(t),i}tone(e,t,n,i,r,o){const a=this.a,c=a.createOscillator(),l=a.createGain();c.frequency.setValueAtTime(t,e),c.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(1e-5,e),l.gain.exponentialRampToValueAtTime(r,e+.016),l.gain.exponentialRampToValueAtTime(1e-5,e+i),c.connect(l).connect(o),c.start(e),c.stop(e+i+.02)}puff(e,t,n,i,r){const o=this.a,a=o.createBufferSource(),c=o.createGain(),l=o.createBiquadFilter();a.buffer=this.air,a.loop=!0,l.type="bandpass",l.frequency.value=t,l.Q.value=.842,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(i,e+Math.min(.11,n*.15)),c.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(l).connect(c).connect(r),a.start(e,this.random(0,2)),a.stop(e+n)}cue(e,t=this.a.currentTime){const n=this.engineer;switch(e){case"coin":this.tone(t,1384,1350,.131,.097,this.feet),this.tone(t+.168,88,163,1.372,.064,this.feet),this.puff(t+.14,430,1.21,.107,this.feet),this.tone(t+1.63,243,58,.22,.131,this.feet),this.puff(t+1.672,920,.17,.116,this.feet),this.tone(t+1.76,209,89,.21,.074,this.feet);break;case"paper":case"pick":this.puff(t,e==="pick"?710:3199,.54,.078,this.feet);break;case"swallow":this.puff(t,4811,.32,.091,this.feet);for(const i of[.65,.956,1.25])this.tone(t+i,409,139,.148,.038,this.feet);break;case"pray":for(let i=0;i<5;i++)for(const r of[523,793,1574,2659,3834])this.tone(t+.295*i,r,r-.38,1.52,.052*Math.exp(-i*.43)*(620/r)**.5,this.feet);for(const i of[2.06,2.39])this.puff(t+i,1211,.122,.093,this.feet);break;case"seaArrive":for(const[i,r]of[523,659,784,587].entries())this.tone(t+.26*i,r,r,.97,.053,n);break;case"sand":case"gravel":case"road":this.puff(t,e==="sand"?1355:e==="road"?688:2230,e==="sand"?.341:.148,.102,this.feet),e!=="sand"&&this.tone(t,121,51,.153,.041,this.feet);break;case"plank":this.tone(t,184,80,.146,.055,this.feet),this.puff(t,677,.149,.116,this.feet);break;case"car":case"stone":case"earth":{const i=e==="earth";this.season===2&&i&&this.puff(t,4210,.298,.11,this.feet),this.tone(t,this.random(98,147),53,.185,.056,this.feet),this.puff(t,i?1367:e==="car"?356:712,i?.342:.219,.138,this.feet),this.puff(t+.034,i?2128:3261,.093,i?.064:.022,this.feet);break}case"lakeArrive":this.tone(t,659,659,.97,.062,n),this.tone(t+.312,880,880,1.19,.05,n),this.tone(t+.651,740,740,1.52,.034,n);break;case"arrive":if(this.tone(t,554,554,.83,.066,n),this.tone(t+.287,740,740,1.16,.051,n),this.voice){const i=this.a.createBufferSource();i.buffer=this.voice,i.connect(n),i.start(t+.786)}break;case"brake":this.puff(t,610,5.4,.088,n),this.tone(t+1.567,852,648,5.28,.017,n);break;case"settle":case"start":this.puff(t,832,1.806,.18,n),this.tone(t,107,44,.39,.073,n);break;case"opening":case"closing":{const i=e==="opening";for(let r=0;r<2;r++)this.tone(t+.224*r,r===0===i?672:897,r===0===i?672:897,.628,.061,n);this.puff(t+(i?.387:.68),687,1.725,.17,n),this.tone(t+(i?2.006:2.286),142,71,.358,.129,n);break}}}update(e,t,n,i,r,o=this.a.currentTime){const a=e.outdoors,c=this.railS>=0,l=this.railS>=cn-.01,u=c?s0(this.railS):Ic(t),h=a&&hc(t),f=a?h?pi(ei(l?e.p.clone().add(ps):e.p)):e.p:pi(e.p.clone().applyQuaternion(u.orientation).add(u.p)),d=P(-Math.sin(e.yaw),0,-Math.cos(e.yaw));h&&d.applyAxisAngle(je,Yt-qt),a||d.applyQuaternion(u.orientation).applyAxisAngle(je,-qt);const g=this.a.listener;for(const[D,U]of[[g.positionX,f.x],[g.positionY,f.y],[g.positionZ,f.z],[g.forwardX,d.x],[g.forwardZ,d.z]])D.setTargetAtTime(U,o,.048);const v=a?1/(1+Math.max(0,e.p.length()-3)*.231):1;this.env.gain.setTargetAtTime((a?1:.205+.63*e.doors)*r.env*i,o,.178),this.feet.gain.setTargetAtTime(i*r.env,o,.078),this.engineer.gain.setTargetAtTime(v*i*r.train*.731,o,.127);for(const D of this.streams)D.gain.setTargetAtTime(h&&e.p.z<18?.51:1,o,.45);const m=this.airState,{day:p}=Wf(m,this.season),y=l&&a&&Oo(e.p.x,e.p.z),x=a&&(y||Math.abs(e.p.z)<12&&e.p.x>-9||c&&!l&&Math.abs(e.p.z+25)<12&&e.p.x<-10),_=be.smoothstep(this.railS,574,708)*(a?y?.085:.14+be.smoothstep(-e.p.x,8,94)*.84:.22+e.doors*.26),E=.64+.31*Math.sin(n*1.15)+.116*Math.cos(n*.633);this.bands[3].gain.setTargetAtTime(_*(.224+.18*E),o,.42),this.bands[4].gain.setTargetAtTime(_*(.041+.057*E),o,.31);const T=h&&e.p.z>59,C=a&&!h&&e.p.z>51,w=be.smoothstep(t%1441.3564,526,530)*(1-be.smoothstep(t%1441.3564,574,579)),M=m.rain*(1-.973*w),S=a?x?[.161,.102,.038]:T?[.099,.07,.091]:C?[.045,.057,.109]:[.078,.053,.076]:[.143,.069,.026+.048*e.doors];for(let D=0;D<3;D++)this.bands[D].gain.setTargetAtTime(S[D]*M,o,.27);if(p<.42&&n>this.cricket&&this.season!==3&&i){this.cricket=n+this.random(.48,2.9);for(let D=0;D<4;D++)this.tone(o+.073*D,3782,3699,.062,.006*(1-m.rain),this.env)}for(const D of this.cicadas)D.gain.setTargetAtTime([1,.047,.21,0][this.season]*p*(1-m.rain),o,.346);for(const{p:D,gain:U}of this.rustle){const B=Of(D.x,D.z,n+.108*D.y);U.gain.setTargetAtTime((.188+1.826*B)*[1,.82,1.31,.56][this.season],o,.142)}this.hit>n&&(this.hit=-10);const{swing:A}=zf(n);if(this.season===0&&i&&A>.296&&n>this.hit+3.91){this.hit=n;for(const[D,U,B]of[[2112,1.86,.043],[3659,1.24,.018],[5183,.76,.008],[2114,1.6,.012]])this.tone(o,D,D-.618,U,B*(A+.41),this.chime)}if(p>.48&&m.rain<.6&&this.season!==3&&i&&n>this.next){this.next=n+this.random(5.42,12.86)*(this.season===1?.53:1);const D=this.space(Dn(this.random(0,89)).side(this.random(-12,12)).add(P(0,6,0)),this.env);this.tone(o,1734,2980,.301,.079,D),this.tone(o+.199,2784,1842,.39,.061,D)}const I=Math.floor(n*1.348);return this.last!==I&&i&&!a&&n>1&&(this.random()>.52&&this.tone(o,1863,1832,.188,this.random(.003,.011),this.engineer),this.last=I),v}}let $i,So,wi;const Rt=new _c,ar=Rt,Nt=new d0(ar);let oc;const zs=new Set;let Mc=!1;const bc=ee("use"),Si=ee("stick");let hr=0,fr=0,g0="",Sc=0;const Kh=(s,e)=>+zs.has(s)-+zs.has(e),Ka=(s,e)=>{const t=ee(s);t.oninput=()=>e(+t.value)};function K0(){const s=matchMedia("(pointer:coarse)");Mc=s.matches,s.addEventListener("change",()=>{Mc=s.matches,g0="",hr=fr=0,Si.firstElementChild.style.transform=""});let e=!1,t=!1;if(sn.yaw=()=>ar.eye.yaw,sn.activate=()=>{!e&&!Jt&&(e=!0,!X.vol&&!ta.context&&xr(38))},So=V_(ee("surface"),{enabled:()=>!Nt.blocks&&!X.film&&!X.menu&&ee("loading").classList.contains("ready"),clear:()=>{zs.clear(),hr=fr=0,Si.firstElementChild.style.transform="",ar.stopInput()},cursor:c=>{y_(c),c&&(ee("instruction").hidden=!0)},denied:()=>{t||(t=!0,ee("instruction").hidden=!0,Ja("浏览器未允许锁定鼠标，按住画面拖动即可转头"))},move:(c,l)=>{const u=X.sensitivity*.002;ar.aim(-c*u,(X.invert?l:-l)*u),X.version++}}),oc=F_(Nt,So,sn.activate,Ja),$i=G_(Nt,So.release,oc.camera,Ja),Jt){$i.open();return}sn.click=()=>{Nt.blocks||So.request()},sn.esc=()=>{So.escape()||$i.open()},sn.look=(c,l)=>{Nt.phase==="inspect"?(Nt.spin+=c*3.5,X.version++):!X.film&&(!Nt.blocks||Nt.photo)&&ar.aim(c,l)},sn.preset=c=>Rt.preset(c),Rt.onMessage=$i.open,Rt.onStep=c=>wi?.cue(c),Rt.onCue=c=>{wi?.cue(c);const l={seaArrive:"下一站　汐見駅　·　左侧开门",toSea:"潮風線 · 开往汐見，入座后按 E 发车",toRing:"青楓線 · 开往青楓口，入座后按 E 发车",returned:"已回到车内 · 可入座后继续旅程",stuck:"前方受阻，请移到路中央",request:"已选择下车，列车将等候",arrive:"下一站　青楓口駅　·　左侧开门",lakeArrive:ar.branch?"下一站　水鏡駅　·　右侧开门":"下一站　水鏡駅　·　左侧开门",dwell:ar.station.name+"駅　·　可步行下车",alight:"列车会在这里等你",board:"靠近车门按 E 或在菜单里继续旅程"};["arrive","dwell","seaArrive","lakeArrive"].includes(c)?($i.signal(),$i.update(!0)):l[c]&&Ja(l[c])};const n=ee("quality");n.value=String(X.quality),n.onchange=()=>{X.quality=+n.value;try{localStorage.setItem("natsu-maple-rail.railQuality",n.value)}catch{}X.version++},Ka("volumeEnv",c=>{sn.activate(),X.ambience=c}),Ka("volumeRail",c=>{sn.activate(),X.train=c}),ee("full").onclick=h0;const i=ee("invert"),r=ee("sense");try{i.checked=localStorage.getItem("natsu-maple-rail.railInvert")==="1",r.value=localStorage.getItem("natsu-maple-rail.railSense")||"1"}catch{}X.invert=i.checked,X.sensitivity=+r.value,i.onchange=()=>{X.invert=i.checked;try{localStorage.setItem("natsu-maple-rail.railInvert",X.invert?"1":"0")}catch{}},Ka("sense",c=>{X.sensitivity=c;try{localStorage.setItem("natsu-maple-rail.railSense",String(c))}catch{}}),Ka("shake",c=>Rt.shake=c);const o=()=>{sn.activate(),Nt.act(),oc.update(),X.version++,Sc=performance.now()};bc.onclick=()=>{o(),bc.blur()},window.addEventListener("keydown",c=>{X.film||X.menu||c.ctrlKey||c.metaKey||c.altKey||c.code==="Escape"||c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement||c.repeat&&!zs.has(c.code)||(zs.add(c.code),c.code==="KeyE"&&!c.repeat&&o(),["KeyW","KeyA","KeyS","KeyD"].includes(c.code)&&c.preventDefault())}),window.addEventListener("keyup",c=>zs.delete(c.code));const a=c=>{const l=Si.getBoundingClientRect(),u=c.clientX-l.left-l.width/2,h=c.clientY-l.top-l.height/2,f=Math.max(40,Math.hypot(u,h));hr=u/f,fr=-h/f,Si.firstElementChild.style.transform="translate("+hr*34+"px,"+-fr*34+"px)"};ee("surface").addEventListener("pointerdown",()=>{Sc=performance.now(),ee("instruction").hidden=!0}),Si.onpointerdown=c=>{Si.setPointerCapture(c.pointerId),a(c)},Si.onpointermove=c=>{Si.hasPointerCapture(c.pointerId)&&a(c)},Si.onlostpointercapture=()=>{hr=fr=0,Si.firstElementChild.style.transform=""}}function q_(){$i.open()}function Jh(s=!1){s?$i.film():$i.update()}function X_(s,e){const t=Rt;(!X.menu||X.liveGuide)&&t.tick(s,e&&!Nt.blocks&&!X.menu?{forward:Kh("KeyW","KeyS")+fr,right:Kh("KeyD","KeyA")+hr,fast:zs.has("ShiftLeft")||zs.has("ShiftRight")||Math.hypot(hr,fr)>.94}:f0,e,X.menu),e&&Nt.calendar.step(s,Nt.season,+(t.travel%1441.3564>528&&t.travel%1441.3564<576))&&wi?.thunder(Nt.calendar.quietThunder),(e||Nt.blocks&&!X.menu)&&Nt.step(s),oc.update(),$i.update(),t.hour=Nt.calendar.hour;const n=ta.context;if(!wi&&n){const r=wi=new W_(n);fetch("./public/mori/arrival.wav").then(o=>o.arrayBuffer()).then(o=>n.decodeAudioData(o)).then(o=>r.voice=o).catch(()=>{})}ta.season=Nt.season,wi&&(wi.railS=t.branch?t.bDistance:-1,wi.season=Nt.season,wi.airState=Nt.calendar.frame(Nt.season)),wi&&(X.spatial=wi.update(t.eye,t.travel,t.seconds,e?X.vol*.01:0,{train:X.train,env:X.ambience})),ee("position").toggleAttribute("disabled",t.outside||t.inDoor||!!t.home.length);const i=Nt.prompt;g0!==i&&(bc.textContent=(Mc?"":"E　")+i,g0=i,Sc=performance.now()),bc.hidden=!i||X.menu||t.seat&&!(t.docked&&t.landed&&!t.outside)&&performance.now()-Sc>2900&&!ee("scene").classList.contains("awake"),Si.hidden=X.menu||!Mc||t.seat}let Qh=0;function Ja(s){const e=ee("notice");e.textContent=s,e.hidden=!1,clearTimeout(Qh),Qh=window.setTimeout(()=>e.hidden=!0,3900)}function j_(){const s=new URLSearchParams(location.search);s.get("line")==="sea"?Rt.startSea():Rt.startLake(),Rt.hold=s.get("wait")==="1";const e=new Image;e.alt="项目原片 · 材质试样",e.src=ea(Rt.branch?13:0),ee("surface").append(e);const t=document.createElement("button");t.id="reopen",t.innerHTML=St("book")+"打开试样",t.onclick=()=>ee("guide").click(),ee("scene").append(t),K0(),Y0()}function $_(s,e){const[t,n]=Gf(e.ratio);if(s.drawingBufferWidth!==t||s.drawingBufferHeight!==n)throw Error("拍摄分辨率与绘制缓冲区不一致");const i=new Uint8Array(t*n*4);if(s.readPixels(0,0,t,n,s.RGBA,s.UNSIGNED_BYTE,i),s.getError()!==s.NO_ERROR)throw Error("无法读取取景画面");return Z_(i,t,n)}function wc(s){return new Uint8Array([s>>>24,s>>>16,s>>>8,s])}const Y_=Uint32Array.from({length:256},(s,e)=>{for(let t=0;t<8;t++)e=e>>>1^(e&1?3988292384:0);return e>>>0});function jl(s,e){const t=new Uint8Array(e.length+12);t.set(wc(e.length)),t.set(new TextEncoder().encode(s),4),t.set(e,8);let n=4294967295;for(let i=4;i<t.length-4;i++)n=n>>>8^Y_[(n^t[i])&255];return t.set(wc(~n),t.length-4),t}async function Z_(s,e,t){const n=new Uint8Array(t*(e*3+1));for(let a=0;a<t;a++){let c=(t-1-a)*e*4,l=a*(e*3+1);n[l++]=1;for(let u=0;u<e;u++,c+=4)for(let h=0;h<3;h++)n[l++]=s[c+h]-(u===0?0:s[c+h-4])}const i=new Blob([n]).stream().pipeThrough(new CompressionStream("deflate")),r=new Uint8Array(await new Response(i).arrayBuffer()),o=new Uint8Array([...wc(e),...wc(t),8,2,0,0,0]);return new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),jl("IHDR",o),jl("IDAT",r),jl("IEND",new Uint8Array)],{type:"image/png"})}const Rd=ee("surface"),lo=new URLSearchParams(location.search),Pi=lo.get("mode");Rt.rider=lo.get("guest")==="1";Pi==="lake"&&(Rt.startLake(),Rt.rider&&(Rt.cabinGuest=1));Pi==="coast"&&Rt.startSea();Rt.mode=Pi==="preview"?"preview":"ride";const K_=["low","medium","high"];let v0="";try{v0=localStorage.getItem("natsu-maple-rail.railQuality")||""}catch{}const ef=K_.indexOf(lo.get("quality")||"");X.quality=ef!==-1?ef:/^[012]$/.test(v0)?+v0:matchMedia("(pointer:coarse)").matches||navigator.hardwareConcurrency<=4?0:1;const J_=X.quality===0;let Yi=di,Zr=0,x0=0,Hr=0,qo=0,Kr=-1,_0=0;const Q_=new bf,ey=async s=>{const e=async c=>{const l=await fetch("./public/mori/"+c);if(!l.ok)throw Error(c+" "+l.status);return l.arrayBuffer()},[t,n,i]=await Promise.all([Promise.all(f_.map(async c=>[c,await Q_.loadAsync("./public/mori/"+c+".webp")])),e("forest.exr"),e("kirara.glb.gz")]),r=new Map(t.map(([c,l])=>[l,{name:c,image:l.image}]));let o=-1;function a(c){if(o!==c){o=c;for(const[l,{name:u,image:h}]of r){const f=Math.min(s,ux(u,c)),d=Math.min(1,f/Math.max(h.width,h.height)),g=Math.round(h.width*d),v=Math.round(h.height*d);if(l.image.width===g&&l.image.height===v)continue;let m=h;if(d<1){const p=document.createElement("canvas");p.width=g,p.height=v;const y=p.getContext("2d");y&&(y.drawImage(h,0,0,g,v),m=p)}l.dispose(),l.image=m,l.needsUpdate=!0}}}return a(X.quality),{maps:Object.fromEntries(t),glb:i,hdr:n,resizeMaps:a}};function Cd(s){const e=qo?Math.max(0,Math.min(.12,(s-qo)*.001)):0;return qo=s,X.film?X.play&&!document.hidden&&!Ws()&&(Yi+=(X.speed-Yi)*(1-Math.exp(-e*1.4)),x0+=e,Zr+=e*Yi/3.6):(Rt.speed=X.speed,X_(e,!document.hidden&&X.play&&!Ws()),Zr=Rt.travel,Yi=Rt.velocity,x0=Rt.seconds),vd(Zr,Yi),e}function ty(){ee("error").hidden=!1}let y0=!1;function Pd(){lo.get("guide")==="1"?q_():hn(6800)}const ac=()=>{if(X.film)return;y0||(K0(),y0=!0),Td(),X.film=!0,X.liveGuide=!1,ee("scene").classList.add("film");for(const h of["takeBtn","routeBtn","weatherBtn"])ee(h).hidden=!0;ee("quietView").hidden=!1,ee("scene").classList.remove("finding","special");for(const h of["finder","pausePoint"])ee(h).hidden=!0;ee("instruction").hidden=!0,X.spatial=1,X.menu=!1,ee("menu").close(),document.pointerLockElement&&document.exitPointerLock();for(const h of["stick","use"])ee(h).hidden=!0;const s=Pi==="coast",e=Pi==="lake"||s,t=lo.get("sky")==="rain"&&e&&!s;Rt.branch=s,Rt.eye.outdoors=!1,Rt.seat=!0,Rt.hold=!1,Rt.phase="cruise",Rt.mode=e?"ride":"preview",Nt.season=Nt.calendar.preset(t?2:1),Rt.home=[],Jh(!0),e&&(X.spatial=0),ee("position").toggleAttribute("disabled",e),ee("notice").textContent=s?"观景视频 · 潮風線沿海至汐見 · 换乘和步行需 WebGL 2":e?"观景视频 · 青楓口至水鏡开门 · 步行需 WebGL 2":"观景视频 · 神社前 30 秒 · 步行与换季需 WebGL 2",ee("notice").hidden=!1,Hr++,cancelAnimationFrame(_0);let n,i=-1,r=0,o=0,a=1;const c=new Map,l=h=>{i=h;let f=c.get(h);f||(f=document.createElement("video"),f.muted=!0,f.defaultMuted=!0,f.loop=!0,f.playsInline=!0,f.preload="auto",f.disablePictureInPicture=!0,f.disableRemotePlayback=!0,f.setAttribute("playsinline",""),f.setAttribute("aria-hidden","true"),f.src=s?"./public/film/coast.mp4":t?"./public/film/rain.mp4":e?"./public/film/lake.mp4":"./public/film/ring"+h+".mp4",c.set(h,f));const d=f,g=()=>{if(i!==h||n===d)return;const v=e?0:n?.currentTime??Zr/(di/3.6)%30;Math.abs(d.currentTime-v)>.055&&(d.currentTime=v),d.playbackRate=Yi/di,X.play&&!Ws()&&d.play().catch(()=>{});const m=()=>{if(i!==h){d.pause();return}n&&io(720),n?.pause(),Rd.replaceChildren(d),zc(),n||(setTimeout(()=>ee("notice").hidden=!0,5700),Pd()),n=d,Y0(),Kr=-1};d.seeking?d.addEventListener("seeked",m,{once:!0}):m()};d.onerror=()=>{i===h&&ty()},d.readyState>=2?g():d.onloadeddata=g};function u(h){_0=requestAnimationFrame(u);const f=Cd(h);if(i!==X.view&&l(X.view),!n)return;e&&(n.volume=X.vol/100,n.muted!==(X.vol===0)&&(n.muted=X.vol===0));const d=n.currentTime/(n.duration||1);X.filmProgress=e?d:.28*(1-d),Jh();const g=X.play&&!document.hidden&&!Ws();g&&n.paused&&n.readyState>=2?n.play().catch(()=>{X.play=!1}):!g&&!n.paused&&n.pause(),Math.abs(n.playbackRate-Yi/di)>5e-4&&(n.playbackRate=Yi/di);const v=innerWidth,m=innerHeight,p=be.clamp(X.yaw/.55,-1,1),y=be.clamp(X.pitch/.31,-1,1),x=1+Math.min(1,Math.hypot(p,y)*1.9)*.22;if(Kr!==X.version||v!==r||m!==o||Math.abs(a-x)>1e-4){Kr=X.version,r=v,o=m,a+=(x-a)*(1-Math.exp(-f*14));const _=(a-1)*p*v*.499,E=-(a-1)*y*m*.499;n.style.transform="translate3d("+_+"px,"+E+"px,0) scale("+a+")",n.style.objectPosition=50-49*p+"% "+(50+49*y)+"%"}}u(performance.now())};async function ny(){if(Pi==="book"){(await Id(async()=>{const{book:x}=await import("./witness-C_1zmNWk.js");return{book:x}},[],import.meta.url)).book();return}if(b_(),Jt)return j_();const s=document.createElement("canvas"),e={alpha:!1,depth:!0,powerPreference:"high-performance",antialias:!1,stencil:!1,preserveDrawingBuffer:!1},t=Pi==="film"||lo.get("video")==="1"?null:s.getContext("webgl2",e);if(!t)return ac();K0(),y0=!0;const n=++Hr;s.addEventListener("webglcontextlost",x=>{x.preventDefault(),ac()});const i=new av({canvas:s,context:t,...e});i.debug.onShaderError=(x,_,E,T)=>{console.error(x.getProgramInfoLog(_),x.getShaderInfoLog(E),x.getShaderInfoLog(T)),queueMicrotask(ac)};const r=await ey(i.capabilities.maxTextureSize);if(n!==Hr)return;const{draw:o,changeQuality:a}=await p_(i,r,J_);if(n!==Hr)return;let c=new yh(X.quality),l=0,u=!1;function h(x){o(Zr,x0,Rt.view,0,0,x,Yi,Rt.eye,X.play&&!Nt.photo,Nt.frame())}Td(()=>{!u&&d&&g&&h(Nt.photo?.ratio||d/g)}),p0.save=(x=!1)=>{const _=Nt.photo;if(!_||u||X.film)return;if(ee("negative").hasAttribute("data-keep")){ee("negative").querySelector("button")?.focus();return}u=!0,sc("正在冲印…");const E=i.getSize(new Je),T=i.getPixelRatio(),C=ia(Nt),w=Rt.lineName+"-"+["夏","春","秋","冬"][Nt.season]+"-"+_.mm+"mm-"+Date.now()+".png",[M,S]=Gf(_.ratio);try{i.setPixelRatio(1),i.setSize(M,S,!1),h(M/S),$_(t,_).then(A=>k_(A,C,w,x)).catch(()=>sc("保存失败，请重试")).finally(()=>u=!1)}catch{sc("无法拍摄，请降低画质后重试"),u=!1}finally{i.setPixelRatio(T),i.setSize(E.x,E.y,!1),h(_.ratio),l=0}};let f=-1,d=0,g=0,v=0,m=0,p=-1;function y(x){if(n!==Hr)return;_0=requestAnimationFrame(y);const _=Cd(x);let E=!1;f!==X.quality&&(f=X.quality,r.resizeMaps(f),a(f),c=new yh(f),l=0,d=0);const T=Nt.photo?.ratio,C=T?Math.floor(Math.min(innerWidth,Math.max(90,innerHeight-92)*T)):innerWidth,w=T?Math.round(C/T):innerHeight;(d!==C||g!==w)&&(d=C,g=w,s.style.width=T?d+"px":"100%",s.style.height=T?g+"px":"100%",s.style.left=T?Math.floor((innerWidth-d)*.5)+"px":"0",s.style.top=T?Math.max(0,Math.floor((innerHeight-88-g)*.5))+"px":"0",E=!0,i.setPixelRatio(c.ratio(d,g,devicePixelRatio)),i.setSize(d,g,!1)),p!==X.view&&(p=X.view,v=X.yaw,m=X.pitch,E=!0);const M=Rt.busy||Math.abs(Rt.eye.pitch-Rt.targetPitch)>1e-4||Math.abs(Math.sin(Rt.eye.yaw-Rt.targetYaw))>1e-4||Math.abs(v-X.yaw)+Math.abs(m-X.pitch)>1e-4;if((Ws()||document.hidden||!X.play)&&(l=0,c.reset()),(Ws()||document.hidden)&&!E&&Kr===X.version||!X.play&&!E&&!M&&Kr===X.version&&!Nt.blocks)return;const S=1-Math.exp(-_*17);v+=S*(X.yaw-v),m+=S*(X.pitch-m),h(T||d/g),zc(),Kr=X.version,X.play&&!Ws()&&!document.hidden&&(l&&!E&&c.sample(x-l)&&(d=0),l=x)}y(performance.now()),n===Hr&&(Rd.replaceChildren(s),requestAnimationFrame(()=>{if(Y0(),qo=0,Pd(),matchMedia("(any-pointer:fine)").matches&&!X.film&&!X.menu&&!document.pointerLockElement&&(ee("instruction").hidden=!1,window.setTimeout(()=>ee("instruction").hidden=!0,4900)),!X.menu){if(!Pi)try{(Bs("auto")||Bs("manual"))&&(ee("notice").textContent="有本机记录 · 在乘车手记里选择「旅行存档」",ee("notice").hidden=!1,setTimeout(()=>ee("notice").hidden=!0,6200))}catch{}(Pi==="lake"||Pi==="coast")&&(ee("notice").textContent=Pi==="coast"?"潮風線 · 水鏡开往汐見，到站后等候":"开往水鏡駅 · 已选下车，列车会等候",ee("notice").hidden=!1,setTimeout(()=>ee("notice").hidden=!0,4300)),Rt.mode==="preview"&&(ee("notice").textContent="30 秒试乘 · 可在菜单开始自由旅行",ee("notice").hidden=!1,setTimeout(()=>ee("notice").hidden=!0,3600))}}))}document.addEventListener("visibilitychange",()=>{qo=0,X.version++,vd(Zr,Yi)});ny().catch(s=>{console.error(s),ac()});export{ee as $,_c as J,d0 as V,iy as a,A_ as b,ia as c,Vh as r,zl as s,Wh as w};
