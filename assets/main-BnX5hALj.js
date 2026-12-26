const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./src-DsciTmJ7.js","./rolldown-runtime-DUjHZjTj.js","./phone-XzRRgC5Z.js","./index-BrXaPD8d.js"])))=>i.map(i=>d[i]);
import{o as wr}from"./rolldown-runtime-DUjHZjTj.js";import{n as K,t as yu}from"./cameraProblem-Ah0MkH1x.js";import{d as Tu,f as i,i as a,l as o,n as s,r as c,s as l,t as u}from"./index-BrXaPD8d.js";var d=0,f=[5,9,13,17],p=.4,m=.5,h=120,g=e=>Math.min(1,Math.max(0,e)),_=class{name=null;since=0;seenAt=0;update(e,t){return e===this.name?this.seenAt=t:(t-this.seenAt>h||this.name===null)&&(this.name=e,this.since=this.seenAt=t),this.name&&{name:this.name,ms:t-this.since}}reset(){this.name=null}},v=`attached`,y=1e3,b=1001,x=1002,S=1003,C=1004,w=1005,T=1006,E=1007,D=1008,O=1009,k=1010,A=1011,j=1012,M=1013,N=1014,ee=1015,te=1016,ne=1017,re=1018,ie=1020,ae=35902,oe=35899,se=1021,ce=1022,P=1023,le=1026,ue=1027,de=1028,fe=1029,pe=1030,me=1031,he=1033,ge=33776,_e=33777,ve=33778,ye=33779,be=35840,xe=35841,Se=35842,Ce=35843,we=36196,Te=37492,Ee=37496,et=37488,tt=37489,nt=37490,rt=37491,it=37808,at=37809,ot=37810,st=37811,ct=37812,lt=37813,ut=37814,F=37815,dt=37816,ft=37817,pt=37818,I=37819,mt=37820,L=37821,ht=36492,gt=36494,_t=36495,vt=36283,yt=36284,bt=36285,xt=36286,St=2300,Ct=2301,wt=2302,Tt=2303,Et=2400,en=2401,tn=2402,nn=3200,rn=`srgb`,an=`srgb-linear`,on=`linear`,sn=`srgb`,cn=7680,ln=35044,un=2e3;function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var fn={};function pn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hn(...e){let t=e.join(` `);t in fn||(fn[t]=!0,R(...e))}var gn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yn=1234567,bn=Math.PI/180,xn=180/Math.PI;function Sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+`-`+vn[t&255]+vn[t>>8&255]+`-`+vn[t>>16&15|64]+vn[t>>24&255]+`-`+vn[n&63|128]+vn[n>>8&255]+`-`+vn[n>>16&255]+vn[n>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function Cn(e,t){return(e%t+t)%t}function wn(e,t,n){return(1-n)*e+n*t}function Tn(e){return 2**Math.floor(Math.log2(e))}function En(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function er(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function tr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var nr={DEG2RAD:bn,RAD2DEG:xn,generateUUID:Sn,clamp:B,euclideanModulo:Cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:wn,damp:function(e,t,n,r){return wn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yn=e);let t=yn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bn},radToDeg:function(e){return e*xn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Tn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:tr,denormalize:er},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ar.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ar.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ir=new H,ar=new rr,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return hn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(or.makeScale(e,t)),this}rotate(e){return hn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(or.makeRotation(-e)),this}translate(e,t){return hn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},or=new U,sr=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cr=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lr=function(){let e={enabled:!0,workingColorSpace:an,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ur(e.r),e.g=ur(e.g),e.b=ur(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?on:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[an]:{primaries:t,whitePoint:r,transfer:on,toXYZ:sr,fromXYZ:cr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:sr,fromXYZ:cr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),e}();function ur(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function dr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fr,pr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=dn(`canvas`)),fr.width=e.width,fr.height=e.height;let t=fr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ur(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ur(t[e]/255)*255):t[e]=ur(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mr=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gr(r[t].image)):e.push(gr(r[t]))}else e=gr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var _r=0,vr=new H,yr=class e extends _n{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=b,i=b,a=T,o=D,s=P,c=O,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=Sn(),this.name=``,this.source=new hr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vr).x}get height(){return this.source.getSize(vr).y}get depth(){return this.source.getSize(vr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y:e.x-=Math.floor(e.x);break;case b:e.x=e.x<0?0:1;break;case x:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case y:e.y-=Math.floor(e.y);break;case b:e.y=e.y<0?0:1;break;case x:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yr.DEFAULT_IMAGE=null,yr.DEFAULT_MAPPING=300,yr.DEFAULT_ANISOTROPY=1;var br=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:T,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new br(0,0,e,t),this.scissorTest=!1,this.viewport=new br(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:T,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sr=class extends xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends yr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends yr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),i=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ti,e,ni)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ri.crossVectors(n,ai),ri.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ri.crossVectors(n,ai)),ri.normalize(),ii.crossVectors(ai,ri),r[0]=ri.x,r[4]=ii.x,r[8]=ai.x,r[1]=ri.y,r[5]=ii.y,r[9]=ai.y,r[2]=ri.z,r[6]=ii.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),s=Er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ei.copy(this);let c=1/a,l=1/o,u=1/s;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=l,ei.elements[5]*=l,ei.elements[6]*=l,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new H,ei=new Tr,ti=new H(0,0,0),ni=new H(1,1,1),ri=new H,ii=new H,ai=new H,oi=new Tr,si=new rr,ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return si.setFromEuler(this),this.setFromQuaternion(si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER=`XYZ`;var li=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ui=0,di=new H,fi=new rr,pi=new Tr,mi=new H,hi=new H,gi=new H,_i=new rr,vi=new H(1,0,0),yi=new H(0,1,0),bi=new H(0,0,1),xi={type:`added`},Si={type:`removed`},Ci={type:`childadded`,child:null},wi={type:`childremoved`,child:null},Ti=!0,Ei=!0,ea=class e extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=Sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ci,r=new rr,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tr},normalMatrix:{value:new U}}),this.matrix=new Tr,this.matrixWorld=new Tr,this.matrixAutoUpdate=Ti,this.matrixWorldAutoUpdate=Ei,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vi,e)}rotateY(e){return this.rotateOnAxis(yi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return di.copy(e).applyQuaternion(this.quaternion),this.position.add(di.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vi,e)}translateY(e){return this.translateOnAxis(yi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hi,mi,this.up):pi.lookAt(mi,hi,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(pi),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,e,gi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,_i,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei=e}};ea.DEFAULT_UP=new H(0,1,0);var ta=class extends ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},na={type:`move`},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(na)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aa={h:0,s:0,l:0},oa={h:0,s:0,l:0};function sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lr.workingColorSpace){return this.r=e,this.g=t,this.b=n,lr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lr.workingColorSpace){if(e=Cn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sa(i,r,e+1/3),this.g=sa(i,r,e),this.b=sa(i,r,e-1/3)}return lr.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=ia[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return lr.workingToColorSpace(ca.copy(this),e),Math.round(B(ca.r*255,0,255))*65536+Math.round(B(ca.g*255,0,255))*256+Math.round(B(ca.b*255,0,255))}getHexString(e=rn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lr.workingColorSpace){lr.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=lr.workingColorSpace){return lr.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=rn){lr.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(oa),aa.s===0&&(aa.h=oa.h),oa.s===0&&(oa.h=aa.h);let n=wn(aa.h,oa.h,t),r=wn(aa.s,oa.s,t),i=wn(aa.l,oa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new W;W.NAMES=ia;var la=class extends ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new br,xa=new br,Sa=new br,Ca=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ua.subVectors(e,t),r.cross(ua);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ua.subVectors(r,t),da.subVectors(n,t),fa.subVectors(e,t);let a=ua.dot(ua),o=ua.dot(da),s=ua.dot(fa),c=da.dot(da),l=da.dot(fa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pa)!==null&&pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pa.x),s.addScaledVector(a,pa.y),s.addScaledVector(o,pa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ba.setScalar(0),xa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ba,i.x),a.addScaledVector(xa,i.y),a.addScaledVector(Sa,i.z),a}static isFrontFacing(e,t,n,r){return ua.subVectors(n,t),da.subVectors(e,t),ua.cross(da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ua.subVectors(this.c,this.b),da.subVectors(this.a,this.b),ua.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ma.subVectors(r,n),ha.subVectors(i,n),_a.subVectors(e,n);let s=ma.dot(_a),c=ha.dot(_a);if(s<=0&&c<=0)return t.copy(n);va.subVectors(e,r);let l=ma.dot(va),u=ha.dot(va);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ma,a);ya.subVectors(e,i);let f=ma.dot(ya),p=ha.dot(ya);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ha,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ga.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ga,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ma,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ea):Ea.fromBufferAttribute(r,t),Ea.applyMatrix4(e.matrixWorld),this.expandByPoint(Ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ea),Ea.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(so),co.subVectors(this.max,so),to.subVectors(e.a,so),no.subVectors(e.b,so),ro.subVectors(e.c,so),!po(fo,to,no,ro,co)))return!1;io.subVectors(no,to),ao.subVectors(ro,no),oo.subVectors(to,ro);let t=[0,-io.z,io.y,0,-ao.z,ao.y,0,-oo.z,oo.y,io.z,0,-io.x,ao.z,0,-ao.x,oo.z,0,-oo.x,-io.y,io.x,0,-ao.y,ao.x,0,-oo.y,oo.x,0];return po(t,to,no,ro,co)?(lo.crossVectors(io,ao),t=[lo.x,lo.y,lo.z],po(t,to,no,ro,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ta=[new H,new H,new H,new H,new H,new H,new H,new H],Ea=new H,eo=new wa,to=new H,no=new H,ro=new H,io=new H,ao=new H,oo=new H,so=new H,co=new H,lo=new H,uo=new H,fo=[1,0,0,0,1,0,0,0,1];function po(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uo.fromArray(e,a);let o=i.x*Math.abs(uo.x)+i.y*Math.abs(uo.y)+i.z*Math.abs(uo.z),s=t.dot(uo),c=n.dot(uo),l=r.dot(uo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mo=new H,ho=new V,go=0,_o=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ln,this.updateRanges=[],this.gpuType=ee,this.version=0,this._normalizationScale=e===void 0?void 0:En(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix4(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyNormalMatrix(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.transformDirection(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?er(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.array):Math.round(e*t)}},vo=class extends _o{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yo=class extends _o{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bo=class extends _o{constructor(e,t,n){super(new Float32Array(e),t,n)}},xo=new wa,So=new H,Co=new H,wo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(So,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Co)),this.expandByPoint(So.copy(e.center).sub(Co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},To=0,Eo=new Tr,es=new ea,ts=new H,ns=new wa,rs=new wa,is=new H,as=new H,os=new H,ss=class e extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=Sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?yo:vo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Eo.makeRotationFromQuaternion(e),this.applyMatrix4(Eo),this}rotateX(e){return Eo.makeRotationX(e),this.applyMatrix4(Eo),this}rotateY(e){return Eo.makeRotationY(e),this.applyMatrix4(Eo),this}rotateZ(e){return Eo.makeRotationZ(e),this.applyMatrix4(Eo),this}translate(e,t,n){return Eo.makeTranslation(e,t,n),this.applyMatrix4(Eo),this}scale(e,t,n){return Eo.makeScale(e,t,n),this.applyMatrix4(Eo),this}lookAt(e){return es.lookAt(e),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new bo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(as.addVectors(this.boundingBox.min,ns.min),os.addVectors(this.boundingBox.max,ns.max),this.boundingBox.expandByPoint(as),this.boundingBox.expandByPoint(os)):(this.boundingBox.expandByPoint(ns.min),this.boundingBox.expandByPoint(ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ns.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rs.setFromBufferAttribute(n),this.morphTargetsRelative?(as.addVectors(ns.min,rs.min),os.addVectors(ns.max,rs.max),ns.expandByPoint(as),ns.expandByPoint(os)):(ns.expandByPoint(rs.min),ns.expandByPoint(rs.max))}ns.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)is.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(is));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)is.fromBufferAttribute(a,t),o&&(ts.fromBufferAttribute(e,t),is.add(ts)),r=Math.max(r,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _o(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _o(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)is.fromBufferAttribute(e,t),is.normalize(),e.setXYZ(t,is.x,is.y,is.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _o(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ln,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ls(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ls(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ls(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var us=new H,ds=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:En(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix4(e),this.setXYZ(t,us.x,us.y,us.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyNormalMatrix(e),this.setXYZ(t,us.x,us.y,us.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.transformDirection(e),this.setXYZ(t,us.x,us.y,us.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){pn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _o(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?er(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.data.array):Math.round(e*t)}},fs=new H,ps=new H,ms=new U,hs=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fs.subVectors(n,t).cross(ps.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ms.getNormalMatrix(e),r=this.coplanarPoint(fs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gs=0,_s=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=Sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vs=class extends _s{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ys,bs=new H,xs=new H,Ss=new H,Cs=new V,ws=new V,Ts=new Tr,Es=new H,ec=new H,tc=new H,nc=new V,rc=new V,ic=new V,ac=class extends ea{constructor(e=new vs){if(super(),this.isSprite=!0,this.type=`Sprite`,ys===void 0){ys=new ss;let e=new cs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute(`position`,new ds(e,3,0,!1)),ys.setAttribute(`uv`,new ds(e,2,3,!1))}this.geometry=ys,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),xs.setFromMatrixScale(this.matrixWorld),Ts.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-Ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;oc(Es.set(-.5,-.5,0),Ss,a,xs,r,i),oc(ec.set(.5,-.5,0),Ss,a,xs,r,i),oc(tc.set(.5,.5,0),Ss,a,xs,r,i),nc.set(0,0),rc.set(1,0),ic.set(1,1);let o=e.ray.intersectTriangle(Es,ec,tc,!1,bs);if(o===null&&(oc(ec.set(-.5,.5,0),Ss,a,xs,r,i),rc.set(0,1),(o=e.ray.intersectTriangle(Es,tc,ec,!1,bs))===null))return;let s=e.ray.origin.distanceTo(bs);s<e.near||s>e.far||t.push({distance:s,point:bs.clone(),uv:Ca.getInterpolation(bs,Es,ec,tc,nc,rc,ic,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function oc(e,t,n,r,i,a){Cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ws.copy(Cs):(ws.x=a*Cs.x-i*Cs.y,ws.y=i*Cs.x+a*Cs.y),e.copy(t),e.x+=ws.x,e.y+=ws.y,e.applyMatrix4(Ts)}var sc=new H,cc=new H,lc=new H,uc=new H,dc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sc.copy(this.origin).addScaledVector(this.direction,t),sc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cc.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(cc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=uc.dot(this.direction),s=-uc.dot(lc),c=uc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cc).addScaledVector(lc,d),f}intersectSphere(e,t){if(e.radius<0)return null;sc.subVectors(e.center,this.origin);let n=sc.dot(this.direction),r=sc.dot(sc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,P=se*oe-ce*ae,le=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=ne*(P*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fc=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pc=new Tr,mc=new dc,hc=new wo,gc=new H,_c=new H,vc=new H,yc=new H,bc=new H,xc=new H,Sc=new H,Cc=new V,wc=new V,Tc=new V,Ec=new br,el=new br,tl=new H,nl=new H,G=class extends ea{constructor(e=new ss,t=new fc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){el.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ec.fromBufferAttribute(a[e],t),o?el.addScaledVector(Ec,r):el.addScaledVector(Ec.sub(n),r))}n.add(el)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),mc.copy(e.ray).recast(e.near),hc.containsPoint(mc.origin)===!1&&(mc.intersectSphere(hc,gc)===null||mc.origin.distanceToSquared(gc)>(e.far-e.near)**2)||(pc.copy(i).invert(),mc.copy(e.ray).applyMatrix4(pc),(n.boundingBox===null||mc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_c),e.getVertexAttribute(`position`,c,vc),e.getVertexAttribute(`position`,l,yc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nl.copy(s),nl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nl);return c<n.near||c>n.far?null:{distance:c,point:nl.clone(),object:e}}(e,t,n,r,_c,vc,yc,tl);if(u){let t=new H;Ca.getBarycoord(tl,_c,vc,yc,t),i&&(e.getVertexAttribute(`uv`,s,Cc),e.getVertexAttribute(`uv`,c,wc),e.getVertexAttribute(`uv`,l,Tc),u.uv=new V().addScaledVector(Cc,t.x).addScaledVector(wc,t.y).addScaledVector(Tc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cc),e.getVertexAttribute(`uv1`,c,wc),e.getVertexAttribute(`uv1`,l,Tc),u.uv1=new V().addScaledVector(Cc,t.x).addScaledVector(wc,t.y).addScaledVector(Tc,t.z)),o&&(e.getVertexAttribute(`normal`,s,bc),e.getVertexAttribute(`normal`,c,xc),e.getVertexAttribute(`normal`,l,Sc),u.normal=new H().addScaledVector(bc,t.x).addScaledVector(xc,t.y).addScaledVector(Sc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};Ca.getNormal(_c,vc,yc,n.normal),u.face=n,u.barycoord=t}return u}var il=new br,al=new br,ol=new br,sl=new br,cl=new br,ll=new H,ul=new wo,dl=new Tr,fl=new dc,pl=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=v,this.bindMatrix=new Tr,this.bindMatrixInverse=new Tr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(r),e.ray.intersectsSphere(ul)!==!1&&(dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl),this.boundingBox===null||fl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(cl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,cl),n.x=cl.x,n.y=cl.y,n.z=cl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new br,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;al.fromBufferAttribute(r.attributes.skinIndex,e),ol.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(il.copy(t),t.set(0,0,0,0)):(il.set(t.x,t.y,t.z,1),t.set(0,0,0)),il.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ol.getComponent(e);if(r!==0){let i=al.getComponent(e);sl.copy(il).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(sl,r)}}return t.isVector4&&(t.w=il.w),t.applyMatrix4(this.bindMatrixInverse)}},ml=class extends ea{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hl=class extends yr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=S,l=S,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gl=new Tr,_l=new Tr,vl=class e{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Tr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Tr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_l;gl.multiplyMatrices(i,t[r]),gl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hl(t,e,e,P,ee);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new ml),this.bones.push(i),this.boneInverses.push(new Tr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yl=class extends _o{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bl=new Tr,xl=new Tr,Sl=[],Cl=new wa,wl=new Tr,Tl=new G,El=new wo,eu=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bl),Cl.copy(e.boundingBox).applyMatrix4(bl),this.boundingBox.union(Cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bl),El.copy(e.boundingSphere).applyMatrix4(bl),this.boundingSphere.union(El)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tl.geometry=this.geometry,Tl.material=this.material,Tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(n),e.ray.intersectsSphere(El)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bl),xl.multiplyMatrices(n,bl),Tl.matrixWorld=xl,Tl.raycast(e,Sl);for(let e=0,n=Sl.length;e<n;e++){let n=Sl[e];n.instanceId=i,n.object=this,t.push(n)}Sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(r*this.count),r,this.count,de,ee));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tu=new wo,nu=new V(.5,.5),ru=new H,iu=class{constructor(e=new hs,t=new hs,n=new hs,r=new hs,i=new hs,a=new hs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tu)}intersectsSprite(e){return tu.center.set(0,0,0),tu.radius=.7071067811865476+nu.distanceTo(e.center),tu.applyMatrix4(e.matrixWorld),this.intersectsSphere(tu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ru.x=r.normal.x>0?e.max.x:e.min.x,ru.y=r.normal.y>0?e.max.y:e.min.y,ru.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new Tr,ou=class e{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new iu),n[e].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new iu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},su=class extends yr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cu=class extends yr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lu=class extends yr{constructor(e,t,n=N,r,i,a,o=S,s=S,c,l=le,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uu=class extends lu{constructor(e,t=N,n=301,r,i,a=S,o=S,s,c=le){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},du=class extends yr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fu=class e extends ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new bo(c,3)),this.setAttribute(`normal`,new bo(l,3)),this.setAttribute(`uv`,new bo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pu=class e extends ss{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new bo(a,3)),this.setAttribute(`normal`,new bo(o,3)),this.setAttribute(`uv`,new bo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mu=class e extends ss{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new bo(u,3)),this.setAttribute(`normal`,new bo(d,3)),this.setAttribute(`uv`,new bo(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class e extends mu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gu=class e extends ss{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new bo(i,3)),this.setAttribute(`normal`,new bo(i.slice(),3)),this.setAttribute(`uv`,new bo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_u=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new Tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vu=class extends _u{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends vu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bu=new H,xu=new H,Su=new n,Cu=new n,wu=new n,r=class extends _u{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(xu.subVectors(n[0],n[1]).add(n[0]),s=xu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(bu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=bu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Su.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Cu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),wu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Su.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Cu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),wu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Su.calc(o),Cu.calc(o),wu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ed(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function td(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var nd=class extends _u{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends _u{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(td(e,n.x,r.x,i.x,a.x),td(e,n.y,r.y,i.y,a.y),td(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends _u{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends _u{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends _u{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends _u{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(ed(e,n.x,r.x,i.x),ed(e,n.y,r.y,i.y),ed(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends _u{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Eu(a,o.x,s.x,c.x,l.x),Eu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:nd,CubicBezierCurve3:rd,EllipseCurve:vu,LineCurve:id,LineCurve3:ad,QuadraticBezierCurve:od,QuadraticBezierCurve3:sd,SplineCurve:cd}),ud=class extends _u{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ld[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ld[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},dd=class extends ud{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new id(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new od(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nd(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new vu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fd=class extends dd{constructor(e){super(e),this.uuid=Sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dd().fromJSON(n))}return this}};function pd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=md(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=md(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Td(o))}i.sort(xd);for(let e=0;e<i.length;e++)n=Sd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gd(a,o,n,s,c,l,0),o}function md(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uf(i/r|0,e[i],e[i+1],a);return a&&rf(a,a.next)&&(df(a),a=a.next),a}function hd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(rf(n,n.next)||nf(n.prev,n,n.next)===0)){if(df(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=wd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vd(e,r,i,a):_d(e))t.push(c.i,e.i,l.i),df(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=yd(hd(e),t),gd(e,t,n,r,i,a,2)):o===2&&bd(e,t,n,r,i,a):gd(hd(e),t,n,r,i,a,1);break}}}function _d(e){let t=e.prev,n=e.next;if(nf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ef(r,o,i,s,a,c,p.x,p.y)&&nf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vd(e,t,n,r){let i=e.prev,a=e.next;if(nf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=wd(f,p,t,n,r),_=wd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ef(o,l,s,u,c,d,v.x,v.y)&&nf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ef(o,l,s,u,c,d,y.x,y.y)&&nf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!rf(r,i)&&af(r,n,n.next,i)&&cf(r,i)&&cf(i,r)&&(t.push(r.i,n.i,i.i),df(n),df(n.next),n=e=i),n=n.next}while(n!==e);return hd(n)}function bd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&tf(o,e)){let s=lf(o,e);o=hd(o,o.next),s=hd(s,s.next),gd(o,t,n,r,i,a,0),gd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Sd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(rf(e,n))return n;do{if(rf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ed(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);cf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=lf(n,e);return hd(r,r.next),hd(n,n.next)}function Cd(e,t){return nf(e.prev,e,t.prev)<0&&nf(t.next,e,e.next)<0}function wd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Td(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ed(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ef(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ed(e,t,n,r,i,a,o,s)}function tf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&af(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(cf(e,t)&&cf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(nf(e.prev,e,t.prev)||nf(e,t.prev,t))||rf(e,t)&&nf(e.prev,e,e.next)>0&&nf(t.prev,t,t.next)>0)}function nf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function rf(e,t){return e.x===t.x&&e.y===t.y}function af(e,t,n,r){let i=sf(nf(e,t,n)),a=sf(nf(e,t,r)),o=sf(nf(n,r,e)),s=sf(nf(n,r,t));return!!(i!==a&&o!==s||i===0&&of(e,n,t)||a===0&&of(e,r,t)||o===0&&of(n,e,r)||s===0&&of(n,t,r))}function of(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sf(e){return e>0?1:e<0?-1:0}function cf(e,t){return nf(e.prev,e,e.next)<0?nf(e,t,e.next)>=0&&nf(e,e.prev,t)>=0:nf(e,t,e.prev)<0||nf(e,e.next,t)<0}function lf(e,t){let n=ff(e.i,e.x,e.y),r=ff(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uf(e,t,n,r){let i=ff(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function df(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ff(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var pf=class{static triangulate(e,t,n=2){return pd(e,t,n)}},mf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];hf(e),gf(n,e);let a=e.length;t.forEach(hf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,gf(n,t[e]);let o=pf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function hf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function gf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _f=class e extends ss{constructor(e=new fd([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new bo(r,3)),this.setAttribute(`uv`,new bo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?vf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;mf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];mf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=mf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=mf.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);P(o[0]),P(o[1]),P(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);P(s[0]),P(s[1]),P(s[3]),P(s[1]),P(s[2]),P(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function P(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ld[i.type]().fromJSON(i)),new e(r,t.options)}},vf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},yf=class e extends gu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bf=class e extends ss{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new bo(a,3)),this.setAttribute(`uv`,new bo(o,2)),this.setAttribute(`normal`,new bo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xf=class e extends gu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sf=class e extends ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new bo(p,3)),this.setAttribute(`normal`,new bo(m,3)),this.setAttribute(`uv`,new bo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cf=class e extends ss{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new bo(p,3)),this.setAttribute(`normal`,new bo(m,3)),this.setAttribute(`uv`,new bo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wf=class e extends ss{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new bo(c,3)),this.setAttribute(`normal`,new bo(l,3)),this.setAttribute(`uv`,new bo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Tf=class e extends ss{constructor(e=new sd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new bo(u,3)),this.setAttribute(`normal`,new bo(d,3)),this.setAttribute(`uv`,new bo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ld[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ef(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tp(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ep(e){let t={};for(let n=0;n<e.length;n++){let r=Ef(e[n]);for(let e in r)t[e]=r[e]}return t}function tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function np(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lr.workingColorSpace}var rp={clone:Ef,merge:ep},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,op=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ef(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new br().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sp=class extends op{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cp=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lp=class extends cp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},up=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dp=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hp=class extends mp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Et,endingEnd:Et}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case en:i=e,o=2*t-n;break;case tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case en:a=e,s=2*n-t;break;case tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_p=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vp=class extends mp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xp(n,t,g,y,r);i[p]=yp(x,o,_,b,m)}return i}};function yp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fp(t,this.TimeBufferType),this.values=fp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fp(e.times,Array),values:fp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pp(e.settings)&&(n.settings={inTangents:fp(e.settings.inTangents,Array),outTangents:fp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case St:t=this.InterpolantFactoryMethodDiscrete;break;case Ct:t=this.InterpolantFactoryMethodLinear;break;case wt:t=this.InterpolantFactoryMethodSmooth;break;case Tt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return St;case this.InterpolantFactoryMethodLinear:return Ct;case this.InterpolantFactoryMethodSmooth:return wt;case this.InterpolantFactoryMethodBezier:return Tt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pp(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pp(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sp.prototype.ValueTypeName=``,Sp.prototype.TimeBufferType=Float32Array,Sp.prototype.ValueBufferType=Float32Array,Sp.prototype.DefaultInterpolation=Ct;var Tp=class extends Sp{constructor(e,t,n){super(e,t,n)}};Tp.prototype.ValueTypeName=`bool`,Tp.prototype.ValueBufferType=Array,Tp.prototype.DefaultInterpolation=St,Tp.prototype.InterpolantFactoryMethodLinear=void 0,Tp.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};Ep.prototype.ValueTypeName=`color`;var em=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`number`;var tm=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rr.slerpFlat(i,0,a,c-o,a,c,s);return i}},nm=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tm(this.times,this.values,this.getValueSize(),e)}};nm.prototype.ValueTypeName=`quaternion`,nm.prototype.InterpolantFactoryMethodSmooth=void 0;var rm=class extends Sp{constructor(e,t,n){super(e,t,n)}};rm.prototype.ValueTypeName=`string`,rm.prototype.ValueBufferType=Array,rm.prototype.DefaultInterpolation=St,rm.prototype.InterpolantFactoryMethodLinear=void 0,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}};im.prototype.ValueTypeName=`vector`;var am=class extends ea{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},om=class extends am{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sm=new Tr,cm=new H,lm=new H,um=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=O,this.map=null,this.mapPass=null,this.matrix=new Tr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new iu,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new br(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dm=new H,fm=new rr,pm=new H,mm=class extends ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Tr,this.projectionMatrix=new Tr,this.projectionMatrixInverse=new Tr,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hm=new H,gm=new V,_m=new V,vm=class extends mm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(bn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hm.x,hm.y).multiplyScalar(-e/hm.z),hm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hm.x,hm.y).multiplyScalar(-e/hm.z)}getViewSize(e,t){return this.getViewBounds(e,gm,_m),t.subVectors(_m,gm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ym=class extends um{constructor(){super(new vm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bm=class extends am{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ym}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xm=class extends um{constructor(){super(new vm(90,1,.5,500)),this.isPointLightShadow=!0}},Sm=class extends am{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new xm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cm=class extends mm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wm=class extends ss{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Tm=-90,Em=1,eh=class extends ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vm(Tm,Em,e,t);r.layers=this.layers,this.add(r);let i=new vm(Tm,Em,e,t);i.layers=this.layers,this.add(i);let a=new vm(Tm,Em,e,t);a.layers=this.layers,this.add(a);let o=new vm(Tm,Em,e,t);o.layers=this.layers,this.add(o);let s=new vm(Tm,Em,e,t);s.layers=this.layers,this.add(s);let c=new vm(Tm,Em,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},th=class extends vm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nh=RegExp(`[\\[\\]\\.:\\/]`,`g`),rh=`[^\\[\\]\\.:\\/]`,ih=`((?:WC+[\\/:])*)`.replace(`WC`,rh),ah=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rh),oh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rh),sh=RegExp(`^`+ih+`([^\\[\\]:\\/]+)?`+ah+oh+`$`),ch=[`material`,`materials`,`bones`,`map`],lh=[`__proto__`,`constructor`,`prototype`],uh=class{constructor(e,t,n){let r=n||dh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nh,``)}static parseTrackName(e){let t=sh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ch.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lh.includes(r)||lh.includes(n.objectIndex)||lh.includes(i)||lh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dh.Composite=uh,dh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dh.prototype.GetterByBindingType=[dh.prototype._getValue_direct,dh.prototype._getValue_array,dh.prototype._getValue_arrayElement,dh.prototype._getValue_toArray],dh.prototype.SetterByBindingTypeAndVersioning=[[dh.prototype._setValue_direct,dh.prototype._setValue_direct_setNeedsUpdate,dh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_array,dh.prototype._setValue_array_setNeedsUpdate,dh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_arrayElement,dh.prototype._setValue_arrayElement_setNeedsUpdate,dh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dh.prototype._setValue_fromArray,dh.prototype._setValue_fromArray_setNeedsUpdate,dh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fh=new Tr,ph=class{constructor(e,t,n=0,r=1/0){this.ray=new dc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new li,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(e,t=!0,n=[]){return hh(e,this,n,t),n.sort(mh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hh(e[r],this,n,t);return n.sort(mh),n}};function mh(e,t){return e.distance-t.distance}function hh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hh(r[e],t,n,!0)}}function gh(e,t,n,r){let i=function(e){switch(e){case O:case k:return{byteLength:1,components:1};case j:case A:case te:return{byteLength:2,components:1};case ne:case re:return{byteLength:2,components:4};case N:case M:case ee:return{byteLength:4,components:1};case ae:case oe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case se:return e*t;case de:case fe:return e*t/i.components*i.byteLength;case pe:case me:return e*t*2/i.components*i.byteLength;case ce:return e*t*3/i.components*i.byteLength;case P:case he:return e*t*4/i.components*i.byteLength;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:case Ce:return Math.max(e,16)*Math.max(t,8)/4;case be:case Se:return Math.max(e,8)*Math.max(t,8)/2;case we:case Te:case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ee:case nt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case at:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ot:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case st:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case F:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ht:case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vt:case yt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bt:case xt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _h(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var yh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},bh=class extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fu(5,5,5),i=new op({name:`CubemapFromEquirect`,uniforms:Ef(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=T),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eh(1,10,null),this._boxMesh=new G(new fu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sh(e,t,n){return new bh(e,{minFilter:D,generateMipmaps:t,type:te,colorSpace:an,depthBuffer:n})}function Ch(e,t,n){return new op({name:e,uniforms:t,vertexShader:yh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wh(e){return Ch(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Th(e){return Ch(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eh=256,eg=256,tg=512,ng=class{constructor(e){this._cubeMapGenerator=new xh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Tn(6/i),16),Eh),o=Math.min(2*a,eg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sh(a,!1,!1),n.texture.minFilter=T);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ch(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tn(n),eg),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},rg={basic:{uniforms:ep([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:yh.meshbasic_vert,fragmentShader:yh.meshbasic_frag},lambert:{uniforms:ep([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:yh.meshlambert_vert,fragmentShader:yh.meshlambert_frag},phong:{uniforms:ep([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yh.meshphong_vert,fragmentShader:yh.meshphong_frag},standard:{uniforms:ep([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yh.meshphysical_vert,fragmentShader:yh.meshphysical_frag},toon:{uniforms:ep([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:yh.meshtoon_vert,fragmentShader:yh.meshtoon_frag},matcap:{uniforms:ep([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:yh.meshmatcap_vert,fragmentShader:yh.meshmatcap_frag},points:{uniforms:ep([q.points,q.fog]),vertexShader:yh.points_vert,fragmentShader:yh.points_frag},dashed:{uniforms:ep([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yh.linedashed_vert,fragmentShader:yh.linedashed_frag},depth:{uniforms:ep([q.common,q.displacementmap]),vertexShader:yh.depth_vert,fragmentShader:yh.depth_frag},normal:{uniforms:ep([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:yh.meshnormal_vert,fragmentShader:yh.meshnormal_frag},sprite:{uniforms:ep([q.sprite,q.fog]),vertexShader:yh.sprite_vert,fragmentShader:yh.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yh.background_vert,fragmentShader:yh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:yh.backgroundCube_vert,fragmentShader:yh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yh.cube_vert,fragmentShader:yh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yh.equirect_vert,fragmentShader:yh.equirect_frag},distance:{uniforms:ep([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yh.distance_vert,fragmentShader:yh.distance_frag},shadow:{uniforms:ep([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:yh.shadow_vert,fragmentShader:yh.shadow_frag}};rg.physical={uniforms:ep([rg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:yh.meshphysical_vert,fragmentShader:yh.meshphysical_frag};var ig={r:0,b:0,g:0},ag=new Tr,og=new U;og.set(-1,0,0,0,1,0,0,0,1);function sg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ng(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ig,np(e)),n.buffers.color.setClear(ig.r,ig.g,ig.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new fu(1,1,1),new op({name:`BackgroundCubeMaterial`,uniforms:Ef(rg.backgroundCube.uniforms),vertexShader:rg.backgroundCube.vertexShader,fragmentShader:rg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(og),l.material.toneMapped=lr.getTransfer(i.colorSpace)!==sn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Sf(2,2),new op({name:`BackgroundMaterial`,uniforms:Ef(rg.background.uniforms),vertexShader:rg.background.vertexShader,fragmentShader:rg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lr.getTransfer(i.colorSpace)!==sn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function lg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ug(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hs,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fg=256,pg=3,mg=20,hg=256,gg=16,_g=3,vg=new H,yg=new W,bg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yg));let h=new eh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fg,Tn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-pg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ch(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hg}u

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
	`),this._integrationMaterial=Ch(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_g)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ch(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?yo:vo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function Eg(e,t,n){let r=new WeakMap,i=new br;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cr(h,p,m,u);g.type=ee,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n_(e,t,n,r,i,a){let o=new Sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ss;u.setAttribute(`position`,new bo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new bo([0,2,0,0,2,0],2));let d=new sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Cm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sr(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}),c=new Sr(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lu(t,n),a===!0&&(l.format=ue,l.type=ie)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},lr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r_=new yr,i_=new lu(1,1),a_=new uu(1),o_=new Cr,s_=new e,c_=new su,l_=[],u_=[],d_=new Float32Array(16),f_=new Float32Array(9),p_=new Float32Array(4);function m_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l_[i];if(a===void 0&&(a=new Float32Array(i),l_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function __(e,t){let n=u_[t];n===void 0&&(n=new Int32Array(t),u_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2fv(this.addr,t),g_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h_(n,t))return;e.uniform3fv(this.addr,t),g_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4fv(this.addr,t),g_(n,t)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;p_.set(r),e.uniformMatrix2fv(this.addr,!1,p_),g_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;f_.set(r),e.uniformMatrix3fv(this.addr,!1,f_),g_(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;d_.set(r),e.uniformMatrix4fv(this.addr,!1,d_),g_(n,r)}}function T_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2iv(this.addr,t),g_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3iv(this.addr,t),g_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4iv(this.addr,t),g_(n,t)}}function n1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2uiv(this.addr,t),g_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3uiv(this.addr,t),g_(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4uiv(this.addr,t),g_(n,t)}}function o1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_,n.setTexture2D(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s_,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_,n.setTextureCube(t||a,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o_,i)}function d1(e,t){e.uniform1fv(this.addr,t)}function f1(e,t){let n=m_(t,this.size,2);e.uniform2fv(this.addr,n)}function p1(e,t){let n=m_(t,this.size,3);e.uniform3fv(this.addr,n)}function m1(e,t){let n=m_(t,this.size,4);e.uniform4fv(this.addr,n)}function h1(e,t){let n=m_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g1(e,t){let n=m_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _1(e,t){let n=m_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v1(e,t){e.uniform1iv(this.addr,t)}function y1(e,t){e.uniform2iv(this.addr,t)}function b1(e,t){e.uniform3iv(this.addr,t)}function x1(e,t){e.uniform4iv(this.addr,t)}function S1(e,t){e.uniform1uiv(this.addr,t)}function C1(e,t){e.uniform2uiv(this.addr,t)}function w1(e,t){e.uniform3uiv(this.addr,t)}function T1(e,t){e.uniform4uiv(this.addr,t)}function E1(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s_,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o_,a[e])}var r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}(t.type)}},a0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o0=/(\w+)(\])?(\[|\.)?/g;function s0(e,t){e.seq.push(t),e.map[t.id]=t}function c0(e,t,n){let r=e.name,i=r.length;for(o0.lastIndex=0;;){let a=o0.exec(r),o=o0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s0(n,l===void 0?new r0(s,e,t):new i0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a0(s),s0(n,e)),n=e}}}var l0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d0=37297,f0=0,p0=new U;function m0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g0=new H;function _0(e){return e!==``}function v0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function x0(e){return e.replace(b0,S0)}function S0(e,t){let n=yh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x0(n)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(e){return e.replace(C0,T0)}function T0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ev={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},tv={302:`ENVMAP_MODE_REFRACTION`},nv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ev[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:nv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_0).join(`
`)).length>0&&(g+=`
`)):(h=[E0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_0).join(`
`),g=[E0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yh.colorspace_pars_fragment,function(e,t){let n=function(e){lr._getMatrix(p0,lr.workingColorSpace,e);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(lr.getTransfer(e)){case on:return[t,`LinearTransferOETF`];case sn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lr.getLuminanceCoefficients(g0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g0.x.toFixed(4)}, ${g0.y.toFixed(4)}, ${g0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_0).join(`
`)),o=x0(o),o=v0(o,n),o=y0(o,n),s=x0(s),s=v0(s,n),s=y0(s,n),o=w0(o),s=w0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u0(i,i.VERTEX_SHADER,v),x=u0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m0(i,b,`vertex`),n=m0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var iv=0,av=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ov(e),t.set(e,n)),n}},ov=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(e,t,n,r,i,a){let o=new li,s=new av,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&lr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&lr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rg[t];n=rp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lv),r.length>1&&r.sort(t||uv),i.length>1&&i.sort(t||uv)}}}function fv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dv,e.set(t,[i])):n>=r.length?(i=new dv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var mv=0;function hv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gv(e){let t=new pv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new Tr,o=new Tr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=mv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _v(e){let t=new gv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _v(e),t.set(n,[a])):r>=i.length?(a=new _v(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,xv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Sv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cv=new Tr,wv=new H,Tv=new H;function Ev(e,t,n){let r=new iu,i=new V,a=new V,o=new br,s=new up,c=new dp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new op({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:yv,fragmentShader:bv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ss;m.setAttribute(`position`,new _o(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sr(i.x,i.y,{format:pe,type:te,minFilter:T,magFilter:T,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lu(i.x,i.y,ee),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=le,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S}else l.isPointLight?(d.map=new bh(i.x),d.map.depthTexture=new uu(i.x,N)):(d.map=new Sr(i.x,i.y),d.map.depthTexture=new lu(i.x,i.y,N)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=le,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wv.setFromMatrixPosition(l.matrixWorld),e.position.copy(wv),Tv.copy(e.position),Tv.add(xv[t]),e.up.copy(Sv[t]),e.lookAt(Tv),e.updateMatrixWorld(),n.makeTranslation(-wv.x,-wv.y,-wv.z),Cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sr(i.x,i.y,{format:pe,type:te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ey(e,t){let n=new function(){let t=!1,n=new br,r=null,i=new br(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new br().fromArray(te),ie=new br().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ty(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):dn(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?on:lr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=j(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=N(o,h),w;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=M(o.format===ue,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=o.mipmaps,b&&x){w.length>0&&C++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[y]:e.REPEAT,[b]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},de={[S]:e.NEAREST,[C]:e.NEAREST_MIPMAP_NEAREST,[w]:e.NEAREST_MIPMAP_LINEAR,[T]:e.LINEAR,[E]:e.LINEAR_MIPMAP_NEAREST,[D]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&hn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=S,s=s!==1003&&s!==1006&&a.mipmaps.length>0?C:S),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,x=u.dataReady,S=N(o,r);if(o.isDepthTexture)h=M(o.format===ue,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,h,r.width,r.height),x&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(y){if(x){if(o.layerUpdates.size>0){let r=gh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,h,r.width,r.height,r.depth),x){if(o.layerUpdates.size>0){let t=gh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,h,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<S;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(y&&b){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,S,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(y){if(b){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,S,h,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function ny(e,t){return{convert:function(n,r=``){let i,a=lr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,ay=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new op({vertexShader:ry,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oy=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ay,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new vm;T.viewport=new br;let E=new vm;E.viewport=new br;let D=[T,E],k=new th,A=null,j=null;function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ue:le,a=_.stencil?ie:N);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sr(d.textureWidth,d.textureHeight,{format:P,type:O,depthTexture:new lu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sr(f.framebufferWidth,f.framebufferHeight,{format:P,type:O,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=E.near=T.near=t,k.far=E.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let re=null,ae=new _h;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vm,o.layers.enable(n),o.viewport=new br,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new du,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},sy=new Tr,cy=new U;cy.set(-1,0,0,0,1,0,0,0,1);function ly(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,np(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function uy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fy=null,py=class{constructor(e={}){let{canvas:t=function(){let e=dn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=O}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([he,me,fe]),g=new Set([O,N,j,ie,ne,re]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,S=null,C=[],w=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,M=null,ee=null,ae=null,oe=null;this._outputColorSpace=rn;let se=0,ce=0,P=null,le=-1,ue=null,de=new br,ge=new br,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new br(0,0,be,xe),Ee=new br(0,0,be,xe),et=!1,tt=new iu,nt=new ou,rt=!1,it=!1,at=new Tr,ot=new H,st=new br,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return P===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){ft=new Sg(F),ft.init(),an=new ny(F,ft),pt=new ug(F,ft,e,an),I=new ey(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ee=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),mt=new Tg(F),L=new cv,ht=new ty(F,ft,I,L,pt,an,mt),gt=new xg(k),_t=new vh(F),on=new cg(F,_t),vt=new Cg(F,_t,mt,on),yt=new e_(F,vt,_t,on,mt),en=new Eg(F,pt,ht),wt=new dg(L),bt=new sv(k,gt,ft,pt,on,wt),xt=new ly(k,L),St=new fv,Ct=new vv(ft),Et=new sg(k,gt,I,yt,p,s),Tt=new Ev(k,yt,pt),sn=new uy(F,mt,pt,I),tn=new lg(F,ft,mt),nn=new wg(F,ft,mt),mt.programs=bt.programs,k.capabilities=pt,k.extensions=ft,k.properties=L,k.renderLists=St,k.shadowMap=Tt,k.state=I,k.info=mt}m!==1009&&(E=new n_(m,t.width,t.height,o,r,i));let ln=new oy(k,F);function fn(e){e.preventDefault(),pn(`WebGLRenderer: Context Lost.`),A=!0}function mn(){pn(`WebGLRenderer: Context Restored.`),A=!1;let e=mt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;cn(),mt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function hn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function _n(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(de.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),E!==null&&E.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),L.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),on.dispose(),sn.dispose(),bt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,yn),ln.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?k.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),x=S.state.lights;if(rt===!0&&(it===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let C=!1,w=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==x.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?C=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?C=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(S.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(w=!0):C=!0:C=!0:(C=!0,v.__version=r.version);let E=v.currentProgram;(C===!0||w===!0)&&(E=w===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):er(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,E,v));let D=!1,O=!1,A=!1,j=E.getUniforms(),N=v.uniforms;if(I.useProgram(E.program)&&(A=O=D=!0),r.id!==le&&(le=r.id,O=!0),D||ue!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),j.setValue(F,`projectionMatrix`,e.projectionMatrix),j.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=j.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&j.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&j.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,A=O=!0)}if(v.needsLights&&(x.state.sunShadowMap.length>0&&j.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&j.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&j.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&j.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){j.setOptional(F,i,`bindMatrix`),j.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),j.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(j.setOptional(F,i,`batchingTexture`),j.setValue(F,`batchingTexture`,i._matricesTexture,ht),j.setOptional(F,i,`batchingIdTexture`),j.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),j.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&j.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,E),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,j.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(fy===null&&(fy=new hl(dy,16,16,pe,te),fy.name=`DFG_LUT`,fy.minFilter=T,fy.magFilter=T,fy.wrapS=b,fy.wrapT=b,fy.generateMipmaps=!1,fy.needsUpdate=!0),fy)),O){if(j.setValue(F,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,A),a&&r.fog===!0&&xt.refreshFogUniforms(N,a),xt.refreshMaterialUniforms(N,r,Se,xe,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}l0.upload(F,tr(v),N,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l0.upload(F,tr(v),N,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&j.setValue(F,`center`,i.center),j.setValue(F,`modelViewMatrix`,i.modelViewMatrix),j.setValue(F,`normalMatrix`,i.normalMatrix),j.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,E),sn.bind(n,E)}}return E}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),S=Ct.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),M!==null&&M.updateLights(S.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),M!==null&&Tt.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),S=w.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new _h;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=yt.update(e),a=e.material;a.visible&&x.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,st.z,s,t)}}else a.visible&&x.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function B(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),rt===!0&&wt.setGlobalState(k.clippingPlanes,n),r&&I.viewport(de.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new Sr(1,1,{generateMipmaps:!0,type:e?te:O,minFilter:D,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lr.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(ve),(ye=k.getClearAlpha())<1&&k.setClearColor(0xffffff,.5),k.clear(),lt&&Et.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),rt===!0&&wt.setGlobalState(k.clippingPlanes,r),wn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),k.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,k),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function V(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,ln.setAnimationLoop(e),e===null?xn.stop():xn.start()},ln.addEventListener(`sessionstart`,yn),ln.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;M!==null&&M.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=E!==null&&(P===null||n)&&E.begin(k,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,P),S=Ct.get(e,w.length),S.init(t),S.state.textureUnits=ht.getTextureUnits(),w.push(S),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,un,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),x=St.get(e,C.length),x.init(),C.push(x),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,k.sortObjects)}Sn(e,t,0,k.sortObjects),x.finish(),M!==null&&M.updateLights(S.state.lightsArray),k.sortObjects===!0&&x.sort(Ce,we),(lt=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&Et.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=S.state.shadowsArray;if(Tt.render(i,e,t),rt===!0&&wt.endShadows(),(r&&E.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];B(x,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&Et.render(e),B(x,e,t)}P!==null&&ce===0&&(ht.updateMultisampleRenderTarget(P),ht.updateRenderTargetMipmap(P)),r&&E.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),on.resetDefaultState(),le=-1,ue=null,w.pop(),w.length>0?(S=w[w.length-1],ht.setTextureUnits(S.state.textureUnits),rt===!0&&wt.setGlobalState(k.clippingPlanes,S.state.camera)):S=null,C.pop(),x=C.length>0?C[C.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(de),I.scissor(ge),I.setScissorTest(_e),le=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else de.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=ee),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(de),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=V(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=V(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,P=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lr._getDrawingBufferColorSpace(e),t.unpackColorSpace=lr._getUnpackColorSpace()}},my=new H(-.2,.2,-.07),hy=[.46,.36,.28],gy=[new H(-.27,.96,0),new H(-.03,1,.03),new H(.19,.95,.01),new H(.38,.85,-.04)],_y=[[.45,.27,.22],[.5,.31,.23],[.46,.29,.23],[.36,.21,.2]],vy={spread:[-.5,.5],bends:[[-.5,1.75],[-.1,2],[-.15,1.5]]},yy=new H(1,0,0),by=new H(0,1,0),xy=new H(0,0,1),Sy=(e,[t,n])=>Math.min(n,Math.max(t,e));function Cy([e,...t]){let n=t.map(e=>new rr().setFromAxisAngle(yy,-e));return n[0].multiply(new rr().setFromAxisAngle(xy,-e)),n}var wy=.8;function Ty({image:e,world:t},n){let r=e.map(({x:e,y:t,z:r})=>({x:-e*n,y:t,z:r*n})),i=e=>{let[t,n]=[e.reduce((e,t)=>e+t.x,0)/e.length,e.reduce((e,t)=>e+t.y,0)/e.length];return Math.hypot(...e.flatMap(e=>[e.x-t,e.y-n]))},a=i(r)/(i(t)||1);return r.map((e,n)=>({...e,z:e.z*wy+(t[n].z-t[0].z)*a*.19999999999999996}))}var Ey=.5,e2=[2.6,3],t2=class{side=0;left=!1;update(e,t=0){let n=n2(e,!1),r=n.raw.reduce((e,[,,t,n])=>e+Sy(t+n,[-1,1]),0);this.side=Sy(Number.isFinite(t)?this.side*.95+r+t*.5:t,[-6,6]),Math.abs(this.side)>(this.side<0===this.left?0:3)&&(this.left=this.side<0);let{raw:i,...a}=this.left?n2(e,!0):n;return a}reset(){this.side=0}};function n2(e,t){let n=e.map(({x:e,y:n,z:r})=>new H(t?e:-e,-n,r)),r=r2(n[0],n[9],by),i=n[17].clone().sub(n[5]).cross(r);i.lengthSq()<1e-12&&i.copy(xy),i.normalize();let a=new rr().setFromRotationMatrix(new Tr().makeBasis(r.clone().cross(i).normalize(),r,i)).normalize(),o=a.clone().invert(),s=(e,t)=>r2(n[e],n[t],r).applyQuaternion(o),c=[5,9,13,17].map(e=>{let t=s(e,e+1),n=[Math.asin(Sy(t.x,[-1,1])),Math.atan2(-t.z,t.y)],r=Cy([n[0],n[1],0,0])[0];for(let[t,i]of[[e+1,e+2],[e+2,e+3]]){let e=s(t,i).applyQuaternion(r.clone().invert()),a=Math.atan2(-e.z,e.y);n.push(a),r.multiply(new rr().setFromAxisAngle(yy,-a))}return n}),l=n[0].distanceTo(n[9])||1;return{left:t,touch:c.map(([,...e],t)=>{let r=n[8+t*4].clone().sub(n[4]).divideScalar(l).length(),i=e.reduce((e,t)=>e+t,0);return Sy((Ey-r)/.14,[0,1])*Sy((e2[1]-i)/(e2[1]-e2[0]),[0,1])}),palm:a.toArray(),fingers:c.map(([e,...t])=>[Sy(e,vy.spread),...t.map((e,t)=>Sy(e,vy.bends[t]))]),thumb:[[1,2],[2,3],[3,4]].map(([e,t])=>s(e,t).toArray()),raw:c}}function r2(e,t,n){let r=t.clone().sub(e);return r.lengthSq()<1e-12?n.clone():r.normalize()}var i2=[[-.13,.1,.2,.12],[-.02,.14,.24,.14],[.08,.18,.28,.16],[.22,.2,.3,.18]],a2=[[-.02,1.4,1.75,1],[0,1.45,1.75,1],[.02,1.48,1.72,1],[.05,1.5,1.65,1]],o2=[[-.7,.68,-.22],[-.52,.84,-.14],[-.42,.9,-.12]],s2=[[-.42,.76,-.5],[.12,.8,-.59],[.74,.48,-.47]],c2=(e,t,n)=>e+(t-e)*n;function l2([e,...t]){return{left:!1,touch:[0,0,0,0],palm:[0,0,0,1],fingers:i2.map((e,n)=>e.map((e,r)=>c2(e,a2[n][r],t[n]))),thumb:o2.map((t,n)=>new H(...t.map((t,r)=>c2(t,s2[n][r],e))).normalize().toArray())}}function u2({left:e,palm:t,fingers:n,thumb:r}){let i=[new H],a=my.clone();i.push(a.clone()),r.forEach((e,t)=>i.push(a.addScaledVector(new H(...e),hy[t]).clone())),n.forEach((e,t)=>{let n=new H(gy[t].x+.03,gy[t].y,0);i.push(n.clone());let r=new rr;Cy(e).forEach((e,a)=>{r.multiply(e),i.push(n.addScaledVector(by.clone().applyQuaternion(r),_y[t][a]).clone())})});let o=new rr(...t);return i.map(t=>(t.applyQuaternion(o).multiplyScalar(.09),{x:e?t.x:-t.x,y:-t.y,z:t.z}))}var d2=class{minCutoff;beta;value=null;speed=0;t=0;constructor(e=1.6,t=6){this.minCutoff=e,this.beta=t}filter(e,t){let n=(t-this.t)/1e3;return this.value===null||n<=0?this.value??=e:(this.speed+=f2(1,n)*((e-this.value)/n-this.speed),this.value+=f2(this.minCutoff+this.beta*Math.abs(this.speed),n)*(e-this.value)),this.t=t,this.value}reset(){this.value=null,this.speed=0}};function f2(e,t){let n=2*Math.PI*e*t;return n/(n+1)}var p2={visible:!1,x:.5,y:.5,curl:0,grabbing:!1,slam:null,fingers:[0,0,0,0,0],sign:null,pose:null},m2=1,h2=200,g2=8,_2=.3,v2=8,y2=1,b2=250,x2=.7,S2=.45,C2=.3,w2=1,T2=2,E2=2.5,e4=6,t4=.7,n4=320,r4={x0:.2,x1:.8,y0:.2,y1:.8},i4=0,a4=9,o4=class{size=0;path=[];last=null;others=[];seenAt=-1/0;armed=!0;slammedAt=-1/0;unsure=null;missed=!1;changing=0;smoothX=new d2;smoothY=new d2;smoothKnuckles=new d2;signs=new _;poser=new t2;state=p2;update(e){let t=this.choose(e);return this.state={...this.state,slam:null},t?this.follow(t,e):this.miss(e),this.state}choose({hands:e,t,aspect:n}){let r=e.map(e=>({hand:e,t,...c4(e.image,n),length:l4(e.image,n)})),i=this.last;if(!i||t-this.seenAt>=300){let e=r.reduce((e,t)=>e&&e.length>=t.length?e:t,null);return this.others=r.filter(t=>t!==e),e?.hand??null}let a=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y)/this.size,o=new Set;for(let e of this.others){let t=r.filter(t=>!o.has(t)&&a(t,e)<t4&&a(t,e)<a(t,i)).sort((t,n)=>a(t,e)-a(n,e))[0];t&&o.add(t)}let s=Math.min(e4,E2*Math.max(1,(t-this.seenAt)/50)),c=r.filter(e=>!o.has(e)&&a(e,i)<=s).sort((e,t)=>a(e,i)-a(t,i))[0],l=r.filter(e=>e!==c);return l.length?this.others=l:c&&e.length===1&&(this.others=this.others.filter(e=>t-e.t<300)),c?.hand??null}follow(e,{t,aspect:n}){this.state.visible||(this.smoothX.reset(),this.smoothY.reset(),this.smoothKnuckles.reset(),this.path=[],this.size=0);let r=l4(e.image,n);this.size=this.size?this.size+.15*(r-this.size):r,this.seenAt=t;let i={t,...c4(e.image,n)};for(this.last=i,this.path.push(i);t-this.path[0].t>n4;)this.path.shift();this.state.visible=!0,this.state.x=this.smoothX.filter(u4(i.x/n),t),this.state.y=this.smoothY.filter(d4(i.y),t),this.state.knuckles=this.smoothKnuckles.filter(d4((e.image[5].y+e.image[17].y)/2,-1),t),this.state.pose=this.poser.update(Ty(e,n),e.side),this.state.fingers=function(e){let t=(t,n)=>Math.hypot(e[t].x-e[n].x,e[t].y-e[n].y,e[t].z-e[n].z),n=f.map(e=>g((1.85-t(e+3,d)/t(e,d))/.95));return[g((1.65-t(4,17)/t(5,17))/.6),...n]}(e.world);let a=function(e,t,n){let[r,...i]=t,a=i.map(e=>e<p?!0:e>m?!1:null);if(a.includes(null))return null;let o=a.map(e=>e?`1`:`0`).join(``);if(o===`1000`)return`one`;if(o===`1100`)return`two`;if(o===`1110`)return`three`;if(o===`1111`)return r>m?`four`:null;if(o===`0000`){let t=Math.min(...e.filter((e,t)=>t>4).map(e=>e.y));return e[4].y<t-.25*n?`thumbsUp`:null}return null}(e.image,this.state.fingers,this.size);this.grab(this.state.fingers,a===`thumbsUp`),this.state.sign=this.signs.update(this.steady()?a:null,t),this.state.slam=this.swing(i,n),this.missed=!1}steady(){let e=this.path.slice(-4),[t,n]=[e[0],e[e.length-1]];return Math.hypot(n.x-t.x,n.y-t.y)/this.size<=w2*(n.t-t.t)/1e3+.05}grab([,e,t,n,r],i){let a=(e+t+n+r)/4;this.state.curl=a;let o=(this.state.grabbing||!i)&&e>C2&&a>(this.state.grabbing?S2:x2);this.changing=o===this.state.grabbing?0:this.changing+1,this.changing>=T2&&(this.state.grabbing=o,this.changing=0)}swing(e,t){let n=this.path.at(-2);if(!n)return null;if(this.unsure){let{slam:t,from:n,y:r}=this.unsure;if(this.unsure=null,e.y-n>(r-n)/2)return this.slam(t.t,t.x)}if(!this.armed)return this.speed(n,e)<y2&&e.t-this.slammedAt>b2&&(this.armed=!0,this.path=[e]),null;let r=e.t-Math.max(h2,e.t-n.t+1),i=s4(this.path.filter(e=>e.t>=r)),a=(e.y-i.y)/this.size;if(a<m2||Math.abs(e.x-i.x)>e.y-i.y||this.topSpeed()<g2)return null;let o=(a-m2)*this.size,s=Math.min(1,o/Math.max(1e-6,e.y-n.y)),[c,l]=[e.t-s*(e.t-n.t),(i.x+e.x)/2/t];return this.missed?(this.unsure={slam:{t:c,x:u4(l)},from:i.y,y:e.y},null):this.slam(c,u4(l))}miss({t:e,aspect:t}){this.missed=!0,this.unsure&&(this.unsure=null,this.path.pop(),this.last=this.path.at(-1)??this.last);let n=this.path.at(-1);if(n&&this.armed){let r=s4(this.path),i=(n.y-r.y)/this.size,a=Math.max(0,...this.path.slice(-4).map((e,t,n)=>t?this.speed(n[t-1],e):0)),o=Math.abs(n.x-r.x)<=n.y-r.y;i>=_2&&a>=v2&&o&&(this.state.slam=this.slam(e,u4((r.x+n.x)/2/t)))}e-this.seenAt>=300&&(this.state.visible=!1,this.path=[],this.state.grabbing=!1,this.state.sign=null,this.signs.reset(),this.poser.reset(),this.changing=0,this.armed=!0)}speed(e,t){return(t.y-e.y)/this.size/(t.t-e.t)*1e3}topSpeed(){let e=0;for(let t=0;t<this.path.length;t++){let n=this.path.slice(t+1).find(e=>e.t-this.path[t].t>=60);n&&(e=Math.max(e,this.speed(this.path[t],n)))}return e}slam(e,t){return this.armed=!1,this.slammedAt=e,{t:e,x:t}}},s4=e=>e.reduce((e,t)=>t.y<=e.y?t:e);function c4(e,t){let[n,r,i]=[e[i4],e[5],e[17]];return{x:(n.x+r.x+i.x)/3*t,y:(n.y+r.y+i.y)/3}}function l4(e,t){let n=(n,r)=>Math.hypot((e[n].x-e[r].x)*t,e[n].y-e[r].y);return Math.max(n(i4,a4),1.2*n(5,17),.01)}var u4=e=>(e=>Math.min(1,Math.max(0,e)))((e-r4.x0)/(r4.x1-r4.x0)),d4=(e,t=0)=>Math.max(t,Math.min(1,(e-r4.y0)/(r4.y1-r4.y0))),f4=new Map,p4=80,m4=`#04101f`,h4=`#fffbe8`,g4=[`#43b3af`,`#ebd989`,`#f27d5f`,`#b9a0f4`];function _4(e,t,n){let r=`${e}|${t??``}|${n}`,i=f4.get(r);if(i)return i;let a=document.createElement(`canvas`);a.width=560,a.height=280;let o=a.getContext(`2d`);if(o.fillStyle=n?m4:h4,o.textAlign=`center`,o.textBaseline=`middle`,y4(o,e,280,148,400),t!==void 0&&(o.globalAlpha=.9,o.beginPath(),o.arc(58,60,36,0,Math.PI*2),o.fill(),o.globalAlpha=1,o.fillStyle=n?`#ebd989`:`#1c5f6e`,v4(o,46),o.fillText(String(t),58,63)),i=new cu(a),i.colorSpace=rn,i.anisotropy=4,f4.set(r,i),f4.size>p4){let[e,t]=f4.entries().next().value;t.dispose(),f4.delete(e)}return i}var v4=(e,t)=>e.font=`400 ${t}px "Bowlby One", Impact, sans-serif`;function y4(e,t,n,r,i,a=150){let o=t.match(/^(\d+)\/(\d+)$/);if(o){v4(e,112),e.fillText(o[1],n,r-68),e.fillText(o[2],n,r+66);let t=Math.max(e.measureText(o[1]).width,e.measureText(o[2]).width)+24;e.fillRect(n-t/2,r-13,t,13);return}let s=b4(t),c=Math.min(a,x4(e,t,i));v4(e,c),s.forEach((t,i)=>e.fillText(t,n,r+(i-(s.length-1)/2)*c*1.08))}function b4(e){if(e.length<=8||!e.includes(` `))return[e];let t=e.length>26?3:2,n=[],r=e;for(let e=t;e>1&&r.includes(` `);e--){let t=r.length/e,i=[...r.matchAll(/ /g)].map(e=>e.index).reduce((e,n)=>Math.abs(n-t)<=Math.abs(e-t)?n:e);n.push(r.slice(0,i)),r=r.slice(i+1)}return[...n,r]}function x4(e,t,n){let r=b4(t),i=r.length>2?74:r.length>1?110:150;do v4(e,i-=6);while(r.some(t=>e.measureText(t).width>n)&&i>24);return i}var S4=16/9,C4=1.2,w4=3.2,T4=280,E4=60,e3=2.4,t3=[220,850],n3=1300,r3=.86,i3=.06,a3=.5;function o3(e,t=!1){let n=e.length-1;for(;t&&n>0&&e[n].x===e[n-1].x&&e[n].y===e[n-1].y;)n--;let r=e[n];if(!r)return null;let i=e.slice(0,n+1).filter(e=>r.t-e.t<=T4),a=null,o=C4;for(let e=i.length-1;e>=0;e--){let t=i[e],n=i.slice(e+1).find(e=>e.t-t.t>=E4);if(!n)continue;let r=(n.t-t.t)/1e3,s={x:(n.x-t.x)/r,y:(n.y-t.y)/r},c=s3(s);if(a&&(c<o||!c3(s,a)))break;c>o&&([o,a]=[c,s])}if(!a)return null;let s=Math.min(1,w4/o);return{x:a.x*s,y:a.y*s}}var s3=e=>Math.hypot(e.x*S4,e.y),c3=(e,t)=>e.x*t.x*S4**2+e.y*t.y>.5*s3(e)*s3(t),l3=(e,t,n)=>{let r=n/1e3;return{x:e.x+t.x*r,y:e.y+t.y*r+e3*r*r/2}},u3=({x:e,y:t},n,r,i=n3)=>({from:{x:e,y:t},speed:n,t:r,ms:i});function d3({from:e,speed:t,t:n,ms:r},i,a){let o=Math.max(0,i-n);if(a){let n=Math.min(1,o/r),[i,s]=[l3(e,t,o),l3(e,t,r)];return f3(i.x+(a.x-s.x)*n,i.y+(a.y-s.y)*n)}let[s,c,l,u]=[e.x,e.y,t.x,t.y],d=1/120;for(let e=0;e<o/1e3;e+=d)u+=e3*d,s+=l*d,(c+=u*d)>r3&&u>0&&([c,u,l]=[r3,-u*a3,l*.7]),c<i3&&u<0&&(u*=-.5),(s<.04&&l<0||s>.96&&l>0)&&(l*=-.5);return f3(s,c)}var f3=(e,t)=>({x:Math.min(1,Math.max(0,e)),y:Math.max(i3,t)}),p3={x:.5,y:.82,halfWidth:.16},m3={x:.82,y:.5},h3=.13,g3=24,_3=45,v3=.1,y3=.42,b3=.15,x3=.06,S3=350,C3=.05,w3=.5,T3=.03,E3={move:.015,ms:150},e6=.11,t6=400,n6=[.115,.285,.715,.885],r6=e=>n6.slice(0,e).map((e,t)=>({id:String(t+1),number:t+1,x:e,y:p3.y})),i6=class{blocks=new Map;slots=[{id:`ring`,...m3}];pads=[];locked=!1;hidden=null;hands=[0,1].map(()=>({carrying:null,catching:0,last:p2,path:[],empty:!1,pads:[],padsFrom:0,dips:[],pushing:null}));placeBlock(e,t,n,r={}){this.removeBlock(e),this.blocks.set(e,{x:t,y:n,home:{x:t,y:n},held:!1,slot:null,flying:null,look:r})}removeBlock(e){for(let t of this.hands)t.carrying===e&&(t.carrying=null);this.blocks.delete(e)}clear(){for(let e of[...this.blocks.keys()])this.removeBlock(e)}inSlots(){return this.slots.map(e=>[...this.blocks].find(([,t])=>t.slot===e.id)?.[0]??null)}update(e,t=0,n=NaN){let r=this.hands[t],i=this.hands[1-t],a=[],o=e.grabbing&&!r.last.grabbing;(o||!e.grabbing)&&(r.empty=e.grabbing),r.last=e,!e.visible&&r.carrying===null&&(r.path=[]),e.visible&&!Number.isNaN(n)&&(r.path=[...r.path.filter(e=>n-e.t<600),{t:n,x:e.x,y:e.y}]);let s=r.carrying,c=s===null?void 0:this.blocks.get(s);if(s!==null&&c){e.visible&&this.carry(c,e);let o=r.catching===0;e.grabbing?(r.catching=0,this.hidden=null):r.catching>0&&!e.slam&&r.catching--;let l=e.grabbing||r.catching>0;if(e.visible&&l&&!this.locked)return a;r.catching=0;let u=e.visible&&!this.locked?this.slotAt(c):null,d=i.last.visible&&o6(e,i.last)<.4;return!u&&o&&!this.locked&&(e.visible||!d)&&this.throw(c,t,n)?a:!u&&o&&!this.locked&&i.last.visible&&i.carrying===null&&o6(e,i.last)<.4?(this.give(s,t,1-t),!e.visible&&!i.last.grabbing&&(i.catching=_3,this.hidden=t),a):(this.hidden=null,r.carrying=null,[...a,this.settle(s,u)])}if(this.pads.length){let t=this.comesDown(e,r,n),i=t&&this.padUnder(t);i?a.push({type:`choose`,id:i.id}):t&&Math.abs(t.x-p3.x)<e6&&a.push({type:`press`,t:n})}else if(e.slam&&Math.abs(e.slam.x-p3.x)<p3.halfWidth){let{t,pressedAt:n}=e.slam;a.push(n===void 0?{type:`press`,t}:{type:`press`,t,pressedAt:n})}if(r.empty&&e.visible){let n=this.reachable(e),s=n===null?1/0:o6(this.blocks.get(n),e),c=!o||i.carrying===null?null:this.blocks.get(i.carrying);if(c&&!this.locked&&(this.hidden===t||Math.min(o6(i.last,e),o6(c,e))<Math.min(s,.4)))a.push({type:`grab`,id:i.carrying}),this.give(i.carrying,1-t,t),r.empty=!1;else if(n!==null){r.carrying=n,r.empty=!1;let t=this.blocks.get(n);Object.assign(t,{held:!0,slot:null,flying:null}),this.carry(t,e),a.push({type:`grab`,id:n})}}return a}comesDown(e,t,n){if(t.pads!==this.pads&&Object.assign(t,{pads:this.pads,padsFrom:n+t6,dips:[],pushing:null}),e.clicks)return e.slam;if(n<t.padsFrom)return null;let r=e.knuckles??e.y;if(e.visible&&(t.dips=[...t.dips.filter(e=>n-e.t<S3),{t:n,x:e.x,y:r}]),t.pushing!==null&&e.visible){t.pushing=Math.max(t.pushing,r);let e=t.dips.filter(e=>n-e.t<=E3.ms+20),i=n-t.dips[0].t>=E3.ms&&e.every(e=>Math.abs(e.y-r)<E3.move);(t.pushing-r>T3||i)&&Object.assign(t,{pushing:null,dips:t.dips.slice(-1)})}let i=t.pushing===null&&(e.slam!==null||e.y>w3&&function(e,t){let n=e.at(-1);return!!n&&e.some(e=>n.y-e.y>=t&&Math.abs(n.x-e.x)*1.7777777777777777<n.y-e.y)}(t.dips,e.visible?x3:C3));return e.visible?i&&(t.pushing=r):Object.assign(t,{dips:[],pushing:null}),i?e:null}padUnder({x:e}){return Math.abs(e-p3.x)<e6?null:this.pads.reduce((t,n)=>t&&Math.abs(t.x-e)<=Math.abs(n.x-e)?t:n,null)}fly(e){let t=[];for(let[n,r]of this.blocks){let{flying:i}=r;if(!i)continue;let a=i.to,o=a&&`hand`in a?this.hands[a.hand]:null,s=a&&`slot`in a?a.slot:o?a6(o.last):null,c=!o||o.last.visible&&o.carrying===null,l=a&&`slot`in a&&!this.slots.some(e=>e.id===a.slot.id);this.locked||l?t.push(this.settle(n,null)):e<i.t+i.ms?Object.assign(r,d3(i,e,c?s:null)):o&&c&&a&&`hand`in a?(Object.assign(r,{held:!0,flying:null}),this.hold(n,a.hand)):t.push(this.settle(n,a&&`slot`in a?a.slot:null))}return t}throw(e,t,n){let r=this.hands[t],i=o3(r.path,!r.last.visible);if(!i||Number.isNaN(n))return!1;let a=this.hands[1-t],o=this.slots.map(e=>({to:{slot:e},at:e,extra:[...this.blocks.values()].some(t=>t.slot===e.id)?b3:0}));a.last.visible&&a.carrying===null&&o.push({to:{hand:1-t},at:a6(a.last),extra:0});let s=o.map(t=>({...t,...function(e,t,n){let r={miss:1/0,ms:t3[0]};for(let i=t3[0];i<=t3[1];i+=15){let a=l3(e,t,i),o=Math.hypot((a.x-n.x)*S4,a.y-n.y);o<r.miss&&(r={miss:o,ms:i})}return r}(e,i,t.at)})).map(e=>({...e,miss:e.miss+e.extra})).filter(e=>e.miss<y3).sort((e,t)=>e.miss-t.miss)[0];return Object.assign(e,{held:!1,slot:null,flying:{...u3(e,i,n,s?.ms),to:s?.to??null}}),r.carrying=null,r.path=[],this.hidden=null,!0}settle(e,t){let n=this.blocks.get(e),r=t&&[...this.blocks.values()].find(e=>e.slot===t.id);return r&&Object.assign(r,r.home,{slot:null}),Object.assign(n,t?{x:t.x,y:t.y}:n.home,{held:!1,slot:t?.id??null,flying:null}),{type:`drop`,id:e,slot:t?.id??null}}give(e,t,n){this.hidden=null,this.hands[t].carrying=null,this.hands[t].catching=0,this.hold(e,n)}hold(e,t){this.hands[t].carrying=e,this.hands[t].catching=g3,this.carry(this.blocks.get(e),this.hands[t].last)}reachable(e){return this.locked?null:s6([...this.blocks].filter(([,e])=>!e.held).map(([e,t])=>({id:e,x:t.x,y:t.y})),e,.13)?.id??null}slotAt(e){return s6(this.slots,e,h3)}carry(e,t){Object.assign(e,a6(t))}},a6=({x:e,y:t})=>({x:e,y:t-v3}),o6=(e,t)=>Math.hypot((e.x-t.x)*Math.sqrt(S4),e.y-t.y);function s6(e,t,n){let r=null;for(let i of e){let e=o6(i,t);e<n&&([r,n]=[i,e])}return r}var c6=({x:e,y:t})=>({x:r4.x0+e*(r4.x1-r4.x0),y:r4.y0+t*(r4.y1-r4.y0)}),l6=class{box;made=new Map;constructor(e){this.box=e}render(e,t,{red:n,redLit:r,found:i,practice:a}){let o=new Set,s=(e,t,n,r=``,i=``)=>{o.add(e);let a=this.made.get(e);a||(a=document.createElement(`i`),this.made.set(e,a),this.box.append(a));let{x:s,y:c}=c6(n);a.className!==t&&(a.className=t),a.textContent!==r&&(a.textContent=r),a.style.left=`${s*100}%`,a.style.top=`${c*100}%`,i&&a.style.setProperty(`--colour`,i)},c=t.filter(e=>e.visible).map(t=>e.padUnder(t)?.id);for(let t of e.pads){let e=i?.has(t.id);s(`pad${t.id}`,`pad${t.chosen?` lit`:``}${c.includes(t.id)?` over`:``}`,t,e?`✓`:String(t.number),g4[t.number-1])}if(n&&s(`red`,`red${r?` lit`:``}`,p3),a){if(e.blocks.size)for(let t of e.slots)s(`slot${t.id}`,`ring`,t);for(let[t,n]of e.blocks)s(`block${t}`,`block${n.held?` lit`:``}`,n)}t.forEach((e,t)=>e.visible&&s(`hand${t}`,`palm`,e));for(let[e,t]of this.made)t.hidden=!o.has(e)}},u6={face:[`raccoon`,`panda`,`hedgehog`,`wombat`],hat:[`nothing`,`party`,`crown`],hand:[`bare`,`glove`],glove:[{name:`white`,color:0xf7f4ff},{name:`sand`,color:0xebd989},{name:`mint`,color:8379592},{name:`pink`,color:0xff9cc8},{name:`violet`,color:0x9b82f5},{name:`night`,color:3291740}],clothes:[`fur`,`stripes`,`varsity`,`hoodie`,`space`],object:[`nothing`,`leaf`,`horn`,`watch`,`beads`,`ring`,`bolt`]},d6={face:`raccoon`,hat:`nothing`,hand:`bare`,glove:0,clothes:`fur`,object:`nothing`},f6=`study-slam:animal`;function p6(e){let t=Object(e),n=(e,t,n)=>e.includes(t)?t:n;return{face:n(u6.face,t.face,d6.face),hat:n(u6.hat,t.hat,d6.hat),hand:n(u6.hand,t.hand,d6.hand),glove:((e,t)=>Number.isInteger(t)&&e[t]?t:0)(u6.glove,t.glove),clothes:n(u6.clothes,t.clothes,d6.clothes),object:n(u6.object,t.object,d6.object)}}function m6(e){let t=e=>Math.floor(Math.random()*e.length),n=e=>e[t(e)],r={face:n(u6.face),hat:n(u6.hat),hand:n(u6.hand),glove:t(u6.glove),clothes:n(u6.clothes),object:n(u6.object)};return JSON.stringify(r)===JSON.stringify(e)?m6(e):r}var h6=20,g6=18,_6=1,v6={slams:3e3,grabs:8e3},y6=250,b6=class{view={step:`slams`,round:0,prompting:!1,slams:0,grabs:0,accidents:0,secondsLeft:0,reactionMs:0,passed:!1};changeAt=0;promptedAt=0;lastT=0;calmLeft=12e4;reactions=[];start(e){this.lastT=e,this.rest(e)}update(e,t,n,r=!0){let i=this.view;if(i.step===`done`)return;let a=e-this.lastT;if(this.lastT=e,i.secondsLeft=Math.ceil(this.calmLeft/1e3),!i.prompting){e>=this.changeAt&&(i.prompting=!0,this.promptedAt=e,i.step!==`calm`&&(this.changeAt=e+v6[i.step]));return}if(i.step===`calm`){n&&i.accidents++,r&&a<=y6&&(this.calmLeft-=a),this.calmLeft<=0&&this.finish();return}let o=t.find(e=>e.type===`press`&&e.t>=this.promptedAt);if(i.step===`slams`&&o?.type===`press`){i.slams++,this.reactions.push(o.t-this.promptedAt);let e=[...this.reactions].sort((e,t)=>e-t);i.reactionMs=Math.round(e[Math.floor(e.length/2)])}else if(i.step===`grabs`&&t.some(e=>e.type===`drop`&&e.slot!==null))i.grabs++;else if(e<this.changeAt)return;i.round++,i.round===h6&&(i.round=0,i.step=i.step===`slams`?`grabs`:`calm`),this.rest(e)}rest(e){this.view.prompting=!1;let t=this.view.round===0;this.changeAt=e+(t?3500:800+this.view.round*37%5*200)}finish(){let e=this.view;e.prompting=!1,e.step=`done`,e.passed=e.slams>=g6&&e.grabs>=g6&&e.accidents<=_6}},x6=.6,S6=.45,C6=6,w6=.8,T6=[1.6,3],E6=.25,eb=.14,tb=.5,nb=class{places=[0,1].map(()=>({tracker:new o4,last:null,seenAt:-1/0}));left=null;lean=0;shifts=[0,1].map(()=>({x:0,y:0}));update({t:e,aspect:t,hands:n}){let r=this.sort(n.map(e=>({hand:e,...c4(e.image,t),length:l4(e.image,t)}))),i=this.assign(r,e);this.tellApart(i,e);let a=this.places.map((n,r)=>{let a=i[r],o=!i[0]||!i[1]?a?.hand.side:r===this.left?-1/0:1/0;return a&&Object.assign(n,{last:a,seenAt:e}),n.tracker.update({t:e,aspect:t,hands:a?[{...a.hand,side:o}]:[]})});return this.bringTogether(a,i)}bringTogether(e,t){let n=this.pull(e,t);return e.map((e,t)=>{let r=this.shifts[t],i=t?-1:1;return e.visible?(r.x+=(i*n.x-r.x)*E6,r.y+=(i*n.y-r.y)*E6):Object.assign(r,{x:0,y:0}),{...e,x:e.x+r.x,y:e.y+r.y}})}pull([e,t],n){if(!e.visible||!t.visible)return{x:0,y:0};let[r,i]=[n[0]??this.places[0].last,n[1]??this.places[1].last],a=(r.length+i.length)/2,[o,s]=[(i.x-r.x)/a,(i.y-r.y)/a],[c,l]=T6,u=Math.min(1,Math.max(0,(l-Math.hypot(o,s))/(l-c))),d={x:o*eb/S4,y:s*eb},f={x:t.x-e.x,y:t.y-e.y};return Math.hypot(d.x*1.7777777777777777,d.y)>=Math.hypot(f.x*1.7777777777777777,f.y)?{x:0,y:0}:{x:(f.x-d.x)/2*u,y:(f.y-d.y)/2*u}}tellApart([e,t],n){if(!e||!t){let r=this.places.map(({seenAt:e})=>n-e>=300);(e&&r[0]||t&&r[1])&&([this.left,this.lean]=[null,0]);return}let[r,i]=[e.hand.side??0,t.hand.side??0];this.lean+=((i-r)/2-this.lean)*.15,r*i<0&&Math.min(Math.abs(r),Math.abs(i))>=w6?this.left=r<0?0:1:Math.abs(this.lean)>tb?this.left=this.lean>0?0:1:this.left??=e.x<t.x?0:1}sort(e){let t=[];for(let n of e.sort((e,t)=>t.length-e.length))!t.some(e=>rb(e,n)<x6)&&n.length>=S6*(t[0]?.length??0)&&t.push(n);return t.slice(0,2)}assign([e,t],n){if(!e)return[];let r=(e,t)=>{if(!t)return 0;let{last:r,seenAt:i}=this.places[e];return r&&n-i<300?rb(r,t):C6};return r(0,e)+r(1,t)<=r(0,t)+r(1,e)?[e,t]:[t,e]}},rb=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y)/e.length;function ib(e){let t=e.filter(e=>e.visible&&!e.grabbing&&e.sign).map(e=>e.sign);return t.some(e=>e.name!==t[0].name)?null:t.sort((e,t)=>t.ms-e.ms)[0]??null}var ab=function(e,t){let n=e,r=sb[t],i=null,a=0,o=null,s=[],c={},l=function(e,t){a=n*4+17,i=function(e){let t=Array(e);for(let n=0;n<e;n+=1){t[n]=Array(e);for(let r=0;r<e;r+=1)t[n][r]=null}return t}(a),u(0,0),u(a-7,0),u(0,a-7),p(),f(),h(e,t),n>=7&&m(e),o??=v(n,r,s),g(o,t)},u=function(e,t){for(let n=-1;n<=7;n+=1)if(!(e+n<=-1||a<=e+n))for(let r=-1;r<=7;r+=1)t+r<=-1||a<=t+r||(0<=n&&n<=6&&(r==0||r==6)||0<=r&&r<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=r&&r<=4?i[e+n][t+r]=!0:i[e+n][t+r]=!1)},d=function(){let e=0,t=0;for(let n=0;n<8;n+=1){l(!0,n);let r=lb.getLostPoint(c);(n==0||e>r)&&(e=r,t=n)}return t},f=function(){for(let e=8;e<a-8;e+=1)i[e][6]??(i[e][6]=e%2==0);for(let e=8;e<a-8;e+=1)i[6][e]??(i[6][e]=e%2==0)},p=function(){let e=lb.getPatternPosition(n);for(let t=0;t<e.length;t+=1)for(let n=0;n<e.length;n+=1){let r=e[t],a=e[n];if(i[r][a]==null)for(let e=-2;e<=2;e+=1)for(let t=-2;t<=2;t+=1)e==-2||e==2||t==-2||t==2||e==0&&t==0?i[r+e][a+t]=!0:i[r+e][a+t]=!1}},m=function(e){let t=lb.getBCHTypeNumber(n);for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[Math.floor(n/3)][n%3+a-8-3]=r}for(let n=0;n<18;n+=1){let r=!e&&(t>>n&1)==1;i[n%3+a-8-3][Math.floor(n/3)]=r}},h=function(e,t){let n=r<<3|t,o=lb.getBCHTypeInfo(n);for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<6?i[t][8]=n:t<8?i[t+1][8]=n:i[a-15+t][8]=n}for(let t=0;t<15;t+=1){let n=!e&&(o>>t&1)==1;t<8?i[8][a-t-1]=n:t<9?i[8][15-t-1+1]=n:i[8][15-t-1]=n}i[a-8][8]=!e},g=function(e,t){let n=-1,r=a-1,o=7,s=0,c=lb.getMaskFunction(t);for(let t=a-1;t>0;t-=2)for(t==6&&--t;;){for(let n=0;n<2;n+=1)if(i[r][t-n]==null){let a=!1;s<e.length&&(a=(e[s]>>>o&1)==1),c(r,t-n)&&(a=!a),i[r][t-n]=a,--o==-1&&(s+=1,o=7)}if((r+=n)<0||a<=r){r-=n,n=-n;break}}},_=function(e,t){let n=0,r=0,i=0,a=Array(t.length),o=Array(t.length);for(let s=0;s<t.length;s+=1){let c=t[s].dataCount,l=t[s].totalCount-c;r=Math.max(r,c),i=Math.max(i,l),a[s]=Array(c);for(let t=0;t<a[s].length;t+=1)a[s][t]=255&e.getBuffer()[t+n];n+=c;let u=lb.getErrorCorrectPolynomial(l),d=db(a[s],u.getLength()-1).mod(u);o[s]=Array(u.getLength()-1);for(let e=0;e<o[s].length;e+=1){let t=e+d.getLength()-o[s].length;o[s][e]=t>=0?d.getAt(t):0}}let s=0;for(let e=0;e<t.length;e+=1)s+=t[e].totalCount;let c=Array(s),l=0;for(let e=0;e<r;e+=1)for(let n=0;n<t.length;n+=1)e<a[n].length&&(c[l]=a[n][e],l+=1);for(let e=0;e<i;e+=1)for(let n=0;n<t.length;n+=1)e<o[n].length&&(c[l]=o[n][e],l+=1);return c},v=function(e,t,n){let r=fb.getRSBlocks(e,t),i=pb();for(let t=0;t<n.length;t+=1){let r=n[t];i.put(r.getMode(),4),i.put(r.getLength(),lb.getLengthInBits(r.getMode(),e)),r.write(i)}let a=0;for(let e=0;e<r.length;e+=1)a+=r[e].dataCount;if(i.getLengthInBits()>a*8)throw`code length overflow. (`+i.getLengthInBits()+`>`+a*8+`)`;for(i.getLengthInBits()+4<=a*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=a*8||(i.put(236,8),i.getLengthInBits()>=a*8));)i.put(17,8);return _(i,r)};c.addData=function(e,t){t||=`Byte`;let n=null;switch(t){case`Numeric`:n=mb(e);break;case`Alphanumeric`:n=hb(e);break;case`Byte`:n=gb(e);break;case`Kanji`:n=_b(e);break;default:throw`mode:`+t}s.push(n),o=null},c.isDark=function(e,t){if(e<0||a<=e||t<0||a<=t)throw e+`,`+t;return i[e][t]},c.getModuleCount=function(){return a},c.make=function(){if(n<1){let e=1;for(;e<40;e++){let t=fb.getRSBlocks(e,r),n=pb();for(let t=0;t<s.length;t++){let r=s[t];n.put(r.getMode(),4),n.put(r.getLength(),lb.getLengthInBits(r.getMode(),e)),r.write(n)}let i=0;for(let e=0;e<t.length;e++)i+=t[e].dataCount;if(n.getLengthInBits()<=i*8)break}n=e}l(!1,d())},c.createTableTag=function(e,t){e||=2,t=t===void 0?e*4:t;let n=``;n+=`<table style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: `+t+`px;`,n+=`">`,n+=`<tbody>`;for(let t=0;t<c.getModuleCount();t+=1){n+=`<tr>`;for(let r=0;r<c.getModuleCount();r+=1)n+=`<td style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: 0px;`,n+=` width: `+e+`px;`,n+=` height: `+e+`px;`,n+=` background-color: `,n+=c.isDark(t,r)?`#000000`:`#ffffff`,n+=`;`,n+=`"/>`;n+=`</tr>`}return n+=`</tbody>`,n+=`</table>`},c.createSvgTag=function(e,t,n,r){let i={};typeof arguments[0]==`object`&&(i=arguments[0],e=i.cellSize,t=i.margin,n=i.alt,r=i.title),e||=2,t=t===void 0?e*4:t,n=typeof n==`string`?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||`qrcode-description`:null,r=typeof r==`string`?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||`qrcode-title`:null;let a=c.getModuleCount()*e+t*2,o,s,l,u,d=``,f;for(f=`l`+e+`,0 0,`+e+` -`+e+`,0 0,-`+e+`z `,d+=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg"`,d+=i.scalable?``:` width="`+a+`px" height="`+a+`px"`,d+=` viewBox="0 0 `+a+` `+a+`" `,d+=` preserveAspectRatio="xMinYMin meet"`,d+=r.text||n.text?` role="img" aria-labelledby="`+y([r.id,n.id].join(` `).trim())+`"`:``,d+=`>`,d+=r.text?`<title id="`+y(r.id)+`">`+y(r.text)+`</title>`:``,d+=n.text?`<description id="`+y(n.id)+`">`+y(n.text)+`</description>`:``,d+=`<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>`,d+=`<path d="`,l=0;l<c.getModuleCount();l+=1)for(u=l*e+t,o=0;o<c.getModuleCount();o+=1)c.isDark(l,o)&&(s=o*e+t,d+=`M`+s+`,`+u+f);return d+=`" stroke="transparent" fill="black"/>`,d+=`</svg>`},c.createDataURL=function(e,t){e||=2,t=t===void 0?e*4:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t;return Sb(n,n,function(t,n){if(r<=t&&t<i&&r<=n&&n<i){let i=Math.floor((t-r)/e),a=Math.floor((n-r)/e);return+!c.isDark(a,i)}return 1})},c.createImgTag=function(e,t,n){e||=2,t=t===void 0?e*4:t;let r=c.getModuleCount()*e+t*2,i=``;return i+=`<img`,i+=` src="`,i+=c.createDataURL(e,t),i+=`"`,i+=` width="`,i+=r,i+=`"`,i+=` height="`,i+=r,i+=`"`,n&&(i+=` alt="`,i+=y(n),i+=`"`),i+=`/>`};let y=function(e){let t=``;for(let n=0;n<e.length;n+=1){let r=e.charAt(n);switch(r){case`<`:t+=`&lt;`;break;case`>`:t+=`&gt;`;break;case`&`:t+=`&amp;`;break;case`"`:t+=`&quot;`;break;default:t+=r}}return t},b=function(e){e=e===void 0?2:e;let t=+c.getModuleCount()+e*2,n=e,r=t-e,i,a,o,s,l,u={"██":`█`,"█ ":`▀`," █":`▄`,"  ":` `},d={"██":`▀`,"█ ":`▀`," █":` `,"  ":` `},f=``;for(i=0;i<t;i+=2){for(o=Math.floor((i-n)/1),s=Math.floor((i+1-n)/1),a=0;a<t;a+=1)l=`█`,n<=a&&a<r&&n<=i&&i<r&&c.isDark(o,Math.floor((a-n)/1))&&(l=` `),n<=a&&a<r&&n<=i+1&&i+1<r&&c.isDark(s,Math.floor((a-n)/1))?l+=` `:l+=`█`,f+=e<1&&i+1>=r?d[l]:u[l];f+=`
`}return t%2&&e>0?f.substring(0,f.length-t-1)+Array(t+1).join(`▀`):f.substring(0,f.length-1)};return c.createASCII=function(e,t){if((e||=1)<2)return b(t);--e,t=t===void 0?e*2:t;let n=c.getModuleCount()*e+t*2,r=t,i=n-t,a,o,s,l,u=Array(e+1).join(`██`),d=Array(e+1).join(`  `),f=``,p=``;for(a=0;a<n;a+=1){for(s=Math.floor((a-r)/e),p=``,o=0;o<n;o+=1)l=1,r<=o&&o<i&&r<=a&&a<i&&c.isDark(s,Math.floor((o-r)/e))&&(l=0),p+=l?u:d;for(s=0;s<e;s+=1)f+=p+`
`}return f.substring(0,f.length-1)},c.renderTo2dContext=function(e,t){t||=2;let n=c.getModuleCount();for(let r=0;r<n;r++)for(let i=0;i<n;i++)e.fillStyle=c.isDark(r,i)?`black`:`white`,e.fillRect(i*t,r*t,t,t)},c};ab.stringToBytes=function(e){let t=[];for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);t.push(r&255)}return t},ab.createStringToBytes=function(e,t){let n=function(){let n=bb(e),r=function(){let e=n.read();if(e==-1)throw`eof`;return e},i=0,a={};for(;;){let e=n.read();if(e==-1)break;let t=r(),o=r(),s=r(),c=String.fromCharCode(e<<8|t);a[c]=o<<8|s,i+=1}if(i!=t)throw i+` != `+t;return a}();return function(e){let t=[];for(let r=0;r<e.length;r+=1){let i=e.charCodeAt(r);if(i<128)t.push(i);else{let i=n[e.charAt(r)];typeof i==`number`?(i&255)==i?t.push(i):(t.push(i>>>8),t.push(i&255)):t.push(63)}}return t}};var ob={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},sb={L:1,M:0,Q:3,H:2},cb={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},lb=function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t={},n=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return t.getBCHTypeInfo=function(e){let t=e<<10;for(;n(t)-n(1335)>=0;)t^=1335<<n(t)-n(1335);return(e<<10|t)^21522},t.getBCHTypeNumber=function(e){let t=e<<12;for(;n(t)-n(7973)>=0;)t^=7973<<n(t)-n(7973);return e<<12|t},t.getPatternPosition=function(t){return e[t-1]},t.getMaskFunction=function(e){switch(e){case cb.PATTERN000:return function(e,t){return(e+t)%2==0};case cb.PATTERN001:return function(e,t){return e%2==0};case cb.PATTERN010:return function(e,t){return t%3==0};case cb.PATTERN011:return function(e,t){return(e+t)%3==0};case cb.PATTERN100:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case cb.PATTERN101:return function(e,t){return e*t%2+e*t%3==0};case cb.PATTERN110:return function(e,t){return(e*t%2+e*t%3)%2==0};case cb.PATTERN111:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw`bad maskPattern:`+e}},t.getErrorCorrectPolynomial=function(e){let t=db([1],0);for(let n=0;n<e;n+=1)t=t.multiply(db([1,ub.gexp(n)],0));return t},t.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case ob.MODE_NUMBER:return 10;case ob.MODE_ALPHA_NUM:return 9;case ob.MODE_8BIT_BYTE:case ob.MODE_KANJI:return 8;default:throw`mode:`+e}else if(t<27)switch(e){case ob.MODE_NUMBER:return 12;case ob.MODE_ALPHA_NUM:return 11;case ob.MODE_8BIT_BYTE:return 16;case ob.MODE_KANJI:return 10;default:throw`mode:`+e}else if(t<41)switch(e){case ob.MODE_NUMBER:return 14;case ob.MODE_ALPHA_NUM:return 13;case ob.MODE_8BIT_BYTE:return 16;case ob.MODE_KANJI:return 12;default:throw`mode:`+e}else throw`type:`+t},t.getLostPoint=function(e){let t=e.getModuleCount(),n=0;for(let r=0;r<t;r+=1)for(let i=0;i<t;i+=1){let a=0,o=e.isDark(r,i);for(let n=-1;n<=1;n+=1)if(!(r+n<0||t<=r+n))for(let s=-1;s<=1;s+=1)i+s<0||t<=i+s||(n!=0||s!=0)&&o==e.isDark(r+n,i+s)&&(a+=1);a>5&&(n+=3+a-5)}for(let r=0;r<t-1;r+=1)for(let i=0;i<t-1;i+=1){let t=0;e.isDark(r,i)&&(t+=1),e.isDark(r+1,i)&&(t+=1),e.isDark(r,i+1)&&(t+=1),e.isDark(r+1,i+1)&&(t+=1),(t==0||t==4)&&(n+=3)}for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(let r=0;r<t;r+=1)for(let i=0;i<t-6;i+=1)e.isDark(i,r)&&!e.isDark(i+1,r)&&e.isDark(i+2,r)&&e.isDark(i+3,r)&&e.isDark(i+4,r)&&!e.isDark(i+5,r)&&e.isDark(i+6,r)&&(n+=40);let r=0;for(let n=0;n<t;n+=1)for(let i=0;i<t;i+=1)e.isDark(i,n)&&(r+=1);let i=Math.abs(100*r/t/t-50)/5;return n+=i*10},t}(),ub=function(){let e=Array(256),t=Array(256);for(let t=0;t<8;t+=1)e[t]=1<<t;for(let t=8;t<256;t+=1)e[t]=e[t-4]^e[t-5]^e[t-6]^e[t-8];for(let n=0;n<255;n+=1)t[e[n]]=n;let n={};return n.glog=function(e){if(e<1)throw`glog(`+e+`)`;return t[e]},n.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},n}(),db=function(e,t){if(e.length===void 0)throw e.length+`/`+t;let n=function(){let n=0;for(;n<e.length&&e[n]==0;)n+=1;let r=Array(e.length-n+t);for(let t=0;t<e.length-n;t+=1)r[t]=e[t+n];return r}(),r={};return r.getAt=function(e){return n[e]},r.getLength=function(){return n.length},r.multiply=function(e){let t=Array(r.getLength()+e.getLength()-1);for(let n=0;n<r.getLength();n+=1)for(let i=0;i<e.getLength();i+=1)t[n+i]^=ub.gexp(ub.glog(r.getAt(n))+ub.glog(e.getAt(i)));return db(t,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;let t=ub.glog(r.getAt(0))-ub.glog(e.getAt(0)),n=Array(r.getLength());for(let e=0;e<r.getLength();e+=1)n[e]=r.getAt(e);for(let r=0;r<e.getLength();r+=1)n[r]^=ub.gexp(ub.glog(e.getAt(r))+t);return db(n,0).mod(e)},r},fb=function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){let n={};return n.totalCount=e,n.dataCount=t,n},n={},r=function(t,n){switch(n){case sb.L:return e[(t-1)*4+0];case sb.M:return e[(t-1)*4+1];case sb.Q:return e[(t-1)*4+2];case sb.H:return e[(t-1)*4+3]}};return n.getRSBlocks=function(e,n){let i=r(e,n);if(i===void 0)throw`bad rs block @ typeNumber:`+e+`/errorCorrectionLevel:`+n;let a=i.length/3,o=[];for(let e=0;e<a;e+=1){let n=i[e*3+0],r=i[e*3+1],a=i[e*3+2];for(let e=0;e<n;e+=1)o.push(t(r,a))}return o},n}(),pb=function(){let e=[],t=0,n={};return n.getBuffer=function(){return e},n.getAt=function(t){let n=Math.floor(t/8);return(e[n]>>>7-t%8&1)==1},n.put=function(e,t){for(let r=0;r<t;r+=1)n.putBit((e>>>t-r-1&1)==1)},n.getLengthInBits=function(){return t},n.putBit=function(n){let r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},n},mb=function(e){let t=ob.MODE_NUMBER,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+2<t.length;)e.put(i(t.substring(r,r+3)),10),r+=3;r<t.length&&(t.length-r==1?e.put(i(t.substring(r,r+1)),4):t.length-r==2&&e.put(i(t.substring(r,r+2)),7))};let i=function(e){let t=0;for(let n=0;n<e.length;n+=1)t=t*10+a(e.charAt(n));return t},a=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;throw`illegal char :`+e};return r},hb=function(e){let t=ob.MODE_ALPHA_NUM,n=e,r={};r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){let t=n,r=0;for(;r+1<t.length;)e.put(i(t.charAt(r))*45+i(t.charAt(r+1)),11),r+=2;r<t.length&&e.put(i(t.charAt(r)),6)};let i=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;if(`A`<=e&&e<=`Z`)return e.charCodeAt(0)-65+10;switch(e){case` `:return 36;case`$`:return 37;case`%`:return 38;case`*`:return 39;case`+`:return 40;case`-`:return 41;case`.`:return 42;case`/`:return 43;case`:`:return 44;default:throw`illegal char :`+e}};return r},gb=function(e){let t=ob.MODE_8BIT_BYTE,n=ab.stringToBytes(e),r={};return r.getMode=function(){return t},r.getLength=function(e){return n.length},r.write=function(e){for(let t=0;t<n.length;t+=1)e.put(n[t],8)},r},_b=function(e){let t=ob.MODE_KANJI,n=ab.stringToBytes;{let e=n(`友`);if(e.length!=2||(e[0]<<8|e[1])!=38726)throw`sjis not supported.`}let r=n(e),i={};return i.getMode=function(){return t},i.getLength=function(e){return~~(r.length/2)},i.write=function(e){let t=r,n=0;for(;n+1<t.length;){let r=(255&t[n])<<8|255&t[n+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw`illegal char at `+(n+1)+`/`+r;r=(r>>>8&255)*192+(r&255),e.put(r,13),n+=2}if(n<t.length)throw`illegal char at `+(n+1)},i},vb=function(){let e=[],t={};return t.writeByte=function(t){e.push(t&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n||=0,r||=e.length;for(let i=0;i<r;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){let t=``;t+=`[`;for(let n=0;n<e.length;n+=1)n>0&&(t+=`,`),t+=e[n];return t+=`]`},t},yb=function(){let e=0,t=0,n=0,r=``,i={},a=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(e<0)throw`n:`+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw`n:`+e};return i.writeByte=function(r){for(e=e<<8|r&255,t+=8,n+=1;t>=6;)a(e>>>t-6),t-=6},i.flush=function(){if(t>0&&(a(e<<6-t),e=0,t=0),n%3!=0){let e=3-n%3;for(let t=0;t<e;t+=1)r+=`=`}},i.toString=function(){return r},i},bb=function(e){let t=e,n=0,r=0,i=0,a={};a.read=function(){for(;i<8;){if(n>=t.length){if(i==0)return-1;throw`unexpected end of file./`+i}let e=t.charAt(n);if(n+=1,e==`=`)return i=0,-1;e.match(/^\s$/)||(r=r<<6|o(e.charCodeAt(0)),i+=6)}let e=r>>>i-8&255;return i-=8,e};let o=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw`c:`+e};return a},xb=function(e,t){let n=e,r=t,i=Array(e*t),a={};a.setPixel=function(e,t,r){i[t*n+e]=r},a.write=function(e){e.writeString(`GIF87a`),e.writeShort(n),e.writeShort(r),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(`,`),e.writeShort(0),e.writeShort(0),e.writeShort(n),e.writeShort(r),e.writeByte(0);let t=s(2);e.writeByte(2);let i=0;for(;t.length-i>255;)e.writeByte(255),e.writeBytes(t,i,255),i+=255;e.writeByte(t.length-i),e.writeBytes(t,i,t.length-i),e.writeByte(0),e.writeString(`;`)};let o=function(e){let t=e,n=0,r=0,i={};return i.write=function(e,i){if(e>>>i)throw`length over`;for(;n+i>=8;)t.writeByte(255&(e<<n|r)),i-=8-n,e>>>=8-n,r=0,n=0;r=e<<n|r,n+=i},i.flush=function(){n>0&&t.writeByte(r)},i},s=function(e){let t=1<<e,n=(1<<e)+1,r=e+1,a=c();for(let e=0;e<t;e+=1)a.add(String.fromCharCode(e));a.add(String.fromCharCode(t)),a.add(String.fromCharCode(n));let s=vb(),l=o(s);l.write(t,r);let u=0,d=String.fromCharCode(i[u]);for(u+=1;u<i.length;){let e=String.fromCharCode(i[u]);u+=1,a.contains(d+e)?d+=e:(l.write(a.indexOf(d),r),a.size()<4095&&(a.size()==1<<r&&(r+=1),a.add(d+e)),d=e)}return l.write(a.indexOf(d),r),l.write(n,r),l.flush(),s.toByteArray()},c=function(){let e={},t=0,n={};return n.add=function(r){if(n.contains(r))throw`dup key:`+r;e[r]=t,t+=1},n.size=function(){return t},n.indexOf=function(t){return e[t]},n.contains=function(t){return e[t]!==void 0},n};return a},Sb=function(e,t,n){let r=xb(e,t);for(let i=0;i<t;i+=1)for(let t=0;t<e;t+=1)r.setPixel(t,i,n(t,i));let i=vb();r.write(i);let a=yb(),o=i.toByteArray();for(let e=0;e<o.length;e+=1)a.writeByte(o[e]);return a.flush(),`data:image/gif;base64,`+a};ab.stringToBytes;var Cb=4,wb={Digit1:`one`,Digit2:`two`,Digit3:`three`,Digit4:`four`,Numpad1:`one`,Numpad2:`two`,Numpad3:`three`,Numpad4:`four`,Enter:`thumbsUp`},Tb={one:[1,0,1,1,1],two:[1,0,0,1,1],three:[1,0,0,0,1],four:[1,0,0,0,0],thumbsUp:[0,1,1,1,1]},Eb=class{x=.74;y=.4;grabbing=!1;slams=[];sign=null;shown=null;listeners=new AbortController;constructor(e,t,n=()=>0){let r=(t,n)=>e.addEventListener(t,n,{signal:this.listeners.signal}),i=e=>Object.assign(this,t(e.clientX,e.clientY)),a=e=>{if(e.button!==0||e.target?.closest?.(`button, input, a`))return;i(e),this.grabbing=!0;let t=n(e.clientX,e.clientY);t&&(this.sign=wb[`Digit${t}`]),this.y>.6&&this.hit(this.x)};r(`pointerdown`,a),r(`pointermove`,e=>{if(e.button===0&&e.buttons&1)return a(e);e.button===0&&(this.grabbing=!1),i(e)}),r(`pointerup`,()=>this.grabbing=!1),r(`pointercancel`,()=>this.grabbing=!1),r(`keydown`,e=>{let t=wb[e.code],n=e.target?.tagName;if(n&&[`INPUT`,`TEXTAREA`,`SELECT`,`SUMMARY`].includes(n))return;let r=n===`BUTTON`;e.code!==`Space`&&!t||t===`thumbsUp`&&r||(e.preventDefault(),e.repeat||(t?(this.sign=t,this.shown={name:t,until:performance.now()+700}):this.hit(p3.x)))})}hit(e){let t=performance.now();this.slams.push({t:t+250,x:e,pressedAt:t})}state(){let{x:e,y:t,grabbing:n,sign:r}=this,i=this.slams.shift()??null;this.sign=null;let a=+!!n,o=!n&&this.shown&&performance.now()<this.shown.until?this.shown.name:null;return{...p2,visible:!0,clicks:!0,x:e,y:t,curl:a,grabbing:n,slam:i,fingers:o?Tb[o]:[,,,,,].fill(a),sign:r&&{name:r,ms:1/0}}}stop(){this.listeners.abort()}},e8=2200,t8=1800,n8=class{id;records;planned=``;actAt=1/0;constructor(e,t){this.id=e,this.records=t}update(e,t){let n=e.view,r=this.records[e.round.id]??function(e){let t=7;for(let n of e)t=(t*31+n.charCodeAt(0))%100003;return{ms:3500+t%45*100,right:t%10<6}}(e.round.id),i=`${n.index}:${n.phase}`;if(i!==this.planned&&(this.planned=i,this.actAt=1/0,n.phase===`buzz`&&(this.actAt=n.openedAt+r.ms),n.phase===`steal`&&e.mayBuzz(this.id)&&r.right&&(this.actAt=n.openedAt+t8),n.phase===`answer`&&n.askedTo===this.id&&(this.actAt=n.openedAt+e8)),t<this.actAt)return;let a=this.actAt;if(this.actAt=1/0,n.phase!==`answer`)return e.buzz(this.id,a,t);let{right:o,options:s}=n.task,c=o.length>1?[...o].reverse():[s.find(e=>e.id!==o[0]).id];e.answer(this.id,r.right?o:c,t)}},r8=e=>`study-slam:ghost:${e}`;function i8(e,t){try{t??=localStorage;let n=JSON.parse(t.getItem(r8(e))??`{}`);return!n||typeof n!=`object`||Array.isArray(n)?{}:Object.fromEntries(Object.entries(n).filter(([,e])=>e&&Number.isFinite(e.ms)&&e.ms>=0&&typeof e.right==`boolean`))}catch{return{}}}var a8=(e,t)=>e.phase===`buzz`||e.phase===`steal`&&t!==e.learner,o8={buzz:15e3,steal:5e3,pick:12e3,sort:15e3,teach:2e4,checked:3500,earlyLock:500,noSkip:800},s8={first:100,steal:50,followup:50},c8=3,l8=class{players;rounds;waitMs;view;buzzes=new Map;decideAt=1/0;lockedUntil=new Map;missedBy=new Map;kept=new Map;reaction=0;stealing=!1;taught=0;alone;constructor(e,t,n=400){this.players=e,this.rounds=t,this.waitMs=n,this.alone=e.filter(e=>!e.ghost).length===1,this.view={phase:`read`,index:0,task:null,openedAt:0,endsAt:0,askedTo:null,outcome:null,by:null,given:[],points:0,learner:null,teacher:null,early:null,scores:Object.fromEntries(e.map(e=>[e.id,0]))}}get round(){return this.rounds[this.view.index]}start(e){this.ask(0,e)}buzz(e,t,n){let r=this.view;(this.mayBuzz(e)||r.phase===`read`)&&(r.phase===`read`||t<r.openedAt?(r.early=e,this.lockedUntil.set(e,Math.max(t,r.phase===`read`?n:r.openedAt)+o8.earlyLock)):t<(this.lockedUntil.get(e)??-1/0)||this.buzzes.has(e)||t>r.endsAt&&n>r.endsAt||(this.buzzes.set(e,t),this.decideAt=Math.min(this.decideAt,n+this.waitMs)))}mayBuzz(e){return a8(this.view,e)}answer(e,t,n){let r=this.view;if(!r.task||e!==r.askedTo||r.phase!==`answer`&&r.phase!==`followup`)return;let{right:i}=r.task,a=t.length===i.length&&t.every((e,t)=>e===i[t]);if(r.by=e,r.given=t,r.askedTo=null,r.outcome=a?`right`:`wrong`,r.points=0,r.phase===`followup`)a&&(this.score(e,s8.followup),r.teacher&&this.score(r.teacher,s8.followup)),this.go(`checked`,n,o8.checked);else{if(!this.stealing){let t=this.kept.get(e)??{};this.kept.set(e,{...t,[this.round.id]:{ms:Math.round(this.reaction),right:a}})}a?(this.score(e,this.stealing?s8.steal:s8.first),this.stealing&&(r.teacher=e),this.reveal(n)):(this.miss(e),this.stealing||this.players.length===1?this.reveal(n):(r.learner=e,this.stealing=!0,this.open(`steal`,n,o8.steal)))}}skip(e,t){let n=this.view;t-n.openedAt<o8.noSkip||(n.phase===`teach`?e===n.learner||e===n.teacher:n.phase===`reveal`||n.phase===`checked`)&&this.next(t)}tick(e){let t=this.view;if(t.early&&e>=(this.lockedUntil.get(t.early)??0)&&(t.early=null),t.phase!==`end`){if(e>=this.decideAt){let[n]=[...this.buzzes].sort((e,t)=>e[1]-t[1]);this.reaction=n[1]-t.openedAt,this.giveTurn(n[0],`answer`,e)}else e>=t.endsAt&&this.buzzes.size===0&&this.next(e)}}missed(e){return this.missedBy.get(e)??[]}records(e){return this.kept.get(e)??{}}next(e){let t=this.view;switch(t.phase){case`read`:return this.open(`buzz`,e,o8.buzz);case`buzz`:return t.outcome=`nobody`,this.reveal(e);case`steal`:return t.outcome=`wrong`,this.reveal(e);case`answer`:case`followup`:return this.answer(t.askedTo,[],e);case`reveal`:{let n=this.players.find(e=>e.id===t.learner);if(n&&!n.ghost&&this.alone)return this.giveTurn(n.id,`followup`,e);let r=this.players.find(e=>e.id===t.teacher);return n&&r&&!n.ghost&&!r.ghost&&this.taught<c8?(this.taught++,this.go(`teach`,e,o8.teach)):this.ask(t.index+1,e)}case`teach`:return this.giveTurn(t.learner,`followup`,e);case`checked`:return this.ask(t.index+1,e)}}ask(e,t){let n=this.view;if(Object.assign(n,{learner:null,teacher:null,outcome:null,by:null,given:[],askedTo:null,points:0}),this.stealing=!1,e>=this.rounds.length)return this.go(`end`,t,1/0);n.index=e,n.task=this.round.main,this.go(`read`,t,u8(n.task.text,1200,6e3))}open(e,t,n){this.go(e,t,n)}giveTurn(e,t,n){let r=this.view;t===`followup`&&(r.task=this.round.next,this.players.find(e=>e.id===r.teacher)?.ghost&&(r.teacher=null)),r.askedTo=e,r.outcome=null;let i=t===`followup`?u8(r.task.text,0,4e3):0;this.go(t,n,o8[r.task.kind]+i)}reveal(e){for(let{id:e}of this.players)(this.view.outcome!==`right`||this.view.by!==e)&&this.miss(e);if(this.view.askedTo=null,this.alone&&this.view.outcome===`wrong`&&this.view.by){let e=this.players.find(e=>e.id===this.view.by);e&&!e.ghost&&(this.view.learner=e.id)}this.go(`reveal`,e,u8(this.round.why,3e3,1e4))}go(e,t,n){this.buzzes.clear(),this.decideAt=1/0,Object.assign(this.view,{phase:e,openedAt:t,endsAt:t+n})}score(e,t){this.view.scores[e]+=t,this.view.points=t}miss(e){let t=this.missedBy.get(e)??[];t.includes(this.round)||this.missedBy.set(e,[...t,this.round])}};function u8(e,t,n){return Math.min(n,t+50*Math.max(e.en.length,e.es.length))}var d8=`me`,f8=`ghost`,p8=500,m8=1e3,h8={one:1,two:2,three:3,four:4},g8=[`#ffd23f`,`#4fe0d8`,`#ff9166`,`#c9a2ff`],_8=(e,t)=>({match:new l8([{id:d8,name:d8},{id:f8,name:f8,ghost:!0}],e,200),me:d8,ghost:new n8(f8,t)}),v8=class{world;match;me;away=new Set;watched=[];buzzerUp=!0;buzzerLit=!1;lang=`en`;ghost;shown=``;now=0;last=0;paused=0;fullSince=1/0;order=``;padsFor=``;chosen=0;constructor(e,{match:t,me:n,ghost:r}){this.world=e,this.match=t,this.me=n,this.ghost=r}start(e){this.last=this.now=e,this.ghost&&this.match.start(e),this.arrange()}update({sign:e},t,n){let r=this.ghost&&n-this.last>500;r&&(this.paused+=n-this.last);let i=r?this.now:-1/0,a=e=>Math.max(e-this.paused,i);this.last=n,this.now=n-this.paused;let{match:o,now:s}=this;for(let e of t)e.type===`press`&&this.press(a(e.t),e.pressedAt===void 0?void 0:a(e.pressedAt)),e.type===`choose`&&this.myTurn&&this.choose(Number(e.id));this.myTurn?this.keys(e):e?.name===`thumbsUp`&&this.heldHere(e.ms)&&e.ms>=p8&&o.skip(this.me,s),this.myTurn&&o.view.task.kind===`sort`&&this.checkOrder(),this.myTurn&&o.view.task.kind===`pick`&&s>=o.view.endsAt&&this.send(),this.ghost&&this.ghost.update(o,s),o.tick(s),this.arrange()}watch(e,t){e===this.match.view.askedTo&&(this.watched=t)}get myTurn(){return this.match.view.askedTo===this.me}press(e,t=e){let n=this.match.view;if(this.myTurn&&n.task.kind===`pick`)return this.send();n.phase===`read`||this.match.mayBuzz(this.me)?this.match.buzz(this.me,t<n.openedAt?t:e,this.now):this.match.skip(this.me,this.now)}heldHere(e){return e===1/0||this.now-e>=this.match.view.openedAt}keys(e){let t=C8(e);t&&this.choose(t)}choose(e){let{task:t}=this.match.view;t?.kind===`pick`&&t.options[e-1]&&(this.chosen=e)}send(){let e=this.match.view.task.options[this.chosen-1];e&&this.match.answer(this.me,[e.id],this.now)}checkOrder(){let e=this.world.inSlots(),t=e.join(),n=[...this.world.blocks.values()].some(e=>e.held||e.flying);(t!==this.order||n||e.includes(null))&&(this.order=t,this.fullSince=e.includes(null)||n?1/0:this.now,this.fullSince===1/0)||(this.now-this.fullSince>=m8||this.now>=this.match.view.endsAt)&&this.match.answer(this.me,e.map(e=>x8(e)),this.now)}arrange(){let{world:e,match:t}=this,n=t.view,r=n.phase===`answer`||n.phase===`followup`;e.locked=!(r&&this.myTurn);let i=n.phase===`read`||n.phase===`end`||n.phase===`teach`||!n.task?``:`${n.index}${n.task===t.round.next?`n`:`q`}`;i!==this.shown&&(this.shown=i,e.clear(),this.order=``,this.watched=[],this.fullSince=1/0,i&&n.task.kind===`sort`&&this.putOut(n.task,i));let[a,o]=[`pick`,`sort`].map(e=>r&&this.myTurn&&n.task?.kind===e);r||(this.watched=[]);let s=r&&!this.myTurn&&n.task?.kind===`sort`&&this.watched.length===e.blocks.size;e.slots=o||s?S8(n.task):[],this.buzzerUp=!o&&!s,a?e.pads.length&&this.padsFor===i||(this.padsFor=i,this.chosen=0,e.pads=r6(n.task.options.length)):e.pads=[];for(let t of e.pads)t.chosen=t.number===this.chosen;this.buzzerLit=t.mayBuzz(this.me)||a&&this.chosen>0;let c=n.phase===`reveal`||n.phase===`checked`;[...e.blocks].forEach(([e,t],i)=>{let a=n.task.options.find(t=>t.id===x8(e));if(t.look.label=a.label[this.lang],r&&this.myTurn||Object.assign(t,s?this.watched[i]:t.home,{slot:null,flying:null}),c){let e=n.task.right.indexOf(a.id);t.look.tone=e>=0?`right`:`wrong`,Object.assign(t,{x:b8(e,n.task.right.length),y:y8,slot:null})}else t.look.tone=r&&!this.myTurn&&!s?`dim`:`plain`})}putOut(e,t){e.options.forEach((n,r)=>{this.world.placeBlock(`${t}:${n.id}`,b8(r,e.options.length),y8,{label:n.label[this.lang]})})}tiles(e){let{phase:t,task:n,given:r}=this.match.view;if(n?.kind!==`pick`||t===`read`)return[];let i=t===`reveal`||t===`teach`||t===`checked`;return n.options.map(({id:a,label:o},s)=>({label:o[e],flag:o.flag,number:s+1,tone:i&&n.right.includes(a)?`right`:t!==`followup`&&r.includes(a)?`wrong`:i?`dim`:this.myTurn&&s+1===this.chosen?`chosen`:`plain`}))}hud(e,t=!1){let{match:n,now:r}=this,i=n.view,a=t=>K(t,e),o=(t,r)=>K(t,e).replace(`{name}`,()=>n.players.find(e=>e.id===r)?.name??``),s=[`buzz`,`steal`,`answer`,`followup`,`teach`].includes(i.phase),c={kicker:`${i.index+1} / ${n.rounds.length}`,title:i.task?.text[e]??``,detail:``,mood:`ask`,time:s?Math.max(0,(i.endsAt-r)/(i.endsAt-i.openedAt)):null,tiles:this.tiles(e),flag:i.task?.flag,scores:n.players.map(t=>({name:this.nameOf(t,e),points:i.scores[t.id],active:i.askedTo===t.id,colour:this.colourOf(t.id),away:this.away.has(t.id)}))},l=a(i.task?.kind===`sort`?`sortHow`:this.chosen?t?`sendKeys`:`sendHow`:t?`pickKeys`:`pickHow`);if(i.phase===`read`&&(c.detail=a(`getReady`)),i.phase===`buzz`&&(c.detail=a(`slamWhenYouKnow`)),i.phase===`steal`&&(c.detail=n.mayBuzz(this.me)?this.ghost?a(`ghostMissed`):o(`nameMissed`,i.by):a(this.ghost?`youMissed`:`youMissedFriends`)),i.phase===`answer`&&(c.detail=this.myTurn?l:this.ghost?a(`ghostFirst`):o(`nameFirst`,i.askedTo)),i.phase===`followup`&&(c.kicker=this.myTurn?a(`secondChance`):``,c.detail=this.myTurn?l:o(`secondChanceOf`,i.askedTo)),i.phase===`teach`){c.kicker=c.title;let t=i.teacher===this.me,r=n.players.find(e=>e.id===(t?i.learner:i.teacher));this.headline(c,a(t?`teachThem`:`teachesYou`),r,e),c.detail=t||i.learner===this.me?a(`teachHow`):n.round.why[e]}if(i.phase===`reveal`||i.phase===`checked`){let t=i.by===this.me;c.mood=i.outcome===`right`&&t?`good`:i.outcome===`right`?`plain`:`bad`,c.kicker=c.title,c.title=i.outcome===`nobody`?a(`nobody`):i.outcome===`wrong`?a(i.phase===`checked`?`nearly`:`thisIsIt`):``,i.outcome===`right`&&this.headline(c,`${a(t?`youRight`:`nameRight`)} +${i.points}`,n.players.find(e=>e.id===i.by),e),i.phase===`reveal`&&(c.detail=n.round.why[e])}return i.early===this.me&&(c.detail=a(`tooEarly`)),c}headline(e,t,n,r){let i=n.ghost?K(`theGhost`,r):this.nameOf(n,r);e.title=t.replace(`{name}`,()=>i),e.star={name:i,colour:this.colourOf(n.id)}}nameOf(e,t){return e.id===this.me?K(`you`,t):e.ghost?K(`ghost`,t):e.name}colourOf(e){return g8[this.match.players.findIndex(t=>t.id===e)%g8.length]}},y8=.47,b8=(e,t)=>.5+(e-(t-1)/2)*.235,x8=e=>e.split(`:`)[1],S8=e=>e.right.map((t,n)=>({id:`place`+n,x:b8(n,e.right.length),y:.75})),C8=e=>e?.ms===1/0?h8[e.name]:void 0,w8=400,T8=1e3,E8=e=>`${e.index}:${e.phase}`;function ex(e,t){let{task:n,openedAt:r,endsAt:i,...a}=e.view;return{view:a,task:n&&(n===e.round.next?`next`:`main`),since:t-r,left:i===1/0?null:i-t,missed:Object.fromEntries(e.players.map(t=>[t.id,e.missed(t.id).map(e=>e.id)]))}}var tx=class{players;rounds;tell;view;lost={};answered=``;constructor(e,t,n){this.players=e,this.rounds=t,this.tell=n,this.view={phase:`read`,index:0,task:t[0].main,openedAt:0,endsAt:1/0,askedTo:null,outcome:null,by:null,given:[],points:0,learner:null,teacher:null,early:null,scores:Object.fromEntries(e.map(e=>[e.id,0]))}}get round(){return this.rounds[this.view.index]}tick(){}take({view:e,task:t,since:n,left:r,missed:i},a,o){let s=E8(this.view),c=this.rounds[e.index],l={...e,task:t&&c[t],openedAt:o-n,endsAt:r===null?1/0:o+r};s===E8(l)&&this.view.openedAt>0?l.openedAt=this.view.openedAt:n<T8&&(l.openedAt=o),e.askedTo===a&&(l.endsAt=Math.max(o,l.endsAt-w8)),this.view=l,this.lost=i}stop(){this.view={...this.view,phase:`end`,askedTo:null,endsAt:1/0}}buzz(e,t){let{view:n}=this;this.tell({type:`buzz`,moment:E8(n),ms:Math.round(t-n.openedAt)})}mayBuzz(e){return a8(this.view,e)}answer(e,t){let n=E8(this.view);this.answered!==n&&(this.answered=n,this.tell({type:`answer`,moment:n,given:t}))}skip(){let e=E8(this.view);[`reveal`,`teach`,`checked`].includes(this.view.phase)&&this.tell({type:`skip`,moment:e})}missed(e){return this.rounds.filter(t=>this.lost[e]?.includes(t.id))}records(){return{}}},nx=1e3,rx=100,ix=7,ax=36,ox=8,sx=(e,t)=>Math.round(e*t)||0;function cx({hands:e,pads:t,chosen:n,blocks:r,hits:i}){return{hands:e.map(({visible:e,x:t,y:n,fingers:r,pose:i})=>{if(!e)return[];let a=[sx(t,nx),sx(n,nx)],o=i?[...i.palm,...i.fingers.flat(),...i.thumb.flat(),...i.touch]:r;return[...a,...i?[+!!i.left]:[],...o.map(e=>sx(e,rx))]}),pads:[t,n],blocks:r.map(({x:e,y:t})=>[sx(e,nx),sx(t,nx)]),hits:i}}function lx(e){let{hands:t,pads:n,blocks:r,hits:i}=Object(e),a=(e,t)=>Array.isArray(e)&&e.length<=t&&e.every(e=>Number.isInteger(e)&&Math.abs(e)<=4*nx),o=(e,t,n)=>Array.isArray(e)&&e.length<=t&&e.every(e=>a(e,ax)&&n.includes(e.length));if(!o(t,2,[0,ix,ax])||!o(r,6,[2])||!o([n],1,[2])||!a(i,ox))return null;let s=e=>Math.min(4,Math.max(0,e)),[c,l]=n;return{hands:t,pads:[s(c),s(l)],blocks:r,hits:i.map(s)}}function ux({hands:e,pads:[t,n],blocks:r,hits:i}){return{pads:t,chosen:n,hits:i,blocks:r.map(([e,t])=>({x:e/nx,y:t/nx})),hands:[0,1].map(t=>{let[n,r,...i]=e[t]??[];if(n===void 0)return p2;let a={...p2,visible:!0,x:n/nx,y:r/nx};if(i.length===5)return{...a,fingers:i.map(e=>e/rx)};let[o,...s]=i,c=s.map(e=>e/rx),l=e=>c.splice(0,e),u=l(4),d=Math.hypot(...u),f={left:o===1,palm:d>.1?u.map(e=>e/d):[0,0,0,1],fingers:[0,1,2,3].map(()=>l(4)),thumb:[0,1,2].map(()=>l(3)),touch:l(4)};return{...a,pose:f}})}}var dx=class{waiting=new Map;sent=new Map;sentAt=-1/0;put(e,t){let n=[...this.waiting.get(e)?.hits??[],...t.hits].slice(-8);this.waiting.set(e,{...t,hits:n})}flush(e,t,n){if(!(!this.waiting.size||e-this.sentAt<(t.liveEveryMs??80)||t.busy?.())){for(let[t,r]of this.waiting){let i=JSON.stringify({...r,hits:[]});(i!==this.sent.get(t)||r.hits.length)&&(this.sent.set(t,i),this.sentAt=e,n(t,r))}this.waiting.clear()}}},fx=2e3,px=9e3,mx=14,hx=e=>String(e??``).replace(/\s+/g,` `).trim().slice(0,mx).trim(),gx=class{events;now;host=!0;me=`p1`;match=null;seats;about=``;told=``;pinged=0;made=1;constructor(e,t,n,r=d6){this.events=t,this.now=n,this.seats=[{id:this.me,name:hx(e),ready:!1,here:!0,look:r,token:``,link:null,heard:0,outbox:new dx}]}get quiz(){return this.about}set quiz(e){e!==this.about&&(this.about=e,this.tellRoom())}get members(){return this.seats.map(({id:e,name:t,ready:n,here:r,look:i})=>({id:e,name:t,ready:n,here:r,look:i}))}get playing(){return this.match!==null&&this.match.view.phase!==`end`}get canStart(){return!this.playing&&this.seats.length>1&&this.seats.every(e=>e.ready&&e.here)}accept(e){let t;e.onMessage=n=>{let r=yx(n);if(r){if(!t)r.type===`hello`&&(t=this.welcome(e,hx(r.name),String(r.token),p6(r.look)));else if(t.link===e){if(t.heard=this.now(),r.type===`ready`)t.ready=r.ready===!0,this.tellRoom();else if((r.type===`buzz`||r.type===`answer`||r.type===`skip`)&&this.match)(function(e,t,n,r){let i=e.view;if(n.type===`buzz`){let[a,o]=n.moment.split(`:`),s=i.phase===o||o===`read`&&i.phase===`buzz`;if(Number(a)!==i.index||!s||!Number.isFinite(n.ms))return;e.buzz(t,i.openedAt+(o===`read`?-1:Math.min(n.ms,r-i.openedAt)),r)}else n.moment!==E8(i)||(n.type===`answer`&&Array.isArray(n.given)?e.answer(t,n.given.map(String),r):n.type===`skip`&&e.skip(t,r))})(this.match,t.id,r,this.now()),this.tellMatch();else if(r.type===`live`){let e=lx(r.live);e&&this.pass(t.id,e)}}}},e.onClose=()=>{t?.link===e&&this.drop(t)}}welcome(e,t,n,r){let i=n?this.seats.find(e=>e.token===n&&!e.here):void 0,a=i?null:this.playing?`roomPlaying`:this.seats.length>=4?`roomFull`:null;if(a){vx(e,{type:`refused`,why:a}),setTimeout(()=>e.close(),500);return}let o=i??{id:`p`+ ++this.made,name:``,ready:!1,here:!0,look:r,token:n,link:e,heard:0,outbox:new dx};if(Object.assign(o,{link:e,here:!0,ready:!1,look:r,heard:this.now(),outbox:new dx}),!i){let e=e=>this.seats.some(t=>t.name.toLowerCase()===e.toLowerCase()),n=t||`?`;o.name=n;for(let t=2;e(o.name);t++)o.name=`${n} ${t}`;this.seats.push(o)}return this.tellRoom(),i&&this.playing&&(vx(e,{type:`start`,players:this.match.players,rounds:this.match.rounds}),vx(e,{type:`news`,news:ex(this.match,this.now())})),o}drop(e){let{link:t}=e;Object.assign(e,{link:null,here:!1,ready:!1}),t?.close(),this.playing||(this.seats=this.seats.filter(e=>e.here)),this.tellRoom()}setReady(e){this.seats[0].ready!==e&&(this.seats[0].ready=e,this.tellRoom())}show(e){this.pass(this.me,cx(e))}pass(e,t){for(let n of this.seats)n.link&&n.id!==e&&n.outbox.put(e,t);e!==this.me&&this.events.seen?.(e,ux(t))}start(e){if(!this.canStart)return;let t=this.now(),n=this.seats.map(({id:e,name:t})=>({id:e,name:t}));this.match=new l8(n,e),this.match.start(t);for(let{link:t}of this.seats)t&&vx(t,{type:`start`,players:n,rounds:e});this.told=``,this.tellMatch(),this.events.started(this.match,this.me)}tick(){let e=this.now();if(this.match&&(this.match.tick(e),this.tellMatch(),!this.playing&&this.seats.some(e=>!e.here)&&(this.seats=this.seats.filter(e=>e.here),this.tellRoom())),e-this.pinged>=fx){this.pinged=e;for(let{link:e}of this.seats)e&&vx(e,{type:`ping`})}for(let{link:t,outbox:n}of this.seats)t&&n.flush(e,t,(e,n)=>vx(t,{type:`live`,id:e,live:n}));for(let t of[...this.seats])t.link&&e-t.heard>px&&this.drop(t)}leave(){for(let{link:e}of this.seats)e?.close()}tellRoom(){let{members:e}=this;for(let{id:t,link:n}of this.seats)n&&vx(n,{type:`room`,you:t,members:e,quiz:this.about});this.events.changed()}tellMatch(){let e=JSON.stringify(this.match.view);if(e===this.told)return;this.told=e;let t=ex(this.match,this.now());for(let{link:e}of this.seats)e&&vx(e,{type:`news`,news:t})}},_x=class{link;events;now;host=!1;canStart=!1;me=``;members=[];quiz=``;match=null;ready=!1;heard;pinged=0;over=!1;outbox=new dx;constructor(e,t,n,r,i,a=d6){this.link=n,this.events=r,this.now=i,this.heard=i(),n.onMessage=e=>this.hear(e),n.onClose=()=>this.end(`roomClosed`),vx(n,{type:`hello`,name:hx(e),token:t,look:a})}hear(e){let t=yx(e);if(t&&!this.over){if(this.heard=this.now(),t.type===`refused`&&this.end(t.why===`roomFull`?`roomFull`:`roomPlaying`),t.type===`room`){let e=!this.me;this.me=t.you,this.members=t.members,this.quiz=String(t.quiz??``).slice(0,40),e&&this.ready&&vx(this.link,{type:`ready`,ready:!0}),this.events.changed()}if(t.type===`start`&&(this.match=new tx(t.players,t.rounds,e=>vx(this.link,e)),this.events.started(this.match,this.me)),t.type===`live`){let e=lx(t.live);e&&t.id!==this.me&&this.events.seen?.(String(t.id),ux(e))}t.type===`news`&&this.match?.take(t.news,this.me,this.now())}}setReady(e){this.ready!==e&&(this.ready=e,this.me&&vx(this.link,{type:`ready`,ready:e}))}show(e){this.me&&this.outbox.put(this.me,cx(e))}tick(){let e=this.now();this.over||(this.outbox.flush(e,this.link,(e,t)=>vx(this.link,{type:`live`,live:t})),e-this.pinged>=fx&&(this.pinged=e,vx(this.link,{type:`ping`})),e-this.heard>px&&this.end(`roomClosed`))}leave(){this.over=!0,this.link.close()}end(e){this.over||(this.leave(),this.match&&this.match.view.phase!==`end`&&this.match.stop(),this.events.lost(e))}},vx=(e,t)=>e.send(JSON.stringify(t));function yx(e){try{let t=JSON.parse(String(e));return t&&typeof t==`object`?t:null}catch{return null}}var J=(e,t=e)=>({en:e,es:t}),bx={ar:J(`Argentina`),at:J(`Austria`),au:J(`Australia`),be:J(`Belgium`,`Bélgica`),br:J(`Brazil`,`Brasil`),bt:J(`Bhutan`,`Bután`),ca:J(`Canada`,`Canadá`),ch:J(`Switzerland`,`Suiza`),cn:J(`China`),de:J(`Germany`,`Alemania`),dk:J(`Denmark`,`Dinamarca`),eg:J(`Egypt`,`Egipto`),es:J(`Spain`,`España`),fi:J(`Finland`,`Finlandia`),fr:J(`France`,`Francia`),gb:J(`United Kingdom`,`Reino Unido`),gh:J(`Ghana`),gr:J(`Greece`,`Grecia`),hu:J(`Hungary`,`Hungría`),ie:J(`Ireland`,`Irlanda`),in:J(`India`),is:J(`Iceland`,`Islandia`),it:J(`Italy`,`Italia`),jm:J(`Jamaica`),jp:J(`Japan`,`Japón`),ke:J(`Kenya`,`Kenia`),kr:J(`South Korea`,`Corea del Sur`),lb:J(`Lebanon`,`Líbano`),ma:J(`Morocco`,`Marruecos`),mt:J(`Malta`),mx:J(`Mexico`,`México`),nl:J(`Netherlands`,`Países Bajos`),no:J(`Norway`,`Noruega`),np:J(`Nepal`),nz:J(`New Zealand`,`Nueva Zelanda`),pe:J(`Peru`,`Perú`),pl:J(`Poland`,`Polonia`),pt:J(`Portugal`),ru:J(`Russia`,`Rusia`),se:J(`Sweden`,`Suecia`),th:J(`Thailand`,`Tailandia`),tr:J(`Turkey`,`Turquía`),us:J(`United States`,`Estados Unidos`),uy:J(`Uruguay`),vn:J(`Vietnam`),za:J(`South Africa`,`Sudáfrica`),sd:J(`Sudan`,`Sudán`),et:J(`Ethiopia`,`Etiopía`),ly:J(`Libya`,`Libia`),co:J(`Colombia`)},xx=(e,t,n)=>({kind:`pick`,text:J(e,t),answers:n}),Sx=(e,t,n)=>({kind:`sort`,text:J(e,t),answers:n}),Cx=(...e)=>e.map(e=>bx[e]),wx=(...e)=>e.map(e=>typeof e==`string`?J(e):J(...e)),Tx=(...e)=>({...xx(`Which country has this flag?`,`¿De qué país es esta bandera?`,Cx(...e)),flag:e[0]}),Ex=(...e)=>xx(`Which is the flag of ${t5[e[0]]??bx[e[0]].en}?`,`¿Cuál es la bandera de ${bx[e[0]].es}?`,e.map(e=>({...bx[e],flag:e}))),e5=(e,...t)=>xx(`What is the capital of ${t5[e]??bx[e].en}?`,`¿Cuál es la capital de ${bx[e].es}?`,wx(...t)),t5={us:`the United States`},n5=(e,t,n,r,i)=>({id:e,...t,why:J(n,r),next:i}),r5=[`Put these in order, smallest country first`,`Ordena los países, primero el más pequeño`],i5=[`Put these mountains in order, lowest first`,`Ordena las montañas, primero la más baja`],a5=[`Put these in order, fewest people first`,`Ordénalos, primero el que tiene menos gente`],o5=[`Put these cities in order, from north to south`,`Ordena las ciudades, de norte a sur`],s5=[n5(`flag-jp`,Tx(`jp`,`cn`,`kr`,`th`),`The red circle is the sun. Japan is the Land of the Rising Sun.`,`El círculo rojo es el sol. Japón es el país del sol naciente.`,Tx(`kr`,`jp`,`cn`,`vn`)),n5(`flag-ca`,Tx(`ca`,`pe`,`at`,`dk`),`The red leaf is from a maple, a tree that grows all over Canada.`,`La hoja roja es de arce, un árbol muy común en Canadá.`,Tx(`lb`,`ca`,`mx`,`it`)),n5(`flag-br`,Tx(`br`,`pt`,`jm`,`ar`),`The blue circle shows the night sky over Rio de Janeiro.`,`El círculo azul es el cielo de noche sobre Río de Janeiro.`,Tx(`ar`,`uy`,`br`,`gr`)),n5(`flag-it`,Tx(`it`,`mx`,`ie`,`fr`),`Mexico has the same colours, but with an eagle in the middle.`,`México tiene los mismos colores, pero con un águila en el centro.`,Tx(`mx`,`it`,`es`,`pe`)),n5(`flag-za`,Tx(`za`,`ke`,`jm`,`gh`),`The lines that join stand for people coming together.`,`Las líneas que se juntan son la gente que se une.`,Tx(`ke`,`za`,`gh`,`eg`)),n5(`flag-gr`,Tx(`gr`,`fi`,`ar`,`uy`),`Greece has a white cross and nine blue and white stripes.`,`Grecia tiene una cruz blanca y nueve franjas azules y blancas.`,Tx(`fi`,`gr`,`no`,`is`)),n5(`flag-tr`,Tx(`tr`,`ma`,`eg`,`ch`),`Turkey has a white moon and star. Morocco has a green star.`,`Turquía tiene luna y estrella blancas. Marruecos, una estrella verde.`,Tx(`ma`,`tr`,`cn`,`vn`)),n5(`find-de`,Ex(`de`,`be`,`es`,`nl`),`Germany's stripes lie down: black, red and gold. Belgium's stand up.`,`Las franjas de Alemania van tumbadas: negro, rojo y oro. Las de Bélgica, de pie.`,Ex(`be`,`de`,`fr`,`nl`)),n5(`find-se`,Ex(`se`,`no`,`dk`,`fi`),`Sweden has a yellow cross on blue. Its neighbours have crosses too.`,`Suecia tiene una cruz amarilla sobre azul. Sus vecinos también tienen cruces.`,Ex(`no`,`is`,`dk`,`se`)),n5(`find-au`,Ex(`au`,`nz`,`gb`,`us`),`Australia's stars are white. New Zealand's four stars are red.`,`Las estrellas de Australia son blancas. Las cuatro de Nueva Zelanda, rojas.`,Ex(`nz`,`au`,`gb`,`us`)),n5(`find-np`,Ex(`np`,`in`,`bt`,`ch`),`Nepal is the only country whose flag does not have four sides.`,`Nepal es el único país con una bandera que no tiene cuatro lados.`,Ex(`ch`,`dk`,`np`,`at`)),n5(`find-in`,Ex(`in`,`ie`,`it`,`hu`),`The blue wheel in the middle has 24 spokes.`,`La rueda azul del centro tiene 24 radios.`,Ex(`ie`,`it`,`in`,`fr`)),n5(`stars-us`,xx(`How many stars are on the flag of the United States?`,`¿Cuántas estrellas tiene la bandera de Estados Unidos?`,wx(`50`,`13`,`48`,`52`)),`There is one star for each of the 50 states.`,`Hay una estrella por cada uno de los 50 estados.`,xx(`How many stripes are on the flag of the United States?`,`¿Cuántas franjas tiene la bandera de Estados Unidos?`,wx(`13`,`50`,`7`,`10`))),n5(`capital-au`,e5(`au`,`Canberra`,[`Sydney`,`Sídney`],`Melbourne`,`Perth`),`Sydney is the biggest city, but Canberra was built to be the capital.`,`Sídney es la ciudad más grande, pero Canberra se construyó para ser la capital.`,e5(`nz`,`Wellington`,`Auckland`,`Canberra`,`Queenstown`)),n5(`capital-br`,e5(`br`,`Brasília`,[`Rio`,`Río`],[`São Paulo`,`São Paulo`],`Salvador`),`Rio was the capital until 1960. Then Brazil built Brasília.`,`Río fue la capital hasta 1960. Luego Brasil construyó Brasília.`,e5(`ar`,`Buenos Aires`,`Córdoba`,`Rosario`,`Santiago`)),n5(`capital-ca`,e5(`ca`,`Ottawa`,`Toronto`,`Montreal`,`Vancouver`),`Toronto is the biggest city, but the parliament is in Ottawa.`,`Toronto es la ciudad más grande, pero el parlamento está en Ottawa.`,e5(`us`,`Washington`,[`New York`,`Nueva York`],[`Los Angeles`,`Los Ángeles`],`Chicago`)),n5(`capital-tr`,e5(`tr`,`Ankara`,[`Istanbul`,`Estambul`],[`Izmir`,`Esmirna`],`Antalya`),`Istanbul is bigger, but Ankara has been the capital since 1923.`,`Estambul es más grande, pero Ankara es la capital desde 1923.`,e5(`ma`,`Rabat`,`Casablanca`,[`Marrakesh`,`Marrakech`],`Fez`)),n5(`nile`,xx(`In which country does the river Nile reach the sea?`,`¿En qué país llega al mar el río Nilo?`,Cx(`eg`,`sd`,`et`,`ly`)),`The Nile flows north and ends in the Mediterranean, in Egypt.`,`El Nilo va hacia el norte y acaba en el Mediterráneo, en Egipto.`,xx(`Which country has most of the Amazon rainforest?`,`¿Qué país tiene la mayor parte de la selva del Amazonas?`,Cx(`br`,`pe`,`co`,`mx`))),n5(`ocean`,xx(`Which is the biggest ocean?`,`¿Cuál es el océano más grande?`,wx([`Pacific`,`Pacífico`],[`Atlantic`,`Atlántico`],[`Indian`,`Índico`],[`Arctic`,`Ártico`])),`The Pacific is bigger than all the land on Earth put together.`,`El Pacífico es más grande que toda la tierra firme junta.`,xx(`Which ocean is between Europe and North America?`,`¿Qué océano está entre Europa y América del Norte?`,wx([`Atlantic`,`Atlántico`],[`Pacific`,`Pacífico`],[`Indian`,`Índico`],[`Southern`,`Antártico`]))),n5(`boot`,xx(`Which country looks like a boot on the map?`,`¿Qué país parece una bota en el mapa?`,Cx(`it`,`gr`,`no`,`pt`)),`Italy looks like a boot that is kicking the island of Sicily.`,`Italia parece una bota que da una patada a la isla de Sicilia.`,xx(`Which island is next to the toe of Italy?`,`¿Qué isla está junto a la punta de la bota de Italia?`,wx([`Sicily`,`Sicilia`],[`Corsica`,`Córcega`],[`Crete`,`Creta`],[`Cyprus`,`Chipre`]))),n5(`language`,xx(`Which language do most people speak in Brazil?`,`¿Qué idioma habla la mayoría en Brasil?`,wx([`Portuguese`,`Portugués`],[`Spanish`,`Español`],[`English`,`Inglés`],[`French`,`Francés`])),`Portugal ruled Brazil for about 300 years, and the language stayed.`,`Portugal gobernó Brasil unos 300 años, y el idioma se quedó.`,xx(`Which language do most people speak in Argentina?`,`¿Qué idioma habla la mayoría en Argentina?`,wx([`Spanish`,`Español`],[`Portuguese`,`Portugués`],[`English`,`Inglés`],[`Italian`,`Italiano`]))),n5(`neighbour`,xx(`Which of these countries is next to Spain?`,`¿Cuál de estos países está al lado de España?`,Cx(`pt`,`it`,`de`,`ie`)),`Portugal is to the west of Spain. France is to the north.`,`Portugal está al oeste de España. Francia está al norte.`,xx(`Which of these countries is next to France?`,`¿Cuál de estos países está al lado de Francia?`,Cx(`es`,`pt`,`pl`,`gr`))),n5(`sort-size`,Sx(...r5,Cx(`pt`,`es`,`ar`,`ru`)),`Russia is the biggest country in the world, by far.`,`Rusia es, con mucho, el país más grande del mundo.`,Sx(...r5,Cx(`mt`,`it`,`cn`))),n5(`sort-mountains`,Sx(...i5,wx([`Vesuvius`,`Vesubio`],[`Mount Fuji`,`Monte Fuji`],`Kilimanjaro`,`Everest`)),`Everest is 8,849 metres high. Kilimanjaro is the highest in Africa.`,`El Everest mide 8849 metros. El Kilimanjaro es el más alto de África.`,Sx(...i5,wx(`Teide`,`Mont Blanc`,`Aconcagua`))),n5(`sort-people`,Sx(...a5,Cx(`is`,`pt`,`jp`,`in`)),`India has the most people of any country: more than 1,400 million.`,`India es el país con más gente: más de 1400 millones.`,Sx(...a5,Cx(`mt`,`es`,`us`))),n5(`sort-north`,Sx(...o5,wx(`Oslo`,[`Paris`,`París`],[`Cairo`,`El Cairo`],[`Sydney`,`Sídney`])),`The equator runs between Cairo and Sydney.`,`El ecuador pasa entre El Cairo y Sídney.`,Sx(...o5,wx([`London`,`Londres`],`Madrid`,`Lima`)))],c5=[...new Set(s5.flatMap(e=>[e,e.next]).flatMap(e=>[e.flag,...e.answers.map(e=>e.flag)]))].filter(e=>e!==void 0);function l5(e,t,n=Math.random){let r=d5(e,n),i=r.filter(e=>e.kind===`sort`).slice(0,Math.floor(t/4)),a=r.filter(e=>e.kind===`pick`).slice(0,t-i.length),o=r.filter(e=>!i.includes(e)&&!a.includes(e));return d5([...i,...a,...o].slice(0,t),n).map(e=>({id:e.id,why:e.why,main:u5(e,n),next:u5(e.next,n)}))}function u5(e,t){let n=e.answers.map((e,t)=>({id:`o`+t,label:e})),r=d5(n,t);return e.kind===`sort`&&r.every((e,t)=>e===n[t])&&(r=[...r.slice(1),r[0]]),{kind:e.kind,text:e.text,flag:e.flag,options:r,right:e.kind===`pick`?[`o0`]:n.map(e=>e.id)}}function d5(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var f5=Object.assign({"/node_modules/flag-icons/flags/4x3/ad.svg":()=>i(()=>import(`./ad-BWziBuZo.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ae.svg":()=>i(()=>import(`./ae-SNFa4z0o.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/af.svg":()=>i(()=>import(`./af-BZ0mUc0F.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/afu.svg":()=>i(()=>import(`./afu-CaHfQ_UD.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ag.svg":()=>i(()=>import(`./ag-BFlxBUXE.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ai.svg":()=>i(()=>import(`./ai-DDSAwDn7.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/al.svg":()=>i(()=>import(`./al-BaIbJEdD.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/am.svg":()=>i(()=>import(`./am-DpGQAByo.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ao.svg":()=>i(()=>import(`./ao-CCS7MB_-.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/aq.svg":()=>i(()=>import(`./aq-DZEb4559.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ar.svg":()=>i(()=>import(`./ar-BwN_IHpD.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/arab.svg":()=>i(()=>import(`./arab-Bn39uoYm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/as.svg":()=>i(()=>import(`./as-Ccwk7FoA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/asean.svg":()=>i(()=>import(`./asean-ShgRAQx2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/at.svg":()=>i(()=>import(`./at-BmCFhmYm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/au.svg":()=>i(()=>import(`./au-CqldqhGC.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/aw.svg":()=>i(()=>import(`./aw-DERL8h1d.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ax.svg":()=>i(()=>import(`./ax-BEgMG2XV.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/az.svg":()=>i(()=>import(`./az-CqK5kh4p.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ba.svg":()=>i(()=>import(`./ba-Cof_oIPX.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bb.svg":()=>i(()=>import(`./bb-CPp2BvLp.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bd.svg":()=>i(()=>import(`./bd-D7MPxPEO.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/be.svg":()=>i(()=>import(`./be-xrV07Pty.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bf.svg":()=>i(()=>import(`./bf-Cnd_TJ2p.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bg.svg":()=>i(()=>import(`./bg-SFtFbbNa.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bh.svg":()=>i(()=>import(`./bh-ByMwjSpc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bi.svg":()=>i(()=>import(`./bi-D2tWbjTV.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bj.svg":()=>i(()=>import(`./bj-DOu2TVEJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bl.svg":()=>i(()=>import(`./bl-BNfopxdG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bm.svg":()=>i(()=>import(`./bm-8ggOxAQ0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bn.svg":()=>i(()=>import(`./bn-MAfbnHyc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bo.svg":()=>i(()=>import(`./bo-CloGRVp2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bq-bo.svg":()=>i(()=>import(`./bq-bo-DD9Bupdr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bq-se.svg":()=>i(()=>import(`./bq-se-BGvx3hrX.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bq.svg":()=>i(()=>import(`./bq-P2lsLBlb.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/br.svg":()=>i(()=>import(`./br-DbIOUCud.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bs.svg":()=>i(()=>import(`./bs-tCnNaiHy.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bt.svg":()=>i(()=>import(`./bt-DgaRyNJm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bv.svg":()=>i(()=>import(`./bv-D7CRBOFH.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bw.svg":()=>i(()=>import(`./bw-DNsi5sNF.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/by.svg":()=>i(()=>import(`./by-BrcLd2f4.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/bz.svg":()=>i(()=>import(`./bz-8ibcabDc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ca.svg":()=>i(()=>import(`./ca-Cjry-MAY.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cc.svg":()=>i(()=>import(`./cc-B32S1feM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cd.svg":()=>i(()=>import(`./cd-DLdG6TRt.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cefta.svg":()=>i(()=>import(`./cefta-BIOUHr0K.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cf.svg":()=>i(()=>import(`./cf-DZ00obSJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cg.svg":()=>i(()=>import(`./cg-Cbzc87gK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ch.svg":()=>i(()=>import(`./ch-BLvu7wzY.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ci.svg":()=>i(()=>import(`./ci-D60njXEw.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ck.svg":()=>i(()=>import(`./ck-BMIe4-21.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cl.svg":()=>i(()=>import(`./cl-Cqq2H1LU.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cm.svg":()=>i(()=>import(`./cm-pI33usHm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cn.svg":()=>i(()=>import(`./cn-DCbNKcno.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/co.svg":()=>i(()=>import(`./co-CwQdE5Ev.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cp.svg":()=>i(()=>import(`./cp-CYYYWP8Y.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cr.svg":()=>i(()=>import(`./cr-D_5EwUU3.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cu.svg":()=>i(()=>import(`./cu-DGTk9Dq2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cv.svg":()=>i(()=>import(`./cv-BSpL1u9D.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cw.svg":()=>i(()=>import(`./cw-B52HVZ3v.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cx.svg":()=>i(()=>import(`./cx-DA-LtOKa.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cy.svg":()=>i(()=>import(`./cy-Dua7nHG0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/cz.svg":()=>i(()=>import(`./cz-Dmnw5AZy.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/de.svg":()=>i(()=>import(`./de-dNqHq6GG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/dg.svg":()=>i(()=>import(`./dg-BBJ9fpGt.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/dj.svg":()=>i(()=>import(`./dj-Dyg9hfmm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/dk.svg":()=>i(()=>import(`./dk-DhKs-eXf.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/dm.svg":()=>i(()=>import(`./dm-BiBrz8sC.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/do.svg":()=>i(()=>import(`./do-Ddlob4Ur.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/dz.svg":()=>i(()=>import(`./dz-DoxnbORw.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/eac.svg":()=>i(()=>import(`./eac-eQ-KqlZQ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ec.svg":()=>i(()=>import(`./ec-DVW05Sp5.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ee.svg":()=>i(()=>import(`./ee-eUnRn1C6.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/eg.svg":()=>i(()=>import(`./eg-D4Il8O3Z.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/eh.svg":()=>i(()=>import(`./eh-iANbG7Lm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/er.svg":()=>i(()=>import(`./er-CxWT-ud1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/es-ct.svg":()=>i(()=>import(`./es-ct-BJHqanFH.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/es-ga.svg":()=>i(()=>import(`./es-ga-daj3u_lu.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/es-pv.svg":()=>i(()=>import(`./es-pv-C16B11Kw.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/es.svg":()=>i(()=>import(`./es-SU1yV4Q4.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/et.svg":()=>i(()=>import(`./et-DHim9nrJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/eu.svg":()=>i(()=>import(`./eu-CnAUDGHY.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fi.svg":()=>i(()=>import(`./fi-DuVKbBWM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fj.svg":()=>i(()=>import(`./fj-C4eTqNdR.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fk.svg":()=>i(()=>import(`./fk-DvUCLccN.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fm.svg":()=>i(()=>import(`./fm-DePoU4LG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fo.svg":()=>i(()=>import(`./fo-CdGW3p_F.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/fr.svg":()=>i(()=>import(`./fr-avKkt3OY.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ga.svg":()=>i(()=>import(`./ga-D6CszPFa.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gb-eng.svg":()=>i(()=>import(`./gb-eng-Bbk45GMG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gb-nir.svg":()=>i(()=>import(`./gb-nir-PNiPJg39.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gb-sct.svg":()=>i(()=>import(`./gb-sct-BSmeuCZm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gb-wls.svg":()=>i(()=>import(`./gb-wls-Ct6giMlk.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gb.svg":()=>i(()=>import(`./gb-B6rRlRcU.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gd.svg":()=>i(()=>import(`./gd-DApXsplc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ge.svg":()=>i(()=>import(`./ge-CDQZ8j5M.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gf.svg":()=>i(()=>import(`./gf-DHD8CU9p.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gg.svg":()=>i(()=>import(`./gg-Fl3XnAJJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gh.svg":()=>i(()=>import(`./gh-CjJS9blf.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gi.svg":()=>i(()=>import(`./gi-DzEwgTYd.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gl.svg":()=>i(()=>import(`./gl-BFF1SZQ2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gm.svg":()=>i(()=>import(`./gm-B0yLRLaN.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gn.svg":()=>i(()=>import(`./gn-Bubzxfr9.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gp.svg":()=>i(()=>import(`./gp-DmPoYMyv.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gq.svg":()=>i(()=>import(`./gq-B1sO4CY8.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gr.svg":()=>i(()=>import(`./gr-8z_HWHG9.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gs.svg":()=>i(()=>import(`./gs-CdV3kYbV.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gt.svg":()=>i(()=>import(`./gt-qQTmepuG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gu.svg":()=>i(()=>import(`./gu-Chj01J6l.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gw.svg":()=>i(()=>import(`./gw-C47ea5cr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/gy.svg":()=>i(()=>import(`./gy-De4qKW8h.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/hk.svg":()=>i(()=>import(`./hk-X9TccemA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/hm.svg":()=>i(()=>import(`./hm-Dc57z7lh.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/hn.svg":()=>i(()=>import(`./hn-JoGep_Pe.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/hr.svg":()=>i(()=>import(`./hr-BYLZFvHr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ht.svg":()=>i(()=>import(`./ht-DGBKGbgO.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/hu.svg":()=>i(()=>import(`./hu-D-3YviQk.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ic.svg":()=>i(()=>import(`./ic-DPlBfnp1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/id.svg":()=>i(()=>import(`./id-BP8H3Xu5.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ie.svg":()=>i(()=>import(`./ie-CJ4Il6zK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/il.svg":()=>i(()=>import(`./il-vQoiEnXJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/im.svg":()=>i(()=>import(`./im-C3FqB4qc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/in.svg":()=>i(()=>import(`./in-BD_2F0Uw.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/io.svg":()=>i(()=>import(`./io-BkA8VfWr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/iq-kr.svg":()=>i(()=>import(`./iq-kr-VZVNe_Vm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/iq.svg":()=>i(()=>import(`./iq-Cy-1IGq6.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ir.svg":()=>i(()=>import(`./ir-Dx0ixaf0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/is.svg":()=>i(()=>import(`./is-BhGkNtuu.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/it.svg":()=>i(()=>import(`./it-FkbnjjoL.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/je.svg":()=>i(()=>import(`./je-CInVrIp_.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/jm.svg":()=>i(()=>import(`./jm-DDIe6Ub8.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/jo.svg":()=>i(()=>import(`./jo-BWRuVT5T.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/jp.svg":()=>i(()=>import(`./jp-BnX0lS9G.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ke.svg":()=>i(()=>import(`./ke-BfQH7ze6.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kg.svg":()=>i(()=>import(`./kg-DJg4SZqg.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kh.svg":()=>i(()=>import(`./kh-DRtwO8QK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ki.svg":()=>i(()=>import(`./ki-BA5mEi_t.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/km.svg":()=>i(()=>import(`./km-DNr7cIvi.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kn.svg":()=>i(()=>import(`./kn-DDNHSP6T.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kp.svg":()=>i(()=>import(`./kp-DPiPswaM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kr.svg":()=>i(()=>import(`./kr-uPaGCdtT.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kw.svg":()=>i(()=>import(`./kw-DMmA-UxZ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ky.svg":()=>i(()=>import(`./ky-TjUX-px-.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/kz.svg":()=>i(()=>import(`./kz-00UGH6Cd.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/la.svg":()=>i(()=>import(`./la-CM6i_UFV.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lb.svg":()=>i(()=>import(`./lb-DaMDhLs9.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lc.svg":()=>i(()=>import(`./lc-7Xt5kqkJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/li.svg":()=>i(()=>import(`./li-BaVi9pF2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lk.svg":()=>i(()=>import(`./lk-DNLGW3-0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lr.svg":()=>i(()=>import(`./lr-B5O0Gskg.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ls.svg":()=>i(()=>import(`./ls-2YB3Zqyr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lt.svg":()=>i(()=>import(`./lt-DpMkMPBJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lu.svg":()=>i(()=>import(`./lu-CBJTCTHP.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/lv.svg":()=>i(()=>import(`./lv-6e9vK22J.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ly.svg":()=>i(()=>import(`./ly-Bs_cmBGK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ma.svg":()=>i(()=>import(`./ma-DR1ub1v1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mc.svg":()=>i(()=>import(`./mc-BIuprXQA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/md.svg":()=>i(()=>import(`./md-BAig0xPH.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/me.svg":()=>i(()=>import(`./me-D2gc4EQc.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mf.svg":()=>i(()=>import(`./mf-Bj9LuxXq.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mg.svg":()=>i(()=>import(`./mg-Cpqte2aJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mh.svg":()=>i(()=>import(`./mh-CMnqDfT2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mk.svg":()=>i(()=>import(`./mk-DhtuDg8x.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ml.svg":()=>i(()=>import(`./ml--Y2PEppv.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mm.svg":()=>i(()=>import(`./mm-Crzu06QU.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mn.svg":()=>i(()=>import(`./mn-CqcELjxB.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mo.svg":()=>i(()=>import(`./mo-DkygMjMA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mp.svg":()=>i(()=>import(`./mp-B42JFzHS.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mq.svg":()=>i(()=>import(`./mq-BQ5iUkvm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mr.svg":()=>i(()=>import(`./mr-Vcl1lDv_.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ms.svg":()=>i(()=>import(`./ms-Dg65bt-O.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mt.svg":()=>i(()=>import(`./mt-BgPVrHXh.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mu.svg":()=>i(()=>import(`./mu-NqW-fiJt.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mv.svg":()=>i(()=>import(`./mv-B-5MOhl7.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mw.svg":()=>i(()=>import(`./mw-CkXbmVbd.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mx.svg":()=>i(()=>import(`./mx-CcTTjq2f.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/my.svg":()=>i(()=>import(`./my-CaByRLDh.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/mz.svg":()=>i(()=>import(`./mz-DJPDEdVk.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/na.svg":()=>i(()=>import(`./na-B7KD8MlA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nato.svg":()=>i(()=>import(`./nato-D5oGo_qg.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nc.svg":()=>i(()=>import(`./nc-CpCvz_JD.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ne.svg":()=>i(()=>import(`./ne-CTXitge_.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nf.svg":()=>i(()=>import(`./nf-DtErG9lk.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ng.svg":()=>i(()=>import(`./ng-DpYDWyVP.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ni.svg":()=>i(()=>import(`./ni-EkUipzdj.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nl.svg":()=>i(()=>import(`./nl-FQQD7dbz.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/no.svg":()=>i(()=>import(`./no-7R14l-z5.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/np.svg":()=>i(()=>import(`./np-Bk5fjf15.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nr.svg":()=>i(()=>import(`./nr-V-ZKLUu-.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nu.svg":()=>i(()=>import(`./nu-BcNwOInw.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/nz.svg":()=>i(()=>import(`./nz-D9OuW5rb.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/om.svg":()=>i(()=>import(`./om-ByQAySbm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pa.svg":()=>i(()=>import(`./pa-glqu66e_.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pc.svg":()=>i(()=>import(`./pc-CpbddsWr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pe.svg":()=>i(()=>import(`./pe-BsA7ixLK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pf.svg":()=>i(()=>import(`./pf-DKs9vDei.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pg.svg":()=>i(()=>import(`./pg-D8UjLGL1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ph.svg":()=>i(()=>import(`./ph-BzMZZ6Wq.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pk.svg":()=>i(()=>import(`./pk-C4hl8P_v.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pl.svg":()=>i(()=>import(`./pl-C3VLxh8k.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pm.svg":()=>i(()=>import(`./pm-DgnYiP2I.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pn.svg":()=>i(()=>import(`./pn-z1jlEKZC.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pr.svg":()=>i(()=>import(`./pr-BGPX_n3U.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ps.svg":()=>i(()=>import(`./ps-CNbvTdED.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pt-20.svg":()=>i(()=>import(`./pt-20-DG2EdXDN.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pt-30.svg":()=>i(()=>import(`./pt-30-Dq8ryvIM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pt.svg":()=>i(()=>import(`./pt-D2_0ckZ5.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/pw.svg":()=>i(()=>import(`./pw-ByN8RDMI.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/py.svg":()=>i(()=>import(`./py-B6zLNUqK.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/qa.svg":()=>i(()=>import(`./qa-DSroJYTA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/re.svg":()=>i(()=>import(`./re--xGKIQ5p.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ro.svg":()=>i(()=>import(`./ro-CSOUUP-a.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/rs.svg":()=>i(()=>import(`./rs-C0gytdjR.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ru.svg":()=>i(()=>import(`./ru-CvTac2E6.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/rw.svg":()=>i(()=>import(`./rw-CEplb-V1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sa.svg":()=>i(()=>import(`./sa-C0XKAeVh.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sb.svg":()=>i(()=>import(`./sb-BfqX5OdX.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sc.svg":()=>i(()=>import(`./sc-CAmISg6i.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sd.svg":()=>i(()=>import(`./sd-BuUOEV_f.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/se.svg":()=>i(()=>import(`./se-DQrNFRer.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sg.svg":()=>i(()=>import(`./sg-jS-rpTl1.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sh-ac.svg":()=>i(()=>import(`./sh-ac-CSu6XxZr.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sh-hl.svg":()=>i(()=>import(`./sh-hl-CquY1cne.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sh-ta.svg":()=>i(()=>import(`./sh-ta-D13Qvv8W.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sh.svg":()=>i(()=>import(`./sh-qkEYsER0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/si.svg":()=>i(()=>import(`./si-BE2mLzwT.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sj.svg":()=>i(()=>import(`./sj-pTunz5nJ.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sk.svg":()=>i(()=>import(`./sk-DvOXf3KV.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sl.svg":()=>i(()=>import(`./sl-B5SSAyf4.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sm.svg":()=>i(()=>import(`./sm-BU4aMPTm.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sn.svg":()=>i(()=>import(`./sn-BF70nOVa.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/so.svg":()=>i(()=>import(`./so-C3n3YjGi.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sr.svg":()=>i(()=>import(`./sr-PyZQAZIn.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ss.svg":()=>i(()=>import(`./ss-BIDQ9bnM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/st.svg":()=>i(()=>import(`./st-CeLP0xKt.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sv.svg":()=>i(()=>import(`./sv-BFVzdxGh.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sx.svg":()=>i(()=>import(`./sx-DBiZr_7N.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sy.svg":()=>i(()=>import(`./sy-DGfslRF8.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/sz.svg":()=>i(()=>import(`./sz-ByTr0zow.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tc.svg":()=>i(()=>import(`./tc-DH3k0yjx.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/td.svg":()=>i(()=>import(`./td-DnHjJAun.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tf.svg":()=>i(()=>import(`./tf-CmqB5qqo.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tg.svg":()=>i(()=>import(`./tg-CGEFChwO.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/th.svg":()=>i(()=>import(`./th-B4wN2nbR.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tj.svg":()=>i(()=>import(`./tj-BXepXW0A.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tk.svg":()=>i(()=>import(`./tk-D-FSHGD7.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tl.svg":()=>i(()=>import(`./tl-D1CTSZ7y.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tm.svg":()=>i(()=>import(`./tm-CbEFfnAn.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tn.svg":()=>i(()=>import(`./tn-fR3qdqgL.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/to.svg":()=>i(()=>import(`./to-D7aGDYrF.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tr.svg":()=>i(()=>import(`./tr-D3Sz1mB0.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tt.svg":()=>i(()=>import(`./tt-BIcVW1f9.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tv.svg":()=>i(()=>import(`./tv-Bdg4r93t.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tw.svg":()=>i(()=>import(`./tw-CUJ008Bj.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/tz.svg":()=>i(()=>import(`./tz-SEnY6zic.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ua.svg":()=>i(()=>import(`./ua-Ec71BSrN.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ug.svg":()=>i(()=>import(`./ug-B-C8JMHI.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/um.svg":()=>i(()=>import(`./um-C4RrYHCU.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/un.svg":()=>i(()=>import(`./un-Dw88Krat.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/us.svg":()=>i(()=>import(`./us-DbsS6dsE.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/uy.svg":()=>i(()=>import(`./uy-JleWOKWG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/uz.svg":()=>i(()=>import(`./uz-CiqdzhdY.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/va.svg":()=>i(()=>import(`./va-C3YmkGUb.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/vc.svg":()=>i(()=>import(`./vc-K_LF2mQA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ve.svg":()=>i(()=>import(`./ve-B87s33wI.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/vg.svg":()=>i(()=>import(`./vg-CsAl5RmA.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/vi.svg":()=>i(()=>import(`./vi-BrbBzhci.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/vn.svg":()=>i(()=>import(`./vn-C7aqoDl7.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/vu.svg":()=>i(()=>import(`./vu-MTVRNO5i.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/wf.svg":()=>i(()=>import(`./wf-EGZOJhtF.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ws.svg":()=>i(()=>import(`./ws-Bbbdvf-f.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/xk.svg":()=>i(()=>import(`./xk-BOi3kR0_.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/xx.svg":()=>i(()=>import(`./xx-SIy8fvUM.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/ye.svg":()=>i(()=>import(`./ye-DUoroJLG.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/yt.svg":()=>i(()=>import(`./yt-CIiPAKh8.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/za.svg":()=>i(()=>import(`./za-BPdswURB.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/zm.svg":()=>i(()=>import(`./zm-3ns54Ge2.js`).then(e=>()=>e.default),[],import.meta.url),"/node_modules/flag-icons/flags/4x3/zw.svg":()=>i(()=>import(`./zw-CHSP097A.js`).then(e=>()=>e.default),[],import.meta.url)}),p5=new Map;function m5(e,t,n,r,i){let a=p5.get(t);if(!a)return!1;let o=i*.75;return e.save(),e.beginPath(),e.roundRect(n-i/2,r-o/2,i,o,14),e.clip(),e.drawImage(a,n-i/2,r-o/2,i,o),e.restore(),t===`np`||(e.save(),e.strokeStyle=`#04101f`,e.lineWidth=6,e.beginPath(),e.roundRect(n-i/2,r-o/2,i,o,14),e.stroke(),e.restore()),!0}var h5={ask:150,answer:44,why:170},g5=(e,t)=>String(e??``).replace(/\s+/g,` `).trim().slice(0,t).trim();function _5(e){let{ask:t,answers:n,why:r,sort:i}=Object(e),a=new Set,o=(Array.isArray(n)?n:[]).map(e=>g5(e,h5.answer)).filter(e=>e&&!a.has(e.toLowerCase())&&a.add(e.toLowerCase())).slice(0,4),s=g5(t,h5.ask);return!s||!g5(Array.isArray(n)?n[0]:``,h5.answer)||o.length<(i?3:2)?null:{ask:s,answers:o,why:g5(r,h5.why),...i?{sort:!0}:{}}}var v5=e=>({en:e,es:e});function y5(e,t=24,n=Math.random){let r=function(e){let t=e.search(/\n[=#\s\d.]*(references|bibliography|further reading|external links|see also|works cited|notes and references|referencias|bibliografía|enlaces externos|véase también|notas y referencias)[=\s:]*\n/i);return t>e.length*.4?e.slice(0,t):e}(e),i=function(e){let t=r7(e.slice(0,2e4).toLowerCase()),n=e=>t.filter(t=>S5[e].has(t)).length;return n(`es`)>n(`en`)?`es`:`en`}(r),a=function(e){let t=[[]];for(let n of e.split(`
`)){let e=n.trim();if(!e)continue;let r=p7(e);r?t[t.length-1].push(r):t[t.length-1].length&&t.push([])}return t.filter(e=>e.length>=3).flat()}(r),o=u7(r,a.map(e=>e.line)),s=o.map(e=>x7(e,i)).filter(e=>e!==null),c=function(e,t){let n=S5[t],[r,i]=[new Map,new Map],a=(e,r,i,a,o,s)=>{let c=e.get(r)??{times:0,noun:0,shown:i,articles:[],places:0};c.times++,s&&E7(o,n)&&c.noun++;let l=e9(a,t);l&&c.articles.push(l),/^(in|at|en)$/i.test(a)&&c.places++,e.set(r,c)};for(let o of e){for(let e of o.matchAll(T7)){let t=e[0].replace(/['’]s$/,``);if(n.has(t.toLowerCase())||t.length<3||E5.test(t))continue;let i=o.slice(0,e.index).trimEnd().split(` `).pop();a(r,t,t,i,o.slice(e.index+t.length),!/^\p{Lu}/u.test(i)||e.index<5)}let e=[...o.matchAll(/[\p{L}\d]+(?:[-'’][\p{L}\d]+)*/gu)];e.forEach(({0:r,index:s},c)=>{if(r.length<5||!/^\p{Ll}+$/u.test(r)||n.has(r)||b7(r)||E5.test(r))return;let l=e[c-1]?.[0].toLowerCase()??``;a(i,a7(r),r,l,o.slice(s+r.length),C5[t].has(l)&&!(t===`en`&&/(ly|ing|est)$/.test(r))&&!/mente$/.test(r))})}let o=[...i.values()].filter(e=>e.times>=3&&e.noun>=2&&e.noun/e.times>=.4).sort((e,t)=>t.times-e.times).slice(0,40),s=[...r.values()].filter(e=>e.noun>0).sort((e,t)=>t.times-e.times||t.shown.length-e.shown.length).slice(0,60),c=new Map([...s,...o].map(e=>[e.shown,{text:e.shown,article:(e=>[...new Set(e)].sort((t,n)=>e.filter(e=>e===n).length-e.filter(e=>e===t).length)[0]??``)(e.articles),place:e.places>0&&e.places>=e.times/5}]));return o7([...c.keys()]).map(e=>c.get(e))}(o,i),l=o7([...a.map(e=>e.term),...s.map(e=>e.term)]),u=[l,o7([...l,...c.map(e=>e.text)])],d=[...new Set(o.flatMap(e=>e.match(r9)??[]))].map(Number),f=[],p=(e,t,n,r)=>r&&f.push({draft:r,at:n,worth:t,kind:e});return p(`order`,5,0,function(e,t){let n=e.map(({term:e,meaning:n})=>{let r=n.match(/^(\d[\d.,\s]*)\s*([\p{L}%°²³/]*)$/u);return r&&e.length<=24?{term:n7(e),size:function(e,t){let n=e.trim().replace(/\s/g,``),r=/^\d{1,3}([.,]\d{3})+$/.test(n);return Number(r?n.replace(/[.,]/g,``):t===`es`?n.replace(/\./g,``).replace(`,`,`.`):n.replace(/,/g,``))}(r[1],t),unit:r[2]}:null}).filter(e=>e!==null),r=n.filter(e=>e.unit===n[0].unit&&!Number.isNaN(e.size)),i=new Map(r.map(e=>[e.size,e]));if(i.size<4)return null;let a=[...i.values()].sort((e,t)=>e.size-t.size),o=[0,1,2,3].map(e=>a[Math.round(e*(a.length-1)/3)]),s=!o[0].unit&&o.every(e=>e.size>=1e3&&e.size<=2100);return{ask:t===`es`?s?`Ponlos en orden, primero el más antiguo`:`Ponlos en orden, de menor a mayor`:s?`Put these in order, earliest first`:`Put these in order, smallest first`,answers:o.map(e=>e.term),why:o.map(e=>`${e.term}: ${s?e.size:e.size.toLocaleString(t)}${e.unit&&` `+e.unit}`).join(` · `),sort:!0}}(a,i)),a.forEach((e,t)=>p(`pair`,4,t/a.length,h7(e,a,u,i,n))),o.forEach((e,t)=>{let r=t/o.length,a=x7(e,i),s=a&&S7(a,e,u,i,n);if(s)return p(`fact`,3,r,s);if(!d7(e,i))return;let l=n7(e.replace(e7[i],``)),f=function(e,t,n,r){if(e.length>w7)return null;for(let i of t){let a=e.indexOf(i.text);if(a<1)continue;let[o,s]=[e.slice(0,a),e.slice(a+i.text.length)];if(/[\p{L}\d-]$/u.test(o)||/^['’\p{L}\d-]/u.test(s)||i7(o,i.text)||i7(s,i.text))continue;let c=o.trimEnd().split(` `).pop();if(t9(i.text)&&o.trim().includes(` `)&&/^\p{Lu}/u.test(c)||!E7(s,S5[n])||/^\s\p{Lu}/u.test(s)||!t9(i.text)&&!C5[n].has(c.toLowerCase()))continue;let l=e9(c,n),u=t.filter(e=>t9(e.text)===t9(i.text)&&(!l||!e.article||e.article===l)&&(t9(i.text)?e.place===i.place:/s$/.test(e.text)===/s$/.test(i.text))&&!(n===`en`&&/^an?$/i.test(c)&&/^[aeiou]/i.test(e.text)!==/^[aeiou]/i.test(i.text))),d=i9(i.text,u.map(e=>e.text),[e],r);if(d.length===3)return{ask:n9(e,a,i.text),answers:[i.text,...d],why:f7(e)}}return null}(l,c,i,n);if(f&&t9(f.answers[0]))return p(`name`,2.4,r,f);let m=function(e,t,n){let r=e.match(r9);if(r?.length!==1||e.length>w7)return null;let i=Number(r[0]),a=o9(t.filter(e=>e!==i&&Math.abs(e-i)<=40),n).slice(0,2);for(let e of o9([-23,-14,-9,-5,6,11,17,26],n))a.length<3&&i+e<=2030&&!a.includes(i+e)&&a.push(i+e);return{ask:n9(e,e.indexOf(r[0]),r[0]),answers:[i,...a.slice(0,3)].map(String),why:f7(e)}}(l,d,n);if(m)return p(`year`,2.2,r,m);if(f)return p(`idea`,2,r,f);p(`amount`,1,r,function(e,t){if(e.length>w7)return null;let n=[...e.matchAll(/(?<![\p{L}\d.,–−-])\d+(?:[.,]\d+)*(?![\d–−-])/gu)];if(n.length!==1)return null;let[r]=n[0],i=n[0].index;if(/(figure|fig\.|chapter|page|unit|table|step|figura|capítulo|página|tema|unidad|tabla|paso)\s*$/i.test(e.slice(0,i))||[e.slice(0,i).trim().split(` `).pop(),...e.slice(i+r.length).trim().split(/[\s,]+/).slice(0,2)].some(e=>E5.test(e)&&e.length>2))return null;let a=r.match(/[.,](\d+)$/),o=a!==null&&a[1].length===3,s=a&&!o?a[1].length:0,c=Number(o?r.replace(/[.,]/g,``):r.replace(`,`,`.`));if(!(c>2))return null;let l=/^\s?(%|per ?cent|por ciento)/.test(e.slice(i+r.length)),u=e=>{let t=e.toFixed(s);return o?t.replace(/\B(?=(\d{3})+$)/g,a[0][0]):s?t.replace(`.`,a[0][0]):t},d=s?10**-s:10**Math.max(0,String(Math.trunc(c)).match(/0*$/)[0].length),f=new Set;for(let e of o9([.5,.7,1.3,1.5,2,3],t)){let t=Math.max(d,Math.round(c*e/d)*d);f.size<3&&u(t)!==r&&(!l||t<=100)&&f.add(u(t))}return f.size===3?{ask:n9(e,i,r),answers:[r,...f],why:f7(e)}:null}(l,n))}),function(e,t){let n=[],r=new Set,i=new Map,a=new Map,o=[...e].sort((e,t)=>t.worth-e.worth||e.at-t.at);for(let e of[Math.ceil(t/6),1/0])for(let s of o){let o=Math.min(5,Math.floor(s.at*6)),c=s.draft.sort?`#`+s.draft.ask:t7(s.draft.answers[0]),l=a.get(s.kind)??0;n.length>=t||r.has(c)||(i.get(o)??0)>=e||l>=Math.ceil((b5[s.kind]??1)*t)||(r.add(c),i.set(o,(i.get(o)??0)+1),a.set(s.kind,l+1),n.push(s))}return n.sort((e,t)=>e.at-t.at).map(e=>e.draft)}(f,t)}var b5={year:.25,amount:.15},x5=e=>new Set(e.split(` `)),S5={en:x5(`a an the and or but nor so yet if then than that this these those which who whom whose what when where why how of in on at by for from to into onto over under between among through during before after above below with without within about against as is are was were be been being am do does did done has have had having can could may might must shall should will would not no it its he him his she her they them their we us our you your i me my there here also very more most much many some any each every both either neither other another such only own same too just even still again once ever never often while because until although though however therefore thus one two three first second new called known`),es:x5(`el la los las un una unos unas lo al del y e o u pero ni si que quien quienes cual cuales cuyo cuya cuando donde como por para de en a con sin sobre entre hasta desde hacia durante ante bajo tras según contra es son era eran fue fueron ser sido siendo está están estaba estaban estar ha han había habían haber hay hace puede pueden podía debe deben no sí se le les me te nos su sus mi tu este esta estos estas ese esa esos esas aquel aquella esto eso ello él ella ellos ellas yo nosotros usted ustedes más menos muy mucho mucha muchos muchas poco poca todo toda todos todas otro otra otros otras cada ambos mismo misma algunos algunas alguno alguna ningún ninguna también además sin embargo así entonces ya aún todavía siempre nunca porque aunque mientras pues uno dos tres primer primera primero nuevo nueva llamado llamada`)},C5={en:x5(`the a an of in by with between into from`),es:x5(`el la los las un una de del al en por con entre`)},w5={en:/^(it|its|he|she|they|their|his|her|this|these|that|those|such|here|there|so|then|but|and|or|because|also|another|other|both|we|you|i|if|which|who|what|how|why|when|do|does|did|is|are|can|see|look|write|read|answer|explain|describe|complete|choose|remember)\b/i,es:/^(él|ella|ellos|ellas|esto|esta|este|estos|estas|eso|esa|ese|esos|esas|ello|su|sus|se|lo|así|entonces|pero|y|o|porque|también|además|otro|otra|otros|otras|ambos|ambas|aquí|allí|si|que|quien|qué|cómo|por qué|cuál|cuándo|es|son|fue|puede|pueden|mira|escribe|lee|responde|explica|describe|completa|elige|recuerda|observa)(?![\p{L}])/iu},T5={en:/\b(this|these|the latter|the former|the following|such an?|the same|as above|below)\b/i,es:/(?<!\p{L})(este|esta|estos|estas|esto|ese|esa|esos|esas|dich[oa]s?|siguientes?|anteriormente|posteriormente|mism[oa]s?|aquell?[oa]s?)(?!\p{L})/iu},E5=/^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|lunes|martes|miércoles|jueves|viernes|sábado|domingo|[ivxlc]+)$/i,e7={en:/^(however|therefore|moreover|furthermore|in addition|for example|for instance|as a result|in fact|today|nowadays|finally|in general|generally|in short|of course|interestingly|similarly|in other words|on the other hand|in response|as such|nevertheless|likewise|traditionally|historically),\s+/i,es:/^(sin embargo|por (?:lo )?tanto|además|por ejemplo|por eso|en realidad|de hecho|hoy en día|actualmente|finalmente|por último|en general|en resumen|en cambio|así|es decir|por otro lado|por otra parte|asimismo|no obstante|de forma que|a su vez),\s+/i},t7=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{M}/gu,``).replace(/[^\p{L}\p{N}]+/gu,` `).trim(),n7=e=>e.charAt(0).toUpperCase()+e.slice(1),r7=e=>e.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)??[],i7=(e,t)=>` ${t7(e)} `.includes(` ${t7(t)} `),a7=e=>t7(e).replace(/(es|s|e)$/,``);function o7(e){let t=new Set;return e.filter(e=>e&&!t.has(a7(e))&&t.add(a7(e)))}var s7=`․`,c7=/\b(Mr|Mrs|Ms|Dr|Prof|St|vs|etc|e\.g|i\.e|approx|Fig|No|Vol|Jr|Sr|Sra|Srta|Dra|Ud|Uds|pág|núm|p\. ej|a\. ?C|d\. ?C|[A-Z]|U\.S|U\.K|EE\. ?UU|[Aa]rt|[Aa]rts|[Pp]ágs|[Cc]ap|et al)\./gu,l7=/https?:|www\.|\bISBN|\bdoi\b|©|copyright|retrieved|archived from|archivado el|wayback|university press|editorial\b|\(ed(s|\.)|\bpp\. ?\d/i;function u7(e,t=[]){let n=new Set(t),r=e.split(`
`).map(e=>e.trim()),i=new Map;for(let e of r)e&&i.set(e,(i.get(e)??0)+1);let a=[``];for(let e of r){if(!e||n.has(e)){a.push(``);continue}if(/^[\d\s.–-]+$/.test(e)||e.length<80&&i.get(e)>2)continue;let t=a[a.length-1],r=/^[•●▪◦‣*–-]\s/.test(e),o=t.length<60&&!/[.!?:,;]$/.test(t)&&/^[\p{Lu}¿¡"“]/u.test(e)&&t.split(` `).length<8;t?r||o?a.push(e.replace(/^[•●▪◦‣*–-]\s*/,``)):/[\p{Ll}]-$/u.test(t)&&/^\p{Ll}/u.test(e)?a[a.length-1]=t.slice(0,-1)+e:a[a.length-1]=`${t} ${e}`:a[a.length-1]=e.replace(/^[•●▪◦‣*–-]\s*/,``)}return a.flatMap(e=>e.replace(/\s*\[\d+(?:[,–-]\s*\d+)*\]/g,``).replace(c7,e=>e.replaceAll(`.`,s7)).split(/(?<=[.!?]["”»)]?)\s+(?=["“«(¿¡]?[\p{Lu}\d¿¡])/u)).map(e=>e.replaceAll(s7,`.`).trim()).filter(e=>/[.!]["”»)]?$/.test(e)&&e.length>=25&&e.length<=320&&r7(e).length>=5&&e.split(`(`).length===e.split(`)`).length&&!l7.test(e))}var d7=(e,t)=>!w5[t].test(e.replace(e7[t],``))&&!T5[t].test(e)&&!/^\p{Ll}/u.test(e)&&!/[“”"«»:]/.test(e);function f7(e){if(e.length<=h5.why)return e;let t=e.slice(0,h5.why-1),n=Math.max(t.lastIndexOf(`, `),t.lastIndexOf(`; `));return t.slice(0,n>80?n:t.lastIndexOf(` `))+`…`}function p7(e){let t=e.replace(/^(?:[•●▪◦‣*-]|\d{1,3}[.)])\s+/,``).match(/^([^\t:=]{1,60}?)\s*(?:\t+\s*|:\s+|\s+[-–—=→]+\s+)(\S.*)$/u);if(!t||l7.test(e))return null;let[n,r]=[t[1].trim(),t[2].replace(/\t.*$/,``).replace(/\.$/,``).trim()];return/[\p{L}\d]/u.test(n)&&/[\p{L}\d]/u.test(r)&&r7(n).length<=8&&r.length<=200&&!/[.!]$/.test(n)?{term:n,meaning:r,line:e}:null}var m7=e=>e.length<=32&&r7(e).length<=5;function h7({term:e,meaning:t},n,r,i,a){let o=`${n7(e)}: ${t}`;if(m7(t)){let r=i9(t,n.map(e=>e.meaning).filter(m7),[e],a);if(r.length===3)return{ask:/\?$/.test(e)?e:`${n7(e)}: …?`,answers:[t,...r],why:o}}if(e.length>h5.answer)return null;let s=C7(t,105);if(!s||i7(s,e))return null;let c=a9(r,t=>i9(e,t,[s],a));return c.length<3?null:{ask:i===`es`?`¿Qué es? ${n7(s)}`:`What is it? ${n7(s)}`,answers:[e,...c].map(n7),why:o}}var g7=`([\\p{L}][\\p{L}\\p{N}'’-]*(?: [\\p{L}\\p{N}][\\p{L}\\p{N}'’-]*){0,4})`,_7=`(?:\\s*\\([^)]*\\))?(?:,[^,.]{3,70},)?`,v7={en:RegExp(`^(?:(?:The|A|An)\\s+)?${g7}${_7}\\s+(is|are|was|were|means|refers to|is called|are called)\\s+((?:the|a|an|any|when)\\s.+)$`,`u`),es:RegExp(`^(?:(?:El|La|Los|Las|Un|Una)\\s+)?${g7}${_7}\\s+(es|son|era|eran|fue|fueron|significa|consiste en)\\s+((?:el|la|los|las|un|una|unos|unas|aquel|aquella|cualquier|cuando)\\s.+)$`,`u`)},y7=new Set([...x5(`reason result example problem idea thing way name part kind type number difference question answer case fact aim goal purpose effect cause it something someone people everything nothing process series group place time year day month century end start beginning use return level amount degree rate size length height width diameter surface composition concept potential theory majority minority thousand million kilometre kilometer metre meter contact world detail addition absorption presence change event period stage step term word form set side point area region order range view work role value system model method area example largest smallest highest lowest greatest research decree`),...x5(`razón resultado ejemplo problema idea cosa forma manera nombre parte tipo número diferencia pregunta respuesta caso hecho objetivo fin efecto causa algo alguien gente nada proceso serie grupo lugar tiempo año día mes siglo final inicio principio uso nivel cantidad grado tamaño longitud altura anchura diámetro superficie composición concepto teoría mayoría minoría millón kilómetro metro mundo detalle presencia cambio momento periodo período etapa paso término palabra conjunto lado punto zona región orden papel valor último igual actualidad medio torno señor mano sistema modelo método interior exterior tanto cerca centro crisis propuesta sesión hombre objeto partícula balance vista través partir izquierda derecha vida inglés español contenido`)].map(e=>a7(e))),b7=e=>y7.has(a7(e));function x7(e,t){let n=e.replace(e7[t],``);if(w5[t].test(n))return null;let r=n7(n).match(v7[t]);if(!r)return null;let[,i,a,o]=r,s=i.toLowerCase().split(` `);return s.some(e=>S5[t].has(e)&&![`of`,`de`,`del`,`and`,`y`,`the`,`la`,`el`,`los`,`las`].includes(e))||S5[t].has(s[0])||S5[t].has(s[s.length-1])||b7(s[0])||b7(s[s.length-1])||i.length>h5.answer||T5[t].test(e)||/^(la|el|los|las) (de|del|que|cual)(?!\p{L})/iu.test(o)||E5.test(i)?null:{term:n7(i),verb:a,meaning:o.replace(/[.!]["”»)]?$/,``)}}function S7({term:e,verb:t,meaning:n},r,i,a,o){let s=C7(n,100);if(!s||r7(s).length<4||r7(e).some(e=>e.length>3&&r7(s).some(t=>a7(t)===a7(e))))return null;let c=a9(i,t=>i9(e,t,[s,r],o)),l;return c.length<3?null:(l=a===`es`?t===`significa`?`¿Qué palabra significa ${s}?`:`${n7(t)} ${s}. ¿Qué ${t}?`:t===`means`||t===`refers to`?`Which word means ${s}?`:t.endsWith(`called`)?`What ${t} ${s}?`:`Which of these ${t} ${s}?`,t===`consiste en`&&(l=`Consiste en ${s}. ¿Qué es?`),{ask:l,answers:[e,...c].map(n7),why:f7(r)})}function C7(e,t){let n=e.replace(/,? (?:and|but|y|pero) (?:it|they|he|she|is|are|was|were|has|have|es|son|fue|se|está|están|tiene|tienen)\s.*$/i,``);if(n.length<=t)return n;for(let e of[/; /g,/ [–—] /g,/: /g,/, (?=(?:which|who|where|whose|with|such|known|also|including|usually|que|quien|cuyo|cuya|donde|con|como|conocid|también|normalmente|formad)\p{L}*\s)/gu,/ \(/g]){let r=[...n.matchAll(e)].map(e=>e.index).filter(e=>e>=32&&e<=t).pop();if(r&&!/\s(which|that|who|while|que|quienes?|mientras)\s\S+(\s\S+)?$/i.test(n.slice(0,r))&&!/ (by|in|through|por|en|con) (which|los? que|las? que|el cual|la cual)\s/i.test(n.slice(0,r)))return n.slice(0,r)}return null}var w7=130,T7=/(?<=[\p{L}\d,;)]\s(?:["“«(])?)\p{Lu}[\p{L}'’-]+(?:\s(?:(?:of|de|del|the|la|von|van)\s)?\p{Lu}[\p{L}'’-]+){0,3}/gu,E7=(e,t)=>/^\s*([.,;:!?)]|$)/.test(e)||t.has(e.trim().split(/[^\p{L}]/u)[0].toLowerCase());function e9(e,t){let n=e.toLowerCase();return t===`en`?``:{el:`el`,del:`el`,al:`el`,un:`el`,la:`la`,una:`la`,los:`los`,unos:`los`,las:`las`,unas:`las`}[n]??``}var t9=e=>/^\p{Lu}/u.test(e),n9=(e,t,n)=>e.slice(0,t)+`____`+e.slice(t+n.length),r9=/(?<![\d.,-])(?:1[0-9]\d\d|20[0-4]\d)(?![\d%]|[.,]\d|[-–]\d|\s?(?:m|km|kg|g|years|años|metres|meters|metros|people|personas)\b)/g;function i9(e,t,n,r){let i=e=>({words:r7(e).length,plural:/s$/.test(e),name:t9(e),digits:/\d/.test(e)}),a=i(e),o=t=>{let n=i(t);return Math.abs(n.words-a.words)*1.2+(n.plural===a.plural?0:2.5)+(n.name===a.name?0:1)+(n.digits===a.digits?0:3)+Math.abs(t.length-e.length)/12+r()};return o7(t).filter(t=>t.length<=h5.answer&&!i7(t,e)&&!i7(e,t)&&a7(t)!==a7(e)&&!n.some(e=>i7(e,t)||i7(e,a7(t)))).map(e=>({text:e,far:o(e)})).filter(({far:e})=>e<5).sort((e,t)=>e.far-t.far).slice(0,3).map(({text:e})=>e)}var a9=(e,t)=>e.map(t).find(e=>e.length===3)??[];function o9(e,t){return e.map(e=>({value:e,key:t()})).sort((e,t)=>e.key-t.key).map(({value:e})=>e)}var s9=class extends Error{why;constructor(e){super(e),this.why=e}};async function c9(e,t,n=()=>{}){let r=[];for(let[i,a]of e.entries())r.push(...await l9(a,t,t=>n((i+t)/e.length)));let i=r.map(e=>({name:e.name.trim(),text:d9(e.text)})).filter(e=>e.text.length>1);if(!i.length)throw new s9(`emptyFile`);return{name:e[0].name.replace(/\.[^.]+$/,``).replace(/[_]+/g,` `).trim(),parts:i}}async function l9(e,t,n){if(e.size>15e7)throw new s9(`bigFile`);let r=e.name.toLowerCase().split(`.`).pop()??``;try{if(e.type.startsWith(`image/`))return[{name:e.name,text:await w9(e,t,n)}];if(r===`pdf`||e.type===`application/pdf`)return await f9(new Uint8Array(await e.arrayBuffer()),n);if([`epub`,`docx`,`pptx`,`odt`].includes(r))return await m9(new Uint8Array(await e.arrayBuffer()),r);if([`txt`,`md`,`csv`,`tsv`,`html`,`htm`].includes(r)||e.type.startsWith(`text/`)){let t=u9(new Uint8Array(await e.arrayBuffer()));return[{name:e.name,text:r.startsWith(`htm`)?C9(_9(t,`text/html`).body):r===`csv`?t.replace(/^("?)([^",;\n]+)\1[,;]\s*/gm,`$2	`):t}]}}catch(e){if(e instanceof s9)throw e;if(e?.name===`PasswordException`)throw new s9(`lockedFile`);console.warn(`Could not read the file:`,e)}throw new s9(`badFile`)}var u9=e=>{let t=new TextDecoder(`utf-8`).decode(e);return t.includes(`�`)?new TextDecoder(`windows-1252`).decode(e):t};function d9(e){return e.normalize(`NFC`).replace(/\r\n?/g,`
`).replace(/\u00ad/g,``).replace(/[\u00a0\u2000-\u200a\u202f]/g,` `).replace(/[\u200b-\u200f\ufeff]/g,``).replace(/ +/g,` `).replace(/ ?\n ?/g,`
`).replace(/\n{3,}/g,`

`).trim()}async function f9(e,t){let[n,{default:r}]=await Promise.all([Tu(()=>import(`./pdf-DMamtlx1.js`),[],import.meta.url),Tu(()=>import(`./pdf.worker.min-BPK52Uye.js`),[],import.meta.url)]);n.GlobalWorkerOptions.workerSrc=r;let i=n.getDocument({data:e});try{let e=await i.promise,n=[];for(let r=1;r<=e.numPages;r++){let i=await e.getPage(r),{items:a}=await i.getTextContent();n.push({name:String(r),text:p9(a)}),i.cleanup(),t(r/e.numPages)}if(n.reduce((e,t)=>e+t.text.length,0)<20*n.length)throw new s9(`photoPdf`);return n}finally{i.destroy()}}function p9(e){let t=``,n=null;for(let{str:r=``,hasEOL:i,transform:a,height:o=0}of e){let e=a?.[5];r.trim()&&e!==void 0&&(n!==null&&t.endsWith(`
`)&&Math.abs(n-e)>Math.max(o,6)*1.75&&(t+=`
`),n=e),t+=r+(i?`
`:``)}return t}async function m9(e,t){let{unzipSync:n}=await Tu(async()=>{let{unzipSync:e}=await import(`./browser-ISmshZQT.js`);return{unzipSync:e}},[],import.meta.url),r=n(e,{filter:e=>/\.(xml|x?html?|opf|rels)$/i.test(e.name)&&e.originalSize<4e7}),i=e=>r[e]?u9(r[e]):null,a=e=>{let t=i(e);return t===null?null:_9(t,`application/xml`)};return t===`epub`?function(e,t){let n=e(`META-INF/encryption.xml`);if(n&&v9(n,`CipherReference`).some(e=>/\.x?html?$/i.test(e.getAttribute(`URI`)??``)))throw new s9(`lockedFile`);let r=g9(v9(g9(e(`META-INF/container.xml`)),`rootfile`)[0]?.getAttribute(`full-path`)??null),i=g9(e(r)),a=new Map(v9(i,`item`).map(e=>[e.getAttribute(`id`),e.getAttribute(`href`)??``])),o=[];for(let e of v9(i,`itemref`)){let n=a.get(e.getAttribute(`idref`)),i=n&&t(decodeURIComponent(new URL(n,`http://book/${r}`).pathname.slice(1)));if(!i)continue;let{body:s}=_9(i,`text/html`),c=C9(s);if(c.trim().length<200)continue;let l=s.querySelector(`h1, h2, h3`)?.textContent?.replace(/\s+/g,` `).trim();o.push({name:(l||c.trim().split(`
`)[0]).slice(0,60),text:c})}return o}(a,i):t===`docx`?b9(v9(g9(a(`word/document.xml`)),`p`).map(e=>({text:y9(e),heading:/^(heading|t.{1,2}tulo|title)/i.test(v9(e,`pStyle`)[0]?.getAttribute(`w:val`)??``)}))):t===`odt`?b9(v9(g9(a(`content.xml`)),`p`,`h`).map(e=>({text:e.textContent??``,heading:e.localName===`h`}))):Object.keys(r).filter(e=>/^ppt\/slides\/slide\d+\.xml$/.test(e)).sort((e,t)=>h9(e)-h9(t)).map(e=>({name:String(h9(e)),text:v9(g9(a(e)),`p`).map(y9).join(`
`)}))}var h9=e=>Number(e.match(/(\d+)\.xml$/)[1]),g9=e=>{if(e===null)throw new s9(`badFile`);return e},_9=(e,t)=>new DOMParser().parseFromString(e,t),v9=(e,...t)=>[...e.getElementsByTagName(`*`)].filter(e=>t.includes(e.localName)),y9=e=>v9(e,`t`,`tab`,`br`).map(e=>e.localName===`t`?e.textContent:e.localName===`tab`?`	`:`
`).join(``);function b9(e){let t=[];for(let{text:n,heading:r}of e)n.trim()&&((r||!t.length)&&t.push({name:n.trim().slice(0,60),text:``}),t[t.length-1].text+=n+`

`);return t}var x9=new Set(`address article aside blockquote body dd div dl dt figcaption footer h1 h2 h3 h4 h5 h6 header li main ol p pre section table tr ul`.split(` `)),S9=new Set(`script style nav noscript svg math button sup`.split(` `));function C9(e){let t=``;for(let n of e.childNodes){if(n.nodeType===3&&(t+=n.nodeValue.replace(/\s+/g,` `)),n.nodeType!==1)continue;let e=n.localName;S9.has(e)||(t+=e===`br`?`
`:e===`td`||e===`th`?C9(n).trim()+`	`:e===`tr`||e===`li`?`
`+C9(n).trim()+`
`:x9.has(e)?`

${C9(n)}

`:C9(n))}return t}async function w9(e,t,n){let[{createWorker:r},{default:i}]=await Promise.all([Tu(()=>import(`./src-DsciTmJ7.js`).then(e=>wr(e.default,1)),__vite__mapDeps([0,1]),import.meta.url),Tu(()=>import(`./worker.min-BY1eLmz4.js`),[],import.meta.url)]),a=new URL(`ocr/`,document.baseURI).href,o=await r(t===`es`?`spa`:`eng`,1,{workerPath:new URL(i,document.baseURI).href,workerBlobURL:!1,corePath:a+`tesseract-core-simd-lstm.wasm.js`,langPath:a.slice(0,-1),logger:e=>e.status===`recognizing text`&&n(e.progress)});try{return(await o.recognize(await T9(e))).data.text}finally{o.terminate()}}async function T9(e){let t=await createImageBitmap(e,{imageOrientation:`from-image`}),n=Math.min(1,2200/Math.max(t.width,t.height)),r=document.createElement(`canvas`);return r.width=Math.round(t.width*n),r.height=Math.round(t.height*n),r.getContext(`2d`).drawImage(t,0,0,r.width,r.height),t.close(),r}var E9=`study-slam:quizzes`,eS=`study-slam:quiz`;function tS(e){let{id:t,name:n,drafts:r}=Object(e),i=(Array.isArray(r)?r:[]).map(_5).filter(e=>e!==null);return typeof t!=`string`||!t||i.length<4?null:{id:t,name:String(n??``).trim().slice(0,40)||`?`,drafts:i}}function nS(e,t){try{(t??=localStorage).setItem(eS,e)}catch{}}var rS=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},iS=new URL(`colour-kTZBs0j1.mp3`,import.meta.url).href,aS=new URL(`music-DdUSu1S4.mp3`,import.meta.url).href,oS={red:{file:new URL(`red-D_ndOwc0.mp3`,import.meta.url).href,from:0,lasts:.55,volume:.8},colour:{file:iS,from:.79,lasts:.35,volume:.9}},sS=.82,cS=.3,lS=.13,uS=.04,dS=`study-slam:music`,fS=class{on=function(){try{return localStorage.getItem(dS)!==`off`}catch{return!0}}();sound=null;hits={};playing=!1;hushed=!1;wake(){if(this.sound)return;let e=new AudioContext,t=e.createGain();t.gain.value=0,t.connect(e.destination),this.sound={context:e,volume:t};for(let t of[`red`,`colour`])pS(e,oS[t].file).then(e=>this.hits[t]=e,e=>console.warn(`No sound:`,e));this.load(e,t)}hit(e){let t=this.hits[e];if(!this.sound||!t)return;let{context:n}=this.sound,{from:r,lasts:i,volume:a}=oS[e],o=n.createBufferSource(),s=n.createGain();o.buffer=t,s.gain.value=a,o.connect(s).connect(n.destination),o.start(0,r,i)}async load(e,t){try{let n=e.createBufferSource();n.buffer=await pS(e,aS),Object.assign(n,{loop:!0,loopStart:sS,loopEnd:n.buffer.duration}),n.connect(t),n.start(0,sS),this.level()}catch(e){console.warn(`No music:`,e)}}toggle(){this.on=!this.on;try{localStorage.setItem(dS,this.on?`on`:`off`)}catch{}this.wake(),this.level()}quiet(e){this.playing=e,this.level()}hush(e){e!==this.hushed&&(this.hushed=e,this.level())}level(){if(!this.sound)return;let{context:e,volume:t}=this.sound;t.gain.setTargetAtTime(this.on?this.hushed?uS:this.playing?lS:cS:0,e.currentTime,.3)}},pS=async(e,t)=>e.decodeAudioData(await(await fetch(t)).arrayBuffer()),mS=new H;function hS(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;mS.copy(t),mS[r]=0,mS.normalize();let l=.5*o/(o+s),u=1-mS.angleTo(e)/c;return Math.sign(mS[n])===1?u*l:s/(o+s)+l+l*(1-u)}var gS=class e extends fu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=hS(m,c,`z`,`y`,i,n),f[a+1]=1-hS(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-hS(m,c,`z`,`y`,i,n),f[a+1]=1-hS(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-hS(m,c,`x`,`z`,i,e),f[a+1]=hS(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-hS(m,c,`x`,`z`,i,e),f[a+1]=1-hS(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-hS(m,c,`x`,`y`,i,e),f[a+1]=1-hS(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=hS(m,c,`x`,`y`,i,e),f[a+1]=1-hS(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},_S={y:4.15,z:-5.8,r:6,h:2.7},vS={x:-6.3,y:1.9,w:3.8,h:5.3},yS=1060,bS=26,xS={w:760,h:245.5},SS=e=>e*(xS.h+bS),CS=2400,wS=443,TS=1580,ES=120,eC=`"Atkinson Hyperlegible Next Variable", system-ui, sans-serif`,tC=class{group=new ta;drum=new ta;front=nC(CS,wS);column=function(e,t,n){let{map:r,pen:i}=nC(t,n),a=new G(new Sf(e.w,e.h),new fc({map:r,toneMapped:!1,transparent:!0}));return a.position.set(e.x,e.y,0),{mesh:a,map:r,pen:i}}(vS,760,yS);left;rail;drawn=``;grown=0;slid=0;count=0;constructor(){let{r:e,h:t}=_S,n=new mu(e,e,t,96,1,!0,-Math.PI/2,Math.PI),r=n.getAttribute(`uv`);for(let e=0;e<r.count;e++){let t=(r.getX(e)-.5)*Math.PI;r.setX(e,.5+.25*Math.sin(t)+t/(2*Math.PI))}let i=new fc({color:532538}),a=new fc({color:4436911}),o=(e,t,n,r)=>{let i=new G(new wf(e,n,10,120),r);return i.rotation.x=Math.PI/2,i.position.y=t,i},s=new G(new mu(e-.03,e-.03,t,72),i);this.drum.add(s,new G(n,new fc({map:this.front.map,toneMapped:!1})),o(e,t/2,.12,a),o(e,-t/2,.12,a),o(e*.62,-t/2-.02,.07,new fc({color:0xebd989})));for(let e of[-3,3]){let n=new G(new mu(.06,.06,9),i);n.position.set(e,t/2+4.5,0),this.drum.add(n)}let c=(n,r)=>{let i=new G(new mu(e+r,e+r,.12,ES,1,!0,-1,2),new fc({color:n,toneMapped:!1}));return i.position.y=.32-t/2,i};this.rail=c(1723e3,.02),this.left=c(4436911,.04),this.drum.add(this.rail,this.left),this.group.add(this.drum,this.column.mesh),this.group.traverse(e=>e.renderOrder=-2),this.group.visible=!1}tileOn(e){let t=this.group.visible&&this.count?e.intersectObject(this.column.mesh,!1)[0]?.uv:void 0;return t?function(e,t,n){if(e<0||e>1)return 0;for(let e=0;e<n;e++)if(t*1060>=SS(e)&&t*1060<=SS(e)+xS.h)return e+1;return 0}(t.x,1-t.y,this.count):0}show(e,t){if(this.count=e?.tiles.length??0,this.grown+=(+!!e-this.grown)*(t?1:.16),this.group.visible=this.grown>.03,this.drum.position.set(0,_S.y+(1-this.grown)*5,_S.z),this.slid+=(+!!this.count-this.slid)*(t?1:.2),this.column.mesh.visible=this.slid>.02,this.column.mesh.position.x=vS.x-(1-this.slid)*7,!e)return;this.rail.visible=this.left.visible=e.time!==null;let n=Math.max(.001,e.time??0);this.left.geometry.setDrawRange(0,Math.ceil(ES*n)*6),this.left.material.color.setHex(n<.3?0xebd989:4436911);let{time:r,...i}=e,a=JSON.stringify(i)+p5.size;a!==this.drawn&&(this.drawn=a,this.paint(e),this.front.map.needsUpdate=!0,e.tiles.length&&(this.column.map.needsUpdate=!0))}paint({kicker:e,title:t,detail:n,mood:r,tiles:i,flag:a,star:o}){let s=this.front.pen;s.fillStyle=`#071d36`,s.fillRect(0,0,CS,wS),s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=`#9fc3dc`;let[c,l]=a!==void 0&&m5(s,a,580,200,330)?[1390,1200]:[CS/2,TS];iC(s,e,38,700,eC,l),s.fillText(e,c,48),s.fillStyle=o?h4:r===`good`?`#ebd989`:r===`bad`?`#bcd3e6`:h4;let u=sC(s,o?t.replace(o.name,rC(o.name)):t,l,t.length>aC?3:2,104,t.length>aC?236:210,t.length>aC?oC:v4);if(u.rows.forEach((e,t)=>{let n=196+(t-(u.rows.length-1)/2)*u.size*1.12;s.fillText(e,c,n);let r=o?e.indexOf(rC(o.name)):-1;if(r<0)return;let i=c-s.measureText(e).width/2+s.measureText(e.slice(0,r)).width;s.save(),s.textAlign=`left`,s.fillStyle=o.colour,s.fillText(rC(o.name),i,n),s.restore()}),s.fillStyle=h4,iC(s,n,47,650,eC,l),s.measureText(n).width*(47/parseFloat(s.font.split(` `)[1]))<l*1.25)s.fillText(n,c,342);else{let e=sC(s,n,l,2,42,92,oC);e.rows.forEach((t,n)=>s.fillText(t,c,326+n*e.size*1.08))}if(!i.length)return;let d=this.column.pen;d.clearRect(0,0,760,yS),d.textAlign=`center`,d.textBaseline=`middle`;let f=Math.min(...i.map(e=>x4(d,e.label,xS.w-170)),104);i.forEach((e,t)=>this.tile(d,e,7,SS(t)+7,xS.w-14,xS.h-14,f))}tile(e,{label:t,flag:n,number:r,tone:i},a,o,s,c,l){let u=g4[(r-1)%g4.length];e.save(),e.globalAlpha=i===`dim`?.28:i===`wrong`?.5:1,e.fillStyle=u,e.beginPath(),e.roundRect(a,o,s,c,34),e.fill(),e.globalAlpha=i===`dim`?.5:1,(i===`right`||i===`chosen`)&&(e.strokeStyle=h4,e.lineWidth=14,e.stroke()),e.fillStyle=m4,n&&m5(e,n,a+s/2+24,o+c/2,(c-26)/.75)||(e.save(),t.includes(`/`)?(e.translate(a+s/2,o+c/2),e.scale(.8,.8),y4(e,t,0,0,s,l)):y4(e,t,a+s/2+24,o+c/2+6,s-160,l),e.restore()),v4(e,60),e.fillText(i===`right`?`✓`:i===`wrong`?`✗`:String(r),a+56,o+c/2+5),e.restore()}};function nC(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new cu(n);return r.colorSpace=rn,r.anisotropy=8,{map:r,pen:n.getContext(`2d`)}}var rC=e=>e.replaceAll(` `,`\xA0`);function iC(e,t,n,r,i,a){do e.font=`${r} ${n}px ${i}`;while(e.measureText(t).width>a&&(n-=2)>18)}var aC=80,oC=(e,t)=>e.font=`750 ${t}px ${eC}`;function sC(e,t,n,r,i,a,o=v4){for(;;i-=4){o(e,i);let s=e.measureText(t).width,c=Math.ceil(s/n);if((c>r||c*i*1.12>a)&&i>32)continue;let l=[],u=``;for(let r of t.split(` `)){let t=u?`${u} ${r}`:r,i=l.length<c-1&&u&&e.measureText(t).width>Math.min(n,s/c*1.12);i&&l.push(u),u=i?r:t}if(l.push(u),i<=32||l.every(t=>e.measureText(t).width<=n))return{rows:l,size:i}}}function cC(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ss;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=lC(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=lC(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function lC(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ee:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _o(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var uC=4013892,dC=5719098,fC=[[0,.3],[.62,.33],[.98,.72],[1.08,1.3],[.98,1.9],[.78,2.4],[.5,2.75],[0,2.86]],pC={raccoon:{body:fC,head:{at:[0,3.2,.1],size:[1.02,.78,.8]},eyes:[.23,.12],eyeSize:.18,mouth:-.44,fur:[{at:[0,-.26,.6],size:[.4,.3,.42]}],clay:[{at:[0,-.12,1],size:[.19,.15,.13]}],ears:{at:[.68,.56,-.05],size:1,lean:.5},tail:!0,marks:[1,2,3]},panda:{body:fC,head:{at:[0,3.2,.1],size:[1.02,.8,.8]},eyes:[.22,.16],eyeSize:.18,mouth:-.4,fur:[],clay:[{at:[0,-.2,.64],size:[.42,.34,.34]},{at:[0,-.06,.97],size:[.16,.13,.1]}],ears:{at:[.72,.56,-.05],size:1.02,lean:.6},tail:!0,marks:[4,5,6]},wombat:{body:[[0,.3],[.8,.33],[1.16,.75],[1.24,1.35],[1.16,2],[.98,2.5],[.62,2.85],[0,2.95]],head:{at:[0,3.22,.1],size:[1.08,.82,.84]},eyes:[.42,.18],eyeSize:.17,mouth:-.5,fur:[],clay:[{at:[0,-.08,.84],size:[.25,.32,.2]}],ears:{at:[.72,.6,-.05],size:.7,lean:.55},marks:[7,7,7]},hedgehog:{body:[[0,.3],[.56,.33],[.86,.7],[.95,1.25],[.86,1.85],[.7,2.3],[.48,2.65],[0,2.8]],head:{at:[0,3,.22],size:[.76,.72,.66]},eyes:[.2,.22],eyeSize:.175,mouth:-.3,fur:[],clay:[{at:[0,-.06,.42],size:[.44,.44,.34]},{at:[0,-.12,.74],size:[.25,.2,.36]},{at:[0,-.07,1.08],size:[.13,.12,.1]}],spines:!0,marks:[8,8,8]}},mC=new H(.62,.8,-.45),hC=new H(.78,.55,-.3).normalize(),gC=e=>`vec3(${e.toArray().map(e=>e.toFixed(4)).join()})`,_C=`
  vec3 ink(float r, float g, float b) { return pow(vec3(r, g, b) / 255., vec3(2.2)) * .62; } // the stage lights are strong
  float blob(vec2 p, vec2 at, vec2 size, float turn) {
    p -= at;
    p = vec2(p.x * cos(turn) + p.y * sin(turn), p.y * cos(turn) - p.x * sin(turn)) / size;
    return 1. - smoothstep(.9, 1.06, length(p));
  }
  vec3 markings(int kind, vec3 p, vec3 plain) {
    if (kind == 0) return plain;
    vec2 q = vec2(abs(p.x), p.y);
    float front = smoothstep(-.12, .02, p.z);
    float inEar = blob(q, vec2(.8, .83), vec2(.19, .24), -.5) * smoothstep(.0, .06, p.z);
    vec3 cream = ink(238., 224., 200.);
    if (kind == 1) {
      vec3 c = ink(112., 107., 106.);
      c = mix(c, cream, front * blob(q, vec2(.5, -.02), vec2(.74, .42), -.5));
      c = mix(c, ink(52., 51., 54.), front * blob(q, vec2(.5, -.04), vec2(.5, .27), -.55));
      c = mix(c, ink(96., 92., 92.), front * blob(q, vec2(0., .35), vec2(.12, .42), 0.));
      c = mix(c, cream, front * blob(q, vec2(0., -.38), vec2(.42, .33), 0.));
      c = mix(c, cream, smoothstep(.5, .56, q.y) * smoothstep(.36, .44, q.x));
      return mix(c, ink(46., 46., 50.), inEar);
    }
    if (kind == 2) return ink(158., 150., 143.);
    if (kind == 4) {
      vec3 c = ink(232., 108., 24.);
      c = mix(c, ink(112., 46., 26.), front * blob(q, vec2(.46, -.12), vec2(.24, .46), .35));
      c = mix(c, cream, front * blob(q, vec2(.78, -.14), vec2(.17, .46), .25));
      c = mix(c, cream, front * blob(q, vec2(.3, .46), vec2(.17, .1), -.4));
      c = mix(c, cream, front * blob(q, vec2(0., -.56), vec2(.4, .16), 0.));
      c = mix(c, cream, smoothstep(.5, .56, q.y) * smoothstep(.4, .48, q.x));
      return mix(c, ink(96., 42., 26.), inEar);
    }
    if (kind == 5) return mix(ink(84., 34., 20.), ink(226., 100., 20.), smoothstep(.5, 1.3, p.y));
    if (kind == 7) return ink(136., 108., 92.);
    if (kind == 8) return ink(226., 200., 160.);
    float ring = smoothstep(.42, .5, abs(fract(dot(p - ${gC(mC)}, ${gC(hC)}) * 2.1) - .5) * 2.);
    return kind == 3 ? mix(ink(58., 57., 60.), ink(186., 178., 168.), ring) : mix(ink(118., 48., 26.), ink(232., 116., 36.), ring);
  }`,vC={at:new H(0,2.02,-.2),size:new H(1.2,1.74,.9)},yC={y:1.98,z:1.72,wide:2.45,deep:.8,tilt:.42},bC=2.4,xC=e=>(e-p3.x)*bC,SC=e=>e?xC(r6(4)[e-1].x):0,CC=130,wC=340;function TC(e){if(!(e>=0)||e>=640)return 0;let t=e=>e*e*(3-2*e);return e<CC?t(e/CC):e<wC?1:t(1-(e-wC)/300)}function EC(e,t){let n=e.filter(e=>e.visible);if(n.length!==1||n[0].pose)return null;let r=n[0].x-p3.x;return Math.abs(r)<.05?t:r>0?0:1}function ew(e,t,n){let r=EC(e,n),i=t?SC(t)>0?0:1:n;if(r!==null)return i;let a=e.map(e=>e.visible?Math.abs(xC(e.x)-SC(t)):1/0);return a.every(e=>e===1/0)?i:+(a[1]<a[0])}var tw={value:1},nw=e=>Math.max(1,Math.floor(e*tw.value+.5)),rw=new Map;function iw(e,t){let n=rw.get(e);if(!n){(n=new wm).setIndex(e.index);for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);n.userData.layers=t,n.instanceCount=nw(t),rw.set(e,n),e.addEventListener(`dispose`,()=>rw.delete(e))}return n}function aw(e,{length:t,fine:n,layers:r,stretch:i=1,under:a=[9e3,9e3,9e3],face:o=[9e3,1,1],marks:s=0}){let c={value:9e3},l=new cp({color:e,roughness:1,alphaToCoverage:!0});return l.below=c,l.customProgramCacheKey=()=>`fur`,l.onBeforeCompile=e=>{Object.assign(e.uniforms,{furLength:{value:t},furFine:{value:n},furLayers:{value:r},furShare:tw,furStretch:{value:i},furBelow:c,furUnder:{value:new H(...a)},furFace:{value:new H(...o)},furMarks:{value:s}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float furLength; uniform float furLayers; uniform float furShare; uniform float furStretch; uniform vec3 furUnder; uniform vec3 furFace; varying vec3 root; varying float up;`).replace(`#include <begin_vertex>`,`
        root = position;
        up = float(gl_InstanceID + 1) / max(1., floor(furLayers * furShare + .5));
        // Every tuft leans its own way, and all hang down a little.
        vec3 lean = vec3(sin(position.y * 9. + position.z * 5.), -.75, sin(position.x * 8. + position.y * 4.)) * .55;
        float y = position.y;
        float covered = max(smoothstep(furUnder.x - .02, furUnder.x + .06, y) * (1. - smoothstep(furUnder.y - .06, furUnder.y + .02, y)), smoothstep(furUnder.z - .02, furUnder.z + .06, y));
        float clear = position.z > 0. ? 1. - smoothstep(.7, 1.3, length(vec2(position.x / furFace.y, (y - furFace.x) / furFace.z))) : 0.;
        vec3 grown = furLength * (1. - .9 * covered) * (1. - .6 * clear) * (normal * up + lean * up * up);
        vec3 transformed = position + grown / vec3(1., furStretch, 1.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float furFine; uniform float furStretch; uniform float furBelow; uniform int furMarks; varying vec3 root; varying float up;
        ${_C}
        float dice(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (root.y > furBelow) discard;
        // The nearest hair: one in every little cube, thinner towards its tip.
        vec3 at = root * vec3(1., furStretch, 1.) * furFine;
        vec3 cell = floor(at);
        float tall = .4 + .6 * dice(cell);
        float away = length(fract(at) - .5 - .3 * (vec3(dice(cell + 7.), dice(cell + 13.), dice(cell + 29.)) - .5));
        float thick = .76 * (1. - .6 * up / tall);
        float blur = clamp(length(fwidth(at)) * .5, .05, .5);
        diffuseColor.a = up > tall ? 0. : smoothstep(thick + blur, thick - blur, away);
        if (diffuseColor.a < .1) discard;
        diffuseColor.rgb = markings(furMarks, root, diffuseColor.rgb);
        diffuseColor.rgb *= mix(.58, 1.14, up) * (.9 + .2 * dice(cell + 3.));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // Light shines through the tips around the edge.
        float edge = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.4);
        totalEmissiveRadiance += edge * up * mix(diffuseColor.rgb, vec3(1.), .25) * .45;`)},l}var ow=[new H(-.43,.82,0),new H(-.13,.92,.03),new H(.18,.88,.02),new H(.46,.74,-.03)],sw=[[.36,.23,.22],[.39,.25,.23],[.36,.23,.22],[.29,.19,.19]],cw=new H(-.24,.2,-.07),lw=[.44,.3,.26],uw=[-.3,-.09,.14,.4],dw=[[-.9,.3,-.32],[-.86,.45,-.25],[-.82,.52,-.22]].map(e=>new H(...e).normalize()),fw=e=>5+e*3,pw=[[.155,.158,.155,.146],[.158,.162,.158,.149],[.155,.158,.154,.144],[.14,.142,.138,.128]],mw=[.23,.185,.175,.162],hw=(e,t,n,r)=>{let i=[e.clone()];return t.forEach((e,t)=>i.push(i[t].clone().addScaledVector(e,n[t]))),{joints:i,parts:t.map((e,n)=>{let a=n===t.length-1;return{a:i[n],b:a?i[n+1].clone().addScaledVector(e,-r[n+1]*.75):i[n+1],ra:r[n],rb:r[n+1]}})}},gw=ow.map((e,t)=>hw(e,[0,1,2].map(()=>(e=>new H(Math.sin(uw[e]),Math.cos(uw[e]),0))(t)),sw[t],pw[t])),_w=hw(cw,dw,lw,mw),vw=(e,t,n,r)=>({a:new H(...e),b:new H(...t),ra:n,rb:r}),yw=[...ow.map((e,t)=>vw([-.13+t*.09,.1,0],[e.x*.96,e.y-.08,e.z-.02],.2,[.18,.19,.185,.17][t])),vw([-.2,.26,-.1],[-.36,.5,-.13],.19,.17),vw([.24,.22,-.08],[.36,.52,-.08],.17,.16)],bw=[-1,1].map(e=>vw([e*.13,.08,0],[e*.13,-1.05,0],.2,.225));function xw(e,t,n,{a:r,b:i,ra:a,rb:o}){let[s,c,l]=[i.x-r.x,i.y-r.y,i.z-r.z],[u,d,f]=[e-r.x,t-r.y,n-r.z],p=Math.min(1,Math.max(0,(u*s+d*c+f*l)/(s*s+c*c+l*l)));return Math.hypot(u-s*p,d-c*p,f-l*p)-(a+(o-a)*p)}function Sw(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}var Cw=(e,t,n,r)=>Sw(Sw(xw(e,t,n,r.parts[0]),xw(e,t,n,r.parts[1]),.02),xw(e,t,n,r.parts[2]),.02);function ww(e,t,n){let r=9;for(let i of yw)r=Sw(r,xw(e,t,n,i),.2);return r}function Tw(e,t,n){let r=Sw(xw(e,t,n,bw[0]),xw(e,t,n,bw[1]),.25),i=Sw(ww(e,t,n),r,.16),a=Sw(i,Cw(e,t,n,_w),.12);for(let r of gw)a=Math.min(a,Sw(i,Cw(e,t,n,r),.1));return a}var Ew=[-1.45,-1,-.67],eT=[1.1,2.05,.42];function tT(e=.03){let[t,n,r]=Ew.map((t,n)=>Math.ceil((eT[n]-t)/e)+1),i=(e,r,i)=>e+t*(r+n*i),a=new Float32Array(t*n*r);for(let o=0;o<r;o++)for(let r=0;r<n;r++)for(let n=0;n<t;){let s=Tw(Ew[0]+n*e,Ew[1]+r*e,Ew[2]+o*e),c=Math.max(1,Math.floor(Math.abs(s)/e/1.5));for(let e=Math.min(t,n+c);n<e;n++)a[i(n,r,o)]=s}let o=new Int32Array(a.length).fill(-1),s=[],c=[];for(let c=0;c<r-1;c++)for(let r=0;r<n-1;r++)for(let n=0;n<t-1;n++){let t=0;for(let e=0;e<8;e++)a[i(n+(e&1),r+(e>>1&1),c+(e>>2))]<0&&t++;if(t===0||t===8)continue;o[i(n,r,c)]=s.length/3;let[l,u,d]=[Ew[0]+(n+.5)*e,Ew[1]+(r+.5)*e,Ew[2]+(c+.5)*e];for(let t=0;t<3;t++){let t=nT(l,u,d),n=Math.max(-e,Math.min(e,Tw(l,u,d)));l-=t[0]*n,u-=t[1]*n,d-=t[2]*n}s.push(l,u,d)}let l=[1,t,t*n];for(let e=1;e<r-1;e++)for(let r=1;r<n-1;r++)for(let n=1;n<t-1;n++){let t=i(n,r,e);for(let e=0;e<3;e++){let[n,r]=[a[t]<0,a[t+l[e]]<0];if(n===r)continue;let[i,s]=[l[(e+1)%3],l[(e+2)%3]],[u,d,f,p]=[o[t-i-s],o[t-s],o[t],o[t-i]];Math.min(u,d,f,p)<0||(n?c.push(u,d,f,u,f,p):c.push(u,f,d,u,p,f))}}let u=s.length/3,d={positions:new Float32Array(s),normals:new Float32Array(u*3),colors:new Float32Array(u*3),bones:new Uint16Array(u*4),weights:new Float32Array(u*4),index:c};for(let e=0;e<u;e++){let[t,n,r]=s.slice(e*3,e*3+3),i=nT(t,n,r);d.normals.set(i,e*3),d.colors.set(aT(t,n,r),e*3);let a=iT(t,n,r).map((e,t)=>({w:e,bone:t})).sort((e,t)=>t.w-e.w).slice(0,4),o=a.reduce((e,{w:t})=>e+t,0);a.forEach(({w:t,bone:n},r)=>{d.bones[e*4+r]=n,d.weights[e*4+r]=t/o})}return d}function nT(e,t,n){let r=.004,i=[Tw(e+r,t,n)-Tw(e-r,t,n),Tw(e,t+r,n)-Tw(e,t-r,n),Tw(e,t,n+r)-Tw(e,t,n-r)],a=Math.hypot(...i)||1;return[i[0]/a,i[1]/a,i[2]/a]}var rT=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function iT(e,t,n){let r=Array(17).fill(0),i=rT(-.2,.16,t);r[0]=1-i,r[1]=i;let a=new H(e,t,n),o=({joints:e},t,n,i)=>{let o=t=>a.clone().sub(e[t]).dot(e[t+1].clone().sub(e[t]).normalize()),s=rT(...n,o(0))*i;if(s<=0)return;for(let e=0;e<5;e++)r[e]*=1-s;let c=rT(-.075,.075,o(1)),l=rT(-.065,.065,o(2));r[t]+=s*(1-c),r[t+1]+=s*c*(1-l),r[t+2]+=s*c*l},s=Cw(e,t,n,_w);o(_w,2,[-.02,.34],rT(-.14,.12,ww(e,t,n)-s));let c=gw.map(r=>Math.exp(-Math.max(0,Cw(e,t,n,r))/.02)),l=c.reduce((e,t)=>e+t,0),u=[...r],d=Array(17).fill(0);return gw.forEach((i,a)=>{r.splice(0,17,...u),o(i,fw(a),[-.1,.13],rT(-.03,.03,s-Cw(e,t,n,i))),r.forEach((e,t)=>d[t]+=e*c[a]/l)}),d}function aT(e,t,n){let r=0;for(let i of[...gw,_w]){let{x:a,y:o,z:s}=i.joints[3];r=Math.max(r,1-rT(.05,.42,Math.hypot(e-a,t-o,n-s)))}return[1,1-.13*r,1-.15*r]}var oT=.27,sT=.16,cT=8,lT=.001,uT=[.3,1,1,.6],dT=[1,1,1,.6,.6,.6];function fT({fingers:e,thumb:t}){return{thumb:gT(t.map(e=>new H(...e))),fingers:e.map((e,t)=>hT(t,e))}}function pT({fingers:e,thumb:t},n){return gT(t.map(e=>new H(...e)),2).distanceTo(hT(n,e[n],1))}function mT({fingers:e,thumb:t},n){let r=u2({left:!1,touch:[],palm:[0,0,0,1],fingers:e,thumb:t}).map(({x:e,y:t,z:n})=>new H(e,t,n));return r[3].distanceTo(r[6+n*4])/r[0].distanceTo(r[9])}function hT(e,t,n=3){let r=gw[e].joints[0].clone(),i=new rr;return Cy(t).slice(0,n).forEach((t,n)=>{i.multiply(t),r.addScaledVector(new H(0,1,0).applyQuaternion(i),sw[e][n]-(n===2?pw[e][3]*.75:0))}),r}function gT(e,t=3){let n=_w.joints[0].clone();return e.slice(0,t).forEach((e,t)=>n.addScaledVector(e,lw[t]-(t===2?mw[3]*.75:0))),n}function _T(e,t){let n=(e,[t,n,r])=>{let i=new H(t,n,r),a=i.length();return a<1e-9?e:e.applyAxisAngle(i.divideScalar(a),a)};return e.map((e,r)=>n(r?n(e.clone(),t.slice(3)):e.clone(),t.slice(0,3)))}function vT({fingers:e,thumb:t,touch:n}){if(!n.some(e=>e>0))return{fingers:e,thumb:t};let r=e.map(e=>[...e]),i=t.map(e=>new H(...e)),a=[0,1,2,3].filter(e=>n[e]>0).sort((e,t)=>n[e]-n[t]).flatMap(r=>{let i={fingers:e,thumb:t},a=pT(i,r),{thumb:o,fingers:s}=fT(i),c=o.distanceTo(s[r]);return[{f:r,bones:[2,1],goal:a+Math.max(0,mT(i,r)+sT-a)*n[r]},{f:r,bones:[3,3],goal:c+(oT-c)*n[r]}]}),o=[0,0,0,0,0,0],s=[...uT,...dT],c=(e,t)=>e.map((e,n)=>n===t?e+lT:e);for(let e=0;e<cT;e++)for(let{f:t,bones:[n,l],goal:u}of a){if(n<3&&e>=5)continue;let a=(e,r)=>gT(_T(i,r),n).distanceTo(hT(t,e,l)),d=a(r[t],o),f=[...r[t].map((e,n)=>(a(c(r[t],n),o)-d)/lT),...o.map((e,n)=>(a(r[t],c(o,n))-d)/lT)],p=f.reduce((e,t,n)=>e+t*t*s[n],.02),m=f.map((e,t)=>s[t]*e*(u-d)/p);r[t]=r[t].map((e,t)=>Sy(e+m[t],t?vy.bends[t-1]:vy.spread)),i=_T(i,m.slice(4))}return{fingers:r,thumb:i.map(e=>e.normalize().toArray())}}var yT=1.26,bT=.55,xT=1.15,ST=new H(5,-7.4,3),CT=new rr().setFromAxisAngle(new H(1,0,0),-(Math.PI/2+yC.tilt-.1)),wT=new rr().setFromAxisAngle(new H(1,0,0),-(Math.PI/2+yC.tilt+.35)),TT=.78,ET=new H(0,1,0),eE=new H(0,0,1),tE=null,nE=null,rE=e=>(e.alphaHash=!0,e),iE=class{shoulder;group=new ta;size=1;opacity=0;hand=new ta;bones=[];rim={value:new W};arm={value:new W};skin=rE(new lp({vertexColors:!0,roughness:.46,clearcoat:.18,clearcoatRoughness:.5}));rolled=rE(new lp({roughness:.5}));fur;bareArm=rE(new cp({roughness:1}));armFur=[];armCoats=[];sleeves=[];coat;outline=rE(new fc({color:4526202,side:1}));cloth=rE(new cp({roughness:.85}));longCloth=rE(new cp({roughness:.85}));plain=rE(new cp({roughness:.85}));hemPaint=rE(new cp({roughness:.7}));others=[];gloveParts=[];objects=new Map;cuff;lower;upper;elbow;palm=new rr;angles;thumb;touch=[0,0,0,0];bare=!1;hairy=!1;pressing={amount:0,turn:CT};left;hem=new H;constructor(e,t=null){this.shoulder=t,this.left=e<0;let n=l2([0,0,0,0,0]);this.angles=n.fingers.map(e=>[...e]),this.thumb=n.thumb.map(e=>new H(...e));let r=[-1,0,1,2,3,...[0,1,2,3].flatMap(e=>[1,fw(e),fw(e)+1])],i=[new H,new H,...[_w,...gw].flatMap(e=>e.joints.slice(0,3))];r.forEach((e,t)=>{let n=new ml;n.position.copy(i[t]),e>=0&&(n.position.sub(i[e]),this.bones[e].add(n)),this.bones.push(n)});let a=t?nE??=oE(.055):tE??=oE(),o=new pl(a,this.skin);o.add(this.bones[0]),o.updateMatrixWorld(!0);let s=new vl(this.bones);o.bind(s),o.frustumCulled=!1;let c=new pl(a,this.outline);c.bind(s,o.bindMatrix),c.frustumCulled=!1;let l=this.shoulder?9:16;this.fur=aw(0xffffff,{length:.07,fine:42,layers:l}),this.coat=new pl(iw(a,l),this.fur),this.coat.bind(s,o.bindMatrix),this.coat.frustumCulled=!1,this.hand.add(o,this.coat),t||(this.hand.add(c),this.gloveParts.push(c)),this.skin.onBeforeCompile=this.rolled.onBeforeCompile=e=>{e.uniforms.rim=this.rim,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 rim;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float edge = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2);
        totalEmissiveRadiance += edge * rim;`)};let u=this.skin.onBeforeCompile;this.skin.onBeforeCompile=(e,t)=>{u.call(this.skin,e,t),e.uniforms.arm=this.arm,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float down;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
down = position.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 arm;
varying float down;`).replace(`#include <color_fragment>`,`#include <color_fragment>
if (down < -0.36) diffuseColor.rgb = arm;`)},this.outline.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normal * 0.03;`).replace(`#include <project_vertex>`,`#include <project_vertex>
gl_Position.z += 0.0004 * gl_Position.w;`)},this.addCuff(),this.addObjects(),this.cuff=new G(new wf(.42,.09,16,40),this.hemPaint),this.lower=new G(new mu(.62,.44,1,32),this.cloth),this.upper=new G(new mu(.85,.62,1,32),this.longCloth),this.elbow=new G(new Cf(.61,28,18),this.plain),this.group.add(this.hand,this.cuff,this.lower,this.upper,this.elbow);for(let e of[this.lower,this.upper,this.elbow])e.visible=!t;t||this.addBareArm(l),this.group.traverse(e=>e.castShadow=e.receiveShadow=!0);for(let e of[this.coat,...this.armCoats])e.castShadow=e.receiveShadow=!1;o.receiveShadow=!1;for(let e of this.gloveParts)e.castShadow=e.receiveShadow=!1;this.group.visible=!1,this.wear(d6)}addBareArm(e){let t=[{part:this.lower,bare:new mu(.62,.36,1,40,6,!0),stretch:3.2},{part:this.upper,bare:new mu(.85,.62,1,40,6,!0),stretch:6},{part:this.elbow,bare:new Cf(.61,36,24),stretch:1}];for(let{part:n,bare:r,stretch:i}of t){let t=aw(0xffffff,{length:.08,fine:34,layers:e,stretch:i}),a=new G(iw(r,e),t);a.frustumCulled=!1,n.add(a),this.armFur.push(t),this.armCoats.push(a),this.sleeves.push({part:n,cloth:[n.geometry,n.material],bare:r})}}addCuff(){let e=new bf(new cd([[.3,.06],[.37,.07],[.42,.02],[.44,-.12],[.47,-.28],[.46,-.36],[.4,-.39],[.34,-.36]].map(([e,t])=>new V(e,t))).getPoints(28).reverse(),48),t=new G(e,this.rolled),n=new G(e,this.outline);for(let e of this.shoulder?[t]:[t,n])e.position.y=-.08,e.scale.set(1,1,.84),this.bones[0].add(e),this.gloveParts.push(e)}addObjects(){let e=e=>(this.others.push(rE(e)),e),t=e(new cp({color:1057599,roughness:.4})),n=e(new fc({color:6288102,toneMapped:!1})),r=e(new cp({color:0xf2c84b,roughness:.25,metalness:.55,emissive:7031296,emissiveIntensity:.4})),i=(e,t,n,r,i=[0,0,0],a)=>{let o=new G(t,n);return o.position.set(r[0],r[1],r[2]),o.rotation.set(i[0],i[1],i[2]),(a??this.bones[e]).add(o),o},a=new ta;i(0,new wf(.33,.065,14,44),t,[0,0,0],[Math.PI/2,0,0],a).scale.set(1,.72,2),i(0,new gS(.42,.32,.13,4,.06),r,[0,0,.27],[0,0,0],a),i(0,new gS(.31,.21,.04,3,.018),n,[0,0,.33],[0,0,0],a);let o=new ta,s=[0xebd989,4436911,0xff9cc8,0x9b82f5,0xffffff].map(t=>e(new lp({color:t,roughness:.25,clearcoat:.6}))),c=new Cf(.07,16,12);for(let[e,t]of[.07,-.08].entries())for(let n=0;n<16;n++){let r=(n+e/2)/16*Math.PI*2;i(0,c,s[(n+e*2)%5],[Math.cos(r)*.36,t,Math.sin(r)*.27],[0,0,0],o)}this.bones[0].add(a,o);let l=new H(Math.sin(uw[1]),Math.cos(uw[1]),0),u=new ta;u.position.copy(l).multiplyScalar(.2),u.quaternion.setFromUnitVectors(ET,l),i(0,new wf(.168,.032,14,36),r,[0,0,0],[Math.PI/2,0,0],u),i(0,new xf(.085),n,[0,0,.21],[0,0,0],u),this.bones[fw(1)].add(u);let d=new fd([[.05,.27],[-.16,-.04],[-.02,-.04],[-.06,-.27],[.16,.07],[.02,.07]].map(([e,t])=>new V(e,t))),f=i(1,new mu(.31,.33,.08,40),t,[.02,.5,.25],[Math.PI/2-.05,0,0]),p=i(1,new _f(d,{depth:.03,bevelSize:.01,bevelThickness:.01}),n,[.02,.5,.285],[-.05,0,0]);this.objects.set(`watch`,{parts:[a],band:a}),this.objects.set(`beads`,{parts:[o],band:o}),this.objects.set(`ring`,{parts:[u]}),this.objects.set(`bolt`,{parts:[f,p]})}get isLeft(){return this.left}dispose(){for(let e of[this.skin,this.fur,this.bareArm,...this.armFur,this.rolled,this.outline,this.cloth,this.longCloth,this.plain,this.hemPaint,...this.others])e.dispose()}wear({face:e,hand:t,glove:n,clothes:r,object:i}){let a=t===`glove`,o=new W(a?u6.glove[n].color:uC);this.hairy=e===`wombat`;let s=this.hairy?dC:uC;this.skin.color.copy(o),this.fur.color.set(s),this.fur.below.value=-.42,this.bare=r===`fur`;for(let e of[this.bareArm,...this.armFur])e.color.set(s);for(let{part:e,cloth:t,bare:n}of this.sleeves)[e.geometry,e.material]=this.bare?[n,this.bareArm]:t;this.cuff.visible=!this.bare,this.arm.value.set(s),this.rolled.color.copy(o),this.skin.vertexColors=!1,this.skin.needsUpdate=!0,this.skin.roughness=a?.62:.78,this.skin.clearcoat=a?.18:0,this.rim.value.set(a?9067775:0xa9c6d8).multiplyScalar(a?.5:this.shoulder?.08:.3);for(let e of this.gloveParts)e.visible=a;for(let[e,{parts:t,band:n}]of this.objects){for(let n of t)n.visible=e===i;n&&(n.position.y=a?-.6:-.34)}if(r===`fur`)return;let c=cE[r];this.cloth.map=c.near,this.longCloth.map=c.far,this.plain.color.set(c.colour),this.hemPaint.color.set(c.hem),this.hemPaint.emissive.set(c.glows?c.hem:0);for(let e of[this.cloth,this.longCloth])e.needsUpdate=!0}draw(e,t,n,r){if(this.opacity+=(+!!e.visible-this.opacity)*.2,e.visible&&this.opacity>.95&&(this.opacity=1),this.group.visible=this.opacity>.01,this.group.visible){for(let e of[this.skin,this.bareArm,this.rolled,this.outline,this.cloth,this.longCloth,this.plain,this.hemPaint,...this.others])e.opacity=this.opacity;this.coat.visible=this.hairy&&this.opacity>.9;for(let e of this.armCoats)e.visible=this.bare&&this.coat.visible;this.size+=(r-this.size)*.15,e.visible&&this.follow(e.pose??l2(e.fingers),e.pose!==null),this.bend(),this.place(t,e.pose?n*.35:n)}}press(e,t){this.pressing={amount:e,turn:t?wT:CT}}hold(e){e.position.set(0,.55,-.34),this.bones[1].add(e)}touchWith(e,t){this.hand.updateMatrix(),this.hand.updateMatrixWorld(!0);let[,,n,r]=gw[0].joints,i=this.bones[fw(0)+2].localToWorld(r.clone().sub(n)),a=e.clone().sub(this.group.worldToLocal(i)).multiplyScalar(t);for(let e of[this.hand.position,this.cuff.position,this.hem])e.add(a)}follow(e,t){let n=t?bT:.3;t&&(this.left=e.left),e.fingers.forEach((e,t)=>e.forEach((e,r)=>this.angles[t][r]+=(e-this.angles[t][r])*n)),e.thumb.forEach((e,t)=>this.thumb[t].lerp(new H(...e),n).normalize()),e.touch.forEach((e,t)=>this.touch[t]+=((e<.02?0:e)-this.touch[t])*n);let r=t?new rr(...e.palm):new rr().setFromEuler(new ci(-.12,.25,.12));this.palm.slerp(r,n)}bend(){let e=this.touch.map(e=>e<.02?0:e),{fingers:t,thumb:n}=vT({fingers:this.angles,thumb:this.thumb.map(e=>e.toArray()),touch:e}),r=(e,t)=>{let n=new rr;t.forEach((t,r)=>{this.bones[e+r].quaternion.copy(n.clone().invert().multiply(t)),n=t})};t.forEach((e,t)=>{let n=new rr().setFromAxisAngle(eE,uw[t]),i=new rr;r(fw(t),Cy(e).map(e=>i.multiply(e).clone().multiply(n)))}),r(2,n.map((e,t)=>new rr().setFromUnitVectors(dw[t],new H(...e))))}place(e,t){let n=this.left?-1:1,r=yT*this.size,i=e=>e.set(e.x*n,e.y,e.z),{amount:a,turn:o}=this.pressing,s=this.palm.clone().multiply(new rr().setFromAxisAngle(new H(1,0,0),-t*1.1)).slerp(o,a),c=i(new H(0,-.55,0).applyQuaternion(s)).multiplyScalar(r).add(e),l=i((this.shoulder??ST).clone()),u=i(l.clone().sub(c).normalize()),d=new H(0,-1,0).applyQuaternion(s),f=d.angleTo(u),p=new rr().slerp(new rr().setFromUnitVectors(d,u),Math.min(1,xT/Math.max(f,1e-6))),m=p.clone().multiply(s);this.bones[0].quaternion.copy(m),this.bones[1].quaternion.copy(m.clone().invert().multiply(s)),this.hand.position.copy(c),this.hand.scale.set(r*n,r,r);let h=i(d.applyQuaternion(p)),g=this.hem.copy(c).addScaledVector(h,TT*r),_=c.clone().addScaledVector(h,4*r);this.cuff.position.copy(g),this.cuff.quaternion.setFromUnitVectors(eE,h),this.cuff.scale.setScalar(r),this.elbow.position.copy(_),this.elbow.scale.setScalar(r),aE(this.lower,_,g,r),aE(this.upper,l.lerp(_,-1.2),_,r)}};function aE(e,t,n,r){let i=t.clone().sub(n);e.position.copy(n).addScaledVector(i,.5),e.scale.set(r,i.length(),r),e.quaternion.setFromUnitVectors(ET,i.normalize())}function oE(e){let{positions:t,normals:n,colors:r,bones:i,weights:a,index:o}=tT(e),s=new ss;return s.setAttribute(`position`,new _o(t,3)),s.setAttribute(`normal`,new _o(n,3)),s.setAttribute(`color`,new _o(r,3)),s.setAttribute(`skinIndex`,new _o(i,4)),s.setAttribute(`skinWeight`,new _o(a,4)),s.setIndex(o),s}var sE=(e,t,n,r=n,i=1,a=!1)=>({colour:e,hem:t,glows:a,near:lE(e,n,1),far:lE(e,r,i)}),cE={stripes:sE(`#1f6f86`,`#43b3af`,e=>[0,64,128,192].forEach(t=>e(`#43b3af`,0,t,256,32)),void 0,2.75),varsity:sE(`#1b4a72`,`#ebd989`,e=>{e(`#ebd989`,0,176,256,26),e(`#ebd989`,0,214,256,10)},()=>{}),hoodie:sE(`#6d5bd0`,`#5746b4`,e=>{for(let t of[40,168])e(`#ff9cc8`,t,0,14,256)}),space:sE(`#e4ebf5`,`#5ff2e6`,e=>{e(`#9fb2cc`,0,150,256,10),e(`#9fb2cc`,0,60,256,10),e(`#f28c38`,0,90,256,30)},e=>e(`#9fb2cc`,0,60,256,6),1,!0)};function lE(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`),a=(e,t,n,r,a)=>{i.fillStyle=e,i.fillRect(t,n,r,a)};a(e,0,0,256,256),t(a);let o=new cu(r);return o.colorSpace=rn,o.wrapT=y,o.repeat.y=n,o}var uE=3.72,dE=new H(.8,2.3,.15),fE=.85,pE=.5,mE=[.95,2.62],hE=12,gE=.86,_E=.3,vE=.1,yE=.12,bE=[.8,0,.95,.95,.95],xE=[.15,.05,.05,.05,.05],SE=[.9,.85,.85,.85,.85],CE={...p2,visible:!0,fingers:[.8,.9,.9,.9,.9]},wE=new Cf(1,28,20),TE=new mu(1,1,1,20),EE=new mu(.2,.25,1,20,3,!0),eD=new Cf(.21,20,14),tD=class{person;group=new ta;head=new ta;body=new ta;trunk=new ta;desk=new ta;hands=[];arms=[];at=[1,-1].map(e=>new H(e*.5,2.3,1.2));eyes=[];pupils=[];brows=[];mouth;mouths={};front=new ta;hides=new Map;arm=0;holds=!1;red;buttons=[];pressed=[-1/0,-1/0,-1/0,-1/0,-1/0];reach=[0,1].map(()=>({hit:0,at:-1/0}));sleeved=!1;live={hands:[p2,p2],pads:0,chosen:0,blocks:[],hits:[]};own=[];seed=Math.random()*1e3;felt={happy:0,sad:0};mood=`calm`;gaze=0;crowded=!1;constructor(e){this.person=e;let{look:t,colour:n,name:r}=e;this.front.scale.z=-1,this.body.add(this.front),this.group.add(this.body,this.desk),t===`ghost`?this.makeGhost():this.makeCreature(t),this.makeDesk(r,n);let i=new Set([...this.eyes,...this.brows,this.mouth,this.head,this.trunk,this.front,this.red,...this.buttons,...this.stubs,...this.hands.map(e=>e.group),...this.arms.flatMap(e=>Object.values(e))]);for(let e of[this.body,this.trunk,this.head,this.desk])this.fuse(e,i);t!==`ghost`&&this.growFur(t),this.group.traverse(e=>e.castShadow=!1)}fuse(e,t){let n=new Map,r=e=>{for(let i of e.children)t.has(i)||(i instanceof G?n.set(i.material,[...n.get(i.material)??[],i]):r(i))};e.updateWorldMatrix(!0,!0),r(e);let i=e.matrixWorld.clone().invert();for(let[t,r]of n){let n=r.map(e=>(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(i.clone().multiply(e.matrixWorld))),a=new G(this.shape(cC(n)),t);for(let e of r)e.removeFromParent();e.add(a)}}posing(e){for(let{group:t}of this.hands)t.scale.setScalar(+!e);for(let t of this.arms)for(let n of Object.values(t))n.visible=!e;e&&(this.desk.visible=!1)}growFur({face:e,clothes:t}){let n=pC[e],r=(e,t)=>{let n=new G(iw(e.geometry,hE),t);n.frustumCulled=!1,e.add(n)},i=t===`fur`?void 0:[...mE,9e3];for(let e of[this.trunk,this.head])for(let t of[...e.children]){let a=t instanceof G?this.hides.get(t.material):void 0;if(a===void 0)continue;let o=e===this.head,s=aw(0xffffff,{length:.11,fine:25,layers:hE,marks:a,under:o?void 0:i,face:o?[n.eyes[1]-.08,n.eyes[0]+.2,.36]:void 0});this.own.push(s),r(t,s)}if(t!==`fur`||e!==`wombat`)return;let a=aw(dC,{length:.09,fine:27,layers:hE,stretch:fE}),o=aw(dC,{length:.09,fine:27,layers:hE});this.own.push(a,o);for(let{near:e,far:t,elbow:n}of this.arms)for(let[i,s]of[[e,a],[t,a],[n,o]])r(i,s)}paint(e,t={}){let n=new cp({color:e,roughness:.6,...t});return this.own.push(n),n}add(e,t,n,r,i=[1,1,1],a=[0,0,0]){let o=new G(t,n);return o.position.set(r[0],r[1],r[2]),o.scale.set(i[0],i[1],i[2]),o.rotation.set(a[0],a[1],a[2]),e.add(o),o}shape(e){return this.own.push(e),e}makeCreature(e){let{trunk:t,head:n}=this,r=pC[e.face],[i,a,o]=r.marks.map(e=>{let t=function(e){let t=new cp({roughness:1});return t.customProgramCacheKey=()=>`hide`,t.onBeforeCompile=t=>{t.uniforms.furMarks={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 root;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
root = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform int furMarks; varying vec3 root;
${_C}`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = markings(furMarks, root, diffuseColor.rgb) * .62;`)},t}(e);return this.own.push(t),this.hides.set(t,e),t}),s=this.paint(uC,{roughness:.8});this.body.add(t);let c=function(e){return new cd(e.body.map(([e,t])=>new V(e,t))).getPoints(30).map(e=>e.setX(Math.max(0,e.x)))}(r);this.add(t,this.shape(new bf(c,36)),a,[0,0,r.spines?.12:0],[1,1,gE]);let l=this.shape(cC([new bf([[0,0],[.26,0],[.32,.06],[.31,.24],[.27,.62]].map(([e,t])=>new V(e,t)),24),...[-1,0,1].map(e=>new Cf(.13,14,10).scale(1,.95,1.3).translate(e*.18,.12,.3-Math.abs(e)*.05))]));for(let e of[-1,1])this.add(t,l,s,[e*.46,0,.12],[1,1,1],[0,e*.2,0]);r.tail&&this.add(t,this.shape(function(){let e=new cd([[0,-.1],[.24,.05],[.4,.45],[.46,.95],[.4,1.4],[.22,1.68],[0,1.76]].map(([e,t])=>new V(e,t))).getPoints(18).map(e=>e.setX(Math.max(0,e.x))),t=new rr().setFromUnitVectors(new H(0,1,0),hC);return new bf(e,20).applyQuaternion(t).translate(mC.x,mC.y,mC.z)}()),o,[0,0,0]),r.spines&&(this.add(t,this.shape(new Cf(1,32,24).scale(vC.size.x,vC.size.y,vC.size.z).translate(vC.at.x,vC.at.y,vC.at.z)),this.paint(3811614,{roughness:1}),[0,0,0]),this.add(t,this.shape(function(){let e=[],[t,n,r]=[4863271,7163704,0xf0dcb4].map(e=>new W(e)),i=new H(0,1,0);for(let a=0;a<1900;a++){let o=1-2*(a+.5)/1900,s=a*2.39996,c=Math.sqrt(1-o*o),l=new H(Math.cos(s)*c,o,Math.sin(s)*c);if(l.z>.3||l.y<-.86)continue;let u=l.clone().multiply(vC.size).add(vC.at),d=e=>Math.sin(a*e)*.13,f=l.clone().divide(vC.size).normalize().add(new H(d(12.9),.06+d(78.2),d(37.7)-.05)).normalize(),p=.46+.08*Math.sin(a*5.3),m=new hu(.044,p,4,2,!0).translate(0,p/2-.04,0),h=m.getAttribute(`position`),g=new Float32Array(h.count*3);for(let e=0;e<h.count;e++){let i=(h.getY(e)+.04)/p;(i<.5?t.clone().lerp(n,i*2):n.clone().lerp(r,Math.min(1,(i-.5)*2.6))).toArray(g,e*3)}m.setAttribute(`color`,new _o(g,3)),e.push(m.applyQuaternion(new rr().setFromUnitVectors(i,f)).translate(u.x,u.y,u.z))}return cC(e)}()),this.paint(0xffffff,{vertexColors:!0,roughness:.7}),[0,0,0]));let[u,d]=[s,s];if(e.face===`wombat`&&(u=d=this.paint(new W(dC).multiplyScalar(.6).getHex(),{roughness:1})),this.sleeved=e.clothes!==`fur`,e.clothes!==`fur`){let n=cE[e.clothes];u=this.paint(0xffffff,{map:n.near,roughness:.85}),d=this.paint(n.colour,{roughness:.85});let i=this.paint(n.hem,{roughness:.7}),[a,o]=mE,s=r.spines?.12:0,l=c.filter(e=>e.y>=a&&e.y<=o).map(e=>new V(e.x+.05,e.y));this.add(t,this.shape(new bf(l,44)),u,[0,0,s],[1,1,gE]);for(let{x:e,y:n}of[l[0],l[l.length-1]])this.add(t,this.shape(new wf(e,.06,12,44)),i,[0,n,s],[1,gE,1],[Math.PI/2,0,0])}n.position.set(...r.head.at),this.body.add(n);let[f,p,m]=r.head.size;this.add(n,this.shape(new Cf(1,36,24)),i,[0,0,0],r.head.size);for(let{at:e,size:t}of r.fur)this.add(n,wE,i,e,t);for(let{at:e,size:t}of r.clay)this.add(n,wE,s,e,t);if(r.ears){let e=this.shape(new bf(new cd([[.33,0],[.32,.16],[.24,.36],[.12,.5],[0,.54]].map(([e,t])=>new V(e,t))).getPoints(14).map(e=>e.setX(Math.max(0,e.x))),24).scale(1,1,.5)),{at:[t,a,o],size:s,lean:c}=r.ears;for(let r of[-1,1])this.add(n,e,i,[r*t,a,o],[s,s,s],[0,r*.25,-r*c])}let h=this.paint(0xfdfdf8,{roughness:.22,emissive:0xfdfdf8,emissiveIntensity:.22}),g=this.paint(723726,{roughness:.12}),_=this.paint(0xffffff,{emissive:0xffffff,emissiveIntensity:.6}),[v,y]=r.eyes,b=r.eyeSize;for(let e of[-1,1]){let t=new ta;t.position.set(e*v,y,m*Math.sqrt(1-(v/f)**2-(y/p)**2)+b*.62),this.add(t,wE,h,[0,0,0],[b,b,b]);let r=new ta;this.add(r,wE,g,[0,0,b*.74],[b*.46,b*.46,b*.32]),this.add(r,wE,_,[b*.16,b*.18,b*1.03],[b*.12,b*.12,b*.06]),t.add(r),n.add(t),this.eyes.push(t),this.pupils.push(r)}if(this.makeMouths([0,r.mouth,((e,t)=>Math.max(...[{at:[0,0,0],size:[f,p,m]},...r.fur,...r.clay].map(({at:n,size:r})=>n[2]+r[2]*Math.sqrt(Math.max(0,1-((e-n[0])/r[0])**2-((t-n[1])/r[1])**2)))))(0,r.mouth)+(e.face===`raccoon`||e.face===`wombat`?.06:.01)]),this.makeHat(e,p),this.hands=[1,-1].map(e=>new iE(e,dE.clone().setZ(-dE.z))),this.arms=this.hands.map(t=>(t.wear(e),t.size=pE,this.front.add(t.group),{far:this.add(this.body,EE,u,[0,0,0]),near:this.add(this.body,EE,u,[0,0,0]),elbow:this.add(this.body,eD,d,[0,0,0])})),e.object===`leaf`||e.object===`horn`){this.holds=!0;let t=function(e,t){let n=new ta,r=(e,t,r,i=0)=>{let a=new G(e,t);a.position.set(r[0],r[1],r[2]),a.rotation.z=i,n.add(a)};if(e===`horn`)return r(new bf([[.1,-.5],[.14,-.5],[.13,.1],[.17,.7],[.3,1.15],[.56,1.5],[.6,1.52],[.52,1.46],[.24,1.1],[.1,.6],[0,.5]].map(([e,t])=>new V(e,t)),32),t(0xf7cf1d,{roughness:.5,side:2}),[0,0,0],-.3),n;let i=t(7311173,{roughness:.8}),a=new sd(new H(0,-.7,0),new H(0,.6,0),new H(.4,1.6,0));r(new Tf(a,16,.045,8),i,[0,0,0]);let o=new Cf(1,18,12).scale(.17,.5,.05).translate(0,.5,0);for(let[e,t]of[[.55,1],[.6,-1.15],[.78,.8],[.8,-1.2],[1,-.35]])r(o,i,a.getPoint(e).toArray(),t);return n}(e.object,(e,t)=>this.paint(e,t));t.traverse(e=>e instanceof G&&this.shape(e.geometry)),this.hands[1].hold(t)}}makeMouths(e){let t=this.paint(1513242,{roughness:.6});this.mouth=new ta,this.mouth.position.set(e[0],e[1],e[2]),this.head.add(this.mouth);let n=(e,n,r)=>{let i=new ta,[a,o,s]=[[-n,r/2],[0,-r*1.5],[n,r/2]].map(([e,t])=>new H(e,t,-e*e*1.4));this.add(i,this.shape(new Tf(new sd(a,o,s),20,.022,8)),t,[0,0,0]);for(let e of[a,s])this.add(i,wE,t,e.toArray(),[.022,.022,.022]);this.mouth.add(i),this.mouths[e]=i};n(`calm`,.12,.02),n(`happy`,.17,.1),n(`sad`,.11,-.07)}makeHat({hat:e,face:t},n){if(e===`nothing`)return;let r=new ta;if(r.position.set(-.2,n-.03,t===`hedgehog`?.12:0),r.rotation.z=.2,this.head.add(r),e===`crown`){this.add(r,this.shape(function(){let e=new mu(.46,.37,.5,40,4,!0),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=(t.getY(e)+.25)/.5,r=Math.abs(e%41/40*5%1*2-1);t.setY(e,n*(.24+.3*r))}return e.computeVertexNormals(),e}()),this.paint(1684927,{roughness:.75,side:2}),[0,-.04,0]);return}this.add(r,this.shape(new hu(.38,.9,36)),this.paint(0xef79b4,{roughness:.8}),[0,.38,0]);let i=this.shape(new yf(.19,5)),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=1+.12*Math.sin(a.getX(e)*70)*Math.sin(a.getY(e)*70+a.getZ(e)*60);a.setXYZ(e,a.getX(e)*t,a.getY(e)*t,a.getZ(e)*t)}i.computeVertexNormals(),this.add(r,i,this.paint(0xf07a26,{roughness:1}),[0,.88,0])}makeFace(e,t){let n=this.paint(1708064,{roughness:.2}),r=this.paint(t);for(let t of[-1,1]){let i=new ta;i.position.set(t*.25,.1,.64),this.add(i,wE,e,[0,0,0],[.17,.2,.12]);let a=new ta;this.add(a,wE,n,[0,0,.09],[.085,.105,.05]),this.add(a,wE,e,[.03,.04,.135],[.026,.03,.012]),i.add(a),this.head.add(i),this.eyes.push(i),this.pupils.push(a);let o=this.add(this.head,wE,r,[t*.26,.4,.68],[.16,.035,.05],[0,t*.3,0]);this.brows.push(o)}let i=this.shape(new pu(.22,24,Math.PI,Math.PI));this.mouth=this.add(this.head,i,this.paint(8003379,{side:2}),[0,-.32,.72],[1,.4,1],[.12,0,0])}makeGhost(){let e=this.paint(0xdff6ff,{roughness:.5,transparent:!0,opacity:.86,emissive:6272984,emissiveIntensity:.35}),t=this.shape(new bf(new cd([[.72,.6],[.66,1.2],[.62,2.2],[.72,3],[.74,3.6],[.6,4.15],[.32,4.42],[0,4.5]].map(([e,t])=>new V(e,t))).getPoints(40),48)),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=Math.max(0,1-(n.getY(e)-.6)/.9);n.setY(e,n.getY(e)+Math.sin(Math.atan2(n.getZ(e),n.getX(e))*6)*.16*t)}t.computeVertexNormals(),this.add(this.body,t,e,[0,0,0],[1,1,.85]),this.head.position.y=uE,this.body.add(this.head),this.makeFace(this.paint(0xfffbe8),6262702),this.stubs=[1,-1].map(t=>this.add(this.body,wE,e,[t*.8,2.3,.7],[.24,.2,.3]))}stubs=[];makeDesk(e,t){let n=this.paint(1458795,{roughness:.35,metalness:.35}),r=this.paint(t,{emissive:t,emissiveIntensity:.35}),{desk:i}=this;i.position.z=yC.z,this.add(i,TE,n,[0,.92,0],[.16,1.84,.16]),this.add(i,TE,r,[0,.05,0],[.6,.1,.42]);let a=new ta;a.position.set(0,yC.y-.12,0),a.rotation.x=yC.tilt,i.add(a),this.add(a,this.shape(new gS(yC.wide+.08,.16,yC.deep+.08,4,.07)),r,[0,-.05,0]),this.add(a,this.shape(new gS(yC.wide,.2,yC.deep,4,.07)),n,[0,0,0]),this.red=this.add(a,wE,this.paint(0xe0202c,{emissive:0xe0202c,emissiveIntensity:.3,roughness:.25}),[0,vE,0],[.33,.22,.33]);let o=this.shape(new gS(.3,.16,.4,3,.05));this.buttons=g4.map((e,t)=>this.add(a,o,this.paint(e,{emissive:e,emissiveIntensity:.05}),[SC(t+1),yE,.04]));let s=document.createElement(`canvas`);s.width=384,s.height=96;let c=s.getContext(`2d`);c.fillStyle=t,c.fillRect(0,0,384,96),c.fillStyle=m4,c.textAlign=`center`,c.textBaseline=`middle`;let l=62;do v4(c,l);while(c.measureText(e).width>350&&(l-=3)>20);c.fillText(e,192,52);let u=new cu(s);u.colorSpace=rn;let d=new fc({map:u,toneMapped:!1});this.own.push(u,d),this.add(i,this.shape(new gS(1.36,.38,.08,3,.03)),n,[0,1.32,.4]),this.add(i,this.shape(new Sf(1.28,.32)),d,[0,1.32,.45])}see(e,t){this.live=e,this.arm=EC(e.hands,this.arm)??this.arm;for(let n of e.hits)this.pressed[n]=t,this.reach[this.stubs.length?Number(SC(n)<0):ew(e.hands,n,this.arm)]={hit:n,at:t}}topOf(e,t){let n=e?this.buttons[e-1]:this.red,r=e?.08:.22;return new H(n.position.x,n.position.y+r+t,n.position.z).applyAxisAngle(new H(1,0,0),yC.tilt).add(new H(0,yC.y-.12,yC.z)).sub(this.body.position)}render(e,t,n){let r=t?0:e/1e3+this.seed,{live:i,felt:a,mood:o}=this;a.happy+=(+(o===`happy`)-a.happy)*.12,a.sad+=(+(o===`sad`)-a.sad)*.12,this.desk.visible=n;let s=t=>(e=>Math.min(1,Math.max(0,(e-.7)/.3)))(TC(e-this.pressed[t]));this.body.position.y=a.happy*Math.abs(Math.sin(r*7))*.34+(this.stubs.length?.12*Math.sin(r*2):0),this.body.scale.y=1+.008*Math.sin(r*2.2),this.body.rotation.z=.02*Math.sin(r*1.1),this.hands.length&&this.trunk.rotation.set(a.sad*.03,this.gaze*.12,.012*Math.sin(r*.9)),this.head.rotation.set(a.sad*.3+(o===`thinking`?-.1:0),this.gaze*.45,.05*Math.sin(r*.9)+a.sad*.12*Math.sin(r*5)+(o===`thinking`?.13:0));let c=r%3.7<.12?.1:1;for(let e of this.eyes)e.scale.y=c*(1-a.happy*.25);let l=Math.max(...this.reach.map(t=>TC(e-t.at)));for(let e of this.pupils)e.position.set(this.gaze*.05,(o===`thinking`?.05:-.03*a.sad)*(1-l)-.06*l,0);this.head.rotation.x+=l*.14,this.brows.forEach((e,t)=>{e.position.y=.38+a.happy*.08+(o===`thinking`&&t?.07:0),e.rotation.z=(t?-1:1)*a.sad*.4});let u=a.happy>.4?`happy`:a.sad>.4?`sad`:`calm`;for(let[e,t]of Object.entries(this.mouths))t.visible=e===u;this.stubs.length&&this.mouth.scale.set(1+a.happy*.3,.4+a.happy*.75-a.sad*.95,1),this.red.position.y=vE-.1*s(0),this.red.material.emissiveIntensity=.3+s(0)*1.5,this.buttons.forEach((e,t)=>{let n=s(t+1);e.position.y=yE-.08*n,e.material.emissiveIntensity=(i.pads>t?.25:.04)+(i.chosen===t+1?.9:0)+n}),this.stubs.forEach((t,n)=>{let i=n?-1:1;t.position.set(i*.8,2.45+.1*Math.sin(r*2+n)+a.happy*1.1,.85).lerp(this.topOf(this.reach[n].hit,.15),TC(e-this.reach[n].at))}),this.hands.forEach((t,i)=>this.reachOut(t,i,TC(e-this.reach[i].at),r,n))}reachOut(e,t,n,r,i){let{hands:a}=this.live,o=EC(a,this.arm)===null?a[t]:t===this.arm?a.find(e=>e.visible):p2,s=t?-1:1,{visible:c}=o,{hit:l}=this.reach[t],u=function(e,t){let n=1-Math.min(t,p3.y)/p3.y,r=e-p3.x;return{x:xC(e)+r*n*4.6,y:yC.y+.55+n*(.45+2.6*Math.abs(r)),z:yC.z-.1-n*.35}}(o.x,o.y),d=this.holds&&t===1,f=!i&&!this.crowded&&t===0,p=d?new H(this.crowded&&!i?-.85:-1.3,i?2.75:1.9,1.15):i?new H(s*1.05,yC.y+.28,yC.z-.4):f?new H(1.62+.1*Math.sin(r*5),3.45,.5):new H(s*(this.crowded?.8:1.15),1.7,1.05),m=c?new H(u.x,u.y,u.z):p.lerp(new H(s*1.45,3.9+.12*Math.sin(r*9),.6),this.felt.happy);this.at[t].lerp(m,_E);let h=this.topOf(l,l?.02:.1),g=n>.05?l?bE:xE:d?SE:f||this.felt.happy>.5?[0,0,0,0,0]:CE.fingers,_=e=>e.clone().setZ(-e.z);e.press(n,l>0),e.draw(c&&n<=.05?o:{...CE,fingers:g},_(this.at[t].clone().lerp(h,n)),0,pE),l&&n>0&&e.touchWith(_(h),n);let v=_(e.hem),y=e.isLeft?-1:1,b=new H(dE.x*y,dE.y,dE.z),x=v.clone().sub(b),S=x.length(),C=new H(y*.7,-.8,-.15);C.addScaledVector(x,-C.dot(x)/Math.max(1e-6,S*S)).normalize();let w=b.clone().addScaledVector(x,.5).addScaledVector(C,Math.sqrt(Math.max(0,fE*fE-S*S/4))),{near:T,far:E,elbow:D}=this.arms[t];aE(T,b,w,1),aE(E,w,v.clone().addScaledVector(v.clone().sub(w).normalize(),this.sleeved?0:.2),1),D.position.copy(w)}dispose(){for(let e of this.own)e.dispose();for(let e of this.hands)e.dispose()}},nD=40,rD=3,iD=5e3,aD=.25,oD=class{share=1;first=NaN;from=NaN;last=NaN;pictures=0;slow=0;seen(e){if(Number.isNaN(this.first)&&(this.first=e),e-this.last<500||([this.from,this.pictures,this.slow]=[e,0,0]),this.last=e,e-this.from<1e3)return void this.pictures++;let t=this.pictures*1e3/(e-this.from);[this.from,this.pictures]=[e,1],this.slow=t<nD&&e-this.first>iD?this.slow+1:0,this.slow<rD||(this.slow=0,this.share=Math.max(aD,this.share*.6))}},sD=4436911,cD=0xebd989,lD=0xe0202c,uD=(e,t)=>new H((e-.5)*16,(.5-t)*9,0),dD=class{group=new ta;sunk=0;height;cap;halo;glow=fD(0xff4a4a,8);constructor(){let e=uD(p3.x,p3.y),t=new G(new mu(1.75,2.05,1.1,56),new cp({color:1458795,roughness:.4,metalness:.3}));t.position.y=-.85,t.receiveShadow=!0,this.cap=new G(new Cf(1.45,48,24,0,Math.PI*2,0,Math.PI/2),new cp({color:lD,emissive:lD,roughness:.22})),this.cap.scale.y=.72,this.cap.castShadow=!0,this.halo=new G(new wf(1.62,.09,12,72),new fc({color:cD,transparent:!0})),this.halo.rotation.x=Math.PI/2,this.halo.position.y=-.27,this.glow.position.z=-1.6,this.group.add(t,this.cap,this.halo,this.glow),this.height=e.y-.35,this.group.position.set(e.x,this.height,-.6),this.group.rotation.x=.3,this.group.traverse(e=>e.renderOrder=-2)}render({up:e,lit:t,over:n,pulse:r,press:i}){this.sunk+=(+!e-this.sunk)*.14,this.group.position.y=this.height-this.sunk*4.5,this.group.visible=this.sunk<.97,this.cap.position.y=-.3-.5*Math.sin(i*Math.PI*.5),this.cap.material.emissiveIntensity=t?.35+.25*r+i*1.2:.03+i*.4;let a=Math.max(0,1-this.sunk*4);this.glow.material.opacity=a*(t?.35+.2*r+i*.6:i*.3),this.halo.material.opacity=a*(n?1:.3),this.halo.scale.setScalar(1+(1-i)*i*2.2)}};function fD(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,`rgba(255,255,255,1)`),i.addColorStop(.35,`rgba(255,255,255,.35)`),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,128,128);let a=new ac(new vs({map:new cu(n),color:e,transparent:!0,depthWrite:!1,blending:2}));return a.scale.setScalar(t),a}var pD=0xebd989,mD=4,hD=34,gD=class{group=new ta;floor=new ta;crowd;lamps=[];constructor(){this.floor.position.set(0,-3.1,-5),this.floor.scale.setScalar(1.26);let e=new G(new mu(7.6,7.8,.5,72),new cp({color:1194590,roughness:.3,metalness:.3}));e.position.set(0,-3.42,-6),e.scale.z=.5,this.group.add(e,this.floor);for(let[e,t,n]of[[7.7,sD,-3.18],[5.4,pD,-3.15]]){let r=new G(new wf(e,.05,8,110),new fc({color:t}));r.rotation.x=Math.PI/2,r.scale.y=.5,r.position.set(0,n,-6),this.group.add(r)}this.crowd=new eu(new Cf(.36,12,10),new fc({color:399404}),272),this.crowd.frustumCulled=!1,this.group.add(this.crowd);let t=new Cf(.09,10,8);for(let e=0;e<17;e++){let n=Math.PI*(.06+.88*e/16),r=new fc({color:pD}),i=new G(t,r);i.position.set(-Math.cos(n)*7.75,-3.38,-6+Math.sin(n)*3.9),this.lamps.push(r),this.group.add(i)}this.group.traverse(e=>e.renderOrder=-3),this.render(0,!0)}render(e,t){let n=t?0:e/1e3,r=new Tr,i=0;for(let e=0;e<mD;e++)for(let t=0;t<hD;t++){let a=(t-16.5+e%2/2)*1.2,o=-2.4+e*1.1+.05*Math.sin(n*1.6+t*1.7+e*2.3)+.1*Math.sin(t*5.1+e),s=-12.6-e*.25;this.crowd.setMatrixAt(i++,r.makeScale(1.35,1.35,1).setPosition(a,o,s)),this.crowd.setMatrixAt(i++,r.makeScale(2.4,2.3,1).setPosition(a,o-.97,s))}this.crowd.instanceMatrix.needsUpdate=!0,this.lamps.forEach((e,r)=>e.color.setHex(pD).multiplyScalar(t?.8:.35+.65*Math.max(0,Math.sin(n*2.4-r*.6))))}},_D=420,vD=class{group=new ta;made=[];base=new gS(2.3,.8,2.2,4,.2);cap=new gS(1.95,.7,1.85,5,.22);press(e,t){let n=this.made[e-1];n&&(n.pressedAt=t)}render(e,t,n,r){e.forEach(e=>{let t=this.made[e.number-1]??=this.add(e.number),r=n(e.x,e.y);t.group.position.x=r.x,t.group.userData.y=r.y-.45}),this.made.forEach((n,i)=>{let a=e.find(e=>e.number===i+1),o=Math.max(0,1-(r-n.pressedAt)/_D);n.up+=((a||o>.2?1:0)-n.up)*.16,n.group.visible=n.up>.03,n.group.position.y=n.group.userData.y-(1-n.up)*4.5,n.label.opacity=Math.max(0,n.up*6-5);let s=a!==void 0&&t.includes(a.id);n.cap.position.y=.5-Math.max(a?.chosen?.2:0,.38*Math.sin(o*Math.PI*.5)),n.cap.material.emissiveIntensity=.1+(s?.25:0)+(a?.chosen?.75:0)+o*.5})}add(e){let t=new W(g4[(e-1)%g4.length]),n=new ta,r=new G(this.base,new cp({color:1458795,roughness:.4,metalness:.3})),i=new G(this.cap,new cp({color:t,emissive:t,roughness:.3}));i.castShadow=!0,r.receiveShadow=!0;let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`);o.fillStyle=m4,o.textAlign=`center`,o.textBaseline=`middle`,v4(o,88),o.fillText(String(e),64,70);let s=new cu(a);s.colorSpace=rn;let c=new G(new Sf(1.2,1.2),new fc({map:s,transparent:!0,toneMapped:!1}));return c.rotation.x=-Math.PI/2,c.position.y=.36,i.add(c),n.add(r,i),n.rotation.x=.55,n.position.z=-.6,n.traverse(e=>e.renderOrder=-2),c.renderOrder=-1,this.group.add(n),{group:n,cap:i,label:c.material,up:0,pressedAt:-1/0}}},yD=0xebd989,bD={plain:new W(sD),dim:new W(2785164),right:new W(yD),wrong:new W(2311787)},xD={x:3.5,z:-.9,deep:2.6},SD=class{canvas;renderer;scene=new la;camera=new vm(32,1,.1,100);hands=[new iE(1),new iE(-1)];buzzer=new dD;slots=new Map;blocks=new Map;cube=new gS(1.6,1.6,1.6,5,.24);slab=new gS(2.9,1.5,.55,5,.22);labelShape=new Sf(2.8,1.4);ring=new wf(1.25,.14,16,64);frame=function(){let e=(e,t,n,r)=>(e.moveTo(-t+r,-n),e.lineTo(t-r,-n),e.quadraticCurveTo(t,-n,t,-n+r),e.lineTo(t,n-r),e.quadraticCurveTo(t,n,t-r,n),e.lineTo(-t+r,n),e.quadraticCurveTo(-t,n,-t,n-r),e.lineTo(-t,-n+r),e.quadraticCurveTo(-t,-n,-t+r,-n),e),t=e(new fd,1.72,1.02,.34);return t.holes.push(e(new dd,1.54,.84,.24)),new _f(t,{depth:.16,bevelSize:.03,bevelThickness:.03,bevelSegments:2})}();backdrop;slammedAt=[-1/0,-1/0];pressedAt=-1/0;droppedAt=-1/0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;screen=new tC;pads=new vD;people=new Map;studio=new gD;portrait=new vm(26,1,.1,60);cast=`aside`;board=null;buzzerLit=!0;buzzerUp=!0;show=`normal`;constructor(e){this.canvas=e,this.renderer=new py({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.15,this.backdrop=new op({uniforms:{time:{value:0},flash:{value:0}},vertexShader:`varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
      varying vec2 p; uniform float time, flash;
      float beam(vec2 q, vec2 from, float angle){
        vec2 d = q - from; float a = atan(d.x, d.y) - angle;
        return smoothstep(.17, .0, abs(a)) * smoothstep(34., 4., length(d));
      }
      float light(vec2 q){
        return beam(q, vec2(-13., -9.), .55 + .12 * sin(time * .35))
             + beam(q, vec2( 13., -9.), -.55 + .12 * sin(time * .29 + 2.))
             + .55 * smoothstep(13., 0., length(q - vec2(0., -3.)));
      }
      void main(){
        float grid = .42;
        mat2 r = mat2(.866, -.5, .5, .866);
        vec2 g = r * p / grid;
        vec2 cell = (floor(g) + .5) * grid * r;
        float l = clamp(light(cell) + flash * .5, 0., 1.);
        float dot = smoothstep(.04, -.04, length(fract(g) - .5) - .62 * sqrt(l) + .06);
        vec3 night = mix(vec3(.008, .03, .085), vec3(.012, .075, .16), smoothstep(12., -8., p.y));
        vec3 ink = mix(vec3(.015, .16, .24), vec3(.05, .40, .42), l);
        gl_FragColor = vec4(mix(night, ink, dot * .85), 1.);
        #include <colorspace_fragment>
      }`});let t=new G(new Sf(70,40),this.backdrop);t.position.z=-15,t.renderOrder=-3,this.scene.add(t),this.scene.add(this.studio.group,...function(){let e=new G(new mu(9.5,9.8,.7,72),new cp({color:863309,roughness:.35,metalness:.25}));e.position.set(0,-5.05,-1.5),e.receiveShadow=!0,e.material.depthWrite=!1,e.renderOrder=-1;let t=new G(new wf(9.6,.07,10,120),new fc({color:sD}));return t.rotation.x=Math.PI/2,t.position.set(0,-4.7,-1.5),[e,t]}(),this.buzzer.group),this.renderer.setClearColor(801365);let n=new bm(0xfff1cf,420,40,.62,.6);n.position.set(-5,9,11),n.target.position.set(0,-1.5,0),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-8e-4;let r=new Sm(sD,160,30);r.position.set(9,3,4);let i=new Sm(0xfff1dc,38,14,1.6);i.position.set(0,2.3,-2.6),this.scene.add(n,n.target,r,i,new om(9422824,663354,1.1)),this.scene.add(this.screen.group,this.pads.group),this.scene.add(...this.hands.map(e=>e.group)),new ResizeObserver(()=>this.resize()).observe(e),this.resize()}wear(e){for(let t of this.hands)t.wear(e)}invite(e){let t=new Map;for(let n of e){let e=JSON.stringify(n),r=this.people.get(e);this.people.delete(e),t.set(e,r??this.enter(n))}for(let e of this.people.values())this.studio.floor.remove(e.group),e.dispose();this.people=t}enter(e){let t=new tD(e);return t.group.visible=!1,this.studio.floor.add(t.group),t}find=e=>[...this.people.values()].find(t=>t.person.id===e);did(e,t,n){this.find(e)?.see(t,n)}feel(e,t,n){let r=this.find(e);if(!r)return;let i=n===null||n===e?void 0:this.find(n);r.mood=t,r.gaze+=((i?Math.sign(i.group.position.x-r.group.position.x):0)-r.gaze)*.1}me=``;showPeople(e){let t=[...this.people.values()],n=t.length,r=t.findIndex(e=>e.person.id===this.me);t.forEach((t,i)=>{let{group:a}=t,o=new H,s=0,c=1;if(this.cast===`match`){let e=n===1?Math.PI:(i-r+n)%n/n*Math.PI*2;o.set(-Math.sin(e)*xD.x,0,xD.z+Math.cos(e)*xD.deep),s=Math.sin(e)*.55}else{let e=this.cast===`dressing`;o.set((e?-3.3:4.2)+(i-(n-1)/2)*Math.min(2.6,7.4/n),0,Math.abs(i-(n-1)/2)*.35),c=e?1.3:1.1,s=-o.x*.035}let l=a.userData.cast!==this.cast;a.userData.cast=this.cast,l?a.position.copy(o):a.position.lerp(o,.12),a.rotation.y=s,a.scale.setScalar(c),a.visible=this.cast!==`match`||i!==r||n===1,t.crowded=n>1,t.render(e,this.calm,this.cast===`match`)})}pace=new oD;renderFace(e,t){let n=this.find(e),[r,i]=[t.getBoundingClientRect(),this.canvas.getBoundingClientRect()];if(!n||r.width<2||r.height<2)return;let a=[r.left-i.left,i.bottom-r.bottom,r.width,r.height],o=n.head.getWorldPosition(new H);this.portrait.aspect=r.width/r.height,this.portrait.position.copy(o).add(new H(.5,.15,6.2).applyAxisAngle(new H(0,1,0),n.group.rotation.y)),this.portrait.lookAt(o.setY(o.y+.06)),this.portrait.updateProjectionMatrix();let{renderer:s,scene:c}=this,l=[...c.children.filter(e=>e!==this.studio.group&&!e.isLight),...this.studio.group.children.filter(e=>e!==this.studio.floor),...this.studio.floor.children.filter(e=>e!==n.group)].filter(e=>e.visible);for(let e of l)e.visible=!1;s.shadowMap.autoUpdate=!1,n.posing(!0);let u=n.group.visible;n.group.visible=!0,s.setScissorTest(!0),s.setScissor(...a),s.setViewport(...a),s.render(c,this.portrait),s.setScissorTest(!1),s.setViewport(0,0,i.width,i.height),s.shadowMap.autoUpdate=!0;for(let e of l)e.visible=!0;n.posing(!1),n.group.visible=u}measure(){let e=(e,t)=>{let n=new H(e,t,0).project(this.camera);return{x:(n.x+1)/2*this.canvas.clientWidth,y:(1-n.y)/2*this.canvas.clientHeight}},[t,n]=[e(-8.2,4.55),e(1,0).x-e(0,0).x],{style:r}=document.documentElement;r.setProperty(`--under`,`${t.y}px`),r.setProperty(`--edge`,`${t.x}px`),r.setProperty(`--unit`,`${n}px`)}react(e,t,n,r=0){t&&(this.slammedAt[r]=n);for(let t of e)t.type===`press`&&(this.pressedAt=n),t.type===`choose`&&this.pads.press(Number(t.id),n),t.type===`drop`&&t.slot!==null&&(this.droppedAt=n)}render(e,t,n){this.pace.seen(n),function(e){if(e!==tw.value){tw.value=e;for(let e of rw.values())e.instanceCount=nw(e.userData.layers)}}(this.pace.share);let r=(e,t)=>Math.max(0,1-(n-e)/t),i=r(this.pressedAt,420),a=r(this.droppedAt,600),o=this.buzzer.group.position,s=this.show===`dressing`;t.forEach((t,n)=>{let a=s?uD(.05+t.x*.5,.2+t.y*.45):uD(t.x,t.y),c=r(this.slammedAt[n],260),l=Math.abs(a.x-o.x);this.buzzerUp&&l<2.6&&(a.y=Math.max(a.y,o.y+1.4-l*.3)),e.pads.length&&l>=2&&(a.y=Math.max(a.y,uD(0,e.pads[0].y).y+.75)),i>.35&&c>0&&a.lerp(new H(o.x,o.y+1.15,.4),Math.min(1,i*1.6)),a.lerp(this.camera.position,.06),this.hands[n].draw(t,a,c,{normal:1,small:.74,dressing:1.45}[this.show])});let c=t.some(e=>Math.abs(e.x-p3.x)<p3.halfWidth&&e.visible),l=this.calm?.5:.5+.5*Math.sin(n/260);this.buzzer.render({up:this.buzzerUp,lit:this.buzzerLit,over:c,pulse:l,press:i}),this.showPeople(n),this.studio.render(n,this.calm),this.screen.show(this.board,this.calm);let u=t.filter(e=>e.visible).map(t=>e.padUnder(t)?.id??null);this.pads.render(e.pads,u,uD,n),this.showSlots(e,l,a),this.showBlocks(e,t,n),this.backdrop.uniforms.time.value=this.calm?0:n/1e3,this.backdrop.uniforms.flash.value=i;let d=this.calm?0:i*i*.09;this.camera.position.x=Math.sin(n*.09)*d,this.camera.position.y=.6+Math.cos(n*.11)*d,this.renderer.render(this.scene,this.camera)}showSlots(e,t,n){let r=[...e.blocks.values()].some(e=>e.look.label),i=[...e.blocks.values()].some(e=>e.held),a=new Set(e.blocks.size?e.slots.map(e=>e.id):[]);for(let[e,{mesh:t,glow:n}]of this.slots)a.has(e)||(this.scene.remove(t,n),t.material.dispose(),n.material.map?.dispose(),n.material.dispose(),this.slots.delete(e));if(a.size)for(let{id:a,x:o,y:s}of e.slots){let e=this.slots.get(a);if(!e){let t=new G(r?this.frame:this.ring,new cp({color:yD,emissive:yD,roughness:.4}));e={mesh:t,glow:fD(yD,5.5)},t.scale.setScalar(.6),this.scene.add(t,e.glow),this.slots.set(a,e)}e.mesh.position.copy(uD(o,s)).setZ(-.8),e.glow.position.copy(uD(o,s)).setZ(-1.6),e.mesh.material.emissiveIntensity=(i?.7+.4*t:.25)+n,e.glow.material.opacity=(i?.4:.12)+n*.5;let c=1+n*.08;e.mesh.scale.setScalar(e.mesh.scale.x+(c-e.mesh.scale.x)*.2)}}showBlocks(e,t,n){for(let[t,{mesh:n,label:r}]of this.blocks)e.blocks.has(t)||(this.scene.remove(n),n.material.dispose(),r?.material.dispose(),this.blocks.delete(t));let r=t.filter(e=>e.visible&&!e.grabbing).map(t=>e.reachable(t));for(let[t,i]of e.blocks){let{look:e}=i,a=uD(i.x,i.y),{mesh:o,label:s}=this.blocks.get(t)??this.addBlock(t,e,a);if(s){let t=_4(e.label,e.number,e.tone===`right`);s.material.map!==t&&(s.material.map=t,s.material.needsUpdate=!0)}i.held||i.slot||i.flying||this.calm||(a.y+=Math.sin(n/700+a.x)*.1),a.z=i.held||i.flying?.1:-.8+(e.charge??0)*1.2,o.position.lerp(a,i.held||i.flying?.6:.18),i.flying&&!this.calm?o.rotation.z-=Math.sign(i.flying.speed.x||1)*.16:o.rotation.z=o.rotation.z%(Math.PI*2)*.82;let c=!s&&!i.slot;o.rotation.y+=((c?.5:0)-o.rotation.y)*.1,o.rotation.x+=((c?.35:0)-o.rotation.x)*.1;let l=(r.includes(t)?1.1:e.tone===`wrong`?.86:1)+(e.charge??0)*.16;o.scale.setScalar(o.scale.x+(l-o.scale.x)*.2);let u=bD[e.tone??`plain`];o.material.color.lerp(u,.2),o.material.emissive.lerp(u,.2),o.material.emissiveIntensity=(r.includes(t)?.4:e.tone===`right`?.45:.12)+(e.charge??0)*.4}}addBlock(e,t,n){let r=new G(t.label?this.slab:this.cube,new cp({color:sD,emissive:sD,roughness:.35}));r.castShadow=!0,r.position.copy(n).setZ(-.8),r.scale.setScalar(.01);let i=null;t.label&&(i=new G(this.labelShape,new fc({transparent:!0,toneMapped:!1})),i.position.z=.29,r.add(i)),this.scene.add(r);let a={mesh:r,label:i};return this.blocks.set(e,a),a}tileAt=(e,t)=>{let n=this.canvas.getBoundingClientRect(),r=new V((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),i=new ph;return i.setFromCamera(r,this.camera),this.screen.tileOn(i)};toStage=(e,t)=>{let n=this.canvas.getBoundingClientRect(),r=new H((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2,.5).unproject(this.camera).sub(this.camera.position),i=this.camera.position.clone().addScaledVector(r,-this.camera.position.z/r.z),a=e=>Math.min(1,Math.max(0,e));return{x:a(i.x/16+.5),y:a(.5-i.y/9)}};resize(){let{clientWidth:e,clientHeight:t}=this.canvas;if(!e||!t)return;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;let n=Math.tan(nr.degToRad(this.camera.fov/2));this.camera.position.set(0,.6,Math.max(5.58/n,8.64/(n*this.camera.aspect))),this.camera.lookAt(0,.1,0),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.measure()}},CD=4,wD=class{step=`colours`;found=new Set;see(e,t){let n=t=>e.some(e=>e.type===t&&(e.type!==`drop`||e.slot!==null));if(this.step===`colours`){for(let t of e)t.type===`choose`&&this.found.add(t.id);this.found.size===CD&&(this.step=`slam`)}else this.step===`slam`&&n(`press`)?this.step=`grab`:this.step===`grab`&&n(`drop`)?this.step=`sign`:this.step===`sign`&&t&&(this.step=`done`)}skip(){this.step=`done`}},TD=8,ED=`geography`,eO=1500,tO=500,Y=e=>document.querySelector(e);Y(`#ui`).innerHTML=`
  <section class="welcome">
    <h1><span>Study</span><span>Slam</span></h1>
    <p class="tagline" data-t="tagline"></p>
    <p class="problem" role="alert" hidden></p>
    <div class="start">
      <button class="go" id="play"><b data-t="play"></b><span data-t="quizFlags"></span></button>
      <button class="go" id="playUnit"><b data-t="playUnit"></b><span data-t="playUnitHow"></span></button>
    </div>
  </section>
  <section class="welcome setup" hidden>
    <h2 data-t="chooseInput"></h2>
    <div class="playing"><span class="which"></span></div>
    <p class="problem" role="alert" hidden></p>
    <div class="actions">
      <button class="button" id="camera" data-t="useCamera"></button>
      <button class="button" id="phone" data-t="usePhone"></button>
      <button class="button quiet" id="mouse" data-t="useMouse"></button>
    </div>
    <p class="light" data-t="goodLight"></p>
    <p class="safe" data-t="cameraWhy"></p>
    <div class="actions">
      <button class="button quiet" id="friends" data-t="inviteFriend"></button>
      <button class="button quiet" id="setupBack" data-t="back"></button>
    </div>
  </section>
  <section class="welcome phone" hidden>
    <h2 data-t="phoneTitlePc"></h2>
    <div class="scan">
      <canvas id="qr" role="img"></canvas>
      <ol><li data-t="phoneStep1"></li><li data-t="phoneStep2"></li><li data-t="phoneStep3"></li></ol>
    </div>
    <p class="waiting" aria-live="polite"></p>
    <p class="light" data-t="goodLight"></p>
    <p class="safe" data-t="phoneSafe"></p>
    <div class="actions"><button class="button quiet" id="phoneBack" data-t="back"></button></div>
  </section>
  <section class="welcome friends" hidden>
    <h2 data-t="friends"></h2>
    <p data-t="friendsHow"></p>
    <p class="problem" role="alert" hidden></p>
    <form id="naming">
      <label for="name" data-t="yourName"></label>
      <input id="name" maxlength="14" autocomplete="off" spellcheck="false" />
      <button class="button" id="create" data-t="createRoom"></button>
    </form>
    <form id="joining">
      <label for="code" data-t="roomCode"></label>
      <input id="code" maxlength="9" autocomplete="off" spellcheck="false" />
      <button class="button" id="join" data-t="joinRoom"></button>
    </form>
    <p class="safe" data-t="friendsSafe"></p>
    <div class="actions"><button class="button quiet" id="back" data-t="back"></button></div>
  </section>
  <section class="welcome room" hidden>
    <h2><span data-t="yourRoom"></span> <span class="code"></span></h2>
    <button class="button" id="copy" data-t="copyLink"></button>
    <p class="problem" role="alert" hidden></p>
    <ul class="people"></ul>
    <div class="playing"><span class="which"></span><button class="button quiet" id="roomQuiz" data-t="changeQuiz"></button></div>
    <p class="waiting" aria-live="polite"></p>
    <div class="actions choosing">
      <p class="light" data-t="goodLight"></p>
      <button class="button" id="roomCamera" data-t="useCamera"></button>
      <button class="button" id="roomPhone" data-t="usePhone"></button>
      <button class="button quiet" id="roomMouse" data-t="useMouse"></button>
    </div>
    <div class="actions">
      <button class="button" id="startRoom" data-t="startRoom"></button>
      <button class="button quiet" id="practise" data-t="practiseFirst"></button>
      <button class="button quiet" id="leaveRoom" data-t="leaveRoom"></button>
    </div>
  </section>
  <section class="welcome study" hidden></section>
  <section class="character" hidden>
    <h2 data-t="character"></h2>
    <p class="how" data-t="characterHow"></p>
    <div class="rows"></div>
    <div class="actions">
      <button class="button" id="ready" data-t="ready"></button>
      <button class="button quiet" id="surprise" data-t="surprise"></button>
    </div>
  </section>
  <ul class="scores" hidden></ul>
  <section class="prompt" aria-live="polite" hidden>
    <p class="kicker"></p><h2></h2><p class="detail"></p>
    <div class="clock" aria-hidden="true"><i></i></div>
  </section>
  <aside class="corner" hidden><div class="picture"></div><span class="hint"></span></aside>
  <div class="next">
    <button class="button quiet" id="switch" data-t="useMouse"></button>
    <button class="button" id="skip" data-t="skipWarmUp"></button>
    <button class="button quiet" id="leave" data-t="leaveMatch"></button>
    <button class="button quiet" id="test" data-t="startTest"></button>
    <div class="mine">
      <div class="always">
        <button class="button quiet lang" data-t="language"></button>
        <button class="button quiet" id="music"></button>
      </div>
      <button class="button quiet" id="dress" data-t="changeCharacter"></button>
    </div>
  </div>
  <section class="result" id="end" hidden><div>
    <h2></h2>
    <ul class="final"></ul>
    <h3></h3>
    <ol class="review" tabindex="0"></ol>
    <div class="actions"><button class="button" id="rematch" data-t="rematch"></button><button class="button quiet" id="toRoom" data-t="toRoom"></button><span class="again"></span></div>
  </div></section>
  <section class="result" id="tested" hidden><div>
    <h2></h2>
    <dl>
      <dt data-t="slams"></dt><dd id="r-slams"></dd>
      <dt data-t="grabs"></dt><dd id="r-grabs"></dd>
      <dt data-t="accidents"></dt><dd id="r-accidents"></dd>
      <dt data-t="reaction"></dt><dd id="r-reaction"></dd>
      <dt data-t="speed"></dt><dd id="r-speed"></dd>
    </dl>
    <div class="actions">
      <button class="button" id="again" data-t="again"></button>
      <button class="button quiet" id="practice" data-t="practice"></button>
    </div>
  </div></section>`;var nO=new URLSearchParams(location.search).has(`handtest`),rO=[`welcome`,`setup`,`friends`,`room`,`phone`,`study`],X=`welcome`,Z=navigator.language.startsWith(`es`)?`es`:`en`,iO=null,aO=null,oO=new i6,sO=new nb,cO=[p2,p2],lO=null,uO=null,Q=null,dO=0,fO=null,pO=-1,mO=0,hO=new i6;hO.slots=[];var gO=new wD,_O=new fS,$=null,vO=``,yO=()=>{},bO=!1,xO=!0,SO=``,CO=null,wO=!1,TO=function(e){let t;try{e??=localStorage;let n=e.getItem(f6);if(n===null)return{...d6,face:u6.face[Math.floor(Math.random()*u6.face.length)]};t=JSON.parse(n)}catch{}return p6(t)}(),EO=new Map,ek=function(e,t,n){e.innerHTML=`
  <div class="shelf">
    <h2 class="which"></h2>
    <div class="quizzes" role="radiogroup"></div>
    <div class="actions">
      <button class="button" id="quizDone" data-t="ready"></button>
      <button class="button quiet" id="quizNew" data-t="quizNew"></button>
      <button class="button quiet" id="shelfBack" data-t="back"></button>
    </div>
  </div>
  <div class="add" hidden>
    <h2 data-t="quizNew"></h2>
    <button type="button" class="drop" id="quizFile"><b data-t="quizFile"></b><span data-t="quizFileHow"></span></button>
    <input type="file" id="quizPick" multiple hidden />
    <p class="book" aria-live="polite"></p>
    <div class="range" hidden>
      <label><span data-t="quizFrom"></span> <select id="quizFrom"></select></label>
      <label><span data-t="quizTo"></span> <select id="quizTo"></select></label>
    </div>
    <label for="quizText" data-t="quizPaste"></label>
    <textarea id="quizText" rows="5" spellcheck="false"></textarea>
    <p class="wrong" role="alert"></p>
    <div class="actions">
      <button class="button" id="quizMake" data-t="quizMake"></button>
      <button class="button quiet" id="quizWrite" data-t="quizWrite"></button>
      <button class="button quiet" id="quizBack" data-t="back"></button>
    </div>
    <p class="safe" data-t="quizSafe"></p>
    <details class="chat">
      <summary data-t="chatTitle"></summary>
      <p data-t="chatHow"></p>
      <button class="button quiet" id="chatCopy" data-t="chatCopy"></button>
      <label for="chatReply" data-t="chatReply"></label>
      <textarea id="chatReply" rows="4" spellcheck="false"></textarea>
      <button class="button quiet" id="chatUse" data-t="chatUse"></button>
    </details>
  </div>
  <div class="check" hidden>
    <h2 data-t="checkTitle"></h2>
    <p data-t="checkHow"></p>
    <label for="quizName" data-t="quizName"></label>
    <input id="quizName" maxlength="40" autocomplete="off" spellcheck="false" />
    <p class="count"></p>
    <ol class="drafts"></ol>
    <p class="wrong" role="alert"></p>
    <div class="actions">
      <button class="button" id="checkDone" data-t="checkDone"></button>
      <button class="button quiet" id="checkAdd" data-t="checkAdd"></button>
      <button class="button quiet" id="checkDrop" data-t="checkDrop"></button>
    </div>
  </div>`;let r=t=>e.querySelector(t),[i,a,o,s,c,l]=[r(`#quizText`),r(`#chatReply`),r(`#quizName`),r(`#quizPick`),r(`#quizFrom`),r(`#quizTo`)],u=`en`,d=`shelf`,f=function(e){try{e??=localStorage;let t=JSON.parse(e.getItem(E9)??`[]`);return Array.isArray(t)?t.map(tS).filter(e=>e!==null):[]}catch{return[]}}(),p=function(e,t){try{t??=localStorage;let n=t.getItem(eS)??``;return e.some(e=>e.id===n)?n:``}catch{return``}}(f),m=null,h=null,g=null,_=!1,v=0,y=0;s.accept=`.pdf,.epub,.docx,.pptx,.odt,.txt,.md,.csv,.tsv,.html,.htm,image/*`;let b=(e,t={})=>K(e,u).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``));function x(t=d,n=null){t!==d&&(e.scrollTop=0),d=t,g=n;for(let e of[`shelf`,`add`,`check`])r(`.${e}`).hidden=e!==d;d===`shelf`&&C(),d===`check`&&(r(`.drafts`).replaceChildren(...h.drafts.map(N)),M()),e.querySelectorAll(`.wrong`).forEach(e=>e.textContent=g?b(g,{fewest:4,count:v}):``),g&&r(`.${d} .wrong`)?.scrollIntoView({block:`nearest`})}function S(e){p=e,nS(e)}function C(){let t=(t,n,r,i)=>{let a=rS(`div`,`quiz`),o=rS(`button`,`choose`);if(o.setAttribute(`role`,`radio`),o.ariaChecked=String(p===t),o.append(rS(`b`,``,n),rS(`span`,``,r)),o.onclick=()=>{S(t),C(),e.querySelector(`[aria-checked=true]`)?.focus()},a.append(o),i){let e=rS(`button`,`button quiet`,K(`quizEdit`,u));e.ariaLabel=`${K(`quizEdit`,u)}: ${n}`,e.onclick=()=>j(structuredClone(i)),a.append(e)}return a},n=K(_?`quizTitle`:`chooseUnit`,u);r(`.shelf .which`).textContent=r(`.quizzes`).ariaLabel=n,r(`#quizDone`).hidden=!_&&!p,r(`.quizzes`).replaceChildren(..._?[t(``,K(`quizFlags`,u),K(`quizFlagsAbout`,u))]:[],...f.map(e=>t(e.id,e.name,b(`quizCount`,{count:e.drafts.length}),e)))}r(`#quizDone`).onclick=t,r(`#shelfBack`).onclick=n;let w=()=>{m=null,i.value=a.value=s.value=``,r(`.book`).textContent=``,r(`.range`).hidden=!0,x(`add`)};async function T(e){if(!e.length)return;let t=++y;m=null,r(`.range`).hidden=!0,x(`add`);let n=e=>t===y&&(r(`.book`).textContent=b(`quizReading`,{percent:Math.round(e*100)}));n(0);try{let r=await c9(e,u,n);if(t!==y)return;m=r,E()}catch(e){if(t!==y)return;r(`.book`).textContent=``,e instanceof s9||console.warn(`Could not read the file:`,e),x(d,e instanceof s9?e.why:`badFile`)}s.value=``}function E(){let{parts:e}=m,t=e.every(e=>/^\d+$/.test(e.name));for(let[t,n]of[[c,0],[l,e.length-1]])t.replaceChildren(...e.map((e,t)=>new Option(e.name,String(t)))),t.selectedIndex=n;r(`.range`).hidden=e.length<2,r(`.range`).dataset.pages=String(t),D()}function D(){m&&(r(`.book`).textContent=b(m.parts.length>1?`quizReadParts`:`quizRead`,{name:m.name}))}r(`#quizNew`).onclick=w,r(`#quizBack`).onclick=()=>f.length||_?x(`shelf`):n(),c.onchange=()=>l.selectedIndex=Math.max(l.selectedIndex,c.selectedIndex),l.onchange=()=>c.selectedIndex=Math.min(l.selectedIndex,c.selectedIndex);let O=()=>[...m?.parts.slice(c.selectedIndex,l.selectedIndex+1).map(e=>e.text)??[],d9(i.value)].join(`

`).trim();r(`#quizFile`).onclick=()=>s.click(),s.onchange=()=>void T([...s.files]);for(let t of[`dragover`,`drop`])addEventListener(t,n=>{n.dataTransfer?.types.includes(`Files`)&&(n.preventDefault(),t===`drop`&&e.offsetParent!==null&&d!==`check`&&T([...n.dataTransfer.files]))});let k=e=>({id:crypto.randomUUID?.()??`q${Date.now()}`,name:(m?.name||d9(i.value).split(`
`)[0]||K(`quizMine`,u)).slice(0,40).trim(),drafts:e});r(`#quizMake`).onclick=()=>{let e=O();if(!e)return x(`add`,`needText`);let t=r(`#quizMake`);t.disabled=!0,t.textContent=K(`quizMaking`,u),setTimeout(()=>{try{let t=y5(e).map(_5).filter(e=>e!==null);if(!t.length)return x(`add`,`noQuestions`);j(k(t),t.length<4?`fewQuestions`:null)}finally{t.disabled=!1,t.textContent=K(`quizMake`,u)}},60)},r(`#quizWrite`).onclick=()=>j(k([A()])),r(`#chatCopy`).onclick=async()=>{let e=O();if(!e)return x(`add`,`needText`);let t=function(e,t){return(t===`es`?`Escribe 15 preguntas de concurso para un estudiante sobre el texto de abajo, en el mismo idioma que el texto.
Que comprueben si se entiende, no detalles mínimos. Usa solo lo que dice el texto. Las respuestas malas deben ser creíbles pero claramente falsas.
Una pregunta tiene como mucho 110 caracteres, una respuesta 32 y un porqué 130.
Responde solo con bloques como este, con estas mismas palabras en mayúsculas y una línea vacía entre bloques:

Q: ¿Qué toman las plantas del aire para fabricar su alimento?
RIGHT: Dióxido de carbono
WRONG: Oxígeno
WRONG: Nitrógeno
WRONG: Helio
WHY: Las plantas convierten dióxido de carbono y agua en azúcar con la energía de la luz.

El texto:
`:`Write 15 quiz questions for a student about the text below, in the same language as the text.
Test understanding, not tiny details. Use only what the text says. Wrong answers must be believable but clearly wrong.
A question has at most 110 characters, an answer at most 32, a reason at most 130.
Reply with nothing but blocks like this one, with these exact words in capitals and an empty line between blocks:

Q: What do plants take in from the air to make food?
RIGHT: Carbon dioxide
WRONG: Oxygen
WRONG: Nitrogen
WRONG: Helium
WHY: Plants turn carbon dioxide and water into sugar with the energy of light.

The text:
`)+function(e,t){return e.length<=t?e:Array.from({length:8},(t,n)=>e.substr(Math.floor(n*(e.length-3e3)/7),3e3)).join(`
[…]
`)}(e,24e3)}(e,u);try{await navigator.clipboard.writeText(t),r(`#chatCopy`).textContent=K(`chatCopied`,u)}catch{a.value=t,a.select()}},r(`#chatUse`).onclick=()=>{let e=function(e){let t=[];for(let n of e.split(/\r?\n/)){let e=n.replace(/\*\*|__|`/g,``).match(/^[\s>#*•\-\d.)]*(Q|RIGHT|WRONG|WHY)\s*\d*\s*[:：]\s*(.+)$/i);if(!e)continue;let[,r,i]=e,a=t[t.length-1];/^q$/i.test(r)?t.push({ask:i,right:``,wrong:[],why:``}):a&&(/right/i.test(r)?a.right=i:/wrong/i.test(r)?a.wrong.push(i):a.why=i)}return t.map(({ask:e,right:t,wrong:n,why:r})=>_5({ask:e,answers:[t,...n],why:r})).filter(e=>e!==null)}(a.value);if(!e.length)return x(`add`,`badReply`);j(k(e),e.length<4?`fewQuestions`:null)};let A=()=>({ask:``,answers:[``,``,``,``],why:``});function j(e,t=null){h=e,o.value=e.name,v=e.drafts.length,x(`check`,t),e.drafts[0]?.ask||r(`.drafts details`)?.setAttribute(`open`,``)}let M=()=>r(`.count`).textContent=b(`quizCount`,{count:h.drafts.filter(_5).length});function N(e){let t=rS(`li`),n=rS(`details`),[r,i,a]=[rS(`summary`),rS(`span`),rS(`b`)],o=()=>{i.textContent=e.ask||K(`checkBlank`,u),a.textContent=e.sort?e.answers.join(` < `):e.answers[0],t.classList.toggle(`bad`,!_5(e))};r.append(i,a);let s=(e,t,n,r,i=!1)=>{let a=rS(`label`,``,e),s=rS(i?`textarea`:`input`);return s.value=t,s.maxLength=n,s.oninput=()=>{r(s.value),o(),M()},a.append(s),a},c=rS(`button`,`button quiet`,K(`checkRemove`,u));return c.onclick=()=>{h.drafts.splice(h.drafts.indexOf(e),1);let n=t.nextElementSibling??t.previousElementSibling;t.remove(),n?.querySelector(`summary`)?.focus(),M()},n.append(r,s(K(`checkAsk`,u),e.ask,h5.ask,t=>e.ask=t,!0),...e.answers.map((t,n)=>s(e.sort?`${n+1}`:K(n?`checkWrong`:`checkRight`,u),t,h5.answer,t=>e.answers[n]=t)),s(K(`checkWhy`,u),e.why,h5.why,t=>e.why=t,!0),c),o(),t.append(n),t}o.oninput=()=>h.name=o.value,r(`#checkAdd`).onclick=()=>{h.drafts.push(A());let e=N(h.drafts[h.drafts.length-1]);r(`.drafts`).append(e),e.querySelector(`details`).open=!0,e.querySelector(`textarea`).focus()};let ee=(e,t)=>(f=e,p=t,nS(t),function(e,t){try{return(t??=localStorage).setItem(E9,JSON.stringify(e)),!0}catch{return!1}}(e));return r(`#checkDone`).onclick=()=>{let e=h.drafts.map(_5).filter(e=>e!==null);if((v=e.length)<4)return x(`check`,`fewQuestions`);if(h.drafts.some(e=>!_5(e)&&(e.ask+e.answers.join(``)).trim())){x(`check`,`badQuestion`);let e=r(`.drafts .bad details`);return e.open=!0,e.scrollIntoView({block:`nearest`})}let n={id:h.id,name:h.name.trim()||K(`quizMine`,u),drafts:e},i=f.some(e=>e.id===n.id),a=ee(i?f.map(e=>e.id===n.id?n:e):[...f,n],n.id);if(x(`shelf`),a&&!i)return t();a||r(`.quizzes`).append(rS(`p`,`wrong`,K(`notKept`,u)))},r(`#checkDrop`).onclick=()=>{let{id:e}=h,t=f.some(t=>t.id===e);(!t||confirm(b(`checkSure`,{name:h.name})))&&(t&&ee(f.filter(t=>t.id!==e),p===e?``:p),f.length||_?x(`shelf`):w())},{get quiz(){return f.find(e=>e.id===p)??null},open(e){_=e,!e&&!p&&f.length&&S(f[f.length-1].id),f.length||e?x(`shelf`):w()},choose:S,setLang(e){u=e,D(),x(d,g)}}}(Y(`.study`),()=>{$ instanceof gx&&($.quiz=tk()),$?aA():fk(`setup`)},()=>$?aA():fk(`welcome`)),tk=()=>ek.quiz?.name??``,nk=()=>ek.quiz?`mine:${ek.quiz.id}`:ED,rk=()=>ek.quiz?function(e,t){return e.map(({ask:e,answers:n,why:r,sort:i})=>{let a={kind:i?`sort`:`pick`,text:v5(e),answers:n.map(v5)};return{id:`${t}:${e}`,...a,why:v5(r),next:a}})}(ek.quiz.drafts,ek.quiz.id):s5,ik=ED,ak=new l6(Y(`.picture`)),ok=[[.18,.5],[.3,.25],[.5,.3],[.2,.72],[.38,.5]],sk=function(e,t,n,r){let i=t,a=`en`,o=e.querySelector(`.rows`),s=e=>{i=e,n(i),c()};function c(){let e=function(e){let t=e=>u6[e].map(e=>({value:e,name:`wear_${e}`}));return[{title:`chooseFace`,part:`face`,options:t(`face`)},{title:`chooseHat`,part:`hat`,options:t(`hat`)},{title:`chooseHand`,part:`hand`,options:t(`hand`)},...e.hand===`glove`?[{title:`chooseColour`,part:`glove`,options:u6.glove.map(({name:e,color:t},n)=>({value:n,color:t,name:`glove_${e}`}))}]:[],{title:`chooseClothes`,part:`clothes`,options:t(`clothes`)},{title:`chooseObject`,part:`object`,options:t(`object`)}]}(i),t=a+e.map(e=>e.part).join();if(o.dataset.kind!==t){let n=o.contains(document.activeElement)?[...o.querySelectorAll(`button`)].indexOf(document.activeElement):-1;o.dataset.kind=t,o.replaceChildren(...e.map(l)),n>=0&&o.querySelectorAll(`button`)[n]?.focus()}for(let e of o.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(String(i[e.dataset.part])===e.dataset.value))}function l({title:e,part:t,options:n}){let r=document.createElement(`div`);r.className=`row`,r.role=`group`,r.ariaLabel=K(e,a);let o=document.createElement(`h3`);o.textContent=K(e,a);let c=document.createElement(`div`);return c.className=`choices`,c.append(...n.map(({value:e,name:n,color:r})=>{let o=document.createElement(`button`);return o.className=r===void 0?`choice`:`choice swatch`,o.dataset.part=t,o.dataset.value=String(e),r===void 0?o.textContent=K(n,a):(o.style.setProperty(`--colour`,(e=>`#`+e.toString(16).padStart(6,`0`))(r)),o.ariaLabel=o.title=K(n,a)),o.onclick=n=>{n.detail&&o.blur(),s({...i,[t]:e})},o})),r.append(o,c),r}return e.querySelector(`#surprise`).onclick=()=>s(m6(i)),e.querySelector(`#ready`).onclick=r,{setLang(e){a=e,c()}}}(Y(`.character`),TO,e=>{TO=e,uk.wear(TO),function(e,t){try{(t??=localStorage).setItem(f6,JSON.stringify(e))}catch{}}(TO)},()=>fk(`welcome`));function ck(){document.documentElement.lang=Z,document.querySelectorAll(`[data-t]`).forEach(e=>e.textContent=K(e.dataset.t,Z)),document.querySelectorAll(`.problem`).forEach(e=>{e.hidden=!iO,e.textContent=iO&&K(iO,Z)}),vk(),aO&&(Y(`#camera`).textContent=Y(`#roomCamera`).textContent=K(`loading`,Z)),Q&&(Q.lang=Z),sk.setLang(Z),ek.setLang(Z),Y(`#music`).textContent=K(_O.on?`musicOn`:`musicOff`,Z),X===`end`&&Q&&CA(),lk(),cA(),mA()}function lk(){let e=($?$.quiz:tk())||K(`quizFlags`,Z);document.querySelectorAll(`.playing .which`).forEach(t=>t.textContent=K(`playing`,Z).replace(`{quiz}`,()=>e)),Y(`#roomQuiz`).hidden=!$?.host}ck(),fk(`welcome`);var uk=function(){try{return new SD(Y(`#stage`))}catch(e){throw iO=`noGraphics`,Y(`.start`).hidden=!0,ck(),e}}();uk.wear(TO),document.fonts.load(`400 100px "Bowlby One"`,`0123456789/%€.,`).catch(()=>[]).then(()=>uk.invite([])),async function(e){await Promise.allSettled(e.map(async e=>{let t=await f5[`/node_modules/flag-icons/flags/4x3/${e}.svg`](),n=new Image;n.src=URL.createObjectURL(new Blob([t.replace(`<svg `,`<svg width="640" height="480" `)],{type:`image/svg+xml`})),await n.decode(),p5.set(e,n)}))}(c5),Y(`.lang`).onclick=()=>{Z=Z===`en`?`es`:`en`,ck(),dk()},Y(`#music`).onclick=()=>{_O.toggle(),ck(),dk()};for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>_O.wake(),{once:!0});function dk(){document.activeElement?.blur()}function fk(e){X=e;let t=(t,...n)=>Y(t).hidden=!n.includes(e);t(`.welcome`,`welcome`),t(`.setup`,`setup`),t(`.friends`,`friends`),t(`.room`,`room`),t(`.phone`,`phone`),t(`.study`,`study`),t(`.character`,`character`),t(`#dress`,`welcome`),t(`.prompt`,`warmUp`,`lobby`,`match`,`handTest`),t(`.scores`,`match`);let n={character:`.character .actions`,end:`#end .actions`,tested:`#tested .actions`};n[e]?Y(n[e]).append(Y(`.always`)):Y(`.mine`).prepend(Y(`.always`)),t(`#skip`,`warmUp`),Y(`#skip`).dataset.t=$?`toRoom`:`skipWarmUp`,Y(`#skip`).textContent=K($?`toRoom`:`skipWarmUp`,Z),t(`#leave`,`match`,`handTest`),t(`#end`,`end`),t(`#tested`,`tested`),Y(`#switch`).hidden=e!==`warmUp`&&e!==`lobby`,Y(`#switch`).dataset.t=lO?`useMouse`:`useCamera`,Y(`#switch`).textContent=K(lO?`useMouse`:`useCamera`,Z),Y(`#test`).hidden=!nO||e!==`warmUp`&&e!==`lobby`,Y(`.corner`).hidden=!lO||rO.includes(e),e===`setup`&&_k(),Y(`#friends`).hidden=Y(`#setupBack`).hidden=Q!==null,_O.quiet(e===`match`),$?.setReady(Tk()&&[`room`,`match`,`end`].includes(e)),lk(),cA(),dk()}function pk(e=mO++){let[t,n]=ok[e%ok.length];oO.placeBlock(`block`,t,n)}function mk(){oO.clear(),oO.locked=!1,oO.pads=[],oO.slots=[{id:`ring`,...m3}]}function hk(){iO=null,ck(),Q?fk(`match`):$?aA():yk()}Y(`#dress`).onclick=()=>fk(`character`),Y(`#play`).onclick=()=>{ek.choose(``),fk(`setup`)},Y(`#playUnit`).onclick=()=>{ek.open(!1),fk(`study`)},Y(`#roomQuiz`).onclick=()=>{ek.open(!0),fk(`study`)},Y(`#setupBack`).onclick=gk;function gk(){iO=Q=null,fk(`welcome`),ck()}async function _k(){try{xO=(await navigator.mediaDevices.enumerateDevices()).some(e=>e.kind===`videoinput`)}catch{xO=!0}vk()}function vk(){let e=lO!==null;for(let[t,n]of[[`#camera`,`#phone`],[`#roomCamera`,`#roomPhone`]])Y(t).hidden=!xO&&!e,Y(n).hidden=e,Y(n).classList.toggle(`quiet`,xO),Y(n).textContent=K(xO?`noCamera`:`usePhone`,Z),aO||(Y(t).textContent=K(e?`playCamera`:`useCamera`,Z))}function yk(){Q=fO=null,mk(),bk()}function bk(){oO.clear(),oO.pads=gO.step===`grab`||gO.step===`sign`?[]:r6(4),gO.step===`grab`&&pk(),fk(gO.step===`done`?`lobby`:`warmUp`)}function xk(){if($)return sA();mk(),wO=!1,ik=nk(),Q=new v8(oO,_8(l5(rk(),TD),i8(ik))),Q.lang=Z,Q.start(_A()),fk(`match`)}var Sk=()=>!wk()||($?.host??!1);function Ck(e){wk()||function(e,t,n){try{(n??=localStorage).setItem(r8(e),JSON.stringify({...i8(e,n),...t}))}catch{}}(ik,Q.match.records(Q.me)),dO=e,fk(`end`),CA()}Y(`#skip`).onclick=()=>{gO.skip(),$?aA():xk()},Y(`#rematch`).onclick=xk,Y(`#practice`).onclick=yk,Y(`#leave`).onclick=()=>wk()?oA():X===`handTest`?yk():gk();var wk=()=>Q!==null&&!Q.match.players.some(e=>e.ghost),Tk=()=>lO!==null||uO!==null;function Ek(e,t=`friends`){iO=e,fk(t),ck()}var eA=null;function tA({match:e,away:t}){let{view:n,players:r}=e;n.askedTo!==eA&&r.some(e=>e.ghost&&e.id===n.askedTo)&&n.phase===`answer`&&uk.did(n.askedTo,{hands:[p2,p2],hits:[0],pads:0,chosen:0,blocks:[]},performance.now()),eA=n.askedTo;let i=n.phase===`reveal`||n.phase===`checked`,a=Math.max(...r.map(e=>n.scores[e.id]));for(let{id:e}of r){let r=t.has(e)?`sad`:n.phase===`end`?n.scores[e]===a?`happy`:`calm`:i&&n.by===e?n.outcome===`right`?`happy`:`sad`:n.askedTo===e?`thinking`:`calm`;uk.feel(e,r,n.askedTo??(i?n.by:null))}}function nA(e,t){let n={hands:e,hits:t,pads:oO.pads.length,chosen:oO.pads.find(e=>e.chosen)?.number??0,blocks:oO.locked?[]:[...oO.blocks.values()]};uk.did(Q?.me??`me`,n,performance.now()),X===`match`&&wk()&&$?.show(n)}var rA={seen:(e,t)=>{uk.did(e,t,performance.now()),Q&&wk()&&Q.watch(e,t.blocks)},changed:()=>{if(Q&&wk()&&$){let e=$.members.filter(e=>e.here).map(e=>e.id);Q.away=new Set(Q.match.players.map(e=>e.id).filter(t=>!e.includes(t)))}for(let e of $?.members??[])EO.set(e.id,e.look);cA(),X===`end`&&CA()},started:(e,t)=>{mk(),wO=!1,Q=new v8(oO,{match:e,me:t}),Q.lang=Z,Q.start(_A()),fk(Tk()?`match`:`room`)},lost:e=>{yO(),$=null,Q&&wk()&&X===`match`?wO=!0:X===`end`?(wO=!0,CA()):(Q=null,Ek(e))}};async function iA(e){let t=hx(Y(`#name`).value);if(!bO){if(!t)return Ek(`needName`),Y(`#name`).focus();try{localStorage.setItem(`study-slam:name`,t)}catch{}bO=!0,iO=null,ck();try{await e(t),Q=null,aA()}catch(e){Ek(e instanceof c?e.why:`noConnection`)}finally{bO=!1,ck()}}}function aA(){mk(),oO.pads=[],fk(`room`)}function oA(){$?.leave(),yO(),iO=$=null,fk(`friends`),Q=null,ck()}function sA(){$ instanceof gx&&($.canStart?$.start(l5(rk(),TD)):aA())}Y(`#naming`).onsubmit=e=>{if(e.preventDefault(),Y(`#create`).hidden)return Y(`#join`).click();iA(async e=>{let t=new gx(e,rA,_A,TO),n=await l(e=>t.accept(e));vO=n.code,yO=n.close,t.quiz=tk(),$=t})},Y(`#joining`).onsubmit=e=>{e.preventDefault();let t=o(Y(`#code`).value);iA(async e=>{if(!t)throw new c(`noRoom`);let n=await a(t);vO=t,yO=n.close,$=new _x(e,function(){try{let e=sessionStorage.getItem(`study-slam:player`)??crypto.randomUUID();return sessionStorage.setItem(`study-slam:player`,e),e}catch{return``}}(),n.link,rA,_A,TO)})},Y(`#friends`).onclick=()=>{Y(`#create`).hidden=!1,fk(`friends`)},Y(`#back`).onclick=()=>{iO=null,ck(),fk(`setup`)},Y(`#leaveRoom`).onclick=oA,Y(`#startRoom`).onclick=sA,Y(`#toRoom`).onclick=()=>{if(!wk())return gk();Q=null,$?aA():oA()},Y(`#practise`).onclick=yk,Y(`#roomCamera`).onclick=()=>Y(`#camera`).click(),Y(`#roomMouse`).onclick=()=>Y(`#mouse`).click(),Y(`#copy`).onclick=async()=>{let e=`${location.origin}${location.pathname}#${vO}`;try{await navigator.clipboard.writeText(e),Y(`#copy`).textContent=K(`copied`,Z)}catch{Y(`.room .waiting`).textContent=e}};function cA(){let e=(e,t)=>{Y(e).disabled=bO,Y(e).textContent=K(bO?`connecting`:t,Z)};e(`#create`,`createRoom`),e(`#join`,`joinRoom`),$&&(lk(),Y(`.room .code`).textContent=vO,Y(`.people`).replaceChildren(...$.members.map(({id:e,name:t,ready:n})=>{let r=document.createElement(`li`),[i,a]=[document.createElement(`span`),document.createElement(`span`)];return r.style.setProperty(`--player`,lA(e)),i.textContent=e===$.me?`${t} (${K(`you`,Z)})`:t,a.textContent=K(n?`roomReady`:`roomChoosing`,Z),r.append(i,a),r})),Y(`.choosing`).hidden=Tk(),Y(`#practise`).hidden=!Tk(),Y(`#startRoom`).hidden=!$.host||!Tk(),Y(`#startRoom`).disabled=!$.canStart,Y(`.room .waiting`).textContent=Tk()?$.members.length<2?K(`waitFriends`,Z):$.members.every(e=>e.ready)?$.host?``:K(`waitHost`,Z).replace(`{name}`,()=>$.members[0].name):K(`waitReady`,Z):K(`chooseInput`,Z))}var lA=e=>g8[$.members.findIndex(t=>t.id===e)%g8.length];setInterval(()=>$?.tick(),40),addEventListener(`pagehide`,()=>$?.leave());try{Y(`#name`).value=localStorage.getItem(`study-slam:name`)??``}catch{}function uA(){if(s(location.hash))return location.reload();let e=o(location.hash);!e||$||Q||(Y(`#code`).value=e,Y(`#create`).hidden=!0,fk(`friends`))}async function dA(e=null){let t=Y(`#camera`);t.disabled=!0,aO=`loading`,iO=null,ck();let{CameraInput:n}=await Tu(async()=>{let{CameraInput:e}=await import(`./camera-CfokfOB8.js`);return{CameraInput:e}},[],import.meta.url);if(!aO)return;let r=aO=new n(e?.stream);try{if(await r.start(e=>vA(sO.update(e),e.t),()=>hA(e?`phoneStopped`:`stopped`)),aO!==r)return;aO=null,lO=r;let{video:t}=lO;Y(`.picture`).prepend(t);let n=()=>Y(`.picture`).style.setProperty(`--shape`,String(t.videoWidth/t.videoHeight));n(),t.onresize=n,hk()}catch(t){if(aO!==r)return;aO=null,console.warn(`Camera did not start:`,t),hA(e?`phoneFailed`:yu(t))}finally{aO||(t.disabled=!1)}}uA(),addEventListener(`hashchange`,uA),Y(`#switch`).onclick=()=>{if(lO)return Y(`#mouse`).click();fk(`setup`),Y(`#camera`).click()},Y(`#mouse`).onclick=()=>{aO&&aO!==`loading`&&aO.stop(),aO=null,Y(`#camera`).disabled=!1,lO?.stop(),lO?.video.remove(),lO=null,pA(),uO??=new Eb(window,uk.toStage,uk.tileAt),hk()},Y(`#camera`).onclick=()=>lO?hk():void dA(),Y(`#phone`).onclick=Y(`#roomPhone`).onclick=async()=>{if(iO=null,ck(),fk(`phone`),SO)return mA();try{let{waitForPhone:e}=await Tu(async()=>{let{waitForPhone:e}=await import(`./phone-XzRRgC5Z.js`);return{waitForPhone:e}},__vite__mapDeps([2,3]),import.meta.url);SO=(await e(fA)).code,mA()}catch{X===`phone`&&hA(`noConnection`)}},Y(`#phoneBack`).onclick=()=>{aO&&aO!==`loading`&&aO.stop(),aO=null,Y(`#camera`).disabled=!1,pA(),$&&!Q?aA():fk(`setup`),ck()};function fA(e){if(X!==`phone`||CO)return e.close();CO=e,e.onClose=()=>{CO===e&&(CO=null,aO&&aO!==`loading`&&aO.stop(),lO?.stop(),aO=null,Y(`#camera`).disabled=!1,hA(`phoneStopped`))},dA(e)}function pA(){let e=CO;CO=null,e?.close()}function mA(){SO&&function(e,t){let n=ab(0,`M`);n.addData(t),n.make();let r=n.getModuleCount();e.width=e.height=r+8;let i=e.getContext(`2d`);i.fillStyle=`#fff`,i.fillRect(0,0,e.width,e.height),i.fillStyle=`#04101f`;for(let e=0;e<r;e++)for(let t=0;t<r;t++)n.isDark(e,t)&&i.fillRect(t+Cb,e+Cb,1,1)}(Y(`#qr`),u(location.origin+location.pathname,SO,Z)),Y(`#qr`).ariaLabel=K(`phoneTitlePc`,Z),Y(`#qr`).style.visibility=SO?`visible`:`hidden`;let e=[`localhost`,`127.0.0.1`].includes(location.hostname);Y(`.phone .waiting`).textContent=K(CO?`loading`:SO?e?`phoneLocal`:`phoneWaiting`:`connecting`,Z)}function hA(e){lO?.video.remove(),lO=null,pA(),fO=null,X===`end`&&(Q=null),$&&!Q?(iO=e,aA()):((cO=cO.map(e=>({...e,visible:!1,grabbing:!1,slam:null,sign:null}))).forEach((e,t)=>oO.update(e,t)),iO=e,fk(`setup`)),ck()}var gA=0,_A=()=>Math.max(gA,performance.now()-200);function vA(e,t){if(gA=t,cO=e,X===`character`||rO.includes(X))return;let n=e.flatMap((e,n)=>{let r=oO.update(e,n,t);return uk.react(r,e.slam!==null,performance.now(),n),r}),r=oO.fly(t);uk.react(r,!1,performance.now()),n.push(...r);let i=n.some(e=>e.type===`press`),a=ib(e);if(i&&(uk.buzzerUp||X===`warmUp`||X===`lobby`)&&_O.hit(`red`),(n.some(e=>e.type===`choose`)||oO.pads.some(e=>e.number===C8(a)))&&_O.hit(`colour`),X===`warmUp`||X===`lobby`){let e=oO.pads.find(e=>e.number===C8(a));e&&n.push({type:`choose`,id:e.id});for(let e of n)if(e.type===`choose`)for(let t of oO.pads)t.chosen=t.id===e.id}if((X===`warmUp`||X===`lobby`)&&nA(e,n.flatMap(e=>e.type===`press`?[0]:e.type===`choose`?[Number(e.id)]:[])),X===`warmUp`){let{step:e}=gO;gO.see(n,a?.name===`thumbsUp`&&a.ms>=tO),gO.step!==e&&gO.step!==`slam`&&bk()}else if(X===`lobby`)i&&($?aA():xk());else if(X===`match`){let r=n.flatMap(e=>e.type===`press`&&uk.buzzerUp?[0]:e.type===`choose`?[Number(e.id)]:[]),i=oO.pads.find(e=>e.number===C8(a));Q.update({sign:a},n,t),nA(e,i?[...r,i.number]:r),Q.match.view.phase===`end`&&Ck(t)}else if(X===`end`){let e=a?.name===`thumbsUp`&&a.ms>=tO&&(a.ms===1/0||t-a.ms>dO);(i||e)&&t-dO>eO&&Sk()&&xk()}fO?.update(t,n,e.some(e=>e.slam),e.some(e=>e.visible))}Y(`#test`).onclick=Y(`#again`).onclick=()=>{fO=new b6,pO=-1,mk(),fO.start(performance.now()),fk(`handTest`)};function yA(e,t){e.textContent!==t&&(e.textContent=t)}function bA({title:e,detail:t=``,kicker:n=``,mood:r=`plain`,time:i=null}){yA(Y(`.prompt .kicker`),n),yA(Y(`.prompt h2`),e),yA(Y(`.prompt .detail`),t),Y(`.prompt`).dataset.mood=r,Y(`.clock`).hidden=i===null,Y(`.clock`).classList.toggle(`low`,i!==null&&i<.3),i!==null&&(Y(`.clock i`).style.transform=`scaleX(${i})`)}var xA={colours:`findColours`,slam:`findRed`,grab:`grab`,sign:`sign`,done:`begin`};function SA(e,t){for(;e.children.length>t.length;)e.lastElementChild.remove();for(;e.children.length<t.length;){let t=document.createElement(`li`);t.append(document.createElement(`span`),document.createElement(`b`),document.createElement(`i`)),e.append(t)}t.forEach(({name:t,points:n,active:r,colour:i,away:a},o)=>{let s=e.children[o];s.style.setProperty(`--player`,i),s.classList.toggle(`away`,a),yA(s.children[0],a?`${t} (${K(`away`,Z)})`:t),yA(s.children[1],String(n)),s.classList.toggle(`active`,r)})}function CA(){let{scores:e}=Q.hud(Z),t=Math.max(...e.map(e=>e.points)),n=e.filter(e=>e.points===t),r=e[Q.match.players.findIndex(e=>e.id===Q.me)],i=n.length>1?`draw`:n[0]===r?`won`:`lost`,[a,o=``]=K(wk()?`${i}Friends`:i,Z).split(`{name}`),s=document.createElement(`span`);s.textContent=n[0].name,s.style.color=n[0].colour,Y(`#end h2`).replaceChildren(a,...i===`lost`&&wk()?[s]:[],o),SA(Y(`#end .final`),e.map(e=>({...e,active:i!==`draw`&&e===n[0]}))),Y(`#end h3`).hidden=wO&&!Q.match.missed(Q.me).length,Y(`#rematch`).hidden=!Sk(),Y(`#toRoom`).textContent=K($?`toRoom`:wk()?`back`:`playOther`,Z),yA(Y(`#end .again`),Sk()?K(`rematchHow`,Z):wO||!$?K(`hostGone`,Z):K(`waitHost`,Z).replace(`{name}`,()=>$.members[0]?.name??``));let c=Q.match.missed(Q.me);yA(Y(`#end h3`),K(c.length?`toReview`:`allRight`,Z)),Y(`#end .review`).hidden=!c.length,Y(`#end .review`).replaceChildren(...c.map(({main:e,why:t})=>{let n=document.createElement(`li`),[r,i,a]=[`span`,`b`,`p`].map(e=>document.createElement(e));return r.textContent=e.text[Z]+` `,i.textContent=e.right.map(t=>e.options.find(e=>e.id===t).label[Z]).join(`  <  `),a.textContent=t[Z],n.append(r,i,a),n}))}function wA(){requestAnimationFrame(wA);let e=performance.now();if(uO&&!lO&&vA([uO.state(),p2],e),lO){let e=cO.some(e=>e.visible),t=ib(cO);Y(`.corner`).classList.toggle(`lost`,!e);let n=e?t&&t.ms>150?K(`sign_${t.name}`,Z):``:K(`showHand`,Z);yA(Y(`.corner .hint`),n),Y(`.corner .hint`).hidden=!n}if(_O.hush(X===`match`&&Q.match.view.phase===`teach`),uk.buzzerUp=X===`match`?Q.buzzerUp:X!==`character`,uk.show=X===`character`?`dressing`:uk.buzzerUp&&!oO.pads.length?`normal`:`small`,uk.buzzerLit=X===`match`?Q.buzzerLit:X!==`handTest`||fO.view.step===`slams`&&fO.view.prompting,X===`warmUp`&&function(){let e=gO.step===`colours`?K(`pushHow`,Z):``;bA({title:K(xA[gO.step],Z),detail:lO?e:K(`mouseHelp_${gO.step}`,Z)})}(),X===`lobby`){let e=Object.keys(i8(nk())).length>0;bA({title:K($?`readyNow`:`begin`,Z),detail:$?``:e?K(`ghostYou`,Z):K(`beginHow`,Z).replace(`{quiz}`,()=>tk()||K(`quizFlags`,Z))})}let t=lO!==null&&(X===`warmUp`||X===`lobby`);if(document.body.classList.toggle(`big`,t),t&&(uk.buzzerUp=!1),lO&&X!==`handTest`){let e=X===`match`?Q.buzzerUp:t&&(X===`lobby`||oO.pads.length>0),n=X===`match`?uk.buzzerLit:X===`lobby`||gO.step===`slam`;ak.render(oO,cO,{red:e,redLit:n,found:X===`warmUp`?gO.found:void 0,practice:t})}Y(`.corner`).classList.toggle(`aside`,X===`match`),Y(`.prompt`).classList.toggle(`unseen`,X===`match`),uk.board=X===`match`?Q.hud(Z,!lO):null,X===`match`&&function(e){let t=e.hud(Z,!lO);bA(t),SA(Y(`.scores`),t.scores),document.body.style.setProperty(`--rows`,String(t.scores.length)),Y(`.scores`).classList.toggle(`small`,oO.slots.length>0||oO.blocks.size>0),tA(e)}(Q),fO&&function(e){let t=e.view;if(t.step===`done`){if(X===`tested`)return;Y(`#tested h2`).dataset.t=t.passed?`passed`:`failed`,ck(),Y(`#r-slams`).textContent=`${t.slams} / 20`,Y(`#r-grabs`).textContent=`${t.grabs} / 20`,Y(`#r-accidents`).textContent=String(t.accidents),Y(`#r-reaction`).textContent=`${t.reactionMs} ms`,Y(`#r-speed`).textContent=lO?`${Math.round(lO.speed.perSecond)} (${Math.round(lO.speed.workMs)} ms)`:`–`,fk(`tested`);return}t.step===`grabs`&&t.prompting&&pO!==t.round&&(pO=t.round,pk(t.round)),t.step===`calm`&&oO.blocks.size&&oO.removeBlock(`block`);let[n,r]={slams:[`testSlams`,`testSlamNow`],grabs:[`testGrabs`,`testGrabNow`],calm:[`testCalm`,`testCalmNow`]}[t.step],i=t.prompting?r:t.round===0?n:`wait`;bA({title:K(i,Z),detail:t.step===`calm`?`${t.secondsLeft} s`:`${t.round+1} / 20`,mood:t.prompting&&t.step===`slams`?`now`:`plain`})}(fO),uk.invite(function(){let e=(e,t=g8[0],n=`me`)=>({id:n,name:e,colour:t,look:TO}),t=K(`you`,Z);if(Q&&(X===`match`||X===`end`)){let{scores:t}=Q.hud(Z);return Q.match.players.map(({id:n,ghost:r},i)=>{let{name:a,colour:o}=t[i];return n===Q.me?e(a,o,n):{id:n,name:a,colour:o,look:r?`ghost`:EO.get(n)??d6}})}return $&&X===`room`?$.members.map((n,r)=>n.id===$.me?e(t,g8[r],n.id):{id:n.id,name:n.name,colour:g8[r],look:n.look}):[e(t)]}()),uk.me=Q?.me??`me`,uk.cast=X===`character`?`dressing`:rO.includes(X)?`aside`:`match`,uk.cast===`match`?t?uk.render(hO,[p2,p2],e):uk.render(oO,cO,e):(uk.did($?.me??`me`,{hands:function(e){let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:e/900,n=[0,1,2,3,4].map(e=>.16+.16*Math.sin(t-e*.5));return[{...p2,visible:!0,x:.88,y:.2,fingers:n},p2]}(e),hits:[],pads:0,chosen:0,blocks:[]},e),uk.buzzerUp=!1,uk.render(hO,[p2,p2],e)),X===`match`&&Q.match.players.forEach(({id:e},t)=>uk.renderFace(e,Y(`.scores`).children[t].children[2]))}wA();