(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=1e3,ts=1001,yl=1002,gu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,M=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,I=`srgb`,L=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t,n){return(1-n)*e+n*t}function an(e){return 2**Math.floor(Math.log2(e))}function on(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new H,dn=new ln,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new U,pn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:I,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=yt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new H,Tn=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ts,i=ts,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=nn(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x-=Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y-=Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gu,this.minFilter=gu,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gu,this.minFilter=gu,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new H,or=new ir,sr=new H(0,0,0),cr=new H(1,1,1),lr=new H,ur=new H,dr=new H,fr=new ir,pr=new ln,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new H,vr=new ln,yr=new ir,br=new H,xr=new H,Sr=new H,Cr=new ln,wr=new H(1,0,0),Tr=new H(0,1,0),Er=new H(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new mr,r=new ln,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new U}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new H(0,1,0);var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=ui[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return hn.workingToColorSpace(mi.copy(this),e),Math.round(B(mi.r*255,0,255))*65536+Math.round(B(mi.g*255,0,255))*256+Math.round(B(mi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=mt){hn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi),di.s===0&&(di.h=fi.h),fi.s===0&&(fi.h=di.h);let n=rn(di.h,fi.h,t),r=rn(di.s,fi.s,t),i=rn(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new W;W.NAMES=ui;var hi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new H,vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new En,ta=new En,na=new En,ra=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new H,new H,new H,new H,new H,new H,new H,new H],oa=new H,sa=new ia,ca=new H,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new H,xa=new V,Sa=0,Ca=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:on(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ia,eo=new H,to=new H,no=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new ir,ao=new oi,oo=new H,so=new ia,co=new ia,lo=new H,uo=new H,fo=new H,po=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,so.min),fo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(so.min,co.min),fo.addVectors(so.max,co.max),so.expandByPoint(uo),so.expandByPoint(fo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ho(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var go=new H,_o=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:on(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix4(e),this.setXYZ(t,go.x,go.y,go.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyNormalMatrix(e),this.setXYZ(t,go.x,go.y,go.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.transformDirection(e),this.setXYZ(t,go.x,go.y,go.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ca(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.round(e*t)}},vo=new H,yo=new H,bo=new U,xo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=L,this.stencilZFail=L,this.stencilZPass=L,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new H,To=new H,Eo=new H,es=new H,t=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,M=T-j*D,N=E-re*D,ae=O-j*k,oe=ee-re*k,se=te-j*A,ce=ne-re*A,le=se*oe-ce*ae,ue=M*ce-N*se,de=ae*N-oe*M;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ie*(le*D+ue*k+de*A);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new ir,is=new t,as=new no,os=new H,ss=new H,cs=new H,ls=new H,us=new H,ds=new H,fs=new H,ps=new V,ms=new V,hs=new V,gs=new En,_s=new En,vs=new H,ys=new H,bs=class extends oi{constructor(e=new po,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new H;ra.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new V().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new V().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new H().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ra.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends Tn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=gu,l=gu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new ir,Ts=new ir,Es=[],ec=new ia,tc=new ir,nc=new bs,rc=new no,ic=class extends bs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new no,oc=new V(.5,.5),sc=new H,cc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new ir,uc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends Co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new H,pc=new H,mc=new ir,hc=new t,gc=new no,_c=new H,vc=new H,yc=class extends oi{constructor(e=new po,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new G(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new H,Sc=new H,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new G(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends Co{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tc=new ir,Ec=new t,el=new no,tl=new H,nl=class extends oi{constructor(e=new po,t=new wc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tl.fromBufferAttribute(l,n),rl(tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tl.fromBufferAttribute(l,a),rl(tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rl(e,t,n,r,i,a,o){let s=Ec.distanceSqToPoint(e);if(s<n){let n=new H;Ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends Tn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ol=class extends Tn{constructor(e,t,n=m,r,i,a,o=gu,s=gu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends ol{constructor(e,t=m,n=301,r,i,a=gu,o=gu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ll=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ul=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class e extends ul{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class e extends po{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pl=class e extends fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ml=class e extends po{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},hl=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gl=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},_l=class e extends po{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bl(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=vl(e[n]);for(let e in r)t[e]=r[e]}return t}function bl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var Sl={clone:vl,merge:n},Cl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tl=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cl,this.fragmentShader=wl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends Tl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},eu=class extends Co{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tu=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ru(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function iu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var au=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ou=class extends au{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},su=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lu=class extends au{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fu(n,t,g,y,r);i[p]=uu(x,o,_,b,m)}return i}};function uu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function du(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=du(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ru(t,this.TimeBufferType),this.values=ru(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ru(e.times,Array),values:ru(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),iu(e.settings)&&(n.settings={inTangents:ru(e.settings.inTangents,Array),outTangents:ru(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;iu(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;iu(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,iu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pu.prototype.ValueTypeName=``,pu.prototype.TimeBufferType=Float32Array,pu.prototype.ValueBufferType=Float32Array,pu.prototype.DefaultInterpolation=ct;var r=class extends pu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=st,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};_u.prototype.ValueTypeName=`color`;var vu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};vu.prototype.ValueTypeName=`number`;var yu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},bu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName=`quaternion`,bu.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends pu{constructor(e,t,n){super(e,t,n)}};xu.prototype.ValueTypeName=`string`,xu.prototype.ValueBufferType=Array,xu.prototype.DefaultInterpolation=st,xu.prototype.InterpolantFactoryMethodLinear=void 0,xu.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`vector`;var Cu=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wu=class extends Cu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tu=new ir,Eu=new H,ed=new H,td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nd=new H,rd=new ln,id=new H,ad=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nd,rd,id),id.x===1&&id.y===1&&id.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nd,rd,id.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nd,rd,id),id.x===1&&id.y===1&&id.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nd,rd,id.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},od=new H,sd=new V,cd=new V,ld=class extends ad{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){od.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(od.x,od.y).multiplyScalar(-e/od.z),od.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(od.x,od.y).multiplyScalar(-e/od.z)}getViewSize(e,t){return this.getViewBounds(e,sd,cd),t.subVectors(cd,sd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ud=class extends ad{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=class extends td{constructor(){super(new ud(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fd=class extends Cu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pd=-90,md=1,hd=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ld(pd,md,e,t);r.layers=this.layers,this.add(r);let i=new ld(pd,md,e,t);i.layers=this.layers,this.add(i);let a=new ld(pd,md,e,t);a.layers=this.layers,this.add(a);let o=new ld(pd,md,e,t);o.layers=this.layers,this.add(o);let s=new ld(pd,md,e,t);s.layers=this.layers,this.add(s);let c=new ld(pd,md,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gd=class extends ld{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_d=RegExp(`[\\[\\]\\.:\\/]`,`g`),vd=`[^\\[\\]\\.:\\/]`,yd=`((?:WC+[\\/:])*)`.replace(`WC`,vd),bd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vd),xd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vd),Sd=RegExp(`^`+yd+`([^\\[\\]:\\/]+)?`+bd+xd+`$`),Cd=[`material`,`materials`,`bones`,`map`],wd=[`__proto__`,`constructor`,`prototype`],Td=class{constructor(e,t,n){let r=n||Ed.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ed=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_d,``)}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wd.includes(r)||wd.includes(n.objectIndex)||wd.includes(i)||wd.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ef(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ie:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Ed.Composite=Td,Ed.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ed.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ed.prototype.GetterByBindingType=[Ed.prototype._getValue_direct,Ed.prototype._getValue_array,Ed.prototype._getValue_arrayElement,Ed.prototype._getValue_toArray],Ed.prototype.SetterByBindingTypeAndVersioning=[[Ed.prototype._setValue_direct,Ed.prototype._setValue_direct_setNeedsUpdate,Ed.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_array,Ed.prototype._setValue_array_setNeedsUpdate,Ed.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_arrayElement,Ed.prototype._setValue_arrayElement_setNeedsUpdate,Ed.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ed.prototype._setValue_fromArray,Ed.prototype._setValue_fromArray_setNeedsUpdate,Ed.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function tf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},rf=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ll(5,5,5),i=new Tl({name:`CubemapFromEquirect`,uniforms:vl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new hd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},af=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hd(1,10,null),this._boxMesh=new bs(new ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function of(e,t,n){return new rf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function sf(e,t,n){return new Tl({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cf(e){return sf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function lf(e){return sf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uf=256,df=256,ff=512,pf=class{constructor(e){this._cubeMapGenerator=new af(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(an(6/i),16),uf),s=Math.min(2*a,df),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=of(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(an(n),df),ff);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=of(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},mf={basic:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:n([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:n([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:n([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:n([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:n([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:n([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:n([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:n([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};mf.physical={uniforms:n([mf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var hf={r:0,b:0,g:0},gf=new ir,_f=new U;_f.set(-1,0,0,0,1,0,0,0,1);function vf(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(hf,xl(e)),n.buffers.color.setClear(hf.r,hf.g,hf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bs(new ll(1,1,1),new Tl({name:`BackgroundCubeMaterial`,uniforms:vl(mf.backgroundCube.uniforms),vertexShader:mf.backgroundCube.vertexShader,fragmentShader:mf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_f),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==I,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bs(new hl(2,2),new Tl({name:`BackgroundMaterial`,uniforms:vl(mf.background.uniforms),vertexShader:mf.background.vertexShader,fragmentShader:mf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==I,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function bf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cf=256,wf=3,Tf=20,Ef=256,ep=16,tp=3,np=new H,rp=new W,ip=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new af(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=np}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rp));let h=new hd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,an(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=of(e,!1,!1),n=Math.log2(e)-wf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=of(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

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
	`),this._integrationMaterial=sf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ep);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ef*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ap(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new rf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function op(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function up(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new nr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pp(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bs(u,d),p=new ud(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ol(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mp=new Tn,hp=new ol(1,1),gp=new sl(1),_p=new nr,vp=new e,yp=new il,bp=[],xp=[],Sp=new Float32Array(16),Cp=new Float32Array(9),wp=new Float32Array(4);function Tp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bp[i];if(a===void 0&&(a=new Float32Array(i),bp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ep(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function em(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tm(e,t){let n=xp[t];n===void 0&&(n=new Int32Array(t),xp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2fv(this.addr,t),em(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ep(n,t))return;e.uniform3fv(this.addr,t),em(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4fv(this.addr,t),em(n,t)}}function om(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;wp.set(r),e.uniformMatrix2fv(this.addr,!1,wp),em(n,r)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Cp.set(r),e.uniformMatrix3fv(this.addr,!1,Cp),em(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ep(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),em(n,t)}else{if(Ep(n,r))return;Sp.set(r),e.uniformMatrix4fv(this.addr,!1,Sp),em(n,r)}}function lm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2iv(this.addr,t),em(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3iv(this.addr,t),em(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4iv(this.addr,t),em(n,t)}}function pm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ep(n,t))return;e.uniform2uiv(this.addr,t),em(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ep(n,t))return;e.uniform3uiv(this.addr,t),em(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ep(n,t))return;e.uniform4uiv(this.addr,t),em(n,t)}}function _m(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp,n.setTexture2D(t||a,i)}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vp,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp,n.setTextureCube(t||a,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_p,i)}function Sm(e,t){e.uniform1fv(this.addr,t)}function Cm(e,t){let n=Tp(t,this.size,2);e.uniform2fv(this.addr,n)}function wm(e,t){let n=Tp(t,this.size,3);e.uniform3fv(this.addr,n)}function Tm(e,t){let n=Tp(t,this.size,4);e.uniform4fv(this.addr,n)}function Em(e,t){let n=Tp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function eh(e,t){let n=Tp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function th(e,t){let n=Tp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nh(e,t){e.uniform1iv(this.addr,t)}function rh(e,t){e.uniform2iv(this.addr,t)}function ih(e,t){e.uniform3iv(this.addr,t)}function ah(e,t){e.uniform4iv(this.addr,t)}function oh(e,t){e.uniform1uiv(this.addr,t)}function sh(e,t){e.uniform2uiv(this.addr,t)}function ch(e,t){e.uniform3uiv(this.addr,t)}function lh(e,t){e.uniform4uiv(this.addr,t)}function uh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_m(hp):mp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vp,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=tm(n,i),o;Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_m(gp):yp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=tm(n,i);Ep(r,a)||(e.uniform1iv(this.addr,a),em(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_p,a[e])}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return nm;case 35664:return rm;case 35665:return im;case 35666:return am;case 35674:return om;case 35675:return sm;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return um;case 35668:case 35672:return dm;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return hm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return xm}}(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Sm;case 35664:return Cm;case 35665:return wm;case 35666:return Tm;case 35674:return Em;case 35675:return eh;case 35676:return th;case 5124:case 35670:return nh;case 35667:case 35671:return rh;case 35668:case 35672:return ih;case 35669:case 35673:return ah;case 5125:return oh;case 36294:return sh;case 36295:return ch;case 36296:return lh;case 35678:case 36198:case 36298:case 36306:case 35682:return uh;case 35679:case 36299:case 36307:return dh;case 35680:case 36300:case 36308:case 36293:return fh;case 36289:case 36303:case 36311:case 36292:return ph}}(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function vh(e,t){e.seq.push(t),e.map[t.id]=t}function yh(e,t,n){let r=e.name,i=r.length;for(_h.lastIndex=0;;){let a=_h.exec(r),o=_h.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vh(n,l===void 0?new mh(s,e,t):new hh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gh(s),vh(n,e)),n=e}}}var bh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sh=37297,Ch=0,wh=new U;function Th(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eg=new H;function tg(e){return e!==``}function ng(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ag(e){return e.replace(ig,og)}function og(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ag(n)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(e){return e.replace(sg,lg)}function lg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ug(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var dg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fg={302:`ENVMAP_MODE_REFRACTION`},pg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:pg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tg).join(`
`)).length>0&&(g+=`
`)):(h=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tg).join(`
`),g=[ug(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Eh[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(wh,hn.workingColorSpace,e);let t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(eg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eg.x.toFixed(4)}, ${eg.y.toFixed(4)}, ${eg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tg).join(`
`)),o=ag(o),o=ng(o,n),o=rg(o,n),s=ag(s),s=ng(s,n),s=rg(s,n),o=cg(o),s=cg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xh(i,i.VERTEX_SHADER,v),x=xh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Th(i,b,`vertex`),n=Th(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ch++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hg=0,gg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _g(e),t.set(e,n)),n}},_g=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function vg(e,t,n,r,i,a){let o=new hr,s=new gg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,M=!!x,N=M&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:M,envMapMode:M&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mf[t];n=Sl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new mg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function bg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||bg),r.length>1&&r.sort(t||xg),i.length>1&&i.sort(t||xg)}}}function Cg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sg,e.set(t,[i])):n>=r.length?(i=new Sg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var Tg=0;function Eg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e_(e){let t=new wg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Eg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Tg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t_(e){let t=new e_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t_(e),t.set(n,[a])):r>=i.length?(a=new t_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,a_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],o_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],s_=new ir,c_=new H,l_=new H;function u_(e,t,n){let r=new cc,i=new V,a=new V,s=new En,c=new tu,l=new nu,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Tl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:r_,fragmentShader:i_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new po;v.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new tr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ol(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gu,f.map.depthTexture.magFilter=gu}else u.isPointLight?(f.map=new rf(i.x),f.map.depthTexture=new sl(i.x,m)):(f.map=new tr(i.x,i.y),f.map.depthTexture=new ol(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=gu,f.map.depthTexture.magFilter=gu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c_.setFromMatrixPosition(u.matrixWorld),e.position.copy(c_),l_.copy(e.position),l_.add(a_[t]),e.up.copy(o_[t]),e.lookAt(l_),e.updateMatrixWorld(),n.makeTranslation(-c_.x,-c_.y,-c_.z),s_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(s_,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d_(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),M=new En().fromArray(re),N=new En().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,M.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new V,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[rr]:e.REPEAT,[ts]:e.CLAMP_TO_EDGE,[yl]:e.MIRRORED_REPEAT},ce={[gu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=gu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:gu),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ef(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ef(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function p_(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,g_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tl({vertexShader:m_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bs(new hl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},__=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new g_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,ee=null,k=null,te=new ld;te.viewport=new En;let ne=new ld;ne.viewport=new En;let A=[te,ne],j=new gd,re=null,ie=null;function M(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ol(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new tf;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new ld,o.layers.enable(n),o.viewport=new En,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new cl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},v_=new ir,y_=new U;y_.set(-1,0,0,0,1,0,0,0,1);function b_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function x_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C_=null,w_=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new En,ge=new En,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new En(0,0,be,xe),Ee=new En(0,0,be,xe),et=!1,tt=new cc,nt=new uc,rt=!1,it=!1,at=new ir,ot=new H,st=new En,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,L,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,B,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,U,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}V()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),z(`WebGLRenderer: `+e.message),e}function V(){ft=new op(P),ft.init(),on=new p_(P,ft),pt=new xf(P,ft,e,on),F=new d_(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new lp(P),I=new yg,L=new f_(P,ft,F,I,pt,on,ht),gt=new ap(N),_t=new nf(P),sn=new yf(P,_t),bt=new sp(P,_t,ht,sn),St=new dp(P,bt,_t,sn,ht),B=new up(P,pt,L),en=new Sf(I),Ct=new vg(N,gt,ft,pt,sn,en),wt=new b_(N,I),Tt=new Cg,Et=new n_(ft),nn=new vf(N,gt,F,St,S,u),tn=new u_(N,St,pt),cn=new x_(P,ht,pt,F),rn=new bf(P,ft,ht),an=new cp(P,ft,ht),ht.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Tt,N.shadowMap=tn,N.state=F,N.info=ht}C!==1009&&(M=new pp(C,t.width,t.height,s,r,i));let ln=new __(N,P);function un(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ae=!0}function dn(){xt(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;V(),ht.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function U(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=ln,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),M!==null&&M.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),L.dispose(),I.dispose(),gt.dispose(),St.dispose(),bt.dispose(),sn.dispose(),cn.dispose(),Ct.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),L.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,L),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,L),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,L),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,L)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,L),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,L),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&B.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(C_===null&&(C_=new Ss(S_,16,16,ee,g),C_.name=`DFG_LUT`,C_.minFilter=o,C_.magFilter=o,C_.wrapS=ts,C_.wrapT=ts,C_.generateMipmaps=!1,C_.needsUpdate=!0),C_)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&wt.refreshFogUniforms(k,a),wt.refreshMaterialUniforms(k,r,Se,xe,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}bh.upload(P,er(b),k,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bh.upload(P,er(b),k,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,w),cn.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;sn.setup(i,r,c,n,l);let _,v=rn;if(l!==null&&(_=_t.get(l),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),j=Et.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),oe!==null&&oe.updateLights(j.state.lightsArray),it=this.localClippingEnabled,(rt=en.init(this.clippingPlanes,it))===!0&&en.setGlobalState(this.clippingPlanes,t),oe!==null&&tn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=ie.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new tf;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&A.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,st.z,s,t)}}else a.visible&&A.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&en.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=M!==null&&(fe===null||n)&&M.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),j=Et.get(e,ie.length),j.init(t),j.state.textureUnits=L.getTextureUnits(),ie.push(j),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,vt,t.reversedDepth),it=this.localClippingEnabled,rt=en.init(this.clippingPlanes,it),A=Tt.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),A.finish(),oe!==null&&oe.updateLights(j.state.lightsArray),N.sortObjects===!0&&A.sort(Ce,we),(lt=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&nn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&en.beginShadows();let i=j.state.shadowsArray;if(tn.render(i,e,t),rt===!0&&en.endShadows(),(r&&M.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);lt&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(A,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),lt&&nn.render(e),bn(A,e,t)}fe!==null&&de===0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),sn.resetDefaultState(),pe=-1,me=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],L.setTextureUnits(j.state.textureUnits),rt===!0&&en.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}},T_={uTime:{value:0},uNight:{value:0},uSun:{value:new H(0,1,0)},uFogA:{value:new W},uFogB:{value:new W},uSkyTop:{value:new W},uDen:{value:.0018},uHead:{value:new En(0,0,0,1)},uHeadOn:{value:0},uWet:{value:0},uSee:{value:1},uTaxi:{value:new H},uNoise:{value:null},uFac:{value:null},uShop:{value:null}},E_=`uniform float uTime,uNight,uDen,uHeadOn,uWet;uniform vec3 uSun,uFogA,uFogB,uSkyTop;uniform vec4 uHead;uniform sampler2D uNoise;varying vec3 vWP;
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 headlight(vec3 p){vec2 d=p.xz-uHead.xy;float f=dot(d,uHead.zw);float s=abs(d.x*uHead.w-d.y*uHead.z);float a=smoothstep(.62,.12,s/(f+1.5))*smoothstep(1.,4.,f)*exp(-f*.045)*exp(-max(p.y-.5,0.)*.5);return vec3(1.,.86,.62)*a*uHeadOn;}`;function e1(e,t,n){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,T_,t.uni||{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;uniform float uTime;${t.vp||``}`).replace(`#include <beginnormal_vertex>`,t.nor?t.nor:`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vm||``}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWP=(modelMatrix*q).xyz;}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${E_}
${t.fp||``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.col||``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headlight(vWP)*uNight*1.6;
${t.emi||``}`).replace(`#include <opaque_fragment>`,`${t.out||``}
#include <opaque_fragment>`).replace(`#include <fog_fragment>`,`{vec3 fd=vWP-cameraPosition;float dl=length(fd);fd/=dl;float ff=1.-exp(-pow(dl*uDen${t.fogMul||``},1.35));float sg=pow(max(dot(fd,uSun),0.),5.);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(uFogA,uFogB,sg),clamp(ff,0.,1.));}`)},e.customProgramCacheKey=()=>n,e}var t1=`ivec2 b=ivec2(gl_FragCoord.xy)%4;float th=float((b.x*2+b.y*3+(b.x&b.y)*5)%8)/8.+.06;`,n1=`vec3 sa=uTaxi-cameraPosition,sb=vWP-cameraPosition;float st=dot(sb,sa)/dot(sa,sa);if(st<.86&&th>smoothstep(1.1,2.1,length(sb-sa*st)/(.35+.65*max(st,0.))))discard;`,r1=`if(uSee>.5){float cd=distance(vWP,cameraPosition);if(cd<12.){${t1}if(th>smoothstep(2.2,3.8,cd))discard;${n1}}}`,i1=`if(uSee>.5&&distance(vWP,cameraPosition)<12.){${t1}${n1}}`,a1=`varying vec4 vR;varying vec4 vK;float k;vec3 nz;`,o1=`
k=floor(vK.a*255.+.5);nz=texture2D(uNoise,vWP.xz*.021).rgb;float fine=texture2D(uNoise,vWP.xz*.17).b;vec3 c=vK.rgb;c*=.86+.16*nz.r+.14*fine;float gl=0.;
if(k==1.){float t=step(.5,fract(vR.x/1.6));c=mix(vec3(.05),vec3(.80,.78,.72),t)*(.7+.4*nz.b);}
else if(k==2.||k==11.){float cd=abs(vR.z);float tot=floor(cd/128.+.001);float hw=mod(cd+.01,128.)/4.;float len=abs(vR.w);float ed=min(vR.x,len-vR.x);float wear=smoothstep(.2,.62,texture2D(uNoise,vWP.xz*.06).r+.12);
 float tr=.5+.5*cos(vR.y/hw*tot*6.283*1.);c*=.94+.08*tr;c*=mix(1.,.82,smoothstep(.55,.75,texture2D(uNoise,vWP.xz*.013+.3).r));
 if(k==2.){float fw=fwidth(vR.y)*.7+.001;float vis=smoothstep(5.,9.,ed)*wear;float ln=(vR.y/hw*.5+.5)*tot;float d=abs(fract(ln+.5)-.5)*hw*2./tot;float inner=step(.5,ln)*step(ln,tot-.5);float dash=step(.45,fract(vR.x/9.));bool two=vR.z<0.;float mid=abs(vR.y);
  float m1=inner*dash*smoothstep(.09+fw,.09-fw*.2,d);if(two&&mid<hw/tot*.5){m1=smoothstep(.1+fw,.1-fw*.2,abs(mid-.16));vis=wear*step(3.,ed);}
  float e=smoothstep(.08+fw,.08-fw*.2,abs(mid-hw+.45));m1=max(m1,e*.8);c=mix(c,(two&&mid<hw/tot*.5)?vec3(.72,.55,.2):vec3(.74,.73,.69),clamp(m1*vis,0.,1.)*.75);
  if(vR.w<0.&&ed>2.2&&ed<5.6&&len>18.){float z=step(.5,fract(vR.y/1.1));c=mix(c,vec3(.75,.74,.7),z*wear*.8);}}
 gl=1.;}
else if(k==3.){gl=1.;}
else if(k==4.){c*=.72+.6*fine;c=mix(c,vec3(.32,.3,.14),smoothstep(.5,.8,nz.r)*.6);}
else if(k==5.){float r=.5+.5*sin(vWP.x*1.9+nz.r*3.);c*=.6+.55*r;}
else if(k==6.){c*=.86+.2*step(.5,fract(vWP.x/12.));}
else if(k==8.){float s=abs(abs(vR.y)-.72);float sl=step(abs(vR.y),1.25)*step(.6,fract(vR.x/.65));c=mix(c,vec3(.2,.15,.11),sl*.8);c=mix(c,vec3(.45,.4,.36),step(s,.05));}
else if(k==9.){float g=smoothstep(.42,.56,texture2D(uNoise,vWP.xz*.0061).r);c=mix(c,vec3(.17,.23,.07)*(.75+.5*fine),g*.85);}
else if(k==12.){vec2 q=abs(fract(vWP.xz/.62)-.5);float f=max(fwidth(vWP.x),fwidth(vWP.z));float j=smoothstep(.44,.49,max(q.x,q.y))*smoothstep(.22,.04,f);float h=hsh(floor(vWP.xz/.62+.5));c*=1.-.2*j;c*=mix(1.,.9+.2*h,smoothstep(.3,.05,f));c*=mix(1.,.72,smoothstep(.62,.8,texture2D(uNoise,vWP.xz*.034).r));}
else if(k==10.){vec2 q=fract(vWP.xz/6.);float t=step(.2,q.x)*step(q.x,.6)*step(.15,q.y)*step(q.y,.85);c=mix(c*.8,c*1.25,t);}
diffuseColor.rgb=c;`,s1=`
{float cd=abs(vR.z);float hw=mod(cd+.01,128.)/4.;if((k==2.)&&uNight>.02){float a=mod(vR.x-15.,60.),b=mod(vR.x-45.,60.);a=min(a,60.-a);b=min(b,60.-b);vec2 p=vec2(a,vR.y-hw+1.),q=vec2(b,vR.y+hw-1.);float g=exp(-dot(p,p)*.012)+exp(-dot(q,q)*.012);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.35,.82,.38)*g*uNight*2.4;}
 else if(uNight>.02)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*(k==3.?.9:k==11.||k==0.||k==1.?.34:.1);}`,c1=`{vec3 vd=normalize(vWP-cameraPosition);float fr=pow(1.-max(-vd.y,0.),4.);float pd=smoothstep(.45,.62,texture2D(uNoise,vWP.xz*.03).r);float w=min(1.,uWet*1.25)*gl*(.45+.55*pd);float f2=.08+.92*pow(1.-max(-vd.y,0.),2.6);vec3 rf=mix(uFogA*uFogA,uSkyTop*uSkyTop,.35)*1.15+vec3(1.,.62,.3)*uNight*(.1+.5*pow(texture2D(uNoise,vec2(vWP.x*.05+vWP.z*.05,.3)).r,3.));outgoingLight=mix(outgoingLight,mix(outgoingLight*.42,rf,f2*(.45+.45*pd)),w);
float sp=pow(max(dot(reflect(vd,vec3(0.,1.,0.)),uSun),0.),24.);outgoingLight+=vec3(1.,.75,.45)*sp*gl*(1.-uNight)*(.16+uWet*.6);}`;function l1(e){let t=new eu({color:0xffffff,side:e?2:0,depthWrite:e});return t.fog=!0,e1(t,{vp:`attribute vec4 aR;attribute vec4 aK;varying vec4 vR;varying vec4 vK;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,vm:`vR=aR;vK=vec4(pow(aK.rgb,vec3(2.2)),aK.a);`,fp:a1+`float gl0;`,col:o1.replace(`float gl=0.;`,`gl0=0.;`).replace(/gl=1\./g,`gl0=1.`),emi:s1,out:c1.replace(/\bgl\b/g,`gl0`)},`ground`+e)}function u1(e=!1){let t=new eu({color:0xffffff});return t.fog=!0,e1(t,{vp:`attribute vec4 aP;attribute vec3 iCol;attribute vec4 iSt;varying vec4 vP;varying vec3 vI;varying vec4 vS;varying vec3 vN2;`,vm:`vP=aP;vI=iCol;vS=iSt;vN2=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);if(aP.a>.25&&aP.a<.35){}`,fp:`varying vec4 vP;varying vec3 vI;varying vec4 vS;varying vec3 vN2;uniform float uSee;uniform vec3 uTaxi;float pk;`,col:(e?``:r1)+`pk=floor(vP.a*10.+.5);vec3 cc=vP.rgb;if(pk==0.)cc=vP.rgb*vI;diffuseColor.rgb=cc;`,emi:`if(pk==6.)totalEmissiveRadiance+=vec3(1.,.9,.7)*uNight*1.6*vS.w;else if(pk==8.)totalEmissiveRadiance+=vec3(1.,.06,.03)*(uNight*.5+vS.x*1.5);else if(pk==10.)totalEmissiveRadiance+=vec3(1.,.72,.2)*uNight*vS.z*1.3;else if(pk==9.)totalEmissiveRadiance+=vec3(1.,.5,.05)*step(.5,fract(uTime*1.7))*abs(vS.y)*step(0.,vS.y*vP.r)*1.6;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*.3;`,out:`{vec3 vd=normalize(vWP-cameraPosition);vec3 n=normalize(vN2);vec3 r=reflect(vd,n);float fr=pow(1.-max(dot(-vd,n),0.),3.);float g=pk==4.?.32+.5*fr:pk==0.?.07+.42*fr:0.;vec3 env=mix(uFogA*uFogA*.85,uSkyTop*uSkyTop,smoothstep(-.05,.55,r.y));env=mix(env,vec3(.12,.1,.08),smoothstep(.02,-.25,r.y));outgoingLight=mix(outgoingLight,env,g);outgoingLight+=vec3(1.,.85,.6)*pow(max(dot(r,uSun),0.),pk==4.?120.:36.)*(1.-uNight)*(pk==4.?1.2:pk==0.?.5:0.);}`},`car`+e)}function d1(e=!1){let t=new eu({color:0xffffff,vertexColors:!0});return t.fog=!0,e1(t,{fp:`uniform float uSee;uniform vec3 uTaxi;`,col:r1,vm:e?`transformed.x+=sin(uTime*1.3+instanceMatrix[3].x)*.03*transformed.y;`:``,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*uNight*.22;`},`prop`+e)}function f1(e=.55){let t=new eu({color:0xffffff,vertexColors:!0});return t.fog=!0,e1(t,{emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*uNight*.62;`,fogMul:`*`+e.toFixed(2)},`land`+e)}var J=(e,t=0,n=1)=>e<t?t:e>n?n:e,p1=(e,t,n)=>e+(t-e)*n,m1=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},h1=(e,t,n,r)=>p1(e,t,1-Math.exp(-n*r)),g1=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function _1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var v1=(e,t)=>{let n=Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},y1=(e,t=Math.random())=>e[Math.min(e.length-1,t*e.length|0)];function b1(e,t,n){let r=1e9,i=0;for(let a=0;a<e.length;a++){let o=Math.hypot(t-e[a].x,n-e[a].z)/e[a].r;o<r&&(r=o,i=a)}return i}var x1=class{p=[];n=[];c=[];add(e,t){e.index&&(e=e.toNonIndexed());let n=e.attributes.position,r=e.attributes.normal,i=new H,a=new H;for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e),a.fromBufferAttribute(r,e);let o=t(i,a);this.p.push(i.x,i.y,i.z),this.n.push(a.x,a.y,a.z),this.c.push(o[0],o[1],o[2])}return this}geo(){let e=new po;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`color`,new G(this.c,3)),e}};function S1(e=!1){let t=new x1,n=_1(3);t.add(new ul(.14,.22,2.6,5,1,!0).translate(0,1.3,0),()=>[.16,.1,.06]);let r=e?[[0,4,0,2.1]]:[[0,4.2,0,1.75],[1.1,3.6,.5,1.25],[-.95,3.7,.7,1.2],[.1,3.5,-1.15,1.25]];for(let[i,a,o,s]of r){let r=new pl(s,+!e),c=r.attributes.position,l=new Map;for(let e=0;e<c.count;e++){let t=`${c.getX(e).toFixed(2)},${c.getY(e).toFixed(2)},${c.getZ(e).toFixed(2)}`,r=l.get(t);r||l.set(t,r=.82+n()*.34),c.setXYZ(e,c.getX(e)*r,c.getY(e)*r*.85,c.getZ(e)*r)}r.computeVertexNormals(),t.add(r.translate(i,a,o),e=>{let t=Math.max(0,Math.min(1,(e.y-2.2)/3.4));return[.035+.085*t,.06+.13*t,.015+.03*t]})}return t.geo()}function C1(e=!1){let t=new x1;t.add(new ul(.13,.24,6.4,5,e?1:3,!0).translate(0,3.2,0),e=>[.2,.14,.09].map(t=>t*(.8+.3*(e.y*2&1))));let n=e?6:11;for(let r=0;r<n;r++){let i=r/n*6.283+(r&1)*.2,a=r&1?.75:.25,o=e?2:3,s=0,c=6.4,l=.1,u=[];for(let e=0;e<o;e++){let t=(e+1)/o,n=t*2.7,r=6.4+a*Math.sin(t*2.2)*1.2-t*t*1.9,d=e===o-1?.05:.36;for(let e of[[s,c,l,n,r,d]]){let[t,n,r,a,o,s]=e,c=(e,t,n)=>u.push(e*Math.cos(i)-n*Math.sin(i),t-Math.abs(n)*.35,e*Math.sin(i)+n*Math.cos(i));for(let e of[1,-1]){let i=[[t,n,0],[a,o,0],[a,o,s*e],[t,n,0],[a,o,s*e],[t,n,r*e]];e>0&&i.reverse();for(let[e,t,n]of i)c(e,t,n)}}s=n,c=r,l=d}let d=new po;d.setAttribute(`position`,new G(u,3)),d.computeVertexNormals(),t.add(d,(e,t)=>{t.set(t.x*.3,1,t.z*.3).normalize();let n=Math.hypot(e.x,e.z)/2.7;return[.05+.08*n,.1+.1*n,.025]})}return t.geo()}var w1=[[136,128,118],[146,126,104],[140,131,119],[150,140,122],[128,128,106],[190,166,126],[166,158,120],[156,134,106],[200,180,142],[194,168,126]],T1=class{p=[];n=[];c=[];geo(e,t,n){e.index&&(e=e.toNonIndexed());let r=e.attributes.position,i=e.attributes.normal;for(let e=0;e<r.count;e++){let a=n&&r.getY(e)>.5?n:t;this.p.push(r.getX(e),r.getY(e),r.getZ(e)),this.n.push(i.getX(e),i.getY(e),i.getZ(e)),this.c.push(...a)}return this}box(e,t,n,r,i,a,o,s=0){return this.geo(new ll(r,i,a).rotateY(s).translate(e,t+i/2,n),o)}cyl(e,t,n,r,i,a,o,s=7){return this.geo(new ul(i,r,a,s).translate(e,t+a/2,n),o)}ball(e,t,n,r,i,a=1){return this.geo(new pl(r,0).scale(1,a,1).translate(e,t,n),i)}wheel(e,t,n){return this.geo(new ul(n,n,.07,10).rotateX(Math.PI/2).translate(e,n,t),[.03,.03,.03])}awning(e,t,n,r,i,a,o){for(let s=0;s<6;s++){let c=new ll(r/6,.05,i).rotateX(.28).translate(e-r/2+(s+.5)*(r/6),t,n);this.geo(c,s&1?a:o)}return this}sitter(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n),s=(r,i,s,c,l,u,d)=>this.box(e+r*a+s*o,i,t-r*o+s*a,c,l,u,d,n);return s(0,.5,0,.4,.58,.24,r),s(0,.44,.22,.36,.16,.5,i),s(0,0,.44,.32,.46,.14,i),s(0,1.1,.02,.2,.24,.22,[.42,.26,.17]),s(0,1.3,0,.22,.09,.24,[.04,.03,.02]),this}chair(e,t,n,r){let i=Math.cos(n),a=Math.sin(n);this.box(e,.4,t,.44,.05,.42,r,n),this.box(e-.2*a,.42,t-.2*i,.42,.45,.04,r,n);for(let[o,s]of[[.18,.17],[-.18,.17],[.18,-.17],[-.18,-.17]])this.box(e+o*i+s*a,0,t-o*a+s*i,.04,.4,.04,r,n);return this}out(){let e=new po;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`color`,new G(this.c,3)),e}},E1=[.28,.17,.08],e0=[.55,.04,.03],t0=[.75,.73,.68],n0=[.05,.28,.1],r0=[.05,.16,.45],i0=[.8,.5,.04],a0=(e,t,n,r,i,a=.1)=>{for(let o=0;o<9;o++)e.ball(t+(o%3-1)*a*1.8,n+(o===4?a*1.4:a*.6),r+((o/3|0)-1)*a*1.8,a,i)},o0=[{hl:1.2,hw:1,geo:()=>{let e=new T1;e.box(0,0,-.2,2.3,2.4,1.6,r0).box(0,.95,.62,2,.9,.06,[.06,.05,.04]),e.box(0,.85,.75,2.2,.08,.4,t0).awning(0,2.35,1.05,2.5,1.1,e0,t0);for(let t=0;t<9;t++)e.box(-.9+t*.22,1.35+(t&1)*.22,.68,.16,.22,.05,[e0,i0,n0,r0,t0][t%5]);for(let t=0;t<7;t++)e.box(-.9+t*.3,.93,.8,.2,.14,.2,[i0,e0,t0,n0][t%4]);return e.box(1.65,0,.2,.7,1.75,.65,e0).box(1.65,.35,.54,.56,1.2,.03,[.35,.5,.55]),e.box(0,2.4,-.2,2.1,.45,.12,i0).box(-1.45,0,.5,.45,.95,.45,[.5,.52,.54]),e.out()}},{hl:1.2,hw:.7,geo:()=>{let e=new T1;e.box(0,.62,0,2.3,.14,1.2,E1).box(0,.76,.6,2.3,.14,.05,n0).box(0,.76,-.6,2.3,.14,.05,n0),e.wheel(.75,.62,.34).wheel(.75,-.62,.34).wheel(-.75,.62,.34).wheel(-.75,-.62,.34),a0(e,-.8,.8,.2,[.85,.28,.02],.11),a0(e,-.15,.8,.2,[.5,.03,.03],.1),a0(e,.5,.8,.2,[.75,.6,.06],.11),a0(e,-.5,.8,-.32,[.2,.42,.06],.12),a0(e,.35,.8,-.32,[.8,.45,.1],.11),e.ball(.95,.95,.1,.2,[.06,.25,.06]).ball(.92,.95,-.35,.21,[.06,.25,.06]),e.cyl(0,.7,-.1,.03,.03,1.75,E1,5);let t=new dl(1.5,.5,8).toNonIndexed().translate(0,2.6,-.1).attributes.position;for(let n=0;n<t.count;n+=3){let r=new po;r.setAttribute(`position`,new G(Array.from(t.array).slice(n*3,n*3+9),3)),r.computeVertexNormals(),e.geo(r,n/3&1?e0:t0)}return e.out()}},{hl:1.6,hw:.8,geo:()=>{let e=new T1,t=[.1,.34,.2];return e.cyl(0,0,0,.05,.05,.62,[.3,.3,.3],5).cyl(0,.62,0,.4,.4,.04,[.55,.5,.42],10),e.chair(-.8,0,Math.PI/2,t).chair(.8,0,-Math.PI/2,t).chair(1.7,-.15,.3,t0),e.sitter(-.78,0,Math.PI/2,[.12,.2,.34],[.05,.05,.07]).sitter(.78,0,-Math.PI/2,[.55,.5,.4],[.5,.46,.38]),e.box(0,.66,0,.4,.05,.3,E1).cyl(.22,.66,.22,.03,.035,.1,[.5,.12,.02],6),e.cyl(-.35,0,.5,.11,.06,.3,[.1,.3,.4]).cyl(-.35,.3,.5,.025,.025,.42,[.6,.42,.1],5),e.ball(-.35,.76,.5,.06,[.9,.2,.02]),e.out()}},{hl:1.1,hw:.7,geo:()=>{let e=new T1;e.box(0,.45,0,2,.75,1,i0).box(0,.62,.51,1.8,.4,.03,e0).box(0,.7,.53,1.2,.22,.03,t0),e.wheel(.65,.54,.36).wheel(-.65,.54,.36).wheel(.65,-.54,.36).wheel(-.65,-.54,.36),e.cyl(-.45,1.2,0,.26,.34,.3,[.55,.3,.1],10).cyl(-.45,1.5,0,.34,.12,.26,[.6,.34,.12],10),a0(e,.35,1.2,.1,[.1,.35,.08],.09),e.box(.75,1.2,0,.3,.2,.7,[.7,.5,.3]);for(let t of[-.95,.95])e.box(t,1.2,-.45,.05,1.05,.05,e0).box(t,1.2,.45,.05,1.05,.05,e0);return e.box(0,2.25,0,2.2,.07,1.3,e0).box(0,2.3,.62,2.1,.3,.04,i0),e.out()}},{hl:.9,hw:.5,geo:()=>{let e=new T1,t=[.025,.025,.03];return e.ball(0,.3,0,.42,t,.8).ball(.55,.24,.1,.34,[.05,.12,.3],.8).ball(-.5,.22,.15,.32,t,.75),e.ball(.15,.62,-.05,.3,[.4,.4,.42],.7).box(-.75,0,-.25,.5,.4,.4,[.4,.28,.15],.4),e.box(.8,0,.35,.3,.03,.3,t0,.6),e.out()}},{hl:.3,hw:.3,geo:()=>{let e=new T1;return e.geo(new _l(.28,.1,6,12).rotateX(Math.PI/2).translate(0,.1,0),[.03,.03,.03]),e.cyl(0,0,0,.03,.025,1,E1,5).box(0,.8,0,.34,.24,.03,e0),e.out()}}],s0=class{scene;zones;q;chunks=new Map;pending=new Set;worker;mats;treeM;lampM;itemM;solid=[];glow;base;dirty=!1;lx=1e9;lz=1e9;bytes=0;constructor(e,t,n,r,i){this.scene=e,this.zones=t,this.q=r,this.worker=new Worker(new URL(new URL(`worker-D5odAoHH.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.postMessage({init:1,base:new URL(`map/`,document.baseURI).href,zones:t,tiles:n,quality:r.geo,avoid:i}),this.worker.onmessage=e=>this.got(e.data);let a=l1(!1);this.mats={G:a,S:a,R:a,D:l1(!0),W:function(){let e=new eu({color:0xffffff,depthWrite:!1});return e.fog=!0,e1(e,{vp:`attribute vec4 aR;attribute vec4 aK;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,col:`diffuseColor.rgb=vec3(.045,.085,.08);`,out:`{vec3 vd=normalize(vWP-cameraPosition);vec2 w=(texture2D(uNoise,vWP.xz*.018+uTime*vec2(.006,.004)).rb+texture2D(uNoise,vWP.xz*.05-uTime*vec2(.008,.01)).br-1.)*.16;vec3 n=normalize(vec3(w.x,1.,w.y));vec3 r=reflect(vd,n);float fr=.06+.94*pow(1.-max(dot(-vd,n),0.),4.);vec3 sky=mix(uFogA*uFogA,uSkyTop*uSkyTop,smoothstep(.0,.6,r.y));outgoingLight=mix(outgoingLight,sky,fr);float sp=pow(max(dot(r,uSun),0.),90.);outgoingLight+=vec3(1.,.72,.4)*sp*(1.-uNight)*2.;outgoingLight+=vec3(1.,.6,.25)*uNight*pow(max(texture2D(uNoise,vec2(vWP.x*.03,vWP.z*.004+uTime*.01)).b-.62,0.),1.)*.9;}`},`water`)}(),B:function(){let e=new eu({color:0xffffff});return e.fog=!0,e1(e,{vp:`attribute vec4 aN;attribute vec4 aC;varying vec2 vF;varying vec4 vC;varying float vNy;`,nor:`vec3 objectNormal=aN.xyz*(255./127.)-vec3(128./127.);`,vm:`vF=uv;vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);vNy=objectNormal.y;`,fp:`uniform mediump sampler2DArray uFac;uniform mediump sampler2DArray uShop;varying vec2 vF;varying vec4 vC;varying float vNy;uniform float uSee;uniform vec3 uTaxi;vec4 T;float ly;`,col:i1+`ly=floor(vC.a*255.+.5);if(ly>31.5)T=texture(uShop,vec3(vF,ly-32.));else T=texture(uFac,vec3(vF,ly));vec3 bc=T.rgb*vC.rgb;float ao=mix(.62,1.,smoothstep(0.,7.,vWP.y))*(.93+.12*texture2D(uNoise,vWP.xz*.004+vWP.y*.003).r);diffuseColor.rgb=bc*ao;`,emi:`if(uNight>.01){vec2 cell=floor(vF*2.);float h=hsh(cell+floor(vC.rg*90.)+ly*7.+floor(vWP.xz*.03));float on=step(h,.40)*step(.5,1.-abs(vNy));vec3 lc=h<.05?vec3(.55,.8,1.):h<.12?vec3(.7,1.,.75):vec3(1.,.68,.34);if(ly>31.5)totalEmissiveRadiance+=T.rgb*T.a*uNight*1.5;else if(ly<21.5)totalEmissiveRadiance+=lc*T.a*on*uNight*.95;else if(ly==24.)totalEmissiveRadiance+=(vec3(.25,.9,.45)*T.a*.8+diffuseColor.rgb*vec3(.9,.75,.45)*.5)*uNight;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.6,.3)*exp(-vWP.y*.22)*uNight*.38;}`,out:`if(ly==16.||ly==17.){vec3 vd=normalize(vWP-cameraPosition);vec3 gn=normalize(cross(dFdx(vWP),dFdy(vWP)));vec3 r=reflect(vd,gn);float fr=.25+.6*pow(1.-abs(dot(vd,gn)),3.);outgoingLight=mix(outgoingLight,mix(uFogA*uFogA,uSkyTop*uSkyTop,smoothstep(-.1,.6,r.y))+pow(max(dot(r,uSun),0.),40.)*vec3(1.,.8,.5)*(1.-uNight),fr);}`},`build`)}()};let o=d1(!0);this.treeM=[S1(r.geo<1),C1(r.geo<1)].map(t=>{let n=new ic(t,o,r.trees);return n.count=0,n.castShadow=r.geo>0,n.frustumCulled=!1,e.add(n),n}),this.lampM=new ic(function(){let e=new x1,t=()=>[.2,.21,.21];return e.add(new ul(.06,.11,7.6,5,1,!0).translate(0,3.8,0),t).add(new ll(2.2,.08,.08).translate(1.05,7.6,0),t).add(new ll(.75,.12,.26).translate(2.2,7.56,0),e=>e.y<7.54?[2.2,1.8,1.1]:[.22,.22,.22]),e.geo()}(),d1(),700),this.lampM.count=0,this.lampM.frustumCulled=!1,e.add(this.lampM);let s=d1();this.itemM=o0.map(t=>{let n=new ic(t.geo(),s,90);return n.count=0,n.castShadow=n.receiveShadow=r.geo>0,n.frustumCulled=!1,e.add(n),n});let c=new po;c.setAttribute(`position`,new Ca(new Float32Array(2100),3)),this.glow=new nl(c,new Tl({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:T_.uNight,uS:{value:600}},vertexShader:`uniform float uS;varying float vF;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(uS*2.6/-p.z,2.,90.);vF=exp(p.z*.0035)*smoothstep(1.,8.,-p.z);}`,fragmentShader:`uniform float uNight;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.6)*.5+smoothstep(.2,.0,d)*.8;gl_FragColor=vec4(vec3(1.,.72,.36)*a*vF*uNight,1.);}`})),this.glow.frustumCulled=!1,e.add(this.glow),this.base=new bs(new hl(9e3,9e3).rotateX(-Math.PI/2),a),this.base.geometry.setAttribute(`aR`,new Ca(new Float32Array(16),4)),this.base.geometry.setAttribute(`aK`,new Ca(new Uint8Array(16),4,!0)),this.base.renderOrder=-5,this.base.frustumCulled=!1,e.add(this.base)}geom(e,t){let n=new po;if(t){let t=new mo(e.f,5),r=new mo(e.u,8);n.setAttribute(`position`,new _o(t,3,0)),n.setAttribute(`uv`,new _o(t,2,3)),n.setAttribute(`aN`,new _o(r,4,0,!0)),n.setAttribute(`aC`,new _o(r,4,4,!0))}else{let t=new mo(e.f,7);n.setAttribute(`position`,new _o(t,3,0)),n.setAttribute(`aR`,new _o(t,4,3)),n.setAttribute(`aK`,new Ca(e.u,4,!0))}return n.setIndex(new Ca(e.i,1)),n}got(e){if(e.err)return console.error(e.err);let t=e.cx+`,`+e.cz;if(e.retry){setTimeout(()=>this.pending.delete(t),2500);return}if(this.pending.delete(t),!e.r||this.chunks.has(t))return;let n={x:e.cx,z:e.cz,meshes:[],trees:e.r.trees,lamps:e.r.lamps,items:e.r.items},r={G:-4,W:-3,S:-2,R:-1,D:0,B:0};for(let t of[`G`,`W`,`S`,`R`,`D`,`B`]){let i=e.r[t];if(!i)continue;let a=this.geom(i,t===`B`);a.boundingSphere=new no(new H((e.cx+.5)*256,10,(e.cz+.5)*256),t===`G`||t===`W`?184:330);let o=new bs(a,this.mats[t]);o.renderOrder=r[t],o.receiveShadow=!0,o.castShadow=t===`B`||t===`D`,o.matrixAutoUpdate=!1,this.scene.add(o),n.meshes.push(o)}this.chunks.set(t,n),this.dirty=!0}need(e,t){let n=this.q.view,r=[],i=Math.floor((e-n)/256),a=Math.floor((e+n)/256),o=Math.floor((t-n)/256),s=Math.floor((t+n)/256);for(let c=i;c<=a;c++)for(let i=o;i<=s;i++){let a=Math.max(c*256-e,0,e-(c+1)*256),o=Math.max(i*256-t,0,t-(i+1)*256),s=Math.hypot(a,o);s<n&&r.push([s,c,i])}return r.sort((e,t)=>e[0]-t[0])}ready(e,t,n=260){let r=this.need(e,t).filter(e=>e[0]<n);return r.filter(e=>this.chunks.has(e[1]+`,`+e[2])).length/r.length}update(e,t,n=0,r=0){let i=this.need(e+n*2,t+r*2);for(let[,e,t]of i){if(this.pending.size>=4)break;let n=e+`,`+t;!this.chunks.has(n)&&!this.pending.has(n)&&(this.pending.add(n),this.worker.postMessage({cx:e,cz:t}))}for(let[n,r]of this.chunks){let i=Math.max(r.x*256-e,0,e-(r.x+1)*256),a=Math.max(r.z*256-t,0,t-(r.z+1)*256);if(Math.hypot(i,a)>this.q.view+230){for(let e of r.meshes)this.scene.remove(e),e.geometry.dispose();this.chunks.delete(n),this.dirty=!0}}if(this.base.position.set(Math.round(e/100)*100,0,Math.round(t/100)*100),this.dirty||Math.hypot(e-this.lx,t-this.lz)>45){this.dirty=!1,this.lx=e,this.lz=t,this.props(e,t);let n=w1[this.zones[b1(this.zones,e,t)].style],r=this.base.geometry.attributes.aK;for(let e=0;e<4;e++)r.setXYZW(e,n[0]/255,n[1]/255,n[2]/255,0);r.needsUpdate=!0}}props(e,t){let n=new ir,r=new ln,i=new H(0,1,0),a=new H,o=new H,s=Math.min(this.q.view,420),c=[0,0],l=[...this.chunks.values()].sort((n,r)=>Math.hypot((n.x+.5)*256-e,(n.z+.5)*256-t)-Math.hypot((r.x+.5)*256-e,(r.z+.5)*256-t)),u=0,d=o0.map(()=>0);this.solid.length=0;let f=this.glow.geometry.attributes.position;for(let p of l){let l=p.trees;for(let u=0;u<l.length;u+=5){if(Math.abs(l[u]-e)+Math.abs(l[u+2]-t)>s*1.3)continue;let d=l[u+4];if(c[d]>=this.q.trees)continue;a.set(l[u],l[u+1],l[u+2]),r.setFromAxisAngle(i,l[u]*3.7);let f=l[u+3];o.set(f,f*(.85+(l[u+2]*7.3%1+1)%1*.4),f),this.treeM[d].setMatrixAt(c[d]++,n.compose(a,r,o))}let m=p.items;for(let s=0;s<m.length;s+=4){let c=m[s+3],l=Math.abs(m[s]-e)+Math.abs(m[s+1]-t);l>260||d[c]>=90||(a.set(m[s],0,m[s+1]),r.setFromAxisAngle(i,m[s+2]),o.set(1,1,1),this.itemM[c].setMatrixAt(d[c]++,n.compose(a,r,o)),l<90&&this.solid.push({x:m[s],z:m[s+1],y:0,hx:Math.cos(m[s+2]),hz:-Math.sin(m[s+2]),v:0,hl:o0[c].hl,hw:o0[c].hw,kind:4}))}let h=p.lamps;for(let c=0;c<h.length&&u<700;c+=4)Math.abs(h[c]-e)+Math.abs(h[c+2]-t)>s*1.4||(a.set(h[c],h[c+1],h[c+2]),r.setFromAxisAngle(i,-h[c+3]),o.set(1,1,1),this.lampM.setMatrixAt(u,n.compose(a,r,o)),f.setXYZ(u++,h[c]+Math.cos(h[c+3])*2.2,h[c+1]+7.4,h[c+2]+Math.sin(h[c+3])*2.2))}this.treeM.forEach((e,t)=>{e.count=c[t],e.instanceMatrix.needsUpdate=!0}),this.itemM.forEach((e,t)=>{e.count=d[t],e.instanceMatrix.needsUpdate=!0}),this.lampM.count=u,this.lampM.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,u),f.needsUpdate=!0}},c0=31.2357,l0=30.0444,u0=111320*Math.cos(l0*Math.PI/180),d0=110870,f0=class{p=[];n=[];c=[];m=new ir;v=new H;q=new U;add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=[1,1,1]){e.index&&(e=e.toNonIndexed()),this.m.compose(new H(n,r,i),new ln().setFromEuler(new mr(o,a,s)),new H(...c)),this.q.getNormalMatrix(this.m);let l=new W(Array.isArray(t)?t[0]:t),u=new W(Array.isArray(t)?t[1]:t);e.computeBoundingBox();let d=e.boundingBox.min.y,f=e.boundingBox.max.y,p=e.attributes.position,m=e.attributes.normal;for(let e=0;e<p.count;e++){this.v.fromBufferAttribute(p,e);let t=(this.v.y-d)/(f-d||1);this.v.applyMatrix4(this.m),this.p.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(m,e).applyMatrix3(this.q).normalize(),this.n.push(this.v.x,this.v.y,this.v.z),this.c.push(l.r+(u.r-l.r)*t,l.g+(u.g-l.g)*t,l.b+(u.b-l.b)*t)}return this}box(e,t,n,r,i=0,a=0,o=0,s=0){return this.add(new ll(e,t,n),r,i,a+t/2,o,s)}cyl(e,t,n,r,i=0,a=0,o=0,s=12,c=0){return this.add(new ul(t,e,n,s).toNonIndexed(),r,i,a+n/2,o,c)}lathe(e,t,n=0,r=0,i=0,a=16){return this.add(new ml(e.map(e=>new V(e[0],e[1])),a),t,n,r,i)}dome(e,t,n,r,i,a=1.05){let o=[];for(let t=0;t<=8;t++){let n=t/8*Math.PI/2;o.push([Math.cos(n)*e+.01,Math.sin(n)*e*a])}return o.push([.12,e*a],[.12,e*a+e*.25],[.01,e*a+e*.3]),this.lathe(o,t,n,r,i,18)}minaret(e,t,n,r,i,a,o=!1){return this.lathe(o?[[i,0],[i,r*.42],[i*1.5,r*.44],[i*1.5,r*.46],[i*.9,r*.46],[i*.9,r*.68],[i*1.35,r*.7],[i*1.35,r*.715],[i*.8,r*.715],[i*.78,r*.84],[.02,r]]:[[i*1.3,0],[i*1.3,r*.3],[i*1.7,r*.33],[i*1.7,r*.36],[i,r*.36],[i,r*.6],[i*1.5,r*.63],[i*1.5,r*.655],[i*.75,r*.655],[i*.7,r*.82],[i,r*.84],[i*.55,r*.87],[i*.7,r*.91],[.05,r]],a,e,t,n,8)}mesh(e){let t=new po;t.setAttribute(`position`,new G(this.p,3)),t.setAttribute(`normal`,new G(this.n,3)),t.setAttribute(`color`,new G(this.c,3));let n=new bs(t,e);return n.castShadow=!0,n.receiveShadow=!0,n}},p0=(e,t,n)=>r=>{for(let i=0;i<22;i++){let a=e*(1-i/22),o=i*t/22;r.box(a,t/22+.1,a,i>16.28&&n?`#e9dcbc`:i&1?`#c9a873`:`#d2b27e`,0,o,0)}},m0=`#e8d6b0`,h0=`#d8c096`,g0=`#f0ece2`,_0=[{id:`tower`,ar:`برج القاهرة`,en:`Cairo Tower`,lon:31.22431,lat:30.04605,far:6e3,clear:22,solid:11,make:e=>{e.cyl(16,15,5,`#c9b89a`,0,0,0,24);let t=e=>7.2-2.6*Math.sin(Math.min(1,e/140)*Math.PI*.55);for(let n=0;n<16;n++)for(let r=0;r<26;r++){let i=5+r*5.4,a=i+5.4;for(let o of[1,-1]){let s=(n+o*r*.5)/16*6.2832,c=(n+o*(r+1)*.5)/16*6.2832,l=new H(Math.cos(s)*t(i),i,Math.sin(s)*t(i)),u=new H(Math.cos(c)*t(a),a,Math.sin(c)*t(a)),d=u.clone().sub(l),f=new ll(.5,d.length()+.3,.5).toNonIndexed();f.applyQuaternion(new ln().setFromUnitVectors(new H(0,1,0),d.normalize()));let p=l.add(u).multiplyScalar(.5);e.add(f,`#efe3c8`,p.x,p.y,p.z)}}e.cyl(4,3.2,142,`#b7a688`,0,5,0,10),e.lathe([[5,0],[8.5,6],[9.5,12],[9.5,15],[7,15],[7,20],[8.4,22],[8.4,25],[3.4,26],[3,33],[.7,34],[.5,46],[.05,47]],[`#d8c8a4`,`#f6eccf`],0,143,0,16)}},{id:`khufu`,ar:`هرم خوفو`,en:`Great Pyramid`,lon:31.1342,lat:29.9792,far:14e3,clear:160,solid:115,make:p0(230,139)},{id:`khafre`,ar:`هرم خفرع`,en:`Pyramid of Khafre`,lon:31.13075,lat:29.9761,far:14e3,clear:150,solid:107,make:p0(215,143,!0)},{id:`menkaure`,ar:`هرم منقرع`,en:`Pyramid of Menkaure`,lon:31.12832,lat:29.97252,far:12e3,clear:80,solid:52,make:p0(104,65)},{id:`sphinx`,ar:`أبو الهول`,en:`The Sphinx`,lon:31.13765,lat:29.97528,far:2500,clear:40,solid:12,make:e=>{e.box(48,9,12,h0,-8,0,0).box(20,4,4,m0,24,0,5).box(20,4,4,m0,24,0,-5).box(12,13,11,m0,10,0,0),e.add(new gl(4.6,12,10),m0,14,17,0),e.box(6,9,11,h0,12,12.5,0).box(5.2,6,13,`#cbb183`,11.4,13,0),e.box(1,1,5,`#a88d62`,18.3,15.2,0)}},{id:`obelisk`,ar:`مسلة ميدان التحرير`,en:`Tahrir Obelisk`,lon:31.23576,lat:30.04442,far:1800,clear:20,solid:9,make:e=>{e.cyl(12,11,1.4,`#cdbb98`,0,0,0,24).cyl(8,7.6,1.2,`#b9a47c`,0,1.4,0,24).box(4,3,4,`#b98f6c`,0,2.6,0),e.add(new ul(1.15,1.75,18,4),[`#c08f72`,`#d6a688`],0,14.6,0,Math.PI/4),e.add(new dl(1.15,1.8,4),`#f1c35a`,0,24.5,0,Math.PI/4);for(let t=0;t<4;t++){let n=t*Math.PI/2+.78;e.box(4,1.8,1.4,m0,Math.cos(n)*8.4,1.4,Math.sin(n)*8.4,-n),e.add(new gl(.9,8,6),m0,Math.cos(n)*10,4,Math.sin(n)*10)}}},{id:`museum`,ar:`المتحف المصري`,en:`Egyptian Museum`,lon:31.23355,lat:30.04782,far:1800,clear:62,make:e=>{let t=`#d98872`,n=`#e9cdb8`;e.box(110,15,66,t),e.box(114,1.4,70,n,0,15,0),e.box(112,1,68,n,0,7.4,0),e.box(26,20,12,t,0,0,33).box(28,1.5,14,n,0,20,33),e.box(9,13,1,`#5a3426`,0,0,39.3),e.add(new _l(5,1,6,14,Math.PI),n,0,13,39);for(let t of[-10,10])e.cyl(1,1,14,n,t,0,39.4);e.dome(12,`#cfc3ac`,0,16,0,.7);for(let t=-5;t<=5;t++)Math.abs(t)>1&&(e.box(5,8,.6,`#7a4436`,t*9.4,3,33.2),e.box(5,8,.6,`#7a4436`,t*9.4,3,-33.2))}},{id:`mogamma`,ar:`مجمع التحرير`,en:`Mogamma`,lon:31.23506,lat:30.04278,far:2200,clear:58,make:e=>{for(let t=-5;t<=5;t++){let n=t*.13,r=Math.sin(n)*90,i=58-Math.cos(n)*90+20;e.box(12.6,50-Math.abs(t)*1.3,20,t&1?`#d6c7a6`:`#dfd2b4`,r,0,i,-n);for(let t=1;t<13;t++)e.box(10.4,1.5,.4,`#5a5648`,r+Math.sin(n)*10.1,t*3.6,i-Math.cos(n)*10.1,-n)}e.box(24,56,16,`#e2d6ba`,0,0,-10)}},{id:`opera`,ar:`دار الأوبرا`,en:`Cairo Opera House`,lon:31.22397,lat:30.04251,far:1500,clear:45,make:e=>{e.box(70,14,50,g0).box(46,22,34,g0),e.dome(12,`#e6dfcd`,0,22,0,.8);for(let t=-3;t<=3;t++)e.dome(3.4,`#e6dfcd`,t*10,14,21,.8),e.box(6,9,.6,`#6a6255`,t*10,0,25.2)}},{id:`alyali`,ar:`مسجد محمد علي`,en:`Mosque of Muhammad Ali`,lon:31.25981,lat:30.02891,far:5e3,clear:60,solid:60,make:e=>{e.cyl(92,70,22,[`#a48a62`,`#c4a97c`],0,0,0,28);for(let t=0;t<14;t++){let n=t/14*6.2832;e.cyl(5,4.6,19,[`#bfa477`,`#d3ba8c`],Math.cos(n)*84,0,Math.sin(n)*84,10)}e.box(46,20,46,`#d9cbb0`,0,22,0),e.dome(12.5,`#b9bdbd`,0,49,0),e.cyl(12.6,12.6,7,`#d9cbb0`,0,42,0,20);for(let[t,n]of[[0,17],[0,-17],[17,0],[-17,0]])e.dome(9.5,`#b2b7b8`,t,42,n,.85);for(let[t,n]of[[18,18],[-18,18],[18,-18],[-18,-18]])e.dome(4.6,`#b2b7b8`,t,42,n);for(let t of[1,-1])e.minaret(-24,22,t*24,84,2,`#dccfb4`,!0);e.box(50,9,44,`#cfc0a2`,-48,21,0)}},{id:`hassan`,ar:`السلطان حسن`,en:`Sultan Hassan Mosque`,lon:31.2562,lat:30.03238,far:2600,clear:55,make:e=>{e.box(100,34,56,`#d2b586`,0,0,0,.3),e.dome(13,`#c4a878`,30,38,-9),e.cyl(13.2,13.2,8,`#d2b586`,30,32,-9,16),e.minaret(42,20,10,62,3,`#d9bf92`),e.minaret(44,20,-26,48,2.6,`#d9bf92`)}},{id:`azharm`,ar:`الجامع الأزهر`,en:`Al-Azhar Mosque`,lon:31.26294,lat:30.04578,far:2e3,clear:45,make:e=>{e.box(80,11,66,`#e6d3aa`),e.box(44,1,32,`#f2ead6`,0,11,6);for(let t=0;t<20;t++)e.box(2,1.6,.8,`#efdfba`,-38+t*4,11,33.4);for(let[t,n,r]of[[-30,28,46],[-18,28,52],[-4,28,44],[30,-24,40]])e.minaret(t,9,n,r,1.9,`#ead8b0`);e.dome(7,`#d9c69c`,26,12,20),e.dome(5,`#d9c69c`,-12,12,-26)}},{id:`fath`,ar:`مسجد الفتح`,en:`Al-Fath Mosque`,lon:31.2489,lat:30.0616,far:4e3,clear:34,make:e=>{e.box(48,22,44,`#e6dcc6`),e.dome(12,`#d9cfb8`,0,27,0),e.cyl(12.2,12.2,6,`#e6dcc6`,0,21,0,16),e.minaret(20,0,20,130,3.1,[`#d9cbae`,`#efe6d0`]);for(let t=-2;t<=2;t++)e.box(5,13,.5,`#6b5a42`,t*9,3,22.2),e.box(5,13,.5,`#6b5a42`,t*9,3,-22.2)}},{id:`ramsesst`,ar:`محطة مصر`,en:`Ramses Station`,lon:31.24655,lat:30.06335,far:1800,clear:52,make:e=>{e.box(92,17,28,`#e0c69c`),e.box(20,24,31,`#ead2a8`),e.box(9,17,.8,`#4a3a2c`,0,0,15.8).box(9,17,.8,`#4a3a2c`,0,0,-15.8);for(let t of[-40,40])e.box(12,22,31,`#ead2a8`,t,0,0);for(let t=-30;t<=30;t+=10)Math.abs(t)>9&&(e.box(5,10,.6,`#5d4a38`,t,3,14.2),e.box(5,10,.6,`#5d4a38`,t,3,-14.2));for(let t=-22;t<=22;t++)e.box(1.6,1.8,.8,`#f0dcb4`,t*4.1,17,13.8);e.box(5,5,.6,`#f7f4ea`,0,18,15.8)}},{id:`talaat`,ar:`تمثال طلعت حرب`,en:`Talaat Harb Statue`,lon:31.23853,lat:30.04768,far:700,clear:8,solid:4.5,make:e=>{e.cyl(4.6,4.4,.7,`#b9ab94`,0,0,0,20).box(2.4,4.6,2.4,`#8d7f70`,0,.7,0),e.box(.9,1.7,.6,`#3e4a40`,0,5.3,0).box(1.1,1.3,.7,`#3e4a40`,0,6.8,0),e.add(new gl(.36,8,6),`#3e4a40`,0,8.5,0),e.cyl(.32,.32,.4,`#6a2320`,0,8.7,0,8)}},{id:`maspero`,ar:`ماسبيرو`,en:`Maspero TV Building`,lon:31.23084,lat:30.05323,far:3500,clear:60,make:e=>{e.cyl(52,52,34,`#d6c9ac`,0,0,0,30);for(let t=1;t<9;t++)e.cyl(52.4,52.4,1.5,`#5b5f5c`,0,t*3.7,0,30);e.box(28,96,22,`#dccfb2`,0,30,0);for(let t=0;t<22;t++)e.box(28.4,1.4,22.4,`#626863`,0,38+t*4,0);e.cyl(1.2,.3,34,`#d34b3a`,0,126,0,6)}},{id:`hilton`,ar:`رمسيس هيلتون`,en:`Ramses Hotel Tower`,lon:31.23188,lat:30.05051,far:3e3,clear:24,make:e=>{for(let t=0;t<3;t++){let n=t*2.094;e.box(17,108,15,`#b98d6a`,Math.cos(n)*9,0,Math.sin(n)*9,-n);for(let t=1;t<26;t++)e.box(17.3,1.3,15.3,`#58483c`,Math.cos(n)*9,t*4.1,Math.sin(n)*9,-n)}e.cyl(11,11,6,`#a77f60`,0,108,0,14)}},{id:`nbe`,ar:`برجا البنك`,en:`Nile Bank Towers`,lon:31.2297,lat:30.059,far:3800,clear:34,make:e=>{for(let t of[-21,21]){e.cyl(15,15,116,[`#86a0a8`,`#a9c0c6`],0,0,t,20);for(let n=0;n<28;n++)e.cyl(15.2,15.2,.8,`#dfe2de`,0,6+n*4,t,20);e.cyl(9,7,8,`#cfd4d2`,0,116,t,16)}e.box(26,16,62,`#d5ccba`)}},{id:`cu`,ar:`جامعة القاهرة`,en:`Cairo University`,lon:31.2079,lat:30.0275,far:1800,clear:40,make:e=>{e.box(66,15,34,`#e5d7b4`),e.cyl(14.5,14.5,5,`#e5d7b4`,0,15,0,22),e.dome(14,`#b98b4a`,0,20,0,.8);for(let t=-3;t<=3;t++)e.cyl(1,1,12,`#f4ead0`,34,0,t*4,8);e.box(5,38,5,`#e9dcba`,52,0,26).add(new dl(4,7,4),`#b98b4a`,52,41,26,Math.PI/4).box(3,3,5.4,`#fbf8ec`,52,30,26)}},{id:`unknown`,ar:`النصب التذكاري`,en:`Unknown Soldier Memorial`,lon:31.31379,lat:30.06538,far:3e3,clear:40,solid:18,make:e=>{for(let[t,n]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(let r=0;r<12;r++){let i=r/12,a=17*(1-i);e.box(5.6*(1-i*.55),2.7666666666666666,5.6*(1-i*.55),`#d9ccb0`,t*a,r*32/12,n*a,Math.PI/4)}e.box(6,2,6,`#5f564a`)}},{id:`panorama`,ar:`بانوراما أكتوبر`,en:`October War Panorama`,lon:31.30685,lat:30.0743,far:2200,clear:40,make:e=>{e.cyl(22,22,18,`#d8cfbc`,0,0,0,28).cyl(23,23,2,`#a8432f`,0,18,0,28),e.dome(21,`#c8bfae`,0,20,0,.35)}},{id:`stadium`,ar:`ستاد القاهرة`,en:`Cairo Stadium`,lon:31.31218,lat:30.06904,far:2800,clear:120,make:e=>{e.lathe([[78,2],[118,26],[122,26],[122,22],[104,0]],[`#a99f8e`,`#ddd4c0`],0,0,0,44),e.cyl(76,76,.5,`#4f8a3a`,0,0,0,40);for(let t=0;t<4;t++){let n=t*1.57+.78;e.cyl(1.4,.9,52,`#c9c6bf`,Math.cos(n)*128,0,Math.sin(n)*128,6).box(14,8,2,`#f2f0e4`,Math.cos(n)*128,50,Math.sin(n)*128,-n+1.57)}}},{id:`baron`,ar:`قصر البارون`,en:`Baron Palace`,lon:31.33024,lat:30.08665,far:2600,clear:55,make:e=>{let t=`#b5714f`,n=`#c98a63`;e.box(34,5,30,n).box(26,16,22,t,0,5,0).box(16,7,14,n,0,21,0),e.lathe([[6,0],[6.4,5],[5.4,11],[5.6,12],[4.4,18],[4.6,19],[2.6,25],[2.8,26],[.4,31],[.02,34]],[t,n],-9,17,7,14);for(let[t,r]of[[11,9],[11,-9],[-11,-9]])e.lathe([[2.4,0],[2.6,3],[1.8,6],[.1,9]],n,t,21,r,10);e.box(70,1.2,60,`#8fa15e`,0,-.9,0)}},{id:`basilica`,ar:`البازيليك`,en:`Heliopolis Basilica`,lon:31.32517,lat:30.09365,far:1600,clear:30,make:e=>{e.box(34,13,34,`#e3cfa6`),e.dome(12,`#d6bd90`,0,17,0,.85),e.cyl(12.3,12.3,5,`#e3cfa6`,0,12.5,0,20);for(let[t,n]of[[14,14],[-14,14],[14,-14],[-14,-14]])e.dome(4.2,`#d6bd90`,t,13,n,.9);e.box(12,14,4,`#d9c295`,0,0,18)}},{id:`cathedral`,ar:`الكاتدرائية المرقسية`,en:`St. Mark Cathedral`,lon:31.2753,lat:30.0722,far:2600,clear:40,make:e=>{e.box(52,20,34,`#d8cbb2`),e.dome(15,`#cdbfa4`,0,28,0,1.15),e.cyl(15,15,9,`#d8cbb2`,0,19,0,18),e.box(8,56,8,`#d8cbb2`,30,0,18),e.dome(4.6,`#cdbfa4`,30,56,18,1.3)}},{id:`gem`,ar:`المتحف الكبير`,en:`Grand Egyptian Museum`,lon:31.11912,lat:29.99454,far:4e3,clear:170,make:e=>{for(let t=0;t<9;t++)e.add(new ul(.01,26,30+t%3*5,4),[`#cdb68c`,`#eadcb8`],-120+t*30,15+t%3*2.5,62,Math.PI/4,0,0,[1,1,.5]);e.box(280,24,100,`#dccba4`,0,0,0,0).box(270,3,96,`#c7b288`,0,24,0),e.add(new ul(1.2,1.8,18,4),`#c08f72`,96,15,130,.78),e.box(9,6,9,`#cbb892`,96,0,130)}},{id:`cfc`,ar:`كايرو فيستيفال`,en:`Festival City`,lon:31.40822,lat:30.02788,far:2200,clear:130,make:e=>{e.box(210,20,120,`#e4d6bc`).box(200,3,116,`#c9b796`,0,20,0),e.dome(26,`#9fb8c0`,0,20,0,.55);for(let t=-4;t<=4;t++)e.box(16,13,.8,t&1?`#7fa0ae`:`#b85a3a`,t*22,3,60.4),e.box(16,13,.8,`#7fa0ae`,t*22,3,-60.4);e.box(9,34,9,`#d8893f`,80,0,66)}},{id:`auc`,ar:`الجامعة الأمريكية`,en:`AUC New Cairo`,lon:31.4996,lat:30.0195,far:1800,clear:60,make:e=>{e.box(110,13,26,`#dcb988`).box(30,17,60,`#e2c496`,-40,0,20).box(30,15,60,`#d8b27e`,40,0,20);for(let t=-4;t<=4;t++)e.box(7,9,.8,`#6a4c34`,t*11.5,0,-13.2),e.add(new ul(3.5,3.5,.8,14,1,!1,0,Math.PI),`#6a4c34`,t*11.5,9,-13.2,0,Math.PI/2,Math.PI/2);e.box(8,30,8,`#e2c496`,0,0,6),e.dome(4.4,`#8a5c36`,0,30,6)}},{id:`stars`,ar:`سيتي ستارز`,en:`Nasr City Mall`,lon:31.34572,lat:30.073,far:2600,clear:95,make:e=>{e.box(150,24,110,`#cdb896`);for(let[t,n]of[[-50,-30],[0,-36],[50,-30]])e.box(26,58,24,`#d9c7a4`,t,0,n),e.add(new dl(17,16,4),`#6f9aa6`,t,66,n,Math.PI/4);e.add(new dl(24,22,4),`#8fb3bd`,0,35,30,Math.PI/4)}},{id:`iconic`,ar:`البرج الأيقوني`,en:`Iconic Tower`,lon:31.69383,lat:30.01274,far:14e3,clear:70,make:e=>{let t=[];for(let e=0;e<=16;e++){let n=e/16;t.push([30-9*n+5*Math.sin(n*3.1),n*350])}t.push([14,372],[.5,393]),e.lathe(t,[`#7e98a6`,`#c9d6da`],0,0,0,8);for(let n=0;n<8;n++){let r=n/8*6.2832;for(let n=0;n<16;n++){let i=n/16;e.box(2,23,2,`#e8dcc0`,Math.cos(r)*(t[n][0]+.4),i*350,Math.sin(r)*(t[n][0]+.4),-r)}}for(let[t,n,r]of[[110,20,180],[-110,40,160],[60,120,150],[-60,130,190],[120,-90,140],[-130,-80,170]])e.box(34,r,30,[`#7d95a2`,`#b7c8ce`],t,0,n),e.box(35,2,31,`#e8e4d8`,t,r*.5,n).box(35,3,31,`#e8e4d8`,t,r,n)}},{id:`aleem`,ar:`مسجد الفتاح العليم`,en:`Al-Fattah Al-Aleem`,lon:31.59878,lat:30.02467,far:5e3,clear:90,make:e=>{e.box(110,6,110,`#e9e0cc`).box(74,24,74,g0,0,6,0),e.dome(18,`#e8e2d2`,0,38,0),e.cyl(18.2,18.2,9,g0,0,30,0,22);for(let[t,n]of[[24,24],[-24,24],[24,-24],[-24,-24]])e.dome(7,`#e8e2d2`,t,30,n);for(let[t,n]of[[50,50],[-50,50],[50,-50],[-50,-50]])e.minaret(t,0,n,95,3,g0)}},{id:`openair`,ar:`أوبن إير مول مدينتي`,en:`Madinaty Open Air Mall`,lon:31.62877,lat:30.10693,far:1500,clear:80,make:e=>{e.box(130,11,34,`#f0e4cc`,0,0,-40).box(130,11,34,`#f0e4cc`,0,0,40).box(30,14,110,`#e6d3b0`,-62,0,0);for(let t=-5;t<=5;t++)e.box(9,5,.7,[`#c9502e`,`#2f7f8a`,`#d99a2b`][(t+6)%3],t*11,2,-22.6),e.box(9,5,.7,[`#2f7f8a`,`#d99a2b`,`#c9502e`][(t+6)%3],t*11,2,22.6);for(let t=-2;t<=2;t++)e.cyl(.3,.3,9,`#d8d4c8`,t*20,0,0,6).add(new dl(8,3.4,8),`#fbf7ec`,t*20,10,0)}}],v0=class{scene;mul;items;near=f1(.8);farM=f1(.3);constructor(e,t=1){this.scene=e,this.mul=t,this.items=_0.map(e=>{let[t,n]=((e,t)=>[(e-c0)*u0,-(t-l0)*d0])(e.lon,e.lat);return{l:e,x:t,z:n,m:null}})}avoid(){return this.items.map(e=>[e.x,e.z,e.l.clear])}update(e,t){let n=!1;for(let r of this.items){let i=Math.hypot(r.x-e,r.z-t),a=i<r.l.far*this.mul;if(a&&!r.m&&!n){n=!0;let e=new f0;r.l.make(e),r.m=e.mesh(r.l.far>=4e3?this.farM:this.near),r.m.position.set(r.x,0,r.z),this.scene.add(r.m)}r.m&&(r.m.visible=a,!a&&i>r.l.far*1.3&&(this.scene.remove(r.m),r.m.geometry.dispose(),r.m=null))}}solids(e,t){return this.items.filter(n=>n.l.solid&&Math.hypot(n.x-e,n.z-t)<n.l.solid+30)}},y0=1024,b0=class{i=0;b;constructor(e){this.b=e}u(){return this.b[this.i++]}v(){let e=0,t=1,n;do n=this.b[this.i++],e+=(n&127)*t,t*=128;while(n>127);return e}z(){let e=this.v();return e%2?-(e+1)/2:e/2}};async function x0(e){let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);let n=await t.arrayBuffer(),r=new Uint8Array(n);return r[0]!==31||r[1]!==139?r:new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer())}var S0=new TextDecoder;function C0(e,t){if(t[0]!==90||t[1]!==49)throw Error(`not a map tile: `+e);let[n,r]=e.split(`_`).map(Number),i=n*y0,a=r*y0,o=new b0(t);o.i=2;let s=t.slice(2,18);o.i=18;let c=()=>{let e=o.v(),n=S0.decode(t.subarray(o.i,o.i+e));return o.i+=e,n},l=e=>{let t=new Float32Array(e*2),n=0,r=0;for(let s=0;s<e;s++)n+=o.z(),r+=o.z(),t[s*2]=i+n/4,t[s*2+1]=a+r/4;return t},u=[[``,``]];for(let e=o.v();e--;)u.push([c(),c()]);let d=[];for(let e=o.v();e--;){let e=o.u(),t=o.u(),n=o.u()/4,r=o.u()/8,i=o.v(),a=o.v(),s=l(a),c=null;if(e&32){c=new Float32Array(a);for(let e=0;e<a;e++)c[e]=o.u()/10}d.push({cls:e&7,link:!!(e&8),one:!!(e&16),br:!!(e&32),rb:!!(e&64),lanes:t&15,sg:t>>4,w:n,sw:r,name:i,p:s,h:c})}let f=[];for(let e=o.v();e--;){let e=o.u();f.push({k:e,p:l(o.v())})}let p=[];for(let e=o.v();e--;){let e=o.u(),t=o.u();p.push({st:e&15,kind:e>>4,fl:t,p:l(o.v())})}let m=o.v(),h=new Float32Array(m),g=new Float32Array(m),_=0;for(let e=0;e<m;e++)_+=o.z(),h[e]=i+_/4;_=0;for(let e=0;e<m;e++)_+=o.z(),g[e]=a+_/4;let v=()=>{let e=t.slice(o.i,o.i+m);return o.i+=m,e},y={n:m,x:h,z:g,a:v(),w:v(),d:v(),f:v(),s:v()},b=[];for(let e=o.v();e--;){let e=o.u(),t=[];for(let e=o.v();e--;)t.push(l(o.v()));b.push({k:e,r:t})}return{key:e,ox:i,oz:a,zones:s,names:u,edges:d,rails:f,blds:p,inf:y,areas:b}}var w0=[23,20,15.5,13,11,7.5],T0=32,E0=1,ev=class{a=[];push(e,t){let n=this.a;n.push([e,t]);let r=n.length-1;for(;r;){let e=r-1>>1;if(n[e][0]<=n[r][0])break;[n[e],n[r]]=[n[r],n[e]],r=e}}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=2*t+1;if(n>=e.length||(n+1<e.length&&e[n+1][0]<e[n][0]&&n++,e[t][0]<=e[n][0]))break;[e[n],e[t]]=[e[t],e[n]],t=n}}return t}get n(){return this.a.length}},tv=class{zones;nodes=new Map;edges=new Map;tiles=new Map;loading=new Set;grid=new Map;have;bcache=new Map;ver=0;constructor(e,t){this.zones=e,this.have=new Set(t)}gk(e,t){return(e+4096)*8192+(t+4096)}async load(e){if(!(this.tiles.has(e)||this.loading.has(e)||!this.have.has(e))){this.loading.add(e);try{let t=C0(e,await x0(`map/${e}.bin`));this.add(e,t)}catch{}finally{this.loading.delete(e)}}}node(e,t,n){let r=Math.round(e*4)+`,`+Math.round(t*4),i=this.nodes.get(r);return i||this.nodes.set(r,i={k:r,x:e,z:t,y:n,es:[],r:1,ctl:!1,ph:0,ax:0,big:0}),i}add(e,t){let n=[],r=new Set;for(let i of t.edges){let a=i.p.length/2,o=new Float32Array(a);for(let e=1;e<a;e++)o[e]=o[e-1]+Math.hypot(i.p[e*2]-i.p[e*2-2],i.p[e*2+1]-i.p[e*2-1]);let s=o[a-1];if(s<.5)continue;let c=this.node(i.p[0],i.p[1],i.h?i.h[0]:0),l=this.node(i.p[a*2-2],i.p[a*2-1],i.h?i.h[a-1]:0),u=(a>>1)*2,d=i.p[u],f=i.p[u+1],p={id:E0++,a:c,b:l,p:i.p,h:i.h,cum:o,len:s,w:i.w,sw:i.sw,lanes:i.lanes,one:i.one,cls:i.cls,link:i.link,br:i.br,rb:i.rb,ar:t.names[i.name][0],en:t.names[i.name][1],zone:b1(this.zones,d,f),tile:e,mx:d,mz:f,n:0,jam:0};c.es.push(p),l!==c&&l.es.push(p),r.add(c),r.add(l),i.sg&1&&(c.ctl=!0),i.sg&2&&(l.ctl=!0),n.push(p),this.edges.set(p.id,p);for(let e=0;e<a-1;e++){let t=i.p[e*2],n=i.p[e*2+1],r=i.p[e*2+2],a=i.p[e*2+3],o=i.w/2+6;for(let i=Math.floor((Math.min(t,r)-o)/T0);i<=Math.floor((Math.max(t,r)+o)/T0);i++)for(let t=Math.floor((Math.min(n,a)-o)/T0);t<=Math.floor((Math.max(n,a)+o)/T0);t++){let n=this.gk(i,t),r=this.grid.get(n);r||this.grid.set(n,r=[]),r.push([p,e])}}}for(let e of r)this.fix(e);this.tiles.set(e,{t,es:n}),this.ver++}fix(e){let t=e.es.filter(e=>e.cls<=3&&!e.link);e.big=t.length,e.r=e.es.length<=2?.8:Math.max(...e.es.map(e=>e.w*.5))*.95;let n=this.zones[e.es[0]?.zone??0];if(!e.ctl&&e.es.length>=4&&t.length>=3&&n.jam>.8&&!e.es.some(e=>e.br||e.rb)&&(e.ctl=!0),e.es.length<3&&(e.ctl=!1),e.ctl){e.ph=Math.abs(e.x*7+e.z*13)%40;let n=t[0]||e.es[0],r=this.dirAt(n,e);e.ax=Math.atan2(r[1],r[0])}}dirAt(e,t){let n=e.p.length,[r,i,a,o]=e.a===t?[e.p[0],e.p[1],e.p[2],e.p[3]]:[e.p[n-2],e.p[n-1],e.p[n-4],e.p[n-3]],s=Math.hypot(a-r,o-i)||1;return[(a-r)/s,(o-i)/s]}drop(e){let t=this.tiles.get(e);if(!t)return;this.tiles.delete(e);let n=new Set(t.es);for(let e of t.es){this.edges.delete(e.id);for(let t of[e.a,e.b])t.es=t.es.filter(t=>t!==e),t.es.length||this.nodes.delete(t.k)}for(let[e,t]of this.grid){let r=t.filter(e=>!n.has(e[0]));r.length?r.length!==t.length&&this.grid.set(e,r):this.grid.delete(e)}for(let t of this.bcache.keys())t.startsWith(e+`|`)&&this.bcache.delete(t);this.ver++}update(e,t,n=900){let r=Math.floor((e-n)/y0),i=Math.floor((e+n)/y0),a=Math.floor((t-n)/y0),o=Math.floor((t+n)/y0),s=[];for(let e=r;e<=i;e++)for(let t=a;t<=o;t++)s.push(this.load(e+`_`+t));for(let r of[...this.tiles.keys()]){let[i,a]=r.split(`_`).map(Number);Math.max(i*1024-e,e-(i+1)*1024,a*1024-t,t-(a+1)*1024)>n+700&&this.drop(r)}return Promise.all(s)}nearest(e,t,n=NaN,r=40,i){let a=null,o=r,s=Math.ceil(r/T0),c=Math.floor(e/T0),l=Math.floor(t/T0);for(let r=0;r<=s&&!(a&&r>1&&o<(r-1)*T0);r++)for(let s=-r;s<=r;s++)for(let u=-r;u<=r;u++){if(Math.max(Math.abs(s),Math.abs(u))!==r)continue;let d=this.grid.get(this.gk(c+s,l+u));if(d)for(let[r,s]of d){if(i&&!i(r))continue;let c=r.p[s*2],l=r.p[s*2+1],u=r.p[s*2+2]-c,d=r.p[s*2+3]-l,f=u*u+d*d||1e-6,p=J(((e-c)*u+(t-l)*d)/f),m=c+u*p,h=l+d*p,g=Math.hypot(e-m,t-h),_=r.h?r.h[s]+(r.h[s+1]-r.h[s])*p:0;if(!(n===n&&Math.abs(_-n)>2.2)&&g<o){o=g;let n=Math.sqrt(f);a={e:r,s:r.cum[s]+p*n,lat:((e-c)*-d+(t-l)*u)/n,d:g,y:_,tx:u/n,tz:d/n}}}}return a}surface(e,t,n){let r=this.grid.get(this.gk(Math.floor(e/T0),Math.floor(t/T0))),i=0,a=1e9,o=null,s=null,c=1e9;if(r)for(let[l,u]of r){let r=l.p[u*2],d=l.p[u*2+1],f=l.p[u*2+2]-r,p=l.p[u*2+3]-d,m=f*f+p*p||1e-6,h=J(((e-r)*f+(t-d)*p)/m),g=Math.hypot(e-r-f*h,t-d-p*h),_=l.h?l.h[u]+(l.h[u+1]-l.h[u])*h:0;if(Math.abs(_-n)>2.4)continue;let v=g-l.w/2;if(v<c){c=v;let n=Math.sqrt(m);s={e:l,s:l.cum[u]+h*n,lat:((e-r)*-p+(t-d)*f)/n,d:g,y:_,tx:f/n,tz:p/n}}if(v<.3){let e=Math.abs(_-n)+Math.max(0,v);l.br,e<a&&(a=e,i=_,o=l)}}return o?{y:o.br?i:0,on:!0,e:o,hit:s}:n<1.1?{y:0,on:!1,e:null,hit:s}:{y:n,on:!1,e:null,hit:s}}pose(e,t,n,r,i){let a=n>0?t:e.len-t,o=e.cum,s=0,c=o.length;if(c>2){let e=0,t=c-2;for(;e<t;){let n=e+t+1>>1;o[n]<=a?e=n:t=n-1}s=e}let l=o[s+1]-o[s]||1,u=(a-o[s])/l,d=e.p[s*2],f=e.p[s*2+1],p=e.p[s*2+2]-d,m=e.p[s*2+3]-f;return i.hx=p/l*n,i.hz=m/l*n,i.x=d+p*u-i.hz*r,i.z=f+m*u+i.hx*r,i.y=e.h?e.h[s]+(e.h[s+1]-e.h[s])*J(u):0,i}route(e,t,n,r,i,a,o=0,s=0){let c=this.nearest(e,t,n,70),l=this.nearest(r,i,NaN,160,e=>!e.br);if(!c||!l)return null;let u=new Map,d=new Map,f=[],p=new ev,m=(e,t,n,a)=>{t<(u.get(e)??1e9)&&(u.set(e,t),d.set(e,[n,a]),f.push(e),p.push(t+Math.hypot(e.x-r,e.z-i)/21,f.length-1))},h=a(c.e),g=c.tx*o+c.tz*s;if(c.e===l.e&&(!c.e.one||l.s>c.s))return this.mk([{e:c.e,dir:l.s>c.s?1:-1}],c,l,a);m(c.e.b,(c.e.len-c.s)*h+(g<-.3?6:0),null,c.e),m(c.e.a,c.s*h*(c.e.one?9:1)+(g>.3?6:0),null,c.e);let _=null,v=1e9,y=new Set,b=0;for(;p.n&&b++<6e4;){let[e,t]=p.pop(),n=f[t];if(y.has(n))continue;if(y.add(n),e>v)break;let r=u.get(n);if(n===l.e.a||n===l.e.b){let e=r+(n===l.e.a?l.s:l.e.len-l.s)*a(l.e)*(l.e.one&&n===l.e.b?9:1);e<v&&(v=e,_=n)}for(let e of n.es){let t=e.a===n?e.b:e.a;if(e.one&&e.a!==n)continue;let i=d.get(n)[1],o=.8;if(i===e)o=14;else{let t=this.dirAt(i,n),r=this.dirAt(e,n),a=t[0]*r[0]+t[1]*r[1];o=a>.75?12:a>-.3?2.2:.3}m(t,r+e.len*a(e)+o,n,e)}}if(!_)return null;let x=[],S=_;for(x.push({e:l.e,dir:_===l.e.a?1:-1});S;){let[e,t]=d.get(S);x.push({e:t,dir:t.b===S?1:-1}),S=e}return x.reverse(),this.mk(x,c,l,a)}mk(e,t,n,r){let i=[],a=0;e.forEach(({e:o,dir:s},c)=>{let l=0,u=o.len;if(c===0&&(s>0?l=t.s:u=t.s),c===e.length-1&&(s>0?u=n.s:l=n.s),u<l)return;a+=(u-l)*r(o)+1.2;let d=[],f={x:0,z:0,y:0,hx:0,hz:0},p=o.one?0:o.w*.24,m=e=>{this.pose(o,s>0?e:o.len-e,s,p,f),d.push(f.x,f.y,f.z)},h=[];for(let e=0;e<o.cum.length;e++)o.cum[e]>l+.5&&o.cum[e]<u-.5&&h.push(o.cum[e]);let g=[l,...h,u];s<0&&g.reverse();for(let e of g)m(e);i.push(...d)});let o=0;for(let e=3;e<i.length;e+=3)o+=Math.hypot(i[e]-i[e-3],i[e+2]-i[e-1]);return{pts:new Float32Array(i),len:o,eta:a,edges:e}}walls(e,t,n){let r=Math.floor(e/64),i=Math.floor(t/64),a=Math.floor(e/y0)+`_`+Math.floor(t/y0),o=a+`|`+r+`,`+i,s=this.bcache.get(o);if(s)return s;let c=this.tiles.get(a);if(!c)return new Float32Array;let l=[],u=r*64-14,d=u+64+28,f=i*64-14,p=f+64+28,m=e=>{let t=1e9,r=-1e9,i=1e9,a=-1e9,o=0,s=0;for(let n=0;n<e.length;n+=2)t=Math.min(t,e[n]),r=Math.max(r,e[n]),i=Math.min(i,e[n+1]),a=Math.max(a,e[n+1]),o+=e[n],s+=e[n+1];if(r<u||t>d||a<f||i>p)return;let c=e.length/2;if(!n(o/c,s/c))for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;l.push(e[t],e[t+1],e[n],e[n+1])}};for(let e of c.t.blds)m(e.p);let h=c.t.inf;for(let e=0;e<h.n;e++){let t=h.x[e],n=h.z[e];if(t<u-30||t>d+30||n<f-30||n>p+30)continue;let r=h.a[e]/256*Math.PI,i=Math.cos(r),a=Math.sin(r),o=h.w[e]/8,s=h.d[e]/8;m([t-i*o+a*s,n-a*o-i*s,t+i*o+a*s,n+a*o-i*s,t+i*o-a*s,n+a*o+i*s,t-i*o-a*s,n-a*o+i*s])}let g=new Float32Array(l);return this.bcache.set(o,g),g}},nv=class{nx;nz;ea;eb;ef;el;ep=[];adj;st;ready=!1;async load(){let e=new b0(await x0(`map/main.bin`)),t=e.v();this.nx=new Int32Array(t),this.nz=new Int32Array(t);let n=0,r=0;for(let i=0;i<t;i++)n+=e.z(),r+=e.z(),this.nx[i]=n,this.nz[i]=r;let i=e.v();this.ea=new Int32Array(i),this.eb=new Int32Array(i),this.ef=new Uint8Array(i),this.el=new Float32Array(i);let a=0,o=new Int32Array(t+1);for(let t=0;t<i;t++){a+=e.z();let n=a+e.z();this.ea[t]=a,this.eb[t]=n;let r=e.u();this.ef[t]=r,this.el[t]=e.v();let i=e.v(),s=new Float32Array((i+2)*2),c=s[0]=this.nx[a],l=s[1]=this.nz[a];for(let t=1;t<=i;t++)c+=e.z(),l+=e.z(),s[t*2]=c,s[t*2+1]=l;s[i*2+2]=this.nx[n],s[i*2+3]=this.nz[n],this.ep.push(s),o[a]++,o[n]++}this.st=new Int32Array(t+1);for(let e=0;e<t;e++)this.st[e+1]=this.st[e]+o[e];let s=this.st.slice();this.adj=new Int32Array(this.st[t]);for(let e=0;e<i;e++)this.adj[s[this.ea[e]]++]=e,this.adj[s[this.eb[e]]++]=e;this.ready=!0}near(e,t){let n=0,r=1e18;for(let i=0;i<this.nx.length;i++){let a=(this.nx[i]-e)**2+(this.nz[i]-t)**2;a<r&&(r=a,n=i)}return n}route(e,t,n,r){if(!this.ready)return null;let i=this.near(e,t),a=this.near(n,r),o=this.nx.length,s=new Float32Array(o).fill(1e9),c=new Int32Array(o).fill(-1),l=new ev,u=this.nx[a],d=this.nz[a];s[i]=0,l.push(0,i);let f=new Uint8Array(o);for(;l.n;){let[,e]=l.pop();if(!f[e]){if(f[e]=1,e===a)break;for(let t=this.st[e];t<this.st[e+1];t++){let n=this.adj[t],r=this.ef[n];if(r&16&&this.ea[n]!==e)continue;let i=this.ea[n]===e?this.eb[n]:this.ea[n],a=s[e]+this.el[n]/w0[r&7]+.7;a<s[i]&&(s[i]=a,c[i]=n,l.push(a+Math.hypot(this.nx[i]-u,this.nz[i]-d)/24,i))}}}if(s[a]>1e8)return null;let p=[],m=a,h=0;for(;m!==i;){let e=c[m],t=this.ep[e];if(h+=this.el[e],this.eb[e]===m)for(let e=t.length-2;e>=0;e-=2)p.push(t[e],t[e+1]);else for(let e=0;e<t.length;e+=2)p.push(t[e],t[e+1]);m=this.ea[e]===m?this.eb[e]:this.ea[e]}let g=new Float32Array(p.length);for(let e=0;e<p.length;e+=2)g[e]=p[p.length-2-e],g[e+1]=p[p.length-1-e];return{pts:g,len:h}}},rv=class{p=[];n=[];c=[];skip=!1;wh=[];tri(e,t,n,r,i){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=n[0]-e[0],l=n[1]-e[1],u=n[2]-e[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(!(m<1e-9)){d/=m,f/=m,p/=m;for(let a of[e,t,n])this.p.push(...a),this.n.push(d,f,p),this.c.push(r[0],r[1],r[2],i/10)}}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}box(e,t,n,r,i,a,o,s=2){let c=[e-r/2,e+r/2],l=[t-i/2,t+i/2],u=[n-a/2,n+a/2],d=(e,t,n)=>[c[e],l[t],u[n]];this.quad(d(1,0,0),d(1,1,0),d(1,1,1),d(1,0,1),o,s),this.quad(d(0,0,1),d(0,1,1),d(0,1,0),d(0,0,0),o,s),this.quad(d(0,1,0),d(0,1,1),d(1,1,1),d(1,1,0),o,s),this.quad(d(0,0,1),d(0,0,0),d(1,0,0),d(1,0,1),o,s),this.quad(d(0,0,1),d(1,0,1),d(1,1,1),d(0,1,1),o,s),this.quad(d(1,0,0),d(0,0,0),d(0,1,0),d(1,1,0),o,s)}loft(e,t,n,r=!0){for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1];for(let e=0;e<i.length-1;e++){let o=typeof n==`number`?n:n(r,e);o<0||this.quad(i[e],a[e],a[e+1],i[e+1],o===4?iv:o===2?av:t,o)}}if(r)for(let[r,i]of[[e[0],0],[e[e.length-1],1]])for(let e=1;e<r.length-1;e++)i?this.tri(r[0],r[e+1],r[e],t,typeof n==`number`?n:0):this.tri(r[0],r[e],r[e+1],t,typeof n==`number`?n:0)}wheel(e,t,n,r=.2,i=10){if(this.skip){this.wh.push([e,t,n,r]);return}let a=Math.sign(t)||1,o=(t,r,i)=>[e+Math.cos(t)*r,n+Math.sin(t)*r,i],s=t+a*r/2,c=t-a*r/2;for(let t=0;t<i;t++){let r=t/i*6.2832,l=(t+1)/i*6.2832,u=[o(r,n,c),o(l,n,c),o(l,n,s),o(r,n,s)];a<0?this.quad(u[0],u[1],u[2],u[3],ov,2):this.quad(u[3],u[2],u[1],u[0],ov,2);let d=[e,n,s],f=[o(r,n,s),o(l,n,s)];a>0?this.tri(d,f[0],f[1],ov,2):this.tri(d,f[1],f[0],ov,2);let p=[e,n,s+a*.012],m=[o(r,n*.56,s+a*.01),o(l,n*.56,s+a*.01)];a>0?this.tri(p,m[0],m[1],sv,2):this.tri(p,m[1],m[0],sv,2)}}arch(e,t,n){let r=Math.sign(t);for(let i=0;i<9;i++){let a=i/9*Math.PI,o=(i+1)/9*Math.PI,s=[e,n,t],c=[e+Math.cos(a)*n*1.2,n+Math.sin(a)*n*1.2,t],l=[e+Math.cos(o)*n*1.2,n+Math.sin(o)*n*1.2,t];r>0?this.tri(s,c,l,[.03,.03,.035],2):this.tri(s,l,c,[.03,.03,.035],2)}}geo(){let e=new po;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`aP`,new G(this.c,4)),e.computeBoundingSphere(),e}},iv=[.035,.05,.06],av=[.07,.07,.075],ov=[.025,.025,.027],sv=[.42,.42,.44],cv=[1,1,1],lv=[.6,.61,.63];function uv(e,t){let n=t.W/2,r=t.round??.1,i=(e,t,n,i)=>[[e,n,t*.9],[e,n+.14,t],[e,i-r*1.2,t],[e,i-r*.3,t-r*.7],[e,i,t-r*1.7],[e,i,-t+r*1.7],[e,i-r*.3,-t+r*.7],[e,i-r*1.2,-t],[e,n+.14,-t],[e,n,-t*.9]],a=t.L/2,o=-t.L/2,s=[i(o,n*.9,t.clr+.1,t.tail-.06),i(o+.16,n*.97,t.clr,t.tail),i(t.d,n,t.clr,t.belt),i(t.a,n,t.clr,t.belt),i(a-.5,n*.98,t.clr,t.hood),i(a-.12,n*.92,t.clr,t.nose),i(a,n*.84,t.clr+.1,t.nose-.12)];e.loft(s,cv,t.cladding?(e,t)=>t===0||t===8?2:0:0);let c=n*(t.boxy?.84:.76),l=n-r*.9,u=(e,t,n)=>[[e,t,n],[e,t,-n]],d=u(t.a,t.belt-.02,l),f=u(t.b,t.H,c),p=u(t.c,t.H,c),m=u(t.d,t.belt-.02,l);e.quad(d[0],d[1],f[1],f[0],iv,4),e.quad(m[1],m[0],p[0],p[1],iv,4),e.quad(d[0],f[0],p[0],m[0],iv,4),e.quad(d[1],m[1],p[1],f[1],iv,4);let h=(e,t,n)=>[[e,n-.06,t+.02],[e,n+.03,t-.1],[e,n+.03,-t+.1],[e,n-.06,-t-.02]];e.loft([h(t.c-.05,c,t.H-.02),h(t.c+.1,c,t.H+.01),h(t.b-.1,c,t.H+.01),h(t.b+.05,c,t.H-.02)],cv,0);for(let r of[1,-1]){let i=(t,n,i,a,o,s,c)=>{let l=.012*r,u=[[t-c/2,n,i*r+l],[t+c/2,n,i*r+l],[a+c/2,o,s*r+l],[a-c/2,o,s*r+l]];r>0?e.quad(u[0],u[1],u[2],u[3],cv,0):e.quad(u[3],u[2],u[1],u[0],cv,0)};i(t.a-.05,t.belt-.02,l,t.b-.03,t.H,c,.1),i(t.d+.08,t.belt-.02,l,t.c+.07,t.H,c,.2);let s=(t.b+t.c)/2-.1;i(s,t.belt-.02,l,s,t.H,c,.09);for(let i of[t.fx,t.rx])e.arch(i,r*(n+.006),t.r),e.wheel(i,r*(n-.1),t.r);e.box(a-.06,t.nose-.2,r*n*.62,.12,.15,.34,[.92,.92,.86],6),e.box(a-.1,t.nose-.2,r*n*.86,.14,.12,.1,[1,.5,.1],9),e.box(o+.02,t.tail-.22,r*n*.72,.1,.17,.3,[.55,.04,.03],8),e.box(t.a-.25,t.belt+.07,r*(n+.07),.1,.12,.16,cv,0),e.box((t.fx+t.rx)/2,t.clr+.32,r*(n+.004),(t.fx-t.rx)*.72,.035,.02,av,2),e.box(s-.25,t.belt-.14,r*(n+.006),.16,.03,.02,lv,2)}e.box(a+.02,t.clr+.16,0,.14,.17,t.W*.95,t.boxy?lv:av,2),e.box(o-.02,t.clr+.16,0,.14,.17,t.W*.95,t.boxy?lv:av,2),e.box(a+.005,t.nose-.2,0,.06,.13,t.W*.42,av,2),e.box(a+.1,t.clr+.2,0,.02,.12,.4,[.85,.85,.82],2),e.box(o-.1,t.clr+.24,0,.02,.12,.4,[.85,.85,.82],2),e.box(0,t.clr+.05,0,t.L*.9,.08,t.W*.8,ov,2)}var dv={old:{L:4.1,W:1.64,H:1.42,belt:.92,hood:.88,nose:.84,tail:.9,a:.78,b:.3,c:-.98,d:-1.32,r:.3,clr:.22,fx:1.25,rx:-1.22,round:.05,boxy:!0},sedan:{L:4.45,W:1.74,H:1.46,belt:.95,hood:.86,nose:.74,tail:.98,a:1.05,b:.22,c:-1.05,d:-1.72,r:.32,clr:.2,fx:1.38,rx:-1.3,round:.1},hatch:{L:3.8,W:1.68,H:1.5,belt:.95,hood:.88,nose:.76,tail:.96,a:.95,b:.22,c:-1.35,d:-1.72,r:.3,clr:.2,fx:1.2,rx:-1.18,round:.1},suv:{L:4.5,W:1.86,H:1.72,belt:1.12,hood:1.06,nose:.96,tail:1.1,a:.98,b:.3,c:-1.7,d:-2.05,r:.38,clr:.3,fx:1.38,rx:-1.36,round:.09,cladding:!0}};function fv(e,t,n,r,i,a=!1){let o=n/2,s=t/2,c=-t/2,l=(e,t,n,r)=>[[e,n,t],[e,r-.12,t-.02],[e,r,t-.14],[e,r,-t+.14],[e,r-.12,-t+.02],[e,n,-t]],u=a?1.15:1.02,d=s-i*.35;e.loft([l(c,o*.97,.3,u),l(c+.1,o,.26,u),l(s-i,o,.26,u),l(s-.1,o*.97,.28,u-(a?0:.1)),l(s,o*.92,.32,u-(a?.05:.25))],cv,0);let f=(e,t,n)=>[[e,t,n],[e,t,-n]],p=f(a?s-.04:d,u-.03,o*.96),m=f(s-i-(a?-0:.1),r-.1,o*.9),h=f(c+.1,r-.1,o*.92),g=f(c+.03,u-.03,o*.97);e.quad(p[0],p[1],m[1],m[0],iv,4),e.quad(g[1],g[0],h[0],h[1],iv,4),e.quad(p[0],m[0],h[0],g[0],iv,4),e.quad(p[1],g[1],h[1],m[1],iv,4);let _=(e,t,n)=>[[e,n-.2,t],[e,n-.02,t-.08],[e,n+.02,-0],[e,n-.02,-t+.08],[e,n-.2,-t]];e.loft([_(c+.06,o*.93,r),_(s-i-.05,o*.91,r)],cv,0);let v=Math.max(3,Math.round(t/1.25));for(let n of[1,-1]){for(let t=0;t<=v;t++){let a=c+.08+(s-i-.1-c)*t/v,l=t===0?.3:.11,d=[[a-l/2,u-.03,n*(o*.97+.012)],[a+l/2,u-.03,n*(o*.97+.012)],[a+l/2,r-.15,n*(o*.92+.012)],[a-l/2,r-.15,n*(o*.92+.012)]];n>0?e.quad(...d,cv,0):e.quad(d[3],d[2],d[1],d[0],cv,0)}let l=a?.48:.33;for(let t of[s-(a?2.2:.95),c+(a?2.3:1)])e.arch(t,n*(o+.006),l),e.wheel(t,n*(o-.1),l);e.box(s-.04,.78,n*o*.7,.12,.2,.3,[.92,.92,.86],6),e.box(s-.06,.6,n*o*.8,.12,.08,.18,[1,.5,.1],9),e.box(c+.02,.95,n*o*.86,.08,.34,.14,[.55,.04,.03],8),e.box(s-.5,u+.3,n*(o+.12),.08,.26,.14,av,2),e.box(-.2,.62,n*(o+.005),t*.72,.05,.02,a?[.9,.9,.86]:[.1,.25,.6],2)}e.box(s+.02,.38,0,.14,.2,n*.96,av,2),e.box(c-.02,.38,0,.14,.2,n*.96,av,2),e.box(0,.28,0,t*.92,.1,n*.8,ov,2)}function pv(e,t,n,r,i,a=!0){e.box(t,n+.3,r,.24,.55,.4,i,2),e.box(t+.02,n+.7,r,.2,.24,.19,[.45,.28,.19],2),e.box(t-.02,n+.8,r,.23,.1,.21,[.04,.03,.03],2),a&&e.box(t+.2,n+.02,r,.5,.16,.36,[.08,.1,.16],2),e.box(t+.25,n+.42,r+.22,.45,.1,.1,i,2),e.box(t+.25,n+.42,r-.22,.45,.1,.1,i,2)}var mv=[`old`,`sedan`,`hatch`,`suv`,`micro`,`suzuki`,`bus`,`pickup`,`tuktuk`,`moto`,`cart`,`taxi`,`taxiold`,`truck`],hv={old:[4.1,1.64,1.42],sedan:[4.45,1.74,1.46],hatch:[3.8,1.68,1.5],suv:[4.5,1.86,1.72],micro:[4.9,1.82,2.15],suzuki:[3.4,1.5,1.85],bus:[10.5,2.5,3.1],pickup:[4.9,1.75,2.2],tuktuk:[2.65,1.3,1.72],moto:[2,.7,1.6],cart:[3.6,1.4,1.6],taxi:[4.45,1.74,1.62],taxiold:[4.1,1.64,1.6],truck:[7.4,2.3,3]};function gv(e,t=new rv){let n=(e,n,r,i,a=.09)=>{for(let o of[1,-1]){let s=Math.round((i-r)/a/1.2),c=(i-r)/s;for(let i=0;i<s;i++)for(let s=0;s<2;s++){let l=i+s&1,u=r+i*c,d=n+s*a,f=[[u,d,o*(e+.012)],[u+c,d,o*(e+.012)],[u+c,d+a,o*(e+.012)],[u,d+a,o*(e+.012)]],p=l?[.03,.03,.03]:[.92,.92,.9];o>0?t.quad(...f,p,2):t.quad(f[3],f[2],f[1],f[0],p,2)}}};if(e===`old`)uv(t,dv.old);else if(e===`sedan`)uv(t,dv.sedan);else if(e===`hatch`)uv(t,dv.hatch);else if(e===`suv`){uv(t,dv.suv);for(let e of[.6,-.6])t.box(-.65,1.8,e,1.6,.05,.05,av,2)}else if(e===`taxi`)uv(t,dv.sedan),n(dv.sedan.W/2,.62,-1.55,1.75),t.box(-.35,1.56,0,.2,.17,.62,[1,.95,.8],10);else if(e===`taxiold`){uv(t,dv.old);let e=dv.old.W/2;for(let n of[1,-1])for(let[r,i]of[[1.62,2],[-2,-1.62]])t.box((r+i)/2,.6,n*(e*.98+.01),i-r,.5,.02,[.93,.92,.88],2);t.box(1.72,.885,0,.62,.02,1.5,[.93,.92,.88],2),t.box(-1.72,.925,0,.6,.02,1.5,[.93,.92,.88],2),t.box(-.35,1.53,0,.18,.17,.5,[1,.8,.25],10),t.box(-.55,1.5,0,1,.04,1.1,lv,2)}else if(e===`micro`)fv(t,4.9,1.82,2.15,.75);else if(e===`suzuki`)fv(t,3.4,1.5,1.85,.5);else if(e===`bus`)fv(t,10.5,2.5,3.1,.12,!0),t.box(5.27,2.72,0,.06,.3,1.5,[1,.6,.1],10),t.box(-2,3.14,0,1.8,.24,1.4,[.8,.8,.78],2);else if(e===`pickup`||e===`truck`){let n=e===`truck`?1.45:1,r=hv[e][0],i=hv[e][1],a=r/2,o=i/2,s=r*.34,c=(e,t,n,r)=>[[e,n,t],[e,r,t-.05],[e,r,-t+.05],[e,n,-t]],l=1.02*n;t.loft([c(a-s,o*.97,.35,l),c(a-.7,o*.97,.35,l),c(a-.05,o*.92,.35,.92*n),c(a,o*.88,.4,.78*n)],cv,0);let u=1.62*n,d=[[a-.75,l,o*.92],[a-.75,l,-o*.92]],f=[[a-1.15,u,o*.84],[a-1.15,u,-o*.84]],p=[[a-s,u,o*.84],[a-s,u,-o*.84]],m=[[a-s,l,o*.94],[a-s,l,-o*.94]];t.quad(d[0],d[1],f[1],f[0],iv,4),t.quad(d[0],f[0],p[0],m[0],iv,4),t.quad(d[1],m[1],p[1],f[1],iv,4),t.quad(m[1],m[0],p[0],p[1],cv,0),t.box(a-(1.15+s)/2,u+.02,0,s-1.1,.06,i*.86,cv,0);let h=(-a+a-s)/2,g=r-s;t.box(h,.72*n,0,g,.12,i,[.35,.28,.2],2);for(let e of[1,-1]){t.box(h,+n,e*(o-.04),g,.5*n,.06,cv,0);for(let r of[a-.85*n,-a+.95*n])t.wheel(r,e*(o-.12),.34*(n>1?1.35:1));t.box(a-.03,.72*n,e*o*.7,.1,.18,.28,[.92,.92,.86],6),t.box(-a,.75*n,e*o*.8,.06,.16,.22,[.55,.04,.03],8),t.box(a-.06,.56*n,e*o*.7,.1,.08,.2,[1,.5,.1],9)}if(t.box(-a+.03,+n,0,.06,.5*n,i,cv,0),t.box(a+.02,.45,0,.12,.2,i*.95,av,2),e===`pickup`){let e=[[.75,.32,.08],[.35,.5,.12],[.7,.1,.08]];for(let n=0;n<3;n++)for(let r=0;r<2;r++)t.box(h-.9+n*.9,1.28+0*r,r?.4:-.4,.82,.66,.72,e[(n+r)%3],2);t.box(h,1.78,0,2.3,.36,1.3,[.55,.45,.28],2)}else t.box(h,2.1,0,g-.1,1.6,i-.1,[.62,.5,.32],2),t.box(h,2.95,0,g-.4,.16,i-.4,[.2,.32,.5],2)}else if(e===`tuktuk`){t.box(-.35,.55,0,1.75,.45,1.3,cv,0),t.box(.75,.5,0,.7,.36,.62,cv,0),t.box(1,.85,0,.16,.75,.5,cv,0),t.quad([.98,1.2,.55],[.98,1.2,-.55],[.62,1.7,-.55],[.62,1.7,.55],iv,4),t.box(-.35,1.7,0,2,.07,1.32,[.06,.06,.06],2),t.box(-1.22,1.15,0,.07,1.1,1.26,[.06,.06,.06],2);for(let e of[1,-1])t.box(.58,1.2,e*.6,.05,1,.05,ov,2),t.box(-.3,1.2,e*.62,.05,1,.04,ov,2),t.wheel(-.8,e*.52,.25,.16,8),t.box(-1.26,.62,e*.5,.05,.14,.16,[.55,.04,.03],8),t.box(-.35,.78,e*.66,1.7,.06,.02,[1,.85,.1],2);t.wheel(1.05,.05,.25,.12,8),t.wheel(1.05,-.05,.25,.12,8),t.box(1.1,.95,0,.1,.18,.2,[.92,.92,.86],6),pv(t,.15,.75,0,[.2,.35,.55])}else if(e===`moto`)t.wheel(.68,.03,.31,.08,9),t.wheel(.68,-.03,.31,.08,9),t.wheel(-.66,.04,.31,.1,9),t.wheel(-.66,-.04,.31,.1,9),t.box(0,.5,0,.7,.24,.22,av,2),t.box(.15,.76,0,.45,.2,.26,cv,0),t.box(-.35,.76,0,.7,.1,.26,ov,2),t.box(.52,.72,0,.08,.7,.06,lv,2),t.box(.5,1.05,0,.05,.05,.7,ov,2),t.box(.68,.9,0,.1,.16,.16,[.92,.92,.86],6),t.box(-.78,.76,0,.05,.08,.14,[.55,.04,.03],8),pv(t,-.12,.82,0,[.62,.2,.14]),t.box(-.68,1.05,0,.42,.45,.46,[.75,.2,.05],2);else if(e===`cart`){t.box(-.7,.75,0,2.1,.1,1.35,[.36,.22,.11],2);for(let e of[1,-1]){t.box(-.7,.95,e*.66,2.1,.3,.05,[.5,.3,.12],2),t.wheel(-.7,e*.74,.42,.1,10),t.box(.95,.72,e*.3,1.5,.06,.06,[.36,.22,.11],2);for(let n of[.85,1.55])t.box(n,.3,e*.14,.1,.62,.1,[.36,.34,.32],2)}t.box(1.2,.85,0,1,.5,.42,[.45,.42,.4],2),t.box(1.8,1.15,0,.3,.5,.2,[.42,.39,.37],2),t.box(2.02,1.32,0,.42,.2,.18,[.42,.39,.37],2),t.box(1.78,1.5,.08,.06,.22,.05,[.35,.32,.3],2),t.box(1.78,1.5,-.08,.06,.22,.05,[.35,.32,.3],2);let e=[[.75,.3,.05],[.3,.5,.1],[.7,.08,.06],[.8,.65,.1]];for(let n=0;n<4;n++)t.box(-1.4+n*.42,1.08,n&1?.25:-.25,.4,.4,.6,e[n],2);pv(t,.15,.82,0,[.75,.72,.64])}return t.geo()}function _v(e){let t=new rv,[n,r,i]=hv[e],a=e===`micro`||e===`bus`||e===`suzuki`||e===`truck`,o=e===`tuktuk`||e===`moto`||e===`cart`,s=a?i*.48:.9;t.box(0,(s+.22)/2,0,n,s-.2,r,cv,o?2:0),a?(t.box(-.15,s+(i-s)*.36,0,n-.5,(i-s)*.72,r*.95,iv,4),t.box(-.15,i-.12,0,n-.4,.26,r*.95,cv,0)):(t.box(-.25,s+.22,0,n*.5,.46,r*.84,iv,4),t.box(-.3,s+.48,0,n*.36,.08,r*.8,cv,0));for(let e of[1,-1])t.box(n/2,.68,e*r*.34,.06,.16,.3,[.92,.92,.86],6),t.box(-n/2,.74,e*r*.36,.06,.16,.26,[.55,.04,.03],8),t.box(n*.3,.28,e*r*.46,.6,.5,.12,ov,2),t.box(-n*.3,.28,e*r*.46,.6,.5,.12,ov,2);return e===`taxi`&&t.box(-.35,1.56,0,.2,.17,.62,[1,.95,.8],10),t.geo()}var vv=(()=>{let e=[[.86,.86,.84],[.82,.82,.8],[.55,.56,.57],[.38,.39,.41],[.05,.05,.055],[.42,.05,.05],[.07,.13,.3],[.52,.46,.34],[.1,.22,.16],[.62,.63,.62]];return{old:[[.6,.54,.4],[.16,.3,.42],[.5,.12,.08],[.75,.72,.62],[.2,.32,.2],[.62,.4,.12]],sedan:e,hatch:[...e,[.6,.1,.06],[.1,.32,.5]],suv:e,micro:[[.86,.86,.84],[.84,.84,.82],[.8,.82,.84],[.5,.62,.72]],suzuki:[[.86,.86,.84],[.16,.4,.6],[.8,.3,.1]],bus:[[.62,.07,.05],[.08,.3,.5],[.1,.42,.28],[.85,.85,.82]],pickup:[[.8,.8,.78],[.12,.28,.5],[.5,.09,.06]],tuktuk:[[.05,.05,.05],[.5,.05,.04],[.85,.6,.05],[.06,.2,.5]],moto:[[.5,.04,.03],[.04,.04,.05],[.05,.15,.45]],cart:[[1,1,1]],taxi:[[.88,.88,.86]],taxiold:[[.035,.035,.04]],truck:[[.6,.1,.06],[.1,.3,.55],[.8,.55,.1]]}})(),yv={taxiold:[-1.32,.92,-.98,1.42,.62],taxi:[-1.72,.95,-1.05,1.46,.62],suv:[-2.05,1.12,-1.7,1.72,.7],micro:[-2.44,1.05,-2.35,2.02,.78],tuktuk:[-1.27,.95,-1.27,1.6,.55]};function bv(e,t){let n=new rv;n.wheel(0,.001,e,t,14);for(let t=0;t<n.p.length;t+=3)n.p[t+1]-=e;for(let r=0;r<5;r++){let i=r/5*6.283;n.box(Math.cos(i)*e*.3,Math.sin(i)*e*.3,t/2+.015,e*.2,e*.2,.02,[.1,.1,.11],2)}return n.geo()}var xv=(e=.3)=>({loose:!1,wreck:!1,vx:0,vz:0,w:0,up:0,vup:0,roll:0,vroll:0,pitch:0,vpitch:0,dmg:[0,0,0,0],spin:0,steerA:0,dirt:e}),Sv=14,Cv=(e,t)=>(Math.floor(e/Sv)+32768)*65536+(Math.floor(t/Sv)+32768),wv=e=>{e=(e+24)%24;let t=(t,n)=>Math.exp(-((e-t)**2)/(2*n*n));return J(.16+.3*t(8.5,1.1)+.36*t(16.2,1.6)+.14*t(21,2)-.2*t(3.6,1.8),.01,1)},Tv=e=>J(.06+(Math.abs((e-3.7+36)%24-12)-1.3)/3.6,.06,1),Ev={0:[9,26,13,9,9,3,3,3,0,9,.4,15,0],1:[14,12,8,2,16,9,1,8,22,12,3,5,1],2:[10,28,14,12,10,4,3,4,2,9,.3,10,.5],3:[9,30,14,14,7,3,3,3,0,7,.2,10,0],4:[8,30,15,18,3,2,1,3,0,8,.2,10,0],5:[3,28,12,34,5,1,1,5,2,5,0,5,2],6:[3,34,16,26,4,1,2,3,0,4,0,5,1],7:[14,12,8,3,14,10,2,9,9,15,6,9,0],8:[2,32,10,34,3,0,5,4,0,2,0,3,6],9:[8,18,8,10,14,4,3,14,2,5,.5,4,14]},ey=[`old`,`sedan`,`hatch`,`suv`,`micro`,`suzuki`,`bus`,`pickup`,`tuktuk`,`moto`,`cart`,`taxi`,`truck`].map(e=>mv.indexOf(e)),ty={bus:.8,truck:.75,cart:.28,tuktuk:.72,moto:1.15,micro:1.12,taxi:1.05},ny={micro:.95,bus:.9,tuktuk:.8,taxi:.75,truck:.85,moto:.7,cart:.3,suv:.55},ry=1,Y={x:0,z:0,y:0,hx:0,hz:0},iy={x:0,z:0,y:0,hx:0,hz:0},ay=class{g;zones;cap;R;vs=[];hash=new Map;near=[];parked=[];nt=0;t=0;extra=[];mood={hour:15,density:1,speed:1,empty:0,rain:0,officer:!1};onHonk=()=>{};hot=[];frame=0;fair=0;Re=0;want=[];constructor(e,t,n,r){this.g=e,this.zones=t,this.cap=n,this.R=r,this.Re=r}jamAt(e){let t=this.zones[e.zone],n=[.62,.8,1,.98,.85,.34][e.cls],r=function(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return p1(p1(v1(n,r),v1(n+1,r),o),p1(v1(n,r+1),v1(n+1,r+1),o),s)}(e.mx/420+7.3,e.mz/420+this.mood.hour*.22),i=wv(this.mood.hour)*(.35+.75*t.jam)*n*(.35+1.15*r)*1.18*this.mood.density;for(let t of this.hot){let n=Math.hypot(e.mx-t.x,e.mz-t.z);n<t.r&&(i+=t.k*(1-n/t.r))}return J(i*(1-this.mood.empty))}cost(e){return t=>1/(w0[t.cls]*(t.link?.7:1)*(e?1-.82*this.jamAt(t):.85))}lanesOf(e){let t=this.hasPark(e)?2:0,n=e.one?e.w-.8-t:e.w/2-.3-(t&&e.w<11?t/2:t),r=Math.max(1,Math.min(6,Math.floor(n/2.7)));return{n:r,lw:n/r,use:n}}laneLat(e,t){let{lw:n}=this.lanesOf(e);return e.one?-e.w/2+.4+(t+.5)*n:this.hasPark(e)&&e.w<11?-.8+(t+.5)*n:.2+(t+.5)*n}hasPark(e){return!e.br&&!e.link&&!e.rb&&(e.cls===5?e.w>=5.4:e.cls===4&&this.zones[e.zone].jam>.55)}parkedOf(e){if(e.park)return e.park;let t=e.park=[];if(!this.hasPark(e))return t;let n=this.zones[e.zone],r=J(.3+n.jam*.55)*(n.style===6||n.style===5?.6:1),i=Ev[n.style];for(let n=Math.max(9,e.a.r+7);n<e.len-Math.max(9,e.b.r+7);n+=6){let a=v1(e.mx*4+n*13,e.mz*4);if(a>r)continue;let o=v1(n*7+e.mz,e.mx)*i.slice(0,6).reduce((e,t)=>e+t,0),s=0;for(;s<5&&(o-=i[s])>0;)s++;let c=ey[s],l=hv[mv[c]];l[0]>5.2||(this.g.pose(e,n,1,e.w/2-l[1]/2-.1+(a-.3)*.25,Y),t.push({x:Y.x,z:Y.z,h:Math.atan2(Y.hz,Y.hx)+(v1(n,9)-.5)*.09+(v1(n,3)<.2?Math.PI:0),t:c,c:v1(n*3,e.mx)*97|0,hl:l[0]/2,hw:l[1]/2}))}return t}put(e){let t=e.hl>3?e.hl:0,n=Cv(e.x,e.z),r=this.hash.get(n);if(r||this.hash.set(n,r=[]),r.push(e),t)for(let r of[-1,1]){let i=Cv(e.x+e.hx*t*.7*r,e.z+e.hz*t*.7*r);if(i!==n){let t=this.hash.get(i);t||this.hash.set(i,t=[]),t.includes(e)||t.push(e)}}}around(e,t,n,r){let i=Math.floor((e-n)/Sv),a=Math.floor((e+n)/Sv),o=Math.floor((t-n)/Sv),s=Math.floor((t+n)/Sv);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.hash.get((e+32768)*65536+(t+32768));if(n)for(let e of n)r(e)}}green(e,t,n){let r=Math.abs(g1(e.ax,Math.atan2(n,t))),i=r<.8||r>2.34?0:1,a=(this.t+e.ph)%52;return i===0?a<23.5:a>26&&a<49.5}out(e,t,n,r){let i=null,a=0;for(let o of e.es){if(o===t&&e.es.length>1)continue;let s=o.a===e?1:-1;if(o.one&&s<0||Math.abs(e.y-e.y)>2)continue;let c=this.g.dirAt(o,e),l=c[0]*n+c[1]*r;if(l<-.86&&e.es.length>2)continue;let u=(l>.8?5:l>.2?2:.8)*[7,6,5,3.4,2,.42][o.cls]*(o.link?.5:1);t.cls===5&&o.cls<5&&(u*=3),o.len<6&&o.b.es.length<2||(a+=u,Math.random()*a<u&&(i=[o,s]))}if(!i&&e.es.length){let t=e.es.find(t=>!(t.one&&t.a!==e));t&&(i=[t,t.a===e?1:-1])}return i}trim(e,t){return Math.min(e.r+.5,t.len*.42)}plan(e){let t=e.dir>0?e.e.b:e.e.a,n=this.g.dirAt(e.e,t),r=this.out(t,e.e,-n[0],-n[1]);if(!r){e.dead=!0;return}e.ne=r[0],e.nd=r[1];let i=this.lanesOf(e.ne),a=this.g.dirAt(e.ne,t),o=-n[0]*a[1]+n[1]*a[0],s=Math.random()*i.n|0;if(o>.5)s=i.n-1;else if(o<-.5)s=0;else{let t=this.lanesOf(e.e),n=0,r=9;for(let i=0;i<t.n;i++){let t=Math.abs(this.laneLat(e.e,i)-e.lat);t<r&&(r=t,n=i)}s=Math.min(i.n-1,Math.round((n+.5)/t.n*i.n-.5))}e.nlat=this.laneLat(e.ne,s)+(Math.random()-.5)*.5,e.blink=o>.5?1:o<-.5?-1:0}spawn(e,t,n,r){let i=Ev[this.zones[e.zone].style],a=0,o=0,s=e.cls===5;for(let t=0;t<i.length;t++)s&&(t===6||t===12)||e.cls<2&&(t===8||t===10)||(o+=i[t]);let c=Math.random()*o;for(let t=0;t<i.length&&!((!s||t!==6&&t!==12)&&!(e.cls<2&&(t===8||t===10))&&(a=t,(c-=i[t])<=0));t++);let l=ey[a],u=mv[l],d=hv[u],f=this.laneLat(e,r)+(Math.random()-.5)*.6;this.g.pose(e,t,n,f,Y);let p=!0;if(this.around(Y.x,Y.z,12,e=>{if(!p||Math.abs(e.y-Y.y)>2)return;let t=e.x-Y.x,n=e.z-Y.z,r=Math.abs(t*Y.hx+n*Y.hz),i=Math.abs(-t*Y.hz+n*Y.hx);r<e.hl+d[0]/2+1&&i<e.hw+d[1]/2+.25&&(p=!1)}),!p)return null;let m=vv[u],h={x:Y.x,z:Y.z,y:Y.y,hx:Y.hx,hz:Y.hz,v:2,hl:d[0]/2,hw:d[1]/2,kind:0,t:l,c:m[Math.random()*m.length|0],e,dir:n,s:t,lat:f,latT:f,nerve:J((ny[u]??.45)+(Math.random()-.5)*.5),pace:(ty[u]??1)*(.85+Math.random()*.3),con:null,ne:null,nd:1,nlat:0,wait:0,honk:Math.random()*4,brake:0,blink:0,think:Math.random(),gap:99,lv:0,yieldT:0,ox:0,oz:0,hitT:0,dead:!1,id:ry++,passed:0,tick:Math.random()*3|0,crossW:0,angry:0,blk:null,held:!1,passT:0,freeT:0,dyn:xv(Math.random())};return e.n++,this.vs.push(h),this.put(h),h}refresh(e,t){this.near.length=0;for(let n of this.g.edges.values())Math.hypot(n.mx-e,n.mz-t)-n.len/2<this.R&&this.near.push(n);this.parked.length=0;for(let n of this.near)if(!(Math.hypot(n.mx-e,n.mz-t)-n.len/2>Math.min(130,this.R)))for(let r of this.parkedOf(n))Math.abs(r.x-e)+Math.abs(r.z-t)<170&&this.parked.push({x:r.x,z:r.z,y:0,hx:Math.cos(r.h),hz:Math.sin(r.h),v:0,hl:r.hl,hw:r.hw,kind:2,t:r.t,c:vv[mv[r.t]][r.c%vv[mv[r.t]].length]})}demand(e){let t=new Float32Array(Math.ceil(this.R/10)+1),n=[];for(let r of this.near){r.jam=this.jamAt(r);let i=this.lanesOf(r),a=r.cls===5?p1(95,22,r.jam):p1(78,8.4,r.jam**.9),o=Tv(this.mood.hour)*(i.n*(r.one?1:2)*r.len/a/8)*(r.link?.5:1)*(1-this.mood.empty*.97),s=new Float32Array(8);for(let n=0;n<8;n++)this.g.pose(r,(n+.5)/8*r.len,1,0,iy),s[n]=Math.hypot(iy.x-e.x,iy.z-e.z),s[n]<this.R&&(t[s[n]/10|0]+=o);n.push([r,o,s])}let r=0,i=this.R;for(let e=0;e<t.length;e++)if((r+=t[e])>this.cap){i=e*10+5;break}i=J(i,Math.min(78,this.R),this.R),this.Re=Math.abs(this.Re-i)>60?i:p1(this.Re,i,.35);let a=0;this.want=[];for(let[e,t,r]of n){let n=0;for(let e of r)e<this.Re&&n++;n&&this.want.push([e,t*n]),a+=t*n}this.fair=Math.min(1,this.cap/(a||1))}fill(e,t,n=!1){let r=this.want,i=this.fair,a=n?6e3:12;for(let o=0;o<a&&this.vs.length<this.cap;o++){let[a,o]=r[Math.random()*r.length|0]||[];if(!a||!this.g.edges.has(a.id))break;let s=o*i;if(a.n>=Math.floor(s)+ +(Math.random()<s%1))continue;let c=this.lanesOf(a),l=a.one||Math.random()<.5?1:-1,u=this.trim(a.a,a)+2,d=a.len-this.trim(a.b,a)-2;if(d<=u)continue;let f=u+Math.random()*(d-u);this.g.pose(a,f,l,0,iy);let p=Math.hypot(iy.x-e.x,iy.z-e.z);p>this.Re||(n?p<11:p<45||p<this.Re*.8&&t(iy.x,iy.z))||this.spawn(a,f,l,Math.random()*c.n|0)}}reset(){for(let e of this.vs)e.e.n--;this.vs.length=0}nudge(e,t){let n=0;for(let r of this.vs){let i=r.x-e.x,a=r.z-e.z;Math.hypot(i,a)>16||Math.abs(r.y-e.y)>2||(Math.random()<(1.15-r.nerve)*t?(r.yieldT=2.6,n++):Math.random()<.35&&(r.honk=Math.min(r.honk,.3+Math.random())))}return n}update(e,t,n){this.t+=e,this.frame++,(this.nt-=e)<=0&&(this.nt=.6,this.refresh(t.x,t.z),this.demand(t)),this.hash.clear();for(let e of this.vs)this.put(e);for(let e of this.parked)this.put(e);for(let e of this.extra)this.put(e);this.put(t),this.fill(t,n);for(let r=this.vs.length-1;r>=0;r--){let i=this.vs[r],a=Math.hypot(i.x-t.x,i.z-t.z);i.dead||a>this.Re*1.12+14||!this.g.edges.has(i.e.id)||i.crossW>11&&a>30&&!n(i.x,i.z)?(i.e.n--,this.vs[r]=this.vs[this.vs.length-1],this.vs.pop()):((this.frame+i.tick)%3==0&&this.sense(i,t,e*3),this.move(i,e,t))}}sense(e,t,n){let r=e.e;e.think-=n;let i=e.con?0:r.len-this.trim(e.dir>0?r.b:r.a,r)-e.s,a=5+e.v*1.7+e.hl,o=60,s=0,c=!1,l=!1,u=0,d=e.con||i<a,f=e.hx,p=e.hz;if(e.con){let t=e.con;(e.s+5)/t.len;let n=t.x3-e.x,r=t.z3-e.z,i=Math.hypot(n,r);if(i>3){f=p1(f,n/i,.55),p=p1(p,r/i,.55);let e=Math.hypot(f,p)||1;f/=e,p/=e}}e.blk=null;let m=e.yieldT>0?1.5:p1(.95,.12,e.nerve);if(this.around(e.x+f*a*.5,e.z+p*a*.5,a*.6+3,t=>{if(t===e||Math.abs(t.y-e.y)>2.2)return;let i=t.x-e.x,a=t.z-e.z,l=i*f+a*p;if(l<-1||e.freeT>0&&t.kind===0)return;let h=-i*p+a*f,g=Math.abs(t.hx*f+t.hz*p),_=Math.abs(-t.hx*p+t.hz*f),v=g*t.hw+_*t.hl,y=g*t.hl+_*t.hw,b=t.kind===0&&t.e===r&&!t.con&&!e.con;if(b&&t.dir!==e.dir&&Math.abs(h)>e.hw+v-.15||t.kind===0&&!b&&!d&&!t.con&&t.e!==e.ne&&Math.abs(h)>e.hw+v)return;let x=t.kind===1?m:t.kind===3?.5:b?.12:p1(.4,.05,e.nerve),S=e.hw+v+(t.kind===2?.1:x)-Math.abs(h);if(S<=0)return;if(t.kind===2&&(e.con||S<.35||e.wait>2.5)){e.con||(e.latT=J(e.lat+(h>0?-1:1)*Math.min(1.2,S+.1),-r.w/2+e.hw,r.w/2-e.hw));return}let C=l-e.hl-y;if(C<-Math.min(e.hl,1.6)&&t.kind!==1)t.kind===0&&!e.con&&l>.05&&S>.3&&t.hx*f+t.hz*p>.6&&(o=Math.min(o,.3),s=Math.min(s,t.v*.6),e.blk=t);else if(t.kind===1&&C<-.4&&S<x)u=Math.max(u,S);else{if(t.kind===0&&!(g>.6&&t.hx*f+t.hz*p>0)){let i=e.nerve+e.id%97*.004>t.nerve+t.id%97*.004;if(e.passT>0)return;if(e.crossW>(i?.8:3)){e.passT=3.5,e.crossW=0;return}g>.7&&h<.6&&(e.latT=Math.min(r.w/2-e.hw-.1,e.latT+n*.8))}if(C<o&&(o=C,e.blk=t,s=t.v*(t.hx*f+t.hz*p),c=t.kind===0&&!(g>.6&&t.hx*f+t.hz*p>0),S<.5&&t.kind!==3)){let t=h>0?-1:1;e.latT=J(e.latT+t*Math.min(.35,S)*n*2,-r.w/2+e.hw+.1,r.w/2-e.hw-.1)}}}),!e.con&&i<30&&i>-1){let t=e.dir>0?r.b:r.a;if(t.ctl){let n=this.g.dirAt(r,t);if(!this.green(t,n[0],n[1])&&!(e.nerve>.93&&i<4&&!this.mood.officer)){let t=i-e.hl-.6;t>-2.5&&t<o&&(e.blk=null,o=Math.max(t,.2),s=0)}}}if(!e.con&&e.ne&&i<7&&i>-1.5&&this.g.edges.has(e.ne.id)){let t=e.dir>0?r.b:r.a;if(t.es.length>2){this.g.pose(e.ne,Math.min(e.ne.len/2,this.trim(t,e.ne)+e.hl),e.nd,e.nlat,iy);let{x:n,z:r,hx:a,hz:c}=iy,u=!1,d=null;this.around(n,r,7,t=>{if(u||t===e||t.kind>1||t.v>1.2||Math.abs(t.y-e.y)>2)return;let i=t.x-n,o=t.z-r,s=i*a+o*c,l=Math.abs(-i*c+o*a);t.hx*a+t.hz*c>.6&&l<t.hw+e.hw&&s>-t.hl-e.hl-.5&&s<t.hl+e.hl&&(u=!0,d=t)}),u&&e.freeT<=0&&i-.4<o&&(o=Math.max(.15,i-.4),s=0,l=!0,e.blk=d)}}if(e.wait>5&&e.freeT<=0&&(this.frame+e.id)%5==0){let t=e.blk;for(let n=0;t&&t.kind===0&&n<40;n++){if(t===e){e.freeT=2.6,e.wait=0;break}t=t.blk}}if(e.held=l,e.gap=o,e.lv=s,u>0&&e.nerve<.8&&(e.gap=Math.min(e.gap,3.5+e.nerve*4)),e.v<.35?e.wait+=n:e.wait=Math.max(0,e.wait-n*2),e.v<.3&&c&&!l?e.crossW+=n:e.crossW=Math.max(0,e.crossW-n*3),e.think<=0&&!e.con){if(e.think=.7+Math.random()*.9,e.ne||this.plan(e),o<9+e.v&&s<e.v*.8+1.2&&i>10){let t=this.lanesOf(r),n=Math.random()<.5?1:-1;for(let i of[n,-n]){let n=e.lat+i*t.lw*.95,a=this.laneLat(r,0)-.6,o=this.laneLat(r,t.n-1)+.5;if(n<a||n>o)continue;let s=!0;if(this.around(e.x,e.z,13,n=>{if(!s||n===e||n.kind===3||Math.abs(n.y-e.y)>2)return;let r=n.x-e.x,a=n.z-e.z,o=r*e.hx+a*e.hz,c=-r*e.hz+a*e.hx-i*t.lw*.95;Math.abs(c)<e.hw+n.hw+.15&&o>-n.hl-e.hl-1.5-Math.max(0,n.v-e.v)*.8&&o<n.hl+e.hl+2.2&&(s=!1)}),s){e.latT=n,e.blink=i;break}}}else Math.abs(e.latT-e.lat)<.2&&(e.blink=e.ne&&i<30?e.blink:0,Math.random()<.3&&(e.latT=J(e.latT+(Math.random()-.5)*.7,this.laneLat(r,0)-.5,this.laneLat(r,9)>0?this.laneLat(r,this.lanesOf(r).n-1)+.4:e.latT)))}if((e.honk-=n)<=0){let t=e.wait>1.2||o<4&&e.v>2;e.honk=t?1.6+Math.random()*7/(.4+e.nerve):5+Math.random()*12,(t||Math.random()<.12)&&this.onHonk(e.x,e.z,e.t,Math.random()<.25?.5:.16)}}move(e,t,n){let r=e.con&&e.ne?e.ne:e.e;e.yieldT-=t,e.passT-=t,e.freeT-=t,e.hitT-=t;let i=r.jam,a=w0[r.cls]*e.pace*this.mood.speed*(r.link||r.rb?.62:1)*(1-.3*this.mood.rain);if(i>.35){let t=Math.sin(e.s/26+this.t*.42+r.id*1.7);a*=p1(1,.12+.42*oy(t),(i-.35)/.65*.95),a=Math.max(a,1.5)}e.con&&(a=Math.min(a,3.5+e.con.len*.28)),e.yieldT>0&&(a*=.35),e.hitT>0&&(a=0);let o=Math.max(.12,e.gap-e.v*t),s=e.v-e.lv,c=.75+.35*(1-e.nerve)+Math.max(0,e.v*.55+e.v*s/5.2),l=2.6*(1-(e.v/Math.max(.5,a))**3-c/o*(c/o));e.gap<.35&&(l=Math.min(l,-9)),l=J(l,-9,2.6),e.gap-=(e.v-e.lv)*t;let u=Math.max(0,e.v+l*t);e.brake=h1(e.brake,+(l<-.6||u<.2),9,t),e.v=u,e.s+=u*t;let d=e.latT-e.lat,f=Math.min(1.5,.1+u*.32)*t;if(e.lat+=J(d,-f,f),!e.con){let t=e.dir>0?e.e.b:e.e.a,n=e.e.len-this.trim(t,e.e);if(e.s>=n){e.ne||this.plan(e);let r=e.ne;if(!r||!this.g.edges.has(r.id)){e.dead=!0;return}this.g.pose(e.e,n,e.dir,e.lat,Y);let i=this.trim(t,r);this.g.pose(r,i,e.nd,e.nlat,iy);let a=Math.hypot(iy.x-Y.x,iy.z-Y.z),o=Math.max(.4,a*.42);e.con={x0:Y.x,z0:Y.z,y0:Y.y,x1:Y.x+Y.hx*o,z1:Y.z+Y.hz*o,x2:iy.x-iy.hx*o,z2:iy.z-iy.hz*o,x3:iy.x,z3:iy.z,y3:iy.y,len:Math.max(.6,a*1.08)},e.s-=n}}if(e.con){let t=e.con;if(e.s>=t.len)e.s=this.trim(e.nd>0?e.ne.a:e.ne.b,e.ne)+e.s-t.len,e.e.n--,e.e=e.ne,e.e.n++,e.dir=e.nd,e.lat=e.latT=e.nlat,e.ne=null,e.con=null,e.blink=0;else{let n=e.s/t.len,r=1-n,i=r*r*r*t.x0+3*r*r*n*t.x1+3*r*n*n*t.x2+n*n*n*t.x3,a=r*r*r*t.z0+3*r*r*n*t.z1+3*r*n*n*t.z2+n*n*n*t.z3,o=3*r*r*(t.x1-t.x0)+6*r*n*(t.x2-t.x1)+3*n*n*(t.x3-t.x2),s=3*r*r*(t.z1-t.z0)+6*r*n*(t.z2-t.z1)+3*n*n*(t.z3-t.z2),c=Math.hypot(o,s)||1;Y.x=i,Y.z=a,Y.y=p1(t.y0,t.y3,n),Y.hx=o/c,Y.hz=s/c}}if(!e.con){this.g.pose(e.e,e.s,e.dir,e.lat,Y);let t=J(d*.22,-.28,.28)*J(u/2);if(Math.abs(t)>.01){let e=Math.cos(t),n=Math.sin(t),r=Y.hx*e-Y.hz*n;Y.hz=Y.hx*n+Y.hz*e,Y.hx=r}}e.ox=h1(e.ox,0,.35,t),e.oz=h1(e.oz,0,.35,t);let p=1-Math.exp(-(4+u*1.2)*t),m=p1(e.hx,Y.hx,p),h=p1(e.hz,Y.hz,p),g=Math.hypot(m,h)||1;e.hx=m/g,e.hz=h/g,e.x=Y.x+e.ox,e.z=Y.z+e.oz,e.y=Y.y}},oy=e=>{let t=J((e+.55)/1.3);return t*t*(3-2*t)},sy=class{g;tr;x=0;z=0;y=0;h=0;hx=1;hz=0;vx=0;vz=0;v=0;hl=2.05;hw=.82;kind=1;steer=0;yaw=0;slip=0;pitch=0;roll=0;susp=0;sv=0;on=!0;hit=null;rpm=0;idle=0;ev=[];st={accel:5.4,vmax:31,turn:1,grip:1,tough:1,hl:2.05,hw:.82};lastHit=9;contact=0;near=new Map;lx=0;lz=0;ly=0;lh=0;airY=0;rough=0;constructor(e,t){this.g=e,this.tr=t}place(e,t,n,r){this.x=e,this.z=t,this.y=n,this.h=r,this.hx=Math.cos(r),this.hz=Math.sin(r),this.vx=this.vz=this.v=0,this.near.clear(),this.lx=e,this.lz=t,this.ly=n,this.lh=r}update(e,t,n,r,i){this.ev.length=0,this.lastHit+=e,this.contact-=e;let a=this.st,o=Math.abs(t.steer)>Math.abs(this.steer)?5.5:8.5;this.steer+=J(t.steer-this.steer,-o*e,o*e);let s=this.vx*this.hx+this.vz*this.hz,c=-this.vx*this.hz+this.vz*this.hx,l=this.on?0:.45,u=a.vmax*(1-l*.5);t.gas>.02&&(s+=s<-.4?12*e:t.gas*a.accel*(1-J(s/u)**1.7)*(1+.7*(1-m1(0,7,s)))*e),t.brake>.02&&(s=s>.35?Math.max(0,s-t.brake*11.5*(1-n*.28)*e):Math.max(-6.2,s-t.brake*4.6*e)),t.hand&&(s-=Math.sign(s)*Math.min(Math.abs(s),5.5*e)),s-=s*(.045+l*.5)*e+Math.sign(s)*Math.min(Math.abs(s),(t.gas>.02||t.brake>.02?0:.9)*e);let d=Math.abs(s),f=this.steer*p1(.66,.085,m1(0,30,d))*a.turn,p=s*Math.tan(f)/(a.hl*1.28)*(t.hand&&d>5?1.45:1);this.yaw=h1(this.yaw,p,d<4?16:9,e),this.h+=this.yaw*e,this.hx,this.hz,this.hx=Math.cos(this.h),this.hz=Math.sin(this.h);let m=(t.hand&&d>4?1.7:8.5)*a.grip*(1-n*.45)*(1-l*.4);c*=Math.exp(-m*e),c-=this.yaw*s*e*(t.hand?.85:.3),this.slip=Math.abs(c),this.vx=this.hx*s-this.hz*c,this.vz=this.hz*s+this.hx*c,this.x+=this.vx*e,this.z+=this.vz*e;let h=this.g.surface(this.x,this.z,this.y);if(this.hit=h.hit,!h.on&&this.y>1.1&&h.hit){let t=h.hit,n=t.e.w/2-.25,r=Math.sign(t.lat)||1,i=-t.tz*r,a=t.tx*r,o=this.x-i*Math.abs(t.lat),s=this.z-a*Math.abs(t.lat);this.x=o+i*n,this.z=s+a*n;let c=this.vx*i+this.vz*a;c>0&&(this.vx-=i*c*1.25,this.vz-=a*c*1.25,c>.8&&this.ev.push({k:`edge`,v:c})),this.y=h1(this.y,t.y,14,e),this.on=!0}else{let t=this.on;this.on=h.on,t!==h.on&&this.y<.5&&d>1.5&&(this.sv+=Math.min(2.2,d*.16),this.ev.push({k:`bump`,v:d})),this.y=h1(this.y,h.y,14,e)}this.rough=this.on?0:J(d/9),this.on&&this.lastHit>1&&d>.5&&(this.lx=this.x,this.lz=this.z,this.ly=this.y,this.lh=this.h),this.y<3&&this.walls(r);for(let e of i){let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n),i=e.r+this.hw+.6;r<i&&r>.01&&this.push(t/r,n/r,i-r,`wall`)}this.cars(e);let g=this.vx*this.hx+this.vz*this.hz,_=(g-this.v)/Math.max(e,.001);this.v=g,this.pitch=h1(this.pitch,J(-_*.0052,-.05,.05),7,e),this.roll=h1(this.roll,J(this.yaw*g*.0085,-.075,.075),7,e),this.sv+=(-this.susp*130-this.sv*11+(this.rough?(Math.random()-.5)*26*this.rough:0))*e,this.susp+=this.sv*e,this.idle=d<.6?this.idle+e:0;let v=[0,6,12,19,40].findIndex(e=>d<e),y=[0,0,6,12,19][v]||0,b=[1,6,12,19,34][v]||34;this.rpm=h1(this.rpm,.18+.72*((d-y)/(b-y)*.75+.25*(d>.4))*(d>.3)+t.gas*.14,9,e)}push(e,t,n,r,i=0){this.x+=e*n,this.z+=t*n;let a=this.vx*e+this.vz*t;if(a<0){let n=1+.18/this.st.tough,i=1-.015/this.st.tough;this.vx-=e*a*n,this.vz-=t*a*n,this.vx*=i,this.vz*=i,-a>.5&&r===`wall`&&this.contact<=0&&(this.contact=.35,this.lastHit=0,this.ev.push({k:`wall`,v:-a}))}i&&(this.h+=i)}walls(e){let t=this.g.walls(this.x,this.z,e);for(let e of[this.hl-this.hw,0,-(this.hl-this.hw)])for(let n=0;n<t.length;n+=4){let r=this.x+this.hx*e,i=this.z+this.hz*e,a=t[n],o=t[n+1],s=t[n+2]-a,c=t[n+3]-o;if(Math.min(a,a+s)>r+2||Math.max(a,a+s)<r-2||Math.min(o,o+c)>i+2||Math.max(o,o+c)<i-2)continue;let l=J(((r-a)*s+(i-o)*c)/(s*s+c*c||1)),u=r-a-s*l,d=i-o-c*l,f=Math.hypot(u,d);if(f<this.hw&&f>1e-4){let t=u/f,n=d/f;this.push(t,n,this.hw-f,`wall`,e?J((-this.hz*t+this.hx*n)*Math.sign(e)*.02,-.02,.02):0)}}}cars(e){let t=new Set,n=9,r=9,i=[];this.tr.around(this.x,this.z,13,a=>{if(a===this||Math.abs(a.y-this.y)>2||a.kind===3)return;let o=a.x-this.x,s=a.z-this.z,c=Math.abs(a.hx*this.hx+a.hz*this.hz),l=Math.abs(-a.hx*this.hz+a.hz*this.hx),u=o*this.hx+s*this.hz,d=-o*this.hz+s*this.hx,f=c*a.hl+l*a.hw,p=c*a.hw+l*a.hl,m=Math.abs(d)-this.hw-p;if(Math.abs(u)<this.hl+f&&m<3&&(d>0?r=Math.min(r,m):n=Math.min(n,m)),a.kind===0||a.kind===2){t.add(a);let e=this.near.get(a);e!==void 0&&e>0&&u<=0&&i.push([a,m,d,f]),this.near.set(a,u)}if(Math.abs(u)>this.hl+f+.1||m>.1)return;let h=1e9,g=0,_=0;for(let[e,t]of[[this.hx,this.hz],[-this.hz,this.hx],[a.hx,a.hz],[-a.hz,a.hx]]){let n=o*e+s*t,r=this.hl*Math.abs(this.hx*e+this.hz*t)+this.hw*Math.abs(-this.hz*e+this.hx*t)+(a.hl*Math.abs(a.hx*e+a.hz*t)+a.hw*Math.abs(-a.hz*e+a.hx*t))-Math.abs(n);if(r<=0)return;if(r<h){h=r;let i=n>0?-1:1;g=e*i,_=t*i}}let v=a.kind===0,y=a.hx*a.v,b=a.hz*a.v,x=(this.vx-y)*g+(this.vz-b)*_,S=a.hl>3;if(v&&!S){let t=Math.min(h*.55,5*e+.02);Math.hypot(a.ox-g*t,a.oz-_*t)<1.5&&(a.ox-=g*t,a.oz-=_*t,a.x-=g*t,a.z-=_*t,h-=t)}this.x+=g*h,this.z+=_*h;let C=Math.max(0,-(this.vx*g+this.vz*_));if(x<0){let e=v&&!S?.8:1.12;this.vx-=g*x*e,this.vz-=_*x*e,v&&(a.v*=.5);let t=Math.min(-x,C+.25);if(this.contact<=0&&t>.35){if(this.contact=.4,this.lastHit=0,v){let e=a;e.hitT=t>2.5?2.5:.7,e.angry=3,e.honk=.15}this.ev.push({k:t>3.2?`crash`:`scrape`,v:t,veh:v?a:void 0})}}});for(let e of this.near.keys())t.has(e)||this.near.delete(e);if(this.v>1.6&&this.lastHit>.5){for(let[e,t,a]of i)if(t<1.15&&t>-.1&&this.v>(e.kind===2?3.4:e.v+.8)){if(e.kind===2&&(a>0?n:r)>1.15)continue;this.ev.push({k:`pass`,gap:t,both:(a>0?n:r)<1.15,big:e.hl>3})}}}},cy=[[.75,.72,.66],[.15,.3,.5],[.5,.1,.08],[.2,.36,.22],[.08,.08,.09],[.62,.45,.12],[.4,.42,.45],[.45,.6,.68],[.55,.25,.4]],ly=[[.08,.1,.16],[.05,.05,.06],[.28,.24,.18],[.2,.2,.22],[.35,.12,.22],[.12,.22,.3]],uy={x:0,z:0,y:0,hx:0,hz:0},dy=1,fy=class{g;tr;zones;cap;ps=[];ms;near=[];nt=0;onYell=()=>{};empty=0;constructor(e,t,n,r,i,a){this.g=t,this.tr=n,this.zones=r,this.cap=i;let o=e1(new eu({color:0xffffff}),{vp:`attribute vec3 aCol;attribute float aLeg;attribute vec3 iA;attribute vec3 iB;attribute vec4 iW;varying vec3 vPc;`,vm:`vPc=aCol.x<-1.5?iB:aCol.x<-.5?iA:aCol;{float sw=sin(iW.x)*iW.y*aLeg;float hy=abs(aLeg)>.9?.84:1.38;float d=max(0.,hy-transformed.y);transformed.x+=sin(sw*.62)*d;transformed.y+=(1.-cos(sw*.62))*d+iW.w;if(iW.z>0.&&aLeg<-.45&&aLeg>-.75){float dy=1.38-position.y;transformed.y=1.38+dy*.9+.05;transformed.x=position.x+sin(iW.z)*dy*.35;}}`,fp:`varying vec3 vPc;uniform float uSee;uniform vec3 uTaxi;`,col:r1+`diffuseColor.rgb=vPc;`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*.3;`},`ped`);o.fog=!0,this.ms=[0,1,2].map(t=>{let n=function(e){let t=[],n=[],r=[],i=[],a=(e,a,o,s,c,l,u,d=0,f=1)=>{let p=new ll(l,c,s).toNonIndexed(),m=p.attributes.position,h=p.attributes.normal;for(let s=0;s<m.count;s++){let c=m.getY(s)>0?f:1;t.push(m.getX(s)*c+e,m.getY(s)+a,m.getZ(s)*c+o),n.push(h.getX(s),h.getY(s),h.getZ(s)),r.push(...u),i.push(d)}},o=[.42,.26,.17],s=[.03,.025,.02],c=[-1,-1,-1],l=[-2,-2,-2];e===0?(a(0,.42,.1,.16,.84,.18,l,1),a(0,.42,-.1,.16,.84,.18,l,-1),a(0,1.12,0,.42,.6,.24,c,0,1.06),a(0,1.1,.27,.11,.58,.13,c,-.7),a(0,1.1,-.27,.11,.58,.13,c,.7),a(0,1.56,0,.2,.26,.22,o),a(-.02,1.68,0,.22,.12,.25,s)):(e===1?(a(0,.66,0,.56,1.32,.42,c,.12,.74),a(0,1.14,.27,.13,.56,.15,c,-.5),a(0,1.14,-.27,.13,.56,.15,c,.5),a(0,1.52,0,.2,.26,.22,o),a(0,1.67,0,.26,.13,.28,[.75,.74,.7])):(a(0,.55,0,.5,1.1,.36,l,.15,.72),a(0,1.14,0,.4,.54,.25,c,0,.95),a(0,1.1,.25,.1,.52,.12,c,-.6),a(0,1.1,-.25,.1,.52,.12,c,.6),a(.02,1.53,0,.18,.22,.2,o),a(-.03,1.57,0,.27,.32,.24,l)),a(0,.05,.1,.1,.1,.24,s,1),a(0,.05,-.1,.1,.1,.24,s,-1));let u=new po;return u.setAttribute(`position`,new G(t,3)),u.setAttribute(`normal`,new G(n,3)),u.setAttribute(`aCol`,new G(r,3)),u.setAttribute(`aLeg`,new G(i,1)),u}(t);for(let[e,t]of[[`iA`,3],[`iB`,3],[`iW`,4]])n.setAttribute(e,new Cs(new Float32Array((i+10)*t),t).setUsage(_t));let r=new ic(n,o,i+10);return r.frustumCulled=!1,r.castShadow=a,r.count=0,e.add(r),r})}make(e,t,n,r=Math.random()<.58?0:Math.random()<.72?2:1){let i={x:e,z:t,y:n,hx:1,hz:0,v:0,hl:.3,hw:.3,kind:3,m:r,e:null,dir:1,s:0,sd:1,h:Math.random()*6.28,st:1,ph:Math.random()*6,sh:r===1?[[.7,.72,.74],[.42,.5,.58],[.62,.56,.44],[.3,.34,.36]][Math.random()*4|0]:cy[Math.random()*cy.length|0],tr:ly[Math.random()*ly.length|0],jump:0,jx:0,jz:0,wave:0,t:Math.random()*5,keep:!1,scale:(r===2?.94:1)*(.93+Math.random()*.13),tx:0,tz:0,id:dy++};return this.ps.push(i),i}remove(e){let t=this.ps.indexOf(e);t>=0&&this.ps.splice(t,1)}update(e,t,n,r=!1){((this.nt-=e)<=0||r)&&(this.nt=.8,this.near=this.tr.near.filter(e=>!e.br&&e.cls>=2&&!e.link&&Math.hypot(e.mx-t.x,e.mz-t.z)-e.len/2<85));let i=this.cap*(1-this.empty*.95);for(let e=0;e<(r?this.cap*3:2)&&this.ps.length<i&&this.near.length;e++){let e=this.near[Math.random()*this.near.length|0];if(e.len<8)continue;let i=this.zones[e.zone];if(Math.random()>.25+i.jam*.8)continue;let a=Math.random()*e.len,o=Math.random()<.5?1:-1,s=!e.one&&e.w<7?e.w/2-.1:e.w/2+1;this.g.pose(e,a,1,o*s,uy);let c=Math.hypot(uy.x-t.x,uy.z-t.z);if(c>88||!r&&c<30||!r&&c<60&&n(uy.x,uy.z))continue;let l=this.make(uy.x,uy.z,0);l.e=e,l.s=a,l.sd=o,l.dir=Math.random()<.5?1:-1,l.st=+(Math.random()<.2),e.jam>.6&&e.cls<5&&Math.random()<.14&&(l.st=4,l.sd=(Math.random()-.5)*.5)}for(let r=this.ps.length-1;r>=0;r--){let a=this.ps[r],o=a.x-t.x,s=a.z-t.z,c=Math.hypot(o,s);if(!a.keep&&(c>105||this.ps.length>i+6&&!n(a.x,a.z))){this.ps.splice(r,1);continue}a.t-=e;let l=0,u=a.x,d=a.z;if(a.jump>0)a.jump-=e,a.x+=a.jx*e*5,a.z+=a.jz*e*5;else if((a.st===0||a.st===4)&&a.e){if(this.g.edges.has(a.e.id)){let t=a.st===4?.8:1.25+a.id%5*.1;a.s+=a.dir*t*e,(a.s<.5||a.s>a.e.len-.5)&&(a.dir*=-1,a.s=J(a.s,.5,a.e.len-.5),a.st===0&&Math.random()<.5&&(a.sd*=-1));let n=a.st===4?a.sd*a.e.w*.5:a.sd*(a.e.w<7?a.e.w/2-.1:a.e.w/2+.6+a.id%7*Math.min(.42,Math.max(.05,(a.e.sw-.9)/7)));this.g.pose(a.e,a.s,1,n,uy),u=uy.x,d=uy.z,l=t,a.st===0&&a.t<0&&(a.t=4+Math.random()*12,Math.random()<.3&&a.e.cls<5?(a.st=2,a.tx=a.sd):Math.random()<.12&&(a.st=1,a.t=3+Math.random()*5))}else{if(!a.keep){this.ps.splice(r,1);continue}a.e=null}}else if(a.st===2&&a.e){let t=a.e.w/2+1;this.g.pose(a.e,a.s,1,a.sd*t,uy);let n=!0;Math.sign(a.tx)*-1,this.tr.around(a.x,a.z,7,e=>{if(e.kind>1||!n)return;let t=(a.x-e.x)*e.hx+(a.z-e.z)*e.hz,r=Math.abs(-(a.x-e.x)*e.hz+(a.z-e.z)*e.hx);t>0&&t<e.hl+e.v*1.3+.6&&r<2.2&&e.v>2.2&&(n=!1)}),n&&(a.sd-=Math.sign(a.tx)*e*1.5/t),u=uy.x,d=uy.z,l=n?1.5:0,Math.abs(a.sd)>=1&&Math.sign(a.sd)!==Math.sign(a.tx)&&(a.sd=Math.sign(a.sd),a.st=0)}else if(a.st===3){let t=Math.hypot(a.tx-a.x,a.tz-a.z);if(t>.3){l=2.1;let n=Math.min(1,l*e/t);u=a.x+(a.tx-a.x)*n,d=a.z+(a.tz-a.z)*n}}else a.st===1&&!a.keep&&a.t<0&&(a.st=0);if(a.jump<=0){let t=u-a.x,n=d-a.z,r=Math.hypot(t,n);r>.002&&l>0&&(a.h+=g1(a.h,Math.atan2(n,t))*Math.min(1,e*7)),r>3&&a.st!==3?(a.x+=t*Math.min(1,e*1.5),a.z+=n*Math.min(1,e*1.5)):(a.x=u,a.z=d)}if(a.v=h1(a.v,l,8,e),a.ph+=a.v*e*4.6,a.hx=Math.cos(a.h),a.hz=Math.sin(a.h),Math.abs(t.v)>1.5&&c<9&&a.jump<=0&&Math.abs(t.y-a.y)<2){let e=o*t.hx+s*t.hz,n=-o*t.hz+s*t.hx;if(e*Math.sign(t.v)>-1&&e*Math.sign(t.v)<t.hl+Math.abs(t.v)*.32&&Math.abs(n)<t.hw+.55){let e=n>0?1:-1;a.jx=-t.hz*e,a.jz=t.hx*e,a.jump=.42,a.h=Math.atan2(-s,-o),(a.st===0||a.st===2)&&(a.st=1,a.t=2),this.onYell(a)}}}for(let e of this.ps)(e.st===2||e.st===4||e.st===3||e.jump>0)&&this.tr.extra.push(e)}draw(e,t,n){let r=[0,0,0],i=new ir,a=i.elements;for(let o of this.ps){let s=o.x-e.x,c=o.z-e.z;if(s*t+c*n<-3)continue;let l=r[o.m];if(l>=this.cap+9)continue;r[o.m]++;let u=o.scale;a[0]=o.hx*u,a[2]=o.hz*u,a[5]=u,a[8]=-o.hz*u,a[10]=o.hx*u,a[12]=o.x,a[13]=o.y,a[14]=o.z;let d=this.ms[o.m];d.setMatrixAt(l,i);let f=d.geometry.attributes;f.iA.setXYZ(l,...o.sh),f.iB.setXYZ(l,...o.tr),f.iW.setXYZW(l,o.ph,J(o.v),o.wave>0?performance.now()*.009%6.283+.01:0,o.jump>0?Math.sin(o.jump/.42*Math.PI)*.5:0)}this.ms.forEach((e,t)=>{e.count=r[t],e.instanceMatrix.needsUpdate=!0;let n=e.geometry.attributes;n.iA.needsUpdate=n.iB.needsUpdate=n.iW.needsUpdate=!0})}},py=class{scene;cap;near=[];far=[];nn=[];nf=[];blob;nb=0;beam;np=0;night=0;mat=u1();m=new ir;lod;constructor(e,t,n,r){this.scene=e,this.cap=t,this.lod=n;let i=(t,n,r)=>{t.setAttribute(`iCol`,new Cs(new Float32Array(n*3),3).setUsage(_t)),t.setAttribute(`iSt`,new Cs(new Float32Array(n*4),4).setUsage(_t));let i=new ic(t,this.mat,n);return i.instanceMatrix.setUsage(_t),i.count=0,i.frustumCulled=!1,i.castShadow=r,i.receiveShadow=!0,e.add(i),i};for(let e of mv)this.near.push(i(gv(e),Math.min(t,90),r)),this.far.push(i(_v(e),t,!1)),this.nn.push(0),this.nf.push(0);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,12,32,32,32);s.addColorStop(0,`rgba(0,0,0,.62)`),s.addColorStop(.6,`rgba(0,0,0,.4)`),s.addColorStop(1,`rgba(0,0,0,0)`),o.fillStyle=s,o.fillRect(0,0,64,64),this.blob=new ic(new hl(1,1).rotateX(-Math.PI/2),new ns({map:new al(a),transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),t*2),this.blob.count=0,this.blob.frustumCulled=!1,this.blob.renderOrder=1,e.add(this.blob),this.beam=new ic(new hl(1,1).rotateX(-Math.PI/2).translate(.5,0,0),new Tl({transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uNight:T_.uNight},vertexShader:`varying vec2 v;varying float d;void main(){v=vec2(position.x,position.z*2.);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float uNight;varying vec2 v;varying float d;void main(){float w=.35+.65*v.x;float a=smoothstep(w,w*.25,abs(v.y))*smoothstep(0.,.12,v.x)*pow(1.-v.x,1.4);gl_FragColor=vec4(vec3(1.,.82,.52)*a*.34*uNight*smoothstep(120.,60.,d),1.);}`}),t),this.beam.count=0,this.beam.frustumCulled=!1,this.beam.renderOrder=1,e.add(this.beam)}pool(e,t,n,r,i,a){this.night<.2||this.np>=this.beam.instanceMatrix.count||(this.m.set(r*11,0,-i*5.5,e+r*a,0,1,0,t+.05,i*11,0,r*5.5,n+i*a,0,0,0,1),this.beam.setMatrixAt(this.np++,this.m))}begin(e=0){this.night=e,this.np=0,this.nn.fill(0),this.nf.fill(0),this.nb=0}shadow(e,t,n,r,i,a,o){if(this.nb>=this.blob.instanceMatrix.count)return;let s=this.m.elements;s[0]=r*a,s[1]=0,s[2]=i*a,s[3]=0,s[4]=0,s[5]=1,s[6]=0,s[7]=0,s[8]=-i*o,s[9]=0,s[10]=r*o,s[11]=0,s[12]=e,s[13]=t+.03,s[14]=n,s[15]=1,this.blob.setMatrixAt(this.nb++,this.m)}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=0){let h=t-u.x,g=r-u.z;if(h*d+g*f<-9)return;let _=p<this.lod*this.lod&&this.nn[e]<this.near[e].instanceMatrix.count,v=_?this.near[e]:this.far[e],y=_?this.nn[e]++:this.nf[e]++;if(y>=v.instanceMatrix.count){_?this.nn[e]--:this.nf[e]--;return}let b=this.m.elements;b[0]=i,b[1]=m,b[2]=a,b[3]=0,b[4]=-i*m,b[5]=1,b[6]=-a*m,b[7]=0,b[8]=-a,b[9]=0,b[10]=i,b[11]=0,b[12]=t,b[13]=n,b[14]=r,b[15]=1,v.setMatrixAt(y,this.m),v.geometry.attributes.iCol.setXYZ(y,o[0],o[1],o[2]),v.geometry.attributes.iSt.setXYZW(y,s,c,l,l<0?0:1);let x=hv[mv[e]];l>=0&&p<14400&&this.pool(t,n,r,i,a,x[0]/2),this.shadow(t,n,r,i,a,x[0]*1.22,x[1]*1.45)}end(){for(let[e,t]of[[this.near,this.nn],[this.far,this.nf]])e.forEach((e,n)=>{e.count=t[n],e.visible=t[n]>0,t[n]&&(e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.iCol.needsUpdate=!0,e.geometry.attributes.iSt.needsUpdate=!0)});this.blob.count=this.nb,this.blob.instanceMatrix.needsUpdate=!0,this.beam.count=this.np,this.beam.instanceMatrix.needsUpdate=!0}},my=[[0,`#0a1430`,`#2a2a40`,`#33304a`,`#8fa6d8`,.5,`#5468a0`,`#4a3c34`,1,1],[5,`#16244c`,`#5a4c5c`,`#a86e5c`,`#8fa6d8`,.5,`#6478a8`,`#54463c`,1,.9],[6.3,`#5c86b8`,`#e0b894`,`#ffcf94`,`#ffc48a`,1.9,`#a8bcd8`,`#8a7458`,1.3,.15],[9,`#4a90cc`,`#d8d4c4`,`#f4e6c8`,`#fff0d4`,3.2,`#b4cce4`,`#a08a68`,1.6,0],[13,`#3f8ccc`,`#dcd6c4`,`#efe6cf`,`#fff6e4`,3.6,`#b8d0e8`,`#a88f6a`,1.7,0],[16,`#4a88be`,`#e2cfae`,`#f8dfae`,`#ffe2ae`,3.3,`#b0c4da`,`#a4865e`,1.55,0],[17.6,`#5580a8`,`#e8b27e`,`#ffbf70`,`#ffb468`,2.9,`#a2aec8`,`#98704c`,1.35,.12],[18.6,`#4a5a8c`,`#dc8660`,`#ff9450`,`#ff8a4a`,1.7,`#8c8cb4`,`#805a48`,1.2,.55],[19.4,`#22305e`,`#7c5668`,`#b46450`,`#a080a8`,.7,`#6474a8`,`#5c483e`,1.05,.92],[20.5,`#0e1a3a`,`#343048`,`#443a50`,`#8fa6d8`,.5,`#5468a0`,`#4e3e36`,1,1],[24,`#0a1430`,`#2a2a40`,`#33304a`,`#8fa6d8`,.5,`#5468a0`,`#4a3c34`,1,1]],hy=class{scene;sun=new fd(0xffffff,3);hemi=new wu(0xffffff,8947848,1.5);dome;haze=1;flash=0;constructor(e,t){if(this.scene=e,e.fog=new hi(0xffffff,.001),e.add(this.sun,this.sun.target,this.hemi),t){this.sun.castShadow=!0;let e=this.sun.shadow;e.mapSize.set(t,t);let n=t>1500?95:60;Object.assign(e.camera,{left:-n,right:n,top:n,bottom:-n,near:1,far:420}),e.bias=-6e-4,e.normalBias=.25}this.dome=new bs(new gl(1,24,16),new Tl({side:1,depthWrite:!1,depthTest:!1,uniforms:{...T_},vertexShader:`varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*1000.,1.);gl_Position=p;}`,fragmentShader:`varying vec3 d;uniform vec3 uSun,uFogA,uFogB,uSkyTop;uniform float uNight,uTime;uniform sampler2D uNoise;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float s=max(dot(v,uSun),0.);vec3 hz=mix(uFogA,uFogB,pow(s,5.));float e=max(v.y,0.);vec3 c=mix(hz,uSkyTop,1.-exp(-e*3.6));vec2 q=v.xz/(v.y+.18);float cl=texture2D(uNoise,q*.035+uTime*.0006).r*.65+texture2D(uNoise,q*.11).r*.35;cl=smoothstep(.52,.8,cl)*smoothstep(.02,.3,v.y);c=mix(c,mix(hz*1.06,uFogB,.5),cl*.42*(1.-uNight*.75));c+=uFogB*pow(s,350.)*1.6*(1.-uNight);c+=uFogB*pow(s,24.)*.22*(1.-uNight*.8);vec3 st=floor(v*190.);c+=vec3(.8,.85,1.)*step(.9975,h(st))*uNight*smoothstep(.12,.5,v.y)*.7;vec3 mo=normalize(vec3(-.45,.52,-.6));float md=dot(v,mo);c+=vec3(1.,.96,.85)*(smoothstep(.99955,.9997,md)*smoothstep(.9997,.9992,dot(v,normalize(mo+vec3(.014,.006,0.)))*.99995)*1.+pow(max(md,0.),300.)*.18)*uNight;gl_FragColor=vec4(c,1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,e.add(this.dome)}a=new W;b=new W;set(e,t,n=0,r=0){e=(e%24+24)%24;let i=0;for(;i<my.length-2&&my[i+1][0]<=e;)i++;let a=my[i],o=my[i+1],s=(e-a[0])/(o[0]-a[0]),c=(e,t)=>t.copy(this.a.set(a[e])).lerp(this.b.set(o[e]),s),l=e=>p1(a[e],o[e],s),u=e=>e.convertLinearToSRGB();if(u(c(1,T_.uSkyTop.value)),u(c(2,T_.uFogA.value)),u(c(3,T_.uFogB.value)),c(4,this.sun.color),this.sun.intensity=l(5)*1.2*(1-n*.65)*(1-r*.4),c(6,this.hemi.color),c(7,this.hemi.groundColor),this.hemi.intensity=l(8)*2.1,T_.uNight.value=l(9),n){let e=this.a.set(`#8c9299`).convertLinearToSRGB().multiplyScalar(p1(1,.22,T_.uNight.value));T_.uSkyTop.value.lerp(e,n*.8),T_.uFogA.value.lerp(e,n*.7),T_.uFogB.value.lerp(e,n*.7)}if(r){let e=this.a.set(`#d09a5c`).convertLinearToSRGB().multiplyScalar(p1(1,.25,T_.uNight.value));for(let t of[T_.uSkyTop,T_.uFogA,T_.uFogB])t.value.lerp(e,r*.85)}let d=(e-6)/12.6,f=Math.sin(d*Math.PI)*1.15,p=e<6||e>18.6,m=T_.uSun.value;p?m.set(-.45,.52,-.6).normalize():m.set(Math.cos(d*Math.PI),Math.max(.09,f),.55-.2*Math.sin(d*Math.PI)).normalize(),this.sun.intensity*=p?1:m1(-.02,.12,f);let h=this.sun.shadow.mapSize.x,g=this.sun.shadow.camera.right*2/h;this.sun.target.position.set(Math.round(t.x/g/8)*g*8,t.y,Math.round(t.z/g/8)*g*8),this.sun.position.copy(this.sun.target.position).addScaledVector(m,200),this.scene.fog.color.copy(T_.uFogA.value),T_.uDen.value=.0026*this.haze*(1+n*.9+r*3.2)}},gy=class{c;master;sfx;mus;eng;noise;rain;amb;on=!1;vol={sfx:1,mus:.7};station=1;next=0;step=0;lx=0;lz=0;rx=0;rz=1;hv=0;duck;song=[];night=0;async start(){if(this.on){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.on=!0,this.master=e.createGain(),this.master.gain.value=.8;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,this.master.connect(t).connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.duck=e.createGain(),this.mus.connect(this.duck).connect(this.master),this.setVol(this.vol.sfx,this.vol.mus);let n=(this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=e.createOscillator(),i=e.createOscillator(),a=e.createOscillator();r.type=`sawtooth`,i.type=`square`,a.type=`sine`;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=300,o.Q.value=1.4;let s=e.createGain();s.gain.value=0;let c=e.createGain();c.gain.value=.35;let l=e.createGain();l.gain.value=.8,r.connect(o),i.connect(c).connect(o),a.connect(l).connect(o),o.connect(s).connect(this.sfx),r.start(),i.start(),a.start();let u=this.loop(`lowpass`,500,0);this.eng={o1:r,o2:i,o3:a,lp:o,g:s,nz:u},this.rain=this.loop(`highpass`,1800,0).g,this.amb=this.loop(`bandpass`,240,.05).g,setInterval(()=>this.music(),90)}loop(e,t,n){let r=this.c.createBufferSource();r.buffer=this.noise,r.loop=!0;let i=this.c.createBiquadFilter();i.type=e,i.frequency.value=t;let a=this.c.createGain();return a.gain.value=n,r.connect(i).connect(a).connect(this.sfx),r.start(),{g:a,b:i}}setVol(e,t){this.vol={sfx:e,mus:t},this.on&&(this.sfx.gain.value=e,this.mus.gain.value=t*.5)}pause(e){this.on&&(e?this.c.suspend():this.c.resume())}listen(e,t,n){this.lx=e,this.lz=t,this.rx=-Math.sin(n),this.rz=Math.cos(n)}engine(e,t,n,r,i){if(!this.on)return;let a=this.c.currentTime,o=this.eng,s=32+e*96;o.o1.frequency.setTargetAtTime(s,a,.04),o.o2.frequency.setTargetAtTime(s*.502,a,.04),o.o3.frequency.setTargetAtTime(s*.5,a,.04),o.lp.frequency.setTargetAtTime(170+e*900+t*500,a,.06),o.g.gain.setTargetAtTime(.055+t*.05+e*.03,a,.06),o.nz.g.gain.setTargetAtTime(J(n/30)*.11+J((i-1.6)/4)*.22,a,.08),o.nz.b.frequency.setTargetAtTime(400+n*40+i*260,a,.08),this.rain.gain.setTargetAtTime(r*.07,a,.4)}env(e,t,n,r=this.sfx,i=this.c.currentTime){let a=this.c.createGain();return a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(e,i+t),a.gain.exponentialRampToValueAtTime(6e-4,i+t+n),a.connect(r),a}tone(e,t,n,r,i,a,o=this.c.currentTime,s=0){let c=this.c.createOscillator();c.type=t,c.frequency.setValueAtTime(e,o),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e*s),o+r+i),c.connect(this.env(n,r,i,a,o)),c.start(o),c.stop(o+r+i+.05)}hiss(e,t,n,r,i,a,o=this.c.currentTime,s=`bandpass`){let c=this.c.createBufferSource();c.buffer=this.noise;let l=this.c.createBiquadFilter();l.type=s,l.frequency.value=e,l.Q.value=t,c.connect(l).connect(this.env(n,r,i,a,o)),c.start(o,Math.random()),c.stop(o+r+i+.05)}horn(e,t,n,r){if(!this.on||this.hv>9)return;let i=e-this.lx,a=t-this.lz,o=Math.hypot(i,a);if(o>110)return;let s=.16/(1+o*.11);if(s<.012)return;this.hv++,setTimeout(()=>this.hv--,r*1e3+100);let c=this.c,l=c.currentTime,u=c.createStereoPanner();u.pan.value=J((i*this.rx+a*this.rz)/(o+4),-1,1)*.85;let d=c.createBiquadFilter();d.type=`lowpass`,d.frequency.value=Math.max(700,4200-o*38);let f=c.createGain();f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(s,l+.012),f.gain.setValueAtTime(s,l+r),f.gain.linearRampToValueAtTime(0,l+r+.05),d.connect(f).connect(u).connect(this.sfx);let p=[392,415,440,350,330,466,185,311,620,700,500,430,400,155][n]*(.96+((e*7+t*3)%1+1)%1*.09);for(let e of[1,1.26]){let t=c.createOscillator();t.type=`sawtooth`,t.frequency.value=p*e,t.connect(d),t.start(l),t.stop(l+r+.08)}n===4&&Math.random()<.3&&o<60&&[0,.16,.32,.42,.58].forEach((e,t)=>this.tone([523,659,784,659,880][t],`square`,s*.5,.01,.13,u,l+r+.1+e))}my(e,t){if(this.on){if(t&&!this.mh){let t=this.c,n=t.createGain();n.gain.setValueAtTime(0,t.currentTime),n.gain.linearRampToValueAtTime(.15,t.currentTime+.012),n.connect(this.sfx);let r=(e>1?[146,185,220]:e?[349,440,554]:[415,523]).map(e=>{let r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=e;let i=t.createBiquadFilter();return i.type=`lowpass`,i.frequency.value=2600,r.connect(i).connect(n),r.start(),r});this.mh={g:n,os:r}}else if(!t&&this.mh){let{g:e,os:t}=this.mh;this.mh=null;let n=this.c.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.02),t.forEach(e=>e.stop(n+.15))}}}fx(e,t=0){if(!this.on)return;let n=this.c.currentTime;switch(e){case`cash`:[1319,1760,2093].forEach((e,t)=>this.tone(e,`triangle`,.16,.004,.28,void 0,n+t*.07)),this.hiss(6e3,1,.06,.002,.1);break;case`pass`:{let e=440*2**(Math.min(t,14)*2/12);this.tone(e,`triangle`,.16,.004,.16),this.tone(e*1.5,`sine`,.1,.004,.24,void 0,n+.05),this.hiss(2400,1.2,.07,.05,.16);break}case`scrape`:this.hiss(2900,3,.3,.01,.32),this.hiss(900,2,.25,.01,.22);break;case`crash`:this.hiss(420,.7,.7,.004,.4,void 0,n,`lowpass`),this.hiss(3600,1.4,.3,.004,.5),this.tone(75,`sine`,.5,.004,.25,void 0,n,.5);break;case`bump`:this.tone(64,`sine`,.4,.004,.13,void 0,n,.6);break;case`door`:this.tone(110,`sine`,.35,.003,.1,void 0,n,.5),this.hiss(700,1,.2,.003,.08);break;case`click`:this.tone(880,`square`,.035,.002,.04);break;case`no`:this.tone(196,`square`,.07,.005,.14),this.tone(156,`square`,.07,.005,.2,void 0,n+.13);break;case`good`:[523,659,784,1047].forEach((e,t)=>this.tone(e,`triangle`,.13,.005,.3,void 0,n+t*.09));break;case`msg`:this.tone(1175,`sine`,.11,.004,.12),this.tone(1568,`sine`,.11,.004,.2,void 0,n+.1);break;case`whistle`:this.tone(2700,`square`,.06,.02,.42),this.tone(2790,`square`,.06,.02,.42);break;case`cannon`:this.tone(58,`sine`,.9,.005,1.6,void 0,n,.4),this.hiss(160,.6,.9,.005,1.9,void 0,n,`lowpass`),this.hiss(900,.6,.22,.01,.9)}}speak(e,t){if(!this.on)return;let n=this.c,r=n.currentTime+.02,i=J(Math.round(t/4.2),2,15);for(let t=0;t<i;t++){let a=.07+Math.random()*.07,o=n.createOscillator();o.type=`sawtooth`;let s=e*(1+(Math.random()-.5)*.28+(t===i-1?-.1:0));o.frequency.setValueAtTime(s,r),o.frequency.linearRampToValueAtTime(s*(.9+Math.random()*.2),r+a);let[c,l]=[[720,1240],[420,2100],[330,780],[560,1800],[650,1e3]][Math.random()*5|0],u=n.createGain();u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(.5,r+.018),u.gain.linearRampToValueAtTime(0,r+a);for(let[t,r]of[[c,.34],[l,.2]]){let i=n.createBiquadFilter();i.type=`bandpass`,i.frequency.value=t*(e>180?1.14:1),i.Q.value=7;let a=n.createGain();a.gain.value=r,o.connect(i).connect(a).connect(u)}u.connect(this.sfx),o.start(r),o.stop(r+a+.02),Math.random()<.3&&this.hiss(4200,1,.025,.005,.04,void 0,r),r+=a+(Math.random()<.2?.09:.015)}let a=this.duck.gain;a.setTargetAtTime(.35,n.currentTime,.05),a.setTargetAtTime(1,r,.25)}music(){if(!this.station||this.c.state!==`running`)return;let e=this.c,t=this.station,n=60/[0,104,128,78][t]/4;for(this.next<e.currentTime&&(this.next=e.currentTime+.05);this.next<e.currentTime+.28;)this.note(t,this.step,this.next,n),this.step++,this.next+=n*(t===2?1:this.step&1?1.08:.92)}note(e,t,n,r){let i=this.mus,a=t%16,o=t>>4;if(a===0&&o%8==0){let e=4;this.song=Array.from({length:32},(t,n)=>n%8==7&&Math.random()<.5?-1:(e=J(e+[-2,-1,-1,0,1,1,2,3][Math.random()*8|0],0,10),Math.random()<.22?-1:e))}let s=e=>{this.tone(96,`sine`,.55*e,.003,.2,i,n,.55),this.hiss(300,1,.1*e,.002,.05,i,n)},c=e=>{this.hiss(2600,2.4,.3*e,.001,.06,i,n),this.tone(820,`triangle`,.07*e,.001,.05,i,n)},l=e=>this.hiss(8200,2,.08*e,.001,.045,i,n),u=e===3?[0,1.5,3,5,7,8,10,12,13.5,15,17]:[0,1,4,5,7,8,10,12,13,16,17],d=[0,293.7,220,246.9][e],f=(e,t=0)=>d*2**((u[e]+t*12)/12);if(e===1?(a===0&&s(1),a===8&&s(.9),[2,6,12].includes(a)&&c(1),[3,10,14,15].includes(a)&&c(.4),a%2==0&&l(a%4?.7:1)):e===2?([0,3,6,8,11].includes(a)&&s(a?.95:1.2),[4,12].includes(a)&&(c(1.3),this.hiss(1500,.8,.22,.001,.12,i,n)),[7,10,14,15].includes(a)&&c(.55),a%2&&l(.8)):((a===0||a===6)&&s(.7),[4,10,12].includes(a)&&c(.6),a%4==2&&l(.6)),a%8==0){let t=[0,0,3,0,5,3,1,0][o%8];this.tone(f(t,-2),e===2?`sawtooth`:`triangle`,e===2?.12:.2,.01,r*6,i,n)}if(a%2==0){let a=this.song[(t>>1)%32];if(a>=0){let t=f(a),o=r*(e===3?4:2.1);if(e===3)for(let e of[.996,1.004])this.tone(t*e,`sawtooth`,.035,.06,o,i,n);else e===2?(this.tone(t*2,`square`,.05,.003,o*.8,i,n),this.tone(t*2.01,`sawtooth`,.04,.003,o*.8,i,n)):(this.tone(t,`sawtooth`,.055,.008,o,i,n),this.tone(t*1.006,`square`,.03,.008,o,i,n),Math.random()<.3&&this.tone(f(Math.min(10,a+1)),`sawtooth`,.035,.003,.05,i,n))}}}},_y={v:1,lang:`ar`,money:0,day:0,week:0,xp:0,car:`gada`,cars:[`gada`],upg:{},best:0,combo:0,passes:0,trips:0,sticker:1,quality:`auto`,sfx:1,mus:.6,steer:`stick`,auto:!1,cam:0,tut:!1,daily:{},zone:`downtown`,station:1},X=(()=>{try{return{..._y,...JSON.parse(localStorage.getItem(`zahma`)||`{}`)}}catch{return{..._y}}})(),vy=()=>{try{localStorage.setItem(`zahma`,JSON.stringify(X))}catch{}},yy={v:`ar`},Z=e=>yy.v===`ar`?e[0]:e[1]||e[0],by=`٠١٢٣٤٥٦٧٨٩`,xy=e=>{if(yy.v!==`ar`)return String(e);let t=String(e).replace(/\d/g,e=>by[+e]);return t[0]===`-`?`⁦−${t.slice(1)}⁩`:t},Sy=e=>yy.v===`ar`?`${xy(Math.round(e))} ج`:`${Math.round(e)} EGP`,Cy=e=>e<950?yy.v===`ar`?`${xy(Math.max(10,Math.round(e/10)*10))} م`:`${Math.max(10,Math.round(e/10)*10)} m`:yy.v===`ar`?`${xy((e/1e3).toFixed(1)).replace(`.`,`٫`)} كم`:`${(e/1e3).toFixed(1)} km`,wy=e=>{e=(e+24)%24;let t=Math.floor(e),n=Math.floor((e-t)*60);return`${xy(t%12||12)}:${xy(String(n).padStart(2,`0`))} ${yy.v===`ar`?t<12?`ص`:`م`:t<12?`am`:`pm`}`},Ty=[{id:`emp`,n:[`أستاذ مدحت، موظف`,`Medhat, civil servant`],m:0,pay:.95,pat:.92,hag:.45,like:`fast`,voice:130,skin:`#b98a62`,hair:`#2c2622`,top:`#8fa3b0`,acc:`tie`,w:12,hail:[[`يا أسطى! عندي ميعاد وهتأخر`,`Boss! I have an appointment and I am late`],[`الله يكرمك بسرعة، المدير واقف على الباب`,`Quickly please, my manager is standing at the door`]],chat:[[`٢٣ سنة في المصلحة وعمري ما وصلت في ميعادي`,`23 years at the ministry and I have never once arrived on time`],[`لو الإشارة دي فتحت هصلي ركعتين شكر`,`If that light turns green I will pray two rakaat of thanks`],[`أنا بقول للمدير الطريق واقف، وهو ساكن في نفس الشارع`,`I tell my boss the road is blocked, and he lives on the same street`]]},{id:`stu`,n:[`سلمى، طالبة`,`Salma, student`],m:2,pay:.72,pat:1.2,hag:.7,like:`music`,voice:245,skin:`#c99872`,hair:`#3b5f7a`,top:`#d9a441`,acc:`hijab`,w:12,hail:[[`ممكن بسعر الطلبة؟ والنبي`,`Student price? Please?`],[`عندي امتحان ومذاكرتش، خد الطريق الطويل عادي`,`I have an exam and I did not study, take the long way, honestly`]],chat:[[`الدكتور بياخد الغياب بعد خمس دقايق، بس هو نفسه بييجي بعد ساعة`,`The professor takes attendance after five minutes, but he shows up an hour late`],[`علّي الأغنية دي!`,`Turn this song up!`],[`أنا بذاكر في التاكسي أحسن من البيت`,`I study better in a taxi than at home`]]},{id:`hag`,n:[`الحاجة نفيسة`,`Hagga Nafisa`],m:2,pay:.8,pat:1.35,hag:.9,like:`smooth`,voice:190,skin:`#b88660`,hair:`#26262a`,top:`#26262a`,acc:`hijab`,w:11,hail:[[`يا ابني خدني معاك، رجلي مش شايلاني`,`Take me with you, son, my legs will not carry me`],[`معايا كيسين طماطم، براحة عليهم`,`I have two bags of tomatoes, go easy on them`]],chat:[[`على مهلك يا ضنايا، الدنيا ما بتجريش`,`Slowly, dear, the world is not running away`],[`متجوز؟ عندي بنت أختي مهندسة`,`Are you married? My niece is an engineer`],[`زمان المشوار ده كان بربع جنيه`,`This ride used to cost a quarter of a pound`],[`خد قرصة لسه طالعة من الفرن`,`Have a pastry, fresh from the oven`]]},{id:`tour`,n:[`مارك، سائح`,`Mark, tourist`],m:0,pay:1.9,pat:1.1,hag:.15,like:`thread`,voice:150,skin:`#e2b48f`,hair:`#b98a4a`,top:`#3f8a83`,acc:`hat`,w:7,hail:[[`هالو! تاكسي! كم؟`,`Hello! Taxi! How much?`],[`شوكران! أنا عايز يشوف القاهرة`,`Shukran! I want to see the real Cairo`]],chat:[[`هو الخط الأبيض ده معناه إيه؟`,`What do these white lines on the road mean?`],[`في بلدنا ده اسمه حادثة، هنا اسمه ركنة`,`Back home we call that an accident. Here it is parking`],[`واو! عدّينا من هنا إزاي؟`,`Wow! How did we fit through there?`]]},{id:`groom`,n:[`كريم، عريس`,`Karim, groom`],m:0,pay:2.1,pat:.78,hag:.2,like:`fast`,voice:140,skin:`#b07f58`,hair:`#17130f`,top:`#16181c`,acc:`tie`,w:5,hail:[[`أنا العريس! القاعة مليانة وأنا لسه هنا!`,`I am the groom! The hall is full and I am still here!`],[`الحقني يا أسطى، حماتي بتعد الدقايق`,`Save me, boss, my mother-in-law is counting the minutes`]],chat:[[`البدلة مأجورة لحد نص الليل`,`The suit is rented until midnight`],[`لو وصلت متأخر هتتجوز حد تاني`,`If I arrive late she will marry someone else`],[`انت معزوم، بس وصلني الأول`,`You are invited, just get me there first`]]},{id:`biz`,n:[`مدام شيرين، التجمع`,`Madame Sherine, Tagamo3`],m:2,pay:1.55,pat:.95,hag:.25,like:`cool`,voice:215,skin:`#d3a37c`,hair:`#6b3f22`,top:`#c9b7a4`,acc:`glasses`,w:8,hail:[[`في تكييف؟ أصل عربيتي في التوكيل`,`Is there AC? My car is at the dealership`],[`مش متعودة أركب تاكسي، بس يلا`,`I do not usually take taxis, but fine`]],chat:[[`التكييف ده شغال ولا بيهزر؟`,`Is that AC working or is it joking?`],[`إحنا في الكمباوند معندناش زحمة، عندنا بوابات`,`We have no traffic in the compound, we have gates`],[`لاتيه بمية وعشرين جنيه، ومعجبنيش`,`A latte for 120 pounds, and I did not even like it`]]},{id:`mah`,n:[`حمو طيارة، نجم مهرجانات`,`Hamo Tayara, mahraganat star`],m:0,pay:1.3,pat:1.1,hag:.35,like:`thread`,voice:165,skin:`#a87850`,hair:`#d8c23a`,top:`#d63a6a`,acc:`curly`,w:8,hail:[[`يا زميلي! عندي فرح في الشارع اللي ورا`,`My guy! I have a street wedding to play`],[`طير بينا يا برنس، الجمهور مستني`,`Fly, prince, the crowd is waiting`]],chat:[[`أهو كده! سلّكها!`,`That is it! Thread it!`],[`هعملك مهرجان باسمك: أسطى الزحمة`,`I will write you a track: King of the Jam`],[`السماعات دي عايزة تتغير يا صاحبي`,`These speakers need replacing, my friend`]]},{id:`preg`,n:[`حالة ولادة!`,`Baby on the way!`],m:2,pay:2.3,pat:.74,hag:0,like:`fast`,voice:230,skin:`#c08e68`,hair:`#7a3550`,top:`#b56a83`,acc:`hijab`,w:3,hail:[[`على المستشفى بسرعة! بتولد!`,`To the hospital, now! The baby is coming!`]],chat:[[`خد أي طريق! أي طريق!`,`Take any road! Any road!`],[`لو ولد هسميه على اسمك`,`If it is a boy I am naming him after you`],[`ازمر! ازمر!`,`Honk! Honk!`]]},{id:`old`,n:[`عم صلاح، على المعاش`,`Uncle Salah, retired`],m:1,pay:.85,pat:1.5,hag:.6,like:`smooth`,voice:105,skin:`#a97a54`,hair:`#d8d5cd`,top:`#8d9a8a`,acc:`turban`,w:9,hail:[[`على مهلك، ورايا العمر كله`,`Take your time, I have my whole life behind me`],[`وصّلني القهوة، الدومينو مستنية`,`Take me to the ahwa, the dominoes are waiting`]],chat:[[`أنا سوقت تاكسي أربعين سنة، والزحمة هي هي`,`I drove a taxi for forty years. Same traffic`],[`السواق الشاطر يسمع الشارع قبل ما يشوفه`,`A good driver hears the street before he sees it`],[`الكلاكس ده لغة، مش صوت`,`The horn is a language, not a noise`]]},{id:`eng`,n:[`نهى، مهندسة`,`Noha, engineer`],m:2,pay:1.1,pat:1,hag:.4,like:`smooth`,voice:225,skin:`#c4946c`,hair:`#1c1714`,top:`#3c6e71`,acc:`glasses`,w:11,hail:[[`الأبلكيشن قالي ٤٠ دقيقة انتظار، انت أحسن`,`The app said a 40-minute wait. You are better`],[`الموقع مستنيني، والخرسانة مش بتستنى`,`The site is waiting, and concrete does not wait`]],chat:[[`الطريق ده متصمم لألف عربية، وفيه خمس آلاف`,`This road was designed for a thousand cars. It has five thousand`],[`لو كل واحد ساب مسافة، الزحمة دي تفك في دقيقة`,`If everyone left a gap this jam would clear in a minute`],[`المطب ده مش في الرسومات`,`That speed bump is not on the drawings`]]}],Ey={board:[[`يلا بينا يا أسطى`,`Let us go, boss`],[`توكل على الله`,`Off we go, God willing`],[`ربنا يسهل الطريق`,`May the road be easy`]],yes:[[`ماشي، ماشي، بس يلا`,`Fine, fine, just go`],[`غالي بس هركب`,`Expensive, but I am getting in`],[`حاضر يا سيدي`,`As you wish, sir`]],no:[[`لا يا عم، ده كتير`,`No way, that is too much`],[`ليه هو أنا مسافر؟`,`Why, am I travelling abroad?`],[`آخري اللي قلته`,`What I said is my limit`]],gone:[[`خلاص، هاخد المترو`,`Forget it, I will take the metro`],[`روح يا عم، ربنا معاك`,`Go on, God be with you`]],jam:[[`هو في إيه قدام؟`,`What is going on up there?`],[`يا دي الزحمة`,`Oh, this traffic`],[`ما تخش يمين يا أسطى`,`Why not turn right, boss?`],[`أكيد في حد عمل حادثة`,`Someone must have crashed`],[`إحنا واقفين من ساعة`,`We have been sitting here for an hour`],[`العسكري ده نايم؟`,`Is that traffic cop asleep?`]],thread:[[`يا حلاوة! عدّينا بالشعرة`,`Beautiful! We cleared it by a hair`],[`الله عليك يا فنان`,`God bless you, artist`],[`دي مش سواقة، دي جراحة`,`That is not driving, that is surgery`],[`إزاي؟! إزاي؟!`,`How?! How?!`],[`سلكت يا معلم`,`Threaded it, master`]],scrape:[[`حاسب! حاسب!`,`Careful! Careful!`],[`إيه ده؟ خبطنا!`,`What was that? We hit something!`],[`يا ساتر يا رب`,`Lord protect us`],[`ده صوت فلوس`,`That was the sound of money`]],crash:[[`وقّف! قلبي وقف!`,`Stop! My heart stopped!`],[`انت معاك رخصة؟`,`Do you even have a licence?`]],horn:[[`كفاية كلاكسات، دماغي`,`Enough honking, my head`],[`الكلاكس مش هيفتح الطريق`,`The horn will not open the road`]],fast:[[`براحة شوية!`,`Slow down a little!`],[`إحنا مش في فورميلا`,`This is not Formula One`]],open:[[`أهو كده، الطريق فتح`,`There we go, the road opened up`],[`سبحان الله، شارع فاضي`,`Glory be, an empty street`]],late:[[`خلاص اتأخرت`,`That is it, I am late`],[`لو مشيت كنت وصلت`,`I would have arrived sooner on foot`],[`الوقت بيجري وإحنا واقفين`,`Time is running and we are not`]],hot:[[`الجو نار، مفيش تكييف؟`,`It is an oven in here. No AC?`],[`أنا بسيح`,`I am melting`]],good:[[`تسلم إيدك يا أسطى`,`Bless your hands, boss`],[`أحسن سواق في القاهرة`,`Best driver in Cairo`],[`خد دول علشانك`,`Here, a little extra for you`]],ok:[[`شكراً`,`Thanks`],[`وصلنا الحمد لله`,`We arrived, thank God`]],bad:[[`مش راكب معاك تاني`,`Never riding with you again`],[`حرام عليك أعصابي`,`You destroyed my nerves`]],quit:[[`نزّلني هنا! همشي أحسن`,`Let me out here! I will walk`],[`خلاص خلاص، نزّلني`,`Enough, enough, let me out`]],yell:[[`حاسب يا أعمى!`,`Watch it!`],[`فتّح يا أسطى!`,`Open your eyes, boss!`],[`إيه ده يا عم!`,`What the hell, man!`],[`مش شايف؟!`,`Can you not see?!`]],hit:[[`العربية! ده لسه دهان جديد`,`My car! That was new paint`],[`انزلي هنا!`,`Get out here!`],[`معلش معلش، جت سليمة`,`Never mind, no harm done`],[`مين هيدفع ده؟`,`Who is paying for this?`]],far:[[`المشوار ده آخر الدنيا، بس بدفع كويس`,`It is the end of the earth, but I pay well`],[`محدش راضي يروح هناك، انت أملي`,`Nobody will go there. You are my last hope`]]},e2=[{id:`sat`,n:[`السبت: أول وردية`,`Saturday: first shift`],sub:[`يوم عادي. اتعلم الزحمة قبل ما تتعلمك`,`An ordinary day. Learn the jam before it learns you`],start:14,rent:70,pay:1,density:.82,zone:`downtown`,icon:`🚕`,beats:[{h:15,m:[`ساعة الذروة بدأت. الشوارع الجانبية صاحبتك`,`Rush hour is starting. Side streets are your friends`]}]},{id:`sun`,n:[`الأحد: المدارس`,`Sunday: school run`],sub:[`كل باص مدرسة هيقف في نص الشارع`,`Every school bus will stop mid-street`],start:13,rent:100,pay:1.05,density:1.02,zone:`nasr`,icon:`🎒`,beats:[{h:14,m:[`المدارس خرجت! مدينة نصر وقفت`,`Schools are out! Nasr City has stopped`],do:`surge`},{h:16.5,m:[`العيال روّحت. خد نفسك`,`The kids are home. Breathe`],do:`calm`}]},{id:`mon`,n:[`الاثنين: مطرة`,`Monday: rain`],sub:[`نقطتين ميّه والقاهرة بتغرق. الأجرة أغلى والفرامل أضعف`,`Two drops and Cairo floods. Fares up, brakes down`],start:14,rent:125,pay:1.35,density:1.08,rain:1,zone:`mohandessin`,icon:`🌧️`,beats:[{h:17,m:[`المطرة بتزيد. سيب مسافة`,`The rain is getting heavier. Leave a gap`]}]},{id:`tue`,n:[`الثلاثاء: ماتش القمة`,`Tuesday: the derby`],sub:[`قبل الماتش زحمة، وقت الماتش فاضي، وبعده جنان`,`Jammed before kick-off, empty during, madness after`],start:15,rent:145,pay:1.15,density:1.1,zone:`abbasseya`,icon:`⚽`,beats:[{h:16,m:[`الجماهير رايحة الاستاد`,`The fans are heading to the stadium`],do:`surge`},{h:19,m:[`صفارة البداية! الشوارع فضيت`,`Kick-off! The streets are empty`],do:`empty`},{h:20.8,m:[`خلص الماتش! كلاكسات للصبح`,`Full time! Horns until morning`],do:`surge`}]},{id:`wed`,n:[`الأربعاء: خماسين`,`Wednesday: khamaseen`],sub:[`تراب في كل حتة. سوق بالإحساس`,`Dust everywhere. Drive by feel`],start:13,rent:165,pay:1.3,density:.95,dust:1,zone:`giza`,icon:`🌪️`,beats:[{h:15.5,m:[`العاصفة تقيلة. افتح النور`,`The storm is heavy. Lights on`]}]},{id:`thu`,n:[`الخميس: ليلة الأفراح`,`Thursday: wedding night`],sub:[`كل عرسان مصر على كوبري واحد`,`Every couple in Egypt on one bridge`],start:16,rent:185,pay:1.25,density:1.18,zone:`zamalek`,icon:`💍`,beats:[{h:18.5,m:[`الزفّات نزلت. كل العرايس على النيل`,`The wedding parades are out. Every bride is on the Nile`],do:`surge`}]},{id:`fri`,n:[`رمضان: قبل المغرب بساعة`,`Ramadan: an hour to sunset`],sub:[`المدينة كلها بتجري على الفطار. بعد المدفع… الشارع كله ليك`,`The whole city is racing home. After the cannon, the streets are yours`],start:15.6,rent:210,pay:1.6,density:1.3,zone:`ramses`,icon:`🌙`,beats:[{h:16.6,m:[`ربع ساعة على المغرب! الكل بيجري`,`Nearly sunset! Everyone is racing`],do:`surge`},{h:17.75,m:[`مدفع الإفطار… اضرب! القاهرة فضيت`,`The iftar cannon… fire! Cairo is empty`],do:`iftar`},{h:19.6,m:[`رمضان كريم. الشوارع صحيت تاني`,`Ramadan kareem. The streets are waking up again`],do:`night`}]}],t2=[{id:`gada`,t:`taxiold`,n:[`الجدعة ٧٤`,`El Gada3a 74`],d:[`قديمة، ضيقة، وبتعدي من أي حتة`,`Old, narrow, fits anywhere`],price:0,accel:5,vmax:27,turn:1.08,grip:.95,tough:1.1,seats:1,cool:.85},{id:`beda`,t:`taxi`,n:[`البيضا`,`El Beida`],d:[`التاكسي الأبيض. تكييف وأجرة أعلى`,`The white taxi. AC and better fares`],price:2400,accel:6,vmax:32,turn:1,grip:1.05,tough:1,seats:1.12,cool:1.15},{id:`tok`,t:`tuktuk`,n:[`التوكتوك`,`The Toktok`],d:[`بيعدي من خرم الإبرة، بس بطيء`,`Threads a needle, but slow`],price:1500,accel:5.2,vmax:17,turn:1.35,grip:.9,tough:.6,seats:.8,cool:1.3},{id:`mic`,t:`micro`,n:[`الميكروباص`,`The Microbus`],d:[`محدش بيقف قصاده. شحنة ركاب بأجرة مضاعفة`,`Nobody stands in its way. A full load pays double`],price:4200,accel:5.2,vmax:30,turn:.95,grip:.95,tough:1.8,seats:1.9,cool:.9},{id:`bas`,t:`suv`,n:[`الباشا`,`El Basha`],d:[`زباين التجمع بيحبوها`,`Tagamo3 customers love it`],price:6800,accel:7.2,vmax:38,turn:.96,grip:1.15,tough:1.4,seats:1.55,cool:1.4}],n2=[{id:`cool`,n:[`ردياتير`,`Radiator`],d:[`الموتور يستحمل الزحمة والتكييف`,`The engine survives jams with the AC on`],price:[250,600,1200],icon:`🌡️`},{id:`tyre`,n:[`كاوتش وفرامل`,`Tyres and brakes`],d:[`يمسك في المطرة ويلف أسرع`,`Grips in the rain and turns quicker`],price:[300,700,1400],icon:`🛞`},{id:`eng`,n:[`عمرة موتور`,`Engine rebuild`],d:[`ينطلق أسرع لما الطريق يفتح`,`Pulls away harder when a gap opens`],price:[350,800,1600],icon:`⚙️`},{id:`horn`,n:[`كلاكس بحري`,`Ship horn`],d:[`ناس أكتر توسّعلك`,`More drivers let you in`],price:[200,500,1e3],icon:`📯`},{id:`bump`,n:[`إكصدام حديد`,`Steel bumper`],d:[`الخبطة ما توقفكش بسهولة`,`Hits slow you down less`],price:[250,550,1100],icon:`🛡️`},{id:`map`,n:[`تطبيق الزحمة`,`Traffic app`],d:[`يرسملك أسرع طريق مش أقصر طريق`,`Shows the fastest route, not the shortest`],price:[450],icon:`📱`}],r2=[[`ما تبصليش كده`,`Do not look at me like that`],[`سيبها على الله`,`Leave it to God`],[`يا رايح كتّر من الفضايح`,`Go on, make a scene`],[`بحبك يا زحمة`,`I love you, traffic`],[`الصبر مفتاح الكوبري`,`Patience is the key to the bridge`],[`متزمرش، أنا زهقان زيك`,`Do not honk, I am bored too`],[`سواق ومزاجي عالي`,`Driver in a fine mood`],[`رضا الوالدين`,`My parents’ blessing`]],i2=[[0,[`سواق جديد`,`New driver`]],[400,[`أسطى`,`Osta`]],[1200,[`أسطى قديم`,`Seasoned osta`]],[2800,[`معلم الشارع`,`Master of the street`]],[6e3,[`حافظ البلد`,`Knows every alley`]],[12e3,[`ملك الزحمة`,`King of the jam`]]],a2=[[`كلاكس قصير: اللي جنبك يوسّعلك. كلاكس طويل: الزبون يزهق`,`Short honk: people let you in. Long honk: your passenger gets annoyed`],[`قرّب من العربيات من غير ما تلمس، كل تسليكة بفلوس`,`Pass close without touching. Every tasleeka pays`],[`الأحمر على الخريطة يعني زحمة. لف من الشارع الجانبي`,`Red on the map means jammed. Go around by a side street`],[`لو الموتور سخن، اقفل التكييف وامشي`,`If the engine overheats, turn the AC off and keep moving`],[`الميكروباص مش هيوسّعلك. ماتحاولش`,`Microbuses will not let you in. Do not try`],[`قول «زوّد» لو الطريق أحمر، الزبون عارف`,`Ask for more if the route is red. The passenger knows`]],o2=class{G;route=null;rt=0;plan=0;best={steer:0,dir:1};mark=[0,0,0];still=0;tgt=null;rescues=0;constructor(e){this.G=e}drive(e){let t=this.G,n=t.pl,r=t.inp.ctl;if(r.steer=r.gas=r.brake=0,r.hand=!1,t.inp.horn=!1,t.offer)return t.answer(t.offer.asked<1&&Math.random()<.5?`more`:`yes`),r;let i=0,a=0,o;if(t.ride)o=t.ride.route,i=t.ride.tx,a=t.ride.tz;else{if(this.rt-=e,this.rt<=0||!this.tgt||!t.hails.includes(this.tgt)){this.rt=1.5;let e=1e9;this.route=null,this.tgt=null;for(let r of t.hails){if(r.cool>0)continue;let i=t.g.route(n.x,n.z,n.y,r.p.x,r.p.z,t.tr.cost(!0),n.hx,n.hz);i&&i.eta<e&&(e=i.eta,this.route=i,this.tgt=r)}}if(!(o=this.route)||!this.tgt)return r.gas=+(n.v<3),r;i=this.tgt.p.x,a=this.tgt.p.z}let s=Math.hypot(i-n.x,a-n.z);if(s<(t.ride?9:7.8)&&!t.ride?.far)return r.brake=+(n.v>.4),r;if(!o)return r;this.plan-=e,this.plan<=0&&(this.plan=.12,this.think(o.pts,s)),this.still=Math.abs(n.v)<.4?this.still+e:Math.max(0,this.still-e*2);let{steer:c,dir:l}=this.best;if(r.steer=c,l>0){let e=Math.min(15,Math.sqrt(s*5));n.v<e*(1-.45*Math.abs(c))?r.gas=1:n.v>e+1.5&&(r.brake=1)}else l<0?r.brake=1:(r.brake=+(n.v>.3),t.inp.horn=Math.random()<.4);return t.time-this.mark[2]>25&&(Math.hypot(n.x-this.mark[0],n.z-this.mark[1])<5&&(t.rescue(),this.rescues++),this.mark=[n.x,n.z,t.time]),r}think(e,t){let n=this.G,r=n.pl,i=[];n.tr.around(r.x,r.z,26,e=>{e.kind!==1&&Math.abs(e.y-r.y)<2&&!i.includes(e)&&i.push(e)});let a=[0];for(let t=3;t<Math.min(e.length,240);t+=3)a.push(a[a.length-1]+Math.hypot(e[t]-e[t-3],e[t+2]-e[t-1]));let o=(t,n)=>{let r=1e9,i=0;for(let o=0;o<a.length-1;o++){let s=e[o*3],c=e[o*3+2],l=e[o*3+3]-s,u=e[o*3+5]-c,d=Math.max(0,Math.min(1,((t-s)*l+(n-c)*u)/(l*l+u*u||1))),f=Math.hypot(t-s-l*d,n-c-u*d);f<r-.01&&(r=f,i=a[o]+d*(a[o+1]-a[o]))}return[i,r]},[s]=o(r.x,r.z),c=-1e9;for(let l of[1,0,-1])for(let u of l?[-1,-.6,-.3,-.12,0,.12,.3,.6,1]:[0]){let d=r.x,f=r.z,p=r.h,m=r.v,h=0,g=r.steer,_=l>0?1.8:1.4,v=_;for(let e=.15;e<=_;e+=.15){g+=Math.max(-.8,Math.min(.8,u-g)),m=l>0?Math.min(m+6*.15,13*(1-.45*Math.abs(u)),3+Math.sqrt(t)*2.2):l<0?Math.max(m-6*.15,-5):Math.max(0,m-1.5);let n=g*p1(.66,.085,m1(0,30,Math.abs(m)))*r.st.turn;p+=m*Math.tan(n)/(r.st.hl*1.28)*.15,d+=Math.cos(p)*m*.15,f+=Math.sin(p)*m*.15;let a=Math.cos(p),o=Math.sin(p),s=!1;for(let t of i){let n=t.x+t.hx*t.v*e,i=t.z+t.hz*t.v*e,c=n-d,l=i-f;if(c*c+l*l>50)continue;let u=!1;for(let[e,n]of[[a,o],[-o,a],[t.hx,t.hz],[-t.hz,t.hx]]){let i=(r.hl+.1)*Math.abs(a*e+o*n)+(r.hw+.1)*Math.abs(-o*e+a*n),s=t.hl*Math.abs(t.hx*e+t.hz*n)+t.hw*Math.abs(-t.hz*e+t.hx*n);if(Math.abs(c*e+l*n)>i+s){u=!0;break}}if(!u){s=!0;break}}if(s){v=e;break}}let[y,b]=o(d,f),x=n.g.surface(d,f,r.y).on;h=(y-s)*(l<0?.6:1)-Math.max(0,b-4)*.9-(x?0:4)-(v<_?(_-v)*9+2:0)-Math.abs(u)*.3-(l<0?1.5:0);let S=Math.max(0,Math.min(a.length-2,a.findIndex(e=>e>y+3))),C=Math.atan2(e[S*3+5]-e[S*3+2],e[S*3+3]-e[S*3]);h+=Math.cos(C-p)*2.2,this.still>2&&(h+=Math.random()*this.still*.8-(l?0:this.still)),u===this.best.steer&&l===this.best.dir&&(h+=.35),h>c&&(c=h,this.best={steer:u,dir:l})}}},s2={low:{view:300,shadow:0,geo:0,trees:220,peds:22,cars:56,carR:105,pr:.9,bloom:!1,aniso:1},medium:{view:430,shadow:1024,geo:1,trees:600,peds:38,cars:100,carR:140,pr:1.25,bloom:!1,aniso:4},high:{view:640,shadow:2048,geo:2,trees:1600,peds:66,cars:150,carR:185,pr:1.5,bloom:!1,aniso:8},ultra:{view:940,shadow:4096,geo:2,trees:2800,peds:100,cars:200,carR:240,pr:2,bloom:!1,aniso:16}},c2=new H,l2={x:0,z:0,y:0,hx:0,hz:0},u2={mostakbal:[35147,2187]},d2=class{r;city;mg;q;inp;scene=new gi;cam;sky;world;lm;g;tr;pl;peds;cars;snd=new gy;ui;state=`menu`;sh=null;hails=[];ride=null;offer=null;offerT=0;heat=0;fuel=1;ac=!1;combo=0;comboT=0;body=new si;hour=16.6;rain=0;dust=0;time=0;street=null;zone;camMode=X.cam;cy=0;cd=0;hornT=0;lastHorn=9;rt=0;ht=0;ribbon;marker;wheels=[];officers=new Map;red=new Map;spin=0;steam=0;stuck=0;lights;lt=0;ghosts=[];gt=0;rainM;shake=0;bot=!1;yells=[];wrong=0;hint=0;auto;miss=0;dry=0;fov=62;loadT=0;menuCam=0;wasOn=!0;lateSaid=!1;exact=null;iftar=0;skid=0;constructor(e,t,n,r,i){this.r=e,this.city=t,this.mg=n,this.q=r,this.inp=i,this.cam=new ld(62,innerWidth/innerHeight,.35,15e3),this.sky=new hy(this.scene,r.shadow),this.lm=new v0(this.scene,r.geo?1:.8),this.world=new s0(this.scene,t.zones,t.tiles,r,this.lm.avoid()),this.g=new tv(t.zones,t.tiles),this.tr=new ay(this.g,t.zones,r.cars,r.carR),this.pl=new sy(this.g,this.tr),this.peds=new fy(this.scene,this.g,this.tr,t.zones,r.peds,r.shadow>0),this.cars=new py(this.scene,r.cars+160,r.geo>1?62:r.geo?42:26,r.shadow>0),this.scene.add(this.body),this.zone=t.zones[0],this.tr.onHonk=(e,t,n,r)=>{this.state!==`pause`&&this.snd.horn(e,t,n,r)},this.peds.onYell=e=>this.yell(e,y1(Ey.yell));let a=new po;a.setAttribute(`position`,new Ca(new Float32Array(1200),3).setUsage(_t)),a.setAttribute(`uv`,new Ca(new Float32Array(800),2).setUsage(_t));let o=[];for(let e=0;e<199;e++)o.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);a.setIndex(o),this.ribbon=new bs(a,new Tl({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:T_.uTime},vertexShader:`varying vec2 v;varying float d;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v;varying float d;uniform float uTime;void main(){float a=abs(v.x-.5)*2.;float c=fract(v.y/5.5-uTime*1.1+a*.28);float s=smoothstep(.0,.06,c)*smoothstep(.42,.36,c);float e=smoothstep(1.,.82,a);gl_FragColor=vec4(mix(vec3(.18,.5,.98),vec3(.86,.95,1.),s),(.4+.45*s)*e*smoothstep(135.,60.,d)*smoothstep(2.,7.,d));}`})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=2,this.scene.add(this.ribbon),this.marker=new bs(new ul(7,7,9,28,1,!0).translate(0,4.5,0),new Tl({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:T_.uTime},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float uTime;void main(){float a=pow(1.-v.y,2.2)*(.55+.25*sin(uTime*4.));gl_FragColor=vec4(.2,.9,.45,a);}`})),this.marker.visible=!1,this.marker.renderOrder=3,this.scene.add(this.marker);let s=new ul(.07,.09,3.6,5).translate(0,1.8,0);new ll(.34,.9,.3).translate(0,3.8,0).toNonIndexed(),this.lights=[new ic(s,new eu({color:3356216}),48),new ic(new gl(.24,8,6),new ns({color:0xffffff}),48)];for(let e of this.lights)e.count=0,e.frustumCulled=!1,this.scene.add(e);let c=new Float32Array(9e3),l=_1(4);for(let e=0;e<1500;e++){let t=l()*40-20,n=l()*22,r=l()*40-20;c.set([t,n,r,t+.07,n+.85,r],e*6)}let u=new po;u.setAttribute(`position`,new Ca(c,3)),this.rainM=new Cc(u,new Tl({transparent:!0,depthWrite:!1,uniforms:{uTime:T_.uTime,uC:{value:new H},uR:T_.uWet},vertexShader:`uniform float uTime;uniform vec3 uC;void main(){vec3 p=position;float h=p.y-uTime*19.;p.y=mod(h,22.)-8.;p.xz=mod(p.xz-uC.xz+20.,40.)-20.;p+=uC;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float uR;void main(){gl_FragColor=vec4(.8,.86,.94,.55*uR);}`})),this.rainM.frustumCulled=!1,this.rainM.visible=!1,this.rainM.renderOrder=5,this.scene.add(this.rainM),this.setCar()}get car(){return t2.find(e=>e.id===X.car)||t2[0]}up(e){return X.upg[e]||0}setCar(){let e=this.car,t=e.t,n=hv[t];this.body.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),this.body.clear(),this.wheels=[];let r=u1(!0),i=new rv;i.skip=!0;let a=gv(t,i),o=e=>{e.setAttribute(`iCol`,new Cs(new Float32Array(vv[t][0]),3)),e.setAttribute(`iSt`,new Cs(new Float32Array([0,0,1,1]),4));let n=new ic(e,r,1);return n.setMatrixAt(0,new ir),n.castShadow=this.q.shadow>0,n.receiveShadow=!0,n.frustumCulled=!1,n},s=o(a);s.name=`shell`,this.body.add(s);let c=new Set;for(let[e,t,n,r]of i.wh){let i=e.toFixed(1)+Math.sign(t);if(c.has(i))continue;c.add(i);let a=new si;a.position.set(e,n,t);let s=o(bv(n,r));t<0&&(s.rotation.y=Math.PI),a.add(s),this.body.add(a),this.wheels.push({m:s,f:e>.2})}let l=yv[t];if(l){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.font=`64px Rakkas`,t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.lineWidth=9,t.strokeStyle=`#7c1f10`,t.strokeText(r2[X.sticker%r2.length][0],256,66,490),t.fillStyle=`#ffd34d`,t.fillText(r2[X.sticker%r2.length][0],256,66,490);let n=new al(e);n.colorSpace=mt;let[r,i,a,o,s]=l,c=e=>[p1(r,a,e)-.035,p1(i,o,e)+.02],[u,d]=c(.12),[f,p]=c(.8),m=new po;m.setAttribute(`position`,new G([u,d,-s,u,d,s,f,p,s,f,p,-s],3)),m.setAttribute(`uv`,new G([0,0,1,0,1,1,0,1],2)),m.setIndex([0,1,2,0,2,3]),this.body.add(new bs(m,new ns({map:n,transparent:!0,side:2,fog:!1})))}let u=this.pl.st;u.accel=e.accel*(1+this.up(`eng`)*.13),u.vmax=e.vmax*(1+this.up(`eng`)*.04),u.turn=e.turn*(1+this.up(`tyre`)*.04),u.grip=e.grip*(1+this.up(`tyre`)*.12),u.tough=e.tough*(1+this.up(`bump`)*.35),u.hl=this.pl.hl=n[0]/2,u.hw=this.pl.hw=n[1]/2}vis=(e,t)=>{let n=e-this.cam.position.x,r=t-this.cam.position.z;return this.cam.getWorldDirection(c2),n*c2.x+r*c2.z>Math.hypot(n,r)*.55};async menuScene(){this.state=`menu`,this.clear();let e=this.lm.items.find(e=>e.l.id===`talaat`);this.hour=16.9,this.rain=this.dust=0,this.tr.mood={hour:16,density:1.15,speed:1,empty:0,rain:0,officer:!1},this.pl.place(e.x,e.z,-50,0),this.body.visible=!1,await this.g.update(e.x,e.z),this.tr.reset(),this.warm(!0)}clear(){this.hails.forEach(e=>this.peds.remove(e.p)),this.hails=[],this.officers.forEach(e=>this.peds.remove(e)),this.officers.clear(),this.ride=null,this.offer=null,this.combo=0,this.heat=0,this.steam=0,this.marker.visible=!1,this.ribbon.visible=!1,this.peds.empty=0,this.yells=[],this.lateSaid=!1}warm(e=!1){this.tr.mood.hour=this.hour,this.tr.nt=0,this.tr.update(.016,this.pl,()=>!1),this.tr.fill(this.pl,()=>!1,!0);for(let e=0;e<90;e++)this.tr.update(.05,this.pl,()=>!0);this.peds.ps=this.peds.ps.filter(e=>e.keep),this.peds.update(.016,this.pl,()=>!1,!0),this.body.visible=!e}async start(e,t,n,r){this.state=`pause`,this.clear(),this.snd.start(),this.setCar();let i=this.city.zones.find(e=>e.id===n)||this.city.zones[0],[a,o]=this.exact||u2[i.id]||[i.x,i.z];await this.g.update(a,o);let s=this.g.nearest(a,o,NaN,500,e=>e.cls>=2&&e.cls<=4&&!e.br&&!e.link&&!e.rb&&e.len>45)||this.g.nearest(a,o,NaN,900,e=>!e.br&&e.len>25),c=J(s.s,12,s.e.len-12),l=this.tr.lanesOf(s.e);this.g.pose(s.e,c,1,this.tr.laneLat(s.e,l.n-1),l2),this.pl.place(l2.x,l2.z,l2.y,Math.atan2(l2.hz,l2.hx)),this.rain=t.rain&&e!==`free`?.7:0,this.dust=t.dust&&e!==`free`?.75:0,this.hour=r??t.start;let u=1+X.week*.35;this.sh={mode:e,day:t,rent:e===`free`?0:Math.round(t.rent*(e===`daily`?1:u)),cash:0,tips:0,fuelCost:0,repair:0,fines:0,trips:0,passes:0,bestCombo:0,h0:this.hour,hour:this.hour,over:!1,beat:0,style:0},this.tr.mood={hour:this.hour,density:t.density,speed:1,empty:0,rain:this.rain,officer:!1},this.tr.reset(),this.fuel=1,this.ac=!1,this.world.update(this.pl.x,this.pl.z);let d=performance.now();for(;this.world.ready(this.pl.x,this.pl.z,170)<1&&performance.now()-d<15e3;)this.world.update(this.pl.x,this.pl.z),await new Promise(e=>setTimeout(e,40));this.warm(),this.cy=this.pl.h,this.cd=0,this.state=`play`,this.zone=i,this.ht=0,this.hint=X.tut||e!==`shift`?99:0,this.snd.station=X.station,this.hint>1&&this.ui.news(t.sub,!0)}finish(){let e=this.sh;if(!e)return;this.state=`end`,this.ui.offer(null),this.ui.ride(null),this.snd.my(0,!1);let t=Math.round(e.cash+e.tips-e.fines-e.fuelCost-e.rent),n=t>=0||e.mode===`free`;if(X.money=Math.max(0,X.money+t),X.passes+=e.passes,X.trips+=e.trips,X.combo=Math.max(X.combo,e.bestCombo),X.xp+=Math.max(0,Math.round((e.cash+e.tips)*.8+e.passes*2)),e.mode===`shift`&&n&&(X.best=Math.max(X.best,t),X.day++,X.day>=e2.length&&(X.day=0,X.week++)),e.mode===`daily`){let e=f2();X.daily={[e]:Math.max(X.daily[e]??-9999,t)}}X.tut=!0,vy(),this.ui.end(),n?this.snd.fx(`good`):this.snd.fx(`no`)}spot(){let e=this.pl,t=this.hint<3,n=1+Math.max(0,this.miss-3,this.dry-6)*.2,r=Math.min(t?110*n:1e9,this.q.carR+40);this.miss++;let i=this.tr.near.filter(t=>!t.br&&!t.link&&!t.rb&&t.cls>=2&&t.len>14&&Math.hypot(t.mx-e.x,t.mz-e.z)<r+t.len/2),a=0;for(let o=0;o<40&&a<5;o++){let o=y1(i);if(!o)return null;let s=o.one||Math.random()<.5?1:-1,c=6+Math.random()*(o.len-12);this.g.pose(o,c,s,o.w/2+.75,l2);let{x:l,z:u,hx:d,hz:f}=l2,p=l-e.x,m=u-e.z,h=Math.hypot(p,m);if(h<28||h>r||p*e.hx+m*e.hz<-10&&Math.random()<.85/n||h<50&&!t&&this.vis(l,u)||this.hails.some(e=>Math.hypot(e.p.x-l,e.p.z-u)<45))continue;a++;let g=this.g.route(e.x,e.z,e.y,l,u,()=>.1,e.hx,e.hz);if(!(this.miss<25&&(!g||g.len>(t?170:160+h*1.4)*n)))return this.miss=0,{e:o,s:c,x:l,z:u,h:Math.atan2(-d,f)}}return null}dest(e,t,n,r){if(r){let n=this.sh?.mode===`free`,r=y1(this.city.zones.filter(r=>{let i=Math.hypot(r.x-e,r.z-t);return n?i>3200&&i<42e3:i>1500&&i<2900}));if(r)return{n:[r.ar,r.en],x:r.x,z:r.z}}let i=this.hint<5?150:160,a=this.hint<5?520:820,o=(n,r)=>{let o=Math.hypot(n-e,r-t);return o>i&&o<a},s=[];for(let e of this.city.pois)o(e[3],e[4])&&e[1]&&(n.id!==`preg`||e[0]===`hosp`)&&s.push({n:e[0]===`metro`&&!e[1].includes(`محطة`)?[`محطة ${e[1]}`,`${e[2]||e[1]} metro`]:[e[1],e[2]||e[1]],x:e[3],z:e[4]});for(let e of this.lm.items)o(e.x,e.z)&&n.id!==`preg`&&s.push({n:[e.l.ar,e.l.en],x:e.x,z:e.z});if(n.id===`preg`&&!s.length)return null;if(s.length&&Math.random()<.55||n.id===`preg`)return y1(s);let c=[...this.g.edges.values()],l=this.g.nearest(e,t,0,40)?.e.ar;for(let e=0;e<80;e++){let e=y1(c);if(e.ar&&e.ar!==l&&!e.br&&!e.link&&e.cls>=2&&o(e.mx,e.mz))return{n:[e.ar,e.en||e.ar],x:e.mx,z:e.mz}}return s.length?y1(s):null}spawnHail(){this.dry++;let e=this.spot();if(!e)return;let t=Math.random()*Ty.reduce((e,t)=>e+t.w,0),n=Ty[0];for(let e of Ty)if((t-=e.w)<=0){n=e;break}let r=this.sh?.mode===`free`,i=this.hint>5&&n.id!==`preg`&&Math.random()<(r?.4:.1),a=this.dest(e.x,e.z,n,i);if(!a)return;let o=0,s=0,c=0,l=a.x,u=a.z;if(i){let t=this.mg.route(e.x,e.z,a.x,a.z);if(!t||!r&&t.len>4200)return;o=t.len,s=o/11,c=.4}else{let t=this.g.nearest(a.x,a.z,NaN,150,e=>!e.br&&!e.link&&e.cls>=2);if(!t)return;let n=t.e.one?t.e.w/2-1.2:(t.lat>=0?1:-1)*(t.e.w/2-1.2);this.g.pose(t.e,J(t.s,Math.min(9,t.e.len/2),Math.max(t.e.len-9,t.e.len/2)),1,n,l2),l=l2.x,u=l2.z;let r=this.g.route(e.x,e.z,0,l,u,this.tr.cost(!0));if(!r||r.len<170||r.len>2600||r.eta>(this.hint<5?75:125)*(1+J((this.dry-4)*.12,0,2.5)))return;o=r.len,s=r.eta,c=r.edges.reduce((e,t)=>e+this.tr.jamAt(t.e)*t.e.len,0)/r.edges.reduce((e,t)=>e+t.e.len,0)}let d=o/1e3,f=this.city.zones[e.e.zone],p=i?24+d*15:13+d*13+Math.min(130,s)*.34;p*=n.pay*(this.sh?.day.pay??1)*this.car.seats*(f.style>=5&&f.style!==7&&f.style!==9?1.15:1)*(.86+Math.random()*.2);let m=this.peds.make(e.x,e.z,0,n.m);m.keep=!0,m.st=1,m.h=e.h,m.wave=1,n.id===`groom`&&(m.sh=[.02,.02,.025],m.tr=[.02,.02,.025]),this.dry=0,this.hails.push({p:m,e:e.e,ty:n,to:a.n,tx:l,tz:u,len:o,price:Math.max(12,Math.round(p)),far:i,asked:0,cool:0,line:y1(i?Ey.far:n.hail),eta:s,jam:c,talked:!1,t:0})}answer(e){let t=this.offer;if(!t||this.ride)return;if(e===`no`){t.cool=12,this.offer=null,this.ui.offer(null),this.snd.fx(`click`);return}if(e===`more`){if(t.asked++,Math.random()<J(.82-t.ty.hag*.5+t.jam*.35-(t.asked-1)*.3+(this.sh.day.pay-1)*.4))t.price=Math.round(t.price*1.22),t.line=y1(Ey.yes),this.snd.fx(`cash`);else if(Math.random()<.3+t.asked*.22){t.line=y1(Ey.gone),this.ui.say(t.line,t.ty,.2),this.snd.fx(`no`),this.drop(t),this.offer=null,this.ui.offer(null);return}else t.line=y1(Ey.no),this.snd.fx(`no`);this.offerT=12,this.snd.speak(t.ty.voice,Z(t.line).length),this.ui.offer(t);return}this.offer=null,this.ui.offer(null),t.p.st=3,t.p.wave=0,this.hails=this.hails.filter(e=>e!==t);let n=t.ty.pat,r=this.ride={...t,pat:1,T:(t.eta*1.8+45)*n,route:null,long:null,li:0,chat:5+Math.random()*4,passes:0,hits:0,start:this.time,warned:!1,left:t.len};t.far&&(r.long=this.mg.route(this.pl.x,this.pl.z,t.tx,t.tz)?.pts||null),this.rt=0,this.snd.fx(`door`),setTimeout(()=>{this.peds.remove(t.p),this.ride===r&&(this.ui.say(y1(Ey.board),t.ty,.8),this.snd.fx(`door`))},900),this.ui.ride(r),this.hint<5&&(this.hint=4)}drop(e){e.p.keep=!1,e.p.wave=0,e.p.st=0,e.p.e=e.e,e.p.s=this.g.nearest(e.p.x,e.p.z,0,30)?.s??1,this.hails=this.hails.filter(t=>t!==e)}yell(e,t){this.yells.length<3&&(this.yells.push({p:e,b:t,t:1.7}),this.snd.speak(120+e.id%9*16,9))}talk(e,t=.6){let n=this.ride;n&&n.chat<90&&(this.ui.say(y1(Ey[e]),n.ty,t),n.chat=7+Math.random()*6)}endRide(e){let t=this.ride,n=this.sh;this.ride=null,this.marker.visible=!1,this.ribbon.visible=!1;let r=this.pl.x-this.pl.hz*2,i=this.pl.z+this.pl.hx*1*2,a=this.peds.make(r,i,this.pl.y,t.ty.m),o=this.g.nearest(r,i,this.pl.y,30);if(o&&!o.e.br&&(a.e=o.e,a.s=o.s,a.sd=o.lat>=0?1:-1,a.st=0),this.snd.fx(`door`),e){let e=t.pat<=0,r=Math.round(t.price*(e?.7:1)),i=e?0:Math.round(t.price*.42*t.pat+Math.min(t.passes,14)*(t.ty.like===`thread`?1:.35));n.cash+=r,n.tips+=i,n.trips++;let a=e?.15:t.pat>.4?.95:.62;this.ui.say(y1(e?Ey.bad:t.pat>.4?Ey.good:Ey.ok),t.ty,a),this.snd.fx(`cash`),this.ui.combo(0,[`+${xy(r+i)} ج`,`+${r+i} EGP`],i?Z([`بقشيش ${xy(i)}`,`${i} tip`]):``),this.loadT=0}else this.ui.say(y1(Ey.quit),t.ty,.05),this.snd.fx(`no`);this.ui.ride(null),this.ht=0,this.hint<99&&(this.hint=99),n.over&&setTimeout(()=>this.sh===n&&this.state===`play`&&this.finish(),2300)}update(e){this.time+=e,T_.uTime.value+=e;let t=this.pl,n=this.state===`menu`;if(this.state===`pause`){this.render(0);return}if(n){this.menuCam+=e;let n=this.menuCam*.035+1.1;this.cam.position.set(t.x+Math.cos(n)*25,7.2+Math.sin(this.menuCam*.1)*1.6,t.z+Math.sin(n)*25),this.cam.lookAt(t.x-Math.cos(n)*20+(yy.v===`ar`?1:-1)*Math.sin(n)*9,5.4,t.z-Math.sin(n)*20-(yy.v===`ar`?1:-1)*Math.cos(n)*9),this.fov=58,this.sim(e),this.render(e);return}let r=this.bot?(this.auto??=new o2(this)).drive(e):this.inp.read(),i=this.sh;this.state===`end`&&(r.gas=0,r.brake=+(t.v>.3),r.steer=0,this.inp.horn=!1),this.fuel<=0&&(r.gas=0),this.steam>0&&(r.gas*=.38);let a=e>.024?2:1,o=this.lm.solids(t.x,t.z).map(e=>({x:e.x,z:e.z,r:e.l.solid}));for(let n=0;n<a;n++){t.update(e/a,r,this.rain,this.avoid,o);for(let e of t.ev)this.event(e)}!t.on&&t.y<.5&&this.water(t.x,t.z)&&(this.rescue(),i.fines+=25,this.ui.news([`العربية نزلت النيل! الونش بـ ٢٥ جنيه`,`You drove into the Nile! The winch costs 25 EGP`]),this.snd.fx(`crash`)),this.sim(e),this.state===`play`&&this.rules(e,r),this.camera(e,r),this.render(e),this.snd.listen(t.x,t.z,this.cy),this.snd.engine(t.rpm,r.gas,Math.abs(t.v),this.rain,t.slip)}avoid=(e,t)=>this.lm.items.some(n=>Math.abs(n.x-e)<180&&Math.hypot(n.x-e,n.z-t)<n.l.clear);water(e,t){let n=this.g.tiles.get(Math.floor(e/1024)+`_`+Math.floor(t/1024));if(!n)return!1;let r=n=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r};return n.t.areas.some(e=>e.k===1&&r(e.r[0])&&!e.r.slice(1).some(r))}rescue(){let e=this.pl,t=this.g.nearest(e.lx,e.lz,e.ly,60)||this.g.nearest(e.x,e.z,NaN,200,e=>!e.br);if(t){this.g.pose(t.e,t.s,1,t.e.one?0:t.e.w*.22,l2),e.place(l2.x,l2.z,l2.y,Math.atan2(l2.hz,l2.hx)),this.cy=e.h;for(let t of this.tr.vs)Math.hypot(t.x-e.x,t.z-e.z)<7&&(t.dead=!0)}}event(e){let t=this.sh,n=this.ride;switch(e.k){case`pass`:{this.combo++,this.comboT=6.5,t.passes++,t.bestCombo=Math.max(t.bestCombo,this.combo);let r=Math.min(5,.5+this.combo*.3)*(e.both?1.8:1)*(e.big?1.3:1);t.tips+=r,t.style+=r,this.snd.fx(`pass`,this.combo);let i=e.both?[`زنقة!`,`Squeezed!`]:this.combo>=25?[`ملك الزحمة`,`King of the jam`]:this.combo>=14?[`أسطورة`,`Legend`]:this.combo>=8?[`يا فنان`,`Artist`]:this.combo>=4?[`الله ينوّر`,`Smooth`]:[`سلكت`,`Threaded`];this.ui.combo(this.combo,i,`${xy(Math.max(0,Math.round(e.gap*100)))} ${Z([`سم`,`cm`])}`),n&&(n.passes++,n.pat=Math.min(1,n.pat+(n.ty.like===`thread`?.03:n.ty.like===`smooth`?-.006:.012)),this.combo===5||this.combo===12)&&this.talk(`thread`,.95);break}case`scrape`:case`crash`:case`wall`:case`edge`:{let t=e.k===`crash`||e.v>5;if(e.v<.7)break;if(this.combo>3&&this.ui.combo(0,[`اتقطعت`,`Combo lost`],``),this.combo=0,this.snd.fx(t?`crash`:`scrape`),this.shake=Math.min(1,e.v*.12),this.ui.flash(),n&&(n.hits++,this.talk(t?`crash`:`scrape`,.15)),`veh`in e&&e.veh){let t=e.veh;Math.random()<.7&&this.yells.push({p:t,b:y1(Ey.hit),t:2})}break}case`bump`:this.snd.fx(`bump`),this.shake=Math.max(this.shake,.15)}}sim(e){let t=this.pl;if(this.loadT-=e,this.loadT<=0&&(this.loadT=.5,this.g.update(t.x,t.z)),this.world.update(t.x,t.z,t.vx,t.vz),this.lm.update(this.cam.position.x,this.cam.position.z),this.tr.extra.length=0,this.body.visible)for(let[e,t]of this.officers)this.tr.extra.push(t);for(let e of this.world.solid)Math.abs(e.x-t.x)+Math.abs(e.z-t.z)<30&&this.tr.extra.push(e);this.peds.update(e,t,this.vis),this.tr.update(e,t,this.vis)}rules(e,t){let n=this.sh,r=this.pl,i=Math.abs(r.v);n.hour=this.hour+=e*(n.mode===`free`?.006:8/540),this.tr.mood.hour=this.hour,this.tr.mood.rain=this.rain;let a=this.tr.mood,o=n.mode===`free`?void 0:n.day.beats[n.beat];o&&this.hour>=o.h&&(n.beat++,this.ui.news(o.m,!0),this.snd.fx(`msg`),o.do===`surge`?(a.density=n.day.density*1.3,a.empty=0):o.do===`calm`?a.density=n.day.density*.75:o.do===`empty`?a.empty=.9:o.do===`night`?(a.empty=0,a.density=.85,this.peds.empty=0):o.do===`iftar`&&(a.empty=1,this.peds.empty=1,this.snd.fx(`cannon`),this.shake=.5,this.iftar=1)),a.empty<.5&&(this.peds.empty=h1(this.peds.empty,0,.5,e)),n.mode!==`free`&&!n.over&&this.hour>=n.h0+8&&(n.over=!0,this.ui.news(this.ride?[`الوردية خلصت. وصّل آخر زبون`,`Shift over. Drop your last passenger`]:[`الوردية خلصت`,`Shift over`]),this.snd.fx(`msg`),this.hails.slice().forEach(e=>this.drop(e)),this.offer&&(this.offer=null,this.ui.offer(null)),this.ride||setTimeout(()=>this.sh===n&&this.state===`play`&&this.finish(),2200));let s=this.car.cool*(1+this.up(`cool`)*.3),c=J(1-Math.abs(this.hour-14.5)/8)*(1-this.rain*.8),l=(i<2.5?.0045+c*.0025:-.02*m1(2.5,12,i))+(this.ac?.003:0)+t.gas*.002*(i<5);if(this.heat=J(this.heat+e*(l>0?l/s:l*s)),this.heat>=1&&this.steam<=0&&(this.steam=1,this.ac=!1,this.ui.news([`الموتور سخّن! سيبه يبرد وامشي بهدوء`,`The engine overheated! Drive gently until it cools`]),this.snd.fx(`no`)),this.steam>0&&(this.heat-=e*.035,this.heat<.55&&(this.steam=0)),this.fuel=Math.max(0,this.fuel-e*(34e-5+i*42e-6+(this.ac?12e-5:0))),this.fuel<=0&&i<.5&&(n.fuelCost+=35,this.fuel=.25,this.ui.news([`البنزين خلص! جركن بـ ٣٥ جنيه`,`Out of petrol! A jerrycan cost 35 EGP`])),i<1&&this.fuel<.96&&this.city.pois.some(e=>e[0]===`fuel`&&Math.abs(e[3]-r.x)<24&&Math.abs(e[4]-r.z)<24)&&(this.fuel=Math.min(1,this.fuel+e*.16),n.fuelCost+=e*.16*70),this.inp.horn){this.hornT===0&&(this.snd.my(this.up(`horn`),!0),this.tr.nudge(r,.75+this.up(`horn`)*.22)),this.hornT+=e,this.hornT>1.1&&this.ride&&this.ride.ty.id!==`preg`&&(this.ride.pat-=e*.035,Math.random()<e*.5&&this.talk(`horn`,.25));for(let t of this.peds.ps)(t.st===2||t.st===4)&&Math.hypot(t.x-r.x,t.z-r.z)<14&&(t.s+=e*2)}else this.hornT&&this.snd.my(0,!1),this.hornT=0;this.lastHorn,(this.comboT-=e)<0&&this.combo&&(this.combo=0),this.lt-=e,this.lt<=0&&(this.lt=.3,this.signals());for(let[e,t]of this.officers){let a=Math.hypot(e.x-r.x,e.z-r.z),o=this.red.get(e)??99,s=e.r+2;this.red.set(e,a),a<s&&o>=s&&i>2.2&&r.hit&&!this.tr.green(e,r.hx,r.hz)&&r.y<2&&(n.fines+=15,this.yell(t,[`وقّف يا أسطى! رخصك!`,`Stop, boss! Your licence!`]),this.snd.fx(`whistle`),this.ui.news([`كسرت الإشارة قدام العسكري: ١٥ جنيه`,`You ran a red in front of the officer: 15 EGP`]),this.ride&&(this.ride.pat-=.05))}let u=r.hit;u&&r.on&&u.e.one&&!u.e.link&&u.e.cls<5&&r.v>3&&r.hx*u.tx+r.hz*u.tz<-.6?(this.wrong+=e,this.wrong>1.4&&this.wrong<1.4+e*1.5&&(this.ui.news([`انت ماشي عكسي!`,`You are driving the wrong way!`]),[...this.officers.keys()].some(e=>Math.hypot(e.x-r.x,e.z-r.z)<80)&&(n.fines+=25,this.snd.fx(`whistle`)))):this.wrong=Math.max(0,this.wrong-e*2),u&&u.d<16&&(this.street=u.e,this.zone=this.city.zones[b1(this.city.zones,r.x,r.z)]),this.stuck=i<.4&&t.gas>.5?this.stuck+e:0,this.stuck>7&&(this.stuck=-12,this.ui.news([`اتزنقت؟ من القايمة: رجعني على الطريق`,`Stuck? Pause menu: put me back on the road`],!0)),this.ht-=e;let d=n.over?0:this.hint<3?2:5;this.ht<=0&&this.hails.length<d&&(this.ht=this.hails.length<2?.25:2.5,this.spawnHail());for(let t of this.hails.slice()){t.cool-=e;let a=Math.hypot(t.p.x-r.x,t.p.z-r.z);t.t=(t.p.x-r.x)*r.hx+(t.p.z-r.z)*r.hz<0&&a>55?t.t+e:0,a>this.q.carR+90||t.t>9&&!this.vis(t.p.x,t.p.z)?(t.p.keep=!1,this.peds.remove(t.p),this.hails=this.hails.filter(e=>e!==t),this.offer===t&&(this.offer=null,this.ui.offer(null))):(a<30&&(t.p.h+=g1(t.p.h,Math.atan2(r.z-t.p.z,r.x-t.p.x))*Math.min(1,e*4)),!this.ride&&!this.offer&&t.cool<=0&&a<8.5&&i<1.6&&Math.abs(r.y)<2&&!n.over&&(this.offer=t,this.offerT=14,this.ui.offer(t),this.snd.speak(t.ty.voice,Z(t.line).length),this.hint<3&&(this.hint=3)))}if(this.offer){this.offerT-=e;let t=Math.hypot(this.offer.p.x-r.x,this.offer.p.z-r.z);this.offer.p.tx=r.x,this.offer.p.tz=r.z,(t>14||this.offerT<=0)&&(this.offer.cool=5,this.offer=null,this.ui.offer(null))}let f=this.ride;f?this.riding(f,e,i,c,t):(this.ribbon.visible=!1,this.marker.visible=!1),this.tutorial();for(let t of this.yells)t.t-=e;this.yells=this.yells.filter(e=>e.t>0)}riding(e,t,n,r,i){let a=this.pl,o=e.ty.like,s=1;if(o===`music`&&(s=this.snd.station?.72:1.12),o===`cool`&&(s=this.ac?.74:1.15),o===`smooth`&&n>16&&(s*=1.35),o===`fast`&&n>11&&(s*=.8),r>.55&&!this.ac&&o!==`cool`&&(s*=1.07),e.pat-=t/e.T*s,e.pat<0&&!e.warned&&(e.warned=!0,this.talk(`late`,.15)),e.pat<-.7){this.endRide(!1);return}if(e.chat-=t,e.chat<=0){let t=J(e.pat,0,1)*.6+.35;n<1.2&&a.idle>4?this.talk(`jam`,.35):r>.6&&!this.ac&&Math.random()<.35?this.talk(`hot`,.4):n>19&&o===`smooth`?this.talk(`fast`,.3):n>13&&Math.random()<.3?this.talk(`open`,.9):(this.ui.say(y1(e.ty.chat),e.ty,t),e.chat=10+Math.random()*9)}this.rt-=t;let c=Math.hypot(e.tx-a.x,e.tz-a.z);if(e.far&&c<700&&e.route?.edges.length,e.far&&c<600){let t=this.g.nearest(e.tx,e.tz,NaN,250,e=>!e.br&&!e.link&&e.cls>=2);t&&(this.g.pose(t.e,J(t.s,Math.min(8,t.e.len/2),Math.max(t.e.len/2,t.e.len-8)),1,(t.e.one,t.e.w/2-1.2),l2),e.tx=l2.x,e.tz=l2.z,e.far=!1,e.long=null)}if(this.rt<=0){this.rt=.8;let t=e.tx,n=e.tz,r=0;if(e.long){let i=e.long,o=e.li,s=1e9;for(let t=e.li;t<Math.min(i.length,e.li+160);t+=2){let e=Math.hypot(i[t]-a.x,i[t+1]-a.z);e<s&&(s=e,o=t)}if(s>260){let t=this.mg.route(a.x,a.z,e.tx,e.tz);t&&(e.long=t.pts,e.li=0,o=0)}else e.li=o;let c=e.long,l=o,u=0;for(;l<c.length-2&&u<620;)u+=Math.hypot(c[l+2]-c[l],c[l+3]-c[l+1]),l+=2;t=c[l],n=c[l+1];for(let e=l;e<c.length-2;e+=2)r+=Math.hypot(c[e+2]-c[e],c[e+3]-c[e+1])}let i=this.up(`map`)>0,o=this.g.route(a.x,a.z,a.y,t,n,this.tr.cost(i),a.hx,a.hz);o&&(e.route=o,e.left=o.len+r),this.drawRoute(e.route)}this.marker.visible=!e.far&&c<400,this.marker.position.set(e.tx,0,e.tz),!e.far&&c<11&&n<1.4&&a.y<2.5&&(c=0,this.endRide(!0))}drawRoute(e){if(this.ribbon.visible=!!e,!e)return;let t=e.pts,n=this.ribbon.geometry.attributes.position,r=this.ribbon.geometry.attributes.uv,i=0,a=0,o=[];for(let e=0;e<t.length&&o.length<199&&a<190;e+=3)if(e){let n=Math.hypot(t[e]-t[e-3],t[e+2]-t[e-1]);if(n<.3)continue;let r=Math.ceil(n/9);for(let i=1;i<=r&&o.length<199;i++){let s=i/r;o.push([p1(t[e-3],t[e],s),p1(t[e-2],t[e+1],s),p1(t[e-1],t[e+2],s),a+n*s])}a+=n}else o.push([t[0],t[1],t[2],0]);for(let e=0;e<2;e++)for(let e=1;e<o.length-1;e++)o[e][0]=(o[e-1][0]+o[e][0]*2+o[e+1][0])/4,o[e][2]=(o[e-1][2]+o[e][2]*2+o[e+1][2])/4;for(let e=0;e<o.length;e++){let t=o[Math.max(0,e-1)],a=o[Math.min(o.length-1,e+1)],s=a[0]-t[0],c=a[2]-t[2],l=Math.hypot(s,c)||1;s/=l,c/=l,n.setXYZ(i,o[e][0]-c*.95,o[e][1]+.07,o[e][2]+s*.95),r.setXY(i++,0,o[e][3]),n.setXYZ(i,o[e][0]+c*.95,o[e][1]+.07,o[e][2]-s*.95),r.setXY(i++,1,o[e][3])}n.needsUpdate=r.needsUpdate=!0,this.ribbon.geometry.setDrawRange(0,Math.max(0,(o.length-1)*6))}signals(){let e=this.pl,t=[];for(let n of this.tr.near)for(let r of[n.a,n.b])r.ctl&&!t.includes(r)&&Math.hypot(r.x-e.x,r.z-e.z)<130&&t.push(r);t.sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z));let n=0,r=new ir,i=new W;for(let e of t.slice(0,9))for(let t of e.es){if(n>=48||t.link||t.cls===5||t.one&&t.b!==e)continue;let a=this.g.dirAt(t,e),o=e.r+1.5,s=t.w/2+.8,c=e.x+a[0]*o+a[1]*s*1,l=e.z+a[1]*o-a[0]*s*1;r.makeTranslation(c,0,l),this.lights[0].setMatrixAt(n,r),r.makeTranslation(c,3.8,l),this.lights[1].setMatrixAt(n,r),this.lights[1].setColorAt(n,i.set(this.tr.green(e,a[0],a[1])?`#2bff7a`:`#ff2a1a`)),n++}this.lights.forEach(e=>{e.count=n,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)});let a=new Set(t.filter(e=>v1(e.x,e.z)<.62&&e.big>=2).slice(0,3));for(let[e,t]of this.officers)a.has(e)||(this.peds.remove(t),this.officers.delete(e),this.red.delete(e));for(let e of a){let t=this.officers.get(e);t||(t=this.peds.make(e.x+e.r*.3,e.z+e.r*.3,0,0),t.keep=!0,t.st=1,t.sh=[.86,.86,.84],t.tr=[.06,.07,.1],t.wave=1,this.officers.set(e,t)),t.h=e.ax+(this.tr.green(e,Math.cos(e.ax),Math.sin(e.ax))?0:Math.PI/2)}}tutorial(){if(this.sh.mode!==`shift`||this.hint>=99)return;let e=this.inp.touch,t=(e,t)=>{this.hint===e&&(this.hint=e+.5,this.ui.news(t,!0))};t(0,e?[`دوس على السهم واتحرك. وجّه بالشمال`,`Press the arrow pedal to go. Steer on the left`]:[`سوق بالأسهم أو WASD`,`Drive with the arrows or WASD`]),this.hint<1&&Math.abs(this.pl.v)>4&&(this.hint=1),t(1,[`في زبون بيشاورلك. اقف جنبه`,`Someone is waving at you. Stop next to them`]),this.hint===3&&(this.hint=3.5,this.ui.news([`وافق، أو قوله «زوّد» لو الطريق زحمة`,`Accept, or ask for more if the road is jammed`],!0)),this.hint===4&&(this.hint=4.5,this.ui.news([`امشي على الخط الأزرق. قرّب من العربيات من غير ما تلمس عشان تكسب`,`Follow the blue line. Pass close to cars without touching to earn`],!0))}camera(e,t){let n=this.pl,r=this.camMode%3,i=n.hl*2;n.v<-1&&t.brake,this.cy+=g1(this.cy,n.h+(n.v>4?this.pl.yaw*.06:0))*(1-Math.exp(-(r===2?30:5.2)*e));let a=Math.abs(n.v),o=r===0?i*.9+3.3+a*.055:i*.6+2.2,s=r===0?2.75+n.hl*.22+(i>4.6?.5:0):1.9,c=Math.cos(this.cy),l=Math.sin(this.cy);this.shake=Math.max(0,this.shake-e*2.4);let u=(Math.random()-.5)*this.shake*.35,d=(Math.random()-.5)*this.shake*.3;if(T_.uSee.value=r===2?0:1,T_.uTaxi.value.set(n.x,n.y+1,n.z),r===2)this.cam.position.set(n.x+n.hx*.35,n.y+hv[this.car.t][2]*.82+n.susp*.1+d,n.z+n.hz*.35),this.cam.lookAt(n.x+n.hx*20,n.y+1-n.pitch*14,n.z+n.hz*20),this.fov=h1(this.fov,74,4,e),this.body.visible=!1;else{if(this.body.visible=!0,n.y<4){let e=this.g.walls(n.x,n.z,this.avoid);for(let t=0;t<e.length;t+=4){let r=-c*(o+.4),i=-l*(o+.4),a=e[t+2]-e[t],s=e[t+3]-e[t+1],u=r*s-i*a;if(Math.abs(u)<1e-6)continue;let d=((e[t]-n.x)*s-(e[t+1]-n.z)*a)/u,f=((e[t]-n.x)*i-(e[t+1]-n.z)*r)/u;d>0&&d<1&&f>0&&f<1&&(o=Math.max(1.8,Math.min(o,d*(o+.4)-.5)))}}this.cd=this.cd?o<this.cd?h1(this.cd,o,18,e):h1(this.cd,o,2.5,e):o,s+=(1-Math.min(1,this.cd/(i*.9+3.3)))*1.6,this.cam.position.set(n.x-c*this.cd+u,n.y+s+d,n.z-l*this.cd+u),this.cam.lookAt(n.x+c*4.2,n.y+1.25,n.z+l*4.2),this.fov=h1(this.fov,60+a*.52,3,e)}Math.abs(this.cam.fov-this.fov)>.05&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}render(e){let t=this.pl,n=this.cars;this.cam.getWorldDirection(c2);let r=c2.x,i=c2.z,a=this.cam.position;n.begin(this.state===`menu`&&!T_.uNight.value?0:T_.uNight.value);let o=(e,t,o,s,c,l,u,d,f,p)=>n.add(e,t,o,s,c,l,u,d,f,p,a,r,i,(t-a.x)**2+(s-a.z)**2);for(let e of this.tr.vs)o(e.t,e.x,e.y,e.z,e.hx,e.hz,e.c,e.brake,e.blink,1);for(let e of this.tr.parked)o(e.t,e.x,e.y,e.z,e.hx,e.hz,e.c,0,0,-1);if((this.gt-=e)<=0&&e>0){this.gt=1.2;let e=this.tr.Re,n=Math.min(this.q.view*.85,620);this.ghosts=[];let r=this.q.geo?this.q.geo>1?190:90:40;for(let i of this.g.edges.values()){if(i.cls>3||this.ghosts.length>=r)continue;let a=Math.hypot(i.mx-t.x,i.mz-t.z);if(a<e*.8||a>n||!this.vis(i.mx,i.mz))continue;let o=this.tr.jamAt(i),s=this.tr.lanesOf(i),c=Math.min(9,i.len/p1(60,14,o)*s.n*(1-this.tr.mood.empty));for(let e=0;e<c;e++){let t=v1(i.id*13,e),n=[1,1,2,3,11,4,0,1][t*8|0];this.ghosts.push({e:i,s:t*i.len,d:i.one||e&1?1:-1,lat:this.tr.laneLat(i,e%s.n),t:n,c:vv[mv[n]][(t*91|0)%vv[mv[n]].length],v:p1(11,1.5,o)})}}}for(let e of this.ghosts){if(!this.g.edges.has(e.e.id))continue;let n=(e.s+this.time*e.v)%e.e.len;this.g.pose(e.e,n,e.d,e.lat,l2),(l2.x-t.x)**2+(l2.z-t.z)**2<this.tr.Re**2||o(e.t,l2.x,l2.y,l2.z,l2.hx,l2.hz,e.c,0,0,1)}let s=T_.uNight.value;if(this.body.visible||this.camMode%3==2){let r=this.body;r.position.set(t.x,t.y+t.susp*.06,t.z),r.rotation.set(0,0,0),r.rotation.order=`YXZ`,r.rotation.y=-t.h,r.rotation.x=t.roll,r.rotation.z=-t.pitch*-1,this.spin-=t.v*e/.31;for(let e of this.wheels)e.m.parent.rotation.y=e.f?-t.steer*.5:0,e.m.rotation.z=e.m.rotation.y?-this.spin:this.spin;let i=r.getObjectByName(`shell`)?.geometry.attributes.iSt;i&&(i.setXYZW(0,+(this.inp.ctl.brake>0),0,+!this.ride,1),i.needsUpdate=!0),n.pool(t.x,t.y,t.z,t.hx,t.hz,t.hl),this.body.visible&&n.shadow(t.x,t.y,t.z,t.hx,t.hz,t.hl*2.44,t.hw*2.9),T_.uHead.value.set(t.x+t.hx*t.hl,t.z+t.hz*t.hl,t.hx,t.hz),T_.uHeadOn.value=this.state===`menu`?0:Math.max(m1(.25,.7,s),this.dust*.6)}n.end(),this.peds.draw(a,r,i),this.world.lampM.visible=!0;let c=c2.set(t.x,0,t.z).addScaledVector(new H(r,0,i),this.q.shadow>1500?48:30);this.sky.set(this.hour,c,this.rain,this.dust),T_.uWet.value=h1(T_.uWet.value,this.rain,1,e||.016),this.rainM.visible=this.rain>.05,this.rainM.material.uniforms.uC.value.copy(a),this.world.glow.material.uniforms.uS.value=innerHeight*this.r.getPixelRatio()*.9,this.r.render(this.scene,this.cam)}rank(){let e=i2[0];for(let t of i2)X.xp>=t[0]&&(e=t);return e[1]}tip(){return y1(a2)}jamNow(e){return J(e.jam*wv(this.hour)*1.25)}},f2=()=>new Date().toISOString().slice(0,10),p2=e=>{let t=_1([...f2()].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)),n=e.filter(e=>e.start);return{zone:n[t()*n.length|0],day:e2[t()*e2.length|0]}},m2=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})};function h2(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=r()*t,o=r()*n,s=6+r()*40,c=e.createRadialGradient(i,o,0,i,o,s),l=r()<.6?`60,44,28`:`255,250,235`;c.addColorStop(0,`rgba(${l},${a*r()})`),c.addColorStop(1,`rgba(${l},0)`),e.fillStyle=c,e.fillRect(i-s,o-s,s*2,s*2)}}function g2(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`rgba(50,38,26,${a})`),o.addColorStop(1,`rgba(50,38,26,0)`),e.fillStyle=o,e.fillRect(t,n,r,i)}function _2(e,t,n,r,i,a,o,s){e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(n-3,r-2,i+8,a+7),e.fillStyle=o.frame||`#e9e2d2`;let c=(e,t)=>{e.beginPath(),o.arch?(e.moveTo(n-t,r+a+t),e.lineTo(n-t,r+i/2),e.arc(n+i/2,r+i/2,i/2+t,Math.PI,0),e.lineTo(n+i+t,r+a+t),e.closePath()):e.rect(n-t,r-t,i+t*2,a+t*2),e.fill()};c(e,3);let l=e.createLinearGradient(n,r,n+i*.4,r+a);if(l.addColorStop(0,`#4c5a62`),l.addColorStop(.5,`#2b343a`),l.addColorStop(1,`#3a4448`),e.fillStyle=l,c(e,0),t.fillStyle=`#fff`,c(t,-1),e.strokeStyle=o.frame||`#d8d0be`,e.lineWidth=2,e.beginPath(),e.moveTo(n+i/2,r+(o.arch?4:0)),e.lineTo(n+i/2,r+a),e.moveTo(n,r+a*.32),e.lineTo(n+i,r+a*.32),e.stroke(),o.sh){let s=o.open?i*.32:i/2;for(let c of o.open?[n-s+2,n+i-2]:[n,n+i/2]){e.fillStyle=o.sh,e.fillRect(c,r+(o.arch?i*.3:0),s,a-(o.arch?i*.3:0)),o.open||t.clearRect(c,r,s,a),e.fillStyle=`rgba(0,0,0,.22)`;for(let t=r+4+(o.arch?i*.3:0);t<r+a-2;t+=5)e.fillRect(c+2,t,s-4,1.6)}}if(o.grille){e.strokeStyle=`rgba(30,30,30,.7)`,e.lineWidth=1.5;for(let t=n+5;t<n+i;t+=7)e.beginPath(),e.moveTo(t,r),e.lineTo(t,r+a),e.stroke()}if(e.fillStyle=`rgba(255,255,255,.4)`,e.fillRect(n-5,r+a+3,i+10,4),e.fillStyle=`rgba(0,0,0,.25)`,e.fillRect(n-5,r+a+7,i+10,3),g2(e,n-2,r+a+9,4,24,.3),g2(e,n+i-2,r+a+9,4,20,.26),o.laundry){let t=[`#d64b3c`,`#f3efe4`,`#3b7fb5`,`#e7b53c`,`#6b9b57`,`#f0f0ee`];for(let o=0;o<4;o++)e.fillStyle=t[s()*6|0],e.fillRect(n-4+o*(i+8)/4,r+a+6,(i+8)/4-2,12+s()*9)}if(o.ac){let t=n+i+6,o=r+a-16;e.fillStyle=`#cfccc2`,e.fillRect(t,o,22,15),e.fillStyle=`#8d8a82`,e.beginPath(),e.arc(t+9,o+7.5,5.5,0,7),e.fill(),e.strokeStyle=`#6d6a64`,e.lineWidth=1,e.strokeRect(t,o,22,15),g2(e,t+8,o+15,3,30,.42)}}function v2(e,t){let n=m2(t,t),r=m2(t,t),i=_1(e*131+7),a=t/256;n.scale(a,a),r.scale(a,a);let o=e>>1,s=e&1,c=e=>{n.fillStyle=e,n.fillRect(0,0,256,256)},l=e=>{for(let t=0;t<2;t++)for(let n=0;n<2;n++)e(n*128,t*128,t*2+n)};if(e<20){if(o===0){c(`#f2ead9`),h2(n,256,256,i,26,.16);for(let e of[0,128])n.fillStyle=`rgba(255,255,255,.55)`,n.fillRect(0,e+116,256,6),n.fillStyle=`rgba(70,50,30,.34)`,n.fillRect(0,e+122,256,4),n.fillStyle=`rgba(255,255,255,.35)`,n.fillRect(0,e+110,256,2);l((e,t,a)=>{_2(n,r,e+38,t+24,46,72,{arch:s===1,sh:[`#5d7058`,`#7a5a3e`,`#5d7058`,`#6d6350`][a],open:i()<.5,ac:i()<.4},i),n.fillStyle=`rgba(255,255,255,.4)`,s||(n.beginPath(),n.moveTo(e+32,t+18),n.lineTo(e+61,t+6),n.lineTo(e+90,t+18),n.fill()),n.fillStyle=`rgba(90,70,46,.18)`,n.fillRect(e+6,t,5,110),n.fillRect(e+114,t,5,110)})}else if(o===1){if(s===0){c(`#a9674a`);for(let e=0;e<256;e+=8)for(let t=(e/8&1)*8-8;t<256;t+=16){let r=i();n.fillStyle=`rgb(${158+r*40|0},${86+r*30|0},${58+r*26|0})`,n.fillRect(t+1,e+1,15,7)}}else c(`#cdb79a`),h2(n,256,256,i,50,.3);n.fillStyle=`#a39c90`;for(let e of[0,128])n.fillRect(0,e+112,256,14);for(let e of[0,128])n.fillRect(e,0,12,256);h2(n,256,256,i,26,.26),l((e,t,a)=>_2(n,r,e+42,t+28,48,56,{sh:[`#8a5f3a`,`#4d7a86`,`#7b8c5c`,`#a07a4c`][a],open:i()<.45,laundry:i()<.5,ac:i()<.35,frame:`#c9b79a`},i))}else if(o===2){c(`#ece6da`),h2(n,256,256,i,34,.2),n.fillStyle=s?`rgba(150,110,80,.35)`:`rgba(120,120,116,.28)`;for(let e of[0,128])n.fillRect(0,e+108,256,16);l((e,t,a)=>{_2(n,r,e+24,t+26,s?76:60,58,{ac:i()<.7,sh:i()<.4?`#8f8674`:void 0,open:i()<.4,laundry:i()<.25},i)})}else if(o===3){c(`#f4ead0`),h2(n,256,256,i,22,.13),l((e,t,a)=>{_2(n,r,e+40,t+26,46,72,{arch:!0,sh:s?`#6f8a72`:`#8a6a4a`,open:i()<.6,ac:i()<.3},i),n.strokeStyle=`rgba(160,110,60,.5)`,n.lineWidth=4,n.beginPath(),n.arc(e+63,t+49,32,Math.PI,0),n.stroke()}),n.fillStyle=`rgba(176,120,70,.4)`;for(let e of[0,128])n.fillRect(0,e+114,256,8)}else if(o===4){c(`#efe9dc`),h2(n,256,256,i,22,.15),l((e,t)=>_2(n,r,e+26,t+24,72,64,{frame:`#f6f3ea`,ac:i()<.4,sh:s?`#5f7f6a`:void 0,open:!0},i)),n.fillStyle=`rgba(0,0,0,.1)`;for(let e of[0,128])n.fillRect(0,e+118,256,4)}else if(o===5){if(c(`#f6ecd8`),h2(n,256,256,i,14,.1),s){n.fillStyle=`rgba(180,130,80,.4)`;for(let e=0;e<256;e+=14)for(let t=(e/14&1)*12;t<256;t+=24)n.fillRect(t,e,21,12)}l((e,t)=>{n.fillStyle=`rgba(255,255,255,.75)`,n.fillRect(e+28,t+16,72,84),_2(n,r,e+36,t+24,56,68,{frame:`#5a4636`,ac:i()<.2,arch:s===0&&i()<.5},i)})}else if(o===6)c(`#faf0dc`),h2(n,256,256,i,12,.08),n.fillStyle=s?`rgba(196,118,74,.55)`:`rgba(206,150,96,.5)`,n.fillRect(0,0,256,10),n.fillRect(0,128,256,10),l((e,t)=>_2(n,r,e+30,t+30,66,62,{frame:`#fffdf6`,ac:i()<.5},i));else if(o===7){c(`#d9bd92`);for(let e=0;e<256;e+=16)n.fillStyle=e/16&1?`rgba(170,110,70,.24)`:`rgba(255,240,214,.22)`,n.fillRect(0,e,256,15);h2(n,256,256,i,50,.3),l((e,t)=>{if(_2(n,r,e+36,t+24,54,72,{arch:i()<.5,frame:`#6b4526`},i),s){n.fillStyle=`#6b4526`,n.fillRect(e+28,t+20,70,62);for(let r=0;r<9;r++)for(let i=0;i<8;i++)n.fillStyle=r+i&1?`#8a5c36`:`#45290f`,n.fillRect(e+31+r*7,t+24+i*7,5.5,5.5)}})}else if(o===8){let e=n.createLinearGradient(0,0,256,256);e.addColorStop(0,s?`#7f9db0`:`#8fb0bd`),e.addColorStop(.5,s?`#50687a`:`#5d7f8e`),e.addColorStop(1,`#7c98a8`),n.fillStyle=e,n.fillRect(0,0,256,256),r.fillStyle=`#fff`;for(let e=0;e<256;e+=64)for(let t=0;t<256;t+=64)n.fillStyle=`rgba(${i()<.5?`255,255,255`:`20,36,46`},${i()*.16})`,n.fillRect(t,e,64,64),r.fillRect(t+4,e+6,56,46);n.fillStyle=`rgba(230,236,238,.75)`;for(let e=0;e<256;e+=64)n.fillRect(e,0,3,256);for(let e=0;e<256;e+=s?64:128)n.fillRect(0,e+54,256,s?6:12)}else c(`#dccfb6`),h2(n,256,256,i,50,.26),n.strokeStyle=`rgba(90,70,50,.3)`,n.strokeRect(0,0,256,256),l((e,t,a)=>{(a&1||s)&&_2(n,r,e+20,t+34,80,34,{grille:!0},i)})}else if(e===20||e===21){c(`#f0e6d4`);for(let t of[0,128]){if(n.fillStyle=`rgba(28,22,18,.78)`,n.fillRect(8,t+8,240,64),r.fillStyle=`#fff`,r.fillRect(70,t+14,90,56),n.fillStyle=`rgba(120,96,70,.6)`,n.fillRect(70,t+12,44,60),n.fillStyle=`rgba(160,190,200,.35)`,n.fillRect(118,t+14,42,58),e===20){n.fillStyle=`#efe5d2`,n.fillRect(0,t+72,256,5);for(let e=6;e<256;e+=16)n.fillRect(e,t+76,6,32);n.fillStyle=`rgba(40,30,20,.55)`;for(let e=13;e<256;e+=16)n.fillRect(e,t+77,8,31);n.fillStyle=`#f6eedd`,n.fillRect(0,t+108,256,16)}else if(n.fillStyle=t?`#e6d9c2`:`#efe4cf`,n.fillRect(0,t+70,256,54),n.fillStyle=`rgba(170,90,50,.45)`,n.fillRect(0,t+84,256,8),i()<.9)for(let e=0;e<8;e++)n.fillStyle=[`#d64b3c`,`#f3efe4`,`#3b7fb5`,`#e7b53c`,`#6b9b57`,`#e8e6df`][i()*6|0],n.fillRect(20+e*26,t+68,21,18+i()*22);n.fillStyle=`rgba(0,0,0,.4)`,n.fillRect(0,t+124,256,4),n.fillStyle=`rgba(0,0,0,.35)`,n.fillRect(0,t,256,8)}h2(n,256,256,i,20,.2)}else if(e===22){c(`#e9dfcf`),h2(n,256,256,i,70,.22);for(let e=0;e<8;e++)g2(n,i()*256,0,6,256,.12)}else if(e===23){c(`#96583c`);for(let e=0;e<256;e+=8)for(let t=(e/8&1)*8-8;t<256;t+=16){let r=i();n.fillStyle=`rgb(${150+r*44|0},${80+r*32|0},${54+r*28|0})`,n.fillRect(t+1,e+1,15,7)}n.fillStyle=`#a19a8f`;for(let e of[0,128])n.fillRect(0,e+114,256,12);n.fillRect(0,0,14,256),h2(n,256,256,i,30,.3)}else if(e===24){c(`#efe0c0`);for(let e=0;e<256;e+=32)n.fillStyle=e/32&1?`rgba(186,120,80,.2)`:`rgba(255,250,235,.3)`,n.fillRect(0,e,256,31);h2(n,256,256,i,24,.16);for(let e of[40,168])n.fillStyle=`rgba(90,60,34,.55)`,n.beginPath(),n.moveTo(e,230),n.lineTo(e,90),n.quadraticCurveTo(e+4,60,e+24,46),n.quadraticCurveTo(e+44,60,e+48,90),n.lineTo(e+48,230),n.fill(),r.fillStyle=`#9f9`,r.fillRect(e+10,96,28,120)}else if(e===25){c(`#e2d8c8`),h2(n,256,256,i,120,.3),n.strokeStyle=`rgba(80,66,50,.22)`;for(let e=0;e<256;e+=32)n.beginPath(),n.moveTo(e,0),n.lineTo(e,256),n.moveTo(0,e),n.lineTo(256,e),n.stroke()}else e===27?(c(`#f4e8cf`),h2(n,256,256,i,20,.16),n.fillStyle=`rgba(150,100,60,.4)`,n.fillRect(0,170,256,10)):c(`#ffffff`);return[n,r]}var y2=[[`كشري السلطان`,`#c8102e`,`#ffe14d`,`#e2c08a`,3],[`عصير قصب المعلم`,`#0b7a3b`,`#ffffff`,`#9ccc65`],[`صيدلية الشفا`,`#0a8f7a`,`#ffffff`,`#f4fbfa`],[`قهوة الندى`,`#5b3414`,`#ffd27a`,`#7a5a3a`,3],[`موبايلات الهرم`,`#1d3fbf`,`#ffffff`,`#5fd0ff`],[`مخبز بلدي`,`#b5651d`,`#fff3d6`,`#d99a4e`,1],[`فول وطعمية`,`#e07b00`,`#fff`,`#8fa84a`],[`حلواني الأمراء`,`#b0186b`,`#fff`,`#f7c6dd`],[`مكوجي الأمانة`,`#30506e`,`#fff`,`#dfe7ee`],[`بقالة البركة`,`#d0272a`,`#fff`,`#e8b64a`],[`جزارة الحاج علي`,`#8e1212`,`#fff`,`#c94a45`,2],[`أدوات كهربائية`,`#f0b400`,`#1b1b1b`,`#ffe9a6`],[`مكتبة النور`,`#14637a`,`#fff`,`#cfe3e8`],[`ملابس العيلة`,`#5a2a82`,`#fff`,`#e8b7c8`,2],[`خضار وفاكهة`,`#2e7d32`,`#fff`,`#e58a1f`,1],[`كبدة ومخ`,`#b3261e`,`#ffe14d`,`#c07a4a`,3],[`حلاق الملوك`,`#1b2a49`,`#ffffff`,`#c9d3e2`,3],[`سنترال الكوثر`,`#006c9e`,`#fff`,`#ffd54a`],[`عطارة الأصيل`,`#6b4a1c`,`#ffe7b0`,`#a8742f`,1],[`فطير مشلتت`,`#c98a12`,`#3a1f00`,`#f0d08a`,3],[`قطع غيار سيارات`,`#333a40`,`#ffb300`,`#8d979e`],[`نظارات الشروق`,`#0f4c5c`,`#fff`,`#d9eef2`],[``,`#8c8f92`,`#fff`,``],[``,`#5f7d8c`,`#fff`,``]];function b2(e){let t=m2(512,256),n=m2(512,256),r=_1(e*77+3),[i,a,o,s,c=0]=y2[e];if(t.fillStyle=`#b8aa94`,t.fillRect(0,0,512,256),h2(t,512,256,r,20,.3),i){let l=t.createLinearGradient(0,80,0,256);l.addColorStop(0,`#2a221c`),l.addColorStop(1,`#5e4c3a`),t.fillStyle=l,t.fillRect(16,78,480,178),n.fillStyle=`rgba(255,255,255,.55)`,n.fillRect(16,78,480,150);let u=()=>r()<.55?s:`hsl(${r()*360},55%,${40+r()*30}%)`;if(c===1)for(let e=0;e<3;e++)for(let n=0;n<9;n++){t.fillStyle=`#7a5a34`,t.fillRect(22+n*53,132+e*40,49,34),t.fillStyle=u();for(let r=0;r<12;r++)t.beginPath(),t.arc(29+n*53+r%6*7,138+e*40+(r/6|0)*11,6,0,7),t.fill()}if(c===2)for(let e=0;e<2;e++){t.fillStyle=`#9a9a9a`,t.fillRect(24,112+e*66,464,3);for(let n=30;n<470;n+=24)t.fillStyle=u(),t.beginPath(),t.moveTo(n+10,115+e*66),t.lineTo(n+22,124+e*66),t.lineTo(n+18,164+e*66),t.lineTo(n+2,164+e*66),t.lineTo(n-2,124+e*66),t.fill()}if(c===3){t.fillStyle=`#c9b48f`,t.fillRect(20,104,472,70),t.fillStyle=`rgba(0,0,0,.12)`;for(let e=20;e<490;e+=16)t.fillRect(e,104,1,70);t.fillStyle=s,t.fillRect(20,186,472,70),t.fillStyle=`rgba(255,255,255,.4)`,t.fillRect(20,186,472,5);for(let e=50;e<470;e+=46+r()*34)t.fillStyle=[`#2b3950`,`#6b2b2b`,`#e6e0d2`,`#38523a`][r()*4|0],t.fillRect(e,146,24,46),t.fillStyle=`#8a5a3c`,t.beginPath(),t.arc(e+12,137,9,0,7),t.fill()}for(let e=0;e<(c?0:3);e++){t.fillStyle=`rgba(20,14,8,.6)`,t.fillRect(24,120+e*38,464,4);for(let n=28;n<480;n+=13){t.fillStyle=r()<.55?s:`hsl(${r()*360},55%,${40+r()*30}%)`;let i=12+r()*15;t.fillRect(n,120+e*38-i,10,i)}}if(t.fillStyle=c?`rgba(0,0,0,0)`:`rgba(30,22,16,.9)`,t.fillRect(200,110,84,146),n.fillStyle=`rgba(255,255,255,.4)`,n.fillRect(204,114,76,142),t.fillStyle=c?`rgba(0,0,0,0)`:`rgba(255,214,150,.35)`,t.fillRect(204,114,76,142),t.fillStyle=a,t.fillRect(8,8,496,72),t.fillStyle=`rgba(255,255,255,.16)`,t.fillRect(8,8,496,12),t.strokeStyle=o,t.lineWidth=4,t.strokeRect(14,14,484,60),t.fillStyle=o,t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.font=e%3?`700 46px "Readex Pro Variable"`:`52px Rakkas`,t.fillText(i,256,46,460),n.fillStyle=`rgba(255,255,255,.85)`,n.fillRect(8,8,496,72),e%2==0)for(let e=0;e<12;e++)t.fillStyle=e&1?`#f5efe2`:a,t.beginPath(),t.moveTo(16+e*40,80),t.lineTo(56+e*40,80),t.lineTo(56+e*40,102),t.arc(36+e*40,102,20,0,Math.PI),t.fill()}else for(let e of[18,268]){t.fillStyle=a,t.fillRect(e,60,226,196),t.fillStyle=`rgba(0,0,0,.18)`;for(let n=62;n<256;n+=9)t.fillRect(e,n,226,3);t.fillStyle=`rgba(255,255,255,.12)`;for(let n=66;n<256;n+=9)t.fillRect(e,n,226,2);t.strokeStyle=[`#c0392b`,`#2456a8`][r()*2|0],t.lineWidth=5,t.font=`600 40px "Readex Pro Variable"`,t.fillStyle=`rgba(180,30,30,.6)`,t.textAlign=`center`,t.fillText([`للإيجار`,`ممنوع الركن`,`زمالك`,`أهلي`][r()*4|0],e+113,170)}return t.fillStyle=`rgba(0,0,0,.35)`,t.fillRect(0,246,512,10),[t,n]}var x2=[[`كمبوند لا لا لاند`,`استلام ٢٠٤٧ إن شاء الله`,`#0e6b57`,`#ffffff`,`#ffd65a`],[`على بعد ٥ دقايق`,`من كل حاجة (بالهليكوبتر)`,`#f3e7cf`,`#7a2e12`,`#1d6f8a`],[`مقدم ٠٪`,`وقسط على ٤٠ سنة وعيالك يكملوا`,`#142850`,`#ffffff`,`#ff9d2e`],[`شاي أبو فتلة`,`عشان الزحمة طويلة`,`#9e1b1b`,`#fff3d6`,`#ffc93c`],[`مروحة العمدة`,`هوا يجيب من الآخر`,`#0a7bb5`,`#ffffff`,`#ffe14d`],[`جبنة الريف`,`طعم بيت ستك`,`#fff6df`,`#1d6b2f`,`#d8432c`],[`بطاريات الفارس`,`تدور من أول سلف`,`#f2b705`,`#1a1a1a`,`#c8102e`],[`المساحة دي للإيجار`,`من أيام الملك فاروق`,`#e9e4d8`,`#3a3a3a`,`#8a8a8a`]];function S2(e){let t=m2(512,256),n=m2(512,256),r=_1(e*31+9),[i,a,o,s,c]=x2[e];if(t.fillStyle=o,t.fillRect(0,0,512,256),t.fillStyle=c,e<3){for(let e=0;e<9;e++)t.fillRect(e*60-10,210-r()*50,46,80);t.fillStyle=`rgba(255,255,255,.35)`;for(let e=0;e<60;e++)t.fillRect(e%20*26+4,190+(e/20|0)*20,8,10)}else t.beginPath(),t.arc(70,256,110,0,7),t.fill(),t.beginPath(),t.arc(480,0,70,0,7),t.fill();return t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.fillStyle=s,t.font=`84px Rakkas`,t.fillText(i,256,82,480),t.font=`600 34px "Readex Pro Variable"`,t.fillText(a,256,150,470),t.strokeStyle=`rgba(0,0,0,.55)`,t.lineWidth=8,t.strokeRect(2,2,508,252),h2(t,512,256,r,6,.12),n.fillStyle=`rgba(255,255,255,.7)`,n.fillRect(0,0,512,256),[t,n]}function C2(e,t,n,r){let i=new Uint8Array(t*n*4*e.length);e.forEach(([e,r],a)=>{let o=e.getImageData(0,0,t,n).data,s=r.getImageData(0,0,t,n).data;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let c=((n-1-e)*t+r)*4,l=(a*t*n+e*t+r)*4;i[l]=o[c],i[l+1]=o[c+1],i[l+2]=o[c+2],i[l+3]=s[c+3]}});let a=new nr(i,t,n,e.length);return a.format=w,a.colorSpace=mt,a.wrapS=a.wrapT=rr,a.minFilter=c,a.magFilter=o,a.generateMipmaps=!0,a.anisotropy=r,a.needsUpdate=!0,a}async function w2(e,t){let n=[];for(let e=0;e<29;e++)n.push(v2(e,256)),e%6==5&&(t(e/61),await new Promise(e=>setTimeout(e)));let r=C2(n,256,256,e),i=[];for(let e=0;e<y2.length+x2.length;e++)i.push(e<y2.length?b2(e):S2(e-y2.length)),e%6==5&&(t((29+e)/61),await new Promise(e=>setTimeout(e)));let a=C2(i,512,256,e),o=m2(256,256),s=_1(5),l=o.createImageData(256,256),u=Array.from({length:4},(e,t)=>{let n=8<<t;return Array.from({length:n*n},()=>s())});for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;for(let r=0;r<4;r++){let i=8<<r,a=t/256*i,o=e/256*i,s=a|0,c=o|0,l=a-s,d=o-c,f=u[r],p=(e,t)=>f[t%i*i+e%i];n+=((p(s,c)*(1-l)+p(s+1,c)*l)*(1-d)+(p(s,c+1)*(1-l)+p(s+1,c+1)*l)*d)/(1<<r)}let r=n/1.875,i=(e*256+t)*4;l.data[i]=r*255,l.data[i+1]=s()*255,l.data[i+2]=(s()*.35+r*.65)*255,l.data[i+3]=255}o.putImageData(l,0,0);let d=new al(o.canvas);return d.wrapS=d.wrapT=rr,d.anisotropy=e,d.generateMipmaps=!0,d.minFilter=c,{facades:r,shops:a,noise:d}}var T2=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,E2={pause:T2(`<path d="M8 5v14M16 5v14"/>`),map:T2(`<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>`),radio:T2(`<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`),ac:T2(`<path d="M12 2v20M3.4 7l17.2 10M20.6 7 3.4 17M9 3.5 12 6l3-2.5M9 20.5 12 18l3 2.5"/>`),cam:T2(`<path d="M3 7h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.6"/>`),heat:T2(`<path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4.5 4.5 0 1 1-4 0zM12 9v8"/>`),fuel:T2(`<path d="M4 21V4h10v17M3 21h12M6.500 7.500h5v4h-5zM14 11h3v6.500a1.700 1.700 0 0 0 3.400 0V9L17 5.500"/>`),gas:T2(`<path d="M12 19V6M6 11l6-6 6 6"/>`),brk:T2(`<path d="M6 6h12v12H6z"/>`),horn:T2(`<path d="M3 10v4h4l6 5V5L7 10zM17 8.500a5 5 0 0 1 0 7M20 6a9 9 0 0 1 0 12"/>`),hnd:T2(`<circle cx="12" cy="12" r="8"/><path d="M12 7.500v5.500M12 16.200v.3"/>`),dmg:T2(`<path d="M3 16v-3l3-1 2-4h7l3 4 3 1v3h-3M9 16h6"/><circle cx="7" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/>`)},e4=class{k=new Set;ctl={steer:0,gas:0,brake:0,hand:!1};horn=!1;on=()=>{};touch=matchMedia(`(pointer:coarse)`).matches||new URLSearchParams(location.search).has(`touch`);ts=0;tb=new Set;tilt=0;el=null;pad=!1;pb=[];constructor(){addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&(e.target?.tagName!==`BUTTON`||e.code!==`Space`)&&e.preventDefault(),e.repeat||(this.k.add(e.code),this.on(e.code)))}),addEventListener(`keyup`,e=>this.k.delete(e.code)),addEventListener(`blur`,()=>{this.k.clear(),this.tb.clear(),this.ts=0}),addEventListener(`deviceorientation`,e=>{let t=screen.orientation?.angle??90;this.tilt=J((t===270||t===-90?-1:1)*(e.beta||0)/26,-1,1)}),addEventListener(`contextmenu`,e=>e.preventDefault())}mount(e){if(!this.touch)return;let t=this.el=document.createElement(`div`);t.className=`touch hide`,t.innerHTML=`<div class="z stk"><div class="kn"><i></i></div></div><div class="z tb gas" data-b="gas">${E2.gas}</div><div class="z tb brk" data-b="brk">${E2.brk}</div><div class="z tb hrn" data-b="hrn">${E2.horn}</div><div class="z tb hnd" data-b="hnd">${E2.hnd}</div>`,e.append(t),e.classList.add(`istouch`);let n=t.querySelector(`.stk`),r=t.querySelector(`.kn i`),i=-1,a=0,o=e=>{this.ts=J((e-a)/62,-1,1),r.style.transform=`translateX(${this.ts*56}px)`};n.addEventListener(`pointerdown`,e=>{i=e.pointerId,n.setPointerCapture(i);let r=t.querySelector(`.kn`).getBoundingClientRect();a=e.clientY>r.top-20&&e.clientX<r.right+20?r.left+r.width/2:e.clientX,o(e.clientX)}),n.addEventListener(`pointermove`,e=>{e.pointerId===i&&o(e.clientX)});let s=e=>{e.pointerId===i&&(i=-1,this.ts=0,r.style.transform=``)};n.addEventListener(`pointerup`,s),n.addEventListener(`pointercancel`,s);for(let e of t.querySelectorAll(`[data-b]`)){let t=e.dataset.b,n=n=>r=>{n?(this.tb.add(t),e.setPointerCapture(r.pointerId)):this.tb.delete(t),e.classList.toggle(`dn`,n)};e.addEventListener(`pointerdown`,n(!0)),e.addEventListener(`pointerup`,n(!1)),e.addEventListener(`pointercancel`,n(!1))}}show(e){this.el?.classList.toggle(`hide`,!e),e||(this.tb.clear(),this.ts=0)}read(){let e=this.k,t=(...t)=>+!!t.some(t=>e.has(t)),n=t(`ArrowRight`,`KeyD`)-t(`ArrowLeft`,`KeyA`),r=t(`ArrowUp`,`KeyW`),i=t(`ArrowDown`,`KeyS`),a=!!t(`Space`),o=!!t(`KeyH`,`ShiftLeft`,`ShiftRight`);if(this.touch){let e=X.steer===`tilt`?this.tilt:this.ts;n||=Math.sign(e)*Math.abs(e)**1.35;let t=this.tb.has(`brk`);r||=this.tb.has(`gas`)||X.auto&&!t?1:0,i||=+!!t,a||=this.tb.has(`hnd`),o||=this.tb.has(`hrn`)}let s=navigator.getGamepads?.().find(e=>e);if(s){let e=Math.abs(s.axes[0])>.12?s.axes[0]:0;e&&(n=e),r=Math.max(r,s.buttons[7]?.value||0),i=Math.max(i,s.buttons[6]?.value||0),a||=s.buttons[0]?.pressed,o||=s.buttons[2]?.pressed;for(let[e,t]of[[9,`Escape`],[3,`KeyC`],[8,`KeyM`],[5,`KeyR`],[4,`KeyF`],[12,`Digit1`],[15,`Digit2`],[13,`Digit3`]]){let n=!!s.buttons[e]?.pressed;n&&!this.pb[e]&&this.on(t),this.pb[e]=n}}this.horn=o;let c=this.ctl;return c.steer=n,c.gas=r,c.brake=i,c.hand=a,c}},t4=e=>e>.72?`#a8201a`:e>.5?`#e5432d`:e>.3?`#f5b82e`:`#4fae72`,n4=class{c;x;n=0;constructor(e){this.c=e,this.x=e.getContext(`2d`)}draw(e,t,n,r,i,a,o,s){let c=this.c,l=Math.min(2,devicePixelRatio||1),u=Math.round(c.clientWidth*l);if(!u)return;c.width!==u&&(c.width=c.height=u);let d=this.x,f=u/2,p=f/(130+i*5);d.setTransform(1,0,0,1,0,0),d.fillStyle=`#232a33`,d.fillRect(0,0,u,u);let m=Math.cos(-r-Math.PI/2),h=Math.sin(-r-Math.PI/2);d.setTransform(m*p,h*p,-h*p,m*p,f,f*1.24),d.translate(-t,-n),d.lineCap=`round`,d.lineJoin=`round`;let g=f/p*1.9,_=new Map;for(let r of e.edges.values()){if(Math.abs(r.mx-t)>g+r.len/2||Math.abs(r.mz-n)>g+r.len/2)continue;let e=r.cls===5?`5#5a6472`:`${r.br?1:2}${s||r.cls<5?t4(r.jam):`#8a94a0`}`,i=_.get(e);i||_.set(e,i=new Path2D),i.moveTo(r.p[0],r.p[1]);for(let e=2;e<r.p.length;e+=2)i.lineTo(r.p[e],r.p[e+1])}for(let e of[..._.keys()].sort((e,t)=>+t[0]-e[0]))d.strokeStyle=e.slice(1),d.lineWidth=e[0]===`5`?5:9.5,d.stroke(_.get(e));if(a){d.strokeStyle=`#fff`,d.lineWidth=7.5,d.beginPath();for(let e=0;e<a.length;e+=3)e?d.lineTo(a[e],a[e+2]):d.moveTo(a[e],a[e+2]);d.stroke(),d.strokeStyle=`#2f7cf0`,d.lineWidth=4.5,d.stroke()}d.setTransform(1,0,0,1,0,0);for(let e of o){let r=e.x-t,i=e.z-n,a=(r*m-i*h)*p,o=(r*h+i*m)*p+f*.24,s=Math.hypot(a,o),c=f*.87;s>c&&(a*=c/s,o*=c/s),d.beginPath(),d.arc(f+a,f+o,(e.r||5)*l,0,7),d.fillStyle=e.c,d.fill(),d.lineWidth=2*l,d.strokeStyle=`#14161b`,d.stroke()}d.translate(f,f*1.24),d.fillStyle=`#fff`,d.strokeStyle=`#14161b`,d.lineWidth=2*l,d.beginPath(),d.moveTo(0,-9*l),d.lineTo(6.5*l,7*l),d.lineTo(0,3.5*l),d.lineTo(-6.5*l,7*l),d.closePath(),d.fill(),d.stroke()}},r4=class{c;city;mg;lm;x;cx=6e3;cz=0;s=.02;paths=null;water;onPick=null;sel=null;me=null;dest=null;route=null;dirty=!0;live=!1;jamOf=()=>0;constructor(e,t,n,r){this.c=e,this.city=t,this.mg=n,this.lm=r,this.x=e.getContext(`2d`),this.water=new Path2D;for(let e of t.water)for(let t of e){for(let e=0;e<t.length;e+=2)e?this.water.lineTo(t[e],t[e+1]):this.water.moveTo(t[e],t[e+1]);this.water.closePath()}let i=new Map,a=0,o=0;e.addEventListener(`pointerdown`,t=>{i.set(t.pointerId,[t.clientX,t.clientY]),e.setPointerCapture(t.pointerId),a=0,o=0}),e.addEventListener(`pointermove`,e=>{let t=i.get(e.pointerId);if(!t)return;let n=e.clientX-t[0],r=e.clientY-t[1];if(a+=Math.abs(n)+Math.abs(r),i.set(e.pointerId,[e.clientX,e.clientY]),i.size===1)this.cx-=n/this.s,this.cz-=r/this.s;else{let[e,t]=[...i.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);o&&this.zoom(n/o,(e[0]+t[0])/2,(e[1]+t[1])/2),o=n}this.dirty=!0});let s=n=>{if(i.has(n.pointerId)&&i.size===1&&a<9&&this.onPick){let r=e.getBoundingClientRect(),i=this.cx+(n.clientX-r.left-r.width/2)/this.s,a=this.cz+(n.clientY-r.top-r.height/2)/this.s,o=null,s=1e9;for(let e of t.zones){let t=Math.hypot(e.x-i,e.z-a)/e.r;t<s&&(s=t,o=e)}o&&s<1.7&&(this.sel=o,this.onPick(o),this.dirty=!0)}i.delete(n.pointerId),o=0};e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(-e.deltaY*.0016),e.clientX,e.clientY)},{passive:!1})}zoom(e,t,n){let r=this.c.getBoundingClientRect(),i=t-r.left-r.width/2,a=n-r.top-r.height/2,o=J(this.s*e,.006,.6);this.cx+=i/this.s-i/o,this.cz+=a/this.s-a/o,this.s=o,this.dirty=!0}fit(e,t,n){this.cx=e,this.cz=t,this.s=n,this.dirty=!0}build(){let e=this.paths=[new Path2D,new Path2D,new Path2D,new Path2D,new Path2D],t=this.mg;for(let n=0;n<t.ep.length;n++){let r=t.ep[n],i=e[t.ef[n]&7];i.moveTo(r[0],r[1]);for(let e=2;e<r.length;e+=2)i.lineTo(r[e],r[e+1])}}draw(){if(!this.mg.ready||!this.dirty)return;this.paths||this.build(),this.dirty=!1;let e=this.c,t=Math.min(2,devicePixelRatio||1),n=e.clientWidth,r=e.clientHeight;(e.width!==Math.round(n*t)||e.height!==Math.round(r*t))&&(e.width=Math.round(n*t),e.height=Math.round(r*t));let i=this.x,a=this.s;i.setTransform(1,0,0,1,0,0),i.fillStyle=`#10151c`,i.fillRect(0,0,e.width,e.height),i.setTransform(t*a,0,0,t*a,t*(n/2-this.cx*a),t*(r/2-this.cz*a));for(let e of this.city.zones){let t=this.jamOf(e);i.fillStyle=e===this.sel?`rgba(242,138,28,.34)`:t>.75?`rgba(200,50,34,.17)`:t>.45?`rgba(230,170,40,.13)`:`rgba(80,170,120,.11)`,i.beginPath(),i.arc(e.x,e.z,e.r,0,7),i.fill()}i.fillStyle=`#1f4e78`,i.fill(this.water,`evenodd`),i.lineCap=`round`;let o=[`#ffb45e`,`#f0a04c`,`#c9c3b4`,`#8d93a0`,`#565d6b`],s=[2.6,2.2,1.6,1.1,.7];for(let e=4;e>=0;e--)e===4&&a<.03||e===3&&a<.012||(i.strokeStyle=o[e],i.lineWidth=Math.max(s[e]*(a>.08?1.8:1)/a,e<3?9:6),i.stroke(this.paths[e]));if(this.route){i.strokeStyle=`#4c97ff`,i.lineWidth=5/a,i.beginPath();let e=this.route;for(let t=0;t<e.length;t+=2)t?i.lineTo(e[t],e[t+1]):i.moveTo(e[t],e[t+1]);i.stroke()}i.setTransform(t,0,0,t,0,0);let c=(e,t)=>[n/2+(e-this.cx)*a,r/2+(t-this.cz)*a];i.textAlign=`center`,i.textBaseline=`middle`,i.lineJoin=`round`;let l=[],u=(e,t,a,o,s,c=600)=>{i.font=`${c} ${o}px "Readex Pro Variable"`;let u=i.measureText(e).width/2+4;t+u<0||t-u>n||a<0||a>r||l.some(e=>Math.abs(e[0]-t)<e[2]+u&&Math.abs(e[1]-a)<o*.72+e[3])||(l.push([t,a,u,o*.72]),i.strokeStyle=`rgba(12,16,22,.9)`,i.lineWidth=4,i.strokeText(e,t,a),i.fillStyle=s,i.fillText(e,t,a))},d=yy.v===`ar`;if(this.sel){let[e,t]=c(this.sel.x,this.sel.z);u(d?this.sel.ar:this.sel.en,e,t,19,`#ffb45e`,700)}for(let e of[...this.city.zones].sort((e,t)=>t.start-e.start||t.r-e.r)){let[t,n]=c(e.x,e.z);u(d?e.ar:e.en,t,n,e.start?15:12.5,e.start?`#fff`:`#c9cdd4`)}if(a>.035)for(let e of this.lm.items){let[t,n]=c(e.x,e.z);i.fillStyle=`#f5b82e`,i.fillRect(t-3,n-3,6,6),u(d?e.l.ar:e.l.en,t,n-13,12,`#f5d98a`)}if(a>.09)for(let e of this.city.places){let[t,n]=c(e[2],e[3]);u(d?e[0]:e[1]||e[0],t,n,11,`#9fa8b5`,500)}if(a>.05){for(let e of this.city.pois)if(e[0]===`fuel`){let[t,n]=c(e[3],e[4]);i.fillStyle=`#3ecf77`,i.beginPath(),i.arc(t,n,3.5,0,7),i.fill()}}if(this.dest){let[e,t]=c(...this.dest);i.fillStyle=`#3ecf77`,i.strokeStyle=`#10151c`,i.lineWidth=3,i.beginPath(),i.arc(e,t,9,0,7),i.fill(),i.stroke()}if(this.me){let[e,t]=c(this.me[0],this.me[1]);i.save(),i.translate(e,t),i.rotate(this.me[2]+Math.PI/2),i.fillStyle=`#fff`,i.strokeStyle=`#10151c`,i.lineWidth=2.5,i.beginPath(),i.moveTo(0,-12),i.lineTo(8,9),i.lineTo(0,4),i.lineTo(-8,9),i.closePath(),i.stroke(),i.fill(),i.restore()}}};function i4(e,t,n=.7,r=0){let i=e.width=148,a=e.height=164,o=e.getContext(`2d`),s=o.createLinearGradient(0,0,0,a),[c,l]=n>.5?[`#7fb2cf`,`#d9e4df`]:n>.22?[`#d8a04a`,`#f0dcae`]:[`#b5422f`,`#e59a78`];s.addColorStop(0,c),s.addColorStop(1,l),o.fillStyle=s,o.fillRect(0,0,i,a);let u=(e,t,n,r,i,a=0)=>{o.fillStyle=i,o.beginPath(),o.ellipse(e,t,n,r,a,0,7),o.fill()};if(o.fillStyle=t.top,o.beginPath(),o.moveTo(8,a),o.quadraticCurveTo(14,122,54,116),o.lineTo(94,116),o.quadraticCurveTo(134,122,140,a),o.fill(),t.acc===`curly`)for(let e=0;e<13;e++){let n=Math.PI+e/12*Math.PI;u(74+Math.cos(n)*34,64+Math.sin(n)*34,13,13,t.hair)}if(t.acc===`hijab`&&(u(74,72,43,50,t.hair),o.fillStyle=t.hair,o.beginPath(),o.moveTo(34,84),o.quadraticCurveTo(38,134,74,142),o.quadraticCurveTo(110,134,114,84),o.fill()),o.fillStyle=t.skin,o.fillRect(61,96,26,26),o.fillStyle=`rgba(0,0,0,.16)`,o.fillRect(61,104,26,9),t.acc!==`hijab`&&(u(43,76,6,9,t.skin),u(105,76,6,9,t.skin)),u(74,72,30,37,t.skin),t.acc===`hijab`)o.strokeStyle=t.hair,o.lineWidth=9,o.beginPath(),o.ellipse(74,73,33,40,0,Math.PI*.98,Math.PI*2.02),o.stroke();else if(t.acc===`turban`){u(74,40,38,19,`#ece7da`),u(74,33,29,14,`#f8f5ec`),o.strokeStyle=`rgba(0,0,0,.15)`,o.lineWidth=2;for(let e of[-12,0,12])o.beginPath(),o.moveTo(42,44+e*.3),o.quadraticCurveTo(74,28+e,106,44+e*.3),o.stroke()}else t.acc===`hat`?(u(74,42,50,11,`#d8c48f`),o.fillStyle=`#e8d6a4`,o.beginPath(),o.moveTo(45,42),o.quadraticCurveTo(48,12,74,12),o.quadraticCurveTo(100,12,103,42),o.fill(),o.fillStyle=`#7a4a2a`,o.fillRect(45,33,58,7)):t.acc!==`curly`&&(o.fillStyle=t.hair,o.beginPath(),o.moveTo(42,68),o.quadraticCurveTo(38,30,74,28),o.quadraticCurveTo(110,30,106,68),o.quadraticCurveTo(102,48,84,46),o.quadraticCurveTo(62,52,48,50),o.fill(),t.m===2&&(o.beginPath(),o.moveTo(42,60),o.quadraticCurveTo(30,110,46,122),o.quadraticCurveTo(48,90,48,62),o.moveTo(106,60),o.quadraticCurveTo(118,110,102,122),o.quadraticCurveTo(100,90,100,62),o.fill()));t.acc===`tie`&&(o.fillStyle=`#f4f0e6`,o.beginPath(),o.moveTo(56,116),o.lineTo(74,142),o.lineTo(92,116),o.fill(),o.fillStyle=`#a5302a`,o.beginPath(),o.moveTo(69,124),o.lineTo(79,124),o.lineTo(82,a),o.lineTo(66,a),o.fill());let d=n<.35?1:n<.6?.3:-.35;o.strokeStyle=t.acc===`turban`?`#e6e2d8`:`#2a1c14`,o.lineWidth=4,o.lineCap=`round`;for(let e of[-1,1])o.beginPath(),o.moveTo(74+e*21,61-d*3),o.lineTo(74+e*8,61+d*4),o.stroke(),u(74+e*14,72,6.4,n<.2?3.6:5.2,`#fff`),u(74+e*13,72.5,3,3.4,`#22150e`);if(t.acc===`glasses`){o.strokeStyle=`#1b1b1f`,o.lineWidth=3;for(let e of[-1,1])o.beginPath(),o.roundRect(74+e*14-11,62,22,19,6),o.stroke();o.beginPath(),o.moveTo(71,69),o.lineTo(77,69),o.stroke()}if(o.strokeStyle=`rgba(70,30,14,.45)`,o.lineWidth=3,o.beginPath(),o.moveTo(75,76),o.quadraticCurveTo(81,85,73,86),o.stroke(),(t.acc===`tie`||t.acc===`turban`)&&(o.fillStyle=t.acc===`turban`?`#e6e2d8`:`#2a1c14`,o.beginPath(),o.ellipse(74,91,12,4,0,0,7),o.fill()),r>.1)u(74,98,7,2+r*5,`#5b1f1a`);else{o.strokeStyle=`#6b2a20`,o.lineWidth=3.4;let e=(n-.42)*15;o.beginPath(),o.moveTo(63,97),o.quadraticCurveTo(74,97+e,85,97),o.stroke()}}var a4=new URLSearchParams(location.search);yy.v=a4.get(`lang`)||X.lang;var o4=[`زحمة`,`ZAHMA`],s4=document.getElementById(`ui`),Q=(e,t=s4)=>t.querySelector(e),c4=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},l4=()=>{document.documentElement.lang=yy.v,document.documentElement.dir=yy.v===`ar`?`rtl`:`ltr`,document.title=yy.v===`ar`?`زحمة | لعبة تاكسي القاهرة`:`Zahma | Cairo taxi game`};l4();var u4=new e4,$,d4,f4,p4,m4,h4=null,g4,_4=1,v4=`medium`,y4=c4(`<div class="load"><h1>${Z(o4)}</h1><div class="road"><i></i></div><p>${Z(y1(a2))}</p></div>`);s4.append(y4);var b4=e=>{Q(`.road i`,y4).style.width=`${Math.round(e*100)}%`},x4=0,S4=0,C4=0,w4=16,T4=0,E4=0,e3={fps:0,worst:0};window.STATS=e3;function t3(e){requestAnimationFrame(t3);let t=(e-x4)/1e3;if(x4=e,document.hidden||t<=0)return;let n=Math.min(.05,t);if(S4+=t,C4++,S4>1&&(e3.fps=C4/S4,w4=1e3*S4/C4,S4=C4=0,X.quality===`auto`&&$.state===`play`)){let e=g4.getPixelRatio();w4>24?(T4++,E4=0):w4<17.6?(E4++,T4=0):T4=E4=0,T4>2&&e>_4*.55&&(g4.setPixelRatio(Math.max(_4*.55,e*.87)),T4=0),E4>14&&e<_4&&(g4.setPixelRatio(Math.min(_4,e*1.1)),E4=0)}$.update(n),$.state!==`menu`&&function(e){let t=$.sh;if(!t)return;let n=$.pl;if((r3-=e)<0&&Q(`.say`,n3).classList.add(`hide`),(a3-=e)<0){let e=f3.shift();e?p3(e):Q(`.news`,n3).classList.add(`hide`)}if((o3-=e)<0&&Q(`.combo`,n3).classList.add(`hide`),i3-=e,s3=Math.max(0,s3-e*1.6),Q(`.vig`,n3).style.opacity=String(s3),Q(`.spd span`,n3).textContent=xy(Math.round(Math.abs(n.v)*3.6)),$.offer&&(Q(`.offer .tm`,n3).style.transform=`scaleX(${J($.offerT/14)})`),function(){let e=[],t=$.pl;if($.state===`play`){if(!$.ride&&!$.offer)for(let n of $.hails.slice().sort((e,n)=>Math.hypot(e.p.x-t.x,e.p.z-t.z)-Math.hypot(n.p.x-t.x,n.p.z-t.z)).slice(0,4)){let r=Math.hypot(n.p.x-t.x,n.p.z-t.z);r<210&&e.push([n.p.x,2.7,n.p.z,`${Z(n.to)}، ${Sy(n.price)}`,`tagp`+(n.far?` far`:``),r>60])}if($.ride&&!$.ride.far){let n=Math.hypot($.ride.tx-t.x,$.ride.tz-t.z);n<420&&e.push([$.ride.tx,4,$.ride.tz,n<26?Z([`اقف هنا`,`Stop here`]):Cy(n),`tagp dst`,!1])}for(let t of $.yells)e.push([t.p.x,t.p.y+2.5,t.p.z,Z(t.b),`tagp yl`,!1])}let n=Q(`.tags`,n3),r=[];for(;g3.length<e.length;){let e=document.createElement(`div`);n.append(e),g3.push(e)}g3.forEach((t,n)=>{let i=e[n];if(!i||(h3.set(i[0],i[1],i[2]).project($.cam),h3.z>1||Math.abs(h3.x)>1.05||Math.abs(h3.y)>1.1)){t.style.display=`none`;return}let a=(h3.x+1)/2*innerWidth,o=i[3].length*4.2+14,s=(1-h3.y)/2*innerHeight;for(let e=0;e<4;e++)r.some(e=>Math.abs(e[0]-a)<e[2]+o&&Math.abs(e[1]-s)<30)&&(s-=31);r.push([a,s,o]),t.className!==i[4]&&(t.className=i[4]),t.textContent!==i[3]&&(t.textContent=i[3]),t.style.display=``,t.style.opacity=i[5]?`.82`:`1`;let c=i[5]?.82:1;t.style.transform=`translate(${a.toFixed(1)}px,${s.toFixed(1)}px) translate(-50%,-120%) scale(${c})`})}(),(l3-=e)>0)return;l3=.1;let r=t.cash+t.tips-t.fines-t.fuelCost,i=Q(`.meter`,n3);Math.round(r)!==d3&&(d3=Math.round(r),Q(`.led`,i).textContent=Sy(d3)),Q(`.bar i`,i).style.width=`${J(r/(t.rent||300))*100}%`,i.classList.toggle(`paid`,r>=t.rent),Q(`.rent`,i).textContent=t.mode===`free`?Z([`سواقة حرة`,`Free drive`]):Z([`الإيراد ${xy(t.rent)}`,`Rent ${t.rent}`]),Q(`.ck`,i).textContent=wy(t.hour);let a=$.street;Q(`.sign b`,n3).textContent=a?.ar||a?.en?Z([a.ar||a.en,a.en||a.ar]):Z([$.zone.ar,$.zone.en]),Q(`.sign span`,n3).textContent=a?.ar||a?.en?Z([$.zone.ar,$.zone.en]):Z([`شارع جانبي`,`Side street`]);let o=Q(`.hot`,n3);Q(`i`,o).style.setProperty(`--v`,String($.heat)),Q(`i`,o).style.setProperty(`--c`,$.heat>.8?`var(--bad)`:$.heat>.55?`var(--mid)`:`var(--ok)`),o.classList.toggle(`warn`,$.heat>.85||$.steam>0);let s=Q(`.fu`,n3);Q(`i`,s).style.setProperty(`--v`,String($.fuel)),Q(`i`,s).style.setProperty(`--c`,$.fuel<.2?`var(--bad)`:`var(--mid)`),s.classList.toggle(`warn`,$.fuel<.12),Q(`[data-a=ac]`,n3).classList.toggle(`on`,$.ac),Q(`[data-a=radio]`,n3).classList.toggle(`on`,$.snd.station>0);let c=$.ride;if(c){Q(`.fare .ds`,n3).textContent=Cy(c.left),Q(`.fare .pp`,n3).textContent=Sy(c.price);let e=Q(`.fare .pb i`,n3);e.style.width=`${J(c.pat)*100}%`,e.style.background=c.pat>.5?`var(--ok)`:c.pat>.22?`var(--mid)`:`var(--bad)`,((u3-=.1)<0||i3>0)&&(u3=.5,c3&&i4(Q(`.fare canvas`,n3),c3,J(c.pat*.7+.28),i3>0?Math.random():0))}let l=[];for(let e of d4.pois)e[0]===`fuel`&&Math.abs(e[3]-n.x)<900&&Math.abs(e[4]-n.z)<900&&l.push({x:e[3],z:e[4],c:`#3ecf77`,r:3.5});if(c)l.push({x:c.tx,z:c.tz,c:`#fff`,r:6});else for(let e of $.hails)l.push({x:e.p.x,z:e.p.z,c:e.far?`#4c8cff`:`#f5b82e`,r:5.5});if($.fuel<.2){let e=null,t=1e9;for(let r of d4.pois)if(r[0]===`fuel`){let i=Math.hypot(r[3]-n.x,r[4]-n.z);i<t&&(t=i,e=r)}e&&l.push({x:e[3],z:e[4],c:`#3ecf77`,r:7})}p4.draw($.g,n.x,n.z,$.pl.h,Math.abs(n.v),c?.route?.pts||null,l,!0)}(n),m4.live&&m4.draw()}var n3=c4(`<div class="hud hide"><div class="tags"></div><div class="vig"></div><div class="tl"><div class="mini" role="button" aria-label="map"><canvas></canvas></div><div class="meter"><div class="led">0</div><div class="bar"><i></i></div><div class="sub"><span class="rent"></span><span class="ck"></span></div></div></div><div class="sign"><b></b><span></span></div><div class="tr"><button class="ib" data-a="ac" aria-label="AC">${E2.ac}</button><button class="ib" data-a="radio" aria-label="radio">${E2.radio}</button><button class="ib" data-a="cam" aria-label="camera">${E2.cam}</button><button class="ib" data-a="pause" aria-label="pause">${E2.pause}</button></div><div class="dash"><div class="gs"><div class="g hot">${E2.heat}<i></i></div><div class="g fu">${E2.fuel}<i></i></div></div><div class="spd"><span>0</span><small></small></div></div><div class="combo hide"></div><div class="news hide" role="status"></div><div class="fare hide"><canvas></canvas><div class="in"><div class="to"></div><div class="mt"><span class="ds"></span><span class="pp"></span></div><div class="pb"><i></i></div></div></div><div class="say hide"></div><div class="offer hide"></div></div>`),r3=0,i3=0,a3=0,o3=0,s3=0,c3=null,l3=0,u3=0,d3=-1,f3=[],p3=([e,t])=>{let n=Q(`.news`,n3);n.textContent=Z(e),n.className=`news`+(t?` blue`:``),a3=3.2+Z(e).length*.035},m3={say(e,t,n){let r=Q(`.say`,n3);r.textContent=Z(e),r.classList.remove(`hide`),r3=1.9+Z(e).length*.055,i3=Math.min(2,Z(e).length*.05),c3=t,$.snd.speak(t.voice,Z(e).length)},news(e,t=!1){a3>1.2?f3.length<2&&f3.push([e,t]):p3([e,t])},combo(e,t,n){let r=Q(`.combo`,n3);if(r.innerHTML=``,r.append(e>1?`${Z(t)} ×${xy(e)}`:Z(t)),n){let e=document.createElement(`small`);e.textContent=n,r.append(e)}r.classList.remove(`hide`,`pop`),r.offsetWidth,r.classList.add(`pop`),o3=e?1.15:1.8},flash(){s3=.55},end(){e6()},ride(e){Q(`.fare`,n3).classList.toggle(`hide`,!e),e&&(c3=e.ty,Q(`.fare .to`,n3).textContent=Z(e.to))},offer(e){let t=Q(`.offer`,n3);if(t.classList.toggle(`hide`,!e),!e)return;let n=e.jam>.58?[Z([`واقف`,`Gridlock`]),`#a8201a`]:e.jam>.32?[Z([`زحمة`,`Busy`]),`#b56a00`]:[Z([`سالك`,`Clear`]),`#1f7a45`];t.innerHTML=`<div class="top"><canvas class="pt"></canvas><div class="tx"><q></q><div class="d"><b></b><span>${Cy(e.len)}</span><span class="jam" style="background:${n[1]}">${n[0]}</span><span class="pr">${Sy(e.price)}</span></div></div></div><div class="ac"><button class="y" data-o="yes">${Z([`اركب`,`Get in`])}<kbd>1</kbd></button><button data-o="more">${Z([`زوّد`,`Ask for more`])}<kbd>2</kbd></button><button data-o="no">${Z([`مش رايح`,`No thanks`])}<kbd>3</kbd></button></div><div class="tm"></div>`,Q(`q`,t).textContent=Z(e.line),Q(`b`,t).textContent=Z(e.to),i4(Q(`canvas`,t),e.ty,e.asked?.5:.8,.5),setTimeout(()=>t.isConnected&&Q(`canvas`,t)&&i4(Q(`canvas`,t),e.ty,e.asked?.5:.8),700),t.querySelectorAll(`[data-o]`).forEach(e=>e.onclick=()=>$.answer(e.dataset.o))}},h3=new H,g3=[];n3.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t?(_3(t.dataset.a),t.blur()):e.target.closest(`.mini`)&&_3(`map`)});function _3(e){$.state===`play`&&(e===`ac`?($.ac=!$.ac,$.snd.fx(`click`),$.steam>0&&$.ac&&($.ac=!1,$.snd.fx(`no`))):e===`radio`?($.snd.station=X.station=($.snd.station+1)%4,vy(),$.snd.fx(`click`),m3.news([[`الراديو مقفول`,`Radio off`],[`شعبي ٩٠٫٩`,`Shaabi 90.9`],[`مهرجانات ١٠٠`,`Mahraganat 100`],[`طرب ٩٨٫٨`,`Tarab 98.8`]][X.station],!0)):e===`cam`?($.camMode=X.cam=($.camMode+1)%3,vy()):e===`pause`?E3():e===`map`&&C3(!1))}function v3(e){if($.state===`play`){let t={Escape:`pause`,KeyP:`pause`,KeyC:`cam`,KeyR:`radio`,KeyF:`ac`,KeyM:`map`};t[e]?_3(t[e]):e===`Digit1`||e===`Enter`?$.answer(`yes`):e===`Digit2`?$.answer(`more`):e===`Digit3`&&$.answer(`no`)}else e===`Escape`&&y3&&y3()}var y3=null;function b3(e,t=null){h4?.remove(),h4=e,y3=t,m4.live=!1,e&&(s4.append(e),e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>$.snd.fx(`click`))),Q(`.pri,.go`,e)?.focus({preventScroll:!0})),n3.classList.toggle(`hide`,!!e&&$.state===`menu`),u4.show(!e&&$.state===`play`)}async function x3(e,t,n,r){b3(null),n3.classList.add(`hide`),$.snd.start(),u4.touch&&!a4.has(`go`)&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation.lock?.(`landscape`)).catch(()=>{}),navigator.wakeLock?.request(`screen`).catch(()=>{});let i=c4(`<div class="load"><h1 style="font-size:clamp(44px,13vh,96px);line-height:1.2">${Z(e===`free`?[`سواقة حرة`,`Free drive`]:t.n)}</h1><div class="road"><i style="width:60%"></i></div><p>${Z(y1(a2))}</p></div>`);s4.append(i),await new Promise(e=>setTimeout(e,60)),await $.start(e,t,n,r),d3=-1,f3.length=0,n3.classList.remove(`hide`),Q(`.spd small`,n3).textContent=Z([`كم/س`,`km/h`]),m3.offer(null),m3.ride(null),u4.show(!0),i.style.opacity=`0`,i.style.pointerEvents=`none`,setTimeout(()=>i.remove(),500)}function S3(){let e=e2[X.day],t=p2(d4.zones),n=X.daily[f2()];d4.zones.find(t=>t.id===e.zone);let r=c4(`<div class="scr menu"><h1>${Z(o4)}</h1><p class="tag">${Z([`القاهرة كلها قدامك، وكلها واقفة. سلّك.`,`All of Cairo is ahead of you, and none of it is moving. Thread it.`])}</p><nav><button class="go"><span>${Z([`ابدأ الوردية`,`Start the shift`])}</span></button><button data-g="free"><span>${Z([`سواقة حرة`,`Free drive`])}</span><small>${Z([`اختار من ${xy(d4.zones.length)} منطقة`,`${d4.zones.length} districts`])}</small></button><button data-g="daily"><span>${Z([`تحدي النهارده`,`Today’s challenge`])}</span><small>${Z(n===void 0?[t.zone.ar,t.zone.en]:[`أحسنك ${xy(n)}`,`Your best ${n}`])}</small></button><button data-g="garage"><span>${Z([`الجراج`,`Garage`])}</span><small>${Z($.car.n)}</small></button></nav><div class="row"><button data-g="set">${Z([`الإعدادات`,`Settings`])}</button><button data-g="lang">${yy.v===`ar`?`English`:`عربي`}</button></div><div class="wallet"><b>${Sy(X.money)}</b>${Z($.rank())}</div><div class="credit">${Z([`بيانات الشوارع`,`Street data`])} © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></div></div>`),i=document.createElement(`small`);i.textContent=`${Z(e.n)}`,Q(`.go`,r).append(i),Q(`.go`,r).onclick=()=>x3(`shift`,e,e.zone),r.querySelectorAll(`[data-g]`).forEach(e=>e.onclick=()=>{let n=e.dataset.g;n===`free`?C3(!0):n===`daily`?x3(`daily`,t.day,t.zone.id):n===`garage`?w3(S3):n===`set`?T3(S3):(X.lang=yy.v=yy.v===`ar`?`en`:`ar`,vy(),l4(),S3())}),b3(r)}function C3(e){let t=$.state;e||($.state=`pause`);let n=()=>{e?S3():($.state=t,b3(null))},r=c4(`<div class="scr city panel"><header><h2>${Z(e?[`اختار منطقتك`,`Choose your district`]:[`خريطة القاهرة`,`Map of Cairo`])}</h2><button class="btn">${Z([`رجوع`,`Back`])}</button></header><div class="cv"></div></div>`);Q(`.btn`,r).onclick=n,Q(`.cv`,r).append(m4.c),b3(r,n),m4.live=!0,m4.sel=null;let i=e=>{Q(`.pickd`,r)?.remove();let t=$.jamNow(e),n=c4(`<div class="pickd"><b>${Z([e.ar,e.en])}</b><p>${Z(t>.75?[`واقفة تماماً دلوقتي`,`At a standstill right now`]:t>.42?[`زحمة، بس بتمشي`,`Busy but moving`]:[`الطريق سالك`,`Roads are clear`])}</p><div class="row"><button class="btn pri" data-h="15">${Z([`انزل العصر`,`Go at 3 pm`])}</button><button class="btn" data-h="17.3">${Z([`الغروب`,`Sunset`])}</button><button class="btn" data-h="21">${Z([`بالليل`,`Night`])}</button></div></div>`);n.querySelectorAll(`[data-h]`).forEach(t=>t.onclick=()=>{X.zone=e.id,vy(),x3(`free`,e2[0],e.id,+t.dataset.h)}),Q(`.cv`,r).append(n)};if(e){m4.me=null,m4.dest=null,m4.route=null,m4.onPick=i,m4.fit(7500,500,Math.max(.0125,innerWidth/62e3));let e=d4.zones.find(e=>e.id===X.zone);e&&(m4.sel=e,i(e))}else m4.onPick=null,m4.me=[$.pl.x,$.pl.z,$.pl.h],m4.dest=$.ride?[$.ride.tx,$.ride.tz]:null,m4.route=$.ride?.long||null,m4.fit($.pl.x,$.pl.z,$.ride?.long?.03:.11);m4.dirty=!0}function w3(e){let t=c4(`<div class="scr panel"><header><h2>${Z([`الجراج`,`Garage`])}</h2><span class="row"><b style="font-size:22px">${Sy(X.money)}</b><button class="btn">${Z([`رجوع`,`Back`])}</button></span></header><div class="shop"></div></div>`);Q(`header .btn`,t).onclick=e;let n=Q(`.shop`,t);n.append(c4(`<h3>${Z([`العربيات`,`Cars`])}</h3>`));let r=()=>{let n=t.scrollTop;w3(e),h4.scrollTop=n};for(let e of t2){let t=X.cars.includes(e.id),i=X.car===e.id,a=(e,t)=>`<span>${Z(e)}</span><i style="--v:${Math.round(J(t)*100)}%"></i>`,o={taxiold:1.64,taxi:1.74,tuktuk:1.3,micro:1.82,suv:1.86}[e.t]||1.7,s=c4(`<div class="item${i?` sel`:``}"><b>${Z(e.n)}</b><p>${Z(e.d)}</p><div class="bars">${a([`السرعة`,`Speed`],e.vmax/38)}${a([`بتعدي`,`Fits`],(2.15-o)/.85)}${a([`التحمل`,`Toughness`],e.tough/1.8)}${a([`الأجرة`,`Fares`],e.seats/1.9)}</div><button class="btn${t?``:` pri`}" ${i||!t&&X.money<e.price?`disabled`:``}>${Z(i?[`معاك`,`In use`]:t?[`سوقها`,`Drive it`]:[`اشتريها بـ ${Sy(e.price)}`,`Buy for ${Sy(e.price)}`])}</button></div>`);Q(`button`,s).onclick=()=>{t||(X.money-=e.price,X.cars.push(e.id),$.snd.fx(`cash`)),X.car=e.id,vy(),$.setCar(),r()},n.append(s)}n.append(c4(`<h3>${Z([`الورشة`,`Workshop`])}</h3>`));for(let e of n2){let t=X.upg[e.id]||0,i=t>=e.price.length,a=e.price[t],o=c4(`<div class="item"><b>${Z(e.n)}</b><p>${Z(e.d)}</p><div class="pips">${e.price.map((e,n)=>`<i class="${n<t?`on`:``}"></i>`).join(``)}</div><button class="btn${i?``:` pri`}" ${i||X.money<a?`disabled`:``}>${Z(i?[`تمام كده`,`Fully upgraded`]:[`ركّبه بـ ${Sy(a)}`,`Fit for ${Sy(a)}`])}</button></div>`);Q(`button`,o).onclick=()=>{X.money-=a,X.upg[e.id]=t+1,vy(),$.setCar(),$.snd.fx(`cash`),r()},n.append(o)}n.append(c4(`<h3>${Z([`اكتب إيه على الإزاز؟`,`What goes on the back window?`])}</h3>`));let i=c4(`<div class="seg" style="grid-column:1/-1"></div>`);r2.forEach((e,t)=>{let n=c4(`<button class="${X.sticker===t?`on`:``}">${Z(e)}</button>`);n.onclick=()=>{X.sticker=t,vy(),$.setCar(),r()},i.append(n)}),n.append(i),b3(t,e)}function T3(e){let t=(e,t,n)=>`<div class="seg" data-k="${e}">${t.map(([e,t])=>`<button data-v="${e}" class="${e===n?`on`:``}">${Z(t)}</button>`).join(``)}</div>`,n=c4(`<div class="scr panel"><header><h2>${Z([`الإعدادات`,`Settings`])}</h2><button class="btn">${Z([`رجوع`,`Back`])}</button></header><div class="set"><label>${Z([`صوت الشارع`,`Street sound`])}<input type="range" min="0" max="1" step=".05" value="${X.sfx}" data-r="sfx"></label><label>${Z([`الراديو`,`Radio`])}<input type="range" min="0" max="1" step=".05" value="${X.mus}" data-r="mus"></label><label>${Z([`الجرافيك`,`Graphics`])}${t(`quality`,[[`auto`,[`تلقائي`,`Auto`]],[`low`,[`خفيف`,`Light`]],[`medium`,[`متوسط`,`Medium`]],[`high`,[`عالي`,`High`]],[`ultra`,[`خرافي`,`Ultra`]]],X.quality)}</label>${u4.touch?`<label>${Z([`الدريكسيون`,`Steering`])}${t(`steer`,[[`stick`,[`عصاية`,`Stick`]],[`tilt`,[`ميل الموبايل`,`Tilt`]]],X.steer)}</label><label>${Z([`جاز تلقائي`,`Automatic gas`])}${t(`auto`,[[`1`,[`شغال`,`On`]],[`0`,[`مقفول`,`Off`]]],X.auto?`1`:`0`)}</label>`:`<div class="keys"><kbd>WASD ↑↓←→</kbd><span>${Z([`السواقة`,`Drive`])}</span><kbd>Space</kbd><span>${Z([`فرامل يد`,`Handbrake`])}</span><kbd>H</kbd><span>${Z([`كلاكس`,`Horn`])}</span><kbd>F</kbd><span>${Z([`تكييف`,`AC`])}</span><kbd>R</kbd><span>${Z([`راديو`,`Radio`])}</span><kbd>C</kbd><span>${Z([`الكاميرا`,`Camera`])}</span><kbd>M</kbd><span>${Z([`الخريطة`,`Map`])}</span></div>`}</div></div>`),r=!1;Q(`header .btn`,n).onclick=()=>{r&&$.state===`menu`?location.reload():e()},n.querySelectorAll(`[data-r]`).forEach(e=>e.oninput=()=>{X[e.dataset.r]=+e.value,$.snd.setVol(X.sfx,X.mus),vy()}),n.querySelectorAll(`.seg`).forEach(e=>e.onclick=t=>{let n=t.target.closest(`button`);if(!n)return;let i=e.dataset.k,a=n.dataset.v;i===`auto`?X.auto=a===`1`:X[i]=a,i===`quality`&&(r=!0),a===`tilt`&&DeviceOrientationEvent.requestPermission?.().catch(()=>{}),vy(),e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===n))}),b3(n,()=>Q(`header .btn`,n).click())}function E3(){$.state=`pause`,$.snd.my(0,!1),$.snd.pause(!0);let e=()=>{$.snd.pause(!1),$.state=`play`,b3(null)},t=c4(`<div class="scr menu"><h1 style="font-size:clamp(48px,15vh,110px);line-height:1.15">${Z([`واقفين`,`Paused`])}</h1><nav><button class="go">${Z([`كمّل`,`Resume`])}</button><button data-p="map">${Z([`خريطة القاهرة`,`Map of Cairo`])}</button><button data-p="fix">${Z([`رجّعني على الطريق`,`Put me back on the road`])}</button><button data-p="set">${Z([`الإعدادات`,`Settings`])}</button><button data-p="end">${$.sh?.mode===`free`?Z([`روّح`,`Go home`]):Z([`سلّم الوردية بدري`,`End the shift early`])}</button></nav></div>`);Q(`.go`,t).onclick=e,t.querySelectorAll(`[data-p]`).forEach(t=>t.onclick=()=>{let n=t.dataset.p;n===`fix`?($.rescue(),e()):n===`set`?T3(E3):n===`map`?($.snd.pause(!1),$.state=`play`,C3(!1)):($.snd.pause(!1),$.finish())}),b3(t,e)}function e6(){let e=$.sh,t=e.mode===`free`,n=Math.round(e.cash+e.tips-e.fines-e.fuelCost-e.rent),r=n>=0,i=(e,t,n=!1)=>t>=.5?`<dt>${Z(e)}</dt><dd>${n?`−`:``}${xy(Math.round(t))}</dd>`:``,a=c4(`<div class="scr rcp"><div class="paper">${t?``:`<div class="stamp ${r?`g`:``}">${Z(r?[`اتسدد`,`Paid`]:[`ناقص`,`Short`])}</div>`}<h2>${Z(t?[`مشوار حلو`,`Nice drive`]:[`حساب الوردية`,`Shift account`])}</h2><p class="s">${Z(t?[$.zone.ar,$.zone.en]:e.day.n)}</p><div class="two"><dl>${i([`أجرة ${xy(e.trips)} زبون`,`Fares, ${e.trips} trips`],e.cash)}${i([`بقشيش وتسليك`,`Tips and threading`],e.tips)}${i([`بنزين`,`Petrol`],e.fuelCost,!0)}${i([`مخالفات`,`Fines`],e.fines,!0)}${i([`إيراد صاحب العربية`,`Car owner’s rent`],e.rent,!0)}<div class="ln"></div><dt class="tot">${Z(r?[`روّحت بـ`,`You take home`]:[`عليك`,`You owe`])}</dt><dd class="tot">${Sy(Math.abs(n))}</dd><dt>${Z([`تسليكات`,`Threads`])}</dt><dd>${xy(e.passes)}</dd><dt>${Z([`أطول سلسلة`,`Longest chain`])}</dt><dd>×${xy(e.bestCombo)}</dd></dl><div class="end"><p class="v">${t?Z($.rank()):r?e.bestCombo>=14?Z([`الشارع كله بيتكلم عنك`,`The whole street is talking about you`]):Z([`بكرة وردية جديدة`,`Tomorrow is another shift`]):Z([`صاحب العربية زعلان. جرّب اليوم تاني`,`The owner is not happy. Try the day again`])}</p><div class="row"><button class="btn pri" data-e="next">${t?Z([`القائمة`,`Menu`]):r&&e.mode===`shift`?Z([`اليوم اللي بعده`,`Next day`]):Z([`من الأول`,`Try again`])}</button><button class="btn" data-e="share">${Z([`شير`,`Share`])}</button>${t?``:`<button class="btn" data-e="menu">${Z([`القائمة`,`Menu`])}</button>`}<button class="btn" data-e="gar">${Z([`الجراج`,`Garage`])}</button></div></div></div></div></div>`),o=async()=>{await $.menuScene(),S3()},s=(e,t)=>{let n=Q(`[data-e=${e}]`,a);n&&(n.onclick=t)};s(`menu`,o),s(`gar`,()=>w3(e6)),s(`share`,()=>t6(n,e)),s(`next`,()=>{if(t)o();else if(e.mode===`daily`)x3(`daily`,e.day,p2(d4.zones).zone.id);else{let e=e2[X.day];x3(`shift`,e,e.zone)}}),b3(a,o)}async function t6(e,t){let n=document.createElement(`canvas`);n.width=1080,n.height=1080;let r=n.getContext(`2d`);$.render(0),r.drawImage(g4.domElement,(g4.domElement.width-g4.domElement.height)/2,0,g4.domElement.height,g4.domElement.height,0,0,1080,1080);let i=r.createLinearGradient(0,300,0,1080);i.addColorStop(0,`rgba(16,18,24,0)`),i.addColorStop(.6,`rgba(16,18,24,.92)`),r.fillStyle=i,r.fillRect(0,0,1080,1080),r.textAlign=`center`,r.fillStyle=`#f28a1c`,r.font=`210px Rakkas`,r.fillText(Z(o4),540,690),r.fillStyle=`#fff`,r.font=`700 74px "Readex Pro Variable"`,r.fillText(Z(e>=0?[`روّحت بـ ${Sy(e)}`,`Took home ${Sy(e)}`]:[`عليّا ${Sy(-e)}`,`I owe ${Sy(-e)}`]),540,820),r.font=`500 46px "Readex Pro Variable"`,r.fillText(Z([`${xy(t.passes)} تسليكة، أطول سلسلة ×${xy(t.bestCombo)}`,`${t.passes} threads, longest chain ×${t.bestCombo}`]),540,900),r.fillText(Z([$.zone.ar,$.zone.en]),540,970);for(let e=0;e<54;e++)for(let t=0;t<2;t++)r.fillStyle=e+t&1?`#14161b`:`#f4f0e6`,r.fillRect(e*20,1040+t*20,20,20);let a=await new Promise(e=>n.toBlob(t=>e(t),`image/png`)),o=new File([a],`zahma.png`,{type:`image/png`});try{if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o]});return}}catch{return}let s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=`zahma.png`,s.click()}document.addEventListener(`visibilitychange`,()=>{document.hidden&&$?.state===`play`&&!$.bot&&E3()}),u4.touch&&s4.append(c4(`<div class="rot need"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M2 14a10 10 0 0 0 4 6M22 10a10 10 0 0 0-4-6"/></svg><b>${Z([`لف الموبايل بالعرض`,`Turn your phone sideways`])}</b></div>`)),async function(){let e=document.getElementById(`gl`);try{g4=new w_({canvas:e,antialias:!u4.touch||devicePixelRatio<2,powerPreference:`high-performance`})}catch{Q(`p`,y4).textContent=Z([`المتصفح ده مش بيشغل ثري دي. جرّب كروم أو حدّثه`,`This browser cannot draw 3D. Try Chrome or update it`]);return}v4=a4.get(`q`)||(X.quality===`auto`?function(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``),r=navigator.deviceMemory||4,i=navigator.hardwareConcurrency||4;if(/swiftshader|llvmpipe|software/i.test(n))return`low`;if(u4.touch){let e=/Adreno.*?(\d{3})/.exec(n),t=/Mali-G(\d+)/.exec(n);return e?+e[1]>=730?`high`:+e[1]>=618?`medium`:`low`:t?+t[1]>=710?`high`:+t[1]>=76&&+t[1]<100||+t[1]>=610?`medium`:`low`:/Apple/.test(n)?`high`:r>=6&&i>=8?`medium`:`low`}return/RTX|RX [67]\d|Apple M/i.test(n)?`ultra`:/Intel/i.test(n)&&!/Arc|Iris/i.test(n)?`medium`:i>=8?`high`:`medium`}(g4.getContext()):X.quality);let t=s2[v4]||s2.medium;g4.toneMapping=4,g4.toneMappingExposure=1.12,g4.shadowMap.enabled=t.shadow>0,g4.shadowMap.type=1,_4=Math.min(devicePixelRatio||1,t.pr),g4.setPixelRatio(_4);let n=()=>{g4.setSize(innerWidth,innerHeight,!1),$&&($.cam.aspect=innerWidth/innerHeight,$.cam.updateProjectionMatrix()),m4&&(m4.dirty=!0)};n(),addEventListener(`resize`,n),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),vy(),location.reload()}),b4(.08),f4=new nv;let[r]=await Promise.all([fetch(`map/city.json`).then(e=>e.json()),document.fonts.load(`40px Rakkas`,`كشري`),document.fonts.load(`700 40px "Readex Pro Variable"`,`كشري`),document.fonts.load(`600 40px "Readex Pro Variable"`,`Cairo`)]);d4=r,b4(.25),f4.load().then(()=>{m4&&(m4.dirty=!0)});let i=await w2(Math.min(t.aniso,g4.capabilities.getMaxAnisotropy()),e=>b4(.25+e*.4));T_.uNoise.value=i.noise,T_.uFac.value=i.facades,T_.uShop.value=i.shops,$=new d2(g4,d4,f4,t,u4),$.ui=m3,$.bot=a4.has(`bot`),window.G=$,window.S=X,$.snd.vol={sfx:X.sfx,mus:X.mus},b4(.72),u4.mount(s4),s4.append(n3),p4=new n4(Q(`.mini canvas`)),m4=new r4(document.createElement(`canvas`),d4,f4,$.lm),m4.jamOf=e=>$.jamNow(e),u4.on=v3,await $.menuScene(),b4(.85);let a=performance.now();for(;$.world.ready($.pl.x,$.pl.z,150)<1&&performance.now()-a<12e3;)$.world.update($.pl.x,$.pl.z),await new Promise(e=>setTimeout(e,50));if(b4(1),requestAnimationFrame(t3),setTimeout(()=>{y4.style.opacity=`0`,y4.style.pointerEvents=`none`,setTimeout(()=>y4.remove(),550)},150),a4.has(`go`)){let e=e2[+(a4.get(`day`)||0)];await x3(a4.get(`go`)||`shift`,e,a4.get(`zone`)||e.zone,a4.has(`h`)?+a4.get(`h`):void 0)}else S3();`serviceWorker`in navigator&&navigator.serviceWorker.register(`sw.js?v=my9h8ivr`).catch(()=>{})}().catch(e=>{console.error(e),Q(`p`,y4).textContent=Z([`التحميل وقف. اتأكد من النت وجرّب تاني`,`Loading stopped. Check your connection and try again`])});