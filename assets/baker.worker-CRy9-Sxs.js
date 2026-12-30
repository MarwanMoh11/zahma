/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const oe=1001,se=2300,tr=`srgb`,oo=`srgb-linear`,i=`linear`;function a(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}const o={};function s(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function c(...e){e=s(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function l(...e){e=s(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function u(...e){let t=e.join(` `);t in o||(o[t]=!0,c(...e))}var d=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};const f=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`);function p(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(f[e&255]+f[e>>8&255]+f[e>>16&255]+f[e>>24&255]+`-`+f[t&255]+f[t>>8&255]+`-`+f[t>>16&15|64]+f[t>>24&255]+`-`+f[n&63|128]+f[n>>8&255]+`-`+f[n>>16&255]+f[n>>24&255]+f[r&255]+f[r>>8&255]+f[r>>16&255]+f[r>>24&255]).toLowerCase()}function m(e,t,n){return Math.max(t,Math.min(n,e))}function h(e,t,n){return(1-n)*e+n*t}function g(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var _=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},v=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,l=o(n/2),u=o(r/2),d=o(i/2),f=s(n/2),p=s(r/2),m=s(i/2);switch(a){case`XYZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:c(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(m(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(x.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(x.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return b.copy(this).projectOnVector(e),this.sub(b)}reflect(e){return this.sub(b.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const b=/*@__PURE__*/ new y,x=/*@__PURE__*/ new v;var S=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return u(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(C.makeScale(e,t)),this}rotate(e){return u(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(C.makeRotation(-e)),this}translate(e,t){return u(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(C.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};const C=/*@__PURE__*/ new S,w=/*@__PURE__*/ new S().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T=/*@__PURE__*/ new S().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),E=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=D(e.r),e.g=D(e.g),e.b=D(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=O(e.r),e.g=O(e.g),e.b=O(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?i:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[oo]:{primaries:t,whitePoint:r,transfer:i,toXYZ:w,fromXYZ:T,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tr},outputColorSpaceConfig:{drawingBufferColorSpace:tr}},[tr]:{primaries:t,whitePoint:r,transfer:`srgb`,toXYZ:w,fromXYZ:T,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tr}}}),e}();function D(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function O(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let ee;var k=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ee===void 0&&(ee=a(`canvas`)),ee.width=e.width,ee.height=e.height;let t=ee.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ee}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=a(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=D(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(D(t[e]/255)*255):t[e]=D(t[e]);return{data:t,width:e.width,height:e.height}}return c(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let te=0;var ne=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:te++}),this.uuid=p(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(re(r[t].image)):e.push(re(r[t]))}else e=re(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function re(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?k.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(c(`Texture: Unable to serialize Texture.`),{})}let ie=0;const ae=/*@__PURE__*/ new y;var e=class e extends d{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=oe,i=oe,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ie++}),this.uuid=p(),this.name=``,this.source=new ne(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new _(0,0),this.repeat=new _(1,1),this.center=new _(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new S,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ae).x}get height(){return this.source.getSize(ae).y}get depth(){return this.source.getSize(ae).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){c(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?c(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case oe:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case oe:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};e.DEFAULT_IMAGE=null,e.DEFAULT_MAPPING=300,e.DEFAULT_ANISOTROPY=1;var t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=m(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this.w=m(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this.w=m(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ce=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/le.setFromMatrixColumn(e,0).length(),i=1/le.setFromMatrixColumn(e,1).length(),a=1/le.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(de,e,et)}lookAt(e,t,n){let r=this.elements;return A.subVectors(e,t),A.lengthSq()===0&&(A.z=1),A.normalize(),tt.crossVectors(n,A),tt.lengthSq()===0&&(Math.abs(n.z)===1?A.x+=1e-4:A.z+=1e-4,A.normalize(),tt.crossVectors(n,A)),tt.normalize(),nt.crossVectors(A,tt),r[0]=tt.x,r[4]=nt.x,r[8]=A.x,r[1]=tt.y,r[5]=nt.y,r[9]=A.y,r[2]=tt.z,r[6]=nt.z,r[10]=A.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*ie,i[8]=a*C+o*D+s*te+c*ae,i[12]=a*w+o*O+s*ne+c*oe,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*ie,i[9]=l*C+u*D+d*te+f*ae,i[13]=l*w+u*O+d*ne+f*oe,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*ie,i[10]=p*C+m*D+h*te+g*ae,i[14]=p*w+m*O+h*ne+g*oe,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*ie,i[11]=_*C+v*D+y*te+b*ae,i[15]=_*w+v*O+y*ne+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=le.set(r[0],r[1],r[2]).length(),o=le.set(r[4],r[5],r[6]).length(),s=le.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ue.copy(this);let c=1/a,l=1/o,u=1/s;return ue.elements[0]*=c,ue.elements[1]*=c,ue.elements[2]*=c,ue.elements[4]*=l,ue.elements[5]*=l,ue.elements[6]*=l,ue.elements[8]*=u,ue.elements[9]*=u,ue.elements[10]*=u,t.setFromRotationMatrix(ue),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};const le=/*@__PURE__*/ new y,ue=/*@__PURE__*/ new ce,de=/*@__PURE__*/ new y(0,0,0),et=/*@__PURE__*/ new y(1,1,1),tt=/*@__PURE__*/ new y,nt=/*@__PURE__*/ new y,A=/*@__PURE__*/ new y,rt=/*@__PURE__*/ new ce,it=/*@__PURE__*/ new v;var at=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],l=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case`XYZ`:this._y=Math.asin(m(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(f,l),this._z=0);break;case`YXZ`:this._x=Math.asin(-m(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(s,l)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(m(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-m(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,l));break;case`YZX`:this._z=Math.asin(m(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,p));break;case`XZY`:this._z=Math.asin(-m(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,p),this._y=0);break;default:c(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return it.setFromEuler(this),this.setFromQuaternion(it,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};at.DEFAULT_ORDER=`XYZ`;var ot=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let st=0;const ct=/*@__PURE__*/ new y,lt=/*@__PURE__*/ new v,ut=/*@__PURE__*/ new ce,dt=/*@__PURE__*/ new y,en=/*@__PURE__*/ new y,tn=/*@__PURE__*/ new y,nn=/*@__PURE__*/ new v,rn=/*@__PURE__*/ new y(1,0,0),an=/*@__PURE__*/ new y(0,1,0),on=/*@__PURE__*/ new y(0,0,1),sn={type:`added`},cn={type:`removed`},ln={type:`childadded`,child:null},un={type:`childremoved`,child:null};let dn=!0,er=!0;var n=class e extends d{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:st++}),this.uuid=p(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new y,n=new at,r=new v,i=new y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new S}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=dn,this.matrixWorldAutoUpdate=er,this.matrixWorldNeedsUpdate=!1,this.layers=new ot,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.multiply(lt),this}rotateOnWorldAxis(e,t){return lt.setFromAxisAngle(e,t),this.quaternion.premultiply(lt),this}rotateX(e){return this.rotateOnAxis(rn,e)}rotateY(e){return this.rotateOnAxis(an,e)}rotateZ(e){return this.rotateOnAxis(on,e)}translateOnAxis(e,t){return ct.copy(e).applyQuaternion(this.quaternion),this.position.add(ct.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rn,e)}translateY(e){return this.translateOnAxis(an,e)}translateZ(e){return this.translateOnAxis(on,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ut.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dt.copy(e):dt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ut.lookAt(en,dt,this.up):ut.lookAt(dt,en,this.up),this.quaternion.setFromRotationMatrix(ut),r&&(ut.extractRotation(r.matrixWorld),lt.setFromRotationMatrix(ut),this.quaternion.premultiply(lt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?l(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null):l(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return u(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){u(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return u(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),er}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){u(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),er=e}};n.DEFAULT_UP=/*@__PURE__*/ new y(0,1,0);const nr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},rr={h:0,s:0,l:0},ir={h:0,s:0,l:0};function ar(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var j=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,E.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=E.workingColorSpace){return this.r=e,this.g=t,this.b=n,E.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=E.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=m(t,0,1),n=m(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ar(i,r,e+1/3),this.g=ar(i,r,e),this.b=ar(i,r,e-1/3)}return E.colorSpaceToWorking(this,r),this}setStyle(e,t=tr){function n(t){t!==void 0&&parseFloat(t)<1&&c(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:c(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);c(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tr){let n=nr[e.toLowerCase()];return n===void 0?c(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=D(e.r),this.g=D(e.g),this.b=D(e.b),this}copyLinearToSRGB(e){return this.r=O(e.r),this.g=O(e.g),this.b=O(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tr){return E.workingToColorSpace(M.copy(this),e),Math.round(m(M.r*255,0,255))*65536+Math.round(m(M.g*255,0,255))*256+Math.round(m(M.b*255,0,255))}getHexString(e=tr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=E.workingColorSpace){E.workingToColorSpace(M.copy(this),t);let n=M.r,r=M.g,i=M.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=E.workingColorSpace){return E.workingToColorSpace(M.copy(this),t),e.r=M.r,e.g=M.g,e.b=M.b,e}getStyle(e=tr){E.workingToColorSpace(M.copy(this),e);let t=M.r,n=M.g,r=M.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(ir),rr.s===0&&(rr.h=ir.h),ir.s===0&&(ir.h=rr.h);let n=h(rr.h,ir.h,t),r=h(rr.s,ir.s,t),i=h(rr.l,ir.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const M=/*@__PURE__*/ new j;j.NAMES=nr;var or=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cr):cr.fromBufferAttribute(r,t),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ii),ai.subVectors(this.max,ii),ur.subVectors(e.a,ii),dr.subVectors(e.b,ii),ei.subVectors(e.c,ii),!li(ci,ur,dr,ei,ai)))return!1;ti.subVectors(dr,ur),ni.subVectors(ei,dr),ri.subVectors(ur,ei);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-ri.z,ri.y,ti.z,0,-ti.x,ni.z,0,-ni.x,ri.z,0,-ri.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-ri.y,ri.x,0];return li(t,ur,dr,ei,ai)?(oi.crossVectors(ti,ni),t=[oi.x,oi.y,oi.z],li(t,ur,dr,ei,ai)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};const sr=[/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y,/*@__PURE__*/ new y],cr=/*@__PURE__*/ new y,lr=/*@__PURE__*/ new or,ur=/*@__PURE__*/ new y,dr=/*@__PURE__*/ new y,ei=/*@__PURE__*/ new y,ti=/*@__PURE__*/ new y,ni=/*@__PURE__*/ new y,ri=/*@__PURE__*/ new y,ii=/*@__PURE__*/ new y,ai=/*@__PURE__*/ new y,oi=/*@__PURE__*/ new y,si=/*@__PURE__*/ new y,ci=[1,0,0,0,1,0,0,0,1];function li(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){si.fromArray(e,a);let o=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),s=t.dot(si),c=n.dot(si),l=r.dot(si);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}const N=/*@__PURE__*/ new y,ui=/*@__PURE__*/ new _;let di=0;var ea=class extends d{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e===void 0?void 0:g(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)N.fromBufferAttribute(this,t),N.applyMatrix3(e),this.setXYZ(t,N.x,N.y,N.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)N.fromBufferAttribute(this,t),N.applyMatrix4(e),this.setXYZ(t,N.x,N.y,N.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)N.fromBufferAttribute(this,t),N.applyNormalMatrix(e),this.setXYZ(t,N.x,N.y,N.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)N.fromBufferAttribute(this,t),N.transformDirection(e),this.setXYZ(t,N.x,N.y,N.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=g(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=g(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ta=class extends ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},na=class extends ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ra=class extends ea{constructor(e,t,n){super(new Float32Array(e),t,n)}};const ia=/*@__PURE__*/ new or,aa=/*@__PURE__*/ new y,oa=/*@__PURE__*/ new y;var sa=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ia.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(aa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(oa)),this.expandByPoint(aa.copy(e.center).sub(oa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let ca=0;const la=/*@__PURE__*/ new ce,ua=/*@__PURE__*/ new n,da=/*@__PURE__*/ new y,P=/*@__PURE__*/ new or,eo=/*@__PURE__*/ new or,to=/*@__PURE__*/ new y,no=/*@__PURE__*/ new y,ro=/*@__PURE__*/ new y;var io=class e extends d{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=p(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?na:ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new S().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return la.makeRotationFromQuaternion(e),this.applyMatrix4(la),this}rotateX(e){return la.makeRotationX(e),this.applyMatrix4(la),this}rotateY(e){return la.makeRotationY(e),this.applyMatrix4(la),this}rotateZ(e){return la.makeRotationZ(e),this.applyMatrix4(la),this}translate(e,t,n){return la.makeTranslation(e,t,n),this.applyMatrix4(la),this}scale(e,t,n){return la.makeScale(e,t,n),this.applyMatrix4(la),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ra(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&c(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)l(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];P.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,P.min),ro.addVectors(this.boundingBox.max,P.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(P.min),this.boundingBox.expandByPoint(P.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&l(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)l(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new y,1/0);else if(e){let n=this.boundingSphere.center;if(P.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];eo.setFromBufferAttribute(n),this.morphTargetsRelative?(no.addVectors(P.min,eo.min),ro.addVectors(P.max,eo.max),P.expandByPoint(no),P.expandByPoint(ro)):(P.expandByPoint(eo.min),P.expandByPoint(eo.max))}P.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)to.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(to));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)to.fromBufferAttribute(a,t),o&&(da.fromBufferAttribute(e,t),to.add(da)),r=Math.max(r,n.distanceToSquared(to))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&l(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){l(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new y,s[e]=new y;let u=new y,d=new y,f=new y,p=new _,m=new _,h=new _,g=new y,v=new y;function b(e,t,r){c[e]=c[t]=c[r]=1,u.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),v.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(v),s[t].add(v),s[r].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let t=0,n=x.length;t<n;++t){let n=x[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)b(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let S=new y,C=new y,w=new y,T=new y;function E(e){w.fromBufferAttribute(r,e),T.copy(w);let t=o[e];S.copy(t),S.sub(w.multiplyScalar(w.dot(t))).normalize(),S.lengthSq()===0&&(Math.abs(T.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(T,S).normalize()),C.crossVectors(T,t);let n=C.dot(s[e])<0?-1:1;a.setXYZW(e,S.x,S.y,S.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&E(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new y,i=new y,a=new y,o=new y,s=new y,c=new y,l=new y,u=new y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)to.fromBufferAttribute(e,t),to.normalize(),e.setXYZ(t,to.x,to.y,to.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ea(a,r,i)}if(this.index===null)return c(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}};function ao(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(so(i))i.isRenderTargetTexture?(c(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(so(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=ao(e[n]);for(let e in r)t[e]=r[e]}return t}function so(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function co(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var uo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},es=class extends uo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ts=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ns=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rs=class extends uo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=os(n,t,g,y,r);i[p]=is(x,o,_,b,m)}return i}};function is(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function as(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function os(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=is(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=as(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ss=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lo(e.settings)&&(n.settings={inTangents:co(e.settings.inTangents,Array),outTangents:co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case se:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return c(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return se;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lo(this.settings)&&(cs(this.settings.inTangents,e),cs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lo(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(l(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(l(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){l(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){l(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){l(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ls(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ss.prototype.ValueTypeName=``,ss.prototype.TimeBufferType=Float32Array,ss.prototype.ValueBufferType=Float32Array,ss.prototype.DefaultInterpolation=2301;var us=class extends ss{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`bool`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=se,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`color`;var ec=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`number`;var tc=class extends uo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)v.slerpFlat(i,0,a,c-o,a,c,s);return i}},nc=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};nc.prototype.ValueTypeName=`quaternion`,nc.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends ss{constructor(e,t,n){super(e,t,n)}};rc.prototype.ValueTypeName=`string`,rc.prototype.ValueBufferType=Array,rc.prototype.DefaultInterpolation=se,rc.prototype.InterpolantFactoryMethodLinear=void 0,rc.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};ic.prototype.ValueTypeName=`vector`;const ac=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),oc=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),sc=[`material`,`materials`,`bones`,`map`],cc=[`__proto__`,`constructor`,`prototype`];var lc=class{constructor(e,t,n){let r=n||F.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},F=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ac,``)}static parseTrackName(e){let t=oc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){c(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cc.includes(r)||cc.includes(n.objectIndex)||cc.includes(i)||cc.includes(a)){l(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){l(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){l(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){l(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){l(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){l(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){l(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){l(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){l(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){l(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){l(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){l(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};F.Composite=lc,F.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},F.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},F.prototype.GetterByBindingType=[F.prototype._getValue_direct,F.prototype._getValue_array,F.prototype._getValue_arrayElement,F.prototype._getValue_toArray],F.prototype.SetterByBindingTypeAndVersioning=[[F.prototype._setValue_direct,F.prototype._setValue_direct_setNeedsUpdate,F.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[F.prototype._setValue_array,F.prototype._setValue_array_setNeedsUpdate,F.prototype._setValue_array_setMatrixWorldNeedsUpdate],[F.prototype._setValue_arrayElement,F.prototype._setValue_arrayElement_setNeedsUpdate,F.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[F.prototype._setValue_fromArray,F.prototype._setValue_fromArray_setNeedsUpdate,F.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?c(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
const uc={meshphysical_vert:`#define STANDARD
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
}`},I={common:{diffuse:{value:/*@__PURE__*/ new j(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new S},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new S},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new S}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new S},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new S}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new S}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new S},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new S},normalScale:{value:/*@__PURE__*/ new _(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new S},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new S}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new S}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new S}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new j(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new j(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new S},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new S}},sprite:{diffuse:{value:/*@__PURE__*/ new j(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new _(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new S},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new S},alphaTest:{value:0}}},dc={basic:{uniforms:/*@__PURE__*/ r([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:`#include <common>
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
}`,fragmentShader:`uniform vec3 diffuse;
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
}`},lambert:{uniforms:/*@__PURE__*/ r([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:/*@__PURE__*/ new j(0)},envMapIntensity:{value:1}}]),vertexShader:`#define LAMBERT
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
}`,fragmentShader:`#define LAMBERT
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
}`},phong:{uniforms:/*@__PURE__*/ r([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:/*@__PURE__*/ new j(0)},specular:{value:/*@__PURE__*/ new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:`#define PHONG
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
}`,fragmentShader:`#define PHONG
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
}`},standard:{uniforms:/*@__PURE__*/ r([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:/*@__PURE__*/ new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ r([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:/*@__PURE__*/ new j(0)}}]),vertexShader:`#define TOON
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
}`,fragmentShader:`#define TOON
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
}`},matcap:{uniforms:/*@__PURE__*/ r([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:`#define MATCAP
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
}`,fragmentShader:`#define MATCAP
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
}`},points:{uniforms:/*@__PURE__*/ r([I.points,I.fog]),vertexShader:`uniform float size;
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
}`,fragmentShader:`uniform vec3 diffuse;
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
}`},dashed:{uniforms:/*@__PURE__*/ r([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:`uniform float scale;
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
}`,fragmentShader:`uniform vec3 diffuse;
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
}`},depth:{uniforms:/*@__PURE__*/ r([I.common,I.displacementmap]),vertexShader:`#include <common>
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
}`,fragmentShader:`#if DEPTH_PACKING == 3200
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
}`},normal:{uniforms:/*@__PURE__*/ r([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:`#define NORMAL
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
}`,fragmentShader:`#define NORMAL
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
}`},sprite:{uniforms:/*@__PURE__*/ r([I.sprite,I.fog]),vertexShader:`uniform float rotation;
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
}`,fragmentShader:`uniform vec3 diffuse;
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
}`},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new S},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fragmentShader:`uniform sampler2D t2D;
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
}`},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new S}},vertexShader:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fragmentShader:`uniform float backgroundBlurriness;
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
}`},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fragmentShader:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fragmentShader:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`},distance:{uniforms:/*@__PURE__*/ r([I.common,I.displacementmap,{referencePosition:{value:/*@__PURE__*/ new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:`#define DISTANCE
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
}`,fragmentShader:`#define DISTANCE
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
}`},shadow:{uniforms:/*@__PURE__*/ r([I.lights,I.fog,{color:{value:/*@__PURE__*/ new j(0)},opacity:{value:1}}]),vertexShader:`#include <common>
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
}`,fragmentShader:`uniform vec3 color;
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
}`}};dc.physical={uniforms:/*@__PURE__*/ r([dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new S},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new S},clearcoatNormalScale:{value:/*@__PURE__*/ new _(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new S},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new S},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new S},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new S},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new S},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new S},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new S},transmissionSamplerSize:{value:/*@__PURE__*/ new _},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new S},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new j(0)},specularColor:{value:/*@__PURE__*/ new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new S},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new S},anisotropyVector:{value:/*@__PURE__*/ new _},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new S}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag},(/*@__PURE__*/ new S()).set(-1,0,0,0,1,0,0,0,1),(/*@__PURE__*/ new S()).set(-1,0,0,0,1,0,0,0,1),new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);const el=e=>[[0,e]],tl={old:{L:4.05,W:1.6,H:1.42,r:.3,fx:1.24,rx:-1.2,clr:.24,top:[[-2.02,.78],[-1.97,.9],[-1.3,.94],[.72,.93],[1.7,.87],[1.96,.84],[2.02,.74]],belt:el(.9),roof:[[-1.42,.92],[-1.066,1.36],[-.7,1.41],[.1,1.42],[.36,1.37],[.82,.92]],rs:.05,rr:.07,tum:.28,nose:.07,rear:.048,pil:[-.2],doors:[.74,-.2,-1],look:`old`},sedan:{L:4.55,W:1.78,H:1.45,r:.325,fx:1.38,rx:-1.3,clr:.19,top:[[-2.27,.66],[-2.24,.92],[-2.05,1],[-1.5,1.02],[.9,.96],[1.5,.89],[2,.77],[2.2,.64],[2.27,.5]],belt:[[-1.8,.98],[.9,.9]],roof:[[-1.86,1],[-1.2,1.33],[-.7,1.44],[-.1,1.45],[.3,1.38],[1.12,.94]],rs:.13,rr:.12,tum:.42,nose:.2,rear:.14,pil:[-.22],doors:[.86,-.22,-1.12],look:`modern`},verna:{L:4.25,W:1.68,H:1.47,r:.3,fx:1.28,rx:-1.18,clr:.2,top:[[-2.12,.68],[-2.08,.95],[-1.9,1],[-1.45,1.01],[.85,.96],[1.4,.92],[1.88,.8],[2.06,.66],[2.12,.5]],belt:[[-1.6,.95],[.9,.9]],roof:[[-1.62,.99],[-1.12,1.34],[-.75,1.46],[0,1.47],[.32,1.4],[1.05,.95]],rs:.12,rr:.11,tum:.36,nose:.18,rear:.12,pil:[-.2],doors:[.8,-.2,-1.02],look:`cheap`},lux:{L:4.95,W:1.87,H:1.46,r:.35,fx:1.6,rx:-1.36,clr:.17,top:[[-2.47,.66],[-2.44,.93],[-2.25,1.01],[-1.6,1.04],[.95,.97],[1.7,.92],[2.25,.81],[2.41,.68],[2.47,.5]],belt:[[-2,1],[.9,.92]],roof:[[-1.95,1.03],[-1.25,1.34],[-.75,1.45],[-.1,1.46],[.3,1.4],[1.18,.96]],rs:.14,rr:.13,tum:.46,nose:.18,rear:.15,pil:[-.28],doors:[.9,-.28,-1.22],look:`lux`},hatch:{L:3.75,W:1.68,H:1.49,r:.3,fx:1.18,rx:-1.22,clr:.19,top:[[-1.87,.7],[-1.85,.95],[-1.75,1],[.8,.95],[1.25,.9],[1.66,.76],[1.82,.62],[1.87,.48]],belt:[[-1.7,1],[.9,.9]],roof:[[-1.82,.99],[-1.6,1.36],[-1.35,1.44],[-.4,1.49],[.1,1.46],[.35,1.38],[1.08,.93]],rs:.13,rr:.12,tum:.36,nose:.2,rear:.12,pil:[-.2,-1.12],doors:[.8,-.2,-1.02],look:`cheap`},suv:{L:4.5,W:1.86,H:1.68,r:.37,fx:1.36,rx:-1.32,clr:.25,top:[[-2.25,.82],[-2.22,1.05],[-2.05,1.14],[.9,1.08],[1.5,1.03],[2,.93],[2.18,.8],[2.25,.6]],belt:[[-2,1.13],[.95,1.02]],roof:[[-2.16,1.14],[-1.88,1.5],[-1.6,1.62],[-.5,1.68],[.1,1.66],[.4,1.57],[1.15,1.07]],rs:.14,rr:.13,tum:.36,nose:.2,rear:.13,pil:[-.24,-1.2],doors:[.88,-.24,-1.12],look:`suv`},jeep:{L:4.85,W:1.95,H:1.93,r:.4,fx:1.42,rx:-1.42,clr:.32,top:[[-2.42,.9],[-2.4,1.18],[-2.3,1.22],[.95,1.2],[2.15,1.14],[2.34,1.08],[2.42,.85]],belt:el(1.17),roof:[[-2.36,1.2],[-2.26,1.8],[-2.1,1.9],[-.6,1.93],[.4,1.91],[.62,1.84],[1.08,1.2]],rs:.08,rr:.09,tum:.17,nose:.09,rear:.06,pil:[-.2,-1.2],doors:[.9,-.2,-1.18],look:`jeep`},micro:{L:4.95,W:1.84,H:2.24,r:.33,fx:1.45,rx:-1.35,clr:.22,top:[[-2.47,.95],[-2.45,1.06],[1.5,1.06],[2.1,1.02],[2.36,.88],[2.47,.6]],belt:el(1.05),roof:[[-2.46,1],[-2.4,2],[-2.2,2.18],[-1,2.24],[.6,2.22],[1.1,2.08],[1.42,1.85],[2.16,1.02]],rs:.06,rr:.16,tum:.1,nose:.16,rear:.05,pil:[.62,-.5,-1.45],doors:[1.55,.62,-.5],look:`micro`},suzuki:{L:3.35,W:1.48,H:1.84,r:.27,fx:1,rx:-.95,clr:.22,top:[[-1.67,.85],[-1.65,.95],[1.2,.95],[1.5,.9],[1.62,.78],[1.67,.5]],belt:el(.94),roof:[[-1.66,.92],[-1.62,1.66],[-1.5,1.8],[-.2,1.84],[.7,1.82],[1.115,1.7],[1.557,.92]],rs:.05,rr:.09,tum:.12,nose:.08,rear:.04,pil:[.42,-.5],doors:[1.12,.42,-.5],look:`van`},coaster:{L:6.9,W:2.08,H:2.62,r:.38,fx:2.05,rx:-1.95,clr:.3,top:[[-3.45,1.1],[-3.42,1.22],[3.1,1.22],[3.38,1.1],[3.45,.7]],belt:el(1.2),roof:[[-3.44,1.2],[-3.38,2.4],[-3.15,2.57],[0,2.62],[2.4,2.58],[2.75,2.4],[3.3,1.18]],rs:.05,rr:.16,tum:.08,nose:.14,rear:.06,pil:[2,1,0,-1,-2,-2.95],doors:[2.5,1.65],look:`coaster`},bus:{L:11,W:2.5,H:3.12,r:.5,fx:3,rx:-2.7,clr:.33,top:[[-5.5,1.1],[-5.47,1.3],[5.35,1.3],[5.47,1.15],[5.5,.8]],belt:el(1.28),roof:[[-5.49,1.25],[-5.45,2.9],[-5.25,3.08],[0,3.12],[5.1,3.09],[5.32,2.9],[5.46,1.2]],rs:.04,rr:.16,tum:.03,nose:.08,rear:.05,pil:[4.1,2.75,1.4,.05,-1.3,-2.65,-4,-4.95],doors:[4.95,4.1,.1,-1.2],look:`bus`},cab:{L:1.75,W:1.68,H:1.98,r:.32,fx:.05,rx:-9,clr:.3,top:[[-.87,1.02],[.45,1.04],[.72,.98],[.84,.82],[.87,.55]],belt:el(1.02),roof:[[-.86,1],[-.84,1.86],[-.7,1.96],[0,1.98],[.2,1.88],[.74,.98]],rs:.07,rr:.1,tum:.14,nose:.12,rear:.02,pil:[],doors:[.52,-.6],look:`cab`}},nl=[`old`,`sedan`,`hatch`,`suv`,`micro`,`suzuki`,`bus`,`pickup`,`tuktuk`,`moto`,`cart`,`taxi`,`taxiold`,`truck`,`verna`,`lux`,`jeep`,`coaster`,`school`,`van`,`ambulance`,`police`];Object.assign(tl,{taxi:{...tl.sedan,top:[[-2.275,.78],[-2.23,.964],[-2.11,1.006],[-1.62,.992],[.88,.95],[1.47,.9],[1.99,.8],[2.22,.69],[2.275,.56]],roof:[[-1.69,.983],[-1.108,1.354],[-.688,1.437],[-.063,1.45],[.34,1.386],[1.085,.94]],belt:[[-1.69,.946],[.98,.894]],tum:.352,rr:.1,rear:.11,nose:.155,rs:.112},taxiold:tl.old,school:tl.coaster,van:{...tl.micro,pil:[.62],doors:[1.58,.62,-.9]},ambulance:{...tl.micro,roof:[[-2.46,1.03],[-2.39,2.34],[-2.2,2.48],[.78,2.48],[1.18,2.3],[1.42,1.85],[2.16,1.02]],H:2.48},pickup:tl.cab,police:tl.cab,truck:{...tl.cab,L:2.27,W:2.38,H:2.78,clr:.46,r:.5,belt:el(1.54),top:[[-1.135,1.56],[.85,1.56],[1.1,1.44],[1.135,1.22]],roof:[[-1.13,1.53],[-1.1,2.63],[-.96,2.78],[.65,2.78],[.88,2.67],[1.11,1.5]],doors:[.87,-.83],tum:.06}});const rl=Object.fromEntries(nl.map(e=>{let t=tl[e];return[e,t?[t.L,t.W,t.H]:[]]}));Object.assign(rl,{taxi:[4.55,1.78,1.64],taxiold:[4.05,1.6,1.61],pickup:[4.9,1.75,2.05],police:[4.9,1.75,2.24],truck:[7.4,2.4,3.15],tuktuk:[2.65,1.3,1.78],moto:[2,.7,1.7],cart:[4.14,1.54,1.72],ambulance:[4.95,1.84,2.64],micro:[4.95,1.84,2.55]}),new y,new y(0,1,0),new j,new j,new j,new y,new y,new j,new j,new t(0,0,0,1),new y,`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`.replace(/float getShadow\( sampler2DShadow[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`float getShadow(sampler2DShadow tex, vec2 size, float strength, float bias, float radius, vec4 pos){
    if(strength < .001) return 1.;
    vec3 q=pos.xyz/pos.w;
    if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
    q.z+=bias;
    #if NUM_SUN_LIGHT_SHADOWS > 0
      vec2 stepUV=radius/size;
      float light=(texture(tex,q+vec3(stepUV*vec2(.68,.37),0.))+
                   texture(tex,q+vec3(stepUV*vec2(-.68,.37),0.))+
                   texture(tex,q-vec3(0.,.74*stepUV.y,0.)))/3.;
    #else
      float light=texture(tex,q);
      vec2 rim=abs(q.xy-.5);
      strength*=1.-smoothstep(.4,.5,max(rim.x,rim.y));
    #endif
    return mix(1.,light,strength);
  }
  `);const il=Math.PI/180,al=2*Math.PI,L=0xdec39a,R=0xffeac4,z=0xf3ead8,B=4936268,V=4732718,H=4285559,U=0xc39445,W=(e,t=1)=>e+t*16777216,G=W(0xffe2a0),K=W(9566447,2),q=W(R,3),ol=[];function sl(e,t){return ol.push([e,t])-1}const cl=/* @__PURE__ */ new Map;var ll=class{near;haze;p=[];c=[];l=[];idx=[];tx=0;ty=0;tz=0;cs=1;sn=0;constructor(e,t=.28){this.near=e,this.haze=t}at(e,t,n,r,i){let{tx:a,ty:o,tz:s,cs:c,sn:l}=this;this.tx+=c*e+l*n,this.ty+=t,this.tz+=c*n-l*e;let u=r*il;this.cs=c*Math.cos(u)-l*Math.sin(u),this.sn=l*Math.cos(u)+c*Math.sin(u),i(),this.tx=a,this.ty=o,this.tz=s,this.cs=c,this.sn=l}v(e,t,n){this.p.push(this.tx+e[0]*this.cs+e[2]*this.sn,this.ty+e[1],this.tz+e[2]*this.cs-e[0]*this.sn);let r=function(e){let t=cl.get(e);if(!t){let{r:n,g:r,b:i}=new j(e&0xffffff),a=e>>>24;t=[n,r,i,...a===1?[1.6,.77,.25]:a===2?[n*1.7,r*1.7,i*1.7]:a===3?[n*.52,r*.32,i*.14]:a===4?[.05,.58,.36]:a===5?[.55,.29,.095]:[0,0,0]],cl.set(e,t)}return t}(t);this.c.push(r[0]*n,r[1]*n,r[2]*n),this.l.push(r[3]*n,r[4]*n,r[5]*n,this.haze)}face(e,t,n,r,i,a=1){let o=this.p.length/3;this.v(t,e,a),this.v(n,e,a),this.v(r,e,1),this.idx.push(o,o+1,o+2),i&&(this.v(i,e,1),this.idx.push(o,o+2,o+3))}ring(e,t,n,r,i,a,o=0){let s=[];for(let c=0;c<a;c++){let l=o+c*al/a;s.push([e+Math.sin(l)*r,t,n+Math.cos(l)*i])}return s}join(e,t,n,r=1){for(let i=0;i<e.length;i++){let a=(i+1)%e.length;this.face(n,e[i],e[a],t[a],t[i],r)}}cap(e,t){for(let n=2;n<e.length;n++)this.face(t,e[0],e[n-1],e[n])}rect(e,t,n,r,i){let a=r/2,o=i/2;return[[e-a,t,n+o],[e+a,t,n+o],[e+a,t,n-o],[e-a,t,n-o]]}box(e,t,n,r,i,a,o,s=1){let c=this.rect(e,t,n,r,a),l=this.rect(e,t+i,n,r*s,a*s);this.join(c,l,o,i>3?.61:.81),this.cap(l,o),this.near&&t>.1&&this.cap(c.reverse(),o)}cyl(e,t,n,r,i,a,o=12,s=r,c=1){let l=this.ring(e,t,n,r,r*c,o),u=this.ring(e,t+i,n,s,s*c,o);this.join(l,u,a,i>3?.65:.86),this.cap(u,a),this.near&&t>.1&&this.cap(l.reverse(),a)}profile(e,t,n,r,i,a=1){let o;for(let s=0;s<i.length;s++){let[c,l]=i[s],u=this.ring(e,t+c,n,l,l*a,r);o&&this.join(o,u,i[s-1][2],.78),o=u}}dome(e,t,n,r,i,a,o=this.near?18:8,s=1){let c=this.ring(e,t,n,r,r*s,o),l=this.near?6:2;for(let u=1;u<=l;u++){let d=u*Math.PI*.5/l,f=this.ring(e,t+i*Math.sin(d),n,r*Math.cos(d),r*s*Math.cos(d),o);this.join(c,f,a,u===1?.64:.95),c=f}}ball(e,t,n,r,i,a,o,s=10){let c=this.ring(e,t-i,n,0,0,s);for(let l=1;l<=6;l++){let u=(l/6-.5)*Math.PI,d=this.ring(e,t+i*Math.sin(u),n,r*Math.cos(u),a*Math.cos(u),s);this.join(c,d,o,.9),c=d}}beam(e,t,n,r){let i=new y(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),a=new y(...Math.abs(i.y)>.97?[1,0,0]:[0,1,0]).cross(i).normalize().multiplyScalar(n*.5),o=i.clone().cross(a),s=e=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,n])=>[e[0]+t*a.x+n*o.x,e[1]+t*a.y+n*o.y,e[2]+t*a.z+n*o.z]);this.join(s(e),s(t),r)}panel(e,t,n,r,i,a){this.face(a,[e-r/2,t,n],[e+r/2,t,n],[e+r/2,t+i,n],[e-r/2,t+i,n])}plate(e,t,n,r,i,a,o=1390145){if(!this.near)return;this.panel(e,t,n,r,i,o);let s=this.l.length-16;for(let e=0;e<4;e++)this.l[s+4*e]=-1,this.l[s+4*e+1]=+(e===1||e===2),this.l[s+4*e+2]=(a+(e<2?.99:.01))/ol.length}arch(e,t,n,r,i,a,o=R,s=!1){let c=r/2,l=Math.min(i*.42,c*(s?1.52:1)),u=t+i-l,d=r*.09;this.panel(e,t,n,r,u-t,a);for(let r of[-1,1])this.panel(e+r*(c+d/2),t,n,d,u-t,o);let f=(t,r)=>{let i=Math.PI*(t/8-.5);return[e+(c+r)*Math.sin(i),u+(l+r)*Math.cos(i)*(s?1-.4*Math.abs(Math.sin(i)):1),n]},p=f(0,0),m=f(0,d);for(let t=1;t<=8;t++){let r=f(t,0),i=f(t,d);this.face(a,[e,u,n],r,p),this.face(o,p,r,i,m),p=r,m=i}}vault(e,t,n,r,i,a,o,s=r*.5){let c=this.near?10:3;for(let l=0;l<c;l++){let u=(i,o)=>[e-r*.5*Math.cos(i*Math.PI/c),t+s*Math.sin(i*Math.PI/c),n+o*a*.5],d=u(l,1),f=u(l+1,1),p=u(l+1,-1),m=u(l,-1);this.face(o,d,f,[f[0],t+i,f[2]],[d[0],t+i,d[2]],.82),this.face(o,p,m,[m[0],t+i,m[2]],[p[0],t+i,p[2]],.82),this.face(o,m,p,f,d)}this.cap(this.rect(e,t+i,n,r,a),o)}geometry(){let e=new io;return e.setAttribute(`position`,new ra(this.p,3)),e.setAttribute(`color`,new ra(this.c,3)),e.setAttribute(`lighting`,new ra(this.l,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function J(e,t,n,r,i,a,o,s,c,l,u=420){return{id:e,ar:t,en:n,lon:r,lat:i,yaw:a,clear:o,far:s,make:c,solid:l,range:u}}const Y=[-1,1];function ul(e,t,n,r,i=8){if(e.near){e.cyl(t,n,r,.09,i,B,6);for(let a=0;a<3;a++){let o=[2301733,z,0xc62329][a],s=n+i*(.73+.09*a),c=s+.09*i,l=[t,s,r],u=[t+.23*i,s-.24,r+.45],d=[t+.41*i,s-.34,r-.2];for(let[t,n]of[[l,u],[u,d]]){let r=[n[0],n[1]+c-s,n[2]],i=[t[0],t[1]+c-s,t[2]];e.face(o,t,n,r,i),e.face(o,n,t,i,r)}}}}function dl(e,t,n,r,i){if(!e.near)return;let a=(e,a)=>[t+Math.cos(e*Math.PI/12)*i*a,n+Math.sin(e*Math.PI/12)*i*a,r+.08];for(let o=0;o<24;o++)e.face(W(z,3),[t,n,r+.08],a(o,1),a(o+1,1)),e.face(U,a(o,1),a(o,1.13),a(o+1,1.13),a(o+1,1)),o%2==0&&e.panel(a(o,.86)[0],a(o,.86)[1]-i*.05,r+.11,i*.08,i*.12,B);e.beam([t,n,r+.14],[t+i*.64,n+i*.39,r+.14],i*.09,B),e.beam([t,n,r+.15],[t-i*.38,n+i*.26,r+.15],i*.1,B)}function eu(e,t,n,r,i){e.box(t,n,r,i*.12,i,i*.12,W(U)),e.box(t,n+i*.6,r,i*.68,i*.12,i*.12,W(U))}function X(e,t,n,r,i,a,o=R,s=!1){if(!e.near)return;let c=n/t;for(let n=0;n<t;n++){let l=(n+.5-t/2)*c;e.arch(l,r,i,c*.7,a,n%4==0?W(V,5):V,o,s),e.panel(l,r+a*.13,i+.03,c*.05,a*.57,B),e.panel(l,r+a*.55,i+.04,c*.7,.13,B)}for(let n=0;n<=t;n++){let s=(n-t/2)*c;e.box(s,r,i+.13,c*.13,a*.81,.58,o),e.box(s,r+a*.78,i+.17,c*.23,.37,.86,q)}}function Z(e,t,n,r,i,a,o,s=H){if(e.near)for(let c=0;c<t;c++)for(let l=0;l<o;l++){let o=(c+.5-t/2)*n/t,u=r+l*a;e.panel(o,u,i,n/t*.59,a*.65,(c*7+l*3+c*l)%13<3?W(s,5):s),e.panel(o,u+a*.65,i,n/t*.68,.18,L)}}function Q(e,t,n,r){e.at(0,0,n/2+.08,0,()=>r(t)),e.at(0,0,-n/2-.08,180,()=>r(t)),e.at(t/2+.08,0,0,90,()=>r(n)),e.at(-t/2-.08,0,0,-90,()=>r(n))}function tu(e,t,n,r,i,a,o=!1,s=L,c=!1){let l=o?6780791:U;if(!e.near)e.profile(t,n,r,5,[[0,a*1.24,s],[i*.61,a,s],[i*.66,a*1.45,q],[i*.68,a*.81,s],[i*.85,a*.7,l],[i,0]]);else{e.box(t,n,r,a*2.4,i*.28,a*2.4,s),e.profile(t,n,r,10,[[i*.25,a*1.22,s],[i*.46,a*1.08,s],[i*.49,a*1.6,q],[i*.5,a*1.62,s],[i*.51,a*1.62,V],[i*.51,a*.89,s],[i*.68,a*.89,s],[i*.71,a*1.39,q],[i*.72,a*1.4,s],[i*.73,a*1.4,V],[i*.73,a*.69,s],[i*.846,a*.69,l],[i*.85,a*.8,l],[i,0]]);for(let o=0;o<8;o++)e.at(t,n,r,o*45,()=>{e.panel(0,.53*i,.91*a,.35*a,.12*i,V),e.panel(0,.754*i,.71*a,.32*a,.065*i,W(V,4));for(let[t,n]of[[.51,1.51],[.73,1.31]])e.box(0,i*t,a*n,.15*a,i*.024,.13*a,R)});if(!o){e.cyl(t,n+i*.826,r,a*.78,i*.03,s,8,a*1.08);for(let o of c?Y:[0]){let s=t+o*.69*a;e.cyl(s,n+i*.85,r,a*.54,i*.04,V,8),e.ball(s,n+i*.893,r,a*.73,i*.04,a*.73,q,8),e.cyl(s,n+i*.915,r,a*.35,i*.085,W(U),6,.025)}}}}function nu(e,t,n,r,i,a,o=1,s=L,c=16){if(e.cyl(t,n,r,i,.43*i,s,e.near?c:8),e.dome(t,n+.43*i,r,i,i*o,a,e.near?c:8),e.near){e.cyl(t,n+.34*i,r,1.06*i,.09*i,q,c);for(let a=0;a<c;a++)e.at(t,n,r,a*360/c,()=>e.panel(0,i*.06,i*1.01,i*.13,i*.22,a%3==0?W(V,5):V));e.cyl(t,n+(.4+o)*i,r,.056*i,i*.34,W(U),6,.018*i),e.ball(t,n+(.61+o)*i,r,.07*i,.07*i,.07*i,U,6)}}function ru(e,t,n,r){if(e.near){e.cyl(t,0,n,.32,r,8610116,7,.2),e.cyl(t,r-.78,n,.3,.88,8148010,7,.51);for(let i=0;i<12;i++)e.at(t,r,n,i*137,()=>{let t=i%2==0,n=t?3.71:2.49,r=t?1:1.67,a=[6190638,4941863,7439153][i%3],o=[0,0,0],s=[0,r,n*.54],c=[.21,t?-1.36:.51,n];for(let t of Y){let i=[t*.54,r-.38,n*.51];e.face(a,o,i,s),e.face(a,s,i,c),e.face(a,s,i,o),e.face(a,c,i,s)}})}}const iu=0xc8a879,au=8229523;function ou(e,t,n,r,i=R){e.near&&(e.box(0,r-.55,0,t+.65,.55,n+.65,i),Q(e,t,n,t=>{let n=Math.floor(t/2.4);for(let a=0;a<n;a++)e.box((a+.5-n/2)*t/n,r,0,1.3,1.28,.73,i,.6)}))}function su(e,t,n,r,i,a){e.box(0,0,0,t,.4,n,R);for(let o of Y)e.box(o*(t-i)/2,0,0,i,r,n,a),e.box(0,0,o*(n-i)/2,t-i*2,r,i,a);e.near&&(Q(e,t-i*2,n-i*2,t=>e.at(0,0,-.1,180,()=>X(e,Math.floor(t/5),t,.3,.16,r*.8,R,!0))),Q(e,t,n,t=>{let n=Math.round(t/5),i=t/n;for(let n of[.28,.88,4.06,r-.77])e.panel(0,n,.05,t,n<.5?.6:.19,iu);for(let t=0;t<n;t++){let a=(t+.5-n/2)*i;e.panel(a,1.52,.05,2.11,2.24,L),e.panel(a,1.67,.06,1.78,1.97,V);for(let t=-2;t<=2;t++)e.panel(a+.32*t,1.68,.08,.081,1.96,B);e.panel(a,2.41,.1,1.82,.069,B),e.panel(a,5.14,.07,2.82,3.6,L);for(let n of Y){let r=a+.59*n,i=t%4==1?W(V,5):V;e.panel(r,5.4,.09,.91,2.24,i),e.face(i,[r-.455,7.64,.09],[r+.455,7.64,.09],[r,8.27,.09]),e.panel(r,5.4,.1,.085,2.24,B)}t%3==1&&e.box(a-i*.5,0,.07,.5,r,.54,L)}for(let n=1;n<t/2.3;n++)e.box(-t/2+n*2.3,r,-.42,1.2,1.34,.82,R,.64)}))}function cu(e){return t=>{let n=e?84:112,r=e?67:59,i=e?29:34,a=e?0xd5c19d:0xbd996d;t.at(e?0:-3,0,e?0:-3,0,()=>{t.box(0,0,0,n,i,r,a),ou(t,n,r,i),Q(t,n,r,e=>{if(!t.near)return;let n=Math.floor(e/6);Z(t,n,e,3,.04,6,4,V);for(let r=0;r<n;r++){let a=(r+.5-n/2)*e/n;t.arch(a,i-9,.05,2.9,6,V,L,!0),t.box(a-e/n/2,.3,.12,.94,i-1,1.3,L)}})});let o=e?19:47;t.box(o,0,0,34,i+4,34,a),nu(t,o,i+3,0,13,e?9734008:0xb19268,1.05,a);for(let n of Y)tu(t,e?35:52,i-9,n*(e?28:24),e?46:n===1?59:43,3.25,!1,a);if(t.near)for(let a of Y)t.at(-n*.32,0,a*r*.5+(e?0:-3),a===1?0:180,()=>{t.box(0,0,1,15,i+3,4,L),t.arch(0,0,3.1,10,i-1,V,R,!0),t.arch(0,0,3.2,5,11,B,L,!0);for(let e=0;e<10;e++)t.panel(0,12+e*1.15,3.24,8.5-e*.22,.35,iu)})}}function lu(e){return t=>{let n=e?iu:L;for(let r of Y){let i=(e?7.4:8.65)*r;if(t.box(i,0,-2,8.6,16,11,n),t.cyl(i,0,3,4.82,15.94,n,12),e&&tu(t,i,16,2,39,2.25,!1,L),t.near){for(let e=0;e<5;e++)t.at(i,0,3,e*32-64,()=>{t.panel(0,10,4.84,.49,2,V),t.box(0,16,4.4,1.42,1.2,.78,R,.74)});for(let e=0;e<9;e++)t.cyl(i,1.35+e*1.72,3,4.87,.13,L,12);t.cyl(i,14.5,3,4.94,.51,q,12)}}if(t.vault(0,6,0,9,10,11,n),t.near){X(t,3,8,11.7,5.58,3,R);for(let e=-2;e<=2;e++)t.box(e*1.78,16,5.1,1.22,1,.73,R)}}}function uu(e,t,n,r,i,a,o,s=R,c=!1){return l=>{l.box(0,0,0,e,n,t,s);let u=c?6:2;nu(l,0,n,0,r,o,c?.96:.86,s,20);for(let n=0;n<a;n++)tu(l,(n%2?1:-1)*(e/2-u),0,(n<2?1:-1)*(t/2-u),i,c?3.6:2.24,!1,s);if(c)for(let i of Y)for(let a of Y)l.dome(e*.29*i,n,t*.29*a,r*.39,r*.46,o,l.near?12:6);if(l.near){if(c)for(let n of Y){for(let r of Y)ru(l,n*(e*.5+6),r*(t*.5+6),11),ru(l,n*(e*.5-9),r*(t*.5+6),10);l.box(0,.06,n*(t*.5+3),e+5,.56,6.3,L);for(let r=0;r<3;r++)l.box(0,.15+r*.24,n*(t*.5+1),e*.29,.24,12-r*2,R)}if(c)for(let i of Y)for(let a=-1;a<=1;a++)l.dome(e*.18*a,n,t*.406*i,r*.21,r*.22,o,8),l.dome(e*.404*i,n,t*.18*a,r*.21,r*.22,o,8);l.box(0,n-.87,0,e+.72,.92,t+.72,s),Q(l,e,t,e=>{X(l,Math.floor((e-6)/6),e-6,.3,.12,n*.75,z,!0),l.box(0,0,.6,e*.25,n+2,3,s),l.arch(0,.12,2.16,e*.138,n*.91,V,q,!0),l.arch(0,.12,2.24,e*.078,n*.56,B,L,!0);for(let t=1;t<=4;t++)l.panel(0,n-1.6+t*.59,2.2,e*.25,.16,U)})}}}function du(e,t,n,r,i,a=R,o=iu){return s=>{s.box(0,0,0,e,n,t,a),s.box(e*.1,0,0,e*.4,n+2,t*1.08,a),nu(s,e*.1,n+2,0,r,o,.96,a),eu(s,e*.1,n+2+r*1.39,0,r*.35);for(let n of Y)s.at(-e*.42,0,n*t*.39,0,()=>{let n=Math.min(t*.23,e*.18);s.box(0,0,0,n,i,n,a),s.dome(0,i,0,n*.55,n*.67,o,s.near?12:6),eu(s,0,i+n*.67,0,n*.47),s.near&&(s.box(0,i-.5,0,n+.7,.52,n+.7,q),Q(s,n,n,()=>s.arch(0,i*.61,0,n*.52,i*.32,V,z)))});if(s.near){Q(s,e,t,e=>X(s,Math.max(3,Math.floor(e/5)),e-2,1,.08,n*.81,z));for(let r of Y)s.at(e*.1,0,r*t*.54,r*90-90,()=>{X(s,Math.max(3,Math.floor(e*.4/5)),e*.37,1,.16,n*.77,z),s.box(0,n+1,.14,e*.41,.64,.82,q),eu(s,0,n*.61,.78,n*.33)});if(i>40)for(let i of Y)s.dome(e*.18,n+2,t*.31*i,r*.32,r*.41,o,12),s.dome(-e*.12,n,t*.3*i,r*.3,r*.43,o,12);s.at(-e/2,0,0,-90,()=>{s.box(0,0,1,t*.5,n+2,4,L),s.arch(0,0,3.09,t*.34,n+.3,V,R),s.arch(0,0,3.18,t*.23,n*.53,B,q),eu(s,0,n+2,1,3.5)})}}}const ed=[J(`alyali`,`قلعة صلاح الدين ومسجد محمد علي`,`Citadel · Muhammad Ali Mosque`,31.259647,30.029051,-43,106,6700,function(e){e.box(0,0,0,153,25,113,iu,.89);for(let t of Y){e.box(0,0,t*53,146,29,5,L);for(let n of[-69,-23,24,69])if(e.cyl(n,0,t*54,7,31,iu,e.near?12:5,6.4),e.near){e.cyl(n,29,t*54,7.2,1.6,L,12);for(let r=0;r<12;r++)e.at(n,0,t*54,r*30,()=>e.box(0,30.6,6,1.77,1.8,1,R))}if(e.near)for(let n=-23;n<=23;n++)e.box(n*3,29,t*54,1.45,1.2,1,L),e.box(n*3,22,t*55.52,.49,2.8,.09,V)}e.at(0,25,0,0,()=>{e.box(20,0,0,54,21,54,L),e.box(-31,0,0,50,9,52,R),e.cyl(20,21,0,13,7,L,12),nu(e,20,28,0,11,au,.95,R);for(let t of Y){tu(e,-5,0,t*26,84,2.15,!0,R);for(let[n,r]of[[20+t*16,0],[20,t*16]])e.near?(e.cyl(n,20,r,10,4,L,14),e.dome(n,24,r,10,8,au,14)):e.dome(n,21,r,10,9,au,6);if(e.near){for(let n of Y)e.dome(20+n*18,21,t*18,6.2,6,au,10),e.cyl(20+n*24,17,t*24,2.3,12,R,8),e.cyl(20+n*24,29,t*24,2.65,6,au,8,.04);for(let n=0;n<6;n++)e.dome(-51+n*8,9,t*21,4,3.6,au,8);e.at(-31,0,26*t,t>0?0:180,()=>X(e,8,47,.5,.1,7.4,L,!0))}}e.near&&(e.at(20,0,0,0,()=>Q(e,54,54,t=>{X(e,7,t-3,.35,.04,12,R,!0),Z(e,10,t,15,.05,5,1,V)})),e.box(-54,9,0,6,12,6,B),e.dome(-54,21,0,3.4,4,au,10),e.at(-57,0,0,-90,()=>dl(e,0,17,.1,1.86)))})},52,720),J(`hassan`,`مسجد السلطان حسن`,`Sultan Hassan Mosque`,31.256289,30.032271,-46,53,3400,cu(!1),25),J(`rifai`,`مسجد الرفاعي`,`Al-Rifa'i Mosque`,31.257098,30.03284,-42,42,3200,cu(!0),30),J(`azharm`,`الجامع الأزهر`,`Al-Azhar Mosque`,31.262717,30.04576,-35,59,2900,e=>e.at(2,0,8.4,0,()=>function(e){su(e,117,84,10,17,R),e.box(38,0,0,41,13,84,L);for(let[t,n,r]of[[-54,31,49],[-47,8,56],[-54,-23,46],[46,-33,39],[14,34,41]])tu(e,t,9,n,r,2.23,!1,L,r===56);for(let t of[-29,28])nu(e,37,13,t,6,L,.95,R,10);if(e.near){for(let t=0;t<7;t++)e.box(21+t*5.5,13,0,4,1,78,0xb7a183);e.at(-59,0,0,-90,()=>{e.box(0,0,0,19,15,5,L),X(e,2,15,0,2.7,11,R,!0)})}}(e))),J(`hussein`,`مسجد الحسين`,`Al-Hussein Mosque`,31.263232,30.047844,68,43,2400,uu(95,49,15,10,65,2,7706758,L),23),J(`tulun`,`مسجد أحمد بن طولون`,`Mosque of Ibn Tulun`,31.249611,30.028659,-51,76,2100,function(e){if(su(e,131,113,12,21,0xbb8c64),e.box(0,0,0,16,11,16,L),nu(e,0,11,0,7.1,9533537,1.18),e.near&&Q(e,16,16,()=>e.arch(0,.4,.1,10,9,V,R,!0)),e.box(-59,8,0,14,13,14,iu),e.cyl(-59,21,0,5.2,12,L,12,4),e.cyl(-59,33,0,2.9,5,R,8),e.dome(-59,38,0,3,3,iu),e.near)for(let t=0;t<64;t++)e.at(-59,16+t*.28,0,t*15,()=>e.box(0,0,6.5-t*.032,1.9,1.47,2.38,q))}),J(`fath`,`مسجد الفتح`,`Al-Fath Mosque`,31.246056,30.059846,42,32,5100,uu(47,41,22,12,130,1,0xc9b999),19),J(`zuweila`,`باب زويلة`,`Bab Zuweila`,31.257848,30.042816,-23,12,1700,lu(!0)),J(`futuh`,`باب الفتوح`,`Bab al-Futuh`,31.263383,30.055472,140,13,1150,lu(!1)),J(`khan`,`خان الخليلي`,`Khan el-Khalili`,31.261014,30.047772,-19,32,850,function(e){for(let t of Y)e.at(0,0,t*9,t===1?180:0,()=>{if(e.box(0,0,0,61,12,11,0xa37b55),e.near)for(let t of Y)e.at(t*30.55,0,0,t*90,()=>{X(e,2,10,.3,.05,4.9,L,!0),Z(e,3,10,6,.12,5,1,V)});if(e.near)for(let t=-5;t<=5;t++){let n=t*5.36;e.arch(n,0,5.62,4,4.5,V,L,!0),e.box(n,5.3,5.8,4.5,4.6,1.58,6043685);for(let t=-4;t<=4;t++)e.panel(n+t*.46,5.64,6.61,.19,3.96,0xb07844);let r=[0xc04a2d,0xc69947,3434077,8465191][(t+5)%4];e.face(r,[n-2.6,3.35,7.9],[n+2.6,3.35,7.9],[n+2.6,4.77,5.6],[n-2.6,4.77,5.6]),e.box(n,3.06,7.87,5.2,.32,.12,r),e.box(n,0,6.2,3.72,1,1.07,r);for(let t=-1;t<2;t++)e.cyl(n+t*1.16,1,6.21,.47,.66,[U,0xac4827,L][t+1],6,.09);e.profile(n,1.84,7.48,6,[[0,.02,U],[.3,.38,G],[.99,.28,U],[1.36,0]])}})}),J(`hanging`,`الكنيسة المعلقة`,`Hanging Church`,31.229997,30.005321,-35,32,1400,du(61,31,11,7.1,21,z,z)),J(`george`,`كنيسة مار جرجس`,`St George Rotunda`,31.230007,30.006391,8,16,1800,e=>{if(e.cyl(0,0,0,14,18,L,e.near?24:12),nu(e,0,18,0,11,8096652,.94,R),eu(e,0,33,0,3.5),e.near)for(let t=0;t<18;t++)e.at(0,0,0,t*20,()=>e.arch(0,3,14.05,3,11,V,R))},13),J(`cathedral`,`الكاتدرائية المرقسية`,`St Mark's Cathedral`,31.275455,30.072333,-1,47,2900,du(93,35,21,16,52,0xd4bd9b,0xb59771)),J(`basilica`,`البازيليك`,`Heliopolis Basilica`,31.325219,30.093639,37,23,1900,du(43,28,13,11,20,L,0xc4aa78),13)];function td(e,t,n,r=!1){return i=>{let a=i.near?Math.ceil(t*.94):6;for(let o=0;o<a;o++){let s=t*o/a,c=o/a,l=e*(1-c*(r?.965:.983)),u=l-e*(r?.965:.983)/a,d=n&&c>.766?0xe3d4b7:r&&o<14?0xa7846c:[0xc7a571,0xd2b281,0xcbab76,0xd8b57d,0xcba576][(o*7+o*o)%5],f=i.rect(0,s,0,l,l),p=i.rect(0,s+t/a,0,u,u);if(!i.near||n&&c>.766)i.join(f,p,d);else{let e=i.rect(0,s+t/a,0,l-.29,l-.29);i.join(f,e,d,.74),i.join(e,p,0xe0c08b)}o===a-1&&i.cap(p,d)}if(i.near){for(let t=0;t<46;t++){let n=(t/46-.5)*e;i.box(n,.06,e*.5+.41,e/47,1.4+Math.sin(t*7)*.72,2.25,L,.81)}!n&&!r&&i.at(7,16,-e*.444,180,()=>{i.box(0,0,0,4.3,3,2,V);for(let e of Y)i.beam([0,5,1.2],[e*4.4,.84,1.6],1.48,L)})}}}const nd=sl(`المتحف المصري الكبير`,`Grand Egyptian Museum`),rd=sl(`محطة مصر`,`Misr Station`),id=sl(`المتحف المصري`,`Egyptian Museum`),ad=sl(`قصر عابدين`,`Abdeen Palace`),od=sl(`استاد القاهرة`,`Cairo Stadium`);function sd(e,t){let n=t?62:36,r=t?42:-24;for(let i of Y){let a=i*(t?48:29);e.box(a,.013,r,n,.14,t?23:14,0xc5b69e),e.box(a,.153,r,n,.015,1.35,0xa79278);for(let i=-2;i<=2;i++){let o=a+i*n/5.4;if(e.box(o,.153,r,.32,.022,t?23:14,0xd8ccb5),i%2==0)e.box(o,.18,r,n*.132,.47,3.4,L),e.box(o,.65,r,n*.126,.57,2.85,6648637),ru(e,o,r,7.7+(i+2)*.39);else{e.cyl(o,.18,r,.13,5.04,B,6,.074),e.box(o,5.22,r,1.8,.092,.14,B);for(let t of Y)e.ball(o+t*.83,5.5,r,.22,.29,.22,G,5);e.box(o,.17,r+1.38,3.62,.45,.61,0x998575)}}}}const cd=[J(`tower`,`برج القاهرة`,`Cairo Tower`,31.224313,30.04603,0,33,7900,function(e){e.cyl(0,0,0,13,5,0xb38c70,16,11);let t=e=>6+3.65*((e-91)/91)**2+Math.max(0,e-130)*.15;if(e.profile(0,0,0,e.near?20:10,[[5,8,6116172],[53,5.6,5328456],[94,4.8,4867648],[130,5.3,4802889],[150,9.6]]),e.near){for(let n=0;n<16;n++)for(let r of Y){let i=e=>{let i=5+e*5.65,a=al*(n+r*e*.5)/16;return[Math.sin(a)*t(i),i,Math.cos(a)*t(i)]};for(let t=0;t<26;t++)e.beam(i(t),i(t+1),t>=23?.78:.53,t>=20?q:t<6?W(R,4):R)}for(let t=0;t<20;t++)e.at(0,0,0,t*18,()=>{e.panel(0,.12,13.07,2.4,3.7,V),e.box(0,149,11,.34,10,.46,R),e.panel(0,151.3,11.11,1.14,2.55,t%3?G:H)})}else e.profile(0,0,0,9,[[5,9,R],[93,5.9,R],[130,6.7,q],[149,11]]);e.profile(0,0,0,e.near?32:12,[[147,10.4,q],[150,11.2,B],[154,11.2,q],[155,11.6,H],[158,11.5,q],[159,11.5,R],[161,8.1,H],[165,8.1,q],[166,8.6,R],[167,3.4,z],[173,3.2,B],[174,.74,R],[186,.32,W(0xf92521,2)],[187,0]])},12,900),J(`khufu`,`هرم خوفو`,`Great Pyramid`,31.134216,29.979171,0,132,14e3,td(230,139,!1),114,1250),J(`khafre`,`هرم خفرع`,`Pyramid of Khafre`,31.130737,29.97599,0,120,14e3,td(215,136,!0),106,1250),J(`menkaure`,`هرم منقرع`,`Pyramid of Menkaure`,31.128261,29.97251,0,62,12e3,td(104,65,!1,!0),51,900),J(`sphinx`,`أبو الهول`,`Great Sphinx`,31.137595,29.97528,0,30,2e3,function(e){let t=0xc69e72,n=0xb1875f;e.box(0,0,0,73,1.25,18,n,.95),e.cyl(-11,1,0,24,7.5,t,16,19,.32);for(let r of Y)e.cyl(-26,1,r*4,8.5,6,n,10,6,.52),e.box(23,1,r*5.8,24,3.1,4.3,t,.92),e.cyl(34,1,r*5.8,2.25,3,L,10,2.1);if(e.box(11,1,0,14,12,12,t,.71),e.box(11,11,0,7,8.6,12,n,.68),e.cyl(13.8,13,0,2.74,6.4,t,10,3.47,1.11),e.dome(12,19,0,4,1.55,t,8,1.19),e.near){for(let r of Y){e.ball(9,8,r*4.52,6.8,5.8,2.61,t),e.ball(-20,6,r*4,10,3.95,3.13,t),e.beam([11,18.6,4.3*r],[12,11,5.7*r],2.2,L);for(let t=0;t<8;t++)e.box(13.25,11.6+t*.92,r*(5.8-.18*t),.27,.21,2,n);for(let n=0;n<4;n++)e.ball(35.66,2.17,r*(4.28+n*.95),1,1.39,.55,t,7);e.ball(16.51,17.03,r*1.25,.46,.27,.79,7885366),e.ball(16.49,17.39,r*1.23,.56,.22,1.15,L)}e.ball(16.8,16.48,0,.57,.71,.48,n),e.ball(16.65,15.42,0,.26,.17,1.24,8148024),e.box(24,1,0,.82,3.67,3.32,0x99674f)}},9),J(`gem`,`المتحف المصري الكبير`,`Grand Egyptian Museum`,31.119089,29.99476,-63,160,4200,function(e){let t=0xdabe8d;e.box(111,0,22,308,31,126,t),e.box(-146,0,78,311,18,20,L),e.at(112,0,-62,10.8,()=>{e.box(0,0,0,319,30,25,H);for(let n=0;n<9;n++){let r=n*35-140;if(e.face(n%2?H:L,[r+17.5,0,-13],[r-17.5,0,-13],[r,34,-13]),e.near){for(let t of Y)e.beam([r,34,-13.7],[r+t*17.5,0,-13.7],1.35,q);for(let i=0;i<7;i++)for(let a=0;a<=i;a++){let o=r+(a-i/2)*5,s=(6-i)*4.8;e.face((n+i+a)%3==1?W(t,3):t,[o+2.32,s,-13.31],[o-2.32,s,-13.31],[o,s+4.53,-13.31])}}}e.box(0,31,0,326,3,35,R)});for(let t=0;t<6;t++)e.box(257-t*44,31,24,32,2+t*.32,117,z);e.near&&(e.at(112,0,-62,190.8,()=>{e.plate(0,30.1,17.6,46,3.65,nd,B),e.box(0,0,14,33,8,1.1,H);for(let t=-5;t<=5;t++)e.box(3*t,0,14.64,.24,8,.41,B);e.box(0,8,19,38,.68,12,R);for(let t=-3;t<=3;t++)e.box(t*6,7.54,19,.32,.48,12,B),t&&e.box(t*6,0,23,.42,7.6,.42,L)}),e.at(-12,0,-202,0,()=>{e.box(0,0,0,9,1,9,L);for(let t of Y)for(let n of Y)e.box(t*2.4,1,n*2.4,.69,4,.69,B);e.box(0,5,0,6,1.27,6,B),e.box(0,6,0,2.9,14,2.9,0xc28464,.67),e.box(0,20,0,1.93,1.4,1.93,U,.01)}))},void 0,840),J(`obelisk`,`مسلة ميدان التحرير`,`Tahrir Obelisk`,31.235762,30.04442,-14,21,1600,function(e){for(let t=0;t<4;t++)e.cyl(0,t*.34,0,15-t,.34,t%2?9928809:L,e.near?40:12);if(e.cyl(0,1.36,0,5.45,.66,8869696,12),e.box(0,2,0,4,3,4,9857875,.91),e.box(0,5,0,2.52,17.5,2.52,W(0xcb8b69,3),.62),e.box(0,22.5,0,1.57,1.67,1.57,W(U),.01),e.near){for(let t=0;t<24;t++)e.at(0,0,0,t*15,()=>{e.box(0,.56,13.92,.48,.38,.38,B),e.box(0,.96,13.92,.39,.12,.27,G)});for(let t=0;t<4;t++)e.at(0,0,0,t*90,()=>{for(let t of Y)e.beam([t*.89,5.15,1.27],[t*.52,22.39,.794],.051,9591363);e.panel(0,2.85,1.98,2.14,1.21,7358002)})}for(let t=0;t<4;t++)e.at(0,1.36,0,t*90,()=>{if(e.box(0,0,9,2.85,1.71,5.2,9663587,.92),e.box(0,1.71,9,2.11,1.3,4.2,L,.74),e.near){e.box(0,1.5,9,2.94,.28,5.22,q),e.ball(0,3.04,10.3,.89,1.03,.78,L);for(let t of Y)e.ball(t*.68,3.3,10.5,.33,.56,.53,0xb5966d),e.ball(t*.69,2.05,10.37,.35,.28,1.04,R);e.ball(0,2.87,10.93,.47,.5,.41,0xc1a078)}})},14),J(`museum`,`المتحف المصري`,`Egyptian Museum`,31.233597,30.047849,1,68,2100,function(e){let t=0xd9816c,n=0xf0cab0;e.box(0,0,-10,78,16,96,t),e.box(0,0,45,122,16,27,t),e.box(0,0,57,27,21,13,t),e.box(0,20.6,57,28,1,14,q),e.dome(0,16,33,12,7.2,0xaea595);for(let r of Y)if(e.box(r*52,0,48,18,17.3,31,t),e.box(r*52,17.3,48,19,.86,32,n),e.near){e.at(r*28.5,0,58.6,0,()=>{X(e,6,28,1,0,6.5,n),Z(e,6,28,9,.05,7,1,V)}),e.at(r*52,0,63.61,0,()=>{X(e,3,15,1,0,6.4,n),X(e,3,15,9,0,6.6,n)}),e.at(r*39.09,0,-11,r*90,()=>{Z(e,14,79,3,0,6,2,V)});for(let t of[43,60,13])e.box(t*r,0,61,1.65,17.6,6,n);for(let t=0;t<4;t++)e.cyl((7.56+t*1.51)*r,1,64,.55,15,n,8)}if(e.near){for(let t of[1,8,15.5])e.box(0,t,51,123,.63,17.8,n);e.arch(0,0,64.06,12,18.64,4336936,q);for(let t=-4;t<=4;t++)e.panel(t*1.19,.3,64.16,.11,12,8409927);for(let t=0;t<11;t++){let n=t*Math.PI/10;e.beam([0,12.55,64.18],[5.83*Math.cos(n),12.55+5.83*Math.sin(n),64.18],.17,U)}e.box(0,17,64,1,2.5,.62,R),ul(e,0,21.4,61,7),e.plate(0,19.02,63.61,16.4,1.42,id,8406328);for(let r of Y){let i=r*12;e.box(i,0,108,5.6,3.6,4.8,t),e.box(i,3.55,108,6.4,.41,5.6,n),e.arch(i,.85,110.48,2.4,2.2,H,n),e.dome(i,3.96,108,1.96,1.18,9342075,8),e.box(6*r,0,108,6.4,.36,.44,n);for(let t=0;t<15;t++)e.box(r*(3.1+t*.42),.36,108,.08,1.87,.1,B);e.box(6*r,2.2,108,6.4,.12,.18,B)}e.cyl(0,.03,82,12,.42,n,24,12,.48),e.cyl(0,.46,82,11.1,.18,5540485,24,11.1,.44);for(let t of Y){for(let r=0;r<5;r++){let i=t*(17.1+r*5.48);e.box(i,8.54,58.85,.55,7,.72,n),e.box(i,14.66,59,1.41,.57,.97,R)}for(let n=0;n<4;n++){let r=t*(17+n*12);ru(e,r,94+n%2*2,8+n%3),e.cyl(r,0,94+n%2*2,1.83,.58,L,10),e.box(r,.11,108,1.26,2.78,1.26,0xc09774),e.box(r,2.89,108,1.54,.4,1.54,q),e.ball(r,3.6,108,.36,.41,.36,G,8)}for(let n=0;n<3;n++){let r=t*(23+n*12);for(let t=0;t<23;t++)e.box(r-5.5+t*.5,0,108,.077,2.33,.09,B);e.box(r,.65,108,12,.12,.11,B),e.box(r,2,108,12,.12,.11,B)}e.box(t*34,.04,83,36,.37,9,7440199);for(let n=0;n<6;n++)e.cyl(t*(20+n*5),.41,83,1.4,1.29,6583859,8,.86)}for(let t=0;t<4;t++)e.box(0,.1+t*.14,64.78,24-t,.15,6-t,L)}},37,560),J(`mogamma`,`مجمع التحرير`,`Mogamma`,31.234968,30.042854,-13,55,2400,function(e){e.near&&sd(e,!1);for(let t=-6;t<=6;t++){let n=t*.073,r=Math.sin(n)*138,i=3+138*(1-Math.cos(n));e.at(r,0,i,-n*180/Math.PI,()=>{if(e.box(0,0,0,10.8,48,22,0xcfb996),e.box(0,47.2,0,11,.86,23.1,R),e.near)for(let t of Y)e.at(0,0,t*11.1,t>0?0:180,()=>{Z(e,4,9.6,5,.04,3.41,12,4474694);for(let t of[-2.53,2.53])e.panel(t,.38,.07,3.26,3.37,3359043),e.panel(t,.38,.08,.15,3.37,B),e.panel(t,2.88,.09,3.3,.1,B);e.box(0,0,.14,.68,47,.72,L),e.box(0,4.2,.19,10.73,.6,1.24,R)})})}e.box(0,0,0,21,53,25,L),e.near&&e.at(0,0,-12.62,180,()=>{for(let t=-3;t<=3;t++)e.panel(t*2.74,8,0,1.5,40,5262915),e.box(t*2.74,0,.37,.81,7,.91,z);e.box(0,7,1,23,.93,4,q),ul(e,0,53,0)})},10),J(`ramsesst`,`محطة مصر`,`Ramses Station`,31.246931,30.063232,27,64,2300,function(e){e.box(0,0,0,187,16,45,0xdfbd8c);for(let t of[-83,-41,0,41,83]){let n=t===0?26:20;if(e.box(t,0,0,19,n,49,L),e.box(t,n-.8,0,20,.82,50,R),e.near){e.arch(t,.35,24.66,t===0?12:10,n-7,V,q,!0);for(let n=-3;n<=3;n++)e.panel(t+n*1.21,1,24.74,.63,7,n%2?W(H,5):H),e.panel(t+n*1.21,8.6,24.77,.73,2,W(H,5));for(let r of Y)e.box(t+r*8.6,0,24.6,1.34,n+1,1.41,R),e.cyl(t+r*8.6,n,24.6,1.24,2.7,U,6,.01);for(let r=-3;r<=3;r++)e.box(t+r*2.35,n,24,1.33,1.65,.89,R,.25)}}if(e.near){for(let t of Y)for(let n of[20.5,62])e.at(t*n,0,22.62,0,()=>{X(e,5,21,.3,0,9.5,R,!0),Z(e,6,21,10.78,.04,5,1,V)});sd(e,!0),dl(e,0,22.26,24.76,2.24),e.plate(0,11.32,25.1,14,1.82,rd);for(let t of Y){let n=t*20.5;e.box(n,5.8,26,21,.31,8,5663075),e.box(n,5.64,30,21,.54,.22,U);for(let t=-2;t<=2;t++){let r=n+t*4.18;e.box(r,0,28,.27,5.8,.27,B),e.beam([r,4.22,28],[r,5.76,30],.18,B),e.box(r,5.43,26,.19,.17,6.4,G)}}ul(e,0,26,21)}},22),J(`opera`,`دار الأوبرا`,`Cairo Opera House`,31.224019,30.042581,34,55,2200,function(e){e.box(0,0,0,126,12,38,z),e.box(6,0,0,71,16,87,z),e.box(0,12,0,42,13,40,R),e.dome(0,25,0,14,10,z);for(let t of Y){for(let n=-2;n<=2;n++)e.dome(6+n*12,16,35*t,4.6,4.3,z,e.near?12:6);e.near&&(e.at(6,0,t*43.6,t>0?0:180,()=>X(e,9,64,.6,0,12,L,!0)),e.at(t*63.15,0,0,t*90,()=>X(e,5,33,0,0,10,L,!0)))}},33),J(`abdeen`,`قصر عابدين`,`Abdeen Palace`,31.246778,30.042415,61,84,2300,function(e){e.box(0,0,9,291,16,41,0xe3c6a2);for(let t of[-124,-63,0,63,124])e.box(t,0,7,32,21,49,R),e.box(t,20.5,7,34,1.22,51,q),e.near&&e.at(t,0,-17.61,180,()=>{X(e,5,29,.4,.06,8,L),X(e,5,29,10,.06,8,L),e.box(0,9,.4,35,.94,2.08,z)});if(e.near){e.at(0,0,-11.7,180,()=>{Z(e,53,284,3,.04,6.4,2,V),e.box(0,8.54,.22,288,.44,.85,L);for(let t=-26;t<=26;t++){let n=t*284/53;for(let t of[3,9.4])e.panel(n,t,.09,.16,4.1,B),e.panel(n,t+2.73,.1,3.22,.11,B),e.box(n,t-.38,.21,3.85,.26,.77,z)}}),e.box(0,0,-41,25,13,49,0xe3c6a2),e.at(0,0,-65.6,180,()=>X(e,5,24,0,.08,11,z)),ul(e,0,21.6,-12,11),e.at(0,0,-66,180,()=>{e.plate(0,11.33,0,14,1.46,ad,6572851);for(let t of Y)e.box(t*11,0,0,1.48,13.68,1.55,L),e.box(t*11,13.6,0,1.9,.49,1.94,z),e.ball(t*11,14.49,0,.53,.68,.53,U,6)}),e.at(0,0,29.62,0,()=>Z(e,48,286,2.8,0,6.25,2,V));for(let t of[-124,-63,0,63,124])e.at(t,0,31.62,0,()=>{Z(e,6,30,3,0,6.3,2,H),e.box(0,16.3,0,32,.61,1.02,L)});for(let t of Y)e.at(145.61*t,0,9,t*90,()=>Z(e,7,38,3,0,6.4,2,V))}},void 0,650),J(`stadium`,`استاد القاهرة`,`Cairo International Stadium`,31.312208,30.069056,-68,124,3800,function(e){let t=(t,n,r)=>e.ring(0,t,0,n,r,e.near?64:28),n=t(24,130,106);e.join(t(0,115,93),n,L,.54),e.join(n,t(24,125,101),R),e.join(t(24,125,101),t(1,88,61),0xa5604d),e.cap(t(.3,87,60),0xb06b55),e.box(0,.32,0,108,.13,70,5537347);for(let t of Y)for(let n of Y)e.at(93*t,0,79*n,Math.atan2(-t,-n)*180/Math.PI,()=>{if(e.cyl(0,0,0,1.9,57,z,6,.78),e.box(0,51,0,19,9,2,B),e.near)for(let t=0;t<4;t++)for(let n=-4;n<=4;n++)e.panel(n*2,52+t*1.95,1.12,1.68,1.58,W(z,2))});if(e.near){for(let t=0;t<64;t++)e.at(0,0,0,0,()=>{let n=t*al/64,r=(t+.82)*al/64,i=(e,t)=>[Math.sin(e)*(88+37*t),1.5+23*t,Math.cos(e)*(61+40*t)];for(let a=0;a<12;a++){let o=a/12,s=(a+.87)/12;e.face(a%5==0?z:t%2?4549766:5800091,i(r,o),i(n,o),i(n,s),i(r,s))}e.beam([115*Math.sin(n),0,93*Math.cos(n)],[130*Math.sin(n),24,106*Math.cos(n)],2.1,R)});for(let t of Y)e.box(0,24,t*91,119,1.3,27,z);for(let t=0;t<16;t++){let n=t*al/16;e.at(Math.sin(n)*117,0,Math.cos(n)*95,Math.atan2(95*Math.sin(n),117*Math.cos(n))/Math.PI*180,()=>{e.box(0,0,0,15,6.45,5,B);for(let t=-3;t<=3;t++)e.panel(t*2,.14,2.54,1.61,4.42,V);e.box(0,6.4,1,17,.57,6,R),e.plate(0,4.82,2.55,12,1.36,od)})}}},93,720),J(`unknown`,`نصب الجندي المجهول`,`Unknown Soldier Memorial`,31.31381,30.06537,-60,26,2400,function(e){for(let t=0;t<6;t++)e.box(0,t*.27,0,45-t*1.4,.27,45-t*1.4,L);e.box(0,1.62,0,5,2.5,5,B);for(let t=0;t<4;t++)e.at(0,0,0,t*90,()=>{for(let t of Y){let n=[17*t,1.62,17],r=[9*t,1.62,17],i=[0,31,0];if(e.face(q,n,r,i),e.face(L,r,n,i),e.beam(r,i,1.15,L),e.near)for(let n=0;n<17;n++){let r=(n+1)/20;e.beam([(1-r)*10*t,r*29.38+1.62,17*(1-r)+.08],[(1-r)*16*t,r*29.38+1.62,17*(1-r)+.08],.13,9926998)}}})},16),J(`baron`,`قصر البارون`,`Baron Empain Palace`,31.330261,30.086651,33,20,2200,function(e){let t=0xab5f44,n=0xd88a61;if(e.box(0,0,0,29,4,21,t),e.near){for(let t of Y){for(let n=0;n<5;n++){let r=17+n*10;e.cyl(t*12,0,r,2.1,.3,L,8),e.cyl(t*12,.29,r,1.79,1.16,6452285,8,1.42),n%2==0&&ru(e,t*25,r,8+n*.5)}e.box(t*28,.08,30,15,.22,45,8426318)}for(let t=0;t<10;t++)e.box(0,.4*t,16-t*.53,12,.4,1.2,L)}e.box(0,4,0,25,14,18,n),e.box(0,17,0,28,1,21,t),e.near&&Q(e,25,18,r=>{for(let i=0;i<2;i++)X(e,Math.round(r/4),r-1,4+i*6.56,0,5.9,t,!0),e.box(0,3.8+i*6.56,.3,r+1,.53,2.1,n);for(let t=1;t<r/2;t++)e.box(t*2-r/2,18,.2,1.2,1.6,.9,n,.19)});for(let r of Y)for(let i of Y){let a=r===-1&&i===1,o=r*9,s=i*6,c=a?4.7:2.57;e.box(o,13,s,c*1.67,9,c*1.67,t);let l=a?7:3;for(let r=0;r<l;r++){let i=c*(1-r*.115),a=22+r*2.57;if(e.cyl(o,a,s,i,2.58,t,8,i*.79),e.near){e.cyl(o,a,s,i*1.11,.49,W(n,3),8);for(let t=0;t<8;t++)e.at(o,a,s,t*45,()=>e.box(0,.14,i*.93,i*.36,2.2,.64,n,.27))}}e.cyl(o,22+l*2.57,s,c*.38,3,W(n,3),8,.04)}},10),J(`korba`,`بواكي الكوربة`,`Korba Arcades`,31.322043,30.089657,31,32,1400,function(e){let t=0xe8c797;e.box(0,0,-3,82,19,16,t),e.box(0,6,7,82,13,7,t);for(let n of[-32,0,32])e.box(n,6,8,13,16,6,t),e.dome(n,22,8,3.1,3.28,9595217,8);if(e.near){for(let t=0;t<13;t++){let n=(t-6)*6.18;e.box(n-3.1,0,10,.97,6,1.1,R),e.vault(n,3.3,10,5.26,2.86,1.1,R,2.4),e.arch(n,.2,5.1,4,4.6,W(H,3),L)}e.box(40,0,10,1,6,1,R);for(let t of[7,13])e.at(0,t,11.13,0,()=>X(e,24,79,0,0,4.9,R,!0)),e.box(0,t-.3,11,82,.56,2.55,q)}}),J(`cu`,`جامعة القاهرة`,`Cairo University`,31.208643,30.02731,9,49,2300,function(e){e.box(0,0,0,81,16,49,R),nu(e,0,16,0,21,0xb38751,.76,L,24),e.at(41,0,0,90,()=>{e.box(0,14,0,38,3,14,R),e.box(0,0,0,39,1.46,15,L);for(let t=0;t<8;t++)e.cyl((t-3.5)*4.5,1,5,1,13,z,e.near?10:5,.83)}),e.near&&Q(e,81,49,t=>X(e,Math.floor(t/6),t-4,2,.03,11,L))},24),J(`cuclock`,`ساعة الجامعة`,`University Clock`,31.208974,30.027983,9,9,1700,e=>{e.box(0,0,0,9,37,9,L),e.box(0,36,0,10,.91,10,R),e.box(0,37,0,10,5,10,0xa97948,.08),e.near&&Q(e,9,9,()=>{dl(e,0,31,0,3);for(let t=-1;t<=1;t++)e.panel(t*2,3,.1,.98,23,V)})},4),J(`panorama`,`بانوراما أكتوبر`,`October War Panorama`,31.306994,30.073872,-67,29,1700,e=>{if(e.cyl(0,0,0,22,18,L,24),e.cyl(0,17,0,23,2.7,0x994433,24),e.dome(0,19.7,0,21,5.4,R),e.near)for(let t=0;t<36;t++)e.at(0,0,0,t*10,()=>{e.panel(0,2,22.14,1.28,13,H),e.box(1.81,0,22,1.23,17,.78,q)})},21),J(`talaat`,`تمثال طلعت حرب`,`Talaat Harb Statue`,31.238494,30.04761,28,7,760,e=>{if(e.cyl(0,0,0,4.45,.56,L,16),e.box(0,.56,0,2.68,4.17,2.68,8415316,.76),e.box(0,4.73,0,2.4,.3,2.4,L),e.box(0,5,0,1,2.77,.76,B,.82),e.cyl(0,6.6,0,.56,1.09,B,8,.66,.67),e.near){e.ball(0,8,0,.32,.43,.36,B);for(let t of Y)e.beam([t*.52,7.6,0],[t*.61,6.34,.27],.26,B)}e.cyl(0,8.29,0,.32,.37,5387054,8,.27)},4.38)],$=0xaabac1,ld=3241095,ud=2638939,dd=0xb75f43,ef=[sl(`الرحاب`,`Al Rehab`),sl(`مدينتي`,`Madinaty`),sl(`الشروق`,`El Shorouk`)],tf=sl(`مطار القاهرة`,`Cairo Airport`),nf=sl(`الجامعة الأمريكية`,`AUC New Cairo`),rf=sl(`سوق الرحاب`,`Rehab Souk`);function af(e,t,n){return r=>{for(let e of[-34,0,34])r.box(e,0,0,2.5,9.4,3.1,$),r.box(e,8.4,0,2.4,2.3,5,z,2.5);r.box(0,10.6,0,e-6,2,t,$),r.box(0,12.6,0,e-7,6.1,t-1,ud),r.box(0,18.7,0,e,1,t+1,z);for(let i of Y){r.box(0,13,i*(t/2-.3),e-3,.8,1,W(ld,2)),r.box(0,17.3,i*(t/2-.3),e-3,.73,1,z);for(let n of[-e*.43,e*.43])r.box(n,10.5,t*.46*i,5,9,2,z);r.near&&r.at(0,0,i*t/2,i===1?0:180,()=>{for(let t=0;t<24;t++){let n=(t-11.5)*e/25;r.panel(n,13.8,-.38,e/26,3.5,t%5?H:W(H,5)),r.box(n,13,.21,.25,6,.53,$),r.box(n,11,.08,1.6,.26,.32,G)}r.plate(0,14,.92,24,3,n),r.box(0,10.8,.31,e-2,.22,.37,K);for(let t=-2;t<=2;t++)r.beam([t*e/5.3,11,0],[t*e/5.3+3.5,19.8,0],.76,z)})}if(r.near){for(let n=0;n<10;n++){let i=n*e/10-e/2;r.beam([i,19.9,-t*.51],[i,22,0],.56,z),r.beam([i,22,0],[i,19.9,t*.51],.56,z)}for(let n of Y)r.beam([-e/2,19.7,n*t*.49],[e/2,19.7,n*t*.49],.41,z);r.box(0,20,0,e,.58,t*.54,$);for(let n of Y){r.box(n*(e/2-2),12.8,0,2,5,t*.73,ud);for(let t of Y)r.box(n*(e/2-1),12.5,t*4.6,6,.55,1.2,$),r.box(n*(e/2-1),16.6,t*4.6,1,.48,5.3,G)}}}}function of(e){if(e.cyl(0,0,0,3.7,31,R,12,3),e.profile(0,0,0,e.near?24:10,[[26,3.1,L],[32,12,z],[35,12,W(ld,2)],[36,12,R],[39,11,z],[41,2,z],[41.1,0]]),e.near){e.cyl(0,40,0,.23,3.6,B,6),e.cyl(0,43.55,0,.32,.55,W(0xe83936,2),6);for(let t=0;t<12;t++)e.at(0,0,0,t*30,()=>{e.beam([0,.1,5.35],[0,31.2,8],.93,z),e.beam([0,14,6.55],[3.98,24,6.33],.41,L),e.box(0,38,11.68,.13,2,.14,$)});for(let t=1;t<=3;t++)e.cyl(0,t*8,0,5.38+t*.76,.62,L,12)}}function sf(e,t,n,r){return i=>{let a=[R,0xc88d6a,z,0xdcb582][r],o=[ld,dd,ud,U][r];if(i.box(0,0,0,e,n,t,a),i.box(0,n-.91,0,e+1.2,1,t+1.2,o),i.box(0,0,0,e*.24,n+2.4,t+2,H),!i.near)return;let s=[9453618,3234405,0xd0a53b,6582868,9589059,3555419];Q(i,e,t,t=>{let a=Math.min(36,Math.floor(t/7)),c=t/a;for(let l=0;l<a;l++){let u=(l+.5-a/2)*c,d=t===e&&Math.abs(u)<t*.12?1.24:.1;i.panel(u,.25,d,c*.9,n*.47,l%3==1?W(ud,5):H),i.panel(u,n*.64,d,c*.87,n*.22,s[(l+r)%6]),i.box(u,n*.45,d+.53,c*.95,.44,1.48,o),i.panel(u,n*.68,d+.03,c*.46,.36,l%2?K:G),i.box(u+c*.47,.24,d,.32,n-.38,.5,z)}});for(let r of Y){i.box(0,n*.56,t*.5*r,e*.27,.96,10,z),i.box(0,n*.56,t*.5*r+4.99*r,e*.265,.32,.12,G);for(let a of Y)i.cyl(e*.119*a,0,(t*.5+4)*r,.48,n*.58,R,8)}}}function cf(e,t,n,r){return i=>{let a=[0xd7ab78,0xcd8864,0xded6c1,0xdab893][r];i.box(0,0,0,e,n,t,a),i.box(0,0,0,e*.25,n+3,t+6,L);for(let o of Y)i.box(e*.43*o,0,0,e*.14,n+1,t+3,a),i.near&&i.at(0,0,t/2*o,o>0?0:180,()=>{X(i,Math.floor(e/6),e-2,.35,.11,n*.63,R,r===0),Z(i,Math.floor(e/4),e,n*.71,.11,n*.35,1,ud),i.arch(0,.12,3.18,e*.13,n+.5,V,q,r===0);for(let t of Y)i.box(e*.096*t,.5,3.21,.5,n+1,.62,R);i.box(0,n+2,3.14,e*.26,.49,1.09,R);for(let t of Y)i.at(t*.43*e,0,1.59,0,()=>{Z(i,3,e*.139,2,0,n*.4,2,V),i.box(0,n,.09,e*.144,.63,1.23,q)})});if(i.near){i.box(0,n-.39,0,e+.61,.57,t+1,R);for(let r of Y)i.at(r*e/2,0,0,90*r,()=>Z(i,Math.round(t/4),t-2,1.6,.15,3.84,Math.floor(n/4),V));for(let r=-2;r<=2;r++)i.box(r*e*.14,n+.12,0,e*.09,1.63,t*.48,L);ul(i,e*.13,n,0)}}}function lf(e,t,n,r){return i=>{let a=[ud,ld,5734539,6446947][r],o=[z,0xd6b792,$,0xc68262][r];i.box(0,0,0,e,n,t,a),i.box(0,n-.9,0,e+1,1.14,t+1,o),i.box(-e*.31,0,0,e*.21,n+1.81,t+.9,o),i.near&&Q(i,e,t,e=>{let t=Math.round(n/4),s=n/t;for(let n=1;n<t;n++)i.box(0,s*n,0,e,.59,1,o),n%3==1&&i.panel(0,s*n+.6,.02,e,.21,r%2?G:K);let c=Math.round(e/3);for(let o=0;o<c;o++){let l=(o+.5-c/2)*e/c;i.box(l,0,.12,.21,n,.45,r%2?$:B);for(let n=0;n<t;n++)(o*7+n*11+r)%9<2&&i.panel(l+e/c*.5,n*s+1,.1,e/c-.36,s-1.4,W(a,5))}i.box(0,3.7,.77,e*.41,.66,3.25,o)})}}function uf(e,t){return n=>{let r=[0xd8bc8a,0xdcaa74,z][t];for(let i of Y)n.at(i*(e*.5+2.9),0,0,0,()=>{if(n.box(0,0,0,5.5,12,8,r,.84),n.box(0,11.6,0,6.6,.9,9,R),t===1&&e>70&&n.near)for(let e of Y){n.box(0,.01,e*16,5.2,.27,21,7901510);for(let t=0;t<3;t++)ru(n,0,e*(8+t*9),8.9+t%2)}if(t===1&&n.cyl(0,12.5,0,3.1,5,7441284,8,.06),n.near){for(let e of Y)n.at(0,0,e*4,e===1?0:180,()=>{n.arch(0,.9,.12,3.42,8,ud,q,!0),n.panel(0,1,.22,.49,5.6,K)});ul(n,0,12.5,-2)}});if(t===1?n.vault(0,7,0,e,6.6,6,r,5.34):n.box(0,7,0,e,3,7,r),n.box(0,t===1?13.5:10,0,e+5,.66,8,t===2?ld:L),n.near)for(let r of Y){let i=t===1?13.1:8;n.box(0,i,3.57*r,e,.24,.28,G),n.at(0,0,4.18*r,r>0?0:180,()=>{if(n.box(0,i-.99,0,23.6,3.1,.98,R),n.plate(0,i-.81,.54,23.2,2.76,ef[t],t===1?6569513:2115155),t===1)for(let e of Y)for(let t=0;t<5;t++){let r=(13+t*3.1)*e;n.box(r,i-.42,-.78,.36,1.32,.56,q)}});for(let t=-2;t<=2;t++)n.box(t*e/6,i+.38,r*3.6,e*.09,.67,.2,W(U,3))}}}const df=[J(`airport`,`مطار القاهرة الدولي`,`Cairo Airport · Terminal 3`,31.396811,30.111093,15,106,3500,function(e){e.box(0,0,0,166,18,171,$),e.box(0,0,-77,163,18,17,H);for(let t=0;t<6;t++)e.dome(-67.5+t*27,18,0,13.65,6,z,e.near?16:6,6.6);if(e.near){e.box(0,8,-86,177,1.12,12,z),e.at(0,0,-86.31,180,()=>e.plate(0,12,.1,42,5.21,tf));for(let t=-13;t<=13;t++){let n=t*6;e.box(n,0,-85.64,.77,18,1.34,z),e.box(n,10,-85.71,5.22,.64,.47,K),e.beam([n,0,-88],[n+3,8,-90],.62,$)}for(let t of Y)e.box(t*51,4,101,3.9,3.6,39,z),e.box(t*51,0,118,4,7,4,$);e.at(22,2,121,6,()=>{e.ball(0,2,0,19,2.3,2.26,z,14),e.box(-4,2,0,5,.46,33,$),e.beam([-14,3,0],[-18,10,0],1.93,ld);for(let t of Y){e.ball(0,1.36,t*7,3,1.28,1.27,ud,10);for(let n=-7;n<=7;n++)e.box(n*1.56,2.32,2*t,.62,.46,.46,H)}})}},void 0,680),J(`atc`,`برج المراقبة`,`Airport Control Tower`,31.406519,30.11506,0,13,4600,function(e){if(e.cyl(0,0,0,8,91,z,12,5.2),e.profile(0,0,0,e.near?24:12,[[86,5.6,$],[92,12,R],[94,12,ud],[98,13.2,q],[99,13.5,z],[101,3,$],[110,.11]]),e.near)for(let t=0;t<16;t++)e.at(0,0,0,t*22.5,()=>{e.beam([0,94,12],[0,98,13.2],.44,z),e.box(0,92,12,.57,.55,.62,W(0xe84322,2))})},7),J(`stars`,`مول النجوم`,`Nasr City Star Mall`,31.345657,30.073415,-3,136,3e3,function(e){sf(273,85,26,3)(e);for(let[t,n,r]of[[-100,-64,49],[0,0,30],[93,-61,59],[96,42,46]])if(e.box(t,0,n,42,r,42,L),e.box(t,r,n,41,19,41,ld,.01),e.near){for(let i of Y)for(let a of Y)e.beam([t+20.5*i,r,n+20.5*a],[t,r+19,n],.62,q);e.at(t,0,n,0,()=>Q(e,42,42,t=>Z(e,9,t,23,.07,3.34,Math.floor((r-23)/3.34),ud)))}},void 0,580),J(`auc`,`الجامعة الأمريكية بالقاهرة`,`American University in Cairo`,31.500179,30.019875,46,43,1900,function(e){cf(87,57,14,0)(e);for(let t of Y)e.at(0,0,31.75*t,t>0?0:180,()=>e.plate(0,13.2,0,21,2.64,nf,7490355));for(let t of Y)e.at(43*t,0,0,t*90,()=>{for(let t=-5;t<=5;t++)e.box(t*4.8,2,.86,1.45,13,2.32,0xb78053);if(e.near)for(let t=0;t<4;t++)for(let n=-5;n<=5;n++)e.panel(n*4.8,t*2.55+3.7,2.12,.54,1.54,V)});e.box(-23,14,2,19,5,18,L),e.box(-23,19,2,22,.87,21,R);for(let t=-4;t<=4;t++)e.box(-23+t*2,15,11,.67,3,1,8738624)},27),J(`cfc`,`مول المهرجان`,`Festival Mall`,31.407912,30.028238,77,152,3100,function(e){if(e.at(-108,0,14,0,()=>sf(255,126,21,0)(e)),e.at(63,0,5,0,()=>sf(85,91,19,1)(e)),e.at(159,0,47,-31,()=>sf(109,64,19,2)(e)),e.cyl(-55,0,82,31,25,H,16),e.dome(-55,25,82,31,12,ld),e.near){e.cyl(-55,19,82,31.6,.67,K,24);for(let t=0;t<16;t++)e.at(-55,0,82,t*22.5,()=>e.box(0,0,30.8,1.2,25,1.6,z));e.box(-122,0,77,9,37,8,dd);for(let t=0;t<4;t++)e.box(-122,19+t*4,81.1,6.6,1.8,.3,[G,K,R,z][t])}},void 0,640),J(`plaza90`,`بلازا التسعين`,`Ninety Plaza`,31.482717,30.024915,0,96,1700,sf(392,31,14,0),void 0,520),J(`point90`,`مول التسعين`,`South 90 Mall`,31.494795,30.020235,49,72,1700,sf(138,68,18,1)),J(`fount`,`مول التسعين الشمالي`,`North 90 Mall`,31.485462,30.034493,89,24,1100,sf(65,15,14,2)),J(`police`,`مسجد الشرطة`,`Police Mosque`,31.423112,30.030129,0,46,2600,uu(74,66,17,14,51,4,0xb9a87c,z)),J(`hamd`,`مسجد الحمد`,`Al-Hamd Mosque`,31.423465,30.002844,-42,33,2100,uu(61,29,13,10,44,2,0xcda868)),J(`sharbatly`,`مسجد فاطمة الشربتلي`,`Fatma El Sharbatly Mosque`,31.445154,30.005125,88,21,1900,uu(23,22,11,7,39,2,0xb0976a,z)),J(`mustafa`,`مسجد المصطفى`,`Al-Mustafa Mosque`,31.456671,30.0058,-48,38,2100,uu(78,48,18,13,51,2,9478799)),J(`mercurius`,`كنيسة أبي سيفين والأنبا مقار`,`St Mercurius and St Macarius`,31.448796,30.066484,-12,33,1900,du(77,35,14,11,32,0xd4a779,z)),J(`rehabmary`,`كنيسة العذراء بالرحاب`,`St Mary · Rehab`,31.476335,30.065248,0,36,1900,du(64,32,15,11,36,R,0x9b7456)),J(`rehabmosque`,`مسجد عمر بن الخطاب`,`Omar Ibn El Khattab Mosque`,31.509897,30.059074,-48,37,1700,uu(53,45,13,11,42,2,0x9cbaac)),J(`rehabmarket`,`سوق الرحاب`,`Rehab Souk`,31.491389,30.057332,0,17,900,e=>{if(sf(22,20,7,1)(e),e.near)for(let t of Y)e.at(0,0,t*11.6,t>0?0:180,()=>{e.plate(0,5,.1,14,1.81,rf,8991523);for(let t=-4;t<=4;t++){let n=t*2.15;e.box(n,.1,1,1.82,.8,1.44,8868410);for(let t=-1;t<=1;t++)e.cyl(n+t*.58,.94,1,.35,.54,[0xcf5932,0xeea93b,5343306][t+1],6,.12);e.box(n,3.73,1,2.12,.37,2.1,t%2?z:dd)}})}),J(`rehabmall`,`مول الرحاب الأول`,`Rehab Mall 1`,31.495768,30.058975,44,34,1400,sf(54,48,12,3)),J(`rehabwest`,`بوابة الرحاب ١٢`,`Rehab Gate 12`,31.475405,30.063646,-79,34,980,uf(52,0)),J(`rehabnorth`,`بوابة الرحاب الشمالية`,`North Rehab Gate`,31.5146,30.07239,-18,14,980,uf(45,0)),J(`mad1`,`بوابة مدينتي ١`,`Madinaty Gate 1`,31.612643,30.10072,34,69,1600,uf(78,1)),J(`mad2`,`بوابة مدينتي ٢`,`Madinaty Gate 2`,31.632165,30.108488,3,43,1300,uf(52,1)),J(`openair`,`مول مدينتي المفتوح`,`Madinaty Open Air Mall`,31.628888,30.106784,13,91,1900,e=>{for(let t of Y)e.at(0,0,39*t,0,()=>sf(165,29,11,2)(e));if(e.box(-72,0,0,21,13,83,R),e.near)for(let t=-3;t<=3;t++)e.cyl(t*19,0,0,.38,10,$,8),e.cyl(t*19,8,0,1.4,3,z,8,10)}),J(`shorouk`,`بوابة الشروق ٢`,`Shorouk Gate 2`,31.625328,30.18455,9,20,1500,uf(58,2)),J(`shorouksouth`,`مدخل الشروق · طريق السويس`,`Shorouk · Suez Road Entrance`,31.620335,30.116,14,53,1420,uf(75,2)),J(`bue`,`الجامعة البريطانية في مصر`,`British University in Egypt`,31.611074,30.119017,11,39,1800,cf(78,41,17,1)),J(`ufe`,`الجامعة الفرنسية في مصر`,`French University in Egypt`,31.606732,30.150489,-84,40,1700,cf(68,38,16,2)),J(`banafseg`,`خزان البنفسج`,`Banafseg Water Tower`,31.46836,30.051899,0,11,1800,of,5),J(`iconic`,`البرج الأيقوني`,`Iconic Tower`,31.693847,30.012738,25,47,14500,function(e){let t=4486283,n=e=>37-14*e+7*Math.sin(e*Math.PI),r=e.near?28:14,i=t=>e.ring(0,350*t,0,n(t),n(t)*.9,r),a=e.near?77:7;for(let n=0;n<a;n++){let o=i(n/a),s=i((n+1)/a);if(e.near){let c=i((n+.79)/a);for(let i=0;i<r;i++){let a=(i+1)%r;e.face((i*7+n*19)%17<3?W(t,5):t,o[i],o[a],c[a],c[i])}e.join(c,s,n%14==0?K:$)}else e.join(o,s,t)}let o=i(1),s=e.ring(0,0,0,19,16,r);for(let e=0;e<r;e++)s[e][1]=358+36*(Math.abs(s[e][0])/19)**2;if(e.join(o,s,ld),e.cap(s,ud),e.cyl(0,0,0,44,14,$,16,42),e.near)for(let t=0;t<r;t++){let i=(t+1)%r;if(e.beam(s[t],s[i],1.3,K),t%3!=1){for(let i=0;i<8;i++){let a=e=>{let i=t*2*Math.PI/r;return[Math.sin(i)*(n(e)+.65),350*e,Math.cos(i)*(n(e)*.9+.65)]};e.beam(a(i/8),a((i+1)/8),1.35,t%7==0?K:z)}e.beam(o[t],s[t],1.45,z)}}},37,1400),J(`aleem`,`مسجد الفتاح العليم`,`Al-Fattah Al-Aleem Mosque`,31.60236,30.01961,44,57,5500,uu(76,68,18,16.5,95,4,z,z,!0),34,740),J(`misr`,`مسجد مصر الكبير`,`Grand Misr Mosque`,31.754807,30.001584,44,93,5900,uu(126,110,31,29,140,2,0xc69650,z,!0),55,820),J(`nativity`,`كاتدرائية ميلاد المسيح`,`Nativity Cathedral`,31.720427,29.981201,-1,68,4800,du(132,58,22,22,54,0xe4bd8a,0xc2955b),26,730),J(`parliament`,`مجلس النواب`,`House of Representatives`,31.759273,30.013528,-88,103,3300,function(e){e.cyl(0,0,0,58,34,L,20),nu(e,0,34,0,28,0xb89967,.81,R,24);for(let t of Y)e.at(62*t,0,38,32*t,()=>{e.box(0,0,0,60,25,55,R),e.box(0,24,0,62,2,57,L),e.near&&Q(e,60,55,t=>Z(e,11,t,2,.1,4.14,5,V))});if(e.box(0,0,55,67,28,29,R),e.near){for(let t=-5;t<=5;t++)e.cyl(5.52*t,0,71,1.26,26,z,10,1.02);e.box(0,26,68,67,3,13,q),ul(e,0,29,69,15)}},52,670)];for(let[e,t,n,r,i,a,o]of[[31.321839,30.063482,-63,103,23,`هشام بركات`,`Hesham Barakat`],[31.324755,30.053746,-82,100,26,`جامعة الأزهر`,`Al-Azhar University`],[31.33091,30.04379,7,95,21,`الحي السابع`,`7th District`],[31.346394,30.045482,7,97,20,`المشير أحمد إسماعيل`,`Ahmed Ismail`],[31.355506,30.039216,85,112,29,`جيهان السادات`,`Jehan Sadat`],[31.383336,30.019205,-16,106,24,`المشير طنطاوي`,`Moushir Tantawi`],[31.408988,30.016247,0,99,23,`أول التسعين`,`El Tesaeen`],[31.433886,30.016273,0,104,22,`المستشفى الجوي`,`Air Force Hospital`],[31.459874,30.025489,0,118,25,`النرجس`,`El Narges`],[31.490673,30.025352,0,110,28,`الجامعة الأمريكية`,`American University`],[31.519565,30.013243,-43,108,28,`اللوتس`,`Lotus`],[31.533151,30.027012,-1,105,26,`النافورة`,`Al Nafoura`],[31.560579,30.026877,-1,148,22,`الربوة`,`El Rabwa`],[31.598825,30.024715,66,116,29,`الفتاح العليم`,`Al-Fattah Al-Aleem`],[31.630989,30.016952,-11,114,27,`الحي السكني الأول`,`R1`],[31.663353,30.018276,8,99,24,`الحي السكني الثاني`,`R2`],[31.689158,30.01729,-22,98,27,`حي المال والأعمال`,`Business District`],[31.72557,30.008054,0,99,20,`مدينة الفنون والثقافة`,`Arts and Culture City`],[31.744831,30.007984,0,101,25,`الحي الحكومي`,`Government District`],[31.750108,29.995285,-48,105,27,`مسجد مصر`,`Misr Mosque`],[31.770068,30.005975,38,124,25,`مدينة العدالة`,`Justice City`]])df.push(J(`mono-`+Math.round(e*1e5),`مونوريل `+a,o+` Monorail`,e,t,n,21,1150,af(r,i,sl(a,o)),void 0,340));const ep=[];function tp(e,t,n,r,i,a,o=1050){ep.push(J(`east`+ep.length,``,e,t,n,r,i,o,a,void 0,o>2500?670:320))}for(let[e,t,n]of[[31.601465,30.018799,-46],[31.603261,30.020374,-43]])tp(`Al-Fattah side pavilions`,e,t,n,32,e=>{if(e.box(0,0,0,43,8,28,z),e.box(0,8,0,44,.76,29,R),e.near){Q(e,43,28,t=>X(e,Math.round(t/6),t-1,.32,.06,6.7,L,!0));for(let t=-2;t<=2;t++)e.dome(t*7.6,8.76,0,3.7,3.4,R,10)}});for(let[e,t]of[[31.622796,30.16189],[31.470397,30.026753],[31.496439,30.041988],[31.412992,30.020366]])tp(`Water tower`,e,t,0,21,of,1780);tp(`Campus administration`,31.499133,30.021062,-90,40,cf(94,32,13,0)),tp(`Campus arts court`,31.497894,30.022251,-44,40,cf(73,51,12,0)),tp(`Campus north buildings`,31.497275,30.022862,90,21,cf(33,27,11,0)),tp(`Campus library`,31.610101,30.118969,11,26,cf(47,31,14,1));for(let e of[31.49182,31.492228])tp(`Rehab market stalls`,e,30.057317,0,15,sf(21,19,7,3));for(let[e,t,n,r,i]of[[31.41203,30.017577,44,70,0],[31.413165,30.017535,44,66,0],[31.416936,30.01697,36,37,0],[31.418356,30.017057,35,36,0],[31.419033,30.017033,34,32,0],[31.419643,30.016979,34,33,0],[31.420268,30.017041,24,45,0],[31.420838,30.017029,32,43,0],[31.421427,30.016972,23,34,0],[31.464509,30.026134,26,35,0],[31.464885,30.026151,23,40,0],[31.466669,30.028538,52,34,-33],[31.467525,30.02635,30,51,0],[31.478708,30.027181,54,22,1],[31.479583,30.027493,37,26,0],[31.455851,30.029991,56,18,89]])tp(`Ninetieth Street offices`,e,t,i,r*.46,lf(n,r,21+ep.length%4*3,ep.length%4));for(let[e,t,n,r,i,a]of[[31.694205,30.014784,83,33,-19,190],[31.69567,30.014267,74,33,-19,171],[31.697332,30.013704,58,32,72,146],[31.698301,30.013399,58,32,72,158],[31.692119,30.009902,46,43,-19,172],[31.693821,30.009994,45,42,72,190],[31.695669,30.009795,46,44,-21,164],[31.697119,30.009758,46,43,72,177]])tp(`CBD tower`,e,t,i,38,lf(n,r,a,ep.length%3),6050);for(let[e,t]of[[31.745802,30.011567],[31.741489,30.011584],[31.747698,30.011548],[31.745907,30.015613],[31.741441,30.015591],[31.747643,30.015555],[31.752101,30.018307]])tp(`Government ministries`,e,t,0,52,cf(96,63,31,3),1800);function np(e){let t=W(5465431,3),n=W(4213049,3);if(e.box(0,0,0,5.6,.7,2.53,9728862),e.box(0,.7,0,4.9,2.9,2.06,0xbb9479,.9),e.box(0,3.6,0,5.2,.46,2.36,L),!e.near)e.box(0,4,0,3.83,1.6,1.33,t),e.box(1.5,5.42,0,1.15,1.26,1.11,n);else{e.box(0,3.44,0,5,.16,2.16,q),e.box(0,.74,0,5.1,.14,2.18,q),e.ball(-.32,5.58,0,1.83,.67,.54,t),e.ball(-1.37,5.41,0,.86,.88,.62,t),e.ball(1.14,5.87,0,.91,1.11,.82,n),e.ball(1.57,6.39,0,.74,.72,.73,n),e.ball(1.94,6.27,0,.52,.49,.5,t),e.ball(2.26,6.04,0,.36,.27,.31,t),e.ball(2.49,6.16,0,.16,.13,.19,n,7);for(let n of Y){e.ball(1.62,6.89,.48*n,.22,.28,.17,t,7),e.ball(2.27,6.42,.27*n,.15,.093,.13,B,6),e.ball(1.34,5.18,.43*n,.28,.84,.24,t,8),e.ball(1.49,4.23,.43*n,.4,.18,.24,t,8),e.beam([-1.61,5.4,.46*n],[-1.08,4.91,.46*n],.41,t),e.beam([-1.08,4.91,.46*n],[-1.65,4.18,.46*n],.31,t),e.ball(-1.54,4.23,.43*n,.34,.18,.24,t,8);for(let r=0;r<4;r++)e.beam([1.36+r*.16,6.4,.62*n],[.74+r*.24,5.23,.64*n],.16,t)}e.beam([-2,5.7,.07],[-2.27,4.4,.1],.12,n),e.beam([-2.27,4.4,.1],[-1.82,4.13,.53],.12,n)}}function rp(e){let t=e.ring(0,.02,0,5.4,1.04,12),n=e.ring(.32,1,0,6.75,1.51,12);e.join(t,n,7948071),e.cap(n,0xc69154),e.cyl(-.42,1,0,.088,9.43,L,6),e.beam([-5.34,1.6,0],[3.45,16.44,0],.15,B);let r=e.near?9:2,i=(e,t)=>{let n=e/r,i=t/r;return[-5.21+n*8.61+i*10.42,1.96+n*14.32+.54*i,52.11*n*i*(1-n-i)+i*1.37]};for(let t=0;t<r;t++)for(let n=0;n<r-t;n++){let a=i(t,n),o=i(t+1,n),s=i(t,n+1),c=i(t+1,n+1),l=(t+n)%4==0?R:z;e.face(l,a,o,s),e.face(l,a,s,o),t+n<r-1&&(e.face(l,o,c,s),e.face(l,s,c,o))}if(e.near){e.beam([3.42,16.34,0],[5.4,1,0],.04,B);for(let t=-3;t<=3;t++)e.box(t,1,0,.38,.3,1.95,3311242);e.ball(-.42,10.35,0,.19,.2,.19,G,6)}}function ip(e){e.cyl(0,0,0,38,2.4,5256234,24,40,.202);for(let t=0;t<3;t++){let n=68-t*5,r=t*3.44+2.39;if(e.box(0,r,0,n,3.1,12,H),e.box(0,r+3.1,0,n+4,.41,15,z),e.near)for(let i of Y)e.at(0,r,6*i,i===1?0:180,()=>{e.box(0,2.89,1.5,n+4,.16,.15,t===0?K:G);for(let t=-10;t<=10;t++)e.box(t*n/21,0,.14,.31,3,.42,R),e.panel((t+.5)*n/21,.4,.1,n/21-.49,2.17,t%4?W(H,5):H)})}for(let t of[-16,16])e.cyl(t,12.8,0,2.07,4.26,9582898,10),e.cyl(t,16.7,0,2.27,.85,B,10)}const ap=0xbac4bd;function op(e){for(let t=-4;t<=4;t++){let n=t*20;for(let t of Y)e.box(n,5.89,t*14.27,20,.42,.36,ap),e.near&&(e.box(n,6.04,t*14.5,19.68,.14,.17,K),e.beam([n,6,t*14.45],[n,14,t*14.45],.17,B),e.beam([n,14,t*14.45],[n,14.3,t*12.45],.14,ap),e.box(n,14.22,t*12.45,.51,.19,1,G))}}function sp(e){return t=>{let n=Math.floor(e/10),r=e/n;if(t.near){for(let e=0;e<n;e++){let i=(e+.5-n/2)*r;t.box(i,0,0,3.24,10.8,2.48,0xb1946f),t.box(i,5.25,0,3.77,.51,2.91,L),e<n-1&&t.vault(i+r/2,5.5,0,r-3.24,5.3,2.46,0xc4a784,3.61)}t.box(0,10.72,0,e-5,.59,2.93,L)}else{t.box(0,7,0,e,4,2.45,L);for(let e=0;e<n;e++)t.box((e+.5-n/2)*r,0,0,3,7,2.36,L)}}}function cp(e,t){return n=>{let r=n.near?Math.ceil(e/4.5):9,i=n.near?[0,.24,.29,.56,.6,.83,.9,1]:[0,.6,1],a=[];for(let o=0;o<i.length;o++){let s=i[o],c=[];for(let n of Y)for(let i=0;i<=r;i++){let a=n<0?r-i:i,l=(a/r-.5)*2,u=n*(10.5-6.9*s+Math.sin(a*29+o)+1.13*Math.cos(a*47)+.99*Math.sin(t+l*17));c.push([l*e*.5,t*s*(.89+.054*Math.sin(l*4+t)+.02*Math.cos(a*7.32+e))*Math.min(1,(1.01-Math.abs(l))*5.2),u])}c.reverse(),o&&n.join(a,c,[0xb58b64,0xe2bb8b,0xc79768,0xa87b59,0xe7c392,0xcba376,0xebc391][o-1],.77),a=c}for(let e=0;e<r;e++)n.face(L,a[e],a[e+1],a[2*r-e],a[2*r+1-e])}}const lp=[J(`qasr`,`كوبري قصر النيل`,`Qasr el-Nil Bridge`,31.229834,30.043689,7.45,0,1500,function(e){for(let t of Y){let n=e=>{let n=Math.max(0,Math.min(1,Math.min((e+217)/125,((t===1?234:185)-e)/125)));return 6.8*n*n*(3-2*n)},r=e=>(t===1?-.22:-8.18)+t*6.44+(e<-96?.028:-.004)*(e+96);for(let i of[-200,140])e.at(i,0,r(i)+t*.8,i<0?180:0,()=>{let t=n(i);e.box(0,0,0,5.77,t+.14,2.66,9860190),e.at(0,t,0,0,()=>np(e))});let i=e.near?26:8,a=(e,t,i)=>[e,n(e)+t,r(e)+i];for(let n=0;n<i;n++){let r=-207+n*354/i,o=r+354/i,s=t>0?-1.7:-.36,c=t>0?.36:1.7;if(e.face(0xb79878,a(r,.07,c),a(o,.07,c),a(o,.07,s),a(r,.07,s)),!e.near)continue;let l=t>0?r:o,u=t>0?o:r;e.face(L,a(l,-.89,.36*t),a(u,-.89,.36*t),a(u,.07,.36*t),a(l,.07,.36*t))}for(let t=0;t<16;t++){let i=-189+t*20,a=r(i),o=n(i);if(!(!e.near&&t%2)&&(e.cyl(i,o,a,.14,6.4,B,5),e.near)){e.beam([i,o+.9,a],[i+20,n(i+20)+.9,r(i+20)],.15,B),e.cyl(i,o,a,.37,1.3,B,5,.23);for(let t of Y)e.beam([i,o+5.15,a],[i+t*.96,o+6.1,a],.15,B),e.cyl(i+t*.96,o+6.1,a,.23,.58,G,5,.34);e.cyl(i,o+6.28,a,.28,.7,G,4,.18);for(let t=0;t<2;t++){let a=i+t*10;e.box(a,n(a),r(a),.08,1.02,.1,B)}}}}},void 0,560),J(`octbridge`,`كوبري ٦ أكتوبر`,`6th October Bridge`,31.22923,30.049144,1.95,0,890,op),J(`july`,`كوبري ١٥ مايو · محور ٢٦ يوليو`,`15 May Bridge · 26 July Axis`,31.22672,30.05782,-18.5,0,890,op),J(`gezira`,`قصر الجزيرة`,`Gezira Palace`,31.224057,30.057099,88,69,1800,function(e){e.box(0,0,0,98,16,43,R);for(let t of Y)e.box(t*40,0,0,17,19,45,L),e.dome(t*40,19,0,7,6,7640201),e.near&&e.at(0,0,22*t,t>0?0:180,()=>{X(e,14,93,.24,.72,7,R,!0),X(e,14,93,8,.72,7,R,!0),e.box(0,7.6,.6,97,.51,3,q)})}),J(`maspero`,`ماسبيرو`,`Maspero TV Building`,31.23113,30.053483,43,72,4300,function(e){if(e.cyl(-43,0,0,48,35,L,e.near?32:16),e.box(5,0,0,106,29,78,L),e.box(-43,33,0,31,91,23,R),e.cyl(-43,124,0,1.5,37,0xad4d3c,8,.23),e.near){for(let t=0;t<9;t++)e.cyl(-43,3.1+t*3.57,0,48.46,1.65,H,32);e.at(-43,0,0,0,()=>Q(e,31,23,t=>Z(e,7,t,36,.14,3.71,23,3949894))),e.cyl(-43,160.5,0,.49,.92,W(0xff3322,2),6)}},void 0,600),J(`hilton`,`برج فندق رمسيس`,`Ramses Hotel Tower`,31.231984,30.050521,21,42,3600,function(e){e.box(0,0,0,57,13,56,L);for(let t=0;t<3;t++)e.at(0,0,0,t*120,()=>{e.box(0,10,12,18,99,26,0xbc916b),e.near&&e.at(0,0,12,0,()=>Q(e,18,26,t=>{for(let n=0;n<24;n++){let r=14+n*3.91;e.panel(0,r,.13,t-.6,2.21,5455410),e.box(0,r-.46,.31,t,.54,1.28,L);for(let t=-2;t<=2;t++)(n*5+t*7)%11<3&&e.panel(t*3,r+.2,.21,2.45,1.84,W(H,5))}}))});e.cyl(0,109,0,12,6,H,16),e.cyl(0,115,0,13,1,q,16)},24,580),J(`nbe`,`برجا البنك`,`Nile Bank Towers`,31.227821,30.061657,-5,49,4300,function(e){for(let t of Y)e.at(0,0,t*29,0,()=>{e.box(0,0,0,33,135,32,H),e.box(0,132,0,34,3.3,33,ap),e.near&&Q(e,33,32,t=>{for(let n=1;n<34;n++)e.box(0,n*3.86,0,t,.69,.72,ap);for(let t=-3;t<=3;t++)e.box(t*4.65,0,.24,.46,133,.54,R);e.box(0,131,.32,t,.49,.52,K)})})},void 0,620),J(`boat`,`مركب النيل`,`Nile Restaurant Boat`,31.228435,30.048249,-89,29,1250,ip),J(`park`,`حديقة الأزهر`,`Al-Azhar Park`,31.266106,30.042383,-21,35,1400,function(e){e.box(0,0,0,61,9,26,L);for(let t of Y)e.box(t*23,0,0,12,13,28,R),e.dome(t*23,13,0,5.79,5.62,L),e.near&&e.at(0,0,t*14.13,t*90-90,()=>X(e,11,58,.4,0,7,R,!0));e.cyl(0,.04,23,11,.69,R,16),e.cyl(0,.73,23,10.28,.1,4753792,16),e.cyl(0,.83,23,1.26,2.76,L,10,2.71)}),J(`magra`,`سور مجرى العيون`,`Magra el-Oyoun Aqueduct`,31.247208,30.01951,-22.1,0,1300,sp(212)),J(`fum`,`برج فم الخليج`,`Fum al-Khalig Water Tower`,31.230317,30.022123,77,25,1300,e=>{if(e.cyl(0,0,0,19,21,0xb28e67,8,17),e.cyl(0,21,0,18,1.49,L,8),e.near)for(let t=0;t<8;t++)e.at(0,0,0,t*45+22.5,()=>{e.arch(0,4,17.38,4,8,V,L,!0);for(let t=-2;t<=2;t++)e.box(t*2.64,22.4,15.64,1.53,1.5,1.13,L)})},16),J(`corniche`,`كورنيش المقطم`,`Mokattam Corniche`,31.275581,30.015916,-26,38,900,function(e){e.box(0,0,0,57,.55,23,L),e.box(0,.55,10,55,.88,1,R);for(let t=-3;t<=3;t++){let n=7.6*t;if(e.cyl(n,.5,0,.18,4,B,6),e.cyl(n,4.3,0,3.66,1.58,t%2?R:0xb85837,8,.18),e.near){e.cyl(n,.5,0,1.14,1,L,8);for(let t of Y)e.box(n+t*1.66,.55,0,.82,.62,.82,2319460);e.cyl(n,1.4,10,.08,3.6,B,6),e.ball(n,5.1,10,.32,.4,.32,G,6)}}})],up=[];function dp(e,t,n,r,i,a){up.push(J(`nile`+up.length,``,e,t,n,r,0,a,i,void 0,360))}for(let[e,t,n]of[[31.2292,30.041,27],[31.2281,30.0406,67],[31.23072,30.0451,57],[31.22941,30.0466,125],[31.2301,30.0476,114],[31.22982,30.0507,80],[31.22864,30.052,58],[31.22762,30.054,97],[31.22668,30.059,62],[31.22541,30.061,-42]])dp(`Felucca`,e,t,n,rp,825);dp(`Floating restaurant`,31.23079,30.0463,86,ip,1180),dp(`Floating restaurant`,31.22784,30.05135,78,ip,1180);for(let[e,t,n,r]of[[31.236446,30.020941,-24.6,128],[31.238631,30.020828,19.6,70],[31.243314,30.02047,-8.2,315],[31.234527,30.0216,-18.6,181],[31.230955,30.021929,-14.4,76],[31.231861,30.021853,-2.3,76]])dp(`Aqueduct`,e,t,n,sp(r),1090);for(let[e,t,n,r,i]of[[31.266287,30.024619,-76.7,173,53],[31.266927,30.023277,-57.4,153,49],[31.267839,30.022186,-50.3,141,56],[31.268687,30.021251,-32.1,92,42],[31.269426,30.017078,-52.8,110,49],[31.270992,30.015773,-34.5,150,59],[31.272727,30.014172,-37.9,108,44],[31.276173,30.0072,-86.8,150,39]])dp(`Mokattam escarpment`,e,t,n,cp(r,i),2400);const em=Object.values([{id:`auc`,ar:`الجامعة الأمريكية بالقاهرة`,en:`American University in Cairo`,lon:31.49981,lat:30.01942,r:780,replaces:[`auc`,`east6`,`east7`,`east8`],stops:[{ar:`الجامعة الأمريكية، بوابة ١ للزوار`,en:`AUC Gate 1 · Visitors`,lon:31.499547,lat:30.024241},{ar:`الجامعة الأمريكية، بوابة ٢`,en:`AUC Gate 2`,lon:31.50238,lat:30.022852},{ar:`الجامعة الأمريكية، بوابة ٣ للخدمات`,en:`AUC Gate 3 · Services`,lon:31.505306,lat:30.014419},{ar:`الجامعة الأمريكية، بوابة ٤`,en:`AUC Gate 4`,lon:31.500221,lat:30.016088},{ar:`الجامعة الأمريكية، بوابة ٥`,en:`AUC Gate 5`,lon:31.496579,lat:30.021481},{ar:`الجامعة الأمريكية، موقف الأتوبيسات`,en:`AUC Campus Buses`,lon:31.499069,lat:30.018198},{ar:`محطة الجامعة الأمريكية`,en:`AUC Terminal`,lon:31.502784,lat:30.013255}],says:[[`عندي محاضرة في جَميل، يا رب ألحقها.`,`I hope I make it to class in Jameel.`],[`هقابل صحابي عند النافورة في البلازا.`,`I’m meeting my friends by the fountain in the plaza.`],[`المشوار من البوابة للمكتبة لوحده بياخد وقت.`,`Even the walk from the gate to the library takes a while.`]]}]).flat(),tm=Object.values([]).flat(),nm=new Set(em.flatMap(e=>e.replaces??[])),rm=e=>nm.has(e),im=[...[...cd,...ed,...lp,...df].filter(e=>!rm(e.id)),...tm],am=[...ep,...up].filter(e=>!rm(e.id)),om=new Map([...im,...am].map(e=>[e.id,e]));self.onmessage=({data:e})=>{let t=function(e,t){let n=new ll(t,Math.min(.5,670/e.far));return e.make(n),n.geometry()}(om.get(e),!0),n=t.boundingSphere,r={position:t.attributes.position.array,normal:t.attributes.normal.array,lighting:t.attributes.lighting.array,color:t.attributes.color.array,index:t.index.array,sphere:[n.center.x,n.center.y,n.center.z,n.radius]};self.postMessage(r,{transfer:[r.position.buffer,r.normal.buffer,r.color.buffer,r.lighting.buffer,r.index.buffer]})};