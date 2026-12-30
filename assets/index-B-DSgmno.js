(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ar=1e3,is=1001,Cl=1002,bu=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,A=1033,te=33776,j=33777,M=33778,ne=33779,re=35840,ie=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,I=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,L(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new B,pn=new dn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new V,hn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:I,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=bt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new B,er=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=is,i=is,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x-=Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y-=Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bu,this.minFilter=bu,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bu,this.minFilter=bu,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new B,cr=new or,lr=new B(0,0,0),ur=new B(1,1,1),dr=new B,fr=new B,pr=new B,mr=new or,hr=new dn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new B,br=new dn,xr=new or,Sr=new B,Cr=new B,wr=new B,Tr=new dn,Er=new B(1,0,0),ei=new B(0,1,0),ti=new B(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new gr,r=new dn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new V}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new B(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=fi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return _n.workingToColorSpace(gi.copy(this),e),Math.round(an(gi.r*255,0,255))*65536+Math.round(an(gi.g*255,0,255))*256+Math.round(an(gi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=mt){_n.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=on(pi.h,mi.h,t),r=on(pi.s,mi.s,t),i=on(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new H;H.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new tr,ra=new tr,ia=new tr,aa=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new B,new B,new B,new B,new B,new B,new B,new B],ca=new B,la=new oa,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new B,Ca=new z,wa=0,Ta=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint8Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new B,io=new B,ao=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new or,co=new ci,lo=new B,uo=new oa,fo=new oa,po=new B,mo=new B,ho=new B,go=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new B,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){St(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){St(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},xo=new B,So=new B,Co=new V,wo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new B,ts=new B,ns=new B,rs=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*k,oe=ee-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new or,ss=new t,cs=new ao,ls=new B,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=new z,_s=new z,vs=new z,ys=new tr,bs=new tr,xs=new B,Ss=new B,Cs=class extends ci{constructor(e=new go,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ys.fromBufferAttribute(a[e],t),o?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(n),r))}n.add(bs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,us),e.getVertexAttribute(`position`,c,ds),e.getVertexAttribute(`position`,l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,us,ds,fs,xs);if(u){let t=new B;aa.getBarycoord(xs,us,ds,fs,t),i&&(e.getVertexAttribute(`uv`,s,gs),e.getVertexAttribute(`uv`,c,_s),e.getVertexAttribute(`uv`,l,vs),u.uv=new z().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gs),e.getVertexAttribute(`uv1`,c,_s),e.getVertexAttribute(`uv1`,l,vs),u.uv1=new z().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ps),e.getVertexAttribute(`normal`,c,ms),e.getVertexAttribute(`normal`,l,hs),u.normal=new B().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};aa.getNormal(us,ds,fs,n.normal),u.face=n,u.barycoord=t}return u}var Ts=class extends er{constructor(e=null,t=1,n=1,r,i,a,o,s,c=bu,l=bu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Es=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ec=new or,tc=new or,nc=[],rc=new oa,ic=new or,ac=new Cs,oc=new ao,sc=class extends Cs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ic)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),rc.copy(e.boundingBox).applyMatrix4(ec),this.boundingBox.union(rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),oc.copy(e.boundingSphere).applyMatrix4(ec),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ac.geometry=this.geometry,ac.material=this.material,ac.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ec),tc.multiplyMatrices(n,ec),ac.matrixWorld=tc,ac.raycast(e,nc);for(let e=0,n=nc.length;e<n;e++){let n=nc[e];n.instanceId=i,n.object=this,t.push(n)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cc=new ao,lc=new z(.5,.5),uc=new B,dc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cc)}intersectsSprite(e){return cc.center.set(0,0,0),cc.radius=.7071067811865476+lc.distanceTo(e.center),cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new or,pc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dc),n[e].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mc=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new B,gc=new B,_c=new or,vc=new t,yc=new ao,bc=new B,xc=new B,Sc=class extends ci{constructor(e=new go,t=new mc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hc.fromBufferAttribute(t,e-1),gc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hc.distanceTo(gc);e.setAttribute(`lineDistance`,new U(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cc(this,e,vc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cc(this,e,vc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cc(this,e,vc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cc(this,e,vc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hc.fromBufferAttribute(s,i),gc.fromBufferAttribute(s,a),n.distanceSqToSegment(hc,gc,bc,xc)>r)return;bc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bc);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var wc=new B,Tc=new B,Ec=class extends Sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)wc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+wc.distanceTo(Tc);e.setAttribute(`lineDistance`,new U(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},el=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tl=new or,nl=new t,rl=new ao,il=new B,al=class extends ci{constructor(e=new go,t=new el){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=i,e.ray.intersectsSphere(rl)===!1)return;tl.copy(r).invert(),nl.copy(e.ray).applyMatrix4(tl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);il.fromBufferAttribute(l,n),ol(il,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)il.fromBufferAttribute(l,a),ol(il,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ol(e,t,n,r,i,a,o){let s=nl.distanceSqToPoint(e);if(s<n){let n=new B;nl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sl=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ll=class extends er{constructor(e,t,n=m,r,i,a,o=bu,s=bu,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends ll{constructor(e,t=m,n=301,r,i,a=bu,o=bu,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dl=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fl=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pl=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class e extends pl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},gl=class e extends hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_l=class e extends hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vl=class e extends go{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=an(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`uv`,new U(o,2)),this.setAttribute(`normal`,new U(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},yl=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bl=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xl=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Sl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wl(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=Sl(e[n]);for(let e in r)t[e]=r[e]}return t}function wl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var El={clone:Sl,merge:n},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nu=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends nu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},iu=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},au=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ou=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function su(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function cu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var lu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},uu=class extends lu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},du=class extends lu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},fu=class extends lu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pu=class extends lu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=gu(n,t,g,y,r);i[p]=mu(x,o,_,b,m)}return i}};function mu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function hu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function gu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=mu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=hu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _u=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=su(t,this.TimeBufferType),this.values=su(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:su(e.times,Array),values:su(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),cu(e.settings)&&(n.settings={inTangents:su(e.settings.inTangents,Array),outTangents:su(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;cu(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;cu(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,cu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function vu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function yu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_u.prototype.ValueTypeName=``,_u.prototype.TimeBufferType=Float32Array,_u.prototype.ValueBufferType=Float32Array,_u.prototype.DefaultInterpolation=ct;var r=class extends _u{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=st,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};xu.prototype.ValueTypeName=`color`;var Su=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`number`;var Cu=class extends lu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},wu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}};wu.prototype.ValueTypeName=`quaternion`,wu.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends _u{constructor(e,t,n){super(e,t,n)}};Tu.prototype.ValueTypeName=`string`,Tu.prototype.ValueBufferType=Array,Tu.prototype.DefaultInterpolation=st,Tu.prototype.InterpolantFactoryMethodLinear=void 0,Tu.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}};Eu.prototype.ValueTypeName=`vector`;var ed=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},td=class extends ed{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nd=new or,rd=new B,id=new B,ad=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new or,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},od=new B,sd=new dn,cd=new B,ld=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(od,sd,cd),cd.x===1&&cd.y===1&&cd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(od,sd,cd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(od,sd,cd),cd.x===1&&cd.y===1&&cd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(od,sd,cd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ud=new B,dd=new z,fd=new z,pd=class extends ld{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ud.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ud.x,ud.y).multiplyScalar(-e/ud.z),ud.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ud.x,ud.y).multiplyScalar(-e/ud.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},md=class extends ld{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hd=class extends ad{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gd=class extends ed{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_d=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vd=class extends _o{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},yd=-90,bd=1,xd=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pd(yd,bd,e,t);r.layers=this.layers,this.add(r);let i=new pd(yd,bd,e,t);i.layers=this.layers,this.add(i);let a=new pd(yd,bd,e,t);a.layers=this.layers,this.add(a);let o=new pd(yd,bd,e,t);o.layers=this.layers,this.add(o);let s=new pd(yd,bd,e,t);s.layers=this.layers,this.add(s);let c=new pd(yd,bd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sd=class extends pd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cd=RegExp(`[\\[\\]\\.:\\/]`,`g`),wd=`[^\\[\\]\\.:\\/]`,Td=`((?:WC+[\\/:])*)`.replace(`WC`,wd),Ed=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wd),ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wd),tf=RegExp(`^`+Td+`([^\\[\\]:\\/]+)?`+Ed+ef+`$`),nf=[`material`,`materials`,`bones`,`map`],rf=[`__proto__`,`constructor`,`prototype`],af=class{constructor(e,t,n){let r=n||of.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},of=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cd,``)}static parseTrackName(e){let t=tf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rf.includes(r)||rf.includes(n.objectIndex)||rf.includes(i)||rf.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function sf(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}of.Composite=af,of.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},of.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},of.prototype.GetterByBindingType=[of.prototype._getValue_direct,of.prototype._getValue_array,of.prototype._getValue_arrayElement,of.prototype._getValue_toArray],of.prototype.SetterByBindingTypeAndVersioning=[[of.prototype._setValue_direct,of.prototype._setValue_direct_setNeedsUpdate,of.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[of.prototype._setValue_array,of.prototype._setValue_array_setNeedsUpdate,of.prototype._setValue_array_setMatrixWorldNeedsUpdate],[of.prototype._setValue_arrayElement,of.prototype._setValue_arrayElement_setNeedsUpdate,of.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[of.prototype._setValue_fromArray,of.prototype._setValue_fromArray_setNeedsUpdate,of.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},uf=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fl(5,5,5),i=new nu({name:`CubemapFromEquirect`,uniforms:Sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},df=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xd(1,10,null),this._boxMesh=new Cs(new fl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ff(e,t,n){return new uf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function pf(e,t,n){return new nu({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mf(e){return pf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hf(e){return pf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gf=256,_f=256,vf=512,yf=class{constructor(e){this._cubeMapGenerator=new df(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),gf),s=Math.min(2*a,_f),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ff(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),_f),vf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ff(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},bf={basic:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:n([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:n([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:n([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:n([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:n([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:n([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:n([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:n([G.lights,G.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};bf.physical={uniforms:n([bf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var xf={r:0,b:0,g:0},Sf=new or,Cf=new V;Cf.set(-1,0,0,0,1,0,0,0,1);function wf(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(xf,Tl(e)),n.buffers.color.setClear(xf.r,xf.g,xf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cs(new fl(1,1,1),new nu({name:`BackgroundCubeMaterial`,uniforms:Sl(bf.backgroundCube.uniforms),vertexShader:bf.backgroundCube.vertexShader,fragmentShader:bf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cf),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==I,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new yl(2,2),new nu({name:`BackgroundMaterial`,uniforms:Sl(bf.background.uniforms),vertexShader:bf.background.vertexShader,fragmentShader:bf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==I,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Ef(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ep(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var np=256,rp=3,ip=20,ap=256,op=16,sp=3,cp=new B,lp=new H,up=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lp));let h=new xd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(np,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-rp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`),this._integrationMaterial=pf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/op);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ap*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ip}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new up(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new up(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new uf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function gp(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ir(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _p(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yp(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let d=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cs(u,d),p=new md(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ll(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bp=new er,xp=new ll(1,1),Sp=new ul(1),Cp=new ir,wp=new e,Tp=new sl,Ep=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),rm=new Float32Array(4);function im(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ep[i];if(a===void 0&&(a=new Float32Array(i),Ep[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function am(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function om(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sm(e,t){let n=em[t];n===void 0&&(n=new Int32Array(t),em[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2fv(this.addr,t),om(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(am(n,t))return;e.uniform3fv(this.addr,t),om(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4fv(this.addr,t),om(n,t)}}function fm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;rm.set(r),e.uniformMatrix2fv(this.addr,!1,rm),om(n,r)}}function pm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;nm.set(r),e.uniformMatrix3fv(this.addr,!1,nm),om(n,r)}}function mm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(am(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),om(n,t)}else{if(am(n,r))return;tm.set(r),e.uniformMatrix4fv(this.addr,!1,tm),om(n,r)}}function hm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2iv(this.addr,t),om(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(am(n,t))return;e.uniform3iv(this.addr,t),om(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4iv(this.addr,t),om(n,t)}}function ym(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(am(n,t))return;e.uniform2uiv(this.addr,t),om(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(am(n,t))return;e.uniform3uiv(this.addr,t),om(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(am(n,t))return;e.uniform4uiv(this.addr,t),om(n,t)}}function Cm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Cm(xp):bp,n.setTexture2D(t||a,i)}function Tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wp,i)}function Em(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Cm(Sp):Tp,n.setTextureCube(t||a,i)}function eh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cp,i)}function th(e,t){e.uniform1fv(this.addr,t)}function nh(e,t){let n=im(t,this.size,2);e.uniform2fv(this.addr,n)}function rh(e,t){let n=im(t,this.size,3);e.uniform3fv(this.addr,n)}function ih(e,t){let n=im(t,this.size,4);e.uniform4fv(this.addr,n)}function ah(e,t){let n=im(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oh(e,t){let n=im(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sh(e,t){let n=im(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ch(e,t){e.uniform1iv(this.addr,t)}function lh(e,t){e.uniform2iv(this.addr,t)}function uh(e,t){e.uniform3iv(this.addr,t)}function dh(e,t){e.uniform4iv(this.addr,t)}function fh(e,t){e.uniform1uiv(this.addr,t)}function ph(e,t){e.uniform2uiv(this.addr,t)}function mh(e,t){e.uniform3uiv(this.addr,t)}function hh(e,t){e.uniform4uiv(this.addr,t)}function gh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i),o;am(r,a)||(e.uniform1iv(this.addr,a),om(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Cm(xp):bp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _h(e,t,n){let r=this.cache,i=t.length,a=sm(n,i);am(r,a)||(e.uniform1iv(this.addr,a),om(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wp,a[e])}function vh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i),o;am(r,a)||(e.uniform1iv(this.addr,a),om(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Cm(Sp):Tp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yh(e,t,n){let r=this.cache,i=t.length,a=sm(n,i);am(r,a)||(e.uniform1iv(this.addr,a),om(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cp,a[e])}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return cm;case 35664:return lm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return hm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return vm;case 5125:return ym;case 36294:return bm;case 36295:return xm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return eh}}(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return th;case 35664:return nh;case 35665:return rh;case 35666:return ih;case 35674:return ah;case 35675:return oh;case 35676:return sh;case 5124:case 35670:return ch;case 35667:case 35671:return lh;case 35668:case 35672:return uh;case 35669:case 35673:return dh;case 5125:return fh;case 36294:return ph;case 36295:return mh;case 36296:return hh;case 35678:case 36198:case 36298:case 36306:case 35682:return gh;case 35679:case 36299:case 36307:return _h;case 35680:case 36300:case 36308:case 36293:return vh;case 36289:case 36303:case 36311:case 36292:return yh}}(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function wh(e,t){e.seq.push(t),e.map[t.id]=t}function Th(e,t,n){let r=e.name,i=r.length;for(Ch.lastIndex=0;;){let a=Ch.exec(r),o=Ch.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wh(n,l===void 0?new bh(s,e,t):new xh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Sh(s),wh(n,e)),n=e}}}var Eh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Th(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var tg=37297,ng=0,rg=new V;function ig(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ag={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},og=new B;function sg(e){return e!==``}function cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function dg(e){return e.replace(ug,fg)}function fg(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return dg(n)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(e){return e.replace(pg,hg)}function hg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function gg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _g={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},vg={302:`ENVMAP_MODE_REFRACTION`},yg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _g[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:vg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:yg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(sg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(sg).join(`
`)).length>0&&(g+=`
`)):(h=[gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(sg).join(`
`),g=[gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ag[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(rg,_n.workingColorSpace,e);let t=`mat3( ${rg.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(og),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${og.x.toFixed(4)}, ${og.y.toFixed(4)}, ${og.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(sg).join(`
`)),o=dg(o),o=cg(o,n),o=lg(o,n),s=dg(s),s=cg(s,n),s=lg(s,n),o=mg(o),s=mg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=eg(i,i.VERTEX_SHADER,v),x=eg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ig(i,b,`vertex`),n=ig(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Eh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,tg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var xg=0,Sg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cg(e),t.set(e,n)),n}},Cg=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function wg(e,t,n,r,i,a){let o=new _r,s=new Sg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bf[t];n=El.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new bg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Tg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Eg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Eg),r.length>1&&r.sort(t||e_),i.length>1&&i.sort(t||e_)}}}function n_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t_,e.set(t,[i])):n>=r.length?(i=new t_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var i_=0;function a_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o_(e){let t=new r_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new or,o=new or;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s_(e){let t=new o_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s_(e),t.set(n,[a])):r>=i.length?(a=new s_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,d_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],f_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],p_=new or,m_=new B,h_=new B;function g_(e,t,n){let r=new dc,i=new z,a=new z,s=new tr,c=new au,l=new ou,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new nu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:l_,fragmentShader:u_}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new go;v.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Cs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new rr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ll(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=bu,f.map.depthTexture.magFilter=bu}else u.isPointLight?(f.map=new uf(i.x),f.map.depthTexture=new ul(i.x,m)):(f.map=new rr(i.x,i.y),f.map.depthTexture=new ll(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=bu,f.map.depthTexture.magFilter=bu);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m_.setFromMatrixPosition(u.matrixWorld),e.position.copy(m_),h_.copy(e.position),h_.add(d_[t]),e.up.copy(f_[t]),e.lookAt(h_),e.updateMatrixWorld(),n.makeTranslation(-m_.x,-m_.y,-m_.z),p_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(p_,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function __(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new tr().fromArray(ne),N=new tr().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):bt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[ar]:e.REPEAT,[is]:e.CLAMP_TO_EDGE,[Cl]:e.MIRRORED_REPEAT},ce={[bu]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=bu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:bu),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),A(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=sf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=sf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),A(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function y_(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,S_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nu({vertexShader:b_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new yl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C_=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new S_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,ee=null,k=null,A=new pd;A.viewport=new tr;let te=new pd;te.viewport=new tr;let j=[A,te],M=new Sd,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ll(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new cf;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new pd,o.layers.enable(n),o.viewport=new tr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new dl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},w_=new or,T_=new V;T_.set(-1,0,0,0,1,0,0,0,1);function E_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function e1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n1=null,r1=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([A,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new tr,ge=new tr,_e=null,ve=new H(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new tr(0,0,be,xe),Ee=new tr(0,0,be,xe),et=!1,tt=new dc,nt=new pc,rt=!1,it=!1,at=new or,ot=new B,st=new tr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,V,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}z()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),R(`WebGLRenderer: `+e.message),e}function z(){ft=new fp(P),ft.init(),cn=new y_(P,ft),pt=new ep(P,ft,e,cn),F=new __(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new hp(P),I=new Tg,gt=new v_(P,ft,F,I,pt,cn,ht),_t=new dp(N),vt=new lf(P),ln=new Tf(P,vt),xt=new pp(P,vt,ht,ln),Ct=new _p(P,xt,vt,ln,ht),an=new gp(P,pt,gt),tn=new tp(I),wt=new wg(N,_t,ft,pt,ln,tn),Tt=new E_(N,I),Et=new n_,en=new c_(ft),rn=new wf(N,_t,F,Ct,S,u),nn=new g_(N,Ct,pt),un=new e1(P,ht,pt,F),on=new Ef(P,ft,ht),sn=new mp(P,ft,ht),ht.programs=wt.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=ht}C!==1009&&(ie=new yp(C,t.width,t.height,s,r,i));let dn=new C_(N,P);function fn(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){St(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;z(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function V(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,V,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),Ct.dispose(),xt.dispose(),ln.dispose(),un.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):er(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(n1===null&&(n1=new Ts(t1,16,16,ee,g),n1.name=`DFG_LUT`,n1.minFilter=o,n1.magFilter=o,n1.wrapS=is,n1.wrapT=is,n1.generateMipmaps=!1,n1.needsUpdate=!0),n1)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Tt.refreshFogUniforms(k,a),Tt.refreshMaterialUniforms(k,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}Eh.upload(P,nr(b),k,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Eh.upload(P,nr(b),k,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=vt.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new cf;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=Ct.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=wt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Eh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,yt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),j=Et.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(j,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),Sn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},i1=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=[e[n-1],e[n]];return r[1]+(i[1]-r[1])*(t-r[0])/(i[0]-r[0]||1)}return e[e.length-1][1]},a1=e=>[[0,e]],o1={old:{L:4.05,W:1.6,H:1.42,r:.3,fx:1.24,rx:-1.2,clr:.24,top:[[-2.02,.78],[-1.97,.9],[-1.3,.94],[.72,.93],[1.7,.87],[1.96,.84],[2.02,.74]],belt:a1(.9),roof:[[-1.42,.92],[-1,1.36],[-.7,1.41],[.1,1.42],[.36,1.37],[.82,.92]],rs:.05,rr:.07,tum:.34,nose:.07,rear:.07,pil:[-.2],doors:[.74,-.2,-1],look:`old`},sedan:{L:4.55,W:1.78,H:1.45,r:.325,fx:1.38,rx:-1.3,clr:.19,top:[[-2.27,.66],[-2.24,.92],[-2.05,1],[-1.5,1.02],[.9,.96],[1.5,.89],[2,.77],[2.2,.64],[2.27,.5]],belt:[[-1.8,.98],[.9,.9]],roof:[[-1.86,1],[-1.2,1.33],[-.7,1.44],[-.1,1.45],[.3,1.38],[1.12,.94]],rs:.13,rr:.12,tum:.42,nose:.2,rear:.14,pil:[-.22],doors:[.86,-.22,-1.12],look:`modern`},verna:{L:4.25,W:1.68,H:1.47,r:.3,fx:1.28,rx:-1.18,clr:.2,top:[[-2.12,.68],[-2.08,.95],[-1.9,1],[-1.45,1.01],[.85,.96],[1.4,.92],[1.88,.8],[2.06,.66],[2.12,.5]],belt:[[-1.6,.95],[.9,.9]],roof:[[-1.62,.99],[-1.12,1.34],[-.75,1.46],[0,1.47],[.32,1.4],[1.05,.95]],rs:.12,rr:.11,tum:.36,nose:.18,rear:.12,pil:[-.2],doors:[.8,-.2,-1.02],look:`cheap`},lux:{L:4.95,W:1.87,H:1.46,r:.35,fx:1.6,rx:-1.36,clr:.17,top:[[-2.47,.66],[-2.44,.93],[-2.25,1.01],[-1.6,1.04],[.95,.97],[1.7,.92],[2.25,.81],[2.41,.68],[2.47,.5]],belt:[[-2,1],[.9,.92]],roof:[[-1.95,1.03],[-1.25,1.34],[-.75,1.45],[-.1,1.46],[.3,1.4],[1.18,.96]],rs:.14,rr:.13,tum:.46,nose:.18,rear:.15,pil:[-.28],doors:[.9,-.28,-1.22],look:`lux`},hatch:{L:3.75,W:1.68,H:1.49,r:.3,fx:1.18,rx:-1.22,clr:.19,top:[[-1.87,.7],[-1.85,.95],[-1.75,1],[.8,.95],[1.25,.9],[1.66,.76],[1.82,.62],[1.87,.48]],belt:[[-1.7,1],[.9,.9]],roof:[[-1.82,.99],[-1.6,1.36],[-1.35,1.44],[-.4,1.49],[.1,1.46],[.35,1.38],[1.08,.93]],rs:.13,rr:.12,tum:.36,nose:.2,rear:.12,pil:[-.2,-1.12],doors:[.8,-.2,-1.02],look:`cheap`},suv:{L:4.5,W:1.86,H:1.68,r:.37,fx:1.36,rx:-1.32,clr:.25,top:[[-2.25,.82],[-2.22,1.05],[-2.05,1.14],[.9,1.08],[1.5,1.03],[2,.93],[2.18,.8],[2.25,.6]],belt:[[-2,1.13],[.95,1.02]],roof:[[-2.16,1.14],[-1.88,1.5],[-1.6,1.62],[-.5,1.68],[.1,1.66],[.4,1.57],[1.15,1.07]],rs:.14,rr:.13,tum:.36,nose:.2,rear:.13,pil:[-.24,-1.2],doors:[.88,-.24,-1.12],look:`suv`},jeep:{L:4.85,W:1.95,H:1.93,r:.4,fx:1.42,rx:-1.42,clr:.32,top:[[-2.42,.9],[-2.4,1.18],[-2.3,1.22],[.95,1.2],[2.15,1.14],[2.34,1.08],[2.42,.85]],belt:a1(1.17),roof:[[-2.36,1.2],[-2.26,1.8],[-2.1,1.9],[-.6,1.93],[.4,1.91],[.62,1.84],[1.08,1.2]],rs:.08,rr:.09,tum:.17,nose:.09,rear:.06,pil:[-.2,-1.2],doors:[.9,-.2,-1.18],look:`jeep`},micro:{L:4.95,W:1.84,H:2.24,r:.33,fx:1.45,rx:-1.35,clr:.22,top:[[-2.47,.95],[-2.45,1.06],[1.5,1.06],[2.1,1.02],[2.36,.88],[2.47,.6]],belt:a1(1.05),roof:[[-2.46,1],[-2.4,2],[-2.2,2.18],[-1,2.24],[.6,2.22],[1.1,2.08],[1.42,1.85],[2.16,1.02]],rs:.06,rr:.16,tum:.1,nose:.16,rear:.05,pil:[.62,-.5,-1.45],doors:[1.55,.62,-.5],look:`micro`},suzuki:{L:3.35,W:1.48,H:1.84,r:.27,fx:1,rx:-.95,clr:.22,top:[[-1.67,.85],[-1.65,.95],[1.2,.95],[1.5,.9],[1.62,.78],[1.67,.5]],belt:a1(.94),roof:[[-1.66,.92],[-1.62,1.66],[-1.5,1.8],[-.2,1.84],[.7,1.82],[.95,1.7],[1.5,.92]],rs:.05,rr:.09,tum:.12,nose:.08,rear:.04,pil:[.42,-.5],doors:[1.12,.42,-.5],look:`van`},coaster:{L:6.9,W:2.08,H:2.62,r:.38,fx:2.05,rx:-1.95,clr:.3,top:[[-3.45,1.1],[-3.42,1.22],[3.1,1.22],[3.38,1.1],[3.45,.7]],belt:a1(1.2),roof:[[-3.44,1.2],[-3.38,2.4],[-3.15,2.57],[0,2.62],[2.4,2.58],[2.75,2.4],[3.3,1.18]],rs:.05,rr:.16,tum:.08,nose:.14,rear:.06,pil:[2,1,0,-1,-2,-2.95],doors:[2.5,1.65],look:`coaster`},bus:{L:11,W:2.5,H:3.12,r:.5,fx:3,rx:-2.7,clr:.33,top:[[-5.5,1.1],[-5.47,1.3],[5.35,1.3],[5.47,1.15],[5.5,.8]],belt:a1(1.28),roof:[[-5.49,1.25],[-5.45,2.9],[-5.25,3.08],[0,3.12],[5.1,3.09],[5.32,2.9],[5.46,1.2]],rs:.04,rr:.16,tum:.03,nose:.08,rear:.05,pil:[4.1,2.75,1.4,.05,-1.3,-2.65,-4,-4.95],doors:[4.95,4.1,.1,-1.2],look:`bus`},cab:{L:1.75,W:1.68,H:1.98,r:.32,fx:.05,rx:-9,clr:.3,top:[[-.87,1.02],[.45,1.04],[.72,.98],[.84,.82],[.87,.55]],belt:a1(1.02),roof:[[-.86,1],[-.84,1.86],[-.7,1.96],[0,1.98],[.2,1.88],[.74,.98]],rs:.07,rr:.1,tum:.14,nose:.12,rear:.02,pil:[],doors:[.52,-.6],look:`cab`}},s1=[`old`,`sedan`,`hatch`,`suv`,`micro`,`suzuki`,`bus`,`pickup`,`tuktuk`,`moto`,`cart`,`taxi`,`taxiold`,`truck`,`verna`,`lux`,`jeep`,`coaster`,`school`,`van`,`ambulance`,`police`];Object.assign(o1,{taxi:o1.sedan,taxiold:o1.old,school:o1.coaster,van:{...o1.micro,pil:[.62],doors:[1.58,.62,-.9]},ambulance:{...o1.micro,roof:[[-2.46,1.03],[-2.39,2.34],[-2.2,2.48],[.78,2.48],[1.18,2.3],[1.42,1.85],[2.16,1.02]],H:2.48},pickup:o1.cab,police:o1.cab,truck:{...o1.cab,L:2.27,W:2.38,H:2.78,clr:.46,r:.5,belt:a1(1.54),top:[[-1.135,1.56],[.85,1.56],[1.1,1.44],[1.135,1.22]],roof:[[-1.13,1.53],[-1.1,2.63],[-.96,2.78],[.65,2.78],[.88,2.67],[1.11,1.5]],doors:[.87,-.83],tum:.06}});var c1=Object.fromEntries(s1.map(e=>{let t=o1[e];return[e,t?[t.L,t.W,t.H]:[]]}));Object.assign(c1,{taxi:[4.55,1.78,1.64],taxiold:[4.05,1.6,1.61],pickup:[4.9,1.75,2.05],police:[4.9,1.75,2.24],truck:[7.4,2.4,3.15],tuktuk:[2.65,1.3,1.78],moto:[2,.7,1.7],cart:[4.14,1.54,1.72],ambulance:[4.95,1.84,2.64],micro:[4.95,1.84,2.55]});var l1=[3,3,506,174],u1=[3,184,250,104],d1=[259,184,250,104],f1=[3,295,250,92],p1=[259,295,250,92],m1=[4,394,146,50],h1=[156,394,164,50],g1=[326,394,182,50],_1=e=>[4+e%2*220,4+Math.floor(e/2)*220,212,212],v1=e=>[4,4+108*e,244,100],y1=[256,4,252,212],b1=[256,224,252,216];function x1(e,t,n,r){return[(e%5*512+t[0]+t[2]*n)/2560,(Math.floor(e/5)*448+t[1]+t[3]*r)/2240]}var S1=e=>e.concat(e.slice(0,-1).reverse().map(([e,t,n])=>[e,t,-n]));function C1(e,t,n,r,i){let a=t[0].length,o=t.map(e=>e.map(()=>[0,0,0])),s=[];for(let c=0;c<t.length-1;c++)for(let l=0;l<a-1;l++){let a=t[c][l],u=t[c+1][l],d=t[c+1][l+1],f=t[c][l+1],p=u[0]-f[0],m=u[1]-f[1],h=u[2]-f[2],g=d[0]-a[0],_=d[1]-a[1],v=d[2]-a[2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1,C=n(c,l);for(let e of[o[c][l],o[c+1][l],o[c+1][l+1],o[c][l+1]])e[0]+=y/S,e[1]+=b/S,e[2]+=x/S;for(let n of[0,1,2,0,2,3]){let a=c+ +(n===1||n===2),u=l+ +(n>=2),d=t[a][u],f=o[a][u];s.push(f),e.p.push(d[0]+i,d[1],d[2]),e.uv.push(...r(d,c,l,a)),e.c.push(1,1,1,C)}}for(let t of s){let n=Math.hypot(...t)||1;e.n.push(t[0]/n,t[1]/n,t[2]/n)}}var w1=e=>[...new Set(e.map(e=>+e.toFixed(4)))].sort((e,t)=>e-t),T1=(e,t)=>Math.max(i1(e.top,t),i1(e.belt,t)*(t<0?.937:.818));function E1(e,t,n,r=0){let i=o1[e],a=s1.indexOf(e),o=i.W/2,s=i.L/2,c=!t,l=e=>o*(1-(e>0?i.nose:i.rear)*Math.max(0,1-(s-Math.abs(e))/Math.min(.65,s*.3))**2.6),u=i.r*1.145,d=[-s,s,...i.top.slice(1,-1).map(e=>e[0])];c&&d.push(i.roof[0][0],i.roof.at(-1)[0]);for(let e of[i.rx,i.fx])if(Math.abs(e)<s)for(let t of c?[-1.01,-1,-.93,-.74,-.4,0,.4,.74,.93,1,1.01]:[-1.01,-.78,0,.78,1.01])d.push(e+t*u);d=w1(d.filter(e=>Math.abs(e)<=s));let f=e=>x1(a,l1,.5+e[0]/i.L,1-e[1]/i.H),p=d.map(e=>{let t=Math.min(Math.abs(e-i.rx),Math.abs(e-i.fx)),n=T1(i,e),r=t<=u+1e-4?i.r+Math.sqrt(Math.max(0,u*u-t*t)):i.clr+.05*Math.max(0,1-(s-Math.abs(e))/.12),a=Math.min(r,n-.055),o=Math.min(i.rs,(n-a)*.55),d=l(e),f=[[e,a,d-(r<=i.clr+.05?.04:0)]];return c&&f.push([e,a+(n-o-a)*.25,d-.009],[e,a+(n-o-a)*.72,d+.004]),f.push([e,n-o,d]),c&&f.push([e,n-o*.35,d-o*.24],[e,n-.01,d-o*.85],[e,n-.003,d*.46]),f.push([e,n,0]),S1(f)}),m=p[0].length-1;C1(n,p,(e,t)=>{if(Math.min(t,m-1-t)<(c?4:1))return 1;let n=(d[e]+d[e+1])/2;return c&&i.H<1.8&&(n<i.roof[0][0]||n>i.roof.at(-1)[0])?14:0},e=>f(e),r);for(let e of[-1,1]){let t=p[e===1?p.length-1:0],i=t[m/2][1],o=t[0][1],c=[e*s,(o+i)/2,0];for(let s=0;s<=m;s++)for(let u of[c,t[e===1?(s+1)%(m+1):s],t[e===1?s:(s+1)%(m+1)]])n.p.push(u[0]+r,u[1],u[2]),n.n.push(e,0,0),n.c.push(1,1,1,1),n.uv.push(...x1(a,e===1?u1:d1,.5-e*u[2]/(2*l(u[0])),(i-u[1])/(i-o)))}for(let e of[i.rx,i.fx])if(Math.abs(e)<s)for(let t of[-1,1]){let a=t*(o-i.r*.82),s=u+.023,c=t=>[e+r+s*Math.cos(t*Math.PI/8),i.r+s*Math.sin(t*Math.PI/8),a];for(let o=0;o<8;o++)for(let s of[[e+r,i.clr,a],c(o+ +(t<0)),c(o+(t<0?0:1))])n.p.push(...s),n.n.push(0,0,t),n.c.push(.005,.006,.007,2),n.uv.push(0,0)}let h=i.roof,g=h.length-1,_=h.map(([e,t],n)=>{let r=n===0||n===g,a=Math.min(t-.01,i1(i.belt,e)-.055,T1(i,e)-.065),s=Math.max(.02,t-a),u=Math.min(i.rr,s*.45),d=l(e)-i.rs*.55,f=d-i.tum*(s-u),p=(n<=1?.065:n>=g-1?-.09:0)*(r?.7:1),m=(t,n)=>[e+p*(n/o)**2,t,n],h=[m(a,d)];return c&&h.push(m(a+(s-u)*.57,d+(f-d)*.54)),h.push(m(t-u,f)),c&&h.push(m(t-u*.33,f-u*.27)),h.push(m(t-u*.08,f-u*.88)),c&&h.push(m(t-.002,f*.47)),h.push(m(t,0)),S1(h)}),v=_[0].length-1,y=(e,t)=>Math.min(t,v-1-t)<(c?3:1)?3:e===0||e===g-1?4:0;C1(n,_,y,(e,t,n,r)=>{if(y(t,n)!==4)return f(e);let i=c?3:1;return x1(a,t===0?p1:f1,.5+(t===0?1:-1)*e[2]/(2*_[r][i][2]),t===0?1-r:r-t)},r)}var e0=`#12171c`,t0=`#b4bcc1`,n0=`#fcf5de`;function K(e,t,n,r,i,a,o=0){e.fillStyle=t,o?(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill()):e.fillRect(n,r,i,a)}function r0(e,t,n,r,i,a=i){e.fillStyle=t,e.beginPath(),e.ellipse(n,r,i,a,0,0,2*Math.PI),e.fill()}function i0(e,t,n,...r){e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.stroke()}function a0(e,t,n,...r){let i=e.createLinearGradient(0,t,0,t+n);return r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),i}function o0(e,t,n,r,i,a,o){e.font=`bold `+a+`px "Readex Pro Variable", sans-serif`,e.fillStyle=t,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,r,i,o)}function s0(e,t,n){e.save(),e.translate(t[0],t[1]),e.beginPath(),e.rect(-1,-1,t[2]+2,t[3]+2),e.clip(),n(t[2],t[3]),e.restore()}var c0={taxi:[`تاكسي`,`TAXI`],taxiold:[`تاكسي`,`TAXI`],bus:[`العتبة  ٣٥٥`,`ATABA 355`],coaster:[`رمسيس`,`RAMSES`],school:[`مدارس`,`SCHOOL BUS`],micro:[`الجيزة`,`GIZA`],suzuki:[`الموقف`,`TERMINUS`],ambulance:[`إسعاف`,`AMBULANCE`],police:[`شرطة`,`POLICE`],truck:[`يا مسهّل`,`MAKE IT EASY`],van:[`نقل سريع`,`EXPRESS`],moto:[`في السكة`,`ON THE WAY`],tuktuk:[`رزقنا على الله`,`GOD PROVIDES`],pickup:[`ربنا يستر`,`GOD PROTECT US`]};function l0(e,t,n,r){let[i,a]=c0[t]||[`القاهرة`,`CAIRO`],o=t===`school`,s=t===`taxi`||t===`taxiold`,c=s||o?`#ffc22f`:t===`ambulance`?`#ae2521`:t===`police`?`#123763`:e0,l=s||o?e0:t===`bus`?`#ffb230`:n0;K(e,c,-1,-1,n+2,r+2),s?(o0(e,l,i,n*.72,r*.44,r*.73,n*.45),o0(e,l,a,n*.24,r*.53,r*.56,n*.42)):(o0(e,l,i,n/2,r*.29,r*.56,n*.9),o0(e,l,a,n/2,r*.79,r*.37,n*.93))}function u0(e,t,n){let r=[`taxi`,`taxiold`,`micro`,`suzuki`].includes(t)?`#ee7224`:[`pickup`,`truck`,`van`].includes(t)?`#b52c1e`:t===`police`?`#25448c`:`#008cca`;K(e,e0,-1,-1,148,52),K(e,`#edece1`,3,3,140,44,2),K(e,r,3,3,140,16),o0(e,`white`,`مصر`,113,9,14,44),o0(e,`white`,`EGYPT`,34,11,13,60),i0(e,e0,2,72,19,72,47),o0(e,e0,String(100+(38+n*37)%900).replace(/\d/g,e=>`٠١٢٣٤٥٦٧٨٩`[+e]),36,33,27,56),o0(e,e0,[`س ط ب`,`و ج ن`,`ر م ع`,`ن ف ق`,`ل د هـ`][n%5],107,31,25,60);for(let t of[9,137])r0(e,`#656159`,t,26,2.5)}function d0(e,t,n,r,i,a=!1){r0(e,[`#29323b`,`#475567`,`#4f4542`,`#76746c`][i%4],t,n+2.32*r,r*1.86,r*1.58),K(e,`#5d4638`,t-r*.47,n,r*.94,r*1.44),r0(e,`#171c20`,t,n-r*.24,r*.93,r*1.15),r0(e,a?`#a07254`:`#77523c`,t+r*.25,n+r*.07,r*.76,r*.99),r0(e,`#17191f`,t,n-r*.63,r*.94,r*.59),a?i0(e,`#2a2020`,r*.21,t-r*.36,n,t+r*.81,n):r0(e,`#17191f`,t-r*.41,n-r*.17,r*.54,r*.9)}function f0(e,t,n,r){let i=o1[t],a=i.L>6,o=i.H>=1.8&&t!==`jeep`,s=i.look===`old`,c=e=>(e/i.L+.5)*n,l=e=>r*(1-e/i.H),u=n/i.L,d=l(i1(i.belt,0)),f=c(i.roof[0][0]),p=c(i.roof.at(-1)[0]);t===`taxiold`&&(K(e,n0,-1,0,c(-1.02),r),K(e,n0,c(.77),0,n,r)),K(e,a0(e,d,r-d,`#17100a30`,`#ffffff1a`,`#16100a08`,`#24180f53`,`#281d1688`),-1,d,n+2,r-d);let m=l(i.clr+.06);if(i0(e,`#19191a99`,2,0,m,n,m),s||t===`verna`||t===`jeep`||o){let t=l((i1(i.belt,0)+i.clr)*.52);K(e,e0,0,t,n,s?3:5),K(e,s?t0:`#797c80`,0,t,n,1.4)}if(t===`taxi`){let t=n/53,r=l(.746);K(e,`#fffdf4`,0,r,n,14);for(let n=0;n<53;n++)K(e,e0,n*t,r+n%2*7,t+.2,7);i0(e,e0,1,0,r-1,n,r-1),i0(e,e0,1,0,r+15,n,r+15)}if(t===`bus`||t===`micro`||t===`suzuki`||t===`coaster`){let r=d+10;i0(e,t===`micro`?`#185695`:n0,9,0,r+21,n*.32,r+21,n*.45,r+4,n,r+4),i0(e,t===`bus`?`#fead39`:`#dd7330`,2.5,0,r+13,n*.32,r+13,n*.45,r-3,n,r-3)}if(t===`ambulance`||t===`police`||t===`school`){let r=t===`ambulance`?`#b82724`:t===`police`?`#143f6d`:e0;K(e,r,0,d+13,n,14),K(e,r,0,d+7,n,3),t===`ambulance`&&(K(e,`#f9eaab`,0,0,n*.61,d+4),r0(e,r,n*.29,d*.57,26),r0(e,`#f9eaab`,n*.29+8,d*.57,22))}let h=i.roof,g=c(h[1][0])+5,_=c(h.at(-2)[0])-4,v=l(Math.min(h[1][1],h.at(-2)[1]))+4,y=t===`van`||t===`ambulance`,b=e=>l(i1(i.belt,(e/n-.5)*i.L))-(o?5:3),x=y?c(.63):f+(s?11:o?8:20),S=p-(o?11:20);e.save(),e.beginPath(),e.moveTo(x,b(x)),e.lineTo(y?x:g,v+3),e.quadraticCurveTo(y?x+6:g+14,v-5,((y?x:g)+_)/2,v-6),e.lineTo(_,v),e.lineTo(S,b(S)),e.closePath(),e.lineJoin=`round`,e.strokeStyle=s?t0:e0,e.lineWidth=6,e.stroke(),e.clip(),K(e,a0(e,v,d-v,`#17212a`,`#4f6c79`,`#9aa6a6`,`#26343f`),0,0,n,r);let C=i.pil.map(c).sort((e,t)=>e-t),w=0;for(let t of[...C,S]){let a=w?C[w-1]:x;if(t>a){let s=a+(t-a)*(i.look===`cab`?.52:.4),c=Math.min((t-a)*.182,(d-v)*.18*(i.H*n)/(r*i.L),.13*u),l=c*(r*i.L)/(i.H*n);K(e,`#21282e`,s-c*1.8,d-l*1.65,c*2.3,l*2,4),K(e,`#242b32`,s-c*1.48,d-l*3,c*1.45,l*1.6,4),(t===S||o&&w%3!=0)&&(e.save(),e.translate(s+c*.48,v+(d-v)*(.434+w%3*.052)),e.scale(1,r*i.L/(i.H*n)),d0(e,0,0,c,w),w%3==1&&o&&t!==S&&(r0(e,`#68596a`,-c*.34,0,c*.95,c*1.46),r0(e,`#6c6273`,-c*.43,c*1.27,c*1.14,c*.83)),e.restore())}w++}for(let t of C)K(e,e0,t-4,v-15,8,r),s&&K(e,t0,t-1,v-15,2,r),o&&K(e,`#151e29ba`,t,v+10,n*.3,1.6);!o&&!s&&i0(e,e0,3,x+25,b(x),g+9,v);for(let t=0;t<4;t++)i0(e,`#c3e9ff19`,12+t*4,t*153+10,d,t*153+60,0);K(e,a0(e,v,d-v,`#0b15239c`,`#4a748532`,`#0e22337d`),0,0,n,r),e.restore(),i0(e,s||t===`lux`?t0:e0,2,x,b(x)+2,S,b(S)+2);for(let[n,r]of i.doors.entries()){let l=c(r),d=n===i.doors.length-1&&!o?10:0;if(i0(e,`#201c1b9c`,1.3,l,b(l)+3,l,m-16,l+d,m),i0(e,`#ffffff5e`,.85,l+1.6,b(l)+3,l+1.6,m-16),n&&(!a||n%2)){let n=Math.max(10,u*.16),r=l+n*.34,i=b(l)+10;K(e,`#18191aca`,r-1,i,n+2,5,2),K(e,s||t===`lux`?t0:`#a3a5a4`,r,i,n,2.4,1)}}if(o&&!a&&i.pil.length&&i0(e,`#25282a`,2,12,d+2,c(-.48),d+2),a){for(let t=0;t<6;t++)i0(e,e0,1.5,4,d+5+t*3,51,d+5+t*3);for(let t=0;t<i.doors.length;t+=2){let n=c(i.doors[t+1]),r=c(i.doors[t]);K(e,e0,n,v,r-n,m-v);for(let t=0;t<2;t++)K(e,a0(e,v,m-v,`#1a2830`,`#657d89`,`#16222e`),n+3+t*(r-n)/2,v+3,(r-n)/2-6,m-v-12,3)}}for(let n of[i.fx,i.rx])Math.abs(n)<i.L/2&&(e.beginPath(),e.ellipse(c(n),l(i.r),u*i.r*1.15,r/i.H*i.r*1.15,0,Math.PI,Math.PI*2),e.strokeStyle=t===`suv`||t===`jeep`?e0:`#30231f69`,e.lineWidth=t===`suv`||t===`jeep`?9:3,e.stroke());for(let t of[!0,!1]){let a=t?n:0,c=t?-1:1,d=i.clr+.05,f=l(d+(T1(i,(t?1:-1)*i.L/2)-d)*(t?.7:s?.62:o?.58:.705)),p=(s?.087:o?.118:t?.36:.32)*u,m=r/i.H*(o&&!t?.273:.153);e.beginPath(),e.moveTo(a,f-m*.61),e.lineTo(a+c*p,f-m*(s||o?.63:1.11)),e.lineTo(a+c*p*.88,f+(s||o?.41:-.21)*m),e.lineTo(a,f+m*.41),e.closePath(),e.fillStyle=a0(e,f-m,m*1.5,...t?[`#6e797f`,`#f0eee1`,`#f5a124`]:[`#6d1016`,`#e02d2b`,`#9a0812`]),e.fill(),e.lineWidth=1,e.strokeStyle=`#333337`,e.stroke()}}function p0(e,t,n,r,i,a=!1){let o=o1[t]?.H>1.8,s=i?181:66;if(!i&&(t===`van`||t===`ambulance`)){for(let i of[-1,1]){let a=n/2+i*n*.23;K(e,`#171d255c`,a-48,8,96,r-12,6),K(e,t===`ambulance`?a0(e,0,r,`#567285`,`#23333d`):`#d9d9d7`,a-46,10,92,r-16,5)}i0(e,e0,2,n/2,0,n/2,r)}else{K(e,e0,3,2,n-6,r-3,10),K(e,a0(e,0,r,`#131e2c`,`#526574`,`#718592`,`#23303b`),9,7,n-18,r-15,6),K(e,`#16212bdd`,16,11,n-32,53,7),K(e,a0(e,15,49,`#233745`,`#62767c`,`#afa590`),26,17,n-52,44,6);for(let t of[55,171])i0(e,`#212831`,7,t+12,15,t,64);if(i){for(let t of[67,181])K(e,`#1a2028`,t-24,47,48,31,8),K(e,`#202530`,t-13,33,26,20,5);a||d0(e,t===`tuktuk`?125:s,39,13,1,!0),e.beginPath(),e.arc(s,69,17,Math.PI,Math.PI*2),e.lineWidth=4,e.strokeStyle=e0,e.stroke(),K(e,`#252427`,30,67,190,11,4);for(let t=0;t<55;t++)r0(e,`#a07a47`,32+t*3.4,67+Math.sin(t*3),2,1.5);K(e,e0,108,13,33,8,2);for(let t=0;t<10;t++)r0(e,t%2?`#edc769`:`#41241c`,125+Math.sin(t*.6)*1.3,22+t*2.6,1.5);i0(e,`#a1331b`,4,125,46,125,54);for(let t of[34,123])i0(e,e0,2.3,t,81,t+42,74,t+82,72);(t===`bus`||t===`coaster`||t===`micro`||t===`school`||t===`suzuki`)&&(e.save(),e.translate(12,9),l0(e,t,t===`bus`?225:82,t===`bus`?21:24),e.restore())}else{if(o&&t!==`jeep`)for(let t=0;t<4;t++){let n=44+t*51;r0(e,`#141c23`,n,44+t%2*6,10,9),K(e,`#1e272f`,n-17,51+t%2*6,34,20,5)}else{a||d0(e,s,41,12,1);for(let t of[67,181])K(e,`#161e27`,t-29,56,58,19,8),K(e,`#222933`,t-20,42,40,23,7)}K(e,`#151c23`,14,67,222,13,5),(t===`taxi`||t===`taxiold`)&&(K(e,`#e2d7ba`,90,56,29,12,2),K(e,`#786555`,91,60,28,3),r0(e,`#f8f3e9`,103,55,6,4));for(let t=0;t<7;t++)K(e,`#dca57542`,13,20+t*8,224,.85)}i0(e,`#ecf4ff15`,23,40,81,97,8),i0(e,`#ecf4ff15`,8,64,81,121,8),K(e,a0(e,7,r-15,`#10233393`,`#2664882b`,`#1018214d`),8,6,n-16,r-13,6)}}function m0(e,t,n,r,i){let a=o1[t],o=a.look===`old`,s=a.H>1.8;if(t===`taxiold`&&K(e,n0,-1,-1,n+2,r+2),K(e,a0(e,0,r,`#37261836`,`#ffffff05`,`#26190c0f`,`#281d1677`),0,0,n,r),i){let r=o?226:t===`jeep`?138:t===`lux`?124:s?131:99,i=(n-r)/2,a=o?17:s?16:8;if(K(e,t0,i-3,a-2,r+6,o?41:36,6),K(e,e0,i,a,r,o?37:32,4),t===`lux`||t===`jeep`)for(let n=6;n<r-4;n+=t===`jeep`?16:6)K(e,t0,i+n,a+2,t===`jeep`?7:2,28);else for(let t=0;t<5;t++)K(e,t===1?t0:`#545a5f`,i+4,a+4+t*6,r-8,t===1?3:1);K(e,e0,50,68,150,18,6);for(let t=0;t<3;t++)K(e,`#44464b`,55,71+t*5,140,1);for(let t of[15,206])K(e,e0,t,67,30,16,4),r0(e,`#b1a478`,t+15,75,6,5)}else{if(K(e,`#181a1b58`,75,26,100,37,6),t===`taxi`)for(let t=0;t<31;t++)K(e,e0,t*8.08,3+t%2*5,8.1,5);i0(e,`#302821ad`,2,36,0,52,55,70,61,180,61,198,55,214,0);let i=o?1:t===`lux`?.91:.43;K(e,a0(e,15,8,`#565353`,`#fff9e6`,`#5f6668`),125-104*i,16,208*i,o?5:7,2),o&&r0(e,e0,125,21,4),t===`lux`&&K(e,`#9a1721`,14,25,222,3),K(e,`#1b171861`,0,64,n,2);for(let t of[15,205])K(e,`#9d0e13`,t,73,30,6,2);(t===`ambulance`||t===`van`)&&i0(e,e0,2,125,0,125,r)}}function h0(e,t){e.translate(106,106);let n=e.createRadialGradient(0,0,58,0,0,106);[`#07090b`,`#212226`,`#121417`,`#28292a`,`#0c0d0f`].forEach((e,t)=>n.addColorStop(t/4,e)),r0(e,n,0,0,108);for(let t=0;t<80;t++)e.rotate(Math.PI/40),K(e,`#131619`,-1,96,2,9);let r=t===0?10:t===1?6:t===2?12:16;r0(e,t0,0,0,69),r0(e,`#484b4b`,0,0,65),r0(e,`#c5c5bf`,0,0,62),r0(e,t===0?`#747570`:e0,0,0,58);for(let n=0;n<r;n++)e.rotate(Math.PI*2/r),t===0?r0(e,e0,0,49,10,7):(i0(e,t===3?`#cf9d69`:`#989da1`,t===3?4:14,0,8,6,60),i0(e,`#dbdfe2`,t===3?1:4,-4,12,2,60));r0(e,a0(e,-33,66,`#f2ece0`,`#747e86`,`#d6d7d5`),0,0,t===0?39:26);for(let t=0;t<5;t++)e.rotate(Math.PI*.4),r0(e,e0,0,18,3.5);r0(e,`#444951`,0,0,12),r0(e,`#b9b8b4`,0,0,8)}function g0(e){for(let t=0;t<4;t++)s0(e,v1(t),(n,r)=>{if(K(e,e0,-1,-1,n+2,r+2),t===3){K(e,`#dbd8c3`,4,4,n-8,r-8,4);for(let t=0;t<3;t++){let n=8+t*76;K(e,a0(e,8,r-16,`#8d0f12`,`#ff291e`,`#9f0a10`,`#e83616`),n,8,73,r-16,2)}for(let t=10;t<n-8;t+=5)K(e,`#fff7db55`,t,10,2,r-20);K(e,`#610a06`,8,53,n-16,4);return}let i=t===1,a=t===2;if(K(e,a0(e,5,r-10,...i?[`#63000c`,`#fc4346`,`#ae0016`,`#fa2736`,`#690108`]:a?[`#d65808`,`#ffd375`,`#ec6908`]:[`#61696d`,`#fafcf8`,`#889199`,`#f9f5d9`,`#837e73`]),5,5,n-10,r-10,15),!a)for(let t of[67,174])r0(e,i?`#9f0016`:`#555961`,t,50,42,39),r0(e,i?`#ed2331`:`#deded5`,t,50,35,33),r0(e,i?`#9d0313`:`#8c9599`,t,50,21,22),r0(e,i?`#fe3b40`:`#fff8db`,t,50,15);for(let t=0;t<29;t++)K(e,`#ffffff32`,9+8*t,10,2,80);K(e,`#ffffff6f`,16,14,n-32,5)});s0(e,y1,(t,n)=>{K(e,`#116579`,0,0,t,n);for(let t=0;t<2;t++)for(let n=0;n<6;n++){let r=4+n*41,i=4+t*102;K(e,`#fecc58`,r,i,38,99,4),K(e,`#ac3121`,r+3,i+4,32,91,3),i0(e,n0,3,r+19,i+8,r+33,i+49,r+19,i+90,r+5,i+49,r+19,i+8),r0(e,`#2ea698`,r+19,i+49,10,19),r0(e,n0,r+19,i+49,8,5),r0(e,e0,r+19,i+49,4)}}),s0(e,b1,(t,n)=>{K(e,`#322013`,-1,-1,t+2,n+2);for(let n=0;n<5;n++)K(e,n%2?`#ae6d32`:`#bc864e`,0,n*43,t,36);for(let r of[5,t-28]){K(e,`#d79e5e`,r,0,23,n);for(let t=0;t<5;t++)r0(e,e0,r+12,18+t*43,4)}})}var _0,v0=0;function y0(e=1){if(v0++,_0)return _0;let t=document.createElement(`canvas`);t.width=2560*e,t.height=2240*e;let n=t.getContext(`2d`);n.scale(e,e);for(let e=0;e<25;e++){if(n.save(),n.translate(e%5*512,Math.floor(e/5)*448),e===22)for(let e=0;e<4;e++)s0(n,_1(e),()=>h0(n,e));else if(e===23)g0(n);else if(e===24){for(let e=0;e<5;e++)for(let t=0;t<3;t++)s0(n,[4+168*t,4+56*e,146,50],()=>u0(n,[`sedan`,`taxi`,`truck`][t],24+e+t*5));s0(n,f1,(e,t)=>p0(n,`sedan`,e,t,!0,!0)),s0(n,p1,(e,t)=>p0(n,`sedan`,e,t,!1,!0))}else{let t=s1[e];if(o1[t]){s0(n,l1,(e,r)=>f0(n,t,e,r));for(let e of[!0,!1])s0(n,e?u1:d1,(r,i)=>m0(n,t,r,i,e))}for(let e of[!0,!1])s0(n,e?f1:p1,(r,i)=>p0(n,t,r,i,e));s0(n,m1,()=>u0(n,t,e)),s0(n,h1,(e,r)=>l0(n,t,e,r)),s0(n,g1,(e,t)=>{K(n,`#12232b`,-1,-1,e+2,t+2),o0(n,`#ffda6a`,`الصبر مفتاح الفرج`,e/2,14,24,e-6),o0(n,n0,`PATIENCE BRINGS RELIEF`,e/2,39,15,e-6)})}n.restore()}return _0=new cl(t),_0.flipY=!1,_0.colorSpace=mt,_0.anisotropy=e<.7?1:4,_0}var q={uTime:{value:0},uCityHour:{value:12},uNight:{value:0},uSun:{value:new B(0,1,0)},uFogA:{value:new H},uFogB:{value:new H},uSkyTop:{value:new H},uSolar:{value:new B},uWeather:{value:new B},uMistA:{value:new H},uMistB:{value:new H},uExposure:{value:1},uHeadY:{value:0},uDen:{value:.0018},uHead:{value:new tr(0,0,0,1)},uHeadOn:{value:0},uWet:{value:0},uSee:{value:1},uTaxi:{value:new B},uNoise:{value:null},uFac:{value:null},uShop:{value:null}},b0=`uniform float uTime,uNight,uDen,uHeadOn,uWet;uniform vec3 uSun,uFogA,uFogB,uSkyTop;uniform vec4 uHead;uniform sampler2D uNoise;varying vec3 vWP;
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
uniform vec3 uMistA,uMistB,uSolar,uWeather;
uniform float uExposure,uHeadY;
vec3 headlight(vec3 p){
  if(uHeadOn<.01) return vec3(0.);
  vec2 d=p.xz-uHead.xy;
  float f=dot(d,uHead.zw);
  if(f<=0. || f>74.) return vec3(0.);
  float y=p.y-uHeadY;
  float s=abs(d.x*uHead.w-d.y*uHead.z);
  float gate=smoothstep(.1,2.4,f)*(1.-smoothstep(.65,1.25+max(f,0.)*.055,y))*smoothstep(-1.,-.1,y);
  float beam=1.-smoothstep(.34+f*.09,.69+f*.29,abs(s-.65));
  float spill=1.-smoothstep(.8,1.2+max(f,0.)*.56,s);
  return vec3(1.,.84,.59)*gate*(beam*2.6+spill*.54)*uHeadOn/(1.+.003*f*f);
}
// Gentle shoulder for sunlit limestone, with a near-linear toe so dark paint,
// shutters and road markings retain their differences under sodium lamps.
vec3 film(vec3 c){
  c=max(c*uExposure,vec3(0.));
  return c*(1.6*c+.39)/(c*(1.6*c+.81)+.43);
}`,x0=W.shadowmap_pars_fragment.replace(/float getShadow\( sampler2DShadow[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`float getShadow(sampler2DShadow tex, vec2 size, float strength, float bias, float radius, vec4 pos){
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
  `);function S0(e,t,n){let r=n.startsWith(`ground`)&&t.vp?.includes(`aK`);return e.onBeforeCompile=e=>{Object.assign(e.uniforms,q,t.uni||{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;uniform float uTime;${t.vp||``}${r?`varying float wetAsphalt;`:``}`).replace(`#include <beginnormal_vertex>`,t.nor?t.nor:`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vm||``}${r?`float roadKind=floor(aK.a*255.+.5);wetAsphalt=(roadKind==2. || roadKind==3. || roadKind==11.)?1.:0.;`:``}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWP=(modelMatrix*q).xyz;}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${b0}
${t.fp||``}${r?`varying float wetAsphalt;`:``}`).replace(`#include <shadowmap_pars_fragment>`,x0).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.col||``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headlight(vWP);
${t.emi||``}`).replace(`#include <opaque_fragment>`,`${t.out||``}
#include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb=film(gl_FragColor.rgb);`).replace(`#include <fog_fragment>`,`{
          vec3 fd=vWP-cameraPosition;
          float dl=max(length(fd),.001);
          fd/=dl;
          float depth=dl*uDen${t.fogMul||``};
          depth*=1.-.35*smoothstep(12.,80.,vWP.y)*uWeather.z;
          if(uWeather.y>.01){
            vec2 wind=vec2(uTime*.04,uTime*.012);
            float gust=texture2D(uNoise,(cameraPosition.xz+fd.xz*min(dl,65.))*.004+wind).r;
            depth*=1.+(gust-.48)*uWeather.y*.78;
          }
          float transmission=exp(-depth*(.18+.76*depth));
          float sg=max(dot(fd,uSolar),0.);
          vec3 mist=mix(uMistA,uMistB,sg*sg*sg*sg);
          gl_FragColor.rgb=mix(mist,gl_FragColor.rgb,transmission);
          // Ground layers intentionally skip depth writes. Pack a compressed
          // distance here for contact shading and flag the wet asphalt range.
          gl_FragColor.a=${t.alpha||`.5+.5*dl/(dl+16.)`};
          ${r?`if(uWet>.01 && wetAsphalt>.5) gl_FragColor.a-=.5;`:``}
        }`)},e.customProgramCacheKey=()=>n,e}var C0=`varying vec4 vR;varying vec4 vK;float k;vec3 nz;`,w0=`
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
diffuseColor.rgb=c;`,T0=`
{float cd=abs(vR.z);float hw=mod(cd+.01,128.)/4.;if((k==2.)&&uNight>.02){float a=mod(vR.x-15.,60.),b=mod(vR.x-45.,60.);a=min(a,60.-a);b=min(b,60.-b);vec2 p=vec2(a,vR.y-hw+1.),q=vec2(b,vR.y+hw-1.);float g=exp(-dot(p,p)*.012)+exp(-dot(q,q)*.012);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.35,.82,.38)*g*uNight*2.4;}
 else if(uNight>.02)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*(k==3.?.9:k==11.||k==0.||k==1.?.34:.1);}`,E0=`{vec3 vd=normalize(vWP-cameraPosition);float fr=pow(1.-max(-vd.y,0.),4.);float pd=smoothstep(.45,.62,texture2D(uNoise,vWP.xz*.03).r);float w=min(1.,uWet*1.25)*gl*(.45+.55*pd);float f2=.08+.92*pow(1.-max(-vd.y,0.),2.6);vec3 rf=mix(uFogA*uFogA,uSkyTop*uSkyTop,.35)*1.15+vec3(1.,.62,.3)*uNight*(.1+.5*pow(texture2D(uNoise,vec2(vWP.x*.05+vWP.z*.05,.3)).r,3.));outgoingLight=mix(outgoingLight,mix(outgoingLight*.42,rf,f2*(.45+.45*pd)),w);
float sp=pow(max(dot(reflect(vd,vec3(0.,1.,0.)),uSun),0.),24.);outgoingLight+=vec3(1.,.75,.45)*sp*gl*(1.-uNight)*(.16+uWet*.6);}`;function ev(e){let t=new iu({color:0xffffff,side:e?2:0,depthWrite:e});return t.fog=!0,S0(t,{vp:`attribute vec4 aR;attribute vec4 aK;varying vec4 vR;varying vec4 vK;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,vm:`vR=aR;vK=vec4(pow(aK.rgb,vec3(2.2)),aK.a);`,fp:C0+`float gl0;`,col:w0.replace(`float gl=0.;`,`gl0=0.;`).replace(/gl=1\./g,`gl0=1.`),emi:T0,out:E0.replace(/\bgl\b/g,`gl0`)},`ground`+e)}function tv(e=!1,t=1){let n=new iu({color:0xffffff});n.addEventListener(`dispose`,function e(){n.removeEventListener(`dispose`,e),--v0===0&&(_0?.dispose(),_0=void 0)});let r=`varying vec4 vP,vS,vBody;varying vec3 vI,vN2;varying vec2 vUvCar,vWear;`;return S0(n,{uni:{uCar:{value:y0(t)}},vp:r+`
      attribute vec4 aP,aRig,iSt,iDmg,iDyn;attribute vec3 iCol;
      vec3 wheelTurn(vec3 p){
        float a=iDyn.x,b=aRig.w>1.5?iDyn.y:0.;
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.xz;
        return p;
      }`,nor:`vec3 objectNormal=aRig.w>0.?wheelTurn(normal):normal;`,vm:`
      vP=aP;vI=iCol;vS=iSt;vUvCar=uv;vWear=iDyn.zw;
      vN2=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);
      vBody=vec4(position,0.);
      // Tile 24 has alternate registration numbers and empty parked cabins.
      vec2 tile=floor(uv*5.);
      float model=tile.y*5.+tile.x;
      if(aP.w==15.&&iDyn.w>0.&&model!=21.){
        float commercial=model==4.||model==5.||model==11.||model==12.?1.:
                         model==7.||model==13.||model==19.?2.:0.;
        vUvCar=uv+(vec2(4.)-tile)*.2+vec2(commercial*168.,-390.+56.*floor(iDyn.w*5.))/vec2(2560.,2240.);
      }else if(aP.w==4.&&iSt.w<.5&&model!=19.&&model!=20.){
        vUvCar=uv+(vec2(4.)-tile)*.2;
      }
      if(aP.w==14.)vP.x=position.z*aRig.z;
      if(aRig.w<0.){
        // Opposite pairs of hooves swing together. Lift during recovery only.
        float stride=-iDyn.x*1.65+aRig.z*1.571;
        float reach=clamp((aRig.y-position.y)/.8,0.,1.);
        transformed.x+=.175*sin(stride)*reach;
        transformed.y+=.115*max(0.,cos(stride))*reach;
      }else if(aRig.w>0.){
        transformed=wheelTurn(position-aRig.xyz)+aRig.xyz;
      }else if(dot(iDmg,vec4(1.))>.001){
        vec3 q=position*aRig.xyz;
        float endHit=smoothstep(.46,1.,abs(q.x))*(q.x>0.?iDmg.x:iDmg.y);
        float sideHit=smoothstep(.46,1.,abs(q.z))*(q.z>0.?iDmg.w:iDmg.z);
        float crush=max(endHit,sideHit)*(1.-.65*smoothstep(.54,.99,q.y));
        float fold=sin(position.y*15.+position.x*7.+position.z*5.);
        transformed.x-=sign(q.x)*endHit*(.32+.044*fold);
        transformed.z-=sign(q.z)*sideHit*(.22+.041*fold);
        transformed.y+=crush*(.052*fold+.051);
        if(aP.w==11.){
          transformed.x+=sign(q.x)*.046*endHit;
          transformed.y-=endHit*(.145+.156*q.z);
        }
        if(aP.w==15.||aP.w==5.||aP.w==6.||aP.w==8.||aP.w==9.)
          transformed.x+=sign(q.x)*.043*endHit;
        vBody.w=crush;
      }`,fp:r+`
      uniform sampler2D uCar;uniform float uSee;uniform vec3 uTaxi;
      float pk,glass,gloss,damage;`,col:`
      pk=floor(vP.w+.5);damage=vBody.w;
      vec3 c=vP.rgb;
      glass=0.;gloss=0.;
      if(pk==14.||pk==0.||pk==1.||pk==3.||pk==4.||pk==11.){
        c=pk==11.?(vP.r>.7?vI:vP.rgb):vI;
        gloss=1.;
        if(pk==14.){
          float seam=abs(abs(vP.x)-.67);
          float fw=max(.001,fwidth(vP.x));
          float line=1.-smoothstep(.001,.006+fw,seam);
          c*=1.-line*min(.68,.008/fw);
        }
        if(pk==1.||pk==3.||pk==4.){
          vec4 ink=texture2D(uCar,vUvCar);
          if(vWear.x>.76 && vBody.x>-.94 && vBody.x<-.24 && vBody.y<.9 && vBody.z<0.)
            c=mix(c,vec3(.22,.24,.26),.36);
          if(pk==3.&&vS.w<.5)ink.rgb=mix(ink.rgb,vec3(.036,.061,.08),.81);
          c=mix(c,ink.rgb,ink.a);
          if(pk==3.||pk==4.)glass=ink.a;
        }
      }else if(pk==15.||(pk>=5.&&pk<=10.))c=texture2D(uCar,vUvCar).rgb;
      if(gloss>.0||damage>.02){
        vec2 coord=vBody.xz+vBody.y*vec2(.71,1.18);
        float dust=texture2D(uNoise,coord*.19).r;
        float dirt=vWear.x*(.06+.55*(1.-smoothstep(.22,.82,vBody.y)))*(.25+dust);
        c=mix(c,vec3(.36,.255,.156),dirt);gloss*=1.-dirt;
        if(damage>.02){
          float gouge=texture2D(uNoise,vec2((vBody.x+vBody.z)*.13,vBody.y*2.5)).b;
          float scratch=smoothstep(.69,.77,gouge+damage*.2);
          c=mix(c,vec3(.055,.046,.04)+.31*step(.72,gouge),scratch*min(1.,damage*2.));
          if(pk==6.||pk==8.||pk==9.)c*=1.-smoothstep(.28,.72,damage)*.93;
          gloss*=1.-damage*.8;
        }
      }
      diffuseColor.rgb=c*(.62+.38*smoothstep(.13,.55,vBody.y));`,emi:`
      float on=vS.w*(1.-smoothstep(.46,.83,damage+(vBody.z<0.?.14:0.)));
      if(pk==6.)totalEmissiveRadiance+=vec3(1.,.89,.62)*uNight*2.1*on;
      else if(pk==8.)totalEmissiveRadiance+=vec3(.94,.002,.001)*(uNight*.37+vS.x*1.06)*on*(.46+.74*diffuseColor.r);
      else if(pk==10.)totalEmissiveRadiance+=diffuseColor.rgb*uNight*max(vS.z,0.)*1.4;
      else if(pk==9.&&(abs(vS.y)>1.5||vS.y*vBody.z>.001))
        totalEmissiveRadiance+=vec3(1.,.34,.012)*step(.5,fract(uTime*1.52))*2.3*(1.-damage*.8);
      else if(pk==12.||pk==13.)totalEmissiveRadiance+=vS.w*diffuseColor.rgb*step(.5,fract(uTime*2.9+pk*.5))*4.;
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.73,.52)*uNight*.36;`,out:`if(gloss>.01){
      vec3 vd=normalize(vWP-cameraPosition),n=normalize(vN2),r=reflect(vd,n);
      float fr=pow(1.-max(dot(-vd,n),0.),3.);
      float g=(.034+.119*glass+.324*fr+uWet*.05)*gloss;
      vec3 env=mix(uFogA*uFogA*.85,uSkyTop*uSkyTop,smoothstep(-.05,.55,r.y));
      env=mix(vec3(.076,.061,.05)*(1.-uNight*.8),env,smoothstep(-.22,.04,r.y));
      outgoingLight=mix(outgoingLight,env,g);
      outgoingLight+=vec3(1.,.85,.6)*pow(max(dot(r,uSun),0.),54.+glass*66.)*(1.-uNight)*gloss*(.62+glass*.55);
    }`},`car`+e)}function nv(e=!1){let t=new iu({color:0xffffff,vertexColors:!0,transparent:!0});return t.fog=!0,S0(t,{vp:`uniform float uSee;uniform vec3 uTaxi;varying float cover;`,fp:`varying float cover;`,alpha:`cover`,vm:`
        ${e?`transformed.x+=sin(uTime*1.3+instanceMatrix[3].x)*.03*transformed.y;`:``}
        cover=1.;
        vec3 base=instanceMatrix[3].xyz-cameraPosition;
        if(uSee>.5 && dot(base,base)<256.){
          vec3 segment=uTaxi-cameraPosition;
          float t=clamp(dot(base.xz,segment.xz)/max(.01,dot(segment.xz,segment.xz)),0.,1.);
          float d=length(base.xz-segment.xz*t);
          float height=segment.y*t-base.y;
          float radius=${e?`mix(.38,1.95,smoothstep(1.45,3.,height))`:`.38`};
          if(height>0. && height<8.)cover=smoothstep(radius,radius+.8,d);
          if(cover<.002)transformed=vec3(0.);
        }`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*uNight*.22;`},`prop`+e)}function rv(e=.55){let t=new iu({color:0xffffff,vertexColors:!0});return t.fog=!0,S0(t,{emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*uNight*.62;`,fogMul:`*`+e.toFixed(2)},`land`+e)}var iv={BALC:20,BALC2:21,BLANK:22,BRICK:23,STONE:24,ROOF:25,SOLID:26,FENCE:27,GLASS:28,SHOP:32,SHOPS:24,ADS:8},av=[[136,128,118],[146,126,104],[140,131,119],[150,140,122],[128,128,106],[190,166,126],[166,158,120],[156,134,106],[200,180,142],[194,168,126]],ov=function(e){return e[e.Entry=0]=`Entry`,e[e.Gate=1]=`Gate`,e[e.Balcony=2]=`Balcony`,e[e.Loggia=3]=`Loggia`,e[e.Laundry=4]=`Laundry`,e[e.Bay=5]=`Bay`,e[e.AC=6]=`AC`,e[e.Moulding=7]=`Moulding`,e[e.Arcade=8]=`Arcade`,e[e.Shop=9]=`Shop`,e[e.Awning=10]=`Awning`,e[e.Dish=11]=`Dish`,e[e.Screen=12]=`Screen`,e[e.Lintel=13]=`Lintel`,e[e.Frame=14]=`Frame`,e[e.Coping=15]=`Coping`,e[e.Rubble=16]=`Rubble`,e}({}),J=(e,t=0,n=1)=>e<t?t:e>n?n:e,sv=(e,t,n)=>e+(t-e)*n,cv=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},lv=(e,t,n,r)=>sv(e,t,1-Math.exp(-n*r)),uv=(e,t)=>{let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function dv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var fv=(e,t)=>{let n=Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},pv=(e,t=Math.random())=>e[Math.min(e.length-1,t*e.length|0)];function mv(e,t,n){let r=1e9,i=0;for(let a=0;a<e.length;a++){let o=Math.hypot(t-e[a].x,n-e[a].z)/e[a].r;o<r&&(r=o,i=a)}return i}var hv=0xffffff,gv=0xf2e9da,_v=4471602,vv=class{positions=[];uv=[];colors=[];normals=[];indices=[];vertex(e,t,n,r,i,a,o,s,c,l){this.positions.push(e,t,n),this.uv.push(r,i),this.normals.push(128+127*a,128+127*o,128+127*s,0),this.colors.push(c>>16,c>>8&255,c&255,l)}face(e,t,n,r,i,a,o=hv){let s=this.positions.length/3;for(let s=0;s<4;s++){let c=+(s===1||s===2),l=+(s>1);this.vertex(e+(c-.5)*r,t+l*i,n,c,l,0,0,1,o,a)}this.indices.push(s,s+1,s+2,s,s+2,s+3)}box(e,t,n,r,i,a,o=hv,s=0,c=0){let l=new fl(r,i,a).rotateX(c).rotateZ(s).translate(e,t+i/2,n);this.add(l,o)}add(e,t){let n=this.positions.length/3,r=e.attributes.position,i=e.attributes.normal;for(let e=0;e<r.count;e++)this.vertex(r.getX(e),r.getY(e),r.getZ(e),0,0,i.getX(e),i.getY(e),i.getZ(e),t,iv.SOLID);if(e.index)for(let t of e.index.array)this.indices.push(n+t);else for(let e=0;e<r.count;e++)this.indices.push(n+e);e.dispose()}finish(){let e=new go;return e.setAttribute(`position`,new U(this.positions,3)),e.setAttribute(`uv`,new U(this.uv,2)),e.setAttribute(`aC`,new Ea(this.colors,4,!0)),e.setAttribute(`aN`,new Ea(this.normals,4,!0)),e.setIndex(this.indices),e}};function yv(e,t){let n=new vv,r=(e,t,r,i,a,o=gv)=>n.box(e,t,i/2,a,r,i,o);switch(e){case ov.Entry:n.face(0,.29,.045,1.96,2.9,28);for(let e of[-1,1])r(e*1.05,.28,2.9,.35,.18),r(e*1.05,.3,.45,.45,.26,9993828);n.box(0,3.1,.38,2.65,.22,.82),n.box(0,.15,.34,2.39,.15,.72,0xbba997),n.box(0,0,.5,2.55,.15,1,0xd4c2ab);break;case ov.Gate:n.face(0,0,.08,3.6,2.28,29);for(let e of[-1,1])r(e*1.9,0,2.42,.38,.32),n.box(e*1.9,2.42,.19,.46,.12,.5);n.box(0,2.25,.12,4,.15,.36);break;case ov.Balcony:case ov.Loggia:case ov.Laundry:{let r=e===ov.Balcony;n.box(0,-.12,.49,1.04,.18,1.08),n.box(0,.06,.96,1,r?.16:.74,.1,r?9733753:gv),n.box(0,.96,.96,1.01,.065,.095,_v);for(let e of[-1,1])n.box(.48*e,.06,.48,.04,r?.18:.74,.96,gv),n.box(.48*e,.96,.48,.035,.065,.96,_v),t||n.box(.48*e,.12,.43,.018,.85,.045,_v);let i=r?t?7:12:3;for(let e=0;e<=i;e++)n.box((e/i-.5)*.96,.18,.96,r?.015:.021,.79,.035,_v);if(e===ov.Laundry){n.box(0,1.23,1.14,1,.023,.025,_v);for(let e=0;e<5;e++){let t=[.67,.79,.46,.75,.61][e];n.box((e-2)*.18,1.23-t,1.14,.154,t,.035,[0xb9d2dc,0xc94632,0xf6e2b4,2643329,hv][e],Math.sin(e)*.065)}}break}case ov.Bay:n.box(0,-.15,.37,1,.2,.86),n.box(0,0,.36,1,.83,.79,gv),n.box(0,.83,.36,.99,1.91,.77,4544869),n.box(0,2.74,.36,1,.35,.79,gv);for(let e=-2;e<=2;e++)n.box(e*.245,.8,.765,.019,1.96,.045);n.box(0,2.25,.77,1,.05,.05);break;case ov.AC:if(n.box(0,0,.21,.89,.58,.39,0xd6d2cd),n.face(0,.01,.41,.88,.56,30),!t)for(let e of[-1,1])n.box(.33*e,-.05,.21,.06,.055,.49,_v);break;case ov.Moulding:n.box(0,0,.13,1,.21,.31),n.box(0,.21,.23,1,.12,.5,gv),t||n.box(0,-.12,.075,1,.07,.2,0xbba58b);break;case ov.Arcade:for(let e of[-1,1])r(e*1.84,0,2.77,1.31,.28),n.box(e*1.84,0,.7,.4,.49,1.34,0xb29472),n.box(e*1.84,2.36,.67,.46,.17,1.45,0xd0ac79);for(let e=0;e<10;e++){let t=e*Math.PI/10,r=(e+1)*Math.PI/10,i=1.75*Math.cos(t),a=1.75*Math.cos(r),o=2.52+1.32*Math.sin(t),s=2.52+1.32*Math.sin(r),c=Math.atan2(s-o,a-i);n.box((i+a)/2,(o+s)/2-.115,.69,Math.hypot(i-a,o-s)+.055,.23,1.38,e%2?gv:0xd7b98e,c);let l=n.positions.length/3;n.vertex(i,o,1.285,0,0,0,0,1,gv,iv.SOLID),n.vertex(i,4.04,1.285,0,0,0,0,1,gv,iv.SOLID),n.vertex(a,4.04,1.285,0,0,0,0,1,gv,iv.SOLID),n.vertex(a,s,1.285,0,0,0,0,1,gv,iv.SOLID),n.indices.push(l,l+1,l+2,l,l+2,l+3)}n.box(0,3.98,.71,4,.17,1.56);break;case ov.Shop:for(let e of[-1,1])r(e*.486,0,3.04,.24,.029,0xaea599);n.box(0,3.96,.17,1,.085,.41,0xb4aea2),n.box(0,2.703,.12,1,.059,.29,5589568);for(let e of[-1,1])n.box(.494*e,2.73,.114,.012,1.25,.24,7957852);n.box(0,0,.19,.98,.112,.48,9011575);break;case ov.Awning:for(let e=0;e<10;e++){let t=e%2?hv:9868169;n.box((e-4.5)*.1,-.21,.68,.1,.07,1.41,t,0,.27),n.box((e-4.5)*.1,-.56,1.34,.1,.22,.06,t)}break;case ov.Dish:n.box(0,0,0,.085,1.43,.085,_v),n.add(new pl(.65,.19,.2,t?7:12).rotateX(1.03).translate(0,1.4,0),0xddd9d0),n.box(0,1.07,.35,.04,.05,.77,_v,0,-.22);break;case ov.Screen:n.box(0,0,.3,1,1.85,.61,5321503);for(let e=-4;e<=4;e++)n.box(e*.117,0,.623,.018,1.82,.04,9990474);for(let e=0;e<5;e++)n.box(0,e*.44,.64,1,.052,.06,9198902);n.box(0,1.8,.34,1.13,.13,.8,6963497);break;case ov.Lintel:n.box(0,0,.125,1.06,.13,.31),n.box(0,2.02,.13,1.09,.15,.33);for(let e of[-1,1])r(e*.49,.12,1.9,.14,.067);break;case ov.Frame:r(0,0,1,.42,.32,0xb2aba0);break;case ov.Coping:n.box(0,0,.115,1,.12,.45);break;case ov.Rubble:{let e=dv(18);for(let t=0;t<13;t++)n.add(new gl(.12+e()*.27,0).scale(1,.48,.72).rotateY(e()*6).translate((e()-.5)*2.8,.05,e()-.5),t%3?0xb8a084:0x9c6445)}}return n.finish()}var bv=class{meshes=[];radii=[];caps=[];matrix=new or;color=new H;constructor(e,t,n){let r=n===0,i=[120,100,420,380,120,180,240,300,120,220,105,135,110,340,300,200,24],a=[104,153,116,124,83,119,68,124,110,101,110,128,100,61,112,133,55];for(let o=0;o<i.length;o++){let s=Math.ceil(i[o]*(r?.32:n===1?.67:1));this.caps.push(s),this.radii.push((a[o]*(r?.66:n===1?.86:1))**2);let c=new sc(yv(o,r),t,s);c.count=0,c.frustumCulled=!1,c.castShadow=n>0&&o!==ov.AC&&o!==ov.Lintel,c.receiveShadow=!0,e.add(c),this.meshes.push(c)}}clear(){for(let e of this.meshes)e.count=0}add(e,t,n){for(let r=0;r<e.length;r+=10){let i=e[r],a=e[r+1],o=e[r+2],s=a-t,c=o-n;if(s*s+c*c>this.radii[i])continue;let l=e[r+4],u=e[r+5],d=this.meshes[i];if(d.count>=this.caps[i]||s*l+c*u>12&&i!==ov.Dish&&i!==ov.Rubble)continue;let f=e[r+6],p=e[r+7],m=e[r+8];this.matrix.set(u*f,0,l*m,a,0,p,0,e[r+3],-l*f,0,u*m,o,0,0,0,1),d.setMatrixAt(d.count,this.matrix),d.setColorAt(d.count++,this.color.setHex(e[r+9]))}}flush(){for(let e of this.meshes)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}};function xv(e){return S0(new iu({vertexColors:!0,side:e?2:0}),{vp:`attribute vec2 blade;varying vec2 vBlade;`,fp:`uniform float uSee;uniform vec3 uTaxi;varying vec2 vBlade;`,vm:`vBlade=blade;transformed.x+=sin(uTime*1.5+instanceMatrix[3].x)*.017*max(0.,transformed.y-2.);`,col:`
      vec2 uvLeaf=vec2(vWP.x+.71*vWP.z,vWP.y+.45*vWP.z);
      vec3 leaf=texture2D(uNoise,uvLeaf*.131).rgb;
      float local=1.-smoothstep(24.,84.,distance(cameraPosition,vWP));
      vec3 speck=texture2D(uNoise,uvLeaf*.36).rgb;
      float cluster=smoothstep(.34,.72,leaf.r*.61+speck.b*.39);
      float detail=mix(1.,.57+.57*cluster+.33*speck.g,local);
      // Each palm frond carries a centre rib and combs of narrow leaflets.
      if(vBlade.x>=0.){
        float rib=abs(vBlade.y);
        float tooth=fract(vBlade.x*23.-rib*1.75);
        float gaps=smoothstep(.28,1.25,rib)*local;
        if(tooth<gaps*.71)discard;
        diffuseColor.rgb*=1.18-.4*tooth*local+.29*(1.-smoothstep(.0,.14,rib));
      }else if(diffuseColor.g>diffuseColor.b*1.3&&diffuseColor.g>diffuseColor.r*1.25){
        if(leaf.r+speck.r<local*.54)discard;
        diffuseColor.rgb*=vec3(.86+.23*cluster,.89+.19*cluster,.84);
      }
      diffuseColor.rgb*=detail*(.67+.39*leaf.r+.29*leaf.b);
      diffuseColor.rgb*=.73+.27*smoothstep(.06,1.6,vWP.y);
    `,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.20,.17,.11)*uNight;`},`tree`+e)}var Sv=class{p=[];n=[];c=[];add(e,t){e.index&&(e=e.toNonIndexed());let n=e.attributes.position,r=e.attributes.normal,i=new B,a=new B;for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e),a.fromBufferAttribute(r,e);let o=t(i,a);this.p.push(i.x,i.y,i.z),this.n.push(a.x,a.y,a.z),this.c.push(o[0],o[1],o[2])}return this}geo(){let e=new go;return e.setAttribute(`position`,new U(this.p,3)),e.setAttribute(`normal`,new U(this.n,3)),e.setAttribute(`color`,new U(this.c,3)),e}},Cv=class{p=[];n=[];c=[];geo(e,t,n){e.index&&(e=e.toNonIndexed());let r=e.attributes.position,i=e.attributes.normal;for(let e=0;e<r.count;e++){let a=n&&r.getY(e)>.5?n:t;this.p.push(r.getX(e),r.getY(e),r.getZ(e)),this.n.push(i.getX(e),i.getY(e),i.getZ(e)),this.c.push(...a)}return this}box(e,t,n,r,i,a,o,s=0){return this.geo(new fl(r,i,a).rotateY(s).translate(e,t+i/2,n),o)}cyl(e,t,n,r,i,a,o,s=7){return this.geo(new pl(i,r,a,s).translate(e,t+a/2,n),o)}ball(e,t,n,r,i,a=1){return this.geo(new _l(r,0).scale(1,a,1).translate(e,t,n),i)}wheel(e,t,n){return this.geo(new pl(n,n,.07,10).rotateX(Math.PI/2).translate(e,n,t),[.03,.03,.03])}awning(e,t,n,r,i,a,o){for(let s=0;s<6;s++){let c=new fl(r/6,.05,i).rotateX(.28).translate(e-r/2+(s+.5)*(r/6),t,n);this.geo(c,s&1?a:o)}return this}sitter(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n),s=(r,i,s,c,l,u,d)=>this.box(e+r*a+s*o,i,t-r*o+s*a,c,l,u,d,n);return s(0,.5,0,.4,.58,.24,r),s(0,.44,.22,.36,.16,.5,i),s(0,0,.44,.32,.46,.14,i),s(0,1.1,.02,.2,.24,.22,[.42,.26,.17]),s(0,1.3,0,.22,.09,.24,[.04,.03,.02]),this}chair(e,t,n,r){let i=Math.cos(n),a=Math.sin(n);this.box(e,.4,t,.44,.05,.42,r,n),this.box(e-.2*a,.42,t-.2*i,.42,.45,.04,r,n);for(let[o,s]of[[.18,.17],[-.18,.17],[.18,-.17],[-.18,-.17]])this.box(e+o*i+s*a,0,t-o*a+s*i,.04,.4,.04,r,n);return this}out(){let e=new go;return e.setAttribute(`position`,new U(this.p,3)),e.setAttribute(`normal`,new U(this.n,3)),e.setAttribute(`color`,new U(this.c,3)),e}},wv=[.28,.17,.08],Tv=[.55,.04,.03],Ev=[.75,.73,.68],ey=[.05,.28,.1],ty=[.05,.16,.45],ny=[.8,.5,.04],ry=(e,t,n,r,i,a=.1)=>{for(let o=0;o<9;o++)e.ball(t+(o%3-1)*a*1.8,n+(o===4?a*1.4:a*.6),r+((o/3|0)-1)*a*1.8,a,i)},iy=[{hl:1.2,hw:1,geo:()=>{let e=new Cv;e.box(0,0,-.2,2.3,2.4,1.6,ty).box(0,.95,.62,2,.9,.06,[.06,.05,.04]),e.box(0,.85,.75,2.2,.08,.4,Ev).awning(0,2.35,1.05,2.5,1.1,Tv,Ev);for(let t=0;t<9;t++)e.box(-.9+t*.22,1.35+(t&1)*.22,.68,.16,.22,.05,[Tv,ny,ey,ty,Ev][t%5]);for(let t=0;t<7;t++)e.box(-.9+t*.3,.93,.8,.2,.14,.2,[ny,Tv,Ev,ey][t%4]);return e.box(1.65,0,.2,.7,1.75,.65,Tv).box(1.65,.35,.54,.56,1.2,.03,[.35,.5,.55]),e.box(0,2.4,-.2,2.1,.45,.12,ny).box(-1.45,0,.5,.45,.95,.45,[.5,.52,.54]),e.out()}},{hl:1.2,hw:.7,geo:()=>{let e=new Cv;e.box(0,.62,0,2.3,.14,1.2,wv).box(0,.76,.6,2.3,.14,.05,ey).box(0,.76,-.6,2.3,.14,.05,ey),e.wheel(.75,.62,.34).wheel(.75,-.62,.34).wheel(-.75,.62,.34).wheel(-.75,-.62,.34),ry(e,-.8,.8,.2,[.85,.28,.02],.11),ry(e,-.15,.8,.2,[.5,.03,.03],.1),ry(e,.5,.8,.2,[.75,.6,.06],.11),ry(e,-.5,.8,-.32,[.2,.42,.06],.12),ry(e,.35,.8,-.32,[.8,.45,.1],.11),e.ball(.95,.95,.1,.2,[.06,.25,.06]).ball(.92,.95,-.35,.21,[.06,.25,.06]),e.cyl(0,.7,-.1,.03,.03,1.75,wv,5);let t=new ml(1.5,.5,8).toNonIndexed().translate(0,2.6,-.1).attributes.position;for(let n=0;n<t.count;n+=3){let r=new go;r.setAttribute(`position`,new U(Array.from(t.array).slice(n*3,n*3+9),3)),r.computeVertexNormals(),e.geo(r,n/3&1?Tv:Ev)}return e.out()}},{hl:1.6,hw:.8,geo:()=>{let e=new Cv,t=[.1,.34,.2];return e.cyl(0,0,0,.05,.05,.62,[.3,.3,.3],5).cyl(0,.62,0,.4,.4,.04,[.55,.5,.42],10),e.chair(-.8,0,Math.PI/2,t).chair(.8,0,-Math.PI/2,t).chair(1.7,-.15,.3,Ev),e.sitter(-.78,0,Math.PI/2,[.12,.2,.34],[.05,.05,.07]).sitter(.78,0,-Math.PI/2,[.55,.5,.4],[.5,.46,.38]),e.box(0,.66,0,.4,.05,.3,wv).cyl(.22,.66,.22,.03,.035,.1,[.5,.12,.02],6),e.cyl(-.35,0,.5,.11,.06,.3,[.1,.3,.4]).cyl(-.35,.3,.5,.025,.025,.42,[.6,.42,.1],5),e.ball(-.35,.76,.5,.06,[.9,.2,.02]),e.out()}},{hl:1.1,hw:.7,geo:()=>{let e=new Cv;e.box(0,.45,0,2,.75,1,ny).box(0,.62,.51,1.8,.4,.03,Tv).box(0,.7,.53,1.2,.22,.03,Ev),e.wheel(.65,.54,.36).wheel(-.65,.54,.36).wheel(.65,-.54,.36).wheel(-.65,-.54,.36),e.cyl(-.45,1.2,0,.26,.34,.3,[.55,.3,.1],10).cyl(-.45,1.5,0,.34,.12,.26,[.6,.34,.12],10),ry(e,.35,1.2,.1,[.1,.35,.08],.09),e.box(.75,1.2,0,.3,.2,.7,[.7,.5,.3]);for(let t of[-.95,.95])e.box(t,1.2,-.45,.05,1.05,.05,Tv).box(t,1.2,.45,.05,1.05,.05,Tv);return e.box(0,2.25,0,2.2,.07,1.3,Tv).box(0,2.3,.62,2.1,.3,.04,ny),e.out()}},{hl:.9,hw:.5,geo:()=>{let e=new Cv,t=[.025,.025,.03];return e.ball(0,.3,0,.42,t,.8).ball(.55,.24,.1,.34,[.05,.12,.3],.8).ball(-.5,.22,.15,.32,t,.75),e.ball(.15,.62,-.05,.3,[.4,.4,.42],.7).box(-.75,0,-.25,.5,.4,.4,[.4,.28,.15],.4),e.box(.8,0,.35,.3,.03,.3,Ev,.6),e.out()}},{hl:.3,hw:.3,geo:()=>{let e=new Cv;return e.geo(new xl(.28,.1,6,12).rotateX(Math.PI/2).translate(0,.1,0),[.03,.03,.03]),e.cyl(0,0,0,.03,.025,1,wv,5).box(0,.8,0,.34,.24,.03,Tv),e.out()}}],ay=class{scene;zones;q;chunks=new Map;pending=new Set;worker;mats;details;treeM;lampM;itemM;solid=[];propVersion=0;glow;base;dirty=!1;lx=1e9;lz=1e9;bytes=0;constructor(e,t,n,r,i){this.scene=e,this.zones=t,this.q=r,this.worker=new Worker(new URL(new URL(`worker-K9C0W6_b.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.postMessage({init:1,base:new URL(`map/`,document.baseURI).href,zones:t,tiles:n,quality:r.geo,avoid:i}),this.worker.onmessage=e=>this.got(e.data);let a=ev(!1);this.mats={G:S0(new iu({depthWrite:!1}),{vp:`attribute vec4 aK;varying vec4 vSoil;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,vm:`vSoil=vec4(pow(aK.rgb,vec3(2.2)),aK.a);`,fp:`varying vec4 vSoil;`,col:`
      float kind=floor(vSoil.a*255.+.5);
      vec2 coord=vWP.xz;
      vec3 coarse=texture2D(uNoise,coord*.0068).rgb;
      vec3 grain=texture2D(uNoise,coord*.144).rgb;
      vec3 sand=texture2D(uNoise,coord*.029).rgb;
      vec3 c=vSoil.rgb*(.79+.24*sand.r+.18*grain.b);
      if(kind==4.||kind==9.){
        float dry=smoothstep(.49,.73,coarse.r*.55+sand.r*.36+grain.b*.09);
        c=mix(c,vec3(.29,.26,.107),dry*.75);
        c*=.71+.56*grain.b;
        if(kind==9.)c=mix(c,vec3(.12,.207,.045)*(.61+.61*grain.b),smoothstep(.32,.56,coarse.r));
      }else if(kind==5.||kind==6.){
        c*=kind==5.?.82+.23*sin(coord.x*2.15+sand.r*4.):.88+.2*step(.5,fract(coord.x/11.));
      }else if(kind==10.){
        vec2 tomb=fract(coord/6.);
        c*=.82+.37*step(.2,tomb.x)*step(tomb.x,.6)*step(.15,tomb.y)*step(tomb.y,.85);
      }else if(kind==12.){
        vec2 q=coord/.52;
        q.x+=step(.5,fract(q.y*.5))*.5;
        vec2 tile=abs(fract(q)-.5);
        float vis=1.-smoothstep(.12,.42,fwidth(coord.x)+fwidth(coord.y));
        c*=1.+vis*(.14*hsh(floor(q))-.07-.23*smoothstep(.443,.49,max(tile.x,tile.y)));
        c*=mix(.78,1.08,smoothstep(.27,.69,coarse.r));
        c=mix(c,vec3(.35,.27,.18),.55*smoothstep(.58,.74,sand.r));
      }else{
        float n=.42*coarse.r+.38*sand.r+.2*grain.r;
        c*=.75+.42*n+.19*grain.g;
        c=mix(c,c*vec3(.67,.61,.51),smoothstep(.5,.72,n));
        // Tyre pairs on exposed earth, worn away in patches.
        if(c.r>c.b*1.46){
          float track=coord.x*.77+coord.y*.53+sin(coord.y*.055)*1.4;
          float edge=abs(abs(fract(track/17.)-.5)*17.-.8);
          float path=(1.-smoothstep(.09,.22,edge))*smoothstep(.36,.55,coarse.r);
          c*=1.-.19*path*(1.-smoothstep(.11,.26,fwidth(track)));
        }
      }
      diffuseColor.rgb=c;
    `,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(.21,.135,.07)*uNight;`},`terrain`),S:a,R:a,D:ev(!0),W:function(){let e=new iu({color:0xffffff,depthWrite:!1});return e.fog=!0,S0(e,{vp:`attribute vec4 aR;attribute vec4 aK;`,nor:`vec3 objectNormal=vec3(0.,1.,0.);`,col:`diffuseColor.rgb=vec3(.045,.085,.08);`,out:`{vec3 vd=normalize(vWP-cameraPosition);vec2 w=(texture2D(uNoise,vWP.xz*.018+uTime*vec2(.006,.004)).rb+texture2D(uNoise,vWP.xz*.05-uTime*vec2(.008,.01)).br-1.)*.16;vec3 n=normalize(vec3(w.x,1.,w.y));vec3 r=reflect(vd,n);float fr=.06+.94*pow(1.-max(dot(-vd,n),0.),4.);vec3 sky=mix(uFogA*uFogA,uSkyTop*uSkyTop,smoothstep(.0,.6,r.y));outgoingLight=mix(outgoingLight,sky,fr);float sp=pow(max(dot(r,uSun),0.),90.);outgoingLight+=vec3(1.,.72,.4)*sp*(1.-uNight)*2.;outgoingLight+=vec3(1.,.6,.25)*uNight*pow(max(texture2D(uNoise,vec2(vWP.x*.03,vWP.z*.004+uTime*.01)).b-.62,0.),1.)*.9;}`},`water`)}(),B:function(){let e=new iu({color:0xffffff});return e.fog=!0,S0(e,{vp:`attribute vec4 aN;attribute vec4 aC;varying vec2 vF;varying vec4 vC;varying float vSeed;`,nor:`vec3 objectNormal=aN.xyz*(255./127.)-vec3(128./127.);`,vm:`vF=uv;vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);vSeed=aN.w;
#ifdef USE_INSTANCING_COLOR
        vC.rgb*=instanceColor;
#endif`,fp:`uniform mediump sampler2DArray uFac;
      uniform mediump sampler2DArray uShop;
      varying vec2 vF;varying vec4 vC;varying float vSeed;
      uniform float uSee,uCityHour;uniform vec3 uTaxi;
      vec4 T;float ly;float closed;`,col:`ly=floor(vC.a*255.+.5);
        if(ly>=64.){
          ly-=64.;
          if(vF.y>=0.)ly=ly==2.||ly==3.||ly==23.?23.:27.;
        }
        closed=0.;
        if(ly>=32.){
          T=texture(uShop,vec3(vF,ly-32.));
          if(ly<54.){
            float h=mod(uCityHour+24.,24.);
            float late=ly==35.||ly==32.||ly==47.?2.5:0.;
            float early=ly==37.||ly==38.?3.:0.;
            float start=7.5+fract(ly*.618)*2.-early;
            float end=21.5+fract(ly*.371)*2.5+late;
            closed=(ly==34.?0.:step(end,h<start?h+24.:h));
            if(closed>.5&&vF.y<.6875&&vF.x>.04&&vF.x<.96){
              float slat=fract(vF.y*42.);
              float stain=texture2D(uNoise,vF*.28).r;
              float edge=min(vF.x-.04,.96-vF.x);
              float shade=.68+.32*stain+(.16*step(.85,slat)-.22*step(slat,.21))*(1.-smoothstep(.18,.62,fwidth(vF.y)*42.));
              shade*=.48+.52*smoothstep(0.,.12,min(edge,.6875-vF.y));
              T=vec4(mix(vec3(.155,.17,.19),vec3(.26,.22,.17),fract(ly*.47))*shade,0.);
            }
          }
        }else T=texture(uFac,vec3(vF,ly));
        vec3 bc=T.rgb*vC.rgb;
        vec2 surface=vec2(vWP.x+.78*vWP.z,vWP.y);
        vec3 grime=texture2D(uNoise,surface*.037).rgb;
        float ao=mix(.48,1.,smoothstep(0.,5.5,vWP.y))*(.86+.25*grime.r+.05*grime.b);
        if(ly<20.||ly==31.){
          vec2 cell=floor(vF*2.);
          float variation=hsh(cell+floor(vSeed*255.+.5));
          float roll=smoothstep(.0,.12,fract(vF.y*2.));
          ao*=.93+.07*roll;
          bc*=mix(vec3(1.),mix(vec3(.48,.61,.72),vec3(1.46,1.26,1.06),variation),T.a);
        }
        diffuseColor.rgb=bc*(ly>=32.?.89:ao);`,emi:`if(uNight>.01){
        if(ly>=32.){
          float signLight=ly<56.&&vF.y>.687?1.05:.60;
          totalEmissiveRadiance+=T.rgb*T.a*uNight*signLight*(1.-closed*.91);
          if(ly<54.)totalEmissiveRadiance+=vec3(1.,.66,.31)*T.a*uNight*.1*(1.-closed);
        }else if(ly<21.5||ly==28.){
          vec2 cell=floor(vF*2.);
          float h=hsh(cell+vec2(floor(vSeed*255.+.5),floor(vC.g*90.)+ly*7.));
          float t=mod(uCityHour+12.,24.);
          float occupancy=mix(.46,.042,smoothstep(10.,15.3,t));
          float on=ly==28.?.28:1.-smoothstep(occupancy-.015,occupancy+.015,h);
          float tint=fract(h*71.);
          vec3 lc=tint<.10?vec3(.60,.83,1.):mix(vec3(1.,.46,.16),vec3(1.,.81,.54),tint);
          totalEmissiveRadiance+=lc*T.a*on*uNight*(.52+.55*fract(h*147.));
        }else if(ly==24.)totalEmissiveRadiance+=(vec3(.25,.9,.45)*T.a*.8+diffuseColor.rgb*vec3(.9,.75,.45)*.5)*uNight;
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.6,.3)*exp(-vWP.y*.22)*uNight*.38;
      }`,out:`if(ly==16.||ly==17.){
        vec3 vd=normalize(vWP-cameraPosition);
        vec3 gn=normalize(cross(dFdx(vWP),dFdy(vWP)));
        vec3 r=reflect(vd,gn);
        float fr=.16+.62*pow(1.-abs(dot(vd,gn)),3.);
        vec3 sky=mix(uFogA*uFogA,uSkyTop*uSkyTop,smoothstep(-.1,.6,r.y));
        float skyline=smoothstep(.04,.08,r.y-.18*texture2D(uNoise,r.xz*1.5).r);
        vec3 env=mix(vec3(.12,.13,.14)*(1.-.86*uNight),sky,skyline);
        outgoingLight=mix(outgoingLight,env+pow(max(dot(r,uSun),0.),40.)*vec3(1.,.8,.5)*(1.-uNight),fr*(.45+.55*T.a));
      }`},`build`)}()},this.details=new bv(e,this.mats.B,r.geo);let o=xv(!1),s=xv(!0);this.treeM=Array.from({length:r.geo?10:6},(t,n)=>{let i=n%6,a=new sc(function(e,t){let n=[],r=[],i=[],a=[],o=dv(198+e),s=new B,c=new B,l=(e,t)=>{let o=e.index?e.toNonIndexed():e;for(let e=0;e<o.attributes.position.count;e++){s.fromBufferAttribute(o.attributes.position,e),c.fromBufferAttribute(o.attributes.normal,e),n.push(s.x,s.y,s.z),r.push(c.x,c.y,c.z),a.push(-1,0);let l=t(s.y);i.push(l[0],l[1],l[2])}o.dispose(),o!==e&&e.dispose()};function u(e,n,r,i,a,o,s,c=s*.6){let u=new B(i,a,o),d=new pl(c,s,u.length(),t?4:6,1,!0);d.applyQuaternion(new dn().setFromUnitVectors(new B(0,1,0),u.normalize())),l(d.translate(e+i*.5,n+a*.5,r+o*.5),()=>[.195,.134,.082])}function d(t,n,r,i,a,c,u=!1){let d=new _l(1,0),f=d.attributes.position,p=o()*6;d.rotateY(p);let m=.83+o()*.3;for(let o=0;o<f.count;o++){s.fromBufferAttribute(f,o);let l=1+Math.sin(s.x*9+s.y*7+s.z*3+p)*.18,u=e===0||e===5?.78:.96,m=e=>Math.sign(e)*Math.abs(e)**+u*l;f.setXYZ(o,t+m(s.x)*i,n+m(s.y)*a,r+m(s.z)*c),s.y+=.46,s.normalize().toArray(d.attributes.normal.array,o*3)}l(d,t=>{let r=Math.max(.17,(t-n)/a*.43+.65)*m;return u?e===4?[.6*r,.036*r,.15*r]:[.355*r,.205*r,.55*r]:e===5?[.105*r,.215*r,.033*r]:[.082*r,.183*r,.038*r]})}if(e===1||e===2){let o=e===2,s=o?8.65:6.38;if(u(0,0,0,.14,s-.86,0,o?.27:.35,o?.16:.24),!t&&!o)for(let e=1;e<11;e++)l(new pl(.401-.009*e,.367-.009*e,.158,6,1,!0).translate(.0124*e,e*.49,0),()=>[.131,.09,.06]);l(new pl(.27,.19,1.36,6,1,!0).translate(.14,s-.43,0),()=>o?[.12,.24,.058]:[.19,.126,.052]);let c=t?11:o?20:21;for(let e=0;e<c;e++){let l=e/c,u=e*2.39996,d=Math.cos(u),f=Math.sin(u),p=(o?3.5:3.28)*(1-.54*l*l),m=t?3:5,h=(e,t)=>{let o=(.035+Math.sin(e*Math.PI)*.39)*(1-l*.36)*t,c=s+(.28+l*4.46)*e+Math.sin(e*Math.PI)*(.94+l*.54)-e*e*2.16-Math.abs(o)*.64;n.push(.14+d*e*p-f*o,c,f*e*p+d*o),r.push(d*.4,.92,f*.4),a.push(e,t);let u=(.63+.55*e)*(.68+l*.5);i.push((l<.09?.235:.094)*u,(l<.09?.163:.237)*u,.049*u)};for(let e=0;e<m;e++){let n=e/m,r=(e+1)/m;if(h(n,-1),h(n,1),h(r,-1),h(r,-1),h(n,1),h(r,1),!t&&e>0)for(let e of[-1,1])h(n,e*.48),h(r-.025,e*1.51),h(r-.09,e*.56)}}if(!o&&!t)for(let e=0;e<3;e++)l(new _l(.23).scale(.88,1.78,.88).translate(.14+.39*Math.cos(e*2),s-.48,.39*Math.sin(e*2)),()=>[.47,.215,.04])}else if(e>=4){if(d(0,1.08,0,1.63,1.07,.87),e===4){d(.58,1.87,0,1.14,.77,.85),d(-.65,1.8,.13,.83,.58,.75,!0);for(let e=0;e<(t?5:14);e++)d((o()-.5)*2.7,1.82+o()*.67,(o()-.5)*1.32,.38,.345,.37,e%4!=0)}}else{let n=e===3;u(0,0,0,.12,2.62,0,.26,.16),d(0,4.73,0,2.04,1.96,2.06);let r=t?3:n?7:5;for(let e=0;e<r;e++){let i=e*6.28/r,a=Math.cos(i),s=Math.sin(i),c=n?1.95:1.32,l=(n?4.7:3.83)+o()*.93;if((!t||e<2)&&u(.08,1.94,0,a*c,l-2.1,s*c,.128,.053),d(a*c,l,s*c,n?1.84:1.48,n?1.21:1.54,n?1.95:1.43,n&&e%3!=0),!t){d(a*c*1.51,l-.24,s*c*1.4,.87,.86,.74,n&&e%2==0),d(a*(c+1.1),l+.36,s*(c+1.1),.62,.76,.67,n&&e%2!=0);let t=i+.4;d(Math.cos(t)*(c+1.06),l-.19,Math.sin(t)*(c+1.06),.53,.64,.52,n&&e%2==0)}}}let f=new go;return f.setAttribute(`position`,new U(n,3)),f.setAttribute(`normal`,new U(r,3)),f.setAttribute(`blade`,new U(a,2)),f.setAttribute(`color`,new U(i,3)),f}(i,r.geo<1||n>=6),i===1||i===2?s:o,r.trees);return a.count=0,a.castShadow=r.geo>0&&n<6,a.receiveShadow=n<6,a.frustumCulled=!1,e.add(a),a}),this.lampM=new sc(function(){let e=new Sv,t=()=>[.2,.21,.21];return e.add(new pl(.06,.11,7.6,5,1,!0).translate(0,3.8,0),t).add(new fl(2.2,.08,.08).translate(1.05,7.6,0),t).add(new fl(.75,.12,.26).translate(2.2,7.56,0),e=>e.y<7.54?[2.2,1.8,1.1]:[.22,.22,.22]),e.geo()}(),nv(),700),this.lampM.count=0,this.lampM.frustumCulled=!1,e.add(this.lampM);let c=nv();this.itemM=iy.map(t=>{let n=new sc(t.geo(),c,90);return n.count=0,n.castShadow=n.receiveShadow=r.geo>0,n.frustumCulled=!1,e.add(n),n});let l=new go;l.setAttribute(`position`,new Ta(new Float32Array(2100),3)),this.glow=new al(l,new nu({transparent:!0,depthWrite:!1,blending:2,uniforms:{uNight:q.uNight,uS:{value:600}},vertexShader:`uniform float uS;varying float vF;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(uS*2.6/-p.z,2.,90.);vF=exp(p.z*.0035)*smoothstep(1.,8.,-p.z);}`,fragmentShader:`uniform float uNight;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.6)*.5+smoothstep(.2,.0,d)*.8;gl_FragColor=vec4(vec3(1.,.72,.36)*a*vF*uNight,1.);}`})),this.glow.frustumCulled=!1,e.add(this.glow),this.base=new Cs(new yl(9e3,9e3).rotateX(-Math.PI/2),a),this.base.geometry.setAttribute(`aR`,new Ta(new Float32Array(16),4)),this.base.geometry.setAttribute(`aK`,new Ta(new Uint8Array(16),4,!0)),this.base.renderOrder=-5,this.base.frustumCulled=!1,e.add(this.base)}geom(e,t){let n=new go;if(t){let t=new _o(e.f,5),r=new _o(e.u,8);n.setAttribute(`position`,new bo(t,3,0)),n.setAttribute(`uv`,new bo(t,2,3)),n.setAttribute(`aN`,new bo(r,4,0,!0)),n.setAttribute(`aC`,new bo(r,4,4,!0))}else{let t=new _o(e.f,7);n.setAttribute(`position`,new bo(t,3,0)),n.setAttribute(`aR`,new bo(t,4,3)),n.setAttribute(`aK`,new Ta(e.u,4,!0))}return n.setIndex(new Ta(e.i,1)),n}got(e){if(e.err)return console.error(e.err);let t=e.cx+`,`+e.cz;if(e.retry){setTimeout(()=>this.pending.delete(t),2500);return}if(this.pending.delete(t),!e.r||this.chunks.has(t))return;let n={x:e.cx,z:e.cz,meshes:[],acc:e.r.acc,trees:e.r.trees,lamps:e.r.lamps,items:e.r.items},r={G:-4,W:-3,S:-2,R:-1,D:0,B:0};for(let t of[`G`,`W`,`S`,`R`,`D`,`B`]){let i=e.r[t];if(!i)continue;let a=this.geom(i,t===`B`);a.boundingSphere=new ao(new B((e.cx+.5)*256,10,(e.cz+.5)*256),t===`G`||t===`W`?184:330);let o=new Cs(a,this.mats[t]);o.renderOrder=r[t],o.receiveShadow=!0,o.castShadow=t===`B`||t===`D`,o.matrixAutoUpdate=!1,this.scene.add(o),n.meshes.push(o)}this.chunks.set(t,n),this.dirty=!0}need(e,t){let n=this.q.view,r=[],i=Math.floor((e-n)/256),a=Math.floor((e+n)/256),o=Math.floor((t-n)/256),s=Math.floor((t+n)/256);for(let c=i;c<=a;c++)for(let i=o;i<=s;i++){let a=Math.max(c*256-e,0,e-(c+1)*256),o=Math.max(i*256-t,0,t-(i+1)*256),s=Math.hypot(a,o);s<n&&r.push([s,c,i])}return r.sort((e,t)=>e[0]-t[0])}ready(e,t,n=260){let r=this.need(e,t).filter(e=>e[0]<n);return r.filter(e=>this.chunks.has(e[1]+`,`+e[2])).length/r.length}update(e,t,n=0,r=0){let i=this.need(e+n*2,t+r*2);for(let[,e,t]of i){if(this.pending.size>=4)break;let n=e+`,`+t;!this.chunks.has(n)&&!this.pending.has(n)&&(this.pending.add(n),this.worker.postMessage({cx:e,cz:t}))}for(let[n,r]of this.chunks){let i=Math.max(r.x*256-e,0,e-(r.x+1)*256),a=Math.max(r.z*256-t,0,t-(r.z+1)*256);if(Math.hypot(i,a)>this.q.view+230){for(let e of r.meshes)this.scene.remove(e),e.geometry.dispose();this.chunks.delete(n),this.dirty=!0}}if(this.base.position.set(Math.round(e/100)*100,0,Math.round(t/100)*100),this.dirty||Math.hypot(e-this.lx,t-this.lz)>19){this.dirty=!1,this.lx=e,this.lz=t,this.props(e,t);let n=av[this.zones[mv(this.zones,e,t)].style],r=this.base.geometry.attributes.aK;for(let e=0;e<4;e++)r.setXYZW(e,n[0]/255,n[1]/255,n[2]/255,0);r.needsUpdate=!0}}props(e,t){let n=new or,r=new dn,i=new B(0,1,0),a=new B,o=new B,s=Math.min(this.q.view,420),c=this.treeM.map(()=>0),l=0;this.details.clear();let u=[...this.chunks.values()].sort((n,r)=>Math.hypot((n.x+.5)*256-e,(n.z+.5)*256-t)-Math.hypot((r.x+.5)*256-e,(r.z+.5)*256-t)),d=0,f=iy.map(()=>0);this.solid.length=0,this.propVersion++;let p=this.glow.geometry.attributes.position,m=this.q.geo?116:83;for(let d=0;d<2;d++)for(let f of u){let u=f.trees;for(let f=0;f<u.length&&l<this.q.trees;f+=5){let p=u[f]-e,h=u[f+2]-t,g=p*p+h*h;if(g>m*m!=!!d||g>s*s)continue;let _=u[f+4];if(_>=4&&g>19600)continue;let v=d&&this.q.geo&&_<4?_+6:_;a.set(u[f],u[f+1],u[f+2]),r.setFromAxisAngle(i,u[f]*3.7);let y=u[f+3];o.set(y,y*(.9+(u[f+2]*7.3%1+1)%1*.32),y),this.treeM[v].setMatrixAt(c[v]++,n.compose(a,r,o)),l++}}for(let c of u){let l=Math.max(c.x*256-e,e-(c.x+1)*256,0),u=Math.max(c.z*256-t,t-(c.z+1)*256,0);l*l+u*u<50625&&this.details.add(c.acc,e,t);let m=c.items;for(let s=0;s<m.length;s+=4){let c=m[s+3],l=Math.abs(m[s]-e)+Math.abs(m[s+1]-t);l>260||f[c]>=90||(a.set(m[s],0,m[s+1]),r.setFromAxisAngle(i,m[s+2]),o.set(1,1,1),this.itemM[c].setMatrixAt(f[c]++,n.compose(a,r,o)),l<90&&this.solid.push({x:m[s],z:m[s+1],y:0,hx:Math.cos(m[s+2]),hz:-Math.sin(m[s+2]),v:0,hl:iy[c].hl,hw:iy[c].hw,kind:4,object:c,slot:f[c]-1}))}let h=c.lamps;for(let c=0;c<h.length&&d<700;c+=4)Math.abs(h[c]-e)+Math.abs(h[c+2]-t)>s*1.4||(a.set(h[c],h[c+1],h[c+2]),r.setFromAxisAngle(i,-h[c+3]),o.set(1,1,1),this.lampM.setMatrixAt(d,n.compose(a,r,o)),Math.abs(a.x-e)+Math.abs(a.z-t)<90&&this.solid.push({x:a.x,y:a.y,z:a.z,kind:4,v:0,hx:1,hz:0,hl:.11,hw:.11,radius:.11}),p.setXYZ(d++,h[c]+Math.cos(h[c+3])*2.2,h[c+1]+7.4,h[c+2]+Math.sin(h[c+3])*2.2))}this.details.flush(),this.treeM.forEach((e,t)=>{e.count=c[t],e.instanceMatrix.needsUpdate=!0}),this.itemM.forEach((e,t)=>{e.count=f[t],e.instanceMatrix.needsUpdate=!0}),this.lampM.count=d,this.lampM.instanceMatrix.needsUpdate=!0,this.glow.geometry.setDrawRange(0,d),p.needsUpdate=!0}},oy=31.2357,sy=30.0444,cy=111320*Math.cos(sy*Math.PI/180),ly=110870,uy=class{p=[];n=[];c=[];m=new or;v=new B;q=new V;add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=[1,1,1]){e.index&&(e=e.toNonIndexed()),this.m.compose(new B(n,r,i),new dn().setFromEuler(new gr(o,a,s)),new B(...c)),this.q.getNormalMatrix(this.m);let l=new H(Array.isArray(t)?t[0]:t),u=new H(Array.isArray(t)?t[1]:t);e.computeBoundingBox();let d=e.boundingBox.min.y,f=e.boundingBox.max.y,p=e.attributes.position,m=e.attributes.normal;for(let e=0;e<p.count;e++){this.v.fromBufferAttribute(p,e);let t=(this.v.y-d)/(f-d||1);this.v.applyMatrix4(this.m),this.p.push(this.v.x,this.v.y,this.v.z),this.v.fromBufferAttribute(m,e).applyMatrix3(this.q).normalize(),this.n.push(this.v.x,this.v.y,this.v.z),this.c.push(l.r+(u.r-l.r)*t,l.g+(u.g-l.g)*t,l.b+(u.b-l.b)*t)}return this}box(e,t,n,r,i=0,a=0,o=0,s=0){return this.add(new fl(e,t,n),r,i,a+t/2,o,s)}cyl(e,t,n,r,i=0,a=0,o=0,s=12,c=0){return this.add(new pl(t,e,n,s).toNonIndexed(),r,i,a+n/2,o,c)}lathe(e,t,n=0,r=0,i=0,a=16){return this.add(new vl(e.map(e=>new z(e[0],e[1])),a),t,n,r,i)}dome(e,t,n,r,i,a=1.05){let o=[];for(let t=0;t<=8;t++){let n=t/8*Math.PI/2;o.push([Math.cos(n)*e+.01,Math.sin(n)*e*a])}return o.push([.12,e*a],[.12,e*a+e*.25],[.01,e*a+e*.3]),this.lathe(o,t,n,r,i,18)}minaret(e,t,n,r,i,a,o=!1){return this.lathe(o?[[i,0],[i,r*.42],[i*1.5,r*.44],[i*1.5,r*.46],[i*.9,r*.46],[i*.9,r*.68],[i*1.35,r*.7],[i*1.35,r*.715],[i*.8,r*.715],[i*.78,r*.84],[.02,r]]:[[i*1.3,0],[i*1.3,r*.3],[i*1.7,r*.33],[i*1.7,r*.36],[i,r*.36],[i,r*.6],[i*1.5,r*.63],[i*1.5,r*.655],[i*.75,r*.655],[i*.7,r*.82],[i,r*.84],[i*.55,r*.87],[i*.7,r*.91],[.05,r]],a,e,t,n,8)}mesh(e){let t=new go;t.setAttribute(`position`,new U(this.p,3)),t.setAttribute(`normal`,new U(this.n,3)),t.setAttribute(`color`,new U(this.c,3));let n=new Cs(t,e);return n.castShadow=!0,n.receiveShadow=!0,n}},dy=(e,t,n)=>r=>{for(let i=0;i<22;i++){let a=e*(1-i/22),o=i*t/22;r.box(a,t/22+.1,a,i>16.28&&n?`#e9dcbc`:i&1?`#c9a873`:`#d2b27e`,0,o,0)}},fy=`#e8d6b0`,py=`#d8c096`,my=`#f0ece2`,hy=[{id:`tower`,ar:`برج القاهرة`,en:`Cairo Tower`,lon:31.22431,lat:30.04605,far:6e3,clear:22,solid:11,make:e=>{e.cyl(16,15,5,`#c9b89a`,0,0,0,24);let t=e=>7.2-2.6*Math.sin(Math.min(1,e/140)*Math.PI*.55);for(let n=0;n<16;n++)for(let r=0;r<26;r++){let i=5+r*5.4,a=i+5.4;for(let o of[1,-1]){let s=(n+o*r*.5)/16*6.2832,c=(n+o*(r+1)*.5)/16*6.2832,l=new B(Math.cos(s)*t(i),i,Math.sin(s)*t(i)),u=new B(Math.cos(c)*t(a),a,Math.sin(c)*t(a)),d=u.clone().sub(l),f=new fl(.5,d.length()+.3,.5).toNonIndexed();f.applyQuaternion(new dn().setFromUnitVectors(new B(0,1,0),d.normalize()));let p=l.add(u).multiplyScalar(.5);e.add(f,`#efe3c8`,p.x,p.y,p.z)}}e.cyl(4,3.2,142,`#b7a688`,0,5,0,10),e.lathe([[5,0],[8.5,6],[9.5,12],[9.5,15],[7,15],[7,20],[8.4,22],[8.4,25],[3.4,26],[3,33],[.7,34],[.5,46],[.05,47]],[`#d8c8a4`,`#f6eccf`],0,143,0,16)}},{id:`khufu`,ar:`هرم خوفو`,en:`Great Pyramid`,lon:31.1342,lat:29.9792,far:14e3,clear:160,solid:115,make:dy(230,139)},{id:`khafre`,ar:`هرم خفرع`,en:`Pyramid of Khafre`,lon:31.13075,lat:29.9761,far:14e3,clear:150,solid:107,make:dy(215,143,!0)},{id:`menkaure`,ar:`هرم منقرع`,en:`Pyramid of Menkaure`,lon:31.12832,lat:29.97252,far:12e3,clear:80,solid:52,make:dy(104,65)},{id:`sphinx`,ar:`أبو الهول`,en:`The Sphinx`,lon:31.13765,lat:29.97528,far:2500,clear:40,solid:12,make:e=>{e.box(48,9,12,py,-8,0,0).box(20,4,4,fy,24,0,5).box(20,4,4,fy,24,0,-5).box(12,13,11,fy,10,0,0),e.add(new bl(4.6,12,10),fy,14,17,0),e.box(6,9,11,py,12,12.5,0).box(5.2,6,13,`#cbb183`,11.4,13,0),e.box(1,1,5,`#a88d62`,18.3,15.2,0)}},{id:`obelisk`,ar:`مسلة ميدان التحرير`,en:`Tahrir Obelisk`,lon:31.23576,lat:30.04442,far:1800,clear:20,solid:9,make:e=>{e.cyl(12,11,1.4,`#cdbb98`,0,0,0,24).cyl(8,7.6,1.2,`#b9a47c`,0,1.4,0,24).box(4,3,4,`#b98f6c`,0,2.6,0),e.add(new pl(1.15,1.75,18,4),[`#c08f72`,`#d6a688`],0,14.6,0,Math.PI/4),e.add(new ml(1.15,1.8,4),`#f1c35a`,0,24.5,0,Math.PI/4);for(let t=0;t<4;t++){let n=t*Math.PI/2+.78;e.box(4,1.8,1.4,fy,Math.cos(n)*8.4,1.4,Math.sin(n)*8.4,-n),e.add(new bl(.9,8,6),fy,Math.cos(n)*10,4,Math.sin(n)*10)}}},{id:`museum`,ar:`المتحف المصري`,en:`Egyptian Museum`,lon:31.23355,lat:30.04782,far:1800,clear:62,make:e=>{let t=`#d98872`,n=`#e9cdb8`;e.box(110,15,66,t),e.box(114,1.4,70,n,0,15,0),e.box(112,1,68,n,0,7.4,0),e.box(26,20,12,t,0,0,33).box(28,1.5,14,n,0,20,33),e.box(9,13,1,`#5a3426`,0,0,39.3),e.add(new xl(5,1,6,14,Math.PI),n,0,13,39);for(let t of[-10,10])e.cyl(1,1,14,n,t,0,39.4);e.dome(12,`#cfc3ac`,0,16,0,.7);for(let t=-5;t<=5;t++)Math.abs(t)>1&&(e.box(5,8,.6,`#7a4436`,t*9.4,3,33.2),e.box(5,8,.6,`#7a4436`,t*9.4,3,-33.2))}},{id:`mogamma`,ar:`مجمع التحرير`,en:`Mogamma`,lon:31.23506,lat:30.04278,far:2200,clear:58,make:e=>{for(let t=-5;t<=5;t++){let n=t*.13,r=Math.sin(n)*90,i=58-Math.cos(n)*90+20;e.box(12.6,50-Math.abs(t)*1.3,20,t&1?`#d6c7a6`:`#dfd2b4`,r,0,i,-n);for(let t=1;t<13;t++)e.box(10.4,1.5,.4,`#5a5648`,r+Math.sin(n)*10.1,t*3.6,i-Math.cos(n)*10.1,-n)}e.box(24,56,16,`#e2d6ba`,0,0,-10)}},{id:`opera`,ar:`دار الأوبرا`,en:`Cairo Opera House`,lon:31.22397,lat:30.04251,far:1500,clear:45,make:e=>{e.box(70,14,50,my).box(46,22,34,my),e.dome(12,`#e6dfcd`,0,22,0,.8);for(let t=-3;t<=3;t++)e.dome(3.4,`#e6dfcd`,t*10,14,21,.8),e.box(6,9,.6,`#6a6255`,t*10,0,25.2)}},{id:`alyali`,ar:`مسجد محمد علي`,en:`Mosque of Muhammad Ali`,lon:31.25981,lat:30.02891,far:5e3,clear:60,solid:60,make:e=>{e.cyl(92,70,22,[`#a48a62`,`#c4a97c`],0,0,0,28);for(let t=0;t<14;t++){let n=t/14*6.2832;e.cyl(5,4.6,19,[`#bfa477`,`#d3ba8c`],Math.cos(n)*84,0,Math.sin(n)*84,10)}e.box(46,20,46,`#d9cbb0`,0,22,0),e.dome(12.5,`#b9bdbd`,0,49,0),e.cyl(12.6,12.6,7,`#d9cbb0`,0,42,0,20);for(let[t,n]of[[0,17],[0,-17],[17,0],[-17,0]])e.dome(9.5,`#b2b7b8`,t,42,n,.85);for(let[t,n]of[[18,18],[-18,18],[18,-18],[-18,-18]])e.dome(4.6,`#b2b7b8`,t,42,n);for(let t of[1,-1])e.minaret(-24,22,t*24,84,2,`#dccfb4`,!0);e.box(50,9,44,`#cfc0a2`,-48,21,0)}},{id:`hassan`,ar:`السلطان حسن`,en:`Sultan Hassan Mosque`,lon:31.2562,lat:30.03238,far:2600,clear:55,make:e=>{e.box(100,34,56,`#d2b586`,0,0,0,.3),e.dome(13,`#c4a878`,30,38,-9),e.cyl(13.2,13.2,8,`#d2b586`,30,32,-9,16),e.minaret(42,20,10,62,3,`#d9bf92`),e.minaret(44,20,-26,48,2.6,`#d9bf92`)}},{id:`azharm`,ar:`الجامع الأزهر`,en:`Al-Azhar Mosque`,lon:31.26294,lat:30.04578,far:2e3,clear:45,make:e=>{e.box(80,11,66,`#e6d3aa`),e.box(44,1,32,`#f2ead6`,0,11,6);for(let t=0;t<20;t++)e.box(2,1.6,.8,`#efdfba`,-38+t*4,11,33.4);for(let[t,n,r]of[[-30,28,46],[-18,28,52],[-4,28,44],[30,-24,40]])e.minaret(t,9,n,r,1.9,`#ead8b0`);e.dome(7,`#d9c69c`,26,12,20),e.dome(5,`#d9c69c`,-12,12,-26)}},{id:`fath`,ar:`مسجد الفتح`,en:`Al-Fath Mosque`,lon:31.2489,lat:30.0616,far:4e3,clear:34,make:e=>{e.box(48,22,44,`#e6dcc6`),e.dome(12,`#d9cfb8`,0,27,0),e.cyl(12.2,12.2,6,`#e6dcc6`,0,21,0,16),e.minaret(20,0,20,130,3.1,[`#d9cbae`,`#efe6d0`]);for(let t=-2;t<=2;t++)e.box(5,13,.5,`#6b5a42`,t*9,3,22.2),e.box(5,13,.5,`#6b5a42`,t*9,3,-22.2)}},{id:`ramsesst`,ar:`محطة مصر`,en:`Ramses Station`,lon:31.24655,lat:30.06335,far:1800,clear:52,make:e=>{e.box(92,17,28,`#e0c69c`),e.box(20,24,31,`#ead2a8`),e.box(9,17,.8,`#4a3a2c`,0,0,15.8).box(9,17,.8,`#4a3a2c`,0,0,-15.8);for(let t of[-40,40])e.box(12,22,31,`#ead2a8`,t,0,0);for(let t=-30;t<=30;t+=10)Math.abs(t)>9&&(e.box(5,10,.6,`#5d4a38`,t,3,14.2),e.box(5,10,.6,`#5d4a38`,t,3,-14.2));for(let t=-22;t<=22;t++)e.box(1.6,1.8,.8,`#f0dcb4`,t*4.1,17,13.8);e.box(5,5,.6,`#f7f4ea`,0,18,15.8)}},{id:`talaat`,ar:`تمثال طلعت حرب`,en:`Talaat Harb Statue`,lon:31.23853,lat:30.04768,far:700,clear:8,solid:4.5,make:e=>{e.cyl(4.6,4.4,.7,`#b9ab94`,0,0,0,20).box(2.4,4.6,2.4,`#8d7f70`,0,.7,0),e.box(.9,1.7,.6,`#3e4a40`,0,5.3,0).box(1.1,1.3,.7,`#3e4a40`,0,6.8,0),e.add(new bl(.36,8,6),`#3e4a40`,0,8.5,0),e.cyl(.32,.32,.4,`#6a2320`,0,8.7,0,8)}},{id:`maspero`,ar:`ماسبيرو`,en:`Maspero TV Building`,lon:31.23084,lat:30.05323,far:3500,clear:60,make:e=>{e.cyl(52,52,34,`#d6c9ac`,0,0,0,30);for(let t=1;t<9;t++)e.cyl(52.4,52.4,1.5,`#5b5f5c`,0,t*3.7,0,30);e.box(28,96,22,`#dccfb2`,0,30,0);for(let t=0;t<22;t++)e.box(28.4,1.4,22.4,`#626863`,0,38+t*4,0);e.cyl(1.2,.3,34,`#d34b3a`,0,126,0,6)}},{id:`hilton`,ar:`رمسيس هيلتون`,en:`Ramses Hotel Tower`,lon:31.23188,lat:30.05051,far:3e3,clear:24,make:e=>{for(let t=0;t<3;t++){let n=t*2.094;e.box(17,108,15,`#b98d6a`,Math.cos(n)*9,0,Math.sin(n)*9,-n);for(let t=1;t<26;t++)e.box(17.3,1.3,15.3,`#58483c`,Math.cos(n)*9,t*4.1,Math.sin(n)*9,-n)}e.cyl(11,11,6,`#a77f60`,0,108,0,14)}},{id:`nbe`,ar:`برجا البنك`,en:`Nile Bank Towers`,lon:31.2297,lat:30.059,far:3800,clear:34,make:e=>{for(let t of[-21,21]){e.cyl(15,15,116,[`#86a0a8`,`#a9c0c6`],0,0,t,20);for(let n=0;n<28;n++)e.cyl(15.2,15.2,.8,`#dfe2de`,0,6+n*4,t,20);e.cyl(9,7,8,`#cfd4d2`,0,116,t,16)}e.box(26,16,62,`#d5ccba`)}},{id:`cu`,ar:`جامعة القاهرة`,en:`Cairo University`,lon:31.2079,lat:30.0275,far:1800,clear:40,make:e=>{e.box(66,15,34,`#e5d7b4`),e.cyl(14.5,14.5,5,`#e5d7b4`,0,15,0,22),e.dome(14,`#b98b4a`,0,20,0,.8);for(let t=-3;t<=3;t++)e.cyl(1,1,12,`#f4ead0`,34,0,t*4,8);e.box(5,38,5,`#e9dcba`,52,0,26).add(new ml(4,7,4),`#b98b4a`,52,41,26,Math.PI/4).box(3,3,5.4,`#fbf8ec`,52,30,26)}},{id:`unknown`,ar:`النصب التذكاري`,en:`Unknown Soldier Memorial`,lon:31.31379,lat:30.06538,far:3e3,clear:40,solid:18,make:e=>{for(let[t,n]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(let r=0;r<12;r++){let i=r/12,a=17*(1-i);e.box(5.6*(1-i*.55),2.7666666666666666,5.6*(1-i*.55),`#d9ccb0`,t*a,r*32/12,n*a,Math.PI/4)}e.box(6,2,6,`#5f564a`)}},{id:`panorama`,ar:`بانوراما أكتوبر`,en:`October War Panorama`,lon:31.30685,lat:30.0743,far:2200,clear:40,make:e=>{e.cyl(22,22,18,`#d8cfbc`,0,0,0,28).cyl(23,23,2,`#a8432f`,0,18,0,28),e.dome(21,`#c8bfae`,0,20,0,.35)}},{id:`stadium`,ar:`ستاد القاهرة`,en:`Cairo Stadium`,lon:31.31218,lat:30.06904,far:2800,clear:120,make:e=>{e.lathe([[78,2],[118,26],[122,26],[122,22],[104,0]],[`#a99f8e`,`#ddd4c0`],0,0,0,44),e.cyl(76,76,.5,`#4f8a3a`,0,0,0,40);for(let t=0;t<4;t++){let n=t*1.57+.78;e.cyl(1.4,.9,52,`#c9c6bf`,Math.cos(n)*128,0,Math.sin(n)*128,6).box(14,8,2,`#f2f0e4`,Math.cos(n)*128,50,Math.sin(n)*128,-n+1.57)}}},{id:`baron`,ar:`قصر البارون`,en:`Baron Palace`,lon:31.33024,lat:30.08665,far:2600,clear:55,make:e=>{let t=`#b5714f`,n=`#c98a63`;e.box(34,5,30,n).box(26,16,22,t,0,5,0).box(16,7,14,n,0,21,0),e.lathe([[6,0],[6.4,5],[5.4,11],[5.6,12],[4.4,18],[4.6,19],[2.6,25],[2.8,26],[.4,31],[.02,34]],[t,n],-9,17,7,14);for(let[t,r]of[[11,9],[11,-9],[-11,-9]])e.lathe([[2.4,0],[2.6,3],[1.8,6],[.1,9]],n,t,21,r,10);e.box(70,1.2,60,`#8fa15e`,0,-.9,0)}},{id:`basilica`,ar:`البازيليك`,en:`Heliopolis Basilica`,lon:31.32517,lat:30.09365,far:1600,clear:30,make:e=>{e.box(34,13,34,`#e3cfa6`),e.dome(12,`#d6bd90`,0,17,0,.85),e.cyl(12.3,12.3,5,`#e3cfa6`,0,12.5,0,20);for(let[t,n]of[[14,14],[-14,14],[14,-14],[-14,-14]])e.dome(4.2,`#d6bd90`,t,13,n,.9);e.box(12,14,4,`#d9c295`,0,0,18)}},{id:`cathedral`,ar:`الكاتدرائية المرقسية`,en:`St. Mark Cathedral`,lon:31.2753,lat:30.0722,far:2600,clear:40,make:e=>{e.box(52,20,34,`#d8cbb2`),e.dome(15,`#cdbfa4`,0,28,0,1.15),e.cyl(15,15,9,`#d8cbb2`,0,19,0,18),e.box(8,56,8,`#d8cbb2`,30,0,18),e.dome(4.6,`#cdbfa4`,30,56,18,1.3)}},{id:`gem`,ar:`المتحف الكبير`,en:`Grand Egyptian Museum`,lon:31.11912,lat:29.99454,far:4e3,clear:170,make:e=>{for(let t=0;t<9;t++)e.add(new pl(.01,26,30+t%3*5,4),[`#cdb68c`,`#eadcb8`],-120+t*30,15+t%3*2.5,62,Math.PI/4,0,0,[1,1,.5]);e.box(280,24,100,`#dccba4`,0,0,0,0).box(270,3,96,`#c7b288`,0,24,0),e.add(new pl(1.2,1.8,18,4),`#c08f72`,96,15,130,.78),e.box(9,6,9,`#cbb892`,96,0,130)}},{id:`cfc`,ar:`كايرو فيستيفال`,en:`Festival City`,lon:31.40822,lat:30.02788,far:2200,clear:130,make:e=>{e.box(210,20,120,`#e4d6bc`).box(200,3,116,`#c9b796`,0,20,0),e.dome(26,`#9fb8c0`,0,20,0,.55);for(let t=-4;t<=4;t++)e.box(16,13,.8,t&1?`#7fa0ae`:`#b85a3a`,t*22,3,60.4),e.box(16,13,.8,`#7fa0ae`,t*22,3,-60.4);e.box(9,34,9,`#d8893f`,80,0,66)}},{id:`auc`,ar:`الجامعة الأمريكية`,en:`AUC New Cairo`,lon:31.4996,lat:30.0195,far:1800,clear:60,make:e=>{e.box(110,13,26,`#dcb988`).box(30,17,60,`#e2c496`,-40,0,20).box(30,15,60,`#d8b27e`,40,0,20);for(let t=-4;t<=4;t++)e.box(7,9,.8,`#6a4c34`,t*11.5,0,-13.2),e.add(new pl(3.5,3.5,.8,14,1,!1,0,Math.PI),`#6a4c34`,t*11.5,9,-13.2,0,Math.PI/2,Math.PI/2);e.box(8,30,8,`#e2c496`,0,0,6),e.dome(4.4,`#8a5c36`,0,30,6)}},{id:`stars`,ar:`سيتي ستارز`,en:`Nasr City Mall`,lon:31.34572,lat:30.073,far:2600,clear:95,make:e=>{e.box(150,24,110,`#cdb896`);for(let[t,n]of[[-50,-30],[0,-36],[50,-30]])e.box(26,58,24,`#d9c7a4`,t,0,n),e.add(new ml(17,16,4),`#6f9aa6`,t,66,n,Math.PI/4);e.add(new ml(24,22,4),`#8fb3bd`,0,35,30,Math.PI/4)}},{id:`iconic`,ar:`البرج الأيقوني`,en:`Iconic Tower`,lon:31.69383,lat:30.01274,far:14e3,clear:70,make:e=>{let t=[];for(let e=0;e<=16;e++){let n=e/16;t.push([30-9*n+5*Math.sin(n*3.1),n*350])}t.push([14,372],[.5,393]),e.lathe(t,[`#7e98a6`,`#c9d6da`],0,0,0,8);for(let n=0;n<8;n++){let r=n/8*6.2832;for(let n=0;n<16;n++){let i=n/16;e.box(2,23,2,`#e8dcc0`,Math.cos(r)*(t[n][0]+.4),i*350,Math.sin(r)*(t[n][0]+.4),-r)}}for(let[t,n,r]of[[110,20,180],[-110,40,160],[60,120,150],[-60,130,190],[120,-90,140],[-130,-80,170]])e.box(34,r,30,[`#7d95a2`,`#b7c8ce`],t,0,n),e.box(35,2,31,`#e8e4d8`,t,r*.5,n).box(35,3,31,`#e8e4d8`,t,r,n)}},{id:`aleem`,ar:`مسجد الفتاح العليم`,en:`Al-Fattah Al-Aleem`,lon:31.59878,lat:30.02467,far:5e3,clear:90,make:e=>{e.box(110,6,110,`#e9e0cc`).box(74,24,74,my,0,6,0),e.dome(18,`#e8e2d2`,0,38,0),e.cyl(18.2,18.2,9,my,0,30,0,22);for(let[t,n]of[[24,24],[-24,24],[24,-24],[-24,-24]])e.dome(7,`#e8e2d2`,t,30,n);for(let[t,n]of[[50,50],[-50,50],[50,-50],[-50,-50]])e.minaret(t,0,n,95,3,my)}},{id:`openair`,ar:`أوبن إير مول مدينتي`,en:`Madinaty Open Air Mall`,lon:31.62877,lat:30.10693,far:1500,clear:80,make:e=>{e.box(130,11,34,`#f0e4cc`,0,0,-40).box(130,11,34,`#f0e4cc`,0,0,40).box(30,14,110,`#e6d3b0`,-62,0,0);for(let t=-5;t<=5;t++)e.box(9,5,.7,[`#c9502e`,`#2f7f8a`,`#d99a2b`][(t+6)%3],t*11,2,-22.6),e.box(9,5,.7,[`#2f7f8a`,`#d99a2b`,`#c9502e`][(t+6)%3],t*11,2,22.6);for(let t=-2;t<=2;t++)e.cyl(.3,.3,9,`#d8d4c8`,t*20,0,0,6).add(new ml(8,3.4,8),`#fbf7ec`,t*20,10,0)}}],gy=class{scene;mul;items;near=rv(.8);farM=rv(.3);constructor(e,t=1){this.scene=e,this.mul=t,this.items=hy.map(e=>{let[t,n]=((e,t)=>[(e-oy)*cy,-(t-sy)*ly])(e.lon,e.lat);return{l:e,x:t,z:n,m:null}})}avoid(){return this.items.map(e=>[e.x,e.z,e.l.clear])}update(e,t){let n=!1;for(let r of this.items){let i=Math.hypot(r.x-e,r.z-t),a=i<r.l.far*this.mul;if(a&&!r.m&&!n){n=!0;let e=new uy;r.l.make(e),r.m=e.mesh(r.l.far>=4e3?this.farM:this.near),r.m.position.set(r.x,0,r.z),this.scene.add(r.m)}r.m&&(r.m.visible=a,!a&&i>r.l.far*1.3&&(this.scene.remove(r.m),r.m.geometry.dispose(),r.m=null))}}solids(e,t){return this.items.filter(n=>n.l.solid&&Math.hypot(n.x-e,n.z-t)<n.l.solid+30)}},_y=1024,vy=class{i=0;b;constructor(e){this.b=e}u(){return this.b[this.i++]}v(){let e=0,t=1,n;do n=this.b[this.i++],e+=(n&127)*t,t*=128;while(n>127);return e}z(){let e=this.v();return e%2?-(e+1)/2:e/2}};async function yy(e){let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);let n=await t.arrayBuffer(),r=new Uint8Array(n);return r[0]!==31||r[1]!==139?r:new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer())}var by=new TextDecoder;function xy(e,t){if(t[0]!==90||t[1]!==49)throw Error(`not a map tile: `+e);let[n,r]=e.split(`_`).map(Number),i=n*_y,a=r*_y,o=new vy(t);o.i=2;let s=t.slice(2,18);o.i=18;let c=()=>{let e=o.v(),n=by.decode(t.subarray(o.i,o.i+e));return o.i+=e,n},l=e=>{let t=new Float32Array(e*2),n=0,r=0;for(let s=0;s<e;s++)n+=o.z(),r+=o.z(),t[s*2]=i+n/4,t[s*2+1]=a+r/4;return t},u=[[``,``]];for(let e=o.v();e--;)u.push([c(),c()]);let d=[];for(let e=o.v();e--;){let e=o.u(),t=o.u(),n=o.u()/4,r=o.u()/8,i=o.v(),a=o.v(),s=l(a),c=null;if(e&32){c=new Float32Array(a);for(let e=0;e<a;e++)c[e]=o.u()/10}d.push({cls:e&7,link:!!(e&8),one:!!(e&16),br:!!(e&32),tun:!!(e&128),rb:!!(e&64),lanes:t&15,sg:t>>4,w:n,sw:r,name:i,p:s,h:c})}let f=[];for(let e=o.v();e--;){let e=o.u();f.push({k:e,p:l(o.v())})}let p=[];for(let e=o.v();e--;){let e=o.u(),t=o.u();p.push({st:e&15,kind:e>>4,fl:t,p:l(o.v())})}let m=o.v(),h=new Float32Array(m),g=new Float32Array(m),_=0;for(let e=0;e<m;e++)_+=o.z(),h[e]=i+_/4;_=0;for(let e=0;e<m;e++)_+=o.z(),g[e]=a+_/4;let v=()=>{let e=t.slice(o.i,o.i+m);return o.i+=m,e},y={n:m,x:h,z:g,a:v(),w:v(),d:v(),f:v(),s:v()},b=[];for(let e=o.v();e--;){let e=o.u(),t=[];for(let e=o.v();e--;)t.push(l(o.v()));b.push({k:e,r:t})}let x=[];if(o.i<t.length)for(let e=o.v();e--;){let e=o.u();x.push({k:e,p:l(e?2:1)})}return{key:e,ox:i,oz:a,zones:s,names:u,edges:d,rails:f,blds:p,inf:y,areas:b,features:x}}var Sy=[23,20,15.5,13,11,7.5],Cy=32,wy=1,Ty=class{a=[];push(e,t){let n=this.a;n.push([e,t]);let r=n.length-1;for(;r;){let e=r-1>>1;if(n[e][0]<=n[r][0])break;[n[e],n[r]]=[n[r],n[e]],r=e}}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=2*t+1;if(n>=e.length||(n+1<e.length&&e[n+1][0]<e[n][0]&&n++,e[t][0]<=e[n][0]))break;[e[n],e[t]]=[e[t],e[n]],t=n}}return t}get n(){return this.a.length}},Ey=class{zones;nodes=new Map;edges=new Map;tiles=new Map;loading=new Set;grid=new Map;have;bcache=new Map;ver=0;constructor(e,t){this.zones=e,this.have=new Set(t)}gk(e,t){return(e+4096)*8192+(t+4096)}async load(e){if(!(this.tiles.has(e)||this.loading.has(e)||!this.have.has(e))){this.loading.add(e);try{let t=xy(e,await yy(`map/${e}.bin`));this.add(e,t)}catch{}finally{this.loading.delete(e)}}}node(e,t,n){let r=Math.round(e*4)+`,`+Math.round(t*4),i=this.nodes.get(r);return i||this.nodes.set(r,i={k:r,x:e,z:t,y:n,es:[],r:1,ctl:!1,ph:0,ax:0,big:0}),i}add(e,t){let n=[],r=new Set;for(let i of t.edges){let a=i.p.length/2,o=new Float32Array(a);for(let e=1;e<a;e++)o[e]=o[e-1]+Math.hypot(i.p[e*2]-i.p[e*2-2],i.p[e*2+1]-i.p[e*2-1]);let s=o[a-1];if(s<.1)continue;let c=this.node(i.p[0],i.p[1],i.h?i.h[0]:0),l=this.node(i.p[a*2-2],i.p[a*2-1],i.h?i.h[a-1]:0),u=(a>>1)*2,d=i.p[u],f=i.p[u+1],p={id:wy++,a:c,b:l,p:i.p,h:i.h,cum:o,len:s,w:i.w,sw:i.sw,lanes:i.lanes,one:i.one,cls:i.cls,link:i.link,br:i.br,tun:i.tun,rb:i.rb,ar:t.names[i.name][0],en:t.names[i.name][1],zone:mv(this.zones,d,f),tile:e,mx:d,mz:f,n:0,jam:0};c.es.push(p),l!==c&&l.es.push(p),r.add(c),r.add(l),i.sg&1&&(c.ctl=!0),i.sg&2&&(l.ctl=!0),n.push(p),this.edges.set(p.id,p);for(let e=0;e<a-1;e++){let t=i.p[e*2],n=i.p[e*2+1],r=i.p[e*2+2],a=i.p[e*2+3],o=i.w/2+6;for(let i=Math.floor((Math.min(t,r)-o)/Cy);i<=Math.floor((Math.max(t,r)+o)/Cy);i++)for(let t=Math.floor((Math.min(n,a)-o)/Cy);t<=Math.floor((Math.max(n,a)+o)/Cy);t++){let n=this.gk(i,t),r=this.grid.get(n);r||this.grid.set(n,r=[]),r.push([p,e])}}}for(let e of r)this.fix(e);this.tiles.set(e,{t,es:n}),this.ver++}fix(e){let t=e.es.filter(e=>e.cls<=3&&!e.link);e.big=t.length,e.r=e.es.length<=2?.8:Math.max(...e.es.map(e=>e.w*.5))*.95;let n=this.zones[e.es[0]?.zone??0];if(!e.ctl&&e.es.length>=4&&t.length>=3&&n.jam>.8&&!e.es.some(e=>e.br||e.rb)&&(e.ctl=!0),e.es.length<3&&(e.ctl=!1),e.ctl){e.ph=Math.abs(e.x*7+e.z*13)%40;let n=t[0]||e.es[0],r=this.dirAt(n,e);e.ax=Math.atan2(r[1],r[0])}}dirAt(e,t){let n=e.p.length,[r,i,a,o]=e.a===t?[e.p[0],e.p[1],e.p[2],e.p[3]]:[e.p[n-2],e.p[n-1],e.p[n-4],e.p[n-3]],s=Math.hypot(a-r,o-i)||1;return[(a-r)/s,(o-i)/s]}drop(e){let t=this.tiles.get(e);if(!t)return;this.tiles.delete(e);let n=new Set(t.es);for(let e of t.es){this.edges.delete(e.id);for(let t of[e.a,e.b])t.es=t.es.filter(t=>t!==e),t.es.length||this.nodes.delete(t.k)}for(let[e,t]of this.grid){let r=t.filter(e=>!n.has(e[0]));r.length?r.length!==t.length&&this.grid.set(e,r):this.grid.delete(e)}for(let t of this.bcache.keys())t.startsWith(e+`|`)&&this.bcache.delete(t);this.ver++}update(e,t,n=900){let r=Math.floor((e-n)/_y),i=Math.floor((e+n)/_y),a=Math.floor((t-n)/_y),o=Math.floor((t+n)/_y),s=[];for(let e=r;e<=i;e++)for(let t=a;t<=o;t++)s.push(this.load(e+`_`+t));for(let r of[...this.tiles.keys()]){let[i,a]=r.split(`_`).map(Number);Math.max(i*1024-e,e-(i+1)*1024,a*1024-t,t-(a+1)*1024)>n+700&&this.drop(r)}return Promise.all(s)}nearest(e,t,n=NaN,r=40,i){let a=null,o=r,s=Math.ceil(r/Cy),c=Math.floor(e/Cy),l=Math.floor(t/Cy);for(let r=0;r<=s&&!(a&&r>1&&o<(r-1)*Cy);r++)for(let s=-r;s<=r;s++)for(let u=-r;u<=r;u++){if(Math.max(Math.abs(s),Math.abs(u))!==r)continue;let d=this.grid.get(this.gk(c+s,l+u));if(d)for(let[r,s]of d){if(i&&!i(r))continue;let c=r.p[s*2],l=r.p[s*2+1],u=r.p[s*2+2]-c,d=r.p[s*2+3]-l,f=u*u+d*d||1e-6,p=J(((e-c)*u+(t-l)*d)/f),m=c+u*p,h=l+d*p,g=Math.hypot(e-m,t-h),_=r.h?r.h[s]+(r.h[s+1]-r.h[s])*p:0;if(!(n===n&&Math.abs(_-n)>2.2)&&g<o){o=g;let n=Math.sqrt(f);a={e:r,s:r.cum[s]+p*n,lat:((e-c)*-d+(t-l)*u)/n,d:g,y:_,tx:u/n,tz:d/n}}}}return a}surface(e,t,n){let r=this.grid.get(this.gk(Math.floor(e/Cy),Math.floor(t/Cy))),i=0,a=1e9,o=null,s=null,c=1e9;if(r)for(let[l,u]of r){let r=l.p[u*2],d=l.p[u*2+1],f=l.p[u*2+2]-r,p=l.p[u*2+3]-d,m=f*f+p*p||1e-6,h=J(((e-r)*f+(t-d)*p)/m),g=Math.hypot(e-r-f*h,t-d-p*h),_=l.h?l.h[u]+(l.h[u+1]-l.h[u])*h:0;if(Math.abs(_-n)>2.4)continue;let v=g-l.w/2;if(v<c){c=v;let n=Math.sqrt(m);s={e:l,s:l.cum[u]+h*n,lat:((e-r)*-p+(t-d)*f)/n,d:g,y:_,tx:f/n,tz:p/n}}if(v<.3){let e=Math.abs(_-n)+Math.max(0,v);l.br,e<a&&(a=e,i=_,o=l)}}return o?{y:o.br?i:0,on:!0,e:o,hit:s}:n<1.1?{y:0,on:!1,e:null,hit:s}:{y:n,on:!1,e:null,hit:s}}pose(e,t,n,r,i){let a=n>0?t:e.len-t,o=e.cum,s=0,c=o.length;if(c>2){let e=0,t=c-2;for(;e<t;){let n=e+t+1>>1;o[n]<=a?e=n:t=n-1}s=e}let l=o[s+1]-o[s]||1,u=(a-o[s])/l,d=e.p[s*2],f=e.p[s*2+1],p=e.p[s*2+2]-d,m=e.p[s*2+3]-f;return i.hx=p/l*n,i.hz=m/l*n,i.x=d+p*u-i.hz*r,i.z=f+m*u+i.hx*r,i.y=e.h?e.h[s]+(e.h[s+1]-e.h[s])*J(u):0,i}route(e,t,n,r,i,a,o=0,s=0){let c=this.nearest(e,t,n,70),l=this.nearest(r,i,NaN,160,e=>!e.br);if(!c||!l)return null;let u=new Map,d=new Map,f=[],p=new Ty,m=(e,t,n,a)=>{t<(u.get(e)??1e9)&&(u.set(e,t),d.set(e,[n,a]),f.push(e),p.push(t+Math.hypot(e.x-r,e.z-i)/21,f.length-1))},h=a(c.e),g=c.tx*o+c.tz*s;if(c.e===l.e&&(!c.e.one||l.s>c.s))return this.mk([{e:c.e,dir:l.s>c.s?1:-1}],c,l,a);m(c.e.b,(c.e.len-c.s)*h+(g<-.3?6:0),null,c.e),m(c.e.a,c.s*h*(c.e.one?9:1)+(g>.3?6:0),null,c.e);let _=null,v=1e9,y=new Set,b=0;for(;p.n&&b++<6e4;){let[e,t]=p.pop(),n=f[t];if(y.has(n))continue;if(y.add(n),e>v)break;let r=u.get(n);if(n===l.e.a||n===l.e.b){let e=r+(n===l.e.a?l.s:l.e.len-l.s)*a(l.e)*(l.e.one&&n===l.e.b?9:1);e<v&&(v=e,_=n)}for(let e of n.es){let t=e.a===n?e.b:e.a;if(e.one&&e.a!==n)continue;let i=d.get(n)[1],o=.8;if(i===e)o=14;else{let t=this.dirAt(i,n),r=this.dirAt(e,n),a=t[0]*r[0]+t[1]*r[1];o=a>.75?12:a>-.3?2.2:.3}m(t,r+e.len*a(e)+o,n,e)}}if(!_)return null;let x=[],S=_;for(x.push({e:l.e,dir:_===l.e.a?1:-1});S;){let[e,t]=d.get(S);x.push({e:t,dir:t.b===S?1:-1}),S=e}return x.reverse(),this.mk(x,c,l,a)}mk(e,t,n,r){let i=[],a=0;e.forEach(({e:o,dir:s},c)=>{let l=0,u=o.len;if(c===0&&(s>0?l=t.s:u=t.s),c===e.length-1&&(s>0?u=n.s:l=n.s),u<l)return;a+=(u-l)*r(o)+1.2;let d=[],f={x:0,z:0,y:0,hx:0,hz:0},p=o.one?0:o.w*.24,m=e=>{this.pose(o,s>0?e:o.len-e,s,p,f),d.push(f.x,f.y,f.z)},h=[];for(let e=0;e<o.cum.length;e++)o.cum[e]>l+.5&&o.cum[e]<u-.5&&h.push(o.cum[e]);let g=[l,...h,u];s<0&&g.reverse();for(let e of g)m(e);i.push(...d)});let o=0;for(let e=3;e<i.length;e+=3)o+=Math.hypot(i[e]-i[e-3],i[e+2]-i[e-1]);return{pts:new Float32Array(i),len:o,eta:a,edges:e}}walls(e,t,n){let r=Math.floor(e/64),i=Math.floor(t/64),a=Math.floor(e/_y)+`_`+Math.floor(t/_y),o=a+`|`+r+`,`+i,s=this.bcache.get(o);if(s)return s;let c=this.tiles.get(a);if(!c)return new Float32Array;let l=[],u=r*64-14,d=u+64+28,f=i*64-14,p=f+64+28,m=e=>{let t=1e9,r=-1e9,i=1e9,a=-1e9,o=0,s=0;for(let n=0;n<e.length;n+=2)t=Math.min(t,e[n]),r=Math.max(r,e[n]),i=Math.min(i,e[n+1]),a=Math.max(a,e[n+1]),o+=e[n],s+=e[n+1];if(r<u||t>d||a<f||i>p)return;let c=e.length/2;if(!n(o/c,s/c))for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;l.push(e[t],e[t+1],e[n],e[n+1])}};for(let e of c.t.blds)m(e.p);let h=c.t.inf;for(let e=0;e<h.n;e++){let t=h.x[e],n=h.z[e];if(t<u-30||t>d+30||n<f-30||n>p+30)continue;let r=h.a[e]/256*Math.PI,i=Math.cos(r),a=Math.sin(r),o=h.w[e]/8,s=h.d[e]/8;m([t-i*o+a*s,n-a*o-i*s,t+i*o+a*s,n+a*o-i*s,t+i*o-a*s,n+a*o+i*s,t-i*o-a*s,n-a*o+i*s])}let g=new Float32Array(l);return this.bcache.set(o,g),g}},e2=class{nx;nz;ea;eb;ef;el;ep=[];adj;st;ready=!1;async load(){let e=new vy(await yy(`map/main.bin`)),t=e.v();this.nx=new Int32Array(t),this.nz=new Int32Array(t);let n=0,r=0;for(let i=0;i<t;i++)n+=e.z(),r+=e.z(),this.nx[i]=n,this.nz[i]=r;let i=e.v();this.ea=new Int32Array(i),this.eb=new Int32Array(i),this.ef=new Uint8Array(i),this.el=new Float32Array(i);let a=0,o=new Int32Array(t+1);for(let t=0;t<i;t++){a+=e.z();let n=a+e.z();this.ea[t]=a,this.eb[t]=n;let r=e.u();this.ef[t]=r,this.el[t]=e.v();let i=e.v(),s=new Float32Array((i+2)*2),c=s[0]=this.nx[a],l=s[1]=this.nz[a];for(let t=1;t<=i;t++)c+=e.z(),l+=e.z(),s[t*2]=c,s[t*2+1]=l;s[i*2+2]=this.nx[n],s[i*2+3]=this.nz[n],this.ep.push(s),o[a]++,o[n]++}this.st=new Int32Array(t+1);for(let e=0;e<t;e++)this.st[e+1]=this.st[e]+o[e];let s=this.st.slice();this.adj=new Int32Array(this.st[t]);for(let e=0;e<i;e++)this.adj[s[this.ea[e]]++]=e,this.adj[s[this.eb[e]]++]=e;this.ready=!0}near(e,t){let n=0,r=1e18;for(let i=0;i<this.nx.length;i++){let a=(this.nx[i]-e)**2+(this.nz[i]-t)**2;a<r&&(r=a,n=i)}return n}route(e,t,n,r){if(!this.ready)return null;let i=this.near(e,t),a=this.near(n,r),o=this.nx.length,s=new Float32Array(o).fill(1e9),c=new Int32Array(o).fill(-1),l=new Ty,u=this.nx[a],d=this.nz[a];s[i]=0,l.push(0,i);let f=new Uint8Array(o);for(;l.n;){let[,e]=l.pop();if(!f[e]){if(f[e]=1,e===a)break;for(let t=this.st[e];t<this.st[e+1];t++){let n=this.adj[t],r=this.ef[n];if(r&16&&this.ea[n]!==e)continue;let i=this.ea[n]===e?this.eb[n]:this.ea[n],a=s[e]+this.el[n]/Sy[r&7]+.7;a<s[i]&&(s[i]=a,c[i]=n,l.push(a+Math.hypot(this.nx[i]-u,this.nz[i]-d)/24,i))}}}if(s[a]>1e8)return null;let p=[],m=a,h=0;for(;m!==i;){let e=c[m],t=this.ep[e];if(h+=this.el[e],this.eb[e]===m)for(let e=t.length-2;e>=0;e-=2)p.push(t[e],t[e+1]);else for(let e=0;e<t.length;e+=2)p.push(t[e],t[e+1]);m=this.ea[e]===m?this.eb[e]:this.ea[e]}let g=new Float32Array(p.length);for(let e=0;e<p.length;e+=2)g[e]=p[p.length-2-e],g[e+1]=p[p.length-1-e];return{pts:g,len:h}}},t2=[.009,.011,.014],n2=[.035,.041,.046],r2=[.51,.54,.55],i2=[1,1,1],a2=[1,.48,.012],o2=[.65,.025,.013],s2=[.012,.11,.35],c2=[.39,.17,.057],l2=[0,0],u2=class{t;lod;p=[];n=[];c=[];uv=[];rig=[];tile;constructor(e,t){this.t=e,this.lod=t,this.tile=s1.indexOf(e)}tri(e,t,n,r,i,a=l2,o=l2,s=l2){let c=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2],d=n[0]-e[0],f=n[1]-e[1],p=n[2]-e[2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.hypot(m,h,g);if(!(_<1e-9)){m/=_,h/=_,g/=_;for(let c of[e,t,n])this.p.push(...c),this.n.push(m,h,g),this.c.push(r[0],r[1],r[2],i),this.uv.push(...c===e?a:c===t?o:s)}}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}box(e,t,n,r,i,a,o,s=2){let c=[e-r/2,e+r/2],l=[t-i/2,t+i/2],u=[n-a/2,n+a/2],d=(e,t,n)=>[c[e],l[t],u[n]];this.quad(d(1,0,0),d(1,1,0),d(1,1,1),d(1,0,1),o,s),this.quad(d(0,0,1),d(0,1,1),d(0,1,0),d(0,0,0),o,s),this.quad(d(0,1,0),d(0,1,1),d(1,1,1),d(1,1,0),o,s),this.quad(d(0,0,1),d(0,0,0),d(1,0,0),d(1,0,1),o,s),this.quad(d(0,0,1),d(1,0,1),d(1,1,1),d(0,1,1),o,s),this.quad(d(1,0,0),d(0,0,0),d(0,1,0),d(1,1,0),o,s)}decal(e,t,n,r,i,a=5,o=this.tile){let s=(e,t)=>x1(o,i,e,t);this.tri(e,t,n,i2,a,s(0,1),s(1,1),s(1,0)),this.tri(e,n,r,i2,a,s(0,1),s(1,0),s(0,0))}end(e,t,n,r,i,a,o=5,s=this.tile,c=Math.sign(e)){let l=r*c/2,u=i/2;this.decal([e,t-u,n+l],[e,t-u,n-l],[e,t+u,n-l],[e,t+u,n+l],a,a===m1?15:o,s)}side(e,t,n,r,i,a,o=this.tile){let s=r*Math.sign(n)/2,c=i/2;this.decal([e-s,t-c,n],[e+s,t-c,n],[e+s,t+c,n],[e-s,t+c,n],a,5,o)}loft(e,t,n=2){for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r];for(let e=0;e<i.length;e++){let r=(e+1)%i.length;this.quad(i[e],a[e],a[r],i[r],t,n)}}let r=e[0],i=e.at(-1);for(let e=2;e<r.length;e++)this.tri(r[0],r[e-1],r[e],t,n),this.tri(i[0],i[e],i[e-1],t,n)}oval(e,t,n,r,i,a,o,s=2,c=8){let l=[];for(let o of[-.93,-.53,.38,.93]){let s=Math.sqrt(1-o*o),u=[];for(let l=0;l<c;l++){let d=l*2*Math.PI/c;u.push([e+r*o/2,t+i*.5*s*Math.sin(d),n+a*.5*s*Math.cos(d)])}l.push(u)}this.loft(l,o,s)}rod(e,t,n,r,i=n){let a=new B(...t).sub(new B(...e)).normalize(),o=new B(0,0,1);Math.abs(a.z)>.9&&o.set(0,1,0),o.cross(a).normalize();let s=o.clone().cross(a);this.loft([e,t].map((e,t)=>[0,1,2,3].map(r=>{let a=(t?i:n)*1.25;return new B(...e).addScaledVector(o,Math.cos(r*Math.PI/2)*a).addScaledVector(s,Math.sin(r*Math.PI/2)*a).toArray()})),r)}joint(e,t,n,r,i){for(;this.rig.length<e*4;)this.rig.push(0,0,0,0);for(;this.rig.length<this.p.length/3*4;)this.rig.push(t,n,r,i)}wheel(e,t,n,r,i=0){let a=this.lod?8:16,o=this.p.length/3,s=Math.sign(t)||1,c=(i,o,s)=>[e+n*o*Math.cos(i*2*Math.PI/a),n+n*o*Math.sin(i*2*Math.PI/a),t+s*r*.5],l=e=>x1(22,_1(i),.5+.5*Math.cos(e*2*Math.PI/a),.5+.5*Math.sin(e*2*Math.PI/a));for(let e=0;e<a;e++){let n=e*s,r=(e+1)*s,a=c(n,1,-s),o=c(r,1,-s),u=c(n,1,s*.76),d=c(r,1,s*.76);this.quad(a,o,d,u,t2,2),this.lod||this.quad(u,d,c(r,.93,s),c(n,.93,s),n2,2);let f=this.lod?1:.93,p=this.lod?s*.76:s;this.tri(c(n,0,p),c(n,f,p),c(r,f,p),i2,7,x1(22,_1(i),.5,.5),l(n),l(r)),this.lod&&t||this.tri(c(n,0,-s),o,a,i2,7,x1(22,_1(i),.5,.5),l(r),l(n))}this.joint(o,e,n,t,e>.2?2:1)}geo(){let e=new go,[t,n,r]=c1[this.t],i=new Float32Array(this.p.length/3*4);i.set(this.rig);for(let e=0;e<i.length;e+=4)i[e+3]||(i[e]=2/t,i[e+1]=1/r,i[e+2]=2/n);return e.setAttribute(`position`,new U(this.p,3)),e.setAttribute(`normal`,new U(this.n,3)),e.setAttribute(`uv`,new U(this.uv,2)),e.setAttribute(`aP`,new U(this.c,4)),e.setAttribute(`aRig`,new Ta(i,4)),e}},d2=(e,t,n,r,i=r)=>[[e,t,r],[e,n,i],[e,n,-i],[e,t,-r]];function f2(e,t,n,r,i,a=!1,o=!1){for(let s of[-1,1]){let c=!o&&!a,l=c&&(e.t===`lux`||e.t===`suv`),u=t<0&&(e.t===`hatch`||e.t===`jeep`),d=n+t*.018,f=s*r*(u?.838:o?.853:c?.721:.71),p=r*(u?.241:o?.214:c?.49:.43),m=u?.29:o?.314:l?.114:a?.139:e.t===`verna`?.194:.164,h=t>0?6:8;if(e.lod===2)e.end(d,i,f,p,m,v1(t>0?0:1),h,23);else{if(a&&t>0&&!e.lod)for(let t of[-1,1]){let n=f+t*.145,r=e=>[d+.012,i+.09*Math.sin(e*Math.PI/6),n+.09*Math.cos(e*Math.PI/6)];for(let t=0;t<12;t++){let a=e=>x1(23,v1(0),.275+.18*Math.cos(e*Math.PI/6),.5-.43*Math.sin(e*Math.PI/6));e.tri([d+.012,i,n],r(t+1),r(t),i2,h,x1(23,v1(0),.275,.5),a(t+1),a(t))}}else{!e.lod&&(a||o||u)&&e.box(d-t*.011,i,f,.036,m+.023,p+.018,t2);let n=a||o||u?0:l?.024:.036,r=f+t*p/2,g=f-t*p/2,_=d+t*.012;e.decal([_,i-m/2+n*t*s,r],[_,i-m/2-n*t*s,g],[_,i+m/2-n*t*s,g],[_,i+m/2+n*t*s,r],v1(t>0?0:a?3:1),h,23),!e.lod&&c&&!u&&(e.box(_+t*.006,i+n*.46,f,.012,m*.164,p*.87,t<0?o2:r2),t<0&&e.box(_+t*.007,i-m*.245,f-s*p*.279,.012,.036,p*.319,r2))}e.end(d+t*.024,i-m*.33-(a&&t>0?.078:0)+(c&&!u?.021:0),f+s*p*.26,p*.42,m*.31,v1(2),9,23)}}}function p2(e,t=0){let n=e.t,r=o1[n],i=r.look===`old`,a=r.H>=1.8&&n!==`jeep`,o=r.W/2,s=r.L/2,c=!e.lod;E1(n,e.lod,e,t),c&&e.box(t,r.clr+.09,0,r.L-.24,.19,r.W-.4,t2);for(let l of[1,-1]){if(t&&l<0)continue;let u=t+l*s,d=T1(r,l*s),f=r.clr+.05,p=o*(1-(l>0?r.nose:r.rear));if(f2(e,l,u,p,f+(d-f)*(l>0?.7:i?.62:a?.581:.705),i,a&&l<0),!c&&(i||a)&&e.box(u,f+.03,0,.078,.114,p*1.94,i?r2:n2,11),c){let t=i?r2:a||n===`jeep`?n2:[.75,.75,.75],r=p*.986;e.loft([d2(u-.062,f-.01,f+.119,r-.034,r),d2(u+.062,f-.01,f+.119,r-.034,r)],t,11),e.box(u+l*.065,f+.032,0,.014,i?.039:.027,p*1.889,t2,11)}e.end(u+l*(l>0?.079:.028),l>0?f+.135:f+(d-f)*.526,0,.46,.151,m1)}let l=t+r.doors[0]-.09,u=i1(r.belt,0)+.086;for(let t of[-1,1])if(c&&(e.rod([l,u-.08,t*(o-.07)],[l,u,t*(o+.08)],.032,t2),e.oval(l,u+.025,t*(o+.105),.144,a?.24:.124,.196,i?r2:n2,2,6),e.box(l-.068,u+.025,t*(o+.105),.01,a?.15:.078,.125,[.24,.36,.44])),(n===`suv`||n===`jeep`)&&(e.box(-.62,r.H+.027,t*.54,1.84,.054,.065,r2),c))for(let n of[-1.47,.23])e.box(n,r.H-.033,t*.54,.15,.108,.075,n2);if(n===`taxi`||n===`taxiold`){let t=r.H;c&&e.box(-.31,t+.014,0,.255,.041,.72,t2),e.loft([d2(-.425,t+.02,t+.181,.347,.283),d2(-.195,t+.02,t+.181,.347,.283)],a2);for(let n of[-1,1])e.end(-.31+n*.12,t+.1,0,.57,.151,h1,10,e.tile,n)}if(n===`micro`){let t=r.H+.064;for(let n of[-1,1])if(e.box(-.73,t,n*.64,2.74,.055,.05,n2),c){e.box(-.73,t+.126,n*.64,2.74,.035,.038,r2);for(let r of[-2,-.7,.52])e.box(r,t-.017,n*.64,.051,.3,.052,n2)}if(c)for(let n=0;n<6;n++)e.box(-2+n*.51,t,0,.044,.036,1.32,r2);if(c||e.box(-1.32,r.H+.03,0,1.47,.111,1.24,n2),e.box(-1.32,t+.147,0,1.18,.25,1.04,[.35,.27,.17]),c){e.oval(-.33,t+.16,.16,.76,.31,.74,[.11,.19,.21]);for(let n of[-1.59,-1.06])e.box(n,t+.151,0,.043,.264,1.054,n2);e.end(-2.479,1.831,0,1.04,.161,g1)}}if((n===`bus`||n===`school`||n===`coaster`)&&(e.box(-1,r.H+.093,0,1.9,.22,1.37,r2),c)){for(let t=0;t<6;t++)e.box(-1.75+t*.3,r.H+.204,0,.13,.012,1,n2);for(let t of[-1,1])e.side(.64,i1(r.belt,0)-.237,t*(o+.013),1.15,.315,h1)}if(n===`ambulance`||n===`police`){let i=t+.14;e.box(i,r.H+.035,0,.29,.06,1.26,n2);for(let t of[-1,1])e.box(i,r.H+.13,t*.3,.225,.135,.57,t===1?o2:s2,t===1?12:13);if(n===`ambulance`){for(let t of[-1,1])e.side(-1.07,.713,t*(o+.012),1.16,.3,h1);e.end(-2.48,1.48,0,1,.27,h1)}}}function m2(e,t,n,r,i=!1){let a=[.34,.164,.081],o=[.036,.055,.083];if(e.lod){e.box(t,n+.27,0,.28,.49,.41,r),e.box(t+.085,n+.64,0,.231,.286,.235,i?t2:a);for(let i of[-1,1])e.rod([t,n+.43,i*.18],[t+.51,n+.3,i*.18],.065,r),e.rod([t,n,i*.16],[t+.21,n-.34,i*.16],.084,o)}else{e.oval(t,n+.29,0,.35,.659,.465,r),e.oval(t+.084,n+.68,0,.264,.309,.245,a),e.oval(t+.044,n+.766,0,i?.334:.274,i?.33:.17,i?.312:.254,t2),i&&(e.oval(t+.159,n+.729,0,.16,.122,.291,[.07,.123,.153]),e.oval(t+.042,n+.806,0,.331,.043,.319,o2));for(let i of[-1,1]){let s=i*.196;e.rod([t,n+.48,s],[t+.186,n+.282,s*1.27],.08,r,.055),e.rod([t+.186,n+.282,s*1.27],[t+.55,n+.31,s],.056,a,.04),e.rod([t,n,s*.5],[t+.33,n-.072,s],.098,o),e.rod([t+.33,n-.072,s],[t+.16,n-.39,s],.08,o,.058),e.oval(t+.195,n-.41,s,.241,.112,.13,t2,2,5)}}}function h2(e,t=0){let n=new u2(e,t);if(t===2){let e=n,t=e.t,[r,i,a]=c1[t],o=r/2,s=i*.48,c=o1[t];if(c){let n=o-c.L/2,l=c.H,u=i1(c.belt,0),d=c.clr,[f,p]=c.roof,m=c.roof.at(-1),h=c.roof.at(-2),g=l-.125;for(let r of[-1,1]){let a=r*o;r<0&&n?t===`truck`&&e.end(a-.012,1.945,0,i*.934,1.434,y1,5,23):e.end(a,(u+d)/2,0,2*s,u-d,r>0?u1:d1,1),f2(e,r,a,s,d+(u-d)*.668,!1,c.H>1.8&&r<0);let _=(t,i,a,o,s)=>{r<0&&([t,i]=[i,t],[a,o]=[o,a]);let u=t=>x1(e.tile,l1,.5+(t[0]-n)/c.L,1-t[1]/l);e.tri(t,i,a,i2,s,u(t),u(i),u(a)),e.tri(t,a,o,i2,s,u(t),u(a),u(o))},v=r*s,y=v*.867;_([o-c.L,d,v],[o,d,v],[o,u,v],[o-c.L,u,v],1),_([n+f[0],u,v],[n+m[0],u,v],[n+h[0],g,y],[n+p[0],g,y],3);let b=n+(r>0?m:f)[0],x=n+(r>0?h:p)[0];e.decal([b,u,v],[b,u,-v],[x,g,-y],[x,g,y],r>0?f1:p1,4)}e.quad([o-c.L,u,-s],[o-c.L,u,s],[o,u,s],[o,u,-s],i2,0),e.box(n+(p[0]+h[0])/2,l-.063,0,h[0]-p[0],.126,s*1.738,i2,0),n&&e.box(-c.L/2,(a*.929+d)/2,0,r-c.L,a*.929-d,i*.956,t===`truck`?c2:n2),(t===`taxi`||t===`taxiold`)&&e.box(-.31,l+.069,0,.231,.165,.643,a2)}else{if(t===`cart`){e.box(-1,.965,0,2,.6,i*.88,c2),e.box(.951,.692,0,1.175,.591,.46,c2),e.box(1.55,1.181,0,.374,.551,.26,c2),e.box(.35,.779,0,.91,.096,.681,c2);for(let t of[.68,1.32])for(let n of[-1,1]){let r=.05*n;e.quad([t-r,.01,n*.15],[t+r,.01,n*.15],[t+r,.69,n*.15],[t-r,.69,n*.15],n2,2)}}else t===`moto`?(e.box(-.633,.924,0,.6,.61,.5,o2),e.box(.043,1.071,0,.428,1.1,.409,n2),e.box(0,.518,0,1.404,.226,.224,t2),e.box(.54,.77,0,.452,.365,.223,n2)):(e.loft([d2(-1.24,.32,.8,.63),d2(.52,.32,.8,.586),d2(1.11,.46,1.03,.208,.416)],i2,0),e.box(-.246,1.18,0,1.96,.87,1.148,n2),e.box(-.25,1.667,0,2,.17,1.298,t2));t!==`cart`&&(e.end(t===`moto`?.773:1.127,.852,0,.245,.169,v1(0),6,23),e.end(-o*.974,.668,0,.246,.129,v1(1),8,23))}for(let n of[-1,1]){if(n>0&&t===`cart`)continue;let a=t===`cart`?-1.09:c&&c.L===r?n>0?c.fx:c.rx:n*o*.591,s=c?.r??(t===`cart`?.41:.294),l=t===`moto`||t===`tuktuk`&&n>0?.081:i*.484;for(let t of[-1,1]){let n=a-.8*s*t,r=a+.8*s*t,i=t*l;if(c){let t=_1(0);e.decal([n,.008,i],[r,.008,i],[r,1.58*s,i],[n,1.58*s,i],t,7,22),e.tri([n,1.58*s,i],[r,1.58*s,i],[a,s*1.956,i],t2,2)}else e.quad([n,.008,i],[r,.008,i],[r,1.79*s,i],[n,1.79*s,i],t2,2);for(let n of[-1,1]){let r=a+n*.76*s,o=Math.min(l,.65*s)*t,c=t===n?i:i-o,u=t===n?i-o:i;e.quad([r,.008,c],[r,.008,u],[r,1.79*s,u],[r,1.79*s,c],t2,2)}}}}else if(e===`truck`||e===`pickup`||e===`police`){let e=n.t===`truck`,t=n.t===`police`,[r,i]=c1[n.t],a=r/2,o=o1[n.t],s=a-o.L/2,c=e?1.18:.79,l=r-o.L-.065,u=(l-r)/2,d=l/2;p2(n,s),n.box(0,c-.255,0,r-.31,.32,i*.63,n2),n.box(u,c-.088,0,l,.186,i,n2);for(let r of[-1,1]){let a=r*(i/2-.13);for(let t of e?[s+o.fx,-2.52,-1.36]:[s+o.fx,-1.42])n.wheel(t,a,o.r,e?.29:.208);if(!n.lod){if(n.box(u,c+(e?.79:.233),r*(i/2-.047),l,e?1.56:.45,.09,i2,0),e){n.side(u,c+.41,r*i*.5,l,.76,y1,23);for(let e=0;e<7;e++)n.box(u-d+.07+e*(l-.14)/6,c+.788,r*(i/2+.007),.08,1.61,.038,r2)}else t&&n.side(u,c+.23,r*i*.5,1.08,.3,h1)}}if(!n.lod){n.box(-a+.061,c+(e?.79:.233),0,.12,e?1.56:.45,i,i2,0),e&&n.end(-a-.005,1.96,0,i-.119,1.46,y1,5,23),n.end(-a-.01,c+(e?.81:.23),0,1.12,.265,h1),n.box(-a+.04,c-.35,0,.14,.118,i,n2,11);for(let t of[-1,1])if(n.box(-a+.247,c-.264,t*i*.262,.492,.109,.089,n2),!e){for(let e=0;e<5;e++)n.box(-a+.114+e*.685,c+.215,t*i*.5,.046,.411,.027,r2);n.box(u,c+.43,t*i*.5,l,.041,.044,r2)}}if(f2(n,-1,-a,i/2,c-.1),n.end(-a-.01,c-.117,0,.47,.154,m1),n.lod&&e){n.box(u,c+.773,0,l,1.55,i-.02,i2,0),n.end(-a-.005,1.96,0,i-.119,1.46,y1,5,23);for(let e of[-1,1])n.side(u,c+.41,e*i*.5,l,.76,y1,23)}if(e||t){if(n.loft([u-d+.05,u+d-.05].map(t=>d2(t,c,e?2.75:1.89,i/2-.065,i/2-.14)),t?[.022,.044,.082]:[.41,.28,.14]),e)n.loft([d2(u-d+.16,2.74,2.91,.98,.84),d2(u,2.74,3.14,1.05,.67),d2(u+d-.11,2.74,2.82,.98,.83)],[.54,.392,.22]);else if(!n.lod){for(let e=0;e<5;e++)n.box(u-d+.23+e*.67,1.54,0,.045,.74,i-.11,n2);for(let e of[-1,1])for(let t=0;t<4;t++)n.box(u-d+.55+t*.67,1.621,e*(i/2-.073),.48,.184,.053,t2)}}else if(n.lod)n.box(u,1.24,0,l,.91,i-.1,c2);else for(let e=0;e<4;e++)for(let t of[-1,1]){let r=u-d+.47+e*.73,i=1.31+.13*((e+ +(t>0))%3);n.box(r,(i+c)*.5,t*.388,.69,i-c,.733,c2),n.side(r,(i+c)*.5,t*.757,.65,i-c,b1,23),n.oval(r,i,t*.388,.64,.37,.62,[o2,[.32,.45,.033],a2][e%3],2,5)}}else if(e===`cart`){let e=[.249,.197,.157];n.lod||n.end(-2.016,.966,0,1.368,.41,b1,5,23),n.box(-1.01,.794,0,1.998,.187,1.355,c2);for(let t of[-1,1]){n.wheel(-1.09,t*.705,.413,.111,3),n.box(-1.01,.981,t*.638,2,.311,.046,c2),n.rod([-.245,.811,t*.55],[1.369,.824,t*.297],.036,c2),n.lod||n.side(-1.016,.997,t*.666,1.964,.281,b1,23);for(let r of[.623,1.309]){let i=t*(r>1?1:-1),a=n.p.length/3;n.rod([r,.83,t*.14],[r+.072*i,.421,t*.14],.08,e,.047),n.rod([r+.072*i,.421,t*.14],[r+.107*i,.068,t*.14],.043,e,.038),n.lod||n.box(r+.107*i,.061,t*.14,.129,.114,.095,t2),n.joint(a,r,.83,i,-1)}}if(n.lod)n.box(.97,.865,0,1.11,.426,.42,e),n.box(1.589,1.161,0,.311,.55,.249,e);else{n.oval(.96,.896,0,1.272,.651,.485,e),n.rod([1.244,.909,0],[1.566,1.371,0],.217,e,.121),n.rod([1.516,1.168,0],[1.294,.824,0],.035,o2),n.oval(1.655,1.313,0,.463,.357,.268,e),n.oval(1.873,1.186,0,.35,.219,.236,[.56,.468,.37]),n.rod([.417,1.019,0],[.26,.437,0],.033,t2,.016);for(let t of[-1,1])n.rod([1.551,1.425,t*.06],[1.432,1.731,t*.145],.056,e,.016),n.oval(1.71,1.366,t*.12,.044,.043,.035,t2,2,5),n.rod([1.81,1.16,t*.118],[1.568,1.429,t*.11],.017,o2),n.rod([1.81,1.16,t*.118],[.316,1.234,t*.197],.008,c2);for(let e=0;e<3;e++)for(let t=0;t<2;t++){let r=-1.737+e*.507,i=t?.29:-.29;n.box(r,1.107,i,.48,.392,.548,c2),n.side(r,1.107,i+Math.sign(i)*.277,.454,.37,b1,23);for(let a=0;a<3;a++)n.oval(r-.119+a*.12,1.347,i,.21,.213,.453,[o2,a2,[.17,.381,.035]][(e+t)%3],2,4)}}m2(n,-.221,.93,[.48,.41,.341])}else if(e===`tuktuk`){n.loft([d2(-1.293,.34,.93,.51,.595),d2(-1.13,.286,.96,.63,.648),d2(-.48,.296,.64,.63),d2(.44,.31,.417,.57),d2(.91,.359,.55,.31)],i2,0),n.loft([d2(.55,.45,1.115,.38,.592),d2(.94,.478,1.115,.321,.56),d2(1.104,.552,1.03,.197,.38)],i2,0),n.loft([d2(-1.26,1.573,1.68,.57,.51),d2(-.97,1.62,1.78,.651,.551),d2(.58,1.62,1.73,.63,.519),d2(.73,1.59,1.675,.548,.46)],t2),n.box(-1.214,1.223,0,.104,.92,1.159,t2),n.end(-1.272,1.291,0,.884,.445,p1,4),n.end(-1.299,.692,0,.734,.218,h1),n.end(-1.3,.42,0,.392,.129,m1),n.decal([.946,1.1,.548],[.946,1.1,-.548],[.657,1.656,-.537],[.657,1.656,.537],f1,4);for(let e of[-1,1])n.rod([.94,1.095,e*.55],[.65,1.65,e*.55],.039,a2),n.box(-.311,1.067,e*.598,.052,1.163,.052,t2),n.box(-.333,.415,e*.599,1.79,.073,.063,a2),n.wheel(-.844,e*.563,.239,.142),n.lod||(n.box(-.893,1.178,e*.61,.59,.866,.046,t2),n.box(-.84,.841,e*.637,.587,.077,.022,a2),n.box(.84,1.143,e*.64,.07,.146,.11,r2),n.rod([.711,1.001,e*.53],[.84,1.143,e*.64],.023,t2),e===1&&n.box(.878,1.093,0,.166,.082,1.114,a2));if(!n.lod){n.oval(1.028,.504,0,.513,.204,.248,a2);for(let e of[-1,1]){n.end(1.111,.855,e*.219,.108,.079,v1(2),9,23),n.rod([1.019,.244,e*.105],[.91,.698,e*.105],.023,r2),n.rod([.59,.898,0],[.62,1.022,e*.183],.019,t2);for(let t=0;t<3;t++)n.box(-.943,.686+t*.056,e*.648,.526,.015,.021,r2)}}if(!n.lod){for(let e of[-1,1]){n.box(-1.274,1.305,.48*e,.024,.491,.023,r2),n.rod([-1.278,1.56,.515*e],[-1.278,1.649,.278*e],.013,a2);for(let t=0;t<4;t++)n.box(-1.311,.612+t*.052,.474*e,.037,.016,.171,r2);n.rod([-1.294,.917,e*.548],[-1.301,.856,e*.292],.02,a2)}n.box(-1.272,1.655,0,.022,.022,.569,a2),n.box(-1.312,.316,0,.121,.069,1.084,r2,11),n.box(-1.321,.382,0,.026,.024,.913,t2),n.box(-1.301,.856,0,.027,.024,.586,a2)}n.wheel(1.014,0,.259,.165,1),n.box(.094,.631,0,.391,.122,.486,n2),n.box(-.81,.667,0,.46,.155,1.116,[.19,.073,.033]),n.end(1.114,.845,0,.277,.187,v1(0),6,23),f2(n,-1,-1.3,.605,.468),m2(n,.038,.68,[.17,.27,.34])}else if(e===`moto`){for(let e of[-.649,.667])n.wheel(e,0,.313,.135,3);if(n.box(-.036,.467,0,.474,.328,.295,n2),n.box(-.317,.788,0,.683,.093,.316,t2),n.lod&&(n.rod([.67,.294,0],[.413,1.019,0],.071,r2),n.rod([-.662,.316,0],[.178,.466,0],.056,n2),n.box(.562,.92,0,.198,.213,.208,t2),n.box(.198,.741,0,.512,.287,.346,i2,0),n.box(.409,1.104,0,.064,.056,.55,t2),n.rod([-.662,.316,0],[-.341,.779,0],.045,r2)),!n.lod){n.oval(.21,.759,0,.571,.344,.374,i2,0);for(let e of[-.095,.095])n.rod([.67,.294,e],[.413,1.019,e],.037,r2),n.rod([-.662,.316,e],[.178,.466,e],.032,n2),n.rod([-.662,.316,e],[-.341,.779,e],.028,r2);n.rod([-.825,.442,.18],[.128,.261,.18],.058,r2),n.box(.409,1.103,0,.055,.055,.655,t2),n.box(.562,.92,0,.198,.213,.208,t2)}if(n.end(.669,.921,0,.183,.158,v1(0),6,23),n.end(-.902,.712,0,.179,.077,v1(1),8,23),!n.lod){n.end(-.89,.618,0,.196,.084,m1);for(let e of[-1,1])n.rod([.409,1.103,e*.228],[.458,1.28,e*.295],.011,t2),n.oval(.458,1.28,e*.295,.057,.084,.112,n2,2,5),n.end(.603,.949,e*.159,.068,.048,v1(2),9,23),n.end(-.898,.719,e*.134,.057,.044,v1(2),9,23)}n.box(-.657,.742,0,.472,.096,.166,t2),n.box(-.704,1.073,0,.509,.517,.516,o2),n.box(-.704,1.303,0,.545,.09,.536,n2),n.end(-.967,1.065,0,.425,.172,h1);for(let e of[-1,1])n.side(-.704,1.057,e*.262,.418,.172,h1);m2(n,-.101,.84,[.699,.113,.022],!0)}else{p2(n),function(e){let t=e.t,n=o1[t],r=n.W/2,i=n.L/2,a=n.look===`old`,o=n.H>1.8,s=T1(n,-i),c=n.clr+.05,l=r*(1-n.rear);if(t===`jeep`){let t=e.lod?10:22,n=(e,n,r)=>[e,1.148+r*Math.sin(n*2*Math.PI/t),r*Math.cos(n*2*Math.PI/t)],r=e=>x1(22,_1(2),.5+.49*Math.cos(e*2*Math.PI/t),.5-.49*Math.sin(e*2*Math.PI/t));for(let a=0;a<t;a++)e.quad(n(-i-.193,a,.381),n(-i+.109,a,.381),n(-i+.109,a+1,.381),n(-i-.193,a+1,.381),t2,2),e.tri(n(-i-.193,0,0),n(-i-.193,a,.381),n(-i-.193,a+1,.381),i2,7,x1(22,_1(2),.5,.5),r(a),r(a+1))}if(!e.lod){if(o||(e.box(-i+.084,n.clr-.028,-r*.61,.28,.073,.108,r2),e.box(-i-.058,n.clr-.028,-r*.61,.016,.052,.087,t2)),a){for(let t of[-1,1])for(let n of[-1,1])e.box(n*(i+.065),c+.049,t*r*.583,.061,.164,.063,t2,11);if(t===`taxiold`){for(let t of[-1,1]){e.box(-.38,1.472,t*.482,1.03,.023,.026,r2);for(let n of[-.827,.035])e.box(n,1.407,t*.482,.037,.147,.032,t2)}for(let t of[-.825,-.667,.047])e.box(t,1.458,0,.027,.025,.998,r2);e.rod([-.815,1.46,.46],[-1.14,1.941,.48],.009,t2,.005)}}else{if(t===`suv`||t===`hatch`||t===`jeep`){let[t,i]=n.roof[1];e.box(t-.034,i+.035,0,.201,.054,r*1.356,n2),e.end(t-.137,i+.037,0,.431,.04,v1(1),8,23)}else if(!o){let[t,r]=n.roof[0];e.end(t-.016,r+.044,0,.315,.047,v1(1),8,23),e.rod([-.681,n.H-.052,-.392],[-.878,n.H+.153,-.392],.014,t2,.006)}if(t===`van`||t===`ambulance`||t===`micro`){let[t,i]=n.roof[1];e.box(t-.029,i-.05,0,.147,.096,r*1.464,n2),e.end(t-.106,i-.05,0,.421,.063,v1(1),8,23)}}if(t===`bus`||t===`school`||t===`coaster`){e.end(-i-.024,n.H*.758,0,1.276,.32,h1);for(let t=0;t<4;t++)e.box(-i-.018,s-.052-t*.048,0,.042,.024,l*1.238,n2)}(t===`micro`||t===`suzuki`)&&e.rod([-i-.028,s+.081,-.119],[-i-.028,s+.221,.562],.019,t2)}}(n);let t=o1[e],r=t.r*.651;for(let i of[t.fx,t.rx])for(let a of[-1,1])n.wheel(i,a*(t.W/2-r/2-.012),t.r,r,e===`lux`||e===`suv`?2:t.look===`old`||t.H>1.8?0:1)}return n.geo()}var g2=(()=>{let e=[[.86,.86,.84],[.82,.82,.8],[.55,.56,.57],[.38,.39,.41],[.05,.05,.055],[.42,.05,.05],[.07,.13,.3],[.84,.83,.8],[.017,.019,.025],[.62,.63,.62]];return{old:[[.6,.54,.4],[.16,.3,.42],[.5,.12,.08],[.75,.72,.62],[.2,.32,.2],[.62,.4,.12]],verna:e,lux:[e[4],e[4],e[2],e[0],e[3]],jeep:[e[4],e[0],e[4],e[3]],coaster:[e[0],e[1],e[2]],school:[[1,.53,.018]],van:[e[0],e[1],e[0],e[2]],ambulance:[[.94,.52,.065]],police:[[.88,.89,.9]],sedan:e,hatch:[...e,[.6,.1,.06],[.1,.32,.5]],suv:e,micro:[[.86,.86,.84],[.84,.84,.82],[.8,.82,.84],[.5,.62,.72]],suzuki:[[.86,.86,.84],[.16,.4,.6],[.8,.3,.1]],bus:[[.62,.07,.05],[.08,.3,.5],[.1,.42,.28],[.85,.85,.82]],pickup:[[.8,.8,.78],[.12,.28,.5],[.5,.09,.06]],tuktuk:[[.05,.05,.05],[.5,.05,.04],[.85,.6,.05],[.06,.2,.5]],moto:[[.5,.04,.03],[.04,.04,.05],[.05,.15,.45]],cart:[[1,1,1]],taxi:[[.88,.88,.86]],taxiold:[[.035,.035,.04]],truck:[[.6,.1,.06],[.1,.3,.55],[.8,.55,.1]]}})(),_2={taxiold:[-1.42,.92,-1,1.36,.52],taxi:[-1.86,1,-1.2,1.33,.54],suv:[-2.16,1.14,-1.88,1.5,.61],micro:[-2.46,1.22,-2.4,1.8,.66],tuktuk:[-1.27,.95,-1.27,1.6,.55]},v2=e=>(e%24+24)%24,y2=e=>e>=2&&e<=5.5,b2=[0,1,2,5.5,6.5,7.5,8.5,10,11.5,13,14.5,16,18.5,19.75,22,24],x2=[.27,.1,.014,.014,.27,.8,.94,.8,.62,.64,.83,1,.87,.55,.46,.27],S2=[.27,.12,.014,.014,.018,.032,.05,.085,.17,.22,.42,.56,.63,.64,.57,.27];function C2(e,t=!1){let n=v2(e),r=t?S2:x2,i=1;for(;n>b2[i];)i++;return sv(r[i-1],r[i],cv(b2[i-1],b2[i],n))}var w2=new Set([`downtown`,`ataba`,`azhar`,`nasr`,`mohandessin`,`heliopolis`,`faisal`,`haram`,`zayed`,`tagamo5`,`shubra`]),T2=[1,.9,.97,.95,.8,.56,.43,.86,.17,.58];function E2(e,t,n=!1){let r=v2(t),i=w2.has(e.id)?cv(19,20.75,r)*(1-cv(23,24,r)):0;return C2(r,n)*(1+.52*i)*(T2[e.style]??1)*(.59+.46*e.jam)}var e4={breakdown:[`ميكروباص عطلان`,`Broken-down microbus`,`micro`],crash:[`حادثة عربيتين`,`Two-car crash`,`sedan`],checkpoint:[`كمين شرطة`,`Police checkpoint`,`police`,`pickup`],wedding:[`زفّة عرسان`,`Wedding convoy`,`lux`,`sedan`],match:[`خروج الجماهير`,`Football crowds`,`coaster`,`bus`],pipe:[`ماسورة ميّه مكسورة`,`Burst water main`,`van`,`pickup`],school:[`خروج المدارس`,`School pick-up`,`school`,`bus`],market:[`يوم السوق`,`Market day`,`pickup`],works:[`أعمال رصف`,`Roadworks`,`truck`],vip:[`الطريق مقفول لموكب`,`VIP road closure`,`police`,`pickup`],truck:[`عربية نقل محشورة في النفق`,`Truck stuck in underpass`,`truck`]},t4=/6th October|Rams[i e]*s|Ring Road|Tesein|Salah Sal|Kornish|26th July|٦ أكتوبر|6 أكتوبر|رمسيس|الدائري|التسعين|صلاح سالم/i,n4=/نفق|tunnel|underpass/i,r4={x:0,z:0,y:0,hx:0,hz:0};function i4(e,t=`sedan`){let n=s1.indexOf(e);return n<0?s1.indexOf(t):n}var a4=class{active=[];scenes=[];next=12;props=null;reset(e){this.next=e+8+Math.random()*10,this.active.length=this.scenes.length=0,this.props?.dispose(),this.props=null}delay(e){let t=0;for(let n of this.scenes){let r=n.actors[0];r.e===e?t=Math.max(t,n.jam.k):e.cls<=r.e.cls+1&&(e.b===(r.dir>0?r.e.a:r.e.b)||!e.one&&e.a===(r.dir>0?r.e.a:r.e.b))&&e.en&&e.en===r.e.en&&(t=Math.max(t,.5*n.jam.k))}return t}limit(e){let t=50;for(let n of this.scenes){let r=n.jam,i=n.actors[0];if(e.incident&&e.incident===r.until)return r.kind===`wedding`?2.9:r.kind===`match`?2:0;if(e.e!==i.e&&e.ne!==i.e||e.e===i.e&&e.dir!==i.dir)continue;let a=r.x-e.x,o=r.z-e.z,s=a*e.hx+o*e.hz;if(s<-8||s>r.r||Math.abs(e.y-i.y)>2)continue;let c=r.kind===`vip`?1.2:r.kind===`checkpoint`?2.7:4.8;t=Math.min(t,c+(1-r.k)*10+Math.max(s-13,0)*.22)}return t}update(e,t){let n=e.t;for(let t=this.scenes.length-1;t>=0;t--){let r=this.scenes[t],i=r.jam,a=r.actors[0],o=a.dead||a.dyn.loose||a.dyn.wreck||!e.g.edges.has(a.e.id)||e.mood.empty>.6;o&&(i.until=Math.min(i.until,n+5));let s=i.until-n;if(i.k=(.28+.72*cv(0,10,n-r.start))*cv(0,11,s),s<9||o)for(let e of r.actors)e.incident&&(e.incident=0,e.clearance=0,e.wait=0,e.blink=0,e.think=0);else i.x=a.x,i.z=a.z,n>r.nextHonk&&(i.kind===`wedding`||i.kind===`match`)&&(e.onHonk(a.x,a.z,a.t,.34),r.nextHonk=n+1.8+Math.random()*2);s<=0&&(this.active.splice(t,1),this.scenes.splice(t,1))}if(n<this.next)return;this.next=n+11+Math.random()*6;let r=e.mood,i=v2(r.hour);if(this.active.length>=2||y2(i)||r.empty>.4||r.weekend&&i<11)return;let a=C2(i,r.weekend)*r.density;if(Math.random()>.016+.165*a*a)return;let o=null,s=0,c=0;for(let n of e.near){if(n.cls>3||n.rb||n.len<58||n.w<6.5||e.lanesOf(n).n<2&&n.one&&!n.link)continue;let r=e.zones[n.zone],i=t4.test(n.en+n.ar)?4:n4.test(n.en+n.ar)?3:n.link||n.br?2:1,a=r.id===`ramses`?1.7:r.style===8?.06:r.style===5||r.style===6?.45:1;for(let r=n.len-Math.max(n.b.r+8,13);r>39;r-=34){e.g.pose(n,r,1,0,r4);let l=r4.x-t.x,u=r4.z-t.z,d=l*l+u*u;if(d<Math.min(83,e.R*.78)**2||d>e.R**2||this.active.some(e=>(r4.x-e.x)**2+(r4.z-e.z)**2<180**2))continue;let f=(t.hx*l+t.hz*u)/Math.sqrt(d),p=i*a*(f>.65?4:f>0?1:.15)*(n.b.es.length>=3?1.5:1),m=Math.random()**(1/p);m>s&&(s=m,o=n,c=r)}}if(o){let n=e.zones[o.zone],r=n.style===8?.05:n.style===5||n.style===6?.28:J(n.jam*1.5);Math.random()<r&&this.begin(e,t,o,c,function(e,t){let n=e.zones[t.zone],r=e.mood,i=v2(r.hour),a=Math.random();if(n4.test(t.ar+t.en)&&a<.65)return`truck`;if(i>=18.5&&(r.day===`thu`||n.id===`zamalek`||n.id===`manyal`)&&a<.58)return`wedding`;if(i>=17&&(n.id===`nasr`||n.id===`abbasseya`||n.id===`heliopolis`)&&a<(r.day===`tue`?.8:.29))return`match`;if(t.cls>=2&&!t.br&&!t.link){if(i>=13&&i<16&&!r.weekend&&r.day!==`sat`&&a<.51)return`school`;if(i>=7&&i<16&&(n.style===1||n.style===7)&&a<.46)return`market`;if(a<.11)return`pipe`}return t.cls<2&&t.w>=9&&a>.93?`vip`:a<.22?`works`:a<.45?`checkpoint`:a<.7?`crash`:`breakdown`}(e,o))}}begin(e,t,n,r,i){if(this.active.length>=2||e.vs.length>=e.cap||r<15||r>=n.len)return;let a=e4[i],o=e.lanesOf(n).n-1,s=e.spawn(n,r,1,o,i4(a[2],a[3]));if(!s)return;let c=e.zones[n.zone],l=e.t,u=i===`wedding`||i===`match`,d={kind:i,x:s.x,z:s.z,r:90,k:.28,until:l+(u?29:46)+Math.random()*28,ar:a[0]+` عند `+(n.ar||c.ar),en:a[1]+` · `+(n.en||c.en)},f=[s];if(i===`vip`)for(let t=o-1;t>=0&&e.vs.length<e.cap;t--){let i=e.spawn(n,r-(o-t)*1.1,1,t,i4(`police`,`pickup`));i&&f.push(i)}let p=u?3:i===`crash`?2:1,m=s;for(let r=1;r<7&&e.vs.length<e.cap;r++){let a=i4(r<p?i===`crash`?`old`:i===`match`?`micro`:`suv`:r%3==1?`taxi`:`sedan`),s=r===p&&!u?6:0,c=m.s-m.hl-c1[s1[a]][0]/2-s-(r<p?1.8:3.2+Math.random()*2.5);if(c<n.a.r+4||(e.g.pose(n,c,1,0,r4),(r4.x-t.x)**2+(r4.z-t.z)**2<1681))break;let l=e.spawn(n,c,1,o,a);if(!l)break;m=l,r<p&&f.push(l),l.v=2+r*.8,l.cooldown=12,l.stopAt=1/0}u||(s.clearance=5),i===`crash`&&(f[f.length-1].clearance=3);for(let e of f)e.incident=d.until,e.stopAt=1/0,e.layover=0,e.v=u?2.1:0,e.brake=+!u,e.blink=1,i===`crash`&&(e.dyn.dmg[+(e===s)]=.68),i===`vip`&&(e.clearance=5),i===`wedding`&&(e.c=[.94,.92,.87]),i===`school`&&(e.c=[1,.5,.025]),i===`works`&&(e.c=[.96,.27,.02]);return this.active.push(d),this.scenes.push({jam:d,start:l,actors:f,nextHonk:l+1}),this.next=l+32,d}draw(e,t){if(!this.scenes.length){this.props&&=(this.props.dispose(),null);return}let n=this.props??=new o4(e);n.clear();for(let e of this.scenes){let r=e.actors[0];if(r.incident&&!r.dead&&!r.dyn.loose&&!r.dyn.wreck&&(n.draw(r,e.jam.kind,t),e.jam.kind===`wedding`||e.jam.kind===`match`))for(let r=1;r<e.actors.length;r++){let i=e.actors[r];i.dead||i.dyn.loose||i.dyn.wreck||n.draw(i,e.jam.kind,t)}}n.flush()}},o4=class{mesh=new sc(new fl,new as,192);m=new or;color=new H;car;constructor(e){this.mesh.frustumCulled=!1,e.add(this.mesh)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}clear(){this.mesh.count=0}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}part(e,t,n,r,i,a,o,s=0){let c=this.car,l=c.hx,u=c.hz,d=Math.cos(s),f=Math.sin(s);this.m.set(l*r,-u*f*i,-u*d*a,c.x+e*l-n*u,0,d*i,-f*a,c.y+t,u*r,l*f*i,l*d*a,c.z+e*u+n*l,0,0,0,1);let p=this.mesh.count++;this.mesh.setMatrixAt(p,this.m),this.mesh.setColorAt(p,this.color.setHex(o))}draw(e,t,n){this.car=e;let r=0xff680e,i=0xfff5d7,a=2172467,o=0xe42425,s=c1[s1[e.t]][2],c=-e.hl-.75,l=(n*3|0)%2;if(t===`wedding`){for(let t=-4;t<=4;t++)this.part(-e.hl*1.01,s*.62+.04*Math.cos(t),t*.14,.36,.15,.18,t%2?i:0xff4579);for(let t=-1;t<=1;t+=2){for(let r=0;r<8;r++)this.part(-e.hl*.84-r*.13,s*.62+.06*Math.sin(n*6+r),t*(.6+r*.03),.15,.05,.08,r%2?0xff88ac:i);this.part(0,s+.04,.23*t,.15,.35,.16,0xff6688,t*.95)}return}if(t===`match`){for(let t=-1;t<=1;t+=2){this.part(0,s+.1,t*e.hw,.055,1.8,.055,a,t*.13);for(let r=0;r<8;r++)this.part(-.12*r,s+.65,t*(e.hw+.1)+.11*Math.sin(n*5-r),.13,.52,.05,t===1?o:i)}return}if(t===`market`){for(let e=0;e<9;e++)this.part(-1.15,s+.34,(e-4)*.29,2.65,.14,.3,e%2?i:0xaf2730);for(let e=-1;e<=1;e+=2)this.part(-2.2,s-.18,e*.87,.06,1.08,.06,a);for(let t=-1;t<=1;t++){let n=t*.57;this.part(-e.hl-.28,.36,n,.55,.68,.54,9327146);for(let t=0;t<5;t++)this.part(-e.hl-.57,.12+t*.13,n,.035,.067,.55,0xd69b5e);for(let i=0;i<9;i++){let a=i===4?.87:.77;this.part(-e.hl-.29+(Math.floor(i/3)-1)*.15,a,n+(i%3-1)*.16,.14,.14,.14,t===1?7382070:t===0?r:o,.32*i)}}return}if(t===`pipe`){for(let e=0;e<24;e++){let t=(n*1.1+e*.173)%1;this.part(c-.2-.95*t,.08+6*t*(1-t),-.5+Math.cos(e)*t,.09,.19,.09,e%2?7391725:0xc4f2ff)}this.part(c-.5,.035,-.4,2.4,.018,1.8,4818342)}if(t===`breakdown`||t===`truck`||t===`crash`){let n=t===`crash`?c-7:c-2;for(let e=-1;e<=1;e+=2)this.part(n,.39,e*.17,.06,.7,.075,o,-e*.52);this.part(n,.09,0,.06,.075,.77,o),this.part(n,.045,0,.25,.08,.69,a);for(let t=-1;t<=1;t+=2)this.part(-e.hl-.02,.65,t*e.hw*.77,.08,.14,.25,l?0xffab11:7615518);return}let u=t===`vip`||t===`checkpoint`;if(u||t===`works`||t===`school`){this.part(0,s+.09,0,.23,.09,1.18,a);for(let e=-1;e<=1;e+=2)this.part(0,s+.18,e*.4,.22,.13,.38,l===(e+1)/2?i:u?e<0?2381819:o:r)}if(t===`school`)this.part(0,1.52,-e.hw-.29,.08,.57,.56,o),this.part(-.05,1.52,-e.hw-.29,.05,.1,.4,i);else{for(let e=0;e<4;e++){let t=c-.55-e*1.04,n=-1.24+e*.4;this.part(t,.045,n,.41,.09,.41,a),this.part(t,.18,n,.3,.22,.3,r),this.part(t,.35,n,.21,.13,.21,i),this.part(t,.5,n,.13,.18,.13,r)}if(t!==`pipe`){for(let e=-1;e<=1;e+=2)this.part(c,.5,e*.67,.1,1,.09,a),this.part(c,.065,e*.67,.61,.13,.21,a);for(let e=-4;e<=4;e++)this.part(c,.8,e*.21,.09,.31,.22,e%2?i:u?o:r)}}}},s4=(e=.3)=>({loose:!1,wreck:!1,vx:0,vz:0,w:0,up:0,vup:0,roll:0,vroll:0,pitch:0,vpitch:0,dmg:[0,0,0,0],spin:0,steerA:0,dirt:e}),c4={old:900,sedan:1300,verna:1100,lux:1750,hatch:1e3,suv:1650,jeep:2300,micro:2300,suzuki:950,coaster:5200,bus:11500,pickup:1900,tuktuk:420,moto:240,cart:520,taxi:1300,taxiold:900,truck:7800},l4=14,u4=(e,t)=>(Math.floor(e/l4)+32768)*65536+(Math.floor(t/l4)+32768),d4=[1.1,1.08,1,.76,.46,.2],f4=e=>e.cls<=3,p4=[28,22,17,13,10,6.8],m4={0:[9,26,13,9,9,3,3,3,0,9,.4,15,0],1:[14,12,8,2,16,9,1,8,22,12,3,5,1],2:[10,28,14,12,10,4,3,4,2,9,.3,10,.5],3:[9,30,14,14,7,3,3,3,0,7,.2,10,0],4:[8,30,15,18,3,2,1,3,0,8,.2,10,0],5:[3,28,12,34,5,1,1,5,2,5,0,5,2],6:[3,34,16,26,4,1,2,3,0,4,0,5,1],7:[14,12,8,3,14,10,2,9,9,15,6,9,0],8:[2,32,10,34,3,0,5,4,0,2,0,3,6],9:[8,18,8,10,14,4,3,14,2,5,.5,4,14]},h4=[`old`,`sedan`,`hatch`,`suv`,`micro`,`suzuki`,`bus`,`pickup`,`tuktuk`,`moto`,`cart`,`taxi`,`truck`].map(e=>s1.indexOf(e)),g4={bus:.79,coaster:.87,school:.75,truck:.76,cart:.32,tuktuk:.79,moto:1.08,micro:1.06,taxi:1.04,ambulance:1.23},_4=e=>s1.indexOf(e),v4=_4(`ambulance`),y4=_4(`school`),b4=_4(`micro`),x4=_4(`moto`),S4=_4(`tuktuk`),C4=_4(`cart`),w4=(e,t)=>e.cls>=3&&!e.br&&!e.link&&(t.style===1||t.id===`kerdasa`),T4=e=>e===5||e===6||e===8,E4=e=>e.link?Math.min(14,p4[e.cls]*.75):e.rb?8:e.cls===1&&e.en.includes(`Ring Road`)?27:p4[e.cls];function e3(e,t){let n=e.x-t.x,r=e.z-t.z;if(n*n+r*r>(e.hl+t.hl+1)**2||Math.abs(e.y-t.y)>1.8)return!1;let i=Math.abs(e.hx*t.hx+e.hz*t.hz),a=Math.abs(e.hx*t.hz-e.hz*t.hx);return Math.abs(n*e.hx+r*e.hz)<e.hl+i*t.hl+a*t.hw&&Math.abs(r*e.hx-n*e.hz)<e.hw+i*t.hw+a*t.hl&&Math.abs(n*t.hx+r*t.hz)<t.hl+i*e.hl+a*e.hw&&Math.abs(r*t.hx-n*t.hz)<t.hw+i*e.hw+a*e.hl}var t3=1,Y={x:0,z:0,y:0,hx:0,hz:0},n3={x:0,z:0,y:0,hx:0,hz:0},r3=class{g;zones;cap;R;vs=[];incidents=new a4;jams=this.incidents.active;hash=new Map;near=[];parked=[];nt=0;t=0;extra=[];mood={hour:15,density:1,speed:1,empty:0,rain:0,officer:!1};onHonk=()=>{};hot=[];frame=0;Re=0;target=0;total=0;slots=[];lanes=new WeakMap;buckets=[];used=0;turning=new WeakMap;spaces=new WeakMap;scan=[];capture=e=>{this.scan.push(e)};nearby(e,t,n){return this.scan.length=0,this.around(e,t,n,this.capture),this.scan}phase=Math.random();constructor(e,t,n,r){this.g=e,this.zones=t,this.cap=n,this.R=r,this.Re=r}districtLoad(e,t){return J(E2(e,t,this.mood.weekend)*.58*(1-this.mood.empty))}load(e){let t=this.mood,n=E2(this.zones[e.zone],t.hour,t.weekend),r=function(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return sv(sv(fv(n,r),fv(n+1,r),o),sv(fv(n,r+1),fv(n+1,r+1),o),s)}(e.mx/420+7.3,e.mz/420+v2(t.hour)*.22);return n*d4[e.cls]*(.76+.48*r)*t.density*(1-t.empty)}ghostType(e,t){let n=this.zones[e.zone];return e.cls<=1&&t<.12?_4(`truck`):t<.2?_4(`micro`):t<.4?T4(n.style)?_4(`suv`):_4(`taxi`):t<.5&&!T4(n.style)?_4(`old`):_4(`sedan`)}ghostCount(e){let t=this.load(e)*this.lanesOf(e).n*e.len/30;return Math.min(9,Math.floor(t+fv(e.id,91)))}jamAt(e){let t=Math.min(.48,this.load(e)*.42);for(let n of this.hot){let r=Math.hypot(e.mx-n.x,e.mz-n.z);r<n.r&&(t+=n.k*(1-r/n.r))}return J(this.mood.empty===1?0:t+this.incidents.delay(e))}cost(e){return t=>1/(Sy[t.cls]*(t.link?.7:1)*(e?1-.82*this.jamAt(t):.85))}lanesOf(e){let t=this.lanes.get(e);if(!t){let n=+!!this.hasPark(e),r=Math.max(1.8,(e.w-.55-2*n)/(e.one?1:2)),i=J(Math.floor(r/2.7),1,e.lanes||6);t={n:i,lw:r/i,use:r,shift:n},this.lanes.set(e,t)}return t}laneLat(e,t,n=1){let r=this.lanesOf(e);return(t+.5)*r.lw-(e.one?r.use/2:0)-r.shift*n}hasPark(e){return!e.br&&!e.link&&!e.rb&&(e.cls===5?e.w>=5.4:e.cls===4&&this.zones[e.zone].jam>.55)}parkedOf(e){if(e.park)return e.park;let t=e.park=[];if(!this.hasPark(e))return t;let n=this.zones[e.zone],r=J(.3+n.jam*.55)*(n.style===6||n.style===5?.6:1),i=m4[n.style]??m4[0],a=i[0]+i[1]+i[2]+i[3]+i[4]+i[5];for(let n=Math.max(9,e.a.r+7);n<e.len-Math.max(9,e.b.r+7);n+=6){let o=fv(e.mx*4+n*13,e.mz*4);if(o>r)continue;let s=fv(n*7+e.mz,e.mx)*a,c=0;for(;c<5&&(s-=i[c])>0;)c++;let l=h4[c],u=c1[s1[l]];if(u[0]>5.2)continue;this.g.pose(e,n,1,e.w/2-u[1]/2-.1+(o-.3)*.25,Y);let d=Math.atan2(Y.hz,Y.hx)+(fv(n,9)-.5)*.09+(fv(n,3)<.2?Math.PI:0),f=this.g.nearest(Y.x,Y.z,Y.y,16,f4);if(f){let e=Math.cos(d),t=Math.sin(d),n=.5*(u[0]*Math.abs(e*f.tz-t*f.tx)+u[1]*Math.abs(e*f.tx+t*f.tz));if(f.d<f.e.w*.5+n+.3)continue}t.push({x:Y.x,z:Y.z,h:d,t:l,c:fv(n*3,e.mx)*97|0,hl:u[0]/2,hw:u[1]/2})}return t}bucket(e){let t=this.hash.get(e);return t||(t=this.buckets[this.used]??(this.buckets[this.used]=[]),this.used++,this.hash.set(e,t)),t}put(e){let t=e.hl>3?e.hl:0,n=u4(e.x,e.z);if(this.bucket(n).push(e),t)for(let r=-1;r<=1;r+=2){let i=u4(e.x+e.hx*t*.7*r,e.z+e.hz*t*.7*r);i!==n&&this.bucket(i).push(e)}}around(e,t,n,r){let i=Math.floor((e-n)/l4),a=Math.floor((e+n)/l4),o=Math.floor((t-n)/l4),s=Math.floor((t+n)/l4);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.hash.get((e+32768)*65536+(t+32768));if(n)for(let e of n)r(e)}}green(e,t,n){if(y2(v2(this.mood.hour))&&!this.mood.officer)return!0;let r=Math.abs(uv(e.ax,Math.atan2(n,t))),i=r<.8||r>2.34?0:1,a=(this.t+e.ph)%26;return i===0?a<11.6:a>13&&a<24.6}trim(e,t){return Math.min(Math.max(e.r+.5,t.w*.62),t.len*.42)}lane(e,t,n){let r=this.lanesOf(e);return J(Math.round((t-this.laneLat(e,0,n))/r.lw),0,r.n-1)}plan(e){let t=e.e,n=e.dir>0?t.b:t.a,[r,i]=this.g.dirAt(t,n),a=0,o=0,s=1;e.ne=null;for(let c of n.es){if(c===t&&n.es.length>1)continue;let l=c.a===n?1:-1;if(c.one&&l<0||e.t===S4&&!w4(c,this.zones[c.zone])||e.t===C4&&c.cls<4||e.hl>3&&c.w<5.6&&!c.one)continue;let[u,d]=this.g.dirAt(c,n),f=-r*u-i*d;if(f<-.86&&n.es.length>2&&!c.link)continue;let p=(f>.8?6:f>.2?2:.7)*[7,6,5,3.4,2,.42][c.cls]*(c.link?.6:1)*(c.jam>.55?.1:1);a+=p,Math.random()*a<p&&(e.ne=c,e.nd=l,o=i*u-r*d,s=f)}!e.ne&&!t.one&&(e.ne=t,e.nd=e.dir>0?-1:1,o=s=-1),!e.ne||(e.turn=s<-.8?-1:Math.abs(o)>.48?Math.sign(o):0,e.corner=s<-.8?3.4:s<.55?6:s<.86?10:50,this.exitLane(e),e.cooldown>0||t.cls<2||t.rb||t.link||t.br||t.len-e.s<38)||!y2(v2(this.mood.hour))&&(e.t===y4||e.t===b4||s1[e.t]===`suzuki`||t.cls>=3&&this.hasPark(t)&&e.hl<2.6&&Math.random()<.15)&&Math.random()<(e.t===y4?.48:.26)&&(e.stopAt=sv(e.s+18,t.len-this.trim(n,t)-8,Math.random()),e.cooldown=18)}exitLane(e){let t=e.ne,n=this.lane(t,e.latT,e.nd);if(e.nlat=this.laneLat(t,n,e.nd),!e.turn&&Math.abs(e.nlat-e.latT)<.55&&(e.nlat=e.latT),e.turn){let t=this.trim(e.dir>0?e.e.b:e.e.a,e.e)-.65;e.nlat*e.turn>t&&(e.nlat=e.turn*Math.max(.65,t))}}spawn(e,t,n,r,i=-1){let a=this.zones[e.zone],o=i>=0?i:function(e,t,n){let r=v2(n.hour),i=Math.random(),a=e.cls<=3&&e.w>=7&&!e.rb;if(a){if(i<.005&&v4>=0)return v4;if(i<.014&&_4(`police`)>=0)return _4(`police`);if(!n.weekend&&n.day!==`sat`&&(e=>e>=6.25&&e<=8.5||e>=13&&e<16)(r)&&y4>=0&&i<.065)return y4;if(e.cls<=1&&i<(r>=22||r<6?.39:.085))return _4(`truck`)}let o=m4[t.style]??m4[0],s=1,c=0;for(let n=0;n<o.length;n++){let i=h4[n];if(!o[n]||i<0||i===S4&&!w4(e,t)||i===C4&&(e.cls<4||r<6||r>18)||!a&&c1[s1[i]][0]>6)continue;let l=i===b4&&e.cls<3?o[n]*1.3:o[n];c+=l,Math.random()*c<l&&(s=i)}let l=Math.random(),u=-1;switch(s1[s]){case`sedan`:u=T4(t.style)?_4(l<.28?`lux`:`sedan`):l<.43?_4(`verna`):-1;break;case`suv`:l<.26&&(u=_4(`jeep`));break;case`taxi`:!T4(t.style)&&l<.19&&(u=_4(`taxiold`));break;case`pickup`:l<.36&&(u=_4(`van`));break;case`bus`:l<.4&&(u=_4(`coaster`))}return u<0?s:u}(e,a,this.mood),s=s1[o],c=c1[s],l=T4(a.style),u=Math.random(),d=o===v4?`hothead`:u<.11?`timid`:u<.11+(y2(v2(this.mood.hour))?.24:.04)?`sleepy`:u>(l?.97:.93)&&c[0]<5?`show-off`:u>(l?.9:.76)||o===b4?`hothead`:`normal`,f=d===`timid`?.15:d===`sleepy`?.29:d===`hothead`?.92:d===`show-off`?.81:.46+Math.random()*.2,p=(g4[s]??1)*(d===`show-off`?1.23:.77+f*.39)*(l?1.04:a.style===1?.95:1),m=this.lanesOf(e);i<0&&(o===S4&&e.one&&e.w>=5&&Math.random()<.12?(n=-1,t=e.len-t,r=0):c[0]>6&&Math.random()<.84?r=m.n-1:(o===v4||d===`show-off`)&&(r=0));let h=this.laneLat(e,r,n)+(Math.random()-.5)*Math.min(.42,Math.max(0,m.lw-c[1]-.45));this.g.pose(e,t,n,h,Y);let g=E4(e)*p*(.75+.2*Math.random());for(let e of this.nearby(Y.x,Y.z,21)){if(Math.abs(e.y-Y.y)>1.8)continue;let t=e.x-Y.x,n=e.z-Y.z,r=t*Y.hx+n*Y.hz,a=Math.abs(-t*Y.hz+n*Y.hx),o=e.hx*Y.hx+e.hz*Y.hz,s=Math.abs(e.hz*Y.hx-e.hx*Y.hz);if(a>c[1]/2+Math.abs(o)*e.hw+s*e.hl+.23)continue;let l=Math.abs(r)-c[0]/2-Math.abs(o)*e.hl-s*e.hw;if(i<0&&e.kind<2&&r>0&&e.v<1.2&&l<18||l<1.6||r<0&&o>.5&&l<e.v*.82)return null;r>0&&(g=Math.min(g,Math.max(0,o*e.v)+Math.sqrt(7*(l-1))))}let _=g2[s],v={x:Y.x,z:Y.z,y:Y.y,hx:Y.hx,hz:Y.hz,v:g,hl:c[0]/2,hw:c[1]/2,kind:0,t:o,c:_[Math.random()*_.length|0],e,dir:n,s:t,lat:h,latT:h,driver:d,nerve:f,pace:p,turn:0,corner:50,limit:50,stopAt:1/0,layover:0,cooldown:0,released:!1,incident:0,clearance:0,con:null,ne:null,nd:1,nlat:0,wait:0,honk:Math.random()*4,brake:0,blink:0,think:Math.random(),gap:99,lv:0,yieldT:0,ox:0,oz:0,hitT:0,dead:!1,id:t3++,passed:0,tick:Math.random()*3|0,crossW:0,angry:0,blk:null,held:!1,freeT:0,dyn:s4(Math.random()*(l?.37:s===`old`||a.style===1?1:.74))};return e.n++,this.vs.push(v),this.put(v),this.plan(v),v}refresh(e,t){this.near.length=0;for(let n of this.g.edges.values()){let r=this.R+n.len;(n.mx-e)**2+(n.mz-t)**2<r*r&&this.near.push(n)}this.parked.length=0;for(let n of this.near)if(!(Math.hypot(n.mx-e,n.mz-t)-n.len/2>Math.min(130,this.R))){for(let r of this.parkedOf(n))if(Math.abs(r.x-e)+Math.abs(r.z-t)<170){let e=this.spaces.get(r);e||(e={x:r.x,z:r.z,y:0,hx:Math.cos(r.h),hz:Math.sin(r.h),v:0,hl:r.hl,hw:r.hw,kind:2,t:r.t,c:g2[s1[r.t]][r.c%g2[s1[r.t]].length],dyn:s4(fv(r.x,r.z))},this.spaces.set(r,e)),this.parked.push(e)}}}demand(e){let t=0,n=0;for(let r of this.near){r.jam=this.jamAt(r);let i=this.trim(r.a,r)+3,a=r.len-this.trim(r.b,r)-3;if(a<=i)continue;let o=Math.ceil((a-i)/35),s=(a-i)/o,c=this.load(r)*this.lanesOf(r).n*(r.one?1:2)*(r.link?.56:1)/17;for(let a=0;a<o;a++){let o=i+a*s;if(this.g.pose(r,o+s*.5,1,0,n3),(n3.x-e.x)**2+(n3.z-e.z)**2>this.Re*this.Re)continue;t+=s*c;let l=this.slots[n];l?(l.e=r,l.lo=o,l.hi=o+s,l.sum=t):this.slots[n]={e:r,lo:o,hi:o+s,sum:t},n++}}this.slots.length=n,this.total=t;let r=this.cap*.52*Math.sqrt(C2(this.mood.hour,this.mood.weekend))*(1-this.mood.empty);this.target=Math.min(this.cap,Math.floor(Math.min(t,r)+(this.phase+Math.floor(this.t/12)*.618034)%1))}fill(e,t,n=!1){if(!this.slots.length)return;let r=n?this.target*8:6;for(;this.vs.length<this.target&&r-->0;){let r=Math.random()*this.total,i=0,a=this.slots.length-1;for(;i<a;){let e=i+a>>1;this.slots[e].sum<r?i=e+1:a=e}let o=this.slots[i],s=o.e;if(!this.g.edges.has(s.id))continue;let c=this.lanesOf(s);if(s.n>=Math.ceil(Math.min(this.Re*2,s.len)*c.n*(s.one?1:2)/42))continue;let l=s.one||Math.random()<.5?1:-1,u=sv(o.lo,o.hi,Math.random()),d=l>0?u:s.len-u;this.g.pose(s,d,l,0,n3);let f=(n3.x-e.x)**2+(n3.z-e.z)**2;f>this.Re*this.Re||f<(n?196:2304)||!n&&f<this.Re*this.Re*.78&&t(n3.x,n3.z)||this.spawn(s,d,l,Math.random()*this.lanesOf(s).n|0)}}reset(){for(let e of this.vs)e.e.n--;this.vs.length=0,this.slots.length=this.target=0,this.incidents.reset(this.t),this.nt=0,this.turning=new WeakMap,this.phase=Math.random(),this.extra.length=0}nudge(e,t){let n=0;for(let r of this.vs){let i=r.x-e.x,a=r.z-e.z;Math.hypot(i,a)>16||Math.abs(r.y-e.y)>2||(Math.random()<(1.15-r.nerve)*t?(r.yieldT=2.6,n++):Math.random()<.35&&(r.honk=Math.min(r.honk,.3+Math.random())))}return n}update(e,t,n){this.t+=e,this.frame++;let r=(this.nt-=e)<=0;r&&(this.nt=.6,this.refresh(t.x,t.z),this.demand(t)),this.hash.clear();for(let e=0;e<this.used;e++)this.buckets[e].length=0;this.used=0;for(let e of this.vs)this.put(e);for(let e of this.parked)this.put(e);for(let e of this.extra)this.put(e);this.put(t),r&&this.incidents.update(this,t),this.fill(t,n);for(let r=this.vs.length-1;r>=0;r--){let i=this.vs[r],a=Math.hypot(i.x-t.x,i.z-t.z);i.dyn.loose?i.released=!0:i.dead||a>this.Re*1.12+14||!this.g.edges.has(i.e.id)||(i.wait>24||i.crossW>11||this.vs.length>this.target+2)&&!i.incident&&!i.dyn.wreck&&a>42&&!n(i.x,i.z)?(i.dead=!0,i.e.n--,this.vs[r]=this.vs[this.vs.length-1],this.vs.pop()):i.dyn.wreck||(i.released&&(i.released=!1,i.con||(this.g.pose(i.e,i.s,i.dir,i.lat,Y),i.ox=i.x-Y.x,i.oz=i.z-Y.z),i.think=i.layover=0,i.stopAt=1/0,i.hitT=Math.max(i.hitT,.6)),i.incident&&i.v===0&&this.incidents.limit(i)===0)||((this.frame+i.tick)%3==0&&this.sense(i,e*3),this.move(i,e))}}change(e,t){let n=t-e.lat;if(Math.abs(n)<.12)return!1;this.g.pose(e.e,e.s,e.dir,0,Y);let r=12+e.v;for(let t of this.nearby(e.x,e.z,Math.max(r,24))){if(t===e||Math.abs(e.y-t.y)>1.9)continue;let r=t.x-e.x,i=t.z-e.z,a=Y.hx*r+Y.hz*i,o=Y.hx*i-Y.hz*r,s=t,c=t.kind===0&&s.e===e.e&&s.dir===e.dir?s.latT-s.lat:0;if(Math.min(Math.abs(o-n),Math.abs(o+c-n))>e.hw+t.hw+.23&&(o*n<=0||Math.abs(o)>Math.abs(n)||Math.abs(o)<e.hw+t.hw+.1&&Math.abs(a)>e.hl+t.hl+.2))continue;let l=e.v-(Y.hx*t.hx+Y.hz*t.hz)*t.v,u=Math.abs(a)-e.hl-t.hl;if(!(e.wait>2&&t.v<1&&a>=0&&u>.4&&Math.abs(o-n)>e.hw+t.hw+.14)&&u<(a<0?1.4+Math.max(0,-l)*1.35:1.7+e.v*.29+Math.max(0,l)*1.05))return!1}return e.latT=t,e.blink=Math.sign(n),e.ne&&this.exitLane(e),!0}chooseLane(e,t){let n=e.e,r=this.lanesOf(n),i=this.lane(n,e.lat,e.dir),a=e.blk,o=e.t===x4,s=a&&(a.kind===2||a.kind===4||a.kind===1&&a.v<.5||a.kind===0&&(a.dyn.wreck||a.layover>0||a.incident||a.wait>2)),c=a&&!e.held&&e.gap<10+e.v*1.85&&(s||e.lv<Math.max(2,e.v*.87)||e.lv<E4(n)*e.pace*.72),l=e.stopAt-e.s<36;if(!(Math.abs(e.latT-e.lat)>.55)){if(t<Math.max(24,e.v*3)&&e.turn&&!s&&!e.yieldT){let a=i+e.turn;a>=0&&a<r.n&&t>9&&this.change(e,this.laneLat(n,a,e.dir)),e.blink=e.turn}else if(l||e.yieldT>0){let t=i<r.n-1?this.laneLat(n,i+1,e.dir):n.w/2-e.hw-.18-(e.dir>0?2*r.shift:0);this.change(e,t)}else if(!(e.t===v4&&a?.kind===0&&a.yieldT>0&&a.latT>e.lat+.75)){if(c&&(t>4||e.wait>1)){for(let t=-1;t<=1;t+=2){let a=i+t;if(a<0||a>=r.n)continue;let s=this.laneLat(n,a,e.dir);if(o&&r.lw>3.05&&e.lv<8&&this.change(e,s-t*r.lw*.5)||this.change(e,s))return}if(r.n===1&&(s||e.wait>1.8)){let t=n.w/2-e.hw-.12,i=Math.min(t,n.one?t:Math.max(0,t-2*r.shift));if(this.change(e,-t)||this.change(e,i))return}}e.wait<.2&&Math.abs(e.latT-e.lat)<.15&&(e.blink=0,t>16&&!c&&Math.abs(e.lat-this.laneLat(n,i,e.dir))>.65&&this.change(e,this.laneLat(n,i,e.dir)))}}}sense(e,t){let n=e.e,r=e.dir>0?n.b:n.a,i=e.con?0:n.len-this.trim(r,n)-e.s;!e.ne&&!e.con&&i<48&&e.think<=0&&this.plan(e);let a=10+e.hl+e.v*(1.35+e.v*.035),o=1e4,s=0,c=!1,l=!1,u=!1,d=e.hx,f=e.hz;e.con||(this.g.pose(n,Math.min(e.s+a*.32,n.len),e.dir,0,Y),d=Y.hx,f=Y.hz),e.limit=this.jams.length?this.incidents.limit(e):50,e.blk=null;let p=!e.con&&r.es.length>=3&&i<a,m=p&&r.ctl&&e.t!==v4&&!this.green(r,d,f),h=s1[e.t]===`taxi`||s1[e.t]===`taxiold`,g=.14+(1-e.nerve)*.19;p&&e.ne&&this.g.pose(e.ne,Math.min(e.ne.len*.6,this.trim(r,e.ne)+e.hl),e.nd,e.nlat,n3);for(let t of this.nearby(e.x+d*a*.35,e.z+f*a*.35,Math.max(16,a*.68+5))){if(t===e||Math.abs(e.y-t.y)>1.95)continue;let _=t,v=t.x-e.x,y=t.z-e.z,b=v*d+y*f,x=-v*f+y*d,S=t.hx*d+t.hz*f,C=t.hz*d-t.hx*f;if(e.t===v4&&t.kind===0&&_.t!==v4&&b>0&&b<42&&Math.abs(x)<2.3&&S>.7&&!_.dyn.wreck&&!_.dyn.loose&&(_.yieldT<=0&&(_.think=0),_.yieldT=1.35),b<0||b>a+6)continue;if(h&&t.kind===3&&x>1&&x<4.7&&b<16&&n.cls>=3&&(e.limit=4),p&&e.ne&&t.kind<=1&&!m&&e.freeT<=0){let a=t.x-n3.x,l=t.z-n3.z,u=t.v<1.1&&Math.abs(a*n3.hz-l*n3.hx)<e.hw+t.hw&&Math.abs(a*n3.hx+l*n3.hz)<e.hl+t.hl+.6,d=t.kind===1||_.e!==n&&(_.e.rb&&!n.rb||_.con||_.t===v4||n.link&&!_.e.link||_.e.cls<n.cls||e.turn<0&&!_.turn||_.e.cls===n.cls&&_.nerve>e.nerve),f=((r.x-t.x)*t.hx+(r.z-t.z)*t.hz)/Math.max(1,t.v),p=Math.abs((r.x-t.x)*t.hz-(r.z-t.z)*t.hx),m=d&&S<.85&&t.v>1.2&&p<r.r+2&&f>-.35&&f<2.5&&Math.abs(f-(i+r.r)/Math.max(4,e.v))<1.6;(u||m)&&i-e.hl<o&&i>e.hl-.5&&(o=Math.max(.12,i-e.hl),s=0,c=!0,e.blk=t)}let w=Math.abs(C),T=Math.abs(S),E=T*t.hw+w*t.hl,D=T*t.hl+w*t.hw,O=b-e.hl-D-(t.kind===0?_.clearance:0);if(O>o||O<-e.hl-.2)continue;let ee=t.kind===0&&_.e===n&&!e.con&&!_.con,k=Math.abs(x);if(ee&&_.dir===e.dir){let n=_.lat-e.lat;if((k=Math.min(Math.abs(n),Math.abs(_.latT-e.lat),Math.abs(_.lat-e.latT)))>e.hw+t.hw+g)continue}else{let n=t.kind===1?t.v<.5&&e.wait>1?.035:.42:t.kind===3?.5:t.kind===2?.12:g;if(k>e.hw+E+n&&(t.kind!==1&&t.kind!==3||C*x*t.v>=0||Math.abs(x+C*t.v*J(b/Math.max(e.v,2),0,1.5))>e.hw+E+n))continue}if(S<-.7&&t.kind<=1&&!e.con){let t=n.w/2-e.hw-.15-(e.dir>0?2*this.lanesOf(n).shift:0);if(x<.5&&t>e.latT&&(e.latT=Math.min(t,e.lat+1.3)),k>e.hw+E+.04)continue}if(t.kind===2&&(e.con||k>e.hw+E-.34||e.wait>2)){let t=x>0?-1:1,r=n.w/2-e.hw-.1;e.latT=J(e.lat+t*(e.hw+E+.19-k),-r,r)}else{if(t.kind===0&&S<.6&&S>-.7&&!_.dyn.wreck){let r=e.con&&!_.con||n.rb&&!_.e.rb||e.t===v4||!_.con&&e.nerve>_.nerve;if(t.v>.5&&Math.abs(x+C*t.v*J(O/Math.max(e.v,2),0,1.8))>e.hw+E+.5||r&&O>2&&_.v<1||r&&e.crossW>1||e.freeT>0)continue;l=!0}t.kind===1&&O<Math.max(4,e.v*.8)&&e.v>t.v*S+2&&(u=!0),o=O,s=Math.max(0,t.v*S),c=!1,e.blk=t}}if(!e.con&&e.turn&&i<a&&i>e.hl-.5&&e.wait<4){let t=this.turning.get(r);t&&t!==e&&!t.dead&&t.con&&!t.dyn.loose&&!t.dyn.wreck&&t.wait<4&&(t.dir>0?t.e.b:t.e.a)===r&&i-e.hl<o&&(o=Math.max(.15,i-e.hl),s=0,c=!0,e.blk=t)}if(m&&i>e.hl-.5&&i-e.hl<o&&(o=Math.max(.15,i-e.hl),s=0,c=!0,e.blk=null),e.stopAt-e.s<a&&(e.stopAt-e.s<1.55&&e.v<1||e.s>=e.stopAt?(e.layover=1.8+Math.random()*3.2,e.stopAt=1/0):e.limit=Math.min(e.limit,Math.sqrt(10*Math.max(0,e.stopAt-e.s-1)))),!m&&e.wait>2.5&&e.blk&&e.blk.kind===0&&!c){let t=e.blk;!t.dyn.wreck&&!t.incident&&t.v<.5&&(e.con||t.con||t.blk===e||e.wait>6)&&(e.freeT=Math.max(e.freeT,.65))}if(!m&&e.freeT>0&&e.blk?.kind===0&&!c&&(o=Math.max(o,3)),e.held=c,e.gap=o,e.lv=s,e.crossW=l&&e.v<.3?e.crossW+t:0,e.wait>2.5&&!m&&!c&&e.blk?.kind===1&&!e.con&&this.lanesOf(n).n===1){let t=n.w/2-e.hw-.035;e.blk.v<.5&&t>1.8&&e.latT>-t+.08&&this.change(e,-t)}if(e.wait>3.5&&!m&&e.freeT<=0){let t=e.blk,n=!0;for(let r=0;t&&t.kind===0&&r<12;r++){if(t===e){n&&(e.freeT=1.8);break}t.id<e.id&&(n=!1),t=t.blk}}if(e.think-=t,!e.incident&&!e.con&&e.layover<=0&&(e.think<=0||u&&e.think<.2)&&(e.think=e.driver===`sleepy`?1.15:sv(.81,.34,e.nerve),this.chooseLane(e,i)),e.honk-=t,(e.honk<=0||u&&e.honk<2)&&!y2(v2(this.mood.hour))){let t=T4(this.zones[n.zone].style),r=u||e.angry>0;r||!c&&(e.wait>2.8||o<4&&e.v>4)&&Math.random()<(t?.18:.68)*e.nerve?(this.onHonk(e.x,e.z,e.t,r||e.nerve>.8?.43:.15),e.honk=(t?9:3)+Math.random()*6,e.angry=0):r||(e.honk=.55)}}move(e,t){let n=e.con&&e.ne?e.ne:e.e;e.yieldT=Math.max(0,e.yieldT-t),e.cooldown-=t,e.freeT-=t,e.hitT-=t,e.layover>0&&(e.layover-=t,e.blink=1,e.layover<=0&&(e.blink=-1,e.think=0));let r=Math.min(e.limit,E4(n)*e.pace*this.mood.speed*(1-.3*this.mood.rain));if(e.ne&&e.corner<30){let t=e.con?0:Math.max(0,e.e.len-e.s-this.trim(e.dir>0?e.e.b:e.e.a,e.e));r=Math.min(r,Math.sqrt(e.corner*e.corner+8*t))}e.yieldT>0&&(r*=.65),(e.hitT>0||e.layover>0)&&(r=0),e.freeT>0&&(r=Math.min(r,2.5));let i=Math.max(.1,e.gap-e.v*t),a=e.v-e.lv,o=sv(1.16,.58,e.nerve)+this.mood.rain*.38,s=.85+.38*(1-e.nerve)+Math.max(0,e.v*o+e.v*a/6.4),c=e.v/Math.max(.5,r),l=e.hl>3?1.8:2.25+1.15*e.nerve,u=r===0||e.gap<.32?-9:J(l*(1-c**3-(s/i)**2),-9,l);e.gap-=a*t;let d=Math.max(0,e.v+u*t);e.brake=lv(e.brake,+(u<-.7||d<.2),9,t),e.wait=e.v<.35?e.wait+t:0;let f=e.e,p=e.s,m=e.lat,h=e.con,g=e.ne,_=e.dir;e.v=d,e.s+=d*t;let v=e.latT-e.lat,y=Math.min(e.t===x4?2.2:1.6,(e.wait>.45?.76:.2)+d*.28)*t;if(e.lat+=J(v,-y,y),!e.con){let t=e.dir>0?e.e.b:e.e.a,n=e.e.len-this.trim(t,e.e);if(e.s>=n){e.ne||this.plan(e);let r=e.ne;if(!r||!this.g.edges.has(r.id)){e.dead=!0;return}e.latT=e.lat,this.exitLane(e),this.g.pose(e.e,n,e.dir,e.lat,Y);let i=this.trim(t,r);this.g.pose(r,i,e.nd,e.nlat,n3);let a=Math.hypot(n3.x-Y.x,n3.z-Y.z),o=Math.max(.4,a*.42);e.con={x0:Y.x,z0:Y.z,y0:Y.y,x1:Y.x+Y.hx*o,z1:Y.z+Y.hz*o,x2:n3.x-n3.hx*o,z2:n3.z-n3.hz*o,x3:n3.x,z3:n3.z,y3:n3.y,len:Math.max(.6,a*1.08)},e.turn&&this.turning.set(t,e),e.s-=n}}if(e.con){let t=e.con;if(e.s>=t.len)e.s=this.trim(e.nd>0?e.ne.a:e.ne.b,e.ne)+e.s-t.len,e.e.n--,e.e=e.ne,e.e.n++,e.dir=e.nd,e.lat=e.latT=e.nlat,e.ne=null,e.con=null,e.blink=0;else{let n=e.s/t.len,r=1-n,i=r*r*r*t.x0+3*r*r*n*t.x1+3*r*n*n*t.x2+n*n*n*t.x3,a=r*r*r*t.z0+3*r*r*n*t.z1+3*r*n*n*t.z2+n*n*n*t.z3,o=3*r*r*(t.x1-t.x0)+6*r*n*(t.x2-t.x1)+3*n*n*(t.x3-t.x2),s=3*r*r*(t.z1-t.z0)+6*r*n*(t.z2-t.z1)+3*n*n*(t.z3-t.z2),c=Math.hypot(o,s)||1;Y.x=i,Y.z=a,Y.y=sv(t.y0,t.y3,n),Y.hx=o/c,Y.hz=s/c}}if(!e.con){this.g.pose(e.e,e.s,e.dir,e.lat,Y);let t=J(v*.2,-.26,.26)*J(d/2)*Math.min(1,7/Math.max(d,1));if(Math.abs(t)>.01){let e=Math.cos(t),n=Math.sin(t),r=Y.hx*e-Y.hz*n;Y.hz=Y.hx*n+Y.hz*e,Y.hx=r}}let b=e.wait>.5?0:Math.min(1,.2+d*.07);e.ox=lv(e.ox,0,b,t),e.oz=lv(e.oz,0,b,t);let x=1-Math.exp(-(4+d*1.2)*t),S=sv(e.hx,Y.hx,x),C=sv(e.hz,Y.hz,x),w=Math.hypot(S,C)||1;Y.hx=S/w,Y.hz=C/w,Y.x+=e.ox,Y.z+=e.oz;let T=Y.x-e.x,E=Y.z-e.z,D=(d*1.45+1.7)*t;if(T*T+E*E>D*D){let t=D/Math.hypot(T,E);Y.x=e.x+T*t,Y.z=e.z+E*t}let O=this.trial;O.hx=Y.hx,O.hz=Y.hz,O.x=Y.x,O.y=Y.y,O.z=Y.z,O.hl=e.hl,O.hw=e.hw;for(let n of this.nearby(Y.x,Y.z,e.hl+6))if(n!==e&&n.kind===0&&e3(O,n)&&!e3(e,n)){if(e.wait>.5&&(e.x-n.x)*e.hx+(e.z-n.z)*e.hz>0){O.hx=e.hx,O.hz=e.hz;let t=!0;for(let n of this.scan)if(n!==e&&e3(O,n)){t=!1;break}if(t){Y.hx=e.hx,Y.hz=e.hz;break}}if(e.e!==f&&(e.e.n--,f.n++),e.e=f,e.dir=_,e.s=p,e.lat=m,e.con=h,e.ne=g,e.v=0,h||(e.latT=e.lat),e.wait>.65){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i)||1,o=Math.min(.9*t,Math.max(0,3-Math.hypot(e.ox,e.oz))),s=r*o/a,c=i*o/a;O.x=e.x+s,O.z=e.z+c,O.hx=e.hx,O.hz=e.hz;let l=!0;for(let t of this.scan)if(t!==e&&t!==n&&e3(O,t)){l=!1;break}l&&(e.x+=s,e.z+=c,e.ox+=s,e.oz+=c)}e.brake=1,e.blk=n,e.gap=0,e.think=Math.min(e.think,.15);return}e.hx=Y.hx,e.hz=Y.hz,e.x=Y.x,e.z=Y.z,e.y=Y.y,(h||f!==e.e||_!==e.dir)&&!e.con&&(e.turn=0,e.corner=50,e.think=0,e.stopAt=1/0,this.plan(e))}trial={x:0,y:0,z:0,hx:1,hz:0,v:0,hl:0,hw:0,kind:0}},i3=class{nx=0;nz=0;depth=0;x=0;z=0;x2=0;z2=0;speed=0;slide=0;impulse=0;box(e,t){let n=t.x-e.x,r=t.z-e.z,i=1/0,a=0;for(let o=0;o<4;o++){let s=o<2?e:t,c=o<2?t:e,l=o&1?-s.hz:s.hx,u=o&1?s.hx:s.hz,d=n*l+r*u,f=(o&1?s.hw:s.hl)+Math.abs(l*c.hx+u*c.hz)*c.hl+Math.abs(u*c.hx-l*c.hz)*c.hw-Math.abs(d);if(f<=0)return!1;f<i-1e-6&&(i=f,a=o,this.nx=d<0?-l:l,this.nz=d<0?-u:u)}this.depth=i;let o=a<2?e:t,s=a<2?t:e,c=a<2?this.nx:-this.nx,l=a<2?this.nz:-this.nz,u=a&1?o.hl:o.hw,d=a&1?o.hw:o.hl,f=s.hx*c+s.hz*l,p=s.hx*l-s.hz*c,m=Math.abs(f)>Math.abs(p),h=(m?s.hl:s.hw)*Math.sign(m?f:p),g=m?s.hx:-s.hz,_=m?s.hz:s.hx,v=s.x-g*h,y=s.z-_*h,b=(y-o.z)*c-(v-o.x)*l,x=g*c+_*l,S=m?s.hw:s.hl;if(Math.abs(x)<1e-7)return!1;let C=-b/x,w=u/Math.abs(x),T=Math.max(-S,C-w),E=Math.min(S,C+w),D=(v-o.x)*c+(y-o.z)*l-d,O=g*l-_*c;return O>1e-7?E=Math.min(E,-D/O):O<-1e-7&&(T=Math.max(T,-D/O)),this.x=v-_*T,this.z=y+g*T,this.x2=v-_*E,this.z2=y+g*E,!0}circle(e,t,n,r){let i=t-e.x,a=n-e.z,o=J(i*e.hx+a*e.hz,-e.hl,e.hl),s=J(a*e.hx-i*e.hz,-e.hw,e.hw),c=o*e.hx-s*e.hz,l=o*e.hz+s*e.hx,u=(i-c)**2+(a-l)**2;if(u>=r*r)return!1;let d=Math.sqrt(u);if(d<1e-7){let t=e.hl-Math.abs(o)<e.hw-Math.abs(s),n=Math.sign(t?o:s)||1;this.nx=n*(t?e.hx:-e.hz),this.nz=n*(t?e.hz:e.hx),this.depth=r+(t?e.hl-Math.abs(o):e.hw-Math.abs(s))}else this.nx=(i-c)/d,this.nz=(a-l)/d,this.depth=r-d;return this.x=this.x2=e.x+c,this.z=this.z2=e.z+l,!0}solve(e,t,n,r=1/0,i=.42){let{nx:a,nz:o,x:s,z:c,x2:l,z2:u}=this,d=e.dyn,f=n?.dyn,p=1/t,m=n?1/r:0,h=p+m,g=3*p/(e.hl*e.hl+e.hw*e.hw),_=n?3*m/(n.hl*n.hl+n.hw*n.hw):0,v=(s-e.x)*o-(c-e.z)*a,y=n?(s-n.x)*o-(c-n.z)*a:0,b=(l-s)*o-(u-c)*a,x=v+b,S=y+b,C=(d.vx-(f?.vx??0))*a+(d.vz-(f?.vz??0))*o,w=C+v*d.w-y*(f?.w??0),T=C+x*d.w-S*(f?.w??0);if(this.speed=Math.max(w,T,0),this.impulse=0,this.slide=0,this.speed>0){let t=h+g*v*v+_*y*y,r=h+g*x*x+_*S*S,C=h+g*v*x+_*y*S,E=t*r-C*C,D=0,O=0;E>t*r*1e-7&&(D=(w*r-T*C)/E,O=(T*t-w*C)/E),(D<=0||O<=0)&&(w>0&&w*C>=T*t?(D=w/t,O=0):T>0?(O=T/r,D=0):(D=w/t,O=0));let ee=O/(D+O),k=this.speed<1?0:sv(.23,.08,J(this.speed/25)),A=this.impulse=(D+O)*(1+k);this.x=sv(s,l,ee),this.z=sv(c,u,ee),d.vx-=A*p*a,d.vz-=A*p*o,d.w-=A*g*(v+ee*b),f&&(f.vx+=A*m*a,f.vz+=A*m*o,f.w+=A*_*(y+ee*b));let te=(this.x-e.x)*a+(this.z-e.z)*o,j=n?(this.x-n.x)*a+(this.z-n.z)*o:0,M=(d.vz-(f?.vz??0))*a-(d.vx-(f?.vx??0))*o+te*d.w-j*(f?.w??0);this.slide=Math.abs(M);let ne=J(M/(h+g*te*te+_*j*j),-i*A,i*A);d.vx+=ne*p*o,d.vz-=ne*p*a,d.w-=ne*g*te,f&&(f.vx-=ne*m*o,f.vz+=ne*m*a,f.w+=ne*_*j)}let E=Math.max(0,this.depth-.001)/h;e.x-=a*E*p,e.z-=o*E*p,n&&(n.x+=a*E*m,n.z+=o*E*m)}},a3={school:7200,van:1820,ambulance:2800,police:1800};function o3(e){return e.kind===1?e.model:s1[e.t]}function s3(e){let t=o3(e);return c4[t]??a3[t]??1200}function c3(e,t,n,r){let i=e.dyn,a=n*e.hx+r*e.hz,o=r*e.hx-n*e.hz,s=Math.abs(a)>Math.abs(o)?a>0?0:1:o<0?2:3,c=J((t-.65)/15)/(e.kind===1?e.st.tough:1);if(i.dmg[s]=J(i.dmg[s]+c),Math.abs(a*o)>.32){let e=s<2?o<0?2:3:a>0?0:1;i.dmg[e]=J(i.dmg[e]+c*.28)}i.dirt=J(i.dirt+c*.14),i.vup=Math.max(i.vup,J((t-3)*.17,0,3.8)),i.vpitch=J(i.vpitch-a*t*.14,-2.8,2.8);let l=o3(e),u=l===`moto`||l===`tuktuk`||l===`cart`,d=u?3.2:l===`micro`||l===`suzuki`||l===`suv`?11:15;t*(Math.abs(o)+(u?.7:.15))>d&&Math.abs(i.roll)<.7?(i.vroll=-(Math.sign(o)||1)*(u?5.5:7.6),e.kind!==1&&(i.wreck=!0)):Math.abs(i.vroll)<3&&(i.vroll=J(i.vroll-o*t*.17,-2.6,2.6)),e.kind!==1&&i.dmg[s]>.94&&(i.wreck=!0)}function l3(e,t,n=0,r=0){let i=e.dyn;i.vup-=9.81*t,i.up+=i.vup*t,i.up<=0&&(i.up=0,i.vup=i.vup<-.9?-i.vup*.26:0),i.vpitch+=((r-i.pitch)*108-14*i.vpitch)*t,i.pitch+=i.vpitch*t;let a=Math.abs(i.roll),o=Math.sign(i.roll)||Math.sign(i.vroll);if(e.kind===1&&(a>.65||Math.abs(i.vroll)>4))i.roll+=Math.sign(i.vroll)*Math.max(4.8,Math.abs(i.vroll))*t,Math.abs(i.roll)>=Math.PI*2&&(i.roll=0,i.vroll=0);else{if(a>.65&&i.wreck){let t=o3(e),r=t===`moto`||t===`cart`||t===`tuktuk`?Math.PI/2:Math.PI;n=o*r,a>r&&i.vroll*o>0&&(i.vroll*=-.26)}else if(Math.abs(i.vroll)>4){i.roll+=i.vroll*t;return}i.vroll+=((n-i.roll)*83-i.vroll*11)*t,i.roll+=i.vroll*t}}function u3(e,t,n){let r=e.dyn,i=Math.sign(t.lat)||1,a=-t.tz*i,o=t.tx*i,s=e.hx*a+e.hz*o,c=e.hx*o-e.hz*a,l=e.hl*.63,u=e.hw*.82,d=Math.abs(t.lat)+l*Math.abs(s)+u*Math.abs(c)-t.e.w*.5;if(d<-.12)return!1;if(n||d<.03||!t.e.sw||t.e.br||t.e.link)return n;let f=l*J(s*6,-1,1)*c-u*J(c*6,-1,1)*s,p=r.vx*a+r.vz*o+r.w*f;if(p>.55&&r.up<.08){let t=3/(e.hl**2+e.hw**2),n=Math.min(1.45,.25*p)/(1+t*f*f);r.vx-=n*a,r.vz-=n*o,r.w-=n*t*f,r.vup=Math.max(r.vup,Math.min(1.55,p*.16)),r.vroll-=c*n*.65,r.vpitch+=s*n*.36,e.kind===1&&e.ev.push({k:`bump`,v:p})}return!0}var d3=class{p;tr;g;fx;contact=new i3;loose=[];actor;rail={x:0,z:0,hx:1,hz:0,hl:0,hw:.025,y:0,v:0,kind:4};pose={x:0,z:0,hx:1,hz:0,y:0};wet=0;constructor(e,t,n){this.p=e,this.tr=t,this.g=n}get active(){return this.loose.length}reset(){for(let e of this.loose)e.v.dyn.loose=!1;this.loose.length=0}wake(e){e.dyn.loose||(e.dyn.loose=!0,this.loose.push({v:e,age:0,quiet:0,onKerb:!1}),e.kind===0&&(e.brake=1,e.angry=3,e.honk=.3))}strike(e,t,n=!1){let r=this.contact,i=s3(e),a=t?s3(t):1/0;e===this.p&&(this.p.blocked=!0),t&&!t.dyn.loose&&(t.dyn.vx=t.hx*t.v,t.dyn.vz=t.hz*t.v,t.dyn.w=0),r.solve(e,i,t,a,(t?.37:.52)*(1-.25*this.wet));let o=r.impulse/i,s=r.impulse/a;if(t&&(!t.dyn.loose&&(s>.08||r.depth>.025)&&this.wake(t),t.v=t.dyn.vx*t.hx+t.dyn.vz*t.hz),r.speed<.55||(o>.55&&c3(e,o,r.nx,r.nz),t&&s>.55&&c3(t,s,-r.nx,-r.nz),(r.speed>1.4||r.slide>4)&&this.fx?.impact(r.x,e.y+.55,r.z,r.nx,r.nz,r.speed,r.slide),e!==this.p))return;let c=this.p;if(c.lastHit=0,c.contact>0&&o<5)return;c.contact=.28;let l=Math.min(r.speed,o*1.8);c.ev.push({k:n?`edge`:t?l>3.2?`crash`:`scrape`:`wall`,v:l,veh:t?.kind===0?t:void 0}),t?.kind===0&&l>1.6&&this.tr.onHonk(t.x,t.z,t.t,l>6?.54:.22)}visit=e=>{let t=this.actor;if(e===t||e.kind===1||e.kind===3||Math.abs(t.y-e.y)>1.95)return;let n=e.x-t.x,r=e.z-t.z,i=t.hl+t.hw+e.hl+e.hw;if(Math.abs(n)>i||Math.abs(r)>i)return;let a=this.contact;if(e.kind===4){if(e.broken||(e.radius?!a.circle(t,e.x,e.z,e.radius):!a.box(t,e)))return;if(e.object!==void 0&&e.object!==0){if(t.dyn.vx**2+t.dyn.vz**2<.25)return;e.broken=!0,this.fx?.break(e,t.dyn.vx,t.dyn.vz);let n=e.object===1||e.object===3?.93:.989;t.dyn.vx*=n,t.dyn.vz*=n,t===this.p&&this.p.ev.push({k:`bump`,v:Math.abs(t.v)})}else this.strike(t,null)}else e.kind!==0&&e.kind!==2||!a.box(t,e)||e.dead||(e.dyn??=s4(),this.strike(t,e))};walls(e,t,n){if(e.y>=3)return;let r=e.hl+e.hw+.1,i=e.x,a=e.z,o=Math.floor((i-r)/_y),s=Math.floor((i+r)/_y),c=Math.floor((a-r)/_y),l=Math.floor((a+r)/_y);for(let n=o;n<=s;n++)for(let o=c;o<=l;o++){let s=J(i,n*_y,(n+1)*_y-.001),c=J(a,o*_y,(o+1)*_y-.001);this.segments(e,this.g.walls(s,c,t),r)}for(let t=0;t<n.length;t++){let r=n[t];this.contact.circle(e,r.x,r.z,r.r)&&this.strike(e,null)}}segments(e,t,n){for(let r=0;r<t.length;r+=4){let i=t[r],a=t[r+1],o=t[r+2],s=t[r+3];if(Math.min(i,o)>e.x+n||Math.max(i,o)<e.x-n||Math.min(a,s)>e.z+n||Math.max(a,s)<e.z-n)continue;let c=this.rail,l=o-i,u=s-a,d=Math.sqrt(l*l+u*u);d<.001||(c.x=(i+o)/2,c.z=(a+s)/2,c.hx=l/d,c.hz=u/d,c.hl=d/2,this.contact.box(e,c)&&this.strike(e,null))}}edge(e,t){let n=Math.sign(t.lat)||1,r=this.rail,i=n*t.e.w/2-t.lat;r.x=e.x-t.tz*i,r.z=e.z+t.tx*i,r.hx=t.tx,r.hz=t.tz,r.hl=12,this.contact.box(e,r)&&this.strike(e,null,!0)}contacts(e,t,n){this.actor=e,this.tr.around(e.x,e.z,e.hl+9,this.visit),this.walls(e,t,n)}dodge(e){for(let t=0;t<this.loose.length;t++){let n=this.loose[t].v,r=n.dyn,i=Math.sqrt(r.vx*r.vx+r.vz*r.vz);if(i<2)continue;let a=r.vx/i,o=r.vz/i;for(let t=0;t<e.length;t++){let r=e[t],s=r.x-n.x,c=r.z-n.z;if(r.jump>0||Math.abs(r.y-n.y)>2)continue;let l=s*a+c*o,u=c*a-s*o;if(l<0||l>n.hl+i*.4||Math.abs(u)>n.hw+.5+Math.abs(a*n.hz-o*n.hx)*n.hl)continue;let d=Math.sign(u)||1;r.jx=-o*d,r.jz=a*d,r.jump=.42}}}step(e,t,n,r){this.wet=t;let i=this.p;for(let t=this.loose.length-1;t>=0;t--){let n=this.loose[t],r=n.v;(r.dead||Math.abs(r.x-i.x)+Math.abs(r.z-i.z)>190||(r.kind===0?!this.tr.vs.includes(r):!this.tr.parked.includes(r))||this.advance(n,e))&&(r.dyn.loose=!1,this.loose[t]=this.loose[this.loose.length-1],this.loose.pop())}this.contacts(i,n,r);for(let e=0;e<this.loose.length;e++)this.contacts(this.loose[e].v,n,r)}advance(e,t){let n=e.v,r=n.dyn;e.age+=t;let i=Math.atan2(n.hz,n.hx)+r.w*t;n.hx=Math.cos(i),n.hz=Math.sin(i);let a=r.vx*n.hx+r.vz*n.hz,o=r.vz*n.hx-r.vx*n.hz,s=(1-this.wet*.36)*(r.up>.05?.12:1),c=(n.kind===2||r.wreck?6.7:e.age<.25?1.8:4.8)*s*t,l=a-J(a,-c,c),u=o-J(o,-8*s*t,8*s*t);r.vx=l*n.hx-u*n.hz,r.vz=l*n.hz+u*n.hx,r.w=lv(r.w,0,s*1.85,t),n.x+=r.vx*t,n.z+=r.vz*t,n.v=l,r.spin-=l*t/.31,l3(n,t);let d=this.g.surface(n.x,n.z,n.y),f=d.hit;return f&&(n.y=lv(n.y,d.y,14,t),n.y>1.1?this.edge(n,f):e.onKerb=u3(n,f,e.onKerb)),r.dmg[0]>.5&&Math.random()<t*9&&this.fx?.smoke(n,r.dmg[0]),e.quiet=l*l+u*u<.12&&Math.abs(r.w)<.09?e.quiet+t:0,e.age>9&&(r.wreck=!0),r.wreck||n.kind===2?e.quiet<.45||Math.abs(r.vroll)+Math.abs(r.vpitch)>.06||r.up>.01?!1:(n.v=r.vx=r.vz=r.w=0,!0):e.age<.35||Math.abs(u)>.85||Math.abs(r.w)>.55||l<-.45?!1:this.rejoin(n,t)}rejoin(e,t){let n=e.con,r=this.pose,i=n?n.len:e.e.len-Math.min((e.dir>0?e.e.b:e.e.a).r+.5,e.e.len*.42);for(let t=0;t<3;t++){if(n){let t=J(e.s/n.len),i=1-t;r.x=i*i*i*n.x0+3*i*i*t*n.x1+3*i*t*t*n.x2+t*t*t*n.x3,r.z=i*i*i*n.z0+3*i*i*t*n.z1+3*i*t*t*n.z2+t*t*t*n.z3;let a=i*i*(n.x1-n.x0)+2*i*t*(n.x2-n.x1)+t*t*(n.x3-n.x2),o=i*i*(n.z1-n.z0)+2*i*t*(n.z2-n.z1)+t*t*(n.z3-n.z2),s=Math.sqrt(a*a+o*o)||1;r.hx=a/s,r.hz=o/s,r.y=sv(n.y0,n.y3,t)}else this.g.pose(e.e,e.s,e.dir,e.lat,r);let a=(e.x-r.x)*r.hx+(e.z-r.z)*r.hz;if(Math.abs(a)<.02||t===2)break;e.s=J(e.s+a,0,i)}let a=r.x-e.x,o=r.z-e.z,s=Math.sqrt(a*a+o*o);if(s>9)return e.dyn.wreck=!0,!1;let c=Math.atan2(e.hz,e.hx),l=uv(c,Math.atan2(r.hz,r.hx)),u=c+J(l,-1.7*t,1.7*t);e.hx=Math.cos(u),e.hz=Math.sin(u);let d=Math.min(1,t*1.6/(s||1));return e.x+=a*d,e.z+=o*d,e.y=lv(e.y,r.y,6,t),s>.12||Math.abs(l)>.06?!1:(e.ox=e.x-r.x,e.oz=e.z-r.z,e.v=Math.max(0,e.v),e.dyn.w=0,e.dyn.pitch=e.dyn.roll=e.dyn.up=0,e.think=e.wait=e.crossW=e.hitT=0,!0)}},f3=class{g;tr;x=0;z=0;y=0;h=0;hx=1;hz=0;vx=0;vz=0;v=0;hl=2.05;hw=.82;kind=1;steer=0;yaw=0;slip=0;pitch=0;roll=0;susp=0;sv=0;on=!0;hit=null;rpm=0;idle=0;ev=[];st={accel:5.4,vmax:31,turn:1,grip:1,tough:1,hl:2.05,hw:.82};lastHit=9;contact=0;model=`taxi`;dyn=s4(.08);crash;lx=0;lz=0;ly=0;lh=0;rough=0;sand=0;transfer=0;bumps=0;onKerb=!1;stuck=0;traction=0;near=[];ahead=[];stamp=[];tick=0;left=9;right=9;candidate=null;gap=0;side=0;constructor(e,t){this.g=e,this.tr=t,this.crash=new d3(this,t,e)}place(e,t,n,r){this.lx=this.x=e,this.lz=this.z=t,this.ly=this.y=n,this.lh=this.h=r,this.hx=Math.cos(r),this.hz=Math.sin(r),this.dyn=s4(.08),this.vx=this.vz=this.v=this.yaw=this.pitch=this.roll=this.steer=this.susp=this.sv=0,this.rough=this.sand=this.slip=this.stuck=this.transfer=this.traction=this.bumps=this.contact=0,this.idle=this.rpm=0,this.onKerb=!1,this.lastHit=9,this.on=!0,this.hit=null,this.near.length=this.ahead.length=this.stamp.length=0}heal(e){let t=this.dyn;for(let n=0;n<4;n++)t.dmg[n]=Math.max(0,t.dmg[n]-e);e>=1&&(t.dirt=.04)}update(e,t,n,r,i){if(this.ev.length=0,e<=0)return;let a=Math.sqrt(this.vx*this.vx+this.vz*this.vz),o=Math.max(1,Math.ceil(e*Math.max(60,a*2,this.crash.active?96:0)));for(let a=0;a<o;a++)this.step(e/o,t,n,r,i);this.passes();let s=Math.abs(this.v);this.idle=s<.6?this.idle+e:0;let c=s<6?0:s<12?6:s<19?12:19,l=s<6?6:s<12?12:s<19?19:Math.max(27,this.st.vmax);this.rpm=lv(this.rpm,.18+.72*(.75*J((s-c)/(l-c))+.25*cv(0,1,s))+t.gas*.14,9,e),this.lastHit>2&&this.heal(e*.018),this.on&&this.lastHit>1&&s>1&&Math.abs(this.dyn.roll)<.25&&(this.lx-this.x)**2+(this.lz-this.z)**2>64&&(this.lx=this.x,this.lz=this.z,this.ly=this.y,this.lh=this.h),this.stuck=t.gas>.65&&!t.hand&&s<.55&&this.blocked?this.stuck+e:0,this.stuck>4&&this.escape()}blocked=!1;escape(){let e=this.g.nearest(this.lx,this.lz,this.ly,60)??this.g.nearest(this.x,this.z,this.y,120);if(!e)return;let t=e.e.one||e.tx*Math.cos(this.lh)+e.tz*Math.sin(this.lh)>0?1:-1,n={x:0,y:0,z:0,hx:0,hz:0},r=!1;for(let i=0;i<12;i++){let a=(t>0?e.s:e.e.len-e.s)+(i%2==0?-1:1)*(4+Math.floor(i/2)*5);if(!(a<2||a>e.e.len-2)&&(this.g.pose(e.e,a,t,e.e.one?0:e.e.w*.22,n),!((n.x-this.x)**2+(n.z-this.z)**2<16)&&(r=!0,this.tr.around(n.x,n.z,10,e=>{e!==this&&e.kind!==3&&Math.abs(e.y-n.y)<2&&(e.x-n.x)**2+(e.z-n.z)**2<(e.hl+this.hl+.2)**2&&(r=!1)}),r)))break}if(r){let e=this.dyn;this.place(n.x,n.z,n.y,Math.atan2(n.hz,n.hx)),this.dyn.dmg=e.dmg,this.dyn.dirt=e.dirt}else this.stuck=3}step(e,t,n,r,i){this.lastHit+=e,this.contact-=e,this.bumps-=e;let a=this.st,o=this.dyn,s=this.vx*this.hx+this.vz*this.hz,c=s,l=this.vz*this.hx-this.vx*this.hz,u=Math.abs(c),d=cv(4,30,u),f=o.up>.085||Math.abs(o.roll)>.62,p=a.grip*(1-n*.36)*(1-this.sand*.3)*(this.on?1:.73),m=J(t.steer,-1,1),h=(m*this.steer<0||Math.abs(m)<Math.abs(this.steer)?8.6:5.9)*(1-.42*d);this.steer+=J(m-this.steer,-e*h,e*h);let g=(o.dmg[3]-o.dmg[2]+.32*o.dmg[0])*.027*cv(3,12,u),_=this.steer*(.72+.28*Math.abs(this.steer))+g,v=a.hl*1.27,y=o.steerA=_*(.65/(1+.011*u*u))*a.turn;if(!f){let n=t.gas>.02,r=t.brake>.02,i=a.vmax*(this.on?1:.73);n&&(c+=c<-.4?Math.min(-c,11*e):t.gas*Math.min(p*10,a.accel*(1-J(c/i)**1.85)*(1+.65*(1-cv(0,7,c))))*e),r&&(c>.35?c=Math.max(0,c-t.brake*11.4*Math.min(1.1,p)*e):c>-6.2&&(c=Math.max(-6.2,c-t.brake*4.6*e)));let o=(t.hand?5.2:0)+(n||r?0:.72)+u*(this.on?.023+.052*this.sand:.24);c-=J(c,-o*e,o*e),this.transfer=lv(this.transfer,J((c-s)/e,-12,10),9,e),this.traction=lv(this.traction,t.hand?cv(2,6,u):0,t.hand?14:6,e);let d=v*.46,f=v-d,m=J(.54-this.transfer*.012,.4,.68),h=10.8*p*Math.sqrt(1-.48*J(Math.abs(this.transfer)/(11*p))**2),g=Math.max(3.2,u),_=(l+d*this.yaw-c*Math.tan(y))/g,b=(l-f*this.yaw)/g,x=-h*m*Math.tanh(_*10),S=-h*(1-m)*(1-.78*this.traction)*Math.tanh(b*12),C=cv(2,6,u),w=J(c*Math.tan(y)/v,-h/g,h/g),T=cv(.12,.62,this.lastHit),E=w*(1+.72*this.traction),D=(x*d-S*f)*3/(this.hl*this.hl+this.hw*this.hw);this.yaw+=D*C*e,this.yaw=lv(this.yaw,E,sv(17,4.8,C)*(1-.42*this.traction)*T+1.4*(1-T),e),l+=e*(x+S),l=lv(l,0,(1-C)*15+T*(1-this.traction)*1.55,e),this.slip=Math.abs(l)+Math.abs(b)*u*.22+this.traction*u*.21;let O=this.vx*this.vx+this.vz*this.vz+c*c-s*s,ee=Math.sqrt(J(O/(c*c+l*l||1)));c*=ee,l*=ee}this.h+=this.yaw*e,o.vx=this.hx*c-this.hz*l,o.vz=this.hz*c+this.hx*l,o.w=this.yaw,this.hx=Math.cos(this.h),this.hz=Math.sin(this.h),this.x+=o.vx*e,this.z+=o.vz*e,this.blocked=!1,this.road(e,u),this.crash.step(e,n,r,i),this.vx=o.vx,this.vz=o.vz,this.yaw=o.w,this.v=this.hx*o.vx+this.hz*o.vz,o.spin-=this.v*e/.31;let b=this.model===`micro`||this.model===`tuktuk`?1.42:1;l3(this,e,J(-this.yaw*this.v*.008*b,-.13,.13),J(this.transfer*.005*b,-.07,.065)),this.pitch=o.pitch,this.roll=o.roll,this.sv+=(-this.susp*152-this.sv*12+this.rough*Math.sin(this.x*3+this.z*4)*17)*e,this.susp+=this.sv*e,o.dirt=J(o.dirt+e*(u*(this.rough*8e-4+this.sand*23e-5)-n*.012))}road(e,t){let n=this.g.surface(this.x,this.z,this.y),r=this.hit=n.hit;if(this.on=n.on,this.y>1.1&&r?(Math.abs(r.lat)+this.hl+this.hw>=r.e.w/2&&this.crash.edge(this,r),this.y=lv(this.y,r.y,14,e),this.on=!0):this.y=lv(this.y,n.y,14,e),this.rough=this.on?0:J(t/9),this.sand=0,!r||this.y>1.1)return;let i=r.e,a=this.tr.zones[i.zone]?.style,o=a===5||a===6||a===8,s=i.w/2-Math.abs(r.lat);if(o&&(this.sand=this.on?1-cv(.1,1.9,s):1),this.onKerb=u3(this,r,this.onKerb),!this.on||i.cls<3||i.link||i.br||i.rb)return;let c=a===1||a===7;if(c&&this.on&&(this.rough=.16*J(t/7)),t<1.4||this.bumps>0)return;let l=fv(i.mx,i.mz),u=i.cls>=4&&l<.62&&r.s>8&&r.s<i.len-8&&Math.abs((r.s+l*54)%76-38)<.64,d=r.s>6&&r.s<i.len-6&&Math.abs((r.s+l*86)%(c?43:118)-20)<.48&&Math.abs(Math.abs(r.lat)-(.5+l*i.w*.31))<.7;if(!(d||u))return;let f=Math.min(2.6,t*(d?.09:.11));this.bumps=.35,this.sv+=d?-f:f,this.dyn.vpitch+=f*.21,d&&(this.dyn.vroll+=Math.sign(r.lat)*f*.35);let p=1-.018*f;this.dyn.vx*=p,this.dyn.vz*=p,this.ev.push({k:`bump`,v:t})}passCheck=e=>{if(e.kind!==0&&e.kind!==2||Math.abs(e.y-this.y)>2)return;let t=this.near.indexOf(e);if(t>=0&&this.stamp[t]===this.tick)return;let n=e.x-this.x,r=e.z-this.z,i=n*this.hx+r*this.hz,a=r*this.hx-n*this.hz,o=Math.abs(e.hx*this.hx+e.hz*this.hz),s=Math.abs(e.hz*this.hx-e.hx*this.hz),c=Math.abs(a)-this.hw-o*e.hw-s*e.hl;c>3||Math.abs(i)>this.hl+o*e.hl+s*e.hw+1||(a>0?this.right=Math.min(this.right,c):this.left=Math.min(this.left,c),t<0?(t=this.near.length,this.near.push(e)):this.ahead[t]>0&&i<=0&&c<1.15&&c>-.1&&this.v>(e.kind===2?3.4:e.v+.8)&&(this.candidate=e,this.gap=c,this.side=a),this.stamp[t]=this.tick,this.ahead[t]=i)};passes(){this.tick++,this.left=this.right=9,this.v>1.6&&this.lastHit>.5&&this.tr.around(this.x,this.z,13,this.passCheck);for(let e=this.near.length-1;e>=0;e--)if(this.stamp[e]!==this.tick){let t=this.near.length-1;this.near[e]=this.near[t],this.ahead[e]=this.ahead[t],this.stamp[e]=this.stamp[t],this.near.length=this.ahead.length=this.stamp.length=t}if(this.candidate){let e=(this.side>0?this.left:this.right)<1.15;(this.candidate.kind!==2||e)&&this.ev.push({k:`pass`,gap:this.gap,both:e,big:this.candidate.hl>3}),this.candidate=null}}},p3=[[.75,.72,.66],[.15,.3,.5],[.5,.1,.08],[.2,.36,.22],[.08,.08,.09],[.62,.45,.12],[.4,.42,.45],[.45,.6,.68],[.55,.25,.4]],m3=[[.08,.1,.16],[.05,.05,.06],[.28,.24,.18],[.2,.2,.22],[.35,.12,.22],[.12,.22,.3]],h3={x:0,z:0,y:0,hx:0,hz:0},g3=1,_3=class{g;tr;zones;cap;ps=[];ms;near=[];nt=0;onYell=()=>{};empty=0;constructor(e,t,n,r,i,a){this.g=t,this.tr=n,this.zones=r,this.cap=i;let o=S0(new iu({color:0xffffff}),{vp:`attribute vec3 aCol;attribute float aLeg;attribute vec3 iA;attribute vec3 iB;attribute vec4 iW;varying vec3 vPc;`,vm:`vPc=aCol.x<-1.5?iB:aCol.x<-.5?iA:aCol;{float sw=sin(iW.x)*iW.y*aLeg;float hy=abs(aLeg)>.9?.84:1.38;float d=max(0.,hy-transformed.y);transformed.x+=sin(sw*.62)*d;transformed.y+=(1.-cos(sw*.62))*d+iW.w;if(iW.z>0.&&aLeg<-.45&&aLeg>-.75){float dy=1.38-position.y;transformed.y=1.38+dy*.9+.05;transformed.x=position.x+sin(iW.z)*dy*.35;}}`,fp:`varying vec3 vPc;uniform float uSee;uniform vec3 uTaxi;`,col:`diffuseColor.rgb=vPc;`,emi:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.36)*uNight*.3;`},`ped`);o.fog=!0,this.ms=[0,1,2].map(t=>{let n=function(e){let t=[],n=[],r=[],i=[],a=(e,a,o,s,c,l,u,d=0,f=1)=>{let p=new fl(l,c,s).toNonIndexed(),m=p.attributes.position,h=p.attributes.normal;for(let s=0;s<m.count;s++){let c=m.getY(s)>0?f:1;t.push(m.getX(s)*c+e,m.getY(s)+a,m.getZ(s)*c+o),n.push(h.getX(s),h.getY(s),h.getZ(s)),r.push(...u),i.push(d)}},o=[.42,.26,.17],s=[.03,.025,.02],c=[-1,-1,-1],l=[-2,-2,-2];e===0?(a(0,.42,.1,.16,.84,.18,l,1),a(0,.42,-.1,.16,.84,.18,l,-1),a(0,1.12,0,.42,.6,.24,c,0,1.06),a(0,1.1,.27,.11,.58,.13,c,-.7),a(0,1.1,-.27,.11,.58,.13,c,.7),a(0,1.56,0,.2,.26,.22,o),a(-.02,1.68,0,.22,.12,.25,s)):(e===1?(a(0,.66,0,.56,1.32,.42,c,.12,.74),a(0,1.14,.27,.13,.56,.15,c,-.5),a(0,1.14,-.27,.13,.56,.15,c,.5),a(0,1.52,0,.2,.26,.22,o),a(0,1.67,0,.26,.13,.28,[.75,.74,.7])):(a(0,.55,0,.5,1.1,.36,l,.15,.72),a(0,1.14,0,.4,.54,.25,c,0,.95),a(0,1.1,.25,.1,.52,.12,c,-.6),a(0,1.1,-.25,.1,.52,.12,c,.6),a(.02,1.53,0,.18,.22,.2,o),a(-.03,1.57,0,.27,.32,.24,l)),a(0,.05,.1,.1,.1,.24,s,1),a(0,.05,-.1,.1,.1,.24,s,-1));let u=new go;return u.setAttribute(`position`,new U(t,3)),u.setAttribute(`normal`,new U(n,3)),u.setAttribute(`aCol`,new U(r,3)),u.setAttribute(`aLeg`,new U(i,1)),u}(t);for(let[e,t]of[[`iA`,3],[`iB`,3],[`iW`,4]])n.setAttribute(e,new Es(new Float32Array((i+10)*t),t).setUsage(vt));let r=new sc(n,o,i+10);return r.frustumCulled=!1,r.castShadow=a,r.count=0,e.add(r),r})}make(e,t,n,r=Math.random()<.58?0:Math.random()<.72?2:1){let i={x:e,z:t,y:n,hx:1,hz:0,v:0,hl:.3,hw:.3,kind:3,m:r,e:null,dir:1,s:0,sd:1,h:Math.random()*6.28,st:1,ph:Math.random()*6,sh:r===1?[[.7,.72,.74],[.42,.5,.58],[.62,.56,.44],[.3,.34,.36]][Math.random()*4|0]:p3[Math.random()*p3.length|0],tr:m3[Math.random()*m3.length|0],jump:0,jx:0,jz:0,wave:0,t:Math.random()*5,keep:!1,scale:(r===2?.94:1)*(.93+Math.random()*.13),tx:0,tz:0,id:g3++};return this.ps.push(i),i}remove(e){let t=this.ps.indexOf(e);t>=0&&this.ps.splice(t,1)}update(e,t,n,r=!1){((this.nt-=e)<=0||r)&&(this.nt=.8,this.near=this.tr.near.filter(e=>!e.br&&e.cls>=2&&!e.link&&Math.hypot(e.mx-t.x,e.mz-t.z)-e.len/2<85));let i=this.cap*(1-this.empty*.95);for(let e=0;e<(r?this.cap*3:2)&&this.ps.length<i&&this.near.length;e++){let e=this.near[Math.random()*this.near.length|0];if(e.len<8)continue;let i=this.zones[e.zone];if(Math.random()>.25+i.jam*.8)continue;let a=Math.random()*e.len,o=Math.random()<.5?1:-1,s=!e.one&&e.w<7?e.w/2-.1:e.w/2+1;this.g.pose(e,a,1,o*s,h3);let c=Math.hypot(h3.x-t.x,h3.z-t.z);if(c>88||!r&&c<30||!r&&c<60&&n(h3.x,h3.z))continue;let l=this.make(h3.x,h3.z,0);l.e=e,l.s=a,l.sd=o,l.dir=Math.random()<.5?1:-1,l.st=+(Math.random()<.2),e.jam>.6&&e.cls<5&&Math.random()<.14&&(l.st=4,l.sd=(Math.random()-.5)*.5)}for(let r=this.ps.length-1;r>=0;r--){let a=this.ps[r],o=a.x-t.x,s=a.z-t.z,c=Math.hypot(o,s);if(!a.keep&&(c>105||this.ps.length>i+6&&!n(a.x,a.z))){this.ps.splice(r,1);continue}a.t-=e;let l=0,u=a.x,d=a.z;if(a.jump>0)a.jump-=e,a.x+=a.jx*e*5,a.z+=a.jz*e*5;else if((a.st===0||a.st===4)&&a.e){if(this.g.edges.has(a.e.id)){let t=a.st===4?.8:1.25+a.id%5*.1;a.s+=a.dir*t*e,(a.s<.5||a.s>a.e.len-.5)&&(a.dir*=-1,a.s=J(a.s,.5,a.e.len-.5),a.st===0&&Math.random()<.5&&(a.sd*=-1));let n=a.st===4?a.sd*a.e.w*.5:a.sd*(a.e.w<7?a.e.w/2-.1:a.e.w/2+.6+a.id%7*Math.min(.42,Math.max(.05,(a.e.sw-.9)/7)));this.g.pose(a.e,a.s,1,n,h3),u=h3.x,d=h3.z,l=t,a.st===0&&a.t<0&&(a.t=4+Math.random()*12,Math.random()<.3&&a.e.cls<5?(a.st=2,a.tx=a.sd):Math.random()<.12&&(a.st=1,a.t=3+Math.random()*5))}else{if(!a.keep){this.ps.splice(r,1);continue}a.e=null}}else if(a.st===2&&a.e){let t=a.e.w/2+1;this.g.pose(a.e,a.s,1,a.sd*t,h3);let n=!0;Math.sign(a.tx)*-1,this.tr.around(a.x,a.z,7,e=>{if(e.kind>1||!n)return;let t=(a.x-e.x)*e.hx+(a.z-e.z)*e.hz,r=Math.abs(-(a.x-e.x)*e.hz+(a.z-e.z)*e.hx);t>0&&t<e.hl+e.v*1.3+.6&&r<2.2&&e.v>2.2&&(n=!1)}),n&&(a.sd-=Math.sign(a.tx)*e*1.5/t),u=h3.x,d=h3.z,l=n?1.5:0,Math.abs(a.sd)>=1&&Math.sign(a.sd)!==Math.sign(a.tx)&&(a.sd=Math.sign(a.sd),a.st=0)}else if(a.st===3){let t=Math.hypot(a.tx-a.x,a.tz-a.z);if(t>.3){l=2.1;let n=Math.min(1,l*e/t);u=a.x+(a.tx-a.x)*n,d=a.z+(a.tz-a.z)*n}}else a.st===1&&!a.keep&&a.t<0&&(a.st=0);if(a.jump<=0){let t=u-a.x,n=d-a.z,r=Math.hypot(t,n);r>.002&&l>0&&(a.h+=uv(a.h,Math.atan2(n,t))*Math.min(1,e*7)),r>3&&a.st!==3?(a.x+=t*Math.min(1,e*1.5),a.z+=n*Math.min(1,e*1.5)):(a.x=u,a.z=d)}if(a.v=lv(a.v,l,8,e),a.ph+=a.v*e*4.6,a.hx=Math.cos(a.h),a.hz=Math.sin(a.h),Math.abs(t.v)>1.5&&c<9&&a.jump<=0&&Math.abs(t.y-a.y)<2){let e=o*t.hx+s*t.hz,n=-o*t.hz+s*t.hx;if(e*Math.sign(t.v)>-1&&e*Math.sign(t.v)<t.hl+Math.abs(t.v)*.32&&Math.abs(n)<t.hw+.55){let e=n>0?1:-1;a.jx=-t.hz*e,a.jz=t.hx*e,a.jump=.42,a.h=Math.atan2(-s,-o),(a.st===0||a.st===2)&&(a.st=1,a.t=2),this.onYell(a)}}}for(let e of this.ps)(e.st===2||e.st===4||e.st===3||e.jump>0)&&this.tr.extra.push(e)}draw(e,t,n){let r=[0,0,0],i=new or,a=i.elements;for(let o of this.ps){let s=o.x-e.x,c=o.z-e.z;if(s*t+c*n<-3)continue;let l=r[o.m];if(l>=this.cap+9)continue;r[o.m]++;let u=o.scale;a[0]=o.hx*u,a[2]=o.hz*u,a[5]=u,a[8]=-o.hz*u,a[10]=o.hx*u,a[12]=o.x,a[13]=o.y,a[14]=o.z;let d=this.ms[o.m];d.setMatrixAt(l,i);let f=d.geometry.attributes;f.iA.setXYZ(l,...o.sh),f.iB.setXYZ(l,...o.tr),f.iW.setXYZW(l,o.ph,J(o.v),o.wave>0?performance.now()*.009%6.283+.01:0,o.jump>0?Math.sin(o.jump/.42*Math.PI)*.5:0)}this.ms.forEach((e,t)=>{e.count=r[t],e.instanceMatrix.needsUpdate=!0;let n=e.geometry.attributes;n.iA.needsUpdate=n.iB.needsUpdate=n.iW.needsUpdate=!0})}},v3=Math.random,y3=()=>v3()*2-1,b3=0xffaf33,x3=[0xe33618,0xf59313,0xfdbc14,8561715,4551978],S3=class{x=0;y=0;z=0;vx=0;vy=0;vz=0;life=0;ttl=0;ground=0;r=0;shade=0;turn=0;phase=0;kind=0},C3=class{scene;world;pieces=[];count=0;cursor=0;m=new or;color=new H;chips;produce;street;extras=[];propsChanged=!1;streetVersion=-1;clouds;marks;chairs;trail=0;lastX=0;lastZ=0;lastY=0;lastHx=1;lastHz=0;drawing=!1;quality;breath=0;smokeT=0;motion=matchMedia(`(prefers-reduced-motion: reduce)`);slow=0;cooldown=0;broken=[];generation=-1;constructor(e,t,n){this.scene=e,this.world=t,this.quality=n>1?1:n?.75:.52;let r=Math.floor(260*this.quality);for(let e=0;e<r;e++)this.pieces.push(new S3);let i=(t,n,r)=>{let i=new sc(t,n,r);return i.count=0,i.visible=!1,i.frustumCulled=!1,i.instanceMatrix.setUsage(vt),e.add(i),i},a=new as({fog:!1,toneMapped:!1});this.chips=i(new fl,a,r),this.chips.setColorAt(0,this.color),this.produce=i(new _l(.5,0),new iu,r),this.produce.setColorAt(0,this.color),this.street=i(new fl,new iu,192),this.street.setColorAt(0,this.color),this.chairs=i(new fl,new iu,72),this.chairs.setColorAt(0,this.color);let o=new nu({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vUv; varying vec3 tint; varying float fade;
      void main(){
        vUv=uv*2.-1.;tint=instanceColor;fade=instanceMatrix[1][1];
        vec4 p=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        p.xy+=position.xy*instanceMatrix[0][0];
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 tint; varying float fade;
      void main(){
        float d=dot(vUv,vUv);
        float a=1.-smoothstep(.02,1.,d);
        gl_FragColor=vec4(tint,fade*a*a);
        #include <colorspace_fragment>
      }`});this.clouds=i(new yl,o,r),this.clouds.setColorAt(0,this.color);let s=new as({color:1644568,transparent:!0,opacity:.47,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.marks=i(new yl().rotateX(-Math.PI/2),s,Math.floor(160*this.quality)*2)}get reduced(){return this.motion.matches}kick(e){this.reduced||e<13||this.cooldown>0||(this.slow=.31,this.cooldown=3)}time(e){return this.cooldown-=e,this.slow<=0||this.reduced?e:(this.slow=Math.max(0,this.slow-e),e*(1-.65*J(this.slow/.14)))}reset(){this.count=this.cursor=this.trail=this.slow=this.cooldown=0,this.drawing=!1,this.broken.length=0,this.marks.count=0,this.chips.visible=this.produce.visible=this.clouds.visible=this.chairs.visible=this.marks.visible=!1,this.world.dirty=!0}dispose(){for(let e of[this.chips,this.produce,this.street,this.clouds,this.marks,this.chairs])this.scene.remove(e),e.dispose(),e.geometry.dispose(),e.material.dispose()}spawn(e,t,n,r,i,a,o,s,c,l,u){let d=this.pieces[this.count<this.pieces.length?this.count++:this.cursor++%this.pieces.length];d.kind=e,d.x=t,d.y=n,d.z=r,d.ground=i,d.vx=a,d.vy=o,d.vz=s,d.r=c,d.shade=l,d.life=d.ttl=u,d.turn=y3()*13,d.phase=v3()*6.28}impact(e,t,n,r,i,a,o){let s=J((a+.24*o)/16),c=Math.ceil((5+s*43)*this.quality);for(let o=0;o<c;o++){let c=o%3!=1||a<5,l=y3()*(3+s*9),u=y3()*(2+s*3);this.spawn(+!c,e,t,n,t-.52,r*u-i*l,v3()*(1+s*6),i*u+r*l,c?.013+v3()*.018:.045+v3()*.1,c?v3()>.6?0xfff3ad:b3:o%2?0xb9e0ef:3486769,c?.16+v3()*.39:.6+v3()*1.5)}if(a>3)for(let r=0;r<6*this.quality;r++)this.spawn(2,e+y3()*.5,t,n+y3()*.5,t-.5,y3()*2,v3()*2,y3()*2,1.2+s*1.9,0xc0ab8c,.55+v3()*.52)}smoke(e,t){let n=e.x+e.hx*e.hl*.76,r=e.z+e.hz*e.hl*.76;this.spawn(2,n+y3()*.27,e.y+.83,r+y3()*.27,e.y,y3()*.47+.35,1.3+v3(),y3()*.42,1.3+t*.9,t>.82?7566455:0xd0d6da,1.12+v3()*.6)}break(e,t,n){let r=Math.sqrt(t*t+n*n),i=e.object;i!==void 0&&i<0&&(this.propsChanged=!0);let a=Math.min(.68,11/r);this.broken.push({prop:e,age:0,x:e.x,y:e.y,z:e.z,vx:t*a+y3(),vz:n*a+y3(),vy:Math.min(6,1+r*.21),angle:0,spin:(y3()<0?-1:1)*(.8+r*.3)});let o=i===1||i===3;for(let r=0;r<(o?36:12)*this.quality;r++)this.spawn(o?3:1,e.x+y3()*.56,e.y+.84,e.z+y3()*.43,e.y+.1,t*.28+y3()*4,1+v3()*6,n*.28+y3()*4,o?.11+v3()*.14:.08+v3()*.24,o?x3[r%x3.length]:r%2?0xb98d63:4943461,1.6+v3()*2)}props(){if(this.streetVersion===this.world.propVersion)return;this.streetVersion=this.world.propVersion,this.extras.length=0;let e=this.world.solid,t=e.length;for(let n=0;n<t&&this.extras.length<16;n++){let t=e[n],r=t.object;if(r===void 0||r>5)continue;let i=fv(t.x*10,t.z*10);if(i>.74)continue;let a=r===1||r===3?-1:r===4?-2:r===5||i<.25?-3:-4,o=(t.hl+.55)*(r===0||r===2?-1:1),s={x:t.x+o*t.hx,z:t.z+o*t.hz,y:t.y,hx:t.hx,hz:t.hz,kind:4,v:0,hl:.32,hw:.26,object:a,slot:this.extras.length};this.extras.push(s),e.push(s)}this.propsChanged=!0}drawExtras(){let e=0,t=(t,n,r,i,a,o,s)=>{this.local.makeScale(i,a,o).setPosition(t,n,r),this.street.setMatrixAt(e,this.local.premultiply(this.m)),this.street.setColorAt(e++,this.color.setHex(s))};for(let e of this.extras){let n=e.broken?this.broken.find(t=>t.prop===e):null,r=n?.angle??0,i=Math.sin(r),a=Math.cos(r),o=e.object;if(this.m.set(e.hx,-e.hz*i,-e.hz*a,n?.x??e.x,0,a,-i,(n?.y??e.y)+Math.abs(i)*e.hw,e.hz,e.hx*i,e.hx*a,n?.z??e.z,0,0,0,1),o===-1){t(0,.04,0,.64,.08,.48,8738089);for(let e=0;e<3;e++)t(0,.11+e*.11,0,.64,.08,.48,0xbc8246),t(0,.11+e*.11,0,.6,.095,.44,6308392);t(0,.42,0,.57,.14,.43,0xa4ac46)}else if(o===-2){t(0,.48,0,.58,.91,.52,2319955),t(0,.96,0,.64,.09,.58,2373169),t(0,.69,.26,.38,.095,.02,0xd6bc60);for(let e=-1;e<=1;e+=2)t(e*.22,.085,-.22,.1,.17,.17,2564902)}else if(o===-3){t(0,.035,0,.42,.07,.42,2631460);for(let e=0;e<7;e++){let n=.31-e*.043;t(0,.1+.084*e,0,n,.086,n,e===2||e===4?0xeee6ce:0xfb581d)}}else t(0,.04,0,.57,.08,.46,4210233),t(0,.53,0,.056,1,.056,4539965),t(0,1.14,0,.6,.44,.05,0xc6301b),t(0,1.14,0,.44,.08,.065,0xfff3da)}this.finish(this.street,e),this.propsChanged=!1}local=new or;furniture(e){if(this.generation!==this.world.propVersion){this.generation=this.world.propVersion;for(let e=this.broken.length-1;e>=0;e--){let t=this.broken[e],n=t.prop,r=this.world.solid.find(e=>e.x===n.x&&e.z===n.z&&e.object===n.object);r?(t.prop=r,r.broken=!0):this.broken.splice(e,1)}}let t=0;for(let n of this.broken){let r=n.prop,i=r.object;if(i===void 0||r.slot===void 0)continue;let a=this.world.itemM[i];if(i>=0&&(!a||r.slot>=a.count)||n.age>=4&&i!==2&&this.world.propVersion===n.drawnAt)continue;n.drawnAt=this.world.propVersion,n.age+=e;let o=i===2;if(n.age<6&&(n.x+=n.vx*e,n.z+=n.vz*e,n.vy-=12*e,n.y+=n.vy*e,n.angle+=n.spin*e,n.y<r.y)){n.y=r.y,n.vy=n.vy<-1.2?-n.vy*.29:0;let t=Math.exp(-e*9);n.vx*=t,n.vz*=t,n.spin*=t;let i=Math.sign(n.angle)*Math.PI*.5;n.angle+=(i-n.angle)*(1-t)}if(i<0)this.propsChanged=!0;else{if(o){if(this.m.makeScale(0,0,0),a.setMatrixAt(r.slot,this.m),t<60)for(let e=-1;e<=1;e++){let i=n.angle*(e||1),a=Math.cos(i),o=Math.sin(i),s=n.x+e*(.85+Math.min(1,n.age)*.5)*r.hx,c=n.z+e*(.85+Math.min(1,n.age)*.5)*r.hz,l=n.y+.43;for(let n=0;n<(e?6:2);n++){let r=n>1,i=e?r?.046:.47:n?.095:.7,u=e?r?.42:n?.45:.07:n?.62:.06,d=r?n&1?-.19:.19:0,f=e?r?-.21:n?.23:0:n?-.31:0,p=r?n>3?.18:-.18:e&&n?-.21:0;this.m.set(a*i,-o*u,0,s+a*d-o*f,o*i,a*u,0,l+o*d+a*f,0,0,r?.046:e?n?.05:.46:i,c+p,0,0,0,1),this.chairs.setMatrixAt(t,this.m),this.chairs.setColorAt(t++,this.color.setHex(e?2851428:9995126))}}}else{let e=Math.cos(n.angle),t=Math.sin(n.angle),o=i===1||i===3?2.7:1;this.m.set(r.hx,-r.hz*t,-r.hz*e,n.x,0,e,-t,n.y+Math.abs(t)*r.hw+Math.max(0,-e*o),r.hz,r.hx*t,r.hx*e,n.z,0,0,0,1),a.setMatrixAt(r.slot,this.m)}a.instanceMatrix.needsUpdate=!0}}this.finish(this.chairs,t)}finish(e,t){e.count=t,e.visible=t>0,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}skid(e){let t=e.x-e.hx*e.hl*.61,n=e.z-e.hz*e.hl*.61,r=t-this.lastX,i=n-this.lastZ,a=r*r+i*i;if(!(this.drawing&&a<.057)){if(this.drawing&&a<10){for(let r=-1;r<=1;r+=2){let i=r*e.hw*.82,a=this.lastX-this.lastHz*i,o=this.lastZ+this.lastHx*i,s=t-e.hz*i,c=n+e.hx*i,l=s-a,u=c-o,d=Math.sqrt(l*l+u*u)||1;this.m.set(l*1.05,0,-u*.18/d,(a+s)*.5,e.y-this.lastY,1,0,(e.y+this.lastY)*.5+.037,u*1.05,0,l*.18/d,(o+c)*.5,0,0,0,1),this.marks.setMatrixAt(this.trail++%this.marks.instanceMatrix.count,this.m)}this.finish(this.marks,Math.min(this.trail,this.marks.instanceMatrix.count))}this.lastX=t,this.lastZ=n,this.lastHx=e.hx,this.lastHz=e.hz,this.lastY=e.y,this.drawing=!0}}update(e,t,n,r){if(!e)return;(this.broken.length||this.chairs.visible)&&this.furniture(e),this.propsChanged&&this.drawExtras();let i=Math.abs(t.v),a=t.slip>2.6&&i>4&&t.dyn.up<.09;if(a&&t.on?this.skid(t):this.drawing=!1,(this.breath-=e)<=0&&i>3&&(a||t.rough>.4||t.sand>.33)){this.breath=J(.36/i,.012,.065)/this.quality;for(let e=-1;e<=1;e+=2){let n=t.x-t.hx*t.hl*.66-e*t.hz*t.hw*.8,r=t.z-t.hz*t.hl*.66+e*t.hx*t.hw*.8;this.spawn(2,n,t.y+.18,r,t.y,y3(),.42+v3()*.68,y3(),2.15+v3()*.6,a&&t.on?0xb3b6ba:0xcba87b,.69)}}if((this.smokeT-=e)<=0&&(n||t.dyn.dmg[0]>.46)&&(this.smokeT=.069/this.quality,this.smoke(t,n?.65:t.dyn.dmg[0])),!this.count&&!this.chips.visible&&!this.clouds.visible&&!this.produce.visible)return;let o=0,s=0,c=0,l=1-.57*r;for(let t=this.count-1;t>=0;t--){let n=this.pieces[t];if(n.life-=e,n.life<=0){this.pieces[t]=this.pieces[--this.count],this.pieces[this.count]=n;continue}let r=n.life/n.ttl;if(n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,this.color.setHex(n.shade),n.kind===2){let e=n.r*(1.15-r*.79);this.m.makeScale(e,r*(n.ttl===.69?.26:.42),e).setPosition(n.x,n.y,n.z),this.clouds.setMatrixAt(s,this.m),this.clouds.setColorAt(s++,this.color.multiplyScalar(l));continue}n.vy-=13*e,n.y<n.ground&&(n.y=n.ground,n.vy=Math.abs(n.vy)*(n.kind===3?.48:.27),n.vx*=.74,n.vz*=.74,n.turn*=.6);let i=n.r*J(r*5);if(n.kind===0){let e=Math.sqrt(n.vx*n.vx+n.vz*n.vz)||1;this.m.set(n.vx*.035,0,-i*n.vz/e,n.x,n.vy*.035,i,0,n.y,n.vz*.035,0,i*n.vx/e,n.z,0,0,0,1),this.color.multiplyScalar(2.8*r+.7)}else{n.phase+=n.turn*e,this.m.makeRotationZ(n.phase);let t=this.m.elements;t[0]*=i,t[1]*=i,t[4]*=i,t[5]*=i,t[10]=i*(n.kind===1?.24:1),this.m.setPosition(n.x,n.y,n.z),this.color.multiplyScalar(l)}n.kind===3?(this.produce.setMatrixAt(c,this.m),this.produce.setColorAt(c++,this.color)):(this.chips.setMatrixAt(o,this.m),this.chips.setColorAt(o++,this.color))}this.finish(this.produce,c),this.finish(this.chips,o),this.finish(this.clouds,s)}};function w3(e,t){for(let n of[`iDyn`,`iDmg`])e.setAttribute(n,new Es(new Float32Array(t*4),4).setUsage(vt))}function T3(e,t,n,r=0,i=0,a=0){let o=e.attributes.iDyn,s=e.attributes.iDmg;o.setXYZW(t,r,i,n?.dirt??.19,a),n?s.setXYZW(t,n.dmg[0],n.dmg[1],n.dmg[2],n.dmg[3]):s.setXYZW(t,0,0,0,0)}var E3=class{scene;cap;mid=[];nm=[];player(e,t,n,r){e.attributes.iDyn||w3(e,1),T3(e,0,t,t?.spin??n,t?.steerA??r),e.attributes.iDyn.needsUpdate=e.attributes.iDmg.needsUpdate=!0}near=[];far=[];nn=[];nf=[];blob;nb=0;beam;np=0;night=0;mat;poses=new WeakMap;m=new or;lod;constructor(e,t,n,r){this.scene=e,this.cap=t,this.lod=n,this.mat=tv(!1,n<40?.625:n<60?.8:1);let i=(t,n,r)=>{w3(t,n),t.setAttribute(`iCol`,new Es(new Float32Array(n*3),3).setUsage(vt)),t.setAttribute(`iSt`,new Es(new Float32Array(n*4),4).setUsage(vt));let i=new sc(t,this.mat,n);return i.instanceMatrix.setUsage(vt),i.count=0,i.frustumCulled=!1,i.castShadow=r,i.receiveShadow=!0,e.add(i),i};for(let e of s1)this.near.push(i(h2(e),Math.min(t,90),r)),this.mid.push(i(h2(e,1),Math.min(t,135),!1)),this.far.push(i(h2(e,2),t,!1)),this.nm.push(0),this.nn.push(0),this.nf.push(0);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,12,32,32,32);s.addColorStop(0,`rgba(0,0,0,.62)`),s.addColorStop(.6,`rgba(0,0,0,.4)`),s.addColorStop(1,`rgba(0,0,0,0)`),o.fillStyle=s,o.fillRect(0,0,64,64),this.blob=new sc(new yl(1,1).rotateX(-Math.PI/2),new as({map:new cl(a),transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),t*2),this.blob.count=0,this.blob.frustumCulled=!1,this.blob.renderOrder=1,e.add(this.blob),this.beam=new sc(new yl(1,1).rotateX(-Math.PI/2).translate(.5,0,0),new nu({transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{uNight:q.uNight},vertexShader:`varying vec2 v;varying float d;void main(){v=vec2(position.x,position.z*2.);vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float uNight;varying vec2 v;varying float d;void main(){float w=.35+.65*v.x;float a=smoothstep(w,w*.25,abs(v.y))*smoothstep(0.,.12,v.x)*pow(1.-v.x,1.4);gl_FragColor=vec4(vec3(1.,.82,.52)*a*.34*uNight*smoothstep(120.,60.,d),1.);}`}),t),this.beam.count=0,this.beam.frustumCulled=!1,this.beam.renderOrder=1,e.add(this.beam)}pool(e,t,n,r,i,a){this.night<.2||this.np>=this.beam.instanceMatrix.count||(this.m.set(r*11,0,-i*5.5,e+r*a,0,1,0,t+.05,i*11,0,r*5.5,n+i*a,0,0,0,1),this.beam.setMatrixAt(this.np++,this.m))}dt=0;begin(e=0,t=0){this.dt=t,this.night=e,this.np=0,this.nn.fill(0),this.nm.fill(0),this.nf.fill(0),this.nb=0}shadow(e,t,n,r,i,a,o){if(this.nb>=this.blob.instanceMatrix.count)return;let s=this.m.elements;s[0]=r*a,s[1]=0,s[2]=i*a,s[3]=0,s[4]=0,s[5]=1,s[6]=0,s[7]=0,s[8]=-i*o,s[9]=0,s[10]=r*o,s[11]=0,s[12]=e,s[13]=t+.03,s[14]=n,s[15]=1,this.blob.setMatrixAt(this.nb++,this.m)}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=0,h){let g=t-u.x,_=r-u.z;if(g*d+_*f<-9)return;let v=h?.dyn,y=s1[e],b=c1[y],x=p<this.lod*this.lod*.35&&this.nn[e]<this.near[e].instanceMatrix.count,S=!x&&p<this.lod*this.lod*3.5&&this.nm[e]<this.mid[e].instanceMatrix.count,C=x?this.near[e]:S?this.mid[e]:this.far[e],w=x?this.nn:S?this.nm:this.nf;if(w[e]>=C.instanceMatrix.count)return;let T=w[e]++,E=v?.roll??0,D=m+(v?.pitch??0),O=Math.cos(E),ee=Math.sin(E),k=Math.cos(D),A=Math.sin(D),te=(v?.up??0)+(Math.abs(E)>.12?Math.abs(ee)*b[1]*.5+Math.max(0,-O)*b[2]:0);this.m.set(i*k-a*ee*A,-i*A-a*ee*k,-a*O,t,O*A,O*k,-ee,n+te,a*k+i*ee*A,-a*A+i*ee*k,i*O,r,0,0,0,1);let j=v?.spin??0,M=v?.steerA??0;if(h&&v&&!v.loose&&!v.wreck&&l>=0&&(x||S)){let e=this.poses.get(v);e||(e={hx:i,hz:a,spin:j,steer:M},this.poses.set(v,e));let t=o1[y]?.r??(y===`cart`?.413:y===`tuktuk`?.259:.313),n=h.v*this.dt,r=(e.hx*a-e.hz*i)/Math.max(.025,Math.abs(n)),o=Math.max(-.52,Math.min(.52,r*b[0]*.58));e.steer+=(o-e.steer)*Math.min(1,this.dt*11),e.spin=(e.spin-n/t)%(2*Math.PI),e.hx=i,e.hz=a,j||=e.spin,M||=e.steer}let ne=h?.id===void 0?v?v.dirt*.999:0:h.id%6/6;T3(C.geometry,T,v,j,M,ne),C.setMatrixAt(T,this.m),C.geometry.attributes.iCol.setXYZ(T,o[0],o[1],o[2]),C.geometry.attributes.iSt.setXYZW(T,s,v?.wreck?2:c,l,l<0?0:1),l>=0&&s1[e]!==`cart`&&p<14400&&(v?.dmg[0]??0)<.76&&Math.abs(E)<.7&&this.pool(t,n,r,i,a,b[0]/2),this.shadow(t,n,r,i,a,b[0]*1.22,b[1]*1.45)}flush(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(r.count=t[n],r.visible=r.count>0,r.visible){r.instanceMatrix.needsUpdate=!0;let e=r.geometry.attributes;e.iCol.needsUpdate=e.iSt.needsUpdate=e.iDyn.needsUpdate=e.iDmg.needsUpdate=!0}}}end(){this.flush(this.near,this.nn),this.flush(this.mid,this.nm),this.flush(this.far,this.nf),this.blob.count=this.nb,this.blob.instanceMatrix.needsUpdate=!0,this.beam.count=this.np,this.beam.instanceMatrix.needsUpdate=!0}dispose(){for(let e of[this.near,this.mid,this.far,[this.blob,this.beam]])for(let t of e)t.removeFromParent(),t.dispose(),t.geometry.dispose();let e=this.blob.material;e.map?.dispose(),e.dispose(),this.beam.material.dispose(),this.mat.dispose()}},e6=`
varying vec2 v;
void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,t6=`
uniform sampler2D scene;
uniform vec2 texel;
varying vec2 v;
vec3 sampleBright(vec2 offset){
  vec3 c=texture2D(scene,v+offset*texel).rgb;
  return c*smoothstep(.46,.89,max(max(c.r,c.g),c.b));
}
void main(){
  vec3 lit=sampleBright(vec2(1,1))+sampleBright(vec2(-1,1))+sampleBright(vec2(1,-1))+sampleBright(vec2(-1,-1));
  gl_FragColor=vec4(lit*.25,1.);
}`,n6=`
uniform sampler2D scene,glow;
uniform vec2 texel;
uniform float uNight,uWet,horizon,sharpness;
uniform vec3 uWeather;
varying vec2 v;
float lum(vec3 c){return dot(c,vec3(.24,.63,.13));}
float z(float a){return a<.5?a+.5:a;}
float contact(float a,float b){
  float d=z(a)-z(b);
  return smoothstep(.004,.024,d)*(1.-smoothstep(.03,.095,d));
}
void main(){
  vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
  vec4 m=texture2D(scene,v);
  vec4 l=texture2D(scene,v-x),r=texture2D(scene,v+x),u=texture2D(scene,v+y),d=texture2D(scene,v-y);
  vec3 c=m.rgb;
  float a=lum(l.rgb),b=lum(r.rgb),e=lum(u.rgb),f=lum(d.rgb),g=lum(c);
  float lo=min(min(a,b),min(e,f)),hi=max(max(a,b),max(e,f));
  float range=max(hi,g)-min(lo,g);
  float edge=smoothstep(.04,.17,range/(.32+hi));
  vec3 mean=(l.rgb+r.rgb+u.rgb+d.rgb)*.25;
  // Follow the local tangent on diagonals. Leave aligned edges and small
  // lettering alone. Clamp sharpening to avoid halos on dark silhouettes.
  if(edge>.04){
    vec2 tangent=vec2(e-f,a-b);
    float tilt=min(abs(tangent.x),abs(tangent.y))/max(.001,max(abs(tangent.x),abs(tangent.y)));
    vec2 offset=texel*tangent*(.83/max(.001,length(tangent)));
    vec3 aa=(texture2D(scene,v+offset).rgb+texture2D(scene,v-offset).rgb)*.5;
    c=mix(c,aa,edge*(.24+.51*tilt));
    c=mix(c,mean,.11*edge);
  }
  c+=clamp((c-mean)*sharpness*(1.-edge),-.016,.024);
  #ifdef CONTACT
    float occlusion=contact(m.a,l.a)+contact(m.a,r.a)+contact(m.a,u.a)+contact(m.a,d.a);
    c*=1.-min(.23,occlusion*.113);
  #endif
  #ifdef BLOOM
    // Interleaved bilinear taps form a soft skirt around the lamp cores.
    vec2 h=texel*5.6;
    vec3 bloom=texture2D(glow,v).rgb*.4;
    bloom+=.15*(texture2D(glow,v+h).rgb+texture2D(glow,v-h).rgb
      +texture2D(glow,v+vec2(h.x,-h.y)).rgb+texture2D(glow,v+vec2(-h.x,h.y)).rgb);
    c+=bloom*(.052+uNight*.39+uWeather.y*.11)*(1.-c);
  #endif
  if(uWet>.01 && m.a<.498 && v.y<horizon) {
    // Reproject the skyline across the road plane. Screen edges and rough
    // puddle margins fade back to the material's environment reflection.
    float height=horizon-v.y;
    float jitter=sin(gl_FragCoord.y*1.18+v.x*7.)*.17+sin(gl_FragCoord.y*.32)*.14;
    vec2 uv=vec2(v.x+jitter*.009,horizon+height*(.56+jitter*.13));
    vec2 smear=vec2(0.,.03*height);
    vec3 refl=.5*texture2D(scene,uv).rgb+.25*(texture2D(scene,uv+smear).rgb+texture2D(scene,uv-smear).rgb);
    float weight=smoothstep(.01,.09,height)*(1.-smoothstep(.72,1.,uv.y));
    c=mix(c,c*.48+refl*.7,uWet*weight);
  }
  float y0=lum(c);
  c=mix(vec3(y0),c,1.055-uWeather.x*.18-uWeather.z*.13);
  c=mix(c,c*vec3(.8,.84,.95)+vec3(.002,.004,.01),uNight*(1.-smoothstep(.05,.6,y0)));
  vec2 corner=v-.5;
  c*=1.025-.23*dot(corner,corner);
  gl_FragColor=sRGBTransferOETF(vec4(max(c,vec3(0.)),1.));
}`,r6=class{r;target=new rr(1,1,{colorSpace:mt});bloom;uniforms={scene:{value:this.target.texture},glow:{value:null},texel:{value:new z},horizon:{value:0},sharpness:{value:.22},uNight:q.uNight,uWet:q.uWet,uWeather:q.uWeather};camera=new ld;geometry=new go().setAttribute(`position`,new U([-1,-1,0,3,-1,0,-1,3,0],3));pass;finish;highlights;dir=new B;scale=1;constructor(e,t,n){this.r=e,this.finish=new nu({vertexShader:e6,fragmentShader:n6,uniforms:this.uniforms,defines:{BLOOM:t,CONTACT:n},depthTest:!1,depthWrite:!1}),this.pass=new Cs(this.geometry,this.finish),this.pass.frustumCulled=!1,t&&(this.bloom=new rr(1,1,{depthBuffer:!1}),this.uniforms.glow.value=this.bloom.texture,this.highlights=new nu({vertexShader:e6,fragmentShader:t6,uniforms:this.uniforms,depthTest:!1,depthWrite:!1})),e.info.autoReset=!1}size(){let e=Math.max(1,Math.round(this.r.domElement.width*this.scale)),t=Math.max(1,Math.round(this.r.domElement.height*this.scale));this.target.setSize(e,t),this.bloom?.setSize(Math.ceil(e*.25),Math.ceil(t*.25)),this.uniforms.texel.value.set(1/e,1/t),this.uniforms.sharpness.value=.19+.7*(1-this.scale)}async warm(e,t){let n=this.r;this.size(),n.setRenderTarget(this.target);let r=n.compileAsync(e,t),i;this.highlights&&(this.pass.material=this.highlights,i=n.compileAsync(this.pass,this.camera),this.pass.material=this.finish),n.setRenderTarget(null);let a=n.compileAsync(this.pass,this.camera);await Promise.all([r,a,i])}render(e,t){let n=this.r;this.size(),n.info.reset(),n.setRenderTarget(this.target),n.render(e,t),this.bloom&&this.highlights&&(n.setRenderTarget(this.bloom),this.pass.material=this.highlights,n.render(this.pass,this.camera)),t.getWorldDirection(this.dir),this.uniforms.horizon.value=.5-.5*this.dir.y*t.projectionMatrix.elements[5]/Math.sqrt(Math.max(.001,1-this.dir.y*this.dir.y)),n.setRenderTarget(null),this.pass.material=this.finish,n.render(this.pass,this.camera)}dispose(){this.target.dispose(),this.bloom?.dispose(),this.geometry.dispose(),this.finish.dispose(),this.highlights?.dispose(),this.r.info.autoReset=!0}},i6=320,a6=class{geo=new _d;data=new vd(new Float32Array(i6*8),8).setUsage(vt);material=new nu({depthWrite:!1,transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`
      attribute vec4 base,shape;
      varying vec2 p;
      varying float strength;
      void main(){
        p=position.xy;
        vec2 q=p*shape.zw;
        vec3 pos=base.xyz+vec3(dot(q,vec2(shape.x,-shape.y)),.045,dot(q,shape.yx));
        strength=base.w*(1.-smoothstep(24.,44.,distance(cameraPosition,pos)));
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying vec2 p;
      varying float strength;
      void main(){
        float r=dot(p,p);
        float a=(1.-smoothstep(.01,1.,r))*(1.-.82*smoothstep(0.,.68,r));
        gl_FragColor=vec4(.002,.003,.006,strength*a);
      }`});mesh=new Cs(this.geo,this.material);x=0;z=0;n=0;constructor(e){this.geo.setAttribute(`position`,new U([-1,-1,0,-1,1,0,1,1,0,1,-1,0],3)),this.geo.setIndex([0,1,2,0,2,3]),this.geo.setAttribute(`base`,new bo(this.data,4,0)),this.geo.setAttribute(`shape`,new bo(this.data,4,4)),this.geo.instanceCount=0,this.mesh.renderOrder=1,this.mesh.frustumCulled=!1,e.add(this.mesh)}add(e,t,n,r,i,a,o,s){if(this.n>=i6||(e-this.x)**2+(n-this.z)**2>2116)return;let c=this.data.array,l=this.n++*8;c[l]=e,c[l+1]=t,c[l+2]=n,c[l+3]=s,c[l+4]=r,c[l+5]=i,c[l+6]=a,c[l+7]=o}update(e){this.x=e.cam.position.x,this.z=e.cam.position.z,this.n=0;for(let t of e.peds.ps)this.add(t.x,t.y,t.z,1,0,.7,.62,.61);for(let t of e.world.solid)this.add(t.x,t.y,t.z,t.hx,t.hz,t.hl*1.48+.28,t.hw*1.48+.28,.65);let t=e.world.treeM;for(let n=0;n<=t.length;n++){let r=t[n]??e.world.lampM,i=r.instanceMatrix.array,a=n===t.length?.62:2.05;for(let e=12;e<r.count*16;e+=16)Math.abs(i[e]-this.x)>46||Math.abs(i[e+2]-this.z)>46||this.add(i[e],i[e+1],i[e+2],1,0,a,a,.48)}this.geo.instanceCount=this.n,this.mesh.visible=this.n>0,this.data.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.geo.dispose(),this.material.dispose()}},o6={v:1,lang:`ar`,money:0,day:0,week:0,xp:0,car:`gada`,cars:[`gada`],upg:{},best:0,combo:0,passes:0,trips:0,sticker:1,quality:`auto`,sfx:1,mus:.6,amb:.85,steer:`stick`,auto:!1,cam:0,tut:!1,daily:{},zone:`downtown`,station:1},X=(()=>{try{let e=JSON.parse(localStorage.getItem(`zahma`)||`{}`);return{...o6,amb:e?.sfx??o6.amb,...e}}catch{return{...o6}}})(),s6=()=>{try{localStorage.setItem(`zahma`,JSON.stringify(X))}catch{}},c6=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);function l6(){return X.motion===`reduced`||X.motion!==`full`&&!!c6?.matches}function u6(e,t,n,r,i,a,o){for(let s=0;s<e.length;s+=4){let c=e[s]-t,l=e[s+1]-n,u=e[s+2]-t,d=e[s+3]-n,f=l*r-c*i,p=d*r-u*i;if(Math.min(f,p)>o||Math.max(f,p)<-o)continue;let m=-c*r-l*i,h=-u*r-d*i;if(Math.max(m,h)<0||Math.min(m,h)>a+o)continue;let g=p===f?0:(h-m)/(p-f),_=m+(J(f,-o,o)-f)*g,v=h+(J(p,-o,o)-p)*g;Math.max(_,v)>0&&(a=Math.min(a,Math.min(_,v)-o))}return Math.max(.25,a)}var d6=class{heading=0;dist=0;height=0;yaw=0;mode=-1;x=0;z=0;y=0;hx=0;hz=0;limit=0;rise=0;orbit=0;phase=0;obstacle=e=>{if(e.kind===1||e.kind>=3||Math.abs(e.y-this.y)>3)return;let t=e.x-this.x,n=e.z-this.z;if(t*t+n*n>289)return;let r=this.hx*e.hx+this.hz*e.hz,i=this.hz*e.hx-this.hx*e.hz,a=t*e.hx+n*e.hz,o=n*e.hx-t*e.hz,s=1/(Math.abs(r)<1e-5?1e-5:r),c=1/(Math.abs(i)<1e-5?1e-5:i),l=(-a-e.hl-.21)*s,u=(-a+e.hl+.21)*s,d=(-o-e.hw-.24)*c,f=(-o+e.hw+.24)*c,p=Math.max(Math.min(l,u),Math.min(d,f)),m=Math.min(Math.max(l,u),Math.max(d,f));if(m<=0||p>m||p>this.limit||p<.4)return;let h=e.t,g=(e.y-this.y+(h===void 0?1.85:c1[s1[h]]?.[2]??1.8)+.16-1)/p;g>.58&&(this.limit=Math.min(this.limit,Math.max(3.6,4.1/g))),this.rise=Math.max(this.rise,Math.min(1.14,g))};ceiling(e){let t=10,n=this.x-this.hx*this.dist,r=this.z-this.hz*this.dist;for(let i of e.tr.near)if(i.br&&i.h)for(let e=0;e<i.h.length-1;e++){let a=i.p[2*e],o=i.p[2*e+1],s=i.p[2*e+2]-a,c=i.p[2*e+3]-o,l=J(((n-a)*s+(r-o)*c)/(s*s+c*c||1)),u=sv(i.h[e],i.h[e+1],l)-this.y;if(u<2.9||u>9)continue;let d=Math.hypot(n-a-l*s,r-o-l*c)-i.w*.5;t=Math.min(t,u-1.45+Math.max(0,d-1.2)*.62)}return Math.max(2.05,t)}update(e,t,n){let r=e.pl,i=e.cam,a=l6(),o=e.inp,s=o.k.has(`KeyX`),c=s?4:e.camMode%4,l=n||c!==this.mode;this.mode=c;let u=c1[e.car.t][2],d=cv(1.1,.48,i.aspect),f=cv(1,34,Math.abs(r.v)),p=a?0:f,m=c===3,h=c===2,g=c===1;n&&(this.heading=r.h,this.yaw=0,this.phase=0),this.phase+=t*(a?0:.16),this.yaw=lv(this.yaw,J(r.yaw,-1,1)*cv(1,7,r.v),6,t),this.orbit=lv(this.orbit,o.controls?.look??0,14,t);let _=a?9:m?4.2:6.5,v=uv(this.heading,r.h);this.heading+=J(v*(1-Math.exp(-_*t)),-3.1*t,3.1*t);let y=(h?r.h:this.heading)+(s?Math.PI:0)+this.orbit+(m?.36+.18*Math.sin(this.phase):0),b=this.hx=Math.cos(y),x=this.hz=Math.sin(y);this.x=r.x,this.y=r.y,this.z=r.z,e.shake=J(e.shake-t*2.7);let S=a?0:e.shake*e.shake,C=Math.sin(e.time*55)*.095*S,w=Math.sin(e.time*76)*.075*S,T=(h?70:m?49:g?64:58)+d*17+p*6;if(e.fov=l?T:lv(e.fov,T,3,t),Math.abs(i.fov-e.fov)>.025&&(i.fov=e.fov,i.updateProjectionMatrix()),q.uTaxi.value.set(r.x,r.y+1,r.z),q.uSee.value=+!h,h){let t=r.hl*(u>1.9?.8:.54);return i.position.set(r.x+r.hx*t,r.y+u*.89+w,r.z+r.hz*t),i.lookAt(i.position.x+b*20,r.y+.28+J(r.pitch,-.06,.06)*6,i.position.z+x*20),e.body.visible=Math.abs(this.orbit)<1.05,y}e.body.visible=!0;let E=(m?9.3:g?3.4:5.15)+r.hl+p*1.35+d*1.15;this.limit=E,this.rise=0;let D=e.g.walls(r.x,r.z,e.avoid),O=J(i.near*i.aspect*Math.tan(e.fov*Math.PI/360)+.16,.42,.94);this.limit=u6(D,r.x,r.z,b,x,E,O);let ee=r.x-b*E,k=r.z-x*E;(Math.floor(ee/1024)!==Math.floor(r.x/1024)||Math.floor(k/1024)!==Math.floor(r.z/1024))&&(this.limit=u6(e.g.walls(ee,k,e.avoid),r.x,r.z,b,x,this.limit,O));let A=this.limit;e.tr.around(r.x,r.z,16,this.obstacle);let te=this.limit<this.dist?7.5:2.8;this.dist=l?this.limit:Math.min(A,lv(this.dist,this.limit,te,t));let j=cv(E,1,this.dist),M=(m?2.15:g?2.68:3.55)+(u-1.6)*.85+d*.7+p*.65,ne=this.ceiling(e),re=Math.max(M+j*1.25,1+this.rise*this.dist);this.height=Math.min(ne,l?re:lv(this.height,re,re>this.height?10:3,t));let ie=Math.atan2(this.height-.82,this.dist)-Math.atan(Math.tan(e.fov*Math.PI/360)*((g?.34:.39)-.08*d-.26*j)),N=this.yaw*(a?.045:.14)*(1-j);i.position.set(r.x-b*this.dist-x*C,r.y+this.height+w,r.z-x*this.dist+b*C);let ae=J(ie,-.45,1.5);return i.lookAt(i.position.x+Math.cos(y+N),i.position.y-Math.tan(ae),i.position.z+Math.sin(y+N)),y+N}},f6=new or,p6=new or,m6=new B,h6=new B,g6=new B,_6=[new B,new B,new B,new B],v6=[new B,new B,new B,new B],y6=[new B,new B,new B,new B,new B,new B,new B,new B],b6=2,x6=.1,S6=class extends ad{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=b6,this._frameExtents.set(2,1);for(let e=0;e<b6;e++)this._cameras.push(new md),this._matrices.push(new or),this._frustums.push(new dc),this._cascadeData.push(new tr);for(;this._viewports.length<b6;)this._viewports.push(new tr)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<b6;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<b6;e++){let t=e/b6,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[b6]=l,m6.setFromMatrixPosition(e.matrixWorld).negate().normalize(),h6.set(0,1,0),Math.abs(h6.dot(m6))>.99&&h6.set(0,0,1),f6.lookAt(g6.set(0,0,0),m6,h6),p6.copy(f6).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=_6[e].set(n,r,d).applyMatrix4(f),a=v6[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(p6),a.applyMatrix4(p6),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<b6;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-x6*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);g6.set(0,0,0);for(let e=0;e<4;e++)y6[e*2].lerpVectors(_6[e],v6[e],d),y6[e*2+1].lerpVectors(_6[e],v6[e],f),g6.add(y6[e*2]).add(y6[e*2+1]);g6.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,y6[e].distanceToSquared(g6)),g=Math.min(g,y6[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;g6.x=Math.round(g6.x/e)*e,g6.y=Math.round(g6.y/t)*t}g6.z=p+m,g6.applyMatrix4(f6);let v=this._cameras[e];v.position.copy(g6),v.quaternion.setFromRotationMatrix(f6),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},C6=class extends ed{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.shadow=new S6}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},w6=[[0,464433,5850195,5850195,0xb1cbff,.48,8559322,0x9b694e,1.18,1,1.28],[4.7,661813,4801109,6703194,0xb1cbff,.48,8559322,9529687,1.13,1,1.28],[5.48,1783910,9339797,0xffac79,0xfca884,0,9545691,0xad8175,1.57,.78,1.24],[6.14,4224430,0xdbc1ad,0xffc576,0xff9743,1.3,0xafc4e2,0xbc8a6c,1.85,.32,1.17],[7.2,3374271,0xf4d7b3,0xffdda1,0xffc181,3.9,0xadcaee,0xc59164,2.08,.02,1.09],[10,2128066,0xede1ce,0xffebc8,0xffecd0,4.7,0xb2d2f7,0xd4af80,2.15,0,1],[13,1668030,0xe8ddc9,0xffebcb,0xfff3de,4.95,0xb6d6ff,0xd6af83,2.13,0,.97],[16,2652864,0xf3d9b8,0xffdfa0,0xffdcaa,4.56,0xabcaf1,0xd3a47c,2.12,0,1.03],[17.38,3569068,0xf0be93,0xffbb60,0xffb35e,4.22,0x9eb9e1,0xd69565,2.03,.04,1.1],[18.2,4218777,0xd79582,0xff9942,0xff8536,2.75,9940445,0xc8866e,1.94,.27,1.16],[18.62,2441081,0xb07b84,0xff8050,0xff8160,0,9216220,0xa07166,1.72,.63,1.21],[19.12,1190233,7425896,0xbe6659,0xaac8ff,.4,9151978,9787723,1.31,.94,1.28],[20,531004,6506839,7753047,0xaac8ff,.48,8559322,0xa16645,1.18,1,1.28],[24,464433,5850195,5850195,0xb1cbff,.48,8559322,0x9b694e,1.18,1,1.28]],T6=`
varying vec3 ray;
uniform vec3 uSolar,uFogA,uFogB,uSkyTop,uWeather;
uniform float uNight,uTime;
uniform sampler2D uNoise;
void main(){
  vec3 v=normalize(ray);
  float e=max(0.,v.y);
  float s=max(0.,dot(v,uSolar));
  float rain=uWeather.x, dust=uWeather.y;
  float air=1.-exp(-e*mix(5.8,3.5,dust));
  vec3 hz=mix(uFogA,uFogB,s*s*s*s);
  vec3 col=mix(hz,uSkyTop,air);
  float day=1.-uNight;
  float rim=pow(s,28.);
  // High cirrus and a lower broken rain deck, advected independently.
  vec2 q=v.xz/(e+.09);
  vec2 wind=uTime*vec2(.00073,.00028);
  float cloud=texture2D(uNoise,q*vec2(.041,.125)+wind).r*.64
    +texture2D(uNoise,q*.21+wind*2.).r*.26
    +texture2D(uNoise,q*.54+wind*2.).r*.1;
  float cover=smoothstep(.53-.35*rain,.78-.23*rain,cloud)*smoothstep(.018,.24,e);
  vec3 silver=mix(hz,vec3(1.,.98,.96),.32*day);
  silver=mix(silver,vec3(.29,.34,.41)*(.32+.68*day),rain*smoothstep(.33,.71,cloud));
  col=mix(col,silver,cover*(.54+.42*rain)*(1.-dust));
  // Broad aureole in suspended dust, with a small bright disc inside it.
  float sun=smoothstep(-.045,.018,uSolar.y)*(1.-rain*.94)*(1.-cover*.72);
  col+=uFogB*(rim*.19+pow(s,450.)*.26+pow(s,3500.)*.33)*sun*(1.-dust*.76);
  float disk=1.-smoothstep(.004,.008,length(v-uSolar));
  col=mix(col,vec3(1.,.97,.79),disk*sun);
  vec3 moon=normalize(vec3(-.55,.34,-.78));
  float md=length(v-moon);
  float crescent=(1.-smoothstep(.009,.013,md))*smoothstep(.01,.014,length(v-normalize(moon+vec3(.009,.003,-.003))));
  col+=vec3(.85,.91,1.)*(crescent+.17*exp(-md*18.))*uNight*(1.-cover)*(1.-rain)*(1.-dust);
  // Store linear values. The sRGB attachment preserves twilight gradients.
  gl_FragColor=vec4(sRGBTransferEOTF(vec4(col,1.)).rgb,1.);
}`,E6=class{source;radius;version=-1;x=1/0;z=1/0;batch;constructor(e,t,n){this.source=e,this.radius=n,e.castShadow=!1;let r=this.batch=new sc(e.geometry,e.material,e.instanceMatrix.count);r.layers.set(29),r.count=0,r.frustumCulled=!1,r.castShadow=!0,t.add(r)}update(e){let t=this.source.instanceMatrix;if(t.version===this.version&&(e.x-this.x)**2+(e.z-this.z)**2<196)return;this.version=t.version,this.x=e.x,this.z=e.z;let n=t.array,r=this.batch;r.count=0;for(let i=0;i<this.source.count;i++){let a=n[i*16+12]-e.x,o=n[i*16+14]-e.z;a*a+o*o<this.radius*this.radius&&r.instanceMatrix.copyAt(r.count++,t,i)}r.visible=r.count>0,r.instanceMatrix.needsUpdate=!0}dispose(){this.source.castShadow=!0,this.batch.removeFromParent(),this.batch.dispose()}},eb=class{scene;sun;hemi=new td(0xffffff,8947848,1.5);dome;haze=1;flash=0;shadowHz=60;casters=[];bindTrees(e){let t=this.sun.shadow;if(this.sun.castShadow){t.camera.layers.enable(29);for(let n of e)n.castShadow&&this.casters.push(new E6(n,this.scene,t.mapSize.x>1536?184:t.mapSize.x>1024?135:104))}}dispose(){for(let e of this.casters)e.dispose();this.dome.geometry.dispose(),this.dome.material.dispose(),this.sun.dispose(),this.hemi.dispose(),this.scene.remove(this.dome,this.sun,this.hemi),this.sun instanceof gd&&this.sun.target.removeFromParent()}next=0;strength=1;lastTime=0;lastSun=new B;lastFocus=new B(1/0,0,0);a=new H;b=new H;right=new B;up=new B;constructor(e,t){this.scene=e,e.fog=new _i(0xffffff,.001);let n=this.sun=t>1024?new C6:new gd;if(e.add(n,this.hemi),n instanceof gd&&e.add(n.target),t){n.castShadow=!0;let e=n.shadow;if(e.autoUpdate=!1,e.mapSize.set(t,t),e.camera.far=t>1536?146:t>1024?104:320,e.bias=-14e-5,e.normalBias=t>1024?.068:.105,e.radius=.92,n instanceof gd){let n=t===512?36:52;Object.assign(e.camera,{left:-n,right:n,bottom:-n,top:n})}}this.dome=new Cs(new bl(1,24,10,0,Math.PI*2,0,Math.PI*.516),new nu({side:1,depthWrite:!1,depthTest:!1,uniforms:{...q},vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position*1000.,1.);}`,fragmentShader:T6})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,e.add(this.dome)}tint(e,t,n,r,i){e.setHex(t[r]).lerp(this.b.setHex(n[r]),i)}set(e,t,n=0,r=0){e=(e%24+24)%24;let i=0;for(;i<w6.length-2&&w6[i+1][0]<=e;)i++;let a=w6[i],o=w6[i+1],s=(e-a[0])/(o[0]-a[0]),c=this.sun,l=this.hemi,u=q.uNight.value=sv(a[9],o[9],s),d=q.uSkyTop.value,f=q.uFogA.value,p=q.uFogB.value;this.tint(d,a,o,1,s),this.tint(f,a,o,2,s),this.tint(p,a,o,3,s),this.tint(c.color,a,o,4,s),this.tint(l.color,a,o,6,s),this.tint(l.groundColor,a,o,7,s);let m=cv(4.6,6.05,e)*cv(8.65,6.45,e)*(1-cv(1800,12500,Math.abs(t.x))*.76)*(1-r);q.uWeather.value.set(n,r,m),q.uExposure.value=sv(a[10],o[10],s)*(1+n*.13+r*.06);let h=Math.max(n,r,m*.48);if(h>0){let e=this.a.setHex(0xaebccc).lerp(this.b.setHex(0xe58b39),r).multiplyScalar(1-u*.915);d.lerp(e,.84*h),f.lerp(e,.91*h),p.lerp(e,h),c.color.lerp(this.a.setHex(0xe8f1ff),n),l.color.lerp(this.a.setHex(0xffbd75),r*.9),l.groundColor.lerp(this.a.setHex(0xa1adbe),n*.85)}this.scene.fog.color.copy(f),q.uMistA.value.copy(f),q.uMistB.value.copy(p),d.convertLinearToSRGB(),f.convertLinearToSRGB(),p.convertLinearToSRGB(),q.uDen.value=this.haze*(.00225+u*.00115+n*.0033+r*.016+m*.008);let g=(e-12.24)*Math.PI/12,_=.097,v=q.uSolar.value.set(-Math.sin(g)*Math.cos(_),.8660254*Math.cos(g)*Math.cos(_)+.5*Math.sin(_),.5*Math.cos(g)*Math.cos(_)-.8660254*Math.sin(_)),y=q.uSun.value.copy(v),b=v.y<-.07;if(b?y.set(-.55,.34,-.78).normalize():(y.y=Math.max(.055,y.y),y.normalize()),c.intensity=sv(a[5],o[5],s)*(b?cv(-.07,-.15,v.y):cv(-.04,.045,v.y))*(1-h*.91),l.intensity=sv(a[8],o[8],s)*(1+n*.14),c instanceof gd){let e=2*c.shadow.camera.right/c.shadow.mapSize.x,n=this.right.set(y.z,0,-y.x).normalize(),r=this.up.crossVectors(y,n),i=n.dot(t),a=r.dot(t);c.target.position.copy(t).addScaledVector(n,Math.round(i/e)*e-i).addScaledVector(r,Math.round(a/e)*e-a),c.position.copy(c.target.position).addScaledVector(y,165)}else c.position.copy(y);if(c.castShadow){let e=c.shadow,n=q.uTime.value,r=Math.min(.15,Math.max(0,n-this.lastTime))*1.7;if(this.lastTime=n,this.strength=this.shadowHz>0?Math.min(1,this.strength+r):Math.max(0,this.strength-r),e.intensity=this.strength*(1-cv(.35,.97,u))*(1-.5*h),!e.map||e.intensity>.001&&(n>=this.next||this.lastFocus.distanceToSquared(t)>16||y.dot(this.lastSun)<.99995)){for(let e of this.casters)e.update(t);e.needsUpdate=!0,this.lastFocus.copy(t),this.lastSun.copy(y),this.next=n+1/Math.max(this.shadowHz,1)-.002}}}},tb="let e=24e3;const t={},n=2*Math.PI,r=function(e){let t=786341;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(786341),i=e=>Math.sin(n*e),a=()=>r()*2-1,o={};let s;function c(n,r){t[n]=e,s=o[n]=new Float32Array(Math.ceil(r*e))}function l(t,n,r){let i=Math.round(t*e),a=Math.min(s.length-i,Math.ceil(n*e));for(let t=0;t<a;t++)s[t+i]+=r(t/e,t/a)*Math.min(1,t/18,(a-1-t)/100)}function u(t,r){let i=Math.exp(-Math.PI*r/e),o=2*i*Math.cos(n*t/e),s=-i*i,c=Math.sqrt(1-i*i)*Math.sin(n*t/e),l=0,u=0;return()=>{let e=o*l+s*u+c*a();return u=l,l=e,e}}function d(e,t,n,r,a=0){l(e,r,(e,r)=>n*Math.exp(-5*r)*i(t*e+a*(1-Math.exp(-e*48))/48))}function f(e,t,n,r,i=t*.6){let a=u(t,i);l(e,r,(e,t)=>n*Math.exp(-5*t)*a())}function p(t,n){let r=Math.round(t*e),i=0;for(let e=r;e<s.length;e++)i+=.42*(s[e-r]-i),s[e]+=n*i}const m=[[730,1190,2480],[410,2010,2770],[365,810,2310],[550,1630,2480],[520,920,2460],[320,2240,2830]];function h(t,n,a,o,s=1,c=1){let d=t;for(let t=0;t<a;t++){let f=(.081+r()*.083)/c,p=t===a-1,h=n*(.96+r()*.16+(o<0?.27:0)+(p?o>0?.13:-.12:.1*i(t*.34))),g=m[Math.floor(r()*m.length)],_=u(4200,1650),v=0,y=[0,0,0],b=[0,0,0];l(d,f,(t,n)=>{v+=h*(1+(.17-n*.29)*(o<0?1.7:1)+.012*i(13*t))/e;let r=0;for(let a=0;a<3;a++){let o=g[a]*(1-.24*Math.exp(-t*66)+.04*n);y[a]+=o/e,v>=1&&(y[a]=0,b[a]=1),b[a]*=a===0?.978:a===1?.963:.941,r+=i(y[a])*b[a]*(a===0?1:a===1?.55:.26)}return v%=1,s*(r*Math.min(1,(1-v)*10)*Math.sin(Math.PI*n)**.7+.19*_()*Math.exp(-n*12))}),d+=f+(r()>.8?.094:.013)/c}}(function(){for(let e=0;e<3;e++){c(`impact`+e,.58+e*.42),d(0,62,1.4,.36,125),f(0,173,1.5,.38);for(let t=0;t<7+e*5;t++){let t=.012+r()**2*(.13+.08*e);f(t,850+r()*1700,.58,.025+r()*.09),d(t,340+r()*380,.29,.08)}for(let t=0;t<2+e;t++){let e=t*.063;f(e,380,.7,.28),d(e,188+t*63,.58,.38,85),d(e,946-t*102,.24,.27,-135)}if(e===2){f(.065,4800,.68,.34,3200);for(let e=0;e<77;e++){let e=.07+r()**2*.98,t=2300+r()*4400;d(e,t,.38/(1+e),.04+r()*.13),d(e+.004,t*1.33,.19/(1+e),.088)}}p(.069,.25)}c(`scrape`,.54);let e=u(1600,1200),t=u(2550,90);l(0,.53,(n,r)=>Math.sin(Math.PI*r)**.6*(.6+.26*i(37*n)+.24*a())*(e()+.32*t()+.25*i(780*n+6*i(4*n))));for(let e=0;e<18;e++)f(r()*.42,410,.24,.05);c(`door`,.42),f(0,1980,.6,.046),d(.04,91,1,.22,70),f(.043,310,.8,.25),f(.09,1140,.5,.08),d(.09,443,.19,.14),c(`bump`,.31),d(0,76,1,.215,97),f(.005,190,.75,.18),f(.019,745,.41,.082),d(.029,360,.17,.09),c(`shift`,.24),f(0,540,.56,.09),f(.056,265,.7,.09),d(.054,130,.5,.14,42),f(.08,1510,.19,.058),c(`brake`,1.05),f(0,1160,.85,.16),f(.036,3130,.8,1),f(.063,1130,.55,.85),d(.049,930,.08,.23,90);for(let e of[!1,!0]){c(e?`thunder`:`cannon`,e?4.8:2.7);let t=e?16:4;for(let n=0;n<t;n++){let t=n?r()**1.6*(e?3.4:1.1):0,i=1/(1+t);f(t,76+r()*40,i,1.3),f(t,180,i*.7,.9),f(t,570,i*.4,.36)}e||d(.002,52,.84,.95,46),p(.17,.36)}c(`static`,.25),f(0,3300,.72,.25),f(.027,1300,.59,.17),d(.025,1510,.15,.068,920),c(`click`,.06),d(0,1050,.52,.038,440),f(0,2350,.55,.04),f(.016,620,.55,.04),c(`whistle`,.6),l(0,.58,(e,t)=>Math.sin(Math.PI*t)**.5*(i(2420*e-13*Math.exp(-24*e))+.47*i(2452*e)));for(let[e,t]of Object.entries({cash:[1319,1760,2637],pass:[660,988],good:[523,659,784,1047],no:[294,220],msg:[988,1319]}))c(e,.68),t.forEach((t,n)=>{let r=n*(e===`no`?.135:e===`cash`?.062:.088);d(r,t,1,.37),d(r,2.013*t,.22,.14),d(r,3.15*t,.14,.054),e===`cash`&&f(r,3500,.33,.06)})})(),function(){e=16e3;for(let e=0;e<9;e++)c(`talk`+e,2.25),h(.005,155,12,e%3-1);for(let e=0;e<5;e++)c(`report`+e,2.48),h(.01,e<3?126:164,18,e===4?-1:e%2,1,1.37),e===4&&l(1.64,.8,(e,t)=>Math.sin(Math.PI*t)*(.65*i(205*e+4*e*e)+.54*i(410*e+8*e*e)+.23*i(820*e+16*e*e)));c(`crowd`,4.43);for(let e=0;e<24;e++)h(r()*3.3,100+r()*150,10,e%3-1,.6);p(.057,.45),c(`rain`,3.73);for(let e=0;e<770;e++){let e=r()*3.7,t=390+r()*2800,n=r()**2;f(e,t,.34*n,.021),d(e,t*.87,.15*n,.028,83)}c(`bark`,1.22);for(let e of[0,.31,.88]){let t=u(775,410);l(e,.22,(e,n)=>Math.sin(Math.PI*n)**2*(.51*t()+i(320*e-435*e*e)+.59*i(642*e-870*e*e)))}p(.093,.34),c(`bird`,1.16);for(let e=0;e<5;e++){let t=1900+r()*980;l(e*.184,.128,(e,n)=>Math.sin(Math.PI*n)**2*i(t*e+16*i(.63*n)))}c(`crickets`,2.88);for(let e=0;e<6;e++)for(let t=0;t<4;t++)l(e*.46+t*.052,.041,(e,t)=>Math.sin(Math.PI*t)*(i(4120*e)+.58*i(4270*e)));c(`spray`,2.31);for(let e=0;e<11;e++)f(e*.191,3900,.58,.32,2500),d(e*.191,860,.22,.055,91);c(`boat`,2.5),l(.01,1.76,(e,t)=>Math.min(1,12*t,6-6*t)*(i(164*e)+.7*i(247*e)+.4*i(328*e)+.25*i(493*e))),p(.166,.45),c(`hammer`,1.48);for(let e=0;e<4;e++){let t=e*.311+r()*.045;d(t,810,.79,.36),d(t,1970,.45,.19),f(t,2410,.76,.085),f(t,387,.59,.12)}p(.048,.29),c(`drill`,2.52);for(let e=0;e<36;e++){let t=e*.055+r()*.009;f(t,510,.66,.065),d(t,157,.61,.112,84),f(t,1620,.56,.054)}p(.07,.35),e=12e3,c(`call`,12);for(let[t,n,r,a]of[[0,2.84,194,38],[3.19,2.15,211,24],[5.96,2.62,207,41],[8.61,2.34,193,16]]){let o=0;l(t,n,(t,n)=>(o+=(r+a*Math.sin(n*Math.PI)**2+1.86*i(4.7*t)-7*n)/e,Math.sin(Math.PI*n)**.68*(.46*i(o)+i(2*o)+.45*i(3*o)+.13*i(4*o))))}p(.167,.37),p(.278,.29)}(),function(){e=24e3,c(`dum`,.41),d(0,92,1,.33,116),d(0,192,.27,.21,103),f(0,680,.37,.092),f(0,2640,.19,.04),c(`tek`,.23),d(0,467,.76,.115,237),d(0,815,.47,.131,104),f(0,2440,.96,.129),f(.012,4960,.38,.08),c(`kick`,.48),d(0,52,1,.46,149),d(0,104,.39,.34,298),d(0,312,.26,.143,170),f(0,3130,.39,.049),c(`clap`,.34);for(let e of[0,.009,.021,.034])f(e,1340,1,.08);f(.035,2230,.76,.27,2e3),c(`riq`,.24);for(let e=0;e<6;e++){let e=r()*.014;f(e,5340+r()*2500,1,.147,2150),d(e,4420+r()*4e3,.23,.17)}c(`bass`,1.65),l(0,1.65,(e,t)=>Math.exp(-t*2.1)*Math.tanh(1.2*i(65.406*e)+.31*i(130.812*e)+.25*i(196.218*e)+.25*i(327.03*e)+.153*i(457.842*e)));for(let t of[`strings`,`reed`,`synth`,`keys`,`qanun`]){c(t,2.64);let n=u(2070,1600),r=0;l(0,2.64,(a,o)=>{let s=1-Math.exp(-a*6);if(r+=261.626*(1+.004*s*i(a*5.55)-(t===`synth`?.088:.024)*Math.exp(-a*28))/e,t===`keys`)return Math.exp(-3*a)*(i(r+.28*Math.exp(-4*a)*i(2*r))+.2*i(2.003*r)+.12*i(3*r));if(t===`qanun`){let e=.26*n()*Math.exp(-a*72),t=0;for(let e=1;e<10;e++)t+=(i(r*e)+.59*i(r*e*1.004)+.65*i(r*e*.996))*Math.exp(-a*(3+e*.68))/e**.68;return t+e}if(t===`synth`)return Math.tanh(.91*i(r)+.49*i(r*2.01)+.64*i(3*r)+.32*i(5*r))*Math.exp(-2*o);if(t===`reed`)return(i(r)+.49*i(2*r)+.67*i(3*r)+.29*i(5*r)+.14*i(7*r)+.063*n())*(.94+.06*i(a*6));let c=0;for(let e=1;e<=9;e++)c+=(i(e*r)+.58*i(e*r*1.0052)+.53*i(e*r*.994))*Math.sin(e*.69)/e**.81;return(c+.111*n())*(1-Math.exp(-a*18))*(1-.26*o)})}}();for(let e in o){let t=o[e],n=.001;for(let e=0;e<t.length;e++)n=Math.max(n,Math.abs(t[e]));for(let e=0;e<t.length;e++)t[e]*=Math.min(1,e/36,(t.length-1-e)/240)/n}postMessage({rates:t,data:o},{transfer:Object.values(o).map(e=>e.buffer)});",nb=typeof self<`u`&&self.Blob&&new Blob([`URL.revokeObjectURL(import.meta.url);`,tb],{type:`text/javascript;charset=utf-8`});function rb(e){let t;try{if(!(t=nb&&(self.URL||self.webkitURL).createObjectURL(nb)))throw``;let n=new Worker(t,{type:`module`,name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(tb),{type:`module`,name:e?.name})}}function ib(e,t=1){let n=e.context.createGain();return n.gain.value=t,n.connect(e),n}function ab(e,t,n,r){let i=e.context.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i.connect(e),i}function ob(e,t,n,r=.044){e.setTargetAtTime(t,n,r)}var sb=class{mixer;to;ends;sources=new Map;tails=[];constructor(e,t,n){this.mixer=e,this.to=t,this.ends=new Float64Array(n)}play(e,t,n=1,r=0,i=this.to.context.currentTime,a=1/0,o=.003,s=.026,c=this.to){let l=this.to.context,u=this.mixer.samples[e];if(!u||t<=0||n<=0||!Number.isFinite(t+n+r+i))return;let d=0;for(;d<this.ends.length&&this.ends[d]>i+1e-5;)d++;if(d===this.ends.length){if(e!==`call`&&e!==`cannon`&&!e.startsWith(`impact`))return;d=0;for(let e=1;e<this.ends.length;e++)this.ends[e]<this.ends[d]&&(d=e);let t=this.tails[d],n=Math.min(this.ends[d],i+.01);if(t.start<i){let e=t.volume.value;t.volume.cancelScheduledValues(i),t.volume.setValueAtTime(e,i),t.volume.linearRampToValueAtTime(0,n)}t.source.stop(n),i=n}let f=Math.min(u.duration/n,a),p=i+f;this.ends[d]=p;let m=l.createBufferSource();m.buffer=u,m.playbackRate.value=n;let h=r?l.createStereoPanner():null;h&&(h.pan.value=J(r,-1,1),h.connect(c));let g=ib(h??c,0);return g.gain.setValueAtTime(0,i),g.gain.linearRampToValueAtTime(t,i+Math.min(o,f*.42)),g.gain.setValueAtTime(t,p-Math.min(s,f*.5)),g.gain.linearRampToValueAtTime(0,p),m.connect(g),m.start(i),m.stop(p),this.sources.set(m,p),this.tails[d]={source:m,volume:g.gain,start:i},m.onended=()=>{m.disconnect(),g.disconnect(),h?.disconnect(),this.sources.delete(m)},m}stop(e){for(let[t,n]of this.sources)n>e&&t.stop(e);this.sources.clear(),this.tails.length=0,this.ends.fill(0)}},cb=class{c;sfx;street;ambience;music;duck;master;samples={};effects;impacts;voices;surroundings;noise;duckUntil=0;constructor(e,t){this.c=e;for(let n in t.data){let r=t.data[n],i=e.createBuffer(1,r.length,t.rates[n]);i.copyToChannel(r,0),this.samples[n]=i}let n=e.createWaveShaper(),r=new Float32Array(2049);for(let e=0;e<r.length;e++){let t=e/1024-1;r[e]=Math.abs(t)<.67?t:Math.sign(t)*(.67+.27*Math.tanh((Math.abs(t)-.67)/.27))}n.curve=r,n.connect(e.destination);let i=e.createDynamicsCompressor();i.threshold.value=-15,i.knee.value=9,i.ratio.value=4,i.attack.value=.005,i.release.value=.21,i.connect(n),this.master=ib(ab(i,`highpass`,32,-1),.76),this.sfx=ib(this.master,0),this.street=ib(this.sfx,0),this.ambience=ib(this.master,0),this.duck=ib(this.master),this.music=ib(ab(this.duck,`lowpass`,7400,-2),0),this.effects=new sb(this,this.sfx,2),this.impacts=new sb(this,this.street,2),this.voices=new sb(this,this.street,2),this.surroundings=new sb(this,this.ambience,2);let a=e.createBuffer(1,48e3,24e3),o=a.getChannelData(0),s=dv(419);for(let e=0;e<o.length;e++)o[e]=s()*2-1;this.noise=this.loop(a)}loop(e,t){let n=this.c.createBufferSource();return n.buffer=e,n.loop=!0,t&&n.connect(t),n.start(),n}lower(e,t=.34){let n=this.c.currentTime,r=this.duck.gain;this.duckUntil=Math.max(this.duckUntil,n+e),r.cancelScheduledValues(n),ob(r,t,n,.044),ob(r,1,this.duckUntil,.29)}},lb=class{out;b;constructor(e,t,n,r,i=`bandpass`){this.out=ib(t,0),this.b=ab(this.out,i,n,r),e.noise.connect(this.b)}set(e,t,n,r=.08){ob(this.out.gain,t,e,r),ob(this.b.frequency,n,e,r)}};function ub(e=new Date,t){let n=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Africa/Cairo`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,hourCycle:`h23`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e)?.value),i=(r(`hour`)-e.getUTCHours()+24)%24,a=t?59:1+(Date.UTC(r(`year`),r(`month`)-1,r(`day`))-Date.UTC(r(`year`),0,1))/864e5,o=Math.PI/180,s=30.04*o,c=2*Math.PI*(a-1)/365,l=.006918-.399912*Math.cos(c)+.070257*Math.sin(c)-.006758*Math.cos(2*c)+907e-6*Math.sin(2*c)-.002697*Math.cos(3*c)+.00148*Math.sin(3*c),u=229.18*(75e-6+.001868*Math.cos(c)-.032077*Math.sin(c)-.014615*Math.cos(2*c)-.040849*Math.sin(2*c)),d=e=>Math.acos((Math.sin(e)-Math.sin(s)*Math.sin(l))/(Math.cos(s)*Math.cos(l)))/(15*o),f=d(-.833*o),p=t?t-f:12+i-31.24/15-u/60;return[p-d(-19.5*o),p,p+d(Math.atan(1/(1+Math.tan(Math.abs(s-l))))),p+f,p+d(-17.5*o)]}var db=class{m;crowd;rain;roar;gust;spray;next=0;shore=0;nearWater=0;landmark=0;storm=0;callUntil=0;times=ub();lastHour=-1;shift=null;constructor(e){this.m=e,this.crowd=ib(e.ambience,0),this.rain=ib(e.ambience,0),e.loop(e.samples.crowd,this.crowd),e.loop(e.samples.rain,this.rain),this.roar=new lb(e,e.ambience,230,.74,`lowpass`),this.gust=new lb(e,e.ambience,680,.97),this.spray=new lb(e,e.ambience,2370,.64)}update(e){let t=this.m,n=t.c.currentTime;if(this.shift!==e.sh){this.shift=e.sh;let t=e.sh?.mode===`free`?void 0:e.sh?.day.beats.find(e=>e.do===`iftar`)?.h;this.times=ub(new Date,t),this.lastHour=e.hour-.045,this.next=this.shore=this.callUntil=n,this.landmark=n+.6,this.storm=n+3.4}if(n<this.next)return;this.next=n+.19,n>=this.shore&&(this.shore=n+1.06,this.nearWater=function(e){let{x:t,z:n}=e.pl;if(t>7500||t<-42e3)return 0;let r=380**2,i=e.city.water;for(let e=0;e<i.length;e++){let a=i[e];if(a[0].length<500)continue;let o=!1;for(let e=0;e<a.length;e++){let i=a[e];for(let e=0,a=i.length-2;e<i.length;a=e,e+=2){let s=i[a]-t,c=i[a+1]-n,l=i[e]-t,u=i[e+1]-n;if(c>0!=u>0&&s-c*(l-s)/(u-c)>0&&(o=!o),c>380&&u>380||c<-380&&u<-380)continue;let d=l-s,f=u-c,p=J(-(d*s+f*c)/(d*d+f*f||1));r=Math.min(r,(s+p*d)**2+(c+p*f)**2)}}if(o)return 1}return 1-cv(0,380,Math.sqrt(r))}(e));let r=e.hour%24,i=e.zone.style,a=e.pl.hit?.e.cls??e.street?.cls??3,o=a<=1,s=i>=4&&i<=6,c=i===7||e.zone.id===`ramses`,l=a>=4&&(i===1||c),u=1-cv(4.8,6.5,r)+cv(17.6,19.4,r),d=(.13+.87*cv(4,8,r)*(1-cv(22,24,r))+.6*(1-cv(0,3,r)))*(1-e.tr.mood.empty*.92),f=this.nearWater,p=o?.09:l?1:c?.93:i===0?.59:i===1?.46:.12,m=.73+.15*Math.sin(n*1.27)+.12*Math.sin(n*.43);ob(this.crowd.gain,d*p*.091,n,.72),ob(this.rain.gain,e.rain*.128,n,.52),this.roar.set(n,(.028+d*(o?.197:s?.044:.14)*(.36+e.zone.jam))*(1-.34*f),o?395:253,.83),this.gust.set(n,m*(e.dust*.202+.066*f+.012),e.dust?210+m*190:565,.36),this.spray.set(n,.068*e.rain+.043*e.dust*m+(o?.046*d:0),e.dust?3750:2530,.41);for(let r=0;r<this.times.length;r++){let i=this.times[r]+24*Math.floor(e.hour/24);this.lastHour<i&&e.hour>=i&&e.hour-i<.08&&t.surroundings.play(`call`,.054,.98,-.32,n,12,.44,.68)&&(this.callUntil=n+12,t.ambience.gain.value>0&&t.lower(11,.17))}if(this.lastHour=e.hour,n<this.callUntil)return;let h=Math.random();if(e.rain>.54&&n>this.storm&&(t.surroundings.play(`thunder`,e.rain*.247,.87+.19*h,h-.5),this.storm=n+22+h*41),n<this.landmark)return;this.landmark=n+2.2+3.5*Math.random();let g=(Math.random()-.5)*1.72,_=.86+.27*Math.random(),v=t.surroundings;f>.24&&h<.39?v.play(`boat`,.053*f,_,g):u>.5&&h<.19&&!o?v.play(`bark`,.041*u,_,g):s&&!o&&e.rain<.2&&e.dust<.2?u>.44?v.play(`crickets`,.026*u,_,g):(r<9||r>16)&&h<.49?v.play(`spray`,.054,_,g):h<.79&&v.play(`bird`,.026,_,g):!o&&r>7&&r<18&&(i===9||i===8||i===5&&a<4)?v.play(`drill`,.061,_,g):l&&r>8&&r<21&&h<.41?v.play(`hammer`,.063,_,g):p>.45&&d>.43&&v.play(`talk`+Math.floor(h*9),.057*p,_,g,n,.73+h*.89,.025,.17)}};function fb(e){switch(e){case`old`:case`taxiold`:case`suzuki`:return 0;case`tuktuk`:case`moto`:return 3;case`bus`:case`truck`:case`coaster`:case`school`:return 4;case`micro`:case`pickup`:case`van`:case`ambulance`:return 2;case`lux`:case`suv`:case`jeep`:return 5;default:return 1}}var pb=[[1,.68,.92,.51],[1,.96,1,.98],[1,.84,.95,.78],[1],[1,.91,.87,1,.9,.8],[1,.98,.97,1,.95,.99]],mb=[815,780,755,1380,635,725],hb=[4880,5750,3600,7250,2450,5010],gb=[1.15,.84,1.27,.92,1.48,.89],_b=[520,415,861,1320,690,370],vb=class{m;waves;osc;lp;pipe;g;p;hiss;k=-1;quietSince=-1;vehicle=null;speed=0;brakeTime=0;constructor(e,t){this.m=e,this.waves=t;let n=e.c;this.p=n.createStereoPanner(),this.p.connect(e.street),this.g=ib(this.p,0),this.pipe=ab(this.g,`peaking`,430,1.42),this.lp=ab(this.pipe,`lowpass`,700,1),this.osc=n.createOscillator(),this.osc.connect(this.lp),this.osc.start();let r=ib(this.p,.85),i=n.createDelay(.05);i.delayTime.value=.006+Math.random()*.038,this.osc.connect(r.gain),i.connect(r),this.hiss=new lb(e,i,500,1.1)}set(e,t,n,r,i,a,o,s,c=0){let l=t!==this.k;if(l){if(this.k!==-1&&(this.quietSince<0&&this.silence(e),e-this.quietSince<.048))return;this.k=t,this.osc.setPeriodicWave(this.waves[t]),this.pipe.frequency.value=t===3?1140:t===4?242:t===2?630:411,this.pipe.gain.value=t===0?7:4}this.quietSince=-1;let u=J(n),d=1+((t===0?.034:t===2?.022:.012)+c*.028)*(1-u*.8)*(Math.sin(19*e)+.58*Math.sin(34*e)),f=(mb[t]+(hb[t]-mb[t])*u)*d*o/(t===3?60:120);l?this.osc.frequency.setValueAtTime(f,e):ob(this.osc.frequency,f,e,.036),ob(this.lp.frequency,(_b[t]+1200*u+r*1370+c*830)*o,e),ob(this.g.gain,gb[t]*i*(.56+.34*u+.63*r+c*.34),e),ob(this.p.pan,a,e,.031),this.hiss.set(e,i*(.104+.204*r+.44*c+s+(t===2?.19:0)),(240+_b[t]+u*900)*o)}silence(e){this.quietSince>=0||(this.quietSince=e,ob(this.g.gain,0,e,.008),ob(this.hiss.out.gain,0,e,.012))}pass(e,t,n,r,i){let a=n.pl,o=t.x-a.x,s=t.z-a.z,c=Math.sqrt(o*o+s*s+4),l=(r*o+i*s)/c*.93,u=((a.vx-t.hx*t.v)*o+(a.vz-t.hz*t.v)*s)/c,d=343/(343-J(u,-70,70)),f=fb(s1[t.t]),p=Math.abs(t.v),m=.183/(1+c*.198);this.vehicle!==t&&(this.vehicle=t,this.speed=p),f===4&&p<1.3&&this.speed>=1.3&&e>this.brakeTime&&(this.m.impacts.play(`brake`,m*1.8,d,l),this.brakeTime=e+4);let h=J(.2+(p-this.speed)*2),g=p<6?p/6:p<12?.43+(p-6)*.08:p<20?.51+(p-12)*.054:.56+(p-20)*.025;this.speed=p,this.set(e,f,g*.85+h*.09,h,m,l,d,J((p+Math.abs(u))/32)*1.48)}},yb={old:367,sedan:409,verna:422,lux:380,hatch:467,suv:342,jeep:311,micro:314,suzuki:476,coaster:261,bus:165,school:204,pickup:360,truck:142,van:397,tuktuk:592,moto:646,cart:730,taxi:416,taxiold:382,ambulance:425,police:440},bb=[0,.108],xb=[0,.083,.142,.231],Sb=[0,.117,.183,.297,.366,.48,.55,.83,.97,1.062,1.134,1.45],Cb=class{osc;p;g;lp;until=0;constructor(e){let t=e.c;this.p=t.createStereoPanner(),this.p.connect(e.street),this.g=ib(this.p,0),this.lp=ab(this.g,`lowpass`,3500,0),this.osc=t.createOscillator();let n=new Float32Array(31);for(let e=1;e<=6;e++)n[e*4]+=.94/e,n[e*5]+=.78/e;this.osc.setPeriodicWave(t.createPeriodicWave(new Float32Array(31),n)),this.osc.connect(this.lp),this.osc.start()}toot(e,t,n,r,i,a,o){this.p.pan.value=i,this.lp.frequency.value=Math.max(850,4100-r*42);let s=this.g.gain,c=this.osc.frequency;s.cancelScheduledValues(e),c.cancelScheduledValues(e);for(let r=0;r<(a?.length??2);r+=2){let i=e+(a?.[r]??0),l=e+(a?.[r+1]??o);c.setValueAtTime(t*.246,i),c.exponentialRampToValueAtTime(t*.25,i+.023),s.setValueAtTime(0,i),s.linearRampToValueAtTime(n,i+.012),Number.isFinite(l)&&(s.linearRampToValueAtTime(n*.88,l),s.linearRampToValueAtTime(0,l+.044),c.linearRampToValueAtTime(t*.248,l+.044)),this.until=l+.048}}off(e){let t=this.g.gain;t.cancelScheduledValues(e),ob(t,0,e,.012),this.until=e+.06}},wb=class{m;engine;passers;nearest=[null,null,null];distances=new Float64Array(3);horns;held=!1;road;air;skid;nextPass=0;gear=-1;shift=0;x=0;z=0;rx=0;rz=1;weddingNight=!1;name=`taxiold`;nextHorn=0;constructor(e){this.m=e;let t=pb.map((t,n)=>function(e,t){let n=new Float32Array(97),r=new Float32Array(97),i=pb[t];for(let e=1;e<r.length;e++){let a=e/i.length,o=(1+.35*Math.cos(a*2.5))*Math.exp(-a*(t===2?.116:t===3?.21:.18))/Math.sqrt(a);for(let a=0;a<i.length;a++){let s=2*Math.PI*e*(a+(t===0&&a===2?.057:0))/i.length;n[e]+=o*i[a]*Math.cos(s),r[e]+=o*i[a]*Math.sin(s)}t===0&&(r[e]+=.15*Math.sin(e*1.9))}return e.createPeriodicWave(n,r)}(e.c,n));this.engine=new vb(e,t),this.passers=Array.from({length:3},()=>new vb(e,t)),this.horns=Array.from({length:3},()=>new Cb(e)),this.road=new lb(e,e.street,630,.81),this.air=new lb(e,e.street,1180,.55),this.skid=new lb(e,e.street,1460,14)}pan(e,t){let n=e-this.x,r=t-this.z;return .91*(n*this.rx+r*this.rz)/Math.sqrt(4+n*n+r*r)}horn(e,t,n,r){let i=this.m.c.currentTime;if(i<this.nextHorn)return;let a=Math.hypot(e-this.x,t-this.z);if(a>85)return;let o=this.horns[1].until<=i?this.horns[1]:this.horns[2];if(o.until>i)return;let s=Math.random(),c=(yb[s1[n]]??410)*(.976+.048*Math.random()),l=s<(this.weddingNight?.34:.024)?Sb:r>.35?null:s<.46?xb:bb;o.toot(i,c,.233/(1+.091*a),a,this.pan(e,t),l,J(r*1.27,.24,1.45)),this.nextHorn=i+.12}my(e,t){if(this.held===t)return;this.held=t;let n=this.horns[0],r=this.m.c.currentTime;t?n.toot(r,e>1?174:e?341:yb[this.name]??415,.173,1,0,null,1/0):n.off(r)}update(e,t,n,r){let i=this.m.c.currentTime,a=e.pl,o=Math.abs(a.v),s=J((a.rpm-.18)/.86),c=o<6?0:o<12?1:o<19?2:3;this.name=r,this.x=a.x,this.z=a.z,this.rx=-Math.sin(n),this.rz=Math.cos(n),this.weddingNight=e.sh?.day.id===`thu`&&e.hour>=18.5,c!==this.gear&&this.gear>=0&&i>this.shift+.27&&(this.shift=i+.126,this.m.impacts.play(`shift`,.081,c>this.gear?1:.85)),this.gear=c;let l=a.dyn?.dmg[0]??0;this.engine.set(i,fb(r),s,i<this.shift?.04:t,.16,0,1,0,l);let u=J(o/32),d=a.on?a.hit?.e.cls===5?.19:0:1,f=J((a.slip-1.18)/3.6);this.road.set(i,Math.sqrt(u)*(.095+d*.19+e.rain*.055)*(1+.22*d*Math.sin(64*i)),415+o*23-d*248+e.rain*1230),this.air.set(i,.081*u**2+(e.ac?.019:0),840+u*1240),this.skid.set(i,f*.44*(1-d*.8),940+460*f+87*Math.sin(39*i)),i>=this.nextPass&&(this.nextPass=i+.042,this.neighbors(e,i))}neighbors(e,t){let n=e.q.geo?3:2;this.distances.fill(2116),this.nearest.fill(null);let r=e.tr.vs;for(let t=0;t<r.length;t++){let i=r[t],a=i.x-this.x,o=i.z-this.z,s=a*a+o*o+4*(i.y-e.pl.y)**2;if(s>2116||i.dead||i.dyn?.wreck||s1[i.t]===`cart`)continue;for(let e=0;e<n;e++)this.passers[e].vehicle===i&&(s*=.78);let c=n-1;if(!(s>=this.distances[c])){for(;c>0&&this.distances[c-1]>s;)this.distances[c]=this.distances[c-1],this.nearest[c]=this.nearest[c-1],c--;this.nearest[c]=i,this.distances[c]=s}}for(let e=0;e<this.passers.length;e++){let n=this.passers[e];n.vehicle&&this.nearest.indexOf(n.vehicle)===-1&&(n.vehicle=null,n.silence(t))}for(let r=0;r<n;r++){let i=this.nearest[r],a;if(!i)break;for(let e=0;e<n;e++){let t=this.passers[e];if(t.vehicle===i){a=t;break}t.vehicle||(a=t)}a?.pass(t,i,e,this.rx,this.rz)}}},Tb=[[`الراديو مقفول`,`Radio off`],[`شعبي ٩٠٫٩`,`Shaabi 90.9`],[`مهرجانات ١٠٠`,`Mahraganat 100`],[`طرب ٩٨٫٨`,`Tarab 98.8`],[`رايق ٨٨٫٣`,`Lo-fi 88.3`],[`كورة وبس ١٠٤`,`Match Day 104`],[`أخبار البلد ٩٥`,`City News 95`]],Eb=[0,1,4,5,7,8,10,12,13,16],e8=[0,1.5,3,5,7,8,10,12,13.5,15],t8=[0,2,3,5,7,9,10,12,14,15],n8=[[],[`0--.124-32--1-..`,`2-3.4--.5754-3-.`,`432-1-0.12--32-.`,`1--.2-1.0---....`,`7--7574.5-4-32-.`,`4-5.74--..5-432.`,`3--.235-43-2.1-.`,`2-121-..0----...`],[`0-..0.3-..2.1-..`,`0.0-..4-3-1.2-1.`,`0-..0.3-..2.4-5.`,`4-2.1.2-0---....`,`7-.7.57-.4.3.2-.`,`4-..5-4.3-2.1-..`,`0.3-4.5-7-..5-4.`,`2..12-1.0---..0.`],[`0------.1-2-3---`,`4---3-21----0-..`,`2---3-4-5---43--`,`2--1--..0-------`,`4-----5-7---8-7-`,`5---4-3-4----...`,`32--1-234---321-`,`2----1--0------.`],[`..4-.7--..5.4---`,`..2--.3-4---....`,`..6-5---..4-2-..`,`1---..2-0---....`,`7--..95-..7---..`,`..54..3-2----.0-`,`...23-45--..4--.`,`2---1---0---....`]],r8=[0,102,129,76,82,108,116],i8=[0,3,-2,5],a8=[0,2,-3,2,-2,0,0],o8=[0,0,3,0,5,3,1,0],s8=[[0,3,7,10],[-4,0,3,7],[-7,-4,0,3],[-5,-2,2,5]],c8=[0,7,12,14,16,12,19,16,14,9,11,7,12,7,12,19],l8=e=>2**(e/12),u8=class{m;parts;fader;next=0;step=0;station=0;timer=0;constructor(e){this.m=e,this.fader=ib(e.music,0);let t=ib(this.fader),n=e.c.createDelay(.5);t.channelCountMode=`explicit`,t.channelCount=2,n.delayTime.value=.231,t.connect(n),n.connect(ab(ib(this.fader,.16),`lowpass`,3810,-2)),this.parts=new sb(e,t,6)}tune(e,t=!0){if(this.station===e)return;let n=this.m.c.currentTime;this.station=e,this.step=0,this.next=n+(t?.147:.038);let r=this.fader.gain;r.cancelScheduledValues(n),r.setTargetAtTime(0,n,.006),this.parts.stop(n+.036),t&&this.parts.play(`static`,.12,1,0,n+.037,.109,.003,.02,this.m.music),e?(r.setTargetAtTime(1,this.next-.015,.035),this.tick(),!this.timer&&!(`startRendering`in this.m.c)&&(this.timer=window.setInterval(this.tick,95))):this.timer&&=(clearInterval(this.timer),0)}tick=()=>{let e=this.station,t=this.m.c.currentTime;if(!e||this.m.c.state!==`running`&&!(`startRendering`in this.m.c))return;let n=15/r8[e],r=e===2?0:e===4?.19:.071;for(this.next<t&&(this.next=t+.034);this.next<t+.39;){let t=this.step%16,i=this.step>>4;e>4?this.broadcast(e,t,i,this.next,n):this.music(e,t,i,this.next,n),this.next+=n*(t%2?1-r:1+r),this.step++}};broadcast(e,t,n,r,i){let a=this.parts;if(e===5){let e=n%12>=8;t||(a.play(`crowd`,n%12==11?.184:e?.096:.046,1.29,.15,r,i*16,.04,.17),a.play(`report`+(e?3+n%2:n%3),.363,e?1.1:.97,-.05,r,i*(e?16:13),.008,.04)),n%12==11&&t===9&&a.play(`whistle`,.05,1.03,-.3,r)}else if(n%24<2){if(t%2==0){let e=c8[n%2*8+(t>>1)];a.play(`keys`,.151,l8(e),.18,r,i*4),a.play(`synth`,.075,l8(e-12),-.13,r,i*1.63)}t%4==0&&a.play(`dum`,.146,1,0,r),(t===6||t===14)&&a.play(`riq`,.078,1,0,r)}else t||(a.play(`report`+n%3,.319,n%8<4?.92:1.22,0,r,i*14,.012,.062),n%4==3&&a.play(`keys`,.059,l8(n%8==3?4:0),.19,r))}music(e,t,n,r,i){let a=this.parts,o=n%48,s=Math.floor(n/48),c=o>>3,l=o<2,u=c===3,d=o>=44,f=c===2||c===4,p=n%4==3&&t>=12,m=n%4+(f||n%8>=4&&c===1?4:0),h=e===3?e8:e===4?t8:Eb,g=a8[e]+i8[s%4],_=n8[e][m],v=Number(_[t]),y=t%4==0,b=e===2||e===4?`kick`:`dum`,x=e===3?.58:e===4?.79:1;if((!u||n%8>=4)&&((e===2?t===0||t===3||t===6||t===8||t===(n%2?10:11):e===4?t===0||t===7||t===(n%2?9:10):t===0||t===(e===3?6:8))&&!d&&a.play(b,(e===2?.171:.219)*x,1,0,r),(e===1?t===2||t===6||t===12:e===3?t===4||t===10||t===12:t===4||t===12)&&!l&&a.play(e===2||e===4?`clap`:`tek`,.217*x,e===4?.79:1,.11,r),l||d||!p&&(e!==1||t!==3&&t!==10&&t!==15)||a.play(`tek`,(.07+t%2*.025)*x,1.07-t%2*.21,-.26,r),(t%2==1&&e===2||t%2==0&&e!==2&&e!==3||e===3&&t%4==2)&&!d&&a.play(`riq`,x*(y?.079:.061),.97+t%3*.072,-.36,r)),(t===0||t===8||e===2&&t===11)&&!d){let o=e===4?s8[n%4][0]:h[o8[n%8]];a.play(`bass`,e===2?.118:.105,l8(g+o+(t===8&&n%2==0?7:0)),0,r,i*(e===2?2.8:6.7),.01,.085)}if(e===4&&(t===0||t===10)){let e=s8[n%4];for(let n=1;n<4;n++)a.play(`keys`,.103,l8(g+e[n]),(n-2)*.32,r+.016*n,i*(t?4:9),.011,.19)}if(e===3&&t%4==0){let e=h[o8[n%8]];a.play(`qanun`,.166,l8(g+e+(t%8?7:0)),.37,r,i*4)}if(Number.isFinite(v)){let o=1;for(;_[t+o]===`-`;)o++;let s=n%4==2&&t===0,c=g+h[v]+(e===2&&f?12:0),p=u||l&&e===3?`qanun`:e===1?`reed`:e===2?`synth`:e===3?`strings`:`keys`;s&&a.play(`qanun`,.104,l8(c+1.5),.24,r,.058),d&&n%2!=0||a.play(p,e===3?.178:e===4?.166:e===2?.089:.109,l8(c),-.115,r+(s?.052:0),i*(o+(e===3?.48:e===4?1.43:-.11)),e===3?.045:.008,e===3?.14:.043),f&&y&&e!==4&&a.play(`qanun`,.083,l8(c+12),.31,r,i*2)}else _[t]===`.`&&t>=12&&e!==4&&n%2==1&&a.play(`qanun`,.092,l8(g+h[15-t]+(f?12:0)),.3,r,i*1.8)}},d8={cash:.139,pass:.105,door:.219,click:.083,no:.111,cannon:.39,good:.131,msg:.127,whistle:.086},f8=class{m;drive;radio;city;lastHit=-1;lastScrape=-1;lastBump=-1;lastVoice=-1;constructor(e){this.m=e,this.drive=new wb(e),this.city=new db(e),this.radio=new u8(e)}effect(e,t=0){let n=this.m,r=n.c.currentTime;if(e===`crash`){if(r-this.lastHit<.085)return;this.lastHit=r;let e=J((t||12)**2/225);n.impacts.play(`impact`+(e>.58?2:+(e>.14)),.211+.49*Math.sqrt(e),1.05-.16*e+.09*Math.random()),e>.23&&n.sfx.gain.value>0&&n.lower(.35,.47)}else if(e===`scrape`){if(r-this.lastScrape<.24)return;this.lastScrape=r,n.impacts.play(`scrape`,.102+.139*J(t/5),.79+Math.random()*.35,0,r,.26+J(t/6)*.23,.01,.053)}else if(e===`bump`){if(r-this.lastBump<.16)return;this.lastBump=r;let e=.13+.158*J(t/15);n.impacts.play(`bump`,e),n.impacts.play(`bump`,e*.67,.87,0,r+J(2.45/(t||8),.072,.39))}else n.effects.play(e,d8[e],e===`pass`?2**(Math.min(14,t)/12):1)}speak(e,t,n,r=0){let i=this.m,a=i.c.currentTime;if(a-this.lastVoice<.18)return;let o=n<.35?0:n>.69?2:1,s=J(e/155,.71,1.58),c=Math.min(2.1/s,J(t*.04,.39,1.87));i.voices.play(`talk`+(o+3*Math.floor(Math.random()*3)),o===0?.178:.154,s,r,a,c,.014,.075)&&(this.lastVoice=a,i.sfx.gain.value>0&&i.lower(c))}},p8=class{c;audio;playing=!1;paused=!1;selected=0;name=`taxiold`;bank=new Promise((e,t)=>{let n=new rb;n.onmessage=t=>{n.terminate(),e(t.data)},n.onerror=e=>{n.terminate(),t(e)}});s=1;a=1;music=.6;constructor(){document.addEventListener(`pointerup`,this.unlock,!0),document.addEventListener(`touchend`,this.unlock,!0),document.addEventListener(`keydown`,this.unlock,!0),document.addEventListener(`visibilitychange`,this.sync),window.addEventListener(`pageshow`,this.sync)}unlock=()=>{this.c&&this.c.state===`running`||this.start()};start(){if(!this.c){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.createBufferSource();n.buffer=t.createBuffer(1,1,t.sampleRate),n.connect(t.destination),n.start(),this.bank?.then(e=>{this.bank=void 0;let n=new cb(t,e);this.audio=new f8(n),this.setVol(this.s,this.music,this.a),this.enable(this.playing)})}this.sync()}sync=()=>{let e=this.c;e&&e.state!==`closed`&&(this.paused||document.hidden?e.state===`running`&&e.suspend().catch(()=>{}):e.state!==`running`&&e.resume().catch(()=>{}))};pause(e){this.paused=e,this.sync()}setVol(e,t,n=e){this.s=J(e),this.a=J(n),this.music=J(t);let r=this.audio?.m;if(!r)return;let i=r.c.currentTime;ob(r.sfx.gain,this.s,i,.012),ob(r.music.gain,this.music,i,.012),ob(r.ambience.gain,this.playing?this.a:0,i,.012)}get station(){return this.selected}set station(e){this.selected=Tb[e]?e:0,this.playing&&this.audio?.radio.tune(this.selected)}enable(e){this.playing=e;let t=this.audio;if(!t)return;e||t.drive.my(0,!1);let n=t.m.c.currentTime;ob(t.m.street.gain,+!!e,n,.028),ob(t.m.ambience.gain,e?this.a:0,n,.028),t.radio.tune(e?this.selected:0,!1)}update(e,t,n){this.audio&&this.playing&&this.c?.state===`running`&&(this.audio.drive.update(e,t,n,this.name),this.audio.city.update(e))}car(e){this.name=e}horn(e,t,n,r){this.playing&&this.s&&this.audio?.drive.horn(e,t,n,r)}my(e,t){this.audio?.drive.my(e,t)}fx(e,t=0){!this.paused&&this.s&&this.audio?.effect(e,t)}speak(e,t,n=.59){this.s&&this.audio?.speak(e,t,n)}yell(e,t,n){this.playing&&this.s&&this.audio&&this.audio.speak(n,12,0,this.audio.drive.pan(e,t))}},m8={v:`ar`},Z=e=>m8.v===`ar`?e[0]:e[1]||e[0],h8=`٠١٢٣٤٥٦٧٨٩`,g8=e=>{if(m8.v!==`ar`)return String(e);let t=String(e).replace(/\d/g,e=>h8[+e]);return t[0]===`-`?`⁦−${t.slice(1)}⁩`:t},_8=e=>m8.v===`ar`?`${g8(Math.round(e))} ج`:`${Math.round(e)} EGP`,v8=e=>e<950?m8.v===`ar`?`${g8(Math.max(10,Math.round(e/10)*10))} م`:`${Math.max(10,Math.round(e/10)*10)} m`:m8.v===`ar`?`${g8((e/1e3).toFixed(1)).replace(`.`,`٫`)} كم`:`${(e/1e3).toFixed(1)} km`,y8=e=>{e=(e+24)%24;let t=Math.floor(e),n=Math.floor((e-t)*60);return`${g8(t%12||12)}:${g8(String(n).padStart(2,`0`))} ${m8.v===`ar`?t<12?`ص`:`م`:t<12?`am`:`pm`}`},b8=[{id:`emp`,n:[`أستاذ مدحت، موظف`,`Medhat, civil servant`],m:0,pay:.95,pat:.92,hag:.45,like:`fast`,voice:130,skin:`#b98a62`,hair:`#2c2622`,top:`#8fa3b0`,acc:`tie`,w:12,hail:[[`يا أسطى! عندي ميعاد وهتأخر`,`Boss! I have an appointment and I am late`],[`الله يكرمك بسرعة، المدير واقف على الباب`,`Quickly please, my manager is standing at the door`]],chat:[[`٢٣ سنة في المصلحة وعمري ما وصلت في ميعادي`,`23 years at the ministry and I have never once arrived on time`],[`لو الإشارة دي فتحت هصلي ركعتين شكر`,`If that light turns green I will pray two rakaat of thanks`],[`أنا بقول للمدير الطريق واقف، وهو ساكن في نفس الشارع`,`I tell my boss the road is blocked, and he lives on the same street`]]},{id:`stu`,n:[`سلمى، طالبة`,`Salma, student`],m:2,pay:.72,pat:1.2,hag:.7,like:`music`,voice:245,skin:`#c99872`,hair:`#3b5f7a`,top:`#d9a441`,acc:`hijab`,w:12,hail:[[`ممكن بسعر الطلبة؟ والنبي`,`Student price? Please?`],[`عندي امتحان ومذاكرتش، خد الطريق الطويل عادي`,`I have an exam and I did not study, take the long way, honestly`]],chat:[[`الدكتور بياخد الغياب بعد خمس دقايق، بس هو نفسه بييجي بعد ساعة`,`The professor takes attendance after five minutes, but he shows up an hour late`],[`علّي الأغنية دي!`,`Turn this song up!`],[`أنا بذاكر في التاكسي أحسن من البيت`,`I study better in a taxi than at home`]]},{id:`hag`,n:[`الحاجة نفيسة`,`Hagga Nafisa`],m:2,pay:.8,pat:1.35,hag:.9,like:`smooth`,voice:190,skin:`#b88660`,hair:`#26262a`,top:`#26262a`,acc:`hijab`,w:11,hail:[[`يا ابني خدني معاك، رجلي مش شايلاني`,`Take me with you, son, my legs will not carry me`],[`معايا كيسين طماطم، براحة عليهم`,`I have two bags of tomatoes, go easy on them`]],chat:[[`على مهلك يا ضنايا، الدنيا ما بتجريش`,`Slowly, dear, the world is not running away`],[`متجوز؟ عندي بنت أختي مهندسة`,`Are you married? My niece is an engineer`],[`زمان المشوار ده كان بربع جنيه`,`This ride used to cost a quarter of a pound`],[`خد قرصة لسه طالعة من الفرن`,`Have a pastry, fresh from the oven`]]},{id:`tour`,n:[`مارك، سائح`,`Mark, tourist`],m:0,pay:1.9,pat:1.1,hag:.15,like:`thread`,voice:150,skin:`#e2b48f`,hair:`#b98a4a`,top:`#3f8a83`,acc:`hat`,w:7,hail:[[`هالو! تاكسي! كم؟`,`Hello! Taxi! How much?`],[`شوكران! أنا عايز يشوف القاهرة`,`Shukran! I want to see the real Cairo`]],chat:[[`هو الخط الأبيض ده معناه إيه؟`,`What do these white lines on the road mean?`],[`في بلدنا ده اسمه حادثة، هنا اسمه ركنة`,`Back home we call that an accident. Here it is parking`],[`واو! عدّينا من هنا إزاي؟`,`Wow! How did we fit through there?`]]},{id:`groom`,n:[`كريم، عريس`,`Karim, groom`],m:0,pay:2.1,pat:.78,hag:.2,like:`fast`,voice:140,skin:`#b07f58`,hair:`#17130f`,top:`#16181c`,acc:`tie`,w:5,hail:[[`أنا العريس! القاعة مليانة وأنا لسه هنا!`,`I am the groom! The hall is full and I am still here!`],[`الحقني يا أسطى، حماتي بتعد الدقايق`,`Save me, boss, my mother-in-law is counting the minutes`]],chat:[[`البدلة مأجورة لحد نص الليل`,`The suit is rented until midnight`],[`لو وصلت متأخر هتتجوز حد تاني`,`If I arrive late she will marry someone else`],[`انت معزوم، بس وصلني الأول`,`You are invited, just get me there first`]]},{id:`biz`,n:[`مدام شيرين، التجمع`,`Madame Sherine, Tagamo3`],m:2,pay:1.55,pat:.95,hag:.25,like:`cool`,voice:215,skin:`#d3a37c`,hair:`#6b3f22`,top:`#c9b7a4`,acc:`glasses`,w:8,hail:[[`في تكييف؟ أصل عربيتي في التوكيل`,`Is there AC? My car is at the dealership`],[`مش متعودة أركب تاكسي، بس يلا`,`I do not usually take taxis, but fine`]],chat:[[`التكييف ده شغال ولا بيهزر؟`,`Is that AC working or is it joking?`],[`إحنا في الكمباوند معندناش زحمة، عندنا بوابات`,`We have no traffic in the compound, we have gates`],[`لاتيه بمية وعشرين جنيه، ومعجبنيش`,`A latte for 120 pounds, and I did not even like it`]]},{id:`mah`,n:[`حمو طيارة، نجم مهرجانات`,`Hamo Tayara, mahraganat star`],m:0,pay:1.3,pat:1.1,hag:.35,like:`thread`,voice:165,skin:`#a87850`,hair:`#d8c23a`,top:`#d63a6a`,acc:`curly`,w:8,hail:[[`يا زميلي! عندي فرح في الشارع اللي ورا`,`My guy! I have a street wedding to play`],[`طير بينا يا برنس، الجمهور مستني`,`Fly, prince, the crowd is waiting`]],chat:[[`أهو كده! سلّكها!`,`That is it! Thread it!`],[`هعملك مهرجان باسمك: أسطى الزحمة`,`I will write you a track: King of the Jam`],[`السماعات دي عايزة تتغير يا صاحبي`,`These speakers need replacing, my friend`]]},{id:`preg`,n:[`حالة ولادة!`,`Baby on the way!`],m:2,pay:2.3,pat:.74,hag:0,like:`fast`,voice:230,skin:`#c08e68`,hair:`#7a3550`,top:`#b56a83`,acc:`hijab`,w:3,hail:[[`على المستشفى بسرعة! بتولد!`,`To the hospital, now! The baby is coming!`]],chat:[[`خد أي طريق! أي طريق!`,`Take any road! Any road!`],[`لو ولد هسميه على اسمك`,`If it is a boy I am naming him after you`],[`ازمر! ازمر!`,`Honk! Honk!`]]},{id:`old`,n:[`عم صلاح، على المعاش`,`Uncle Salah, retired`],m:1,pay:.85,pat:1.5,hag:.6,like:`smooth`,voice:105,skin:`#a97a54`,hair:`#d8d5cd`,top:`#8d9a8a`,acc:`turban`,w:9,hail:[[`على مهلك، ورايا العمر كله`,`Take your time, I have my whole life behind me`],[`وصّلني القهوة، الدومينو مستنية`,`Take me to the ahwa, the dominoes are waiting`]],chat:[[`أنا سوقت تاكسي أربعين سنة، والزحمة هي هي`,`I drove a taxi for forty years. Same traffic`],[`السواق الشاطر يسمع الشارع قبل ما يشوفه`,`A good driver hears the street before he sees it`],[`الكلاكس ده لغة، مش صوت`,`The horn is a language, not a noise`]]},{id:`eng`,n:[`نهى، مهندسة`,`Noha, engineer`],m:2,pay:1.1,pat:1,hag:.4,like:`smooth`,voice:225,skin:`#c4946c`,hair:`#1c1714`,top:`#3c6e71`,acc:`glasses`,w:11,hail:[[`الأبلكيشن قالي ٤٠ دقيقة انتظار، انت أحسن`,`The app said a 40-minute wait. You are better`],[`الموقع مستنيني، والخرسانة مش بتستنى`,`The site is waiting, and concrete does not wait`]],chat:[[`الطريق ده متصمم لألف عربية، وفيه خمس آلاف`,`This road was designed for a thousand cars. It has five thousand`],[`لو كل واحد ساب مسافة، الزحمة دي تفك في دقيقة`,`If everyone left a gap this jam would clear in a minute`],[`المطب ده مش في الرسومات`,`That speed bump is not on the drawings`]]}],x8={board:[[`يلا بينا يا أسطى`,`Let us go, boss`],[`توكل على الله`,`Off we go, God willing`],[`ربنا يسهل الطريق`,`May the road be easy`]],yes:[[`ماشي، ماشي، بس يلا`,`Fine, fine, just go`],[`غالي بس هركب`,`Expensive, but I am getting in`],[`حاضر يا سيدي`,`As you wish, sir`]],no:[[`لا يا عم، ده كتير`,`No way, that is too much`],[`ليه هو أنا مسافر؟`,`Why, am I travelling abroad?`],[`آخري اللي قلته`,`What I said is my limit`]],gone:[[`خلاص، هاخد المترو`,`Forget it, I will take the metro`],[`روح يا عم، ربنا معاك`,`Go on, God be with you`]],jam:[[`هو في إيه قدام؟`,`What is going on up there?`],[`يا دي الزحمة`,`Oh, this traffic`],[`ما تخش يمين يا أسطى`,`Why not turn right, boss?`],[`أكيد في حد عمل حادثة`,`Someone must have crashed`],[`إحنا واقفين من ساعة`,`We have been sitting here for an hour`],[`العسكري ده نايم؟`,`Is that traffic cop asleep?`]],thread:[[`يا حلاوة! عدّينا بالشعرة`,`Beautiful! We cleared it by a hair`],[`الله عليك يا فنان`,`God bless you, artist`],[`دي مش سواقة، دي جراحة`,`That is not driving, that is surgery`],[`إزاي؟! إزاي؟!`,`How?! How?!`],[`سلكت يا معلم`,`Threaded it, master`]],scrape:[[`حاسب! حاسب!`,`Careful! Careful!`],[`إيه ده؟ خبطنا!`,`What was that? We hit something!`],[`يا ساتر يا رب`,`Lord protect us`],[`ده صوت فلوس`,`That was the sound of money`]],crash:[[`وقّف! قلبي وقف!`,`Stop! My heart stopped!`],[`انت معاك رخصة؟`,`Do you even have a licence?`]],horn:[[`كفاية كلاكسات، دماغي`,`Enough honking, my head`],[`الكلاكس مش هيفتح الطريق`,`The horn will not open the road`]],fast:[[`براحة شوية!`,`Slow down a little!`],[`إحنا مش في فورميلا`,`This is not Formula One`]],open:[[`أهو كده، الطريق فتح`,`There we go, the road opened up`],[`سبحان الله، شارع فاضي`,`Glory be, an empty street`]],late:[[`خلاص اتأخرت`,`That is it, I am late`],[`لو مشيت كنت وصلت`,`I would have arrived sooner on foot`],[`الوقت بيجري وإحنا واقفين`,`Time is running and we are not`]],hot:[[`الجو نار، مفيش تكييف؟`,`It is an oven in here. No AC?`],[`أنا بسيح`,`I am melting`]],good:[[`تسلم إيدك يا أسطى`,`Bless your hands, boss`],[`أحسن سواق في القاهرة`,`Best driver in Cairo`],[`خد دول علشانك`,`Here, a little extra for you`]],ok:[[`شكراً`,`Thanks`],[`وصلنا الحمد لله`,`We arrived, thank God`]],bad:[[`مش راكب معاك تاني`,`Never riding with you again`],[`حرام عليك أعصابي`,`You destroyed my nerves`]],quit:[[`نزّلني هنا! همشي أحسن`,`Let me out here! I will walk`],[`خلاص خلاص، نزّلني`,`Enough, enough, let me out`]],yell:[[`حاسب يا أعمى!`,`Watch it!`],[`فتّح يا أسطى!`,`Open your eyes, boss!`],[`إيه ده يا عم!`,`What the hell, man!`],[`مش شايف؟!`,`Can you not see?!`]],hit:[[`العربية! ده لسه دهان جديد`,`My car! That was new paint`],[`انزلي هنا!`,`Get out here!`],[`معلش معلش، جت سليمة`,`Never mind, no harm done`],[`مين هيدفع ده؟`,`Who is paying for this?`]],far:[[`المشوار ده آخر الدنيا، بس بدفع كويس`,`It is the end of the earth, but I pay well`],[`محدش راضي يروح هناك، انت أملي`,`Nobody will go there. You are my last hope`]]},S8=[{id:`sat`,n:[`السبت: أول وردية`,`Saturday: first shift`],sub:[`يوم عادي. اتعلم الزحمة قبل ما تتعلمك`,`An ordinary day. Learn the jam before it learns you`],start:14,rent:70,pay:1,density:.82,zone:`downtown`,icon:`🚕`,beats:[{h:15,m:[`ساعة الذروة بدأت. الشوارع الجانبية صاحبتك`,`Rush hour is starting. Side streets are your friends`]}]},{id:`sun`,n:[`الأحد: المدارس`,`Sunday: school run`],sub:[`كل باص مدرسة هيقف في نص الشارع`,`Every school bus will stop mid-street`],start:13,rent:100,pay:1.05,density:1.02,zone:`nasr`,icon:`🎒`,beats:[{h:14,m:[`المدارس خرجت! مدينة نصر وقفت`,`Schools are out! Nasr City has stopped`],do:`surge`},{h:16.5,m:[`العيال روّحت. خد نفسك`,`The kids are home. Breathe`],do:`calm`}]},{id:`mon`,n:[`الاثنين: مطرة`,`Monday: rain`],sub:[`نقطتين ميّه والقاهرة بتغرق. الأجرة أغلى والفرامل أضعف`,`Two drops and Cairo floods. Fares up, brakes down`],start:14,rent:125,pay:1.35,density:1.08,rain:1,zone:`mohandessin`,icon:`🌧️`,beats:[{h:17,m:[`المطرة بتزيد. سيب مسافة`,`The rain is getting heavier. Leave a gap`]}]},{id:`tue`,n:[`الثلاثاء: ماتش القمة`,`Tuesday: the derby`],sub:[`قبل الماتش زحمة، وقت الماتش فاضي، وبعده جنان`,`Jammed before kick-off, empty during, madness after`],start:15,rent:145,pay:1.15,density:1.1,zone:`abbasseya`,icon:`⚽`,beats:[{h:16,m:[`الجماهير رايحة الاستاد`,`The fans are heading to the stadium`],do:`surge`},{h:19,m:[`صفارة البداية! الشوارع فضيت`,`Kick-off! The streets are empty`],do:`empty`},{h:20.8,m:[`خلص الماتش! كلاكسات للصبح`,`Full time! Horns until morning`],do:`surge`}]},{id:`wed`,n:[`الأربعاء: خماسين`,`Wednesday: khamaseen`],sub:[`تراب في كل حتة. سوق بالإحساس`,`Dust everywhere. Drive by feel`],start:13,rent:165,pay:1.3,density:.95,dust:1,zone:`giza`,icon:`🌪️`,beats:[{h:15.5,m:[`العاصفة تقيلة. افتح النور`,`The storm is heavy. Lights on`]}]},{id:`thu`,n:[`الخميس: ليلة الأفراح`,`Thursday: wedding night`],sub:[`كل عرسان مصر على كوبري واحد`,`Every couple in Egypt on one bridge`],start:16,rent:185,pay:1.25,density:1.18,zone:`zamalek`,icon:`💍`,beats:[{h:18.5,m:[`الزفّات نزلت. كل العرايس على النيل`,`The wedding parades are out. Every bride is on the Nile`],do:`surge`}]},{id:`fri`,n:[`رمضان: قبل المغرب بساعة`,`Ramadan: an hour to sunset`],sub:[`المدينة كلها بتجري على الفطار. بعد المدفع… الشارع كله ليك`,`The whole city is racing home. After the cannon, the streets are yours`],start:15.6,rent:210,pay:1.6,density:1.3,zone:`ramses`,icon:`🌙`,beats:[{h:16.6,m:[`ربع ساعة على المغرب! الكل بيجري`,`Nearly sunset! Everyone is racing`],do:`surge`},{h:17.75,m:[`مدفع الإفطار… اضرب! القاهرة فضيت`,`The iftar cannon… fire! Cairo is empty`],do:`iftar`},{h:19.6,m:[`رمضان كريم. الشوارع صحيت تاني`,`Ramadan kareem. The streets are waking up again`],do:`night`}]}],C8=[{id:`gada`,t:`taxiold`,n:[`الجدعة ٧٤`,`El Gada3a 74`],d:[`قديمة، ضيقة، وبتعدي من أي حتة`,`Old, narrow, fits anywhere`],price:0,accel:5,vmax:27,turn:1.08,grip:.95,tough:1.1,seats:1,cool:.85},{id:`beda`,t:`taxi`,n:[`البيضا`,`El Beida`],d:[`التاكسي الأبيض. تكييف وأجرة أعلى`,`The white taxi. AC and better fares`],price:2400,accel:6,vmax:32,turn:1,grip:1.05,tough:1,seats:1.12,cool:1.15},{id:`tok`,t:`tuktuk`,n:[`التوكتوك`,`The Toktok`],d:[`بيعدي من خرم الإبرة، بس بطيء`,`Threads a needle, but slow`],price:1500,accel:5.2,vmax:17,turn:1.35,grip:.9,tough:.6,seats:.8,cool:1.3},{id:`mic`,t:`micro`,n:[`الميكروباص`,`The Microbus`],d:[`محدش بيقف قصاده. شحنة ركاب بأجرة مضاعفة`,`Nobody stands in its way. A full load pays double`],price:4200,accel:5.2,vmax:30,turn:.95,grip:.95,tough:1.8,seats:1.9,cool:.9},{id:`bas`,t:`suv`,n:[`الباشا`,`El Basha`],d:[`زباين التجمع بيحبوها`,`Tagamo3 customers love it`],price:6800,accel:7.2,vmax:38,turn:.96,grip:1.15,tough:1.4,seats:1.55,cool:1.4}],w8=[{id:`cool`,n:[`ردياتير`,`Radiator`],d:[`الموتور يستحمل الزحمة والتكييف`,`The engine survives jams with the AC on`],price:[250,600,1200],icon:`🌡️`},{id:`tyre`,n:[`كاوتش وفرامل`,`Tyres and brakes`],d:[`يمسك في المطرة ويلف أسرع`,`Grips in the rain and turns quicker`],price:[300,700,1400],icon:`🛞`},{id:`eng`,n:[`عمرة موتور`,`Engine rebuild`],d:[`ينطلق أسرع لما الطريق يفتح`,`Pulls away harder when a gap opens`],price:[350,800,1600],icon:`⚙️`},{id:`horn`,n:[`كلاكس بحري`,`Ship horn`],d:[`ناس أكتر توسّعلك`,`More drivers let you in`],price:[200,500,1e3],icon:`📯`},{id:`bump`,n:[`إكصدام حديد`,`Steel bumper`],d:[`الخبطة ما توقفكش بسهولة`,`Hits slow you down less`],price:[250,550,1100],icon:`🛡️`},{id:`map`,n:[`تطبيق الزحمة`,`Traffic app`],d:[`يرسملك أسرع طريق مش أقصر طريق`,`Shows the fastest route, not the shortest`],price:[450],icon:`📱`}],T8=[[`ما تبصليش كده`,`Do not look at me like that`],[`سيبها على الله`,`Leave it to God`],[`يا رايح كتّر من الفضايح`,`Go on, make a scene`],[`بحبك يا زحمة`,`I love you, traffic`],[`الصبر مفتاح الكوبري`,`Patience is the key to the bridge`],[`متزمرش، أنا زهقان زيك`,`Do not honk, I am bored too`],[`سواق ومزاجي عالي`,`Driver in a fine mood`],[`رضا الوالدين`,`My parents’ blessing`]],E8=[[0,[`سواق جديد`,`New driver`]],[400,[`أسطى`,`Osta`]],[1200,[`أسطى قديم`,`Seasoned osta`]],[2800,[`معلم الشارع`,`Master of the street`]],[6e3,[`حافظ البلد`,`Knows every alley`]],[12e3,[`ملك الزحمة`,`King of the jam`]]],ex=[[`كلاكس قصير: اللي جنبك يوسّعلك. كلاكس طويل: الزبون يزهق`,`Short honk: people let you in. Long honk: your passenger gets annoyed`],[`قرّب من العربيات من غير ما تلمس، كل تسليكة بفلوس`,`Pass close without touching. Every tasleeka pays`],[`الأحمر على الخريطة يعني زحمة. لف من الشارع الجانبي`,`Red on the map means jammed. Go around by a side street`],[`لو الموتور سخن، اقفل التكييف وامشي`,`If the engine overheats, turn the AC off and keep moving`],[`الميكروباص مش هيوسّعلك. ماتحاولش`,`Microbuses will not let you in. Do not try`],[`قول «زوّد» لو الطريق أحمر، الزبون عارف`,`Ask for more if the route is red. The passenger knows`]],tx=class{G;route=null;rt=0;plan=0;best={steer:0,dir:1};mark=[0,0,0];still=0;tgt=null;rescues=0;constructor(e){this.G=e}drive(e){let t=this.G,n=t.pl,r=t.inp.ctl;if(r.steer=r.gas=r.brake=0,r.hand=!1,t.inp.horn=!1,t.offer)return t.answer(t.offer.asked<1&&Math.random()<.5?`more`:`yes`),r;let i=0,a=0,o;if(t.ride)o=t.ride.route,i=t.ride.tx,a=t.ride.tz;else{if(this.rt-=e,this.rt<=0||!this.tgt||!t.hails.includes(this.tgt)){this.rt=1.5;let e=1e9;this.route=null,this.tgt=null;for(let r of t.hails){if(r.cool>0)continue;let i=t.g.route(n.x,n.z,n.y,r.p.x,r.p.z,t.tr.cost(!0),n.hx,n.hz);i&&i.eta<e&&(e=i.eta,this.route=i,this.tgt=r)}}if(!(o=this.route)||!this.tgt)return r.gas=+(n.v<3),r;i=this.tgt.p.x,a=this.tgt.p.z}let s=Math.hypot(i-n.x,a-n.z);if(s<(t.ride?9:7.8)&&!t.ride?.far)return r.brake=+(n.v>.4),r;if(!o)return r;this.plan-=e,this.plan<=0&&(this.plan=.12,this.think(o.pts,s)),this.still=Math.abs(n.v)<.4?this.still+e:Math.max(0,this.still-e*2);let{steer:c,dir:l}=this.best;if(r.steer=c,l>0){let e=Math.min(15,Math.sqrt(s*5));n.v<e*(1-.45*Math.abs(c))?r.gas=1:n.v>e+1.5&&(r.brake=1)}else l<0?r.brake=1:(r.brake=+(n.v>.3),t.inp.horn=Math.random()<.4);return t.time-this.mark[2]>25&&(Math.hypot(n.x-this.mark[0],n.z-this.mark[1])<5&&(t.rescue(),this.rescues++),this.mark=[n.x,n.z,t.time]),r}think(e,t){let n=this.G,r=n.pl,i=[];n.tr.around(r.x,r.z,26,e=>{e.kind!==1&&Math.abs(e.y-r.y)<2&&!i.includes(e)&&i.push(e)});let a=[0];for(let t=3;t<Math.min(e.length,240);t+=3)a.push(a[a.length-1]+Math.hypot(e[t]-e[t-3],e[t+2]-e[t-1]));let o=(t,n)=>{let r=1e9,i=0;for(let o=0;o<a.length-1;o++){let s=e[o*3],c=e[o*3+2],l=e[o*3+3]-s,u=e[o*3+5]-c,d=Math.max(0,Math.min(1,((t-s)*l+(n-c)*u)/(l*l+u*u||1))),f=Math.hypot(t-s-l*d,n-c-u*d);f<r-.01&&(r=f,i=a[o]+d*(a[o+1]-a[o]))}return[i,r]},[s]=o(r.x,r.z),c=-1e9;for(let l of[1,0,-1])for(let u of l?[-1,-.6,-.3,-.12,0,.12,.3,.6,1]:[0]){let d=r.x,f=r.z,p=r.h,m=r.v,h=0,g=r.steer,_=l>0?1.8:1.4,v=_;for(let e=.15;e<=_;e+=.15){g+=Math.max(-.8,Math.min(.8,u-g)),m=l>0?Math.min(m+6*.15,13*(1-.45*Math.abs(u)),3+Math.sqrt(t)*2.2):l<0?Math.max(m-6*.15,-5):Math.max(0,m-1.5);let n=g*sv(.66,.085,cv(0,30,Math.abs(m)))*r.st.turn;p+=m*Math.tan(n)/(r.st.hl*1.28)*.15,d+=Math.cos(p)*m*.15,f+=Math.sin(p)*m*.15;let a=Math.cos(p),o=Math.sin(p),s=!1;for(let t of i){let n=t.x+t.hx*t.v*e,i=t.z+t.hz*t.v*e,c=n-d,l=i-f;if(c*c+l*l>50)continue;let u=!1;for(let[e,n]of[[a,o],[-o,a],[t.hx,t.hz],[-t.hz,t.hx]]){let i=(r.hl+.1)*Math.abs(a*e+o*n)+(r.hw+.1)*Math.abs(-o*e+a*n),s=t.hl*Math.abs(t.hx*e+t.hz*n)+t.hw*Math.abs(-t.hz*e+t.hx*n);if(Math.abs(c*e+l*n)>i+s){u=!0;break}}if(!u){s=!0;break}}if(s){v=e;break}}let[y,b]=o(d,f),x=n.g.surface(d,f,r.y).on;h=(y-s)*(l<0?.6:1)-Math.max(0,b-4)*.9-(x?0:4)-(v<_?(_-v)*9+2:0)-Math.abs(u)*.3-(l<0?1.5:0);let S=Math.max(0,Math.min(a.length-2,a.findIndex(e=>e>y+3))),C=Math.atan2(e[S*3+5]-e[S*3+2],e[S*3+3]-e[S*3]);h+=Math.cos(C-p)*2.2,this.still>2&&(h+=Math.random()*this.still*.8-(l?0:this.still)),u===this.best.steer&&l===this.best.dir&&(h+=.35),h>c&&(c=h,this.best={steer:u,dir:l})}}},nx={low:{view:300,shadow:512,geo:0,trees:220,peds:22,cars:56,carR:105,pr:1.65,bloom:!1,aniso:1},medium:{view:430,shadow:1024,geo:1,trees:280,peds:38,cars:100,carR:140,pr:1.8,bloom:!1,aniso:4},high:{view:640,shadow:1280,geo:2,trees:700,peds:66,cars:150,carR:185,pr:2,bloom:!0,aniso:8},ultra:{view:940,shadow:2048,geo:2,trees:2800,peds:100,cars:200,carR:240,pr:2,bloom:!0,aniso:16}},rx=new B,ix={x:0,z:0,y:0,hx:0,hz:0},ax=class{r;city;mg;q;inp;scene=new vi;cam;sky;post;contacts=new a6(this.scene);world;lm;g;tr;pl;peds;cars;snd=new p8;ui;state=`menu`;sh=null;hails=[];ride=null;offer=null;offerT=0;heat=0;fuel=1;ac=!1;combo=0;comboT=0;body=new li;hour=16.6;rain=0;dust=0;time=0;street=null;zone;camMode=X.cam;cy=0;chase=new d6;resetCam=!0;hornT=0;lastHorn=9;rt=0;ht=0;ribbon;marker;officers=new Map;red=new Map;spin=0;steam=0;stuck=0;lights;lt=0;ghosts=[];gt=0;rainM;shake=0;bot=!1;yells=[];wrong=0;hint=0;auto;miss=0;dry=0;fov=62;loadT=0;menuCam=0;wasOn=!0;lateSaid=!1;exact=null;iftar=0;fx;solids=[];constructor(e,t,n,r,i){this.r=e,this.city=t,this.mg=n,this.q=r,this.inp=i,this.cam=new pd(62,innerWidth/innerHeight,.35,15e3),this.sky=new eb(this.scene,r.shadow),this.post=new r6(e,r.bloom,r.geo>0),this.lm=new gy(this.scene,r.geo?1:.8),this.world=new ay(this.scene,t.zones,t.tiles,r,this.lm.avoid()),this.sky.bindTrees(this.world.treeM),this.g=new Ey(t.zones,t.tiles),this.tr=new r3(this.g,t.zones,r.cars,r.carR),this.pl=new f3(this.g,this.tr),this.pl.crash.fx=this.fx=new C3(this.scene,this.world,r.geo),this.peds=new _3(this.scene,this.g,this.tr,t.zones,r.peds,r.shadow>512),this.cars=new E3(this.scene,r.cars+160,r.geo>1?62:r.geo?42:26,r.shadow>512),this.scene.add(this.body),this.zone=t.zones[0],this.tr.onHonk=(e,t,n,r)=>{this.state!==`pause`&&this.snd.horn(e,t,n,r)},this.peds.onYell=e=>this.yell(e,pv(x8.yell));let a=new go;a.setAttribute(`position`,new Ta(new Float32Array(1200),3).setUsage(vt)),a.setAttribute(`uv`,new Ta(new Float32Array(800),2).setUsage(vt));let o=[];for(let e=0;e<199;e++)o.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);a.setIndex(o),this.ribbon=new Cs(a,new nu({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:q.uTime},vertexShader:`varying vec2 v;varying float d;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v;varying float d;uniform float uTime;void main(){float a=abs(v.x-.5)*2.;float c=fract(v.y/5.5-uTime*1.1+a*.28);float s=smoothstep(.0,.06,c)*smoothstep(.42,.36,c);float e=smoothstep(1.,.82,a);gl_FragColor=vec4(mix(vec3(.18,.5,.98),vec3(.86,.95,1.),s),(.4+.45*s)*e*smoothstep(135.,60.,d)*smoothstep(2.,7.,d));}`})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=2,this.scene.add(this.ribbon),this.marker=new Cs(new pl(7,7,9,28,1,!0).translate(0,4.5,0),new nu({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:q.uTime},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float uTime;void main(){float a=pow(1.-v.y,2.2)*(.55+.25*sin(uTime*4.));gl_FragColor=vec4(.2,.9,.45,a);}`})),this.marker.visible=!1,this.marker.renderOrder=3,this.scene.add(this.marker);let s=new pl(.07,.09,3.6,5).translate(0,1.8,0);new fl(.34,.9,.3).translate(0,3.8,0).toNonIndexed(),this.lights=[new sc(s,new iu({color:3356216}),48),new sc(new bl(.24,8,6),new as({color:0xffffff}),48)];for(let e of this.lights)e.count=0,e.frustumCulled=!1,this.scene.add(e);let c=new Float32Array(9e3),l=dv(4);for(let e=0;e<1500;e++){let t=l()*40-20,n=l()*22,r=l()*40-20;c.set([t,n,r,t,n,r],e*6)}let u=new go;u.setAttribute(`position`,new Ta(c,3)),this.rainM=new Ec(u,new nu({transparent:!0,depthWrite:!1,uniforms:{uTime:q.uTime,uC:{value:new B},uR:q.uWet},vertexShader:`uniform float uTime;uniform vec3 uC;varying float a;
          void main(){
            vec3 p=position;
            p.y=mod(p.y-uTime*16.,22.)-8.;
            p.xz=mod(p.xz-uC.xz+vec2(20.+uTime*2.1,20.),40.)-20.;
            float t=float(gl_VertexID & 1);
            a=(1.-.69*t)*smoothstep(1.6,6.,length(p))*(1.-smoothstep(14.,22.,length(p)));
            p+=uC+vec3(-.044,.34,0.)*t;
            gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
          }`,fragmentShader:`uniform float uR;varying float a;void main(){gl_FragColor=vec4(.67,.75,.87,.33*uR*a);}`})),this.rainM.frustumCulled=!1,this.rainM.visible=!1,this.rainM.renderOrder=5,this.scene.add(this.rainM),this.setCar()}get car(){return C8.find(e=>e.id===X.car)||C8[0]}up(e){return X.upg[e]||0}setCar(){let e=this.car,t=e.t,n=c1[t];this.snd.car(t),this.body.traverse(e=>{e.isMesh&&(e instanceof sc&&e.dispose(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),this.body.clear();let r=tv(!0),i=h2(t);this.cars.player(i,void 0,0,0);let a=(e=>{e.setAttribute(`iCol`,new Es(new Float32Array(g2[t][0]),3)),e.setAttribute(`iSt`,new Es(new Float32Array([0,0,1,1]),4));let n=new sc(e,r,1);return n.setMatrixAt(0,new or),n.castShadow=this.q.shadow>512,n.receiveShadow=!0,n.frustumCulled=!1,n})(i);a.name=`shell`,this.body.add(a);let o=_2[t];if(o){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.font=`64px Rakkas`,t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.lineWidth=9,t.strokeStyle=`#7c1f10`,t.strokeText(Z(T8[X.sticker%T8.length]),256,66,490),t.fillStyle=`#ffd34d`,t.fillText(Z(T8[X.sticker%T8.length]),256,66,490);let n=new cl(e);n.colorSpace=mt;let[r,i,a,s,c]=o,l=e=>[sv(r,a,e)-.035,sv(i,s,e)+.02],[u,d]=l(.12),[f,p]=l(.8),m=new go;m.setAttribute(`position`,new U([u,d,-c,u,d,c,f,p,c,f,p,-c],3)),m.setAttribute(`uv`,new U([0,0,1,0,1,1,0,1],2)),m.setIndex([0,1,2,0,2,3]),this.body.add(new Cs(m,new as({map:n,transparent:!0,side:2,fog:!1})))}let s=this.pl.st;this.pl.model=t,s.accel=e.accel*(1+this.up(`eng`)*.13),s.vmax=e.vmax*(1+this.up(`eng`)*.04),s.turn=e.turn*(1+this.up(`tyre`)*.04),s.grip=e.grip*(1+this.up(`tyre`)*.12),s.tough=e.tough*(1+this.up(`bump`)*.35),s.hl=this.pl.hl=n[0]/2,s.hw=this.pl.hw=n[1]/2}vis=(e,t)=>{let n=e-this.cam.position.x,r=t-this.cam.position.z;return this.cam.getWorldDirection(rx),n*rx.x+r*rx.z>Math.hypot(n,r)*.55};async menuScene(){this.state=`menu`,this.clear();let e=this.lm.items.find(e=>e.l.id===`talaat`);this.hour=16.9,this.rain=this.dust=0,this.tr.mood={hour:16,density:1.15,speed:1,empty:0,rain:0,officer:!1},this.pl.place(e.x,e.z,-50,0),this.body.visible=!1,q.uSee.value=q.uHeadOn.value=0,await this.g.update(e.x,e.z),this.tr.reset(),this.warm(!0)}clear(){this.pl.crash.reset(),this.fx.reset(),this.snd.enable(!1),this.hails.forEach(e=>this.peds.remove(e.p)),this.hails=[],this.officers.forEach(e=>this.peds.remove(e)),this.officers.clear(),this.ride=null,this.offer=null,this.combo=0,this.heat=0,this.steam=0,this.marker.visible=!1,this.ribbon.visible=!1,this.peds.empty=0,this.yells=[],this.lateSaid=!1}warm(e=!1){this.tr.mood.hour=this.hour,this.tr.nt=0,this.tr.update(.016,this.pl,()=>!1),this.tr.fill(this.pl,()=>!1,!0);for(let e=0;e<90;e++)this.tr.update(.05,this.pl,()=>!0);this.peds.ps=this.peds.ps.filter(e=>e.keep),this.peds.update(.016,this.pl,()=>!1,!0),this.body.visible=!e}async start(e,t,n,r){this.state=`pause`,this.clear(),this.snd.start(),this.setCar();let i=this.city.zones.find(e=>e.id===n)||this.city.zones[0],[a,o]=this.exact||[i.x,i.z];await this.g.update(a,o);let s=this.g.nearest(a,o,NaN,500,e=>e.cls>=2&&e.cls<=4&&!e.br&&!e.link&&!e.rb&&e.len>45)||this.g.nearest(a,o,NaN,900,e=>!e.br&&e.len>25),c=J(s.s,12,s.e.len-12),l=this.tr.lanesOf(s.e);this.g.pose(s.e,c,1,this.tr.laneLat(s.e,l.n-1),ix),this.pl.place(ix.x,ix.z,ix.y,Math.atan2(ix.hz,ix.hx)),this.rain=t.rain&&e!==`free`?.7:0,this.dust=t.dust&&e!==`free`?.75:0,this.hour=r??t.start;let u=1+X.week*.35;this.sh={mode:e,day:t,rent:e===`free`?0:Math.round(t.rent*(e===`daily`?1:u)),cash:0,tips:0,fuelCost:0,repair:0,fines:0,trips:0,passes:0,bestCombo:0,h0:this.hour,hour:this.hour,over:!1,beat:0,style:0},this.tr.mood={hour:this.hour,day:t.id,weekend:t.id===`fri`,density:t.density,speed:1,empty:0,rain:this.rain,officer:!1},this.tr.reset(),this.fuel=1,this.ac=!1,this.world.update(this.pl.x,this.pl.z);let d=performance.now();for(;this.world.ready(this.pl.x,this.pl.z,170)<1&&performance.now()-d<15e3;)this.world.update(this.pl.x,this.pl.z),await new Promise(e=>setTimeout(e,40));this.warm(),this.cy=this.pl.h,this.resetCam=!0,this.state=`play`,this.zone=i,this.ht=0,this.hint=X.tut||e!==`shift`?99:0,this.snd.station=X.station,this.snd.enable(!0),this.hint>1&&this.ui.news(t.sub,!0)}finish(){let e=this.sh;if(!e)return;this.state=`end`,this.ui.offer(null),this.ui.ride(null),this.snd.my(0,!1);let t=Math.round(e.cash+e.tips-e.fines-e.fuelCost-e.rent),n=t>=0||e.mode===`free`;if(X.money=Math.max(0,X.money+t),X.passes+=e.passes,X.trips+=e.trips,X.combo=Math.max(X.combo,e.bestCombo),X.xp+=Math.max(0,Math.round((e.cash+e.tips)*.8+e.passes*2)),e.mode===`shift`&&n&&(X.best=Math.max(X.best,t),X.day++,X.day>=S8.length&&(X.day=0,X.week++)),e.mode===`daily`){let e=ox();X.daily={[e]:Math.max(X.daily[e]??-9999,t)}}X.tut=!0,s6(),this.ui.end(),n?this.snd.fx(`good`):this.snd.fx(`no`)}spot(){let e=this.pl,t=this.hint<3,n=1+Math.max(0,this.miss-3,this.dry-6)*.2,r=Math.min(t?110*n:1e9,this.q.carR+40);this.miss++;let i=this.tr.near.filter(t=>!t.br&&!t.link&&!t.rb&&t.cls>=2&&t.len>14&&Math.hypot(t.mx-e.x,t.mz-e.z)<r+t.len/2),a=0;for(let o=0;o<40&&a<5;o++){let o=pv(i);if(!o)return null;let s=o.one||Math.random()<.5?1:-1,c=6+Math.random()*(o.len-12);this.g.pose(o,c,s,o.w/2+.75,ix);let{x:l,z:u,hx:d,hz:f}=ix,p=l-e.x,m=u-e.z,h=Math.hypot(p,m);if(h<28||h>r||p*e.hx+m*e.hz<-10&&Math.random()<.85/n||h<50&&!t&&this.vis(l,u)||this.hails.some(e=>Math.hypot(e.p.x-l,e.p.z-u)<45))continue;a++;let g=this.g.route(e.x,e.z,e.y,l,u,()=>.1,e.hx,e.hz);if(!(this.miss<25&&(!g||g.len>(t?170:160+h*1.4)*n)))return this.miss=0,{e:o,s:c,x:l,z:u,h:Math.atan2(-d,f)}}return null}dest(e,t,n,r){if(r){let n=this.sh?.mode===`free`,r=pv(this.city.zones.filter(r=>{let i=Math.hypot(r.x-e,r.z-t);return n?i>3200&&i<42e3:i>1500&&i<2900}));if(r)return{n:[r.ar,r.en],x:r.x,z:r.z}}let i=this.hint<5?150:160,a=this.hint<5?520:820,o=(n,r)=>{let o=Math.hypot(n-e,r-t);return o>i&&o<a},s=[];for(let e of this.city.pois)o(e[3],e[4])&&e[1]&&(n.id!==`preg`||e[0]===`hosp`)&&s.push({n:e[0]===`metro`&&!e[1].includes(`محطة`)?[`محطة ${e[1]}`,`${e[2]||e[1]} metro`]:[e[1],e[2]||e[1]],x:e[3],z:e[4]});for(let e of this.lm.items)o(e.x,e.z)&&n.id!==`preg`&&s.push({n:[e.l.ar,e.l.en],x:e.x,z:e.z});if(n.id===`preg`&&!s.length)return null;if(s.length&&Math.random()<.55||n.id===`preg`)return pv(s);let c=[...this.g.edges.values()],l=this.g.nearest(e,t,0,40)?.e.ar;for(let e=0;e<80;e++){let e=pv(c);if(e.ar&&e.ar!==l&&!e.br&&!e.link&&e.cls>=2&&o(e.mx,e.mz))return{n:[e.ar,e.en||e.ar],x:e.mx,z:e.mz}}return s.length?pv(s):null}spawnHail(){this.dry++;let e=this.spot();if(!e)return;let t=Math.random()*b8.reduce((e,t)=>e+t.w,0),n=b8[0];for(let e of b8)if((t-=e.w)<=0){n=e;break}let r=this.sh?.mode===`free`,i=this.hint>5&&n.id!==`preg`&&Math.random()<(r?.4:.1),a=this.dest(e.x,e.z,n,i);if(!a)return;let o=0,s=0,c=0,l=a.x,u=a.z;if(i){let t=this.mg.route(e.x,e.z,a.x,a.z);if(!t||!r&&t.len>4200)return;o=t.len,s=o/11,c=.4}else{let t=this.g.nearest(a.x,a.z,NaN,150,e=>!e.br&&!e.link&&e.cls>=2);if(!t)return;let n=t.e.one?t.e.w/2-1.2:(t.lat>=0?1:-1)*(t.e.w/2-1.2);this.g.pose(t.e,J(t.s,Math.min(9,t.e.len/2),Math.max(t.e.len-9,t.e.len/2)),1,n,ix),l=ix.x,u=ix.z;let r=this.g.route(e.x,e.z,0,l,u,this.tr.cost(!0));if(!r||r.len<170||r.len>2600||r.eta>(this.hint<5?75:125)*(1+J((this.dry-4)*.12,0,2.5)))return;o=r.len,s=r.eta,c=r.edges.reduce((e,t)=>e+this.tr.jamAt(t.e)*t.e.len,0)/r.edges.reduce((e,t)=>e+t.e.len,0)}let d=o/1e3,f=this.city.zones[e.e.zone],p=i?24+d*15:13+d*13+Math.min(130,s)*.34;p*=n.pay*(this.sh?.day.pay??1)*this.car.seats*(f.style>=5&&f.style!==7&&f.style!==9?1.15:1)*(.86+Math.random()*.2);let m=this.peds.make(e.x,e.z,0,n.m);m.keep=!0,m.st=1,m.h=e.h,m.wave=1,n.id===`groom`&&(m.sh=[.02,.02,.025],m.tr=[.02,.02,.025]),this.dry=0,this.hails.push({p:m,e:e.e,ty:n,to:a.n,tx:l,tz:u,len:o,price:Math.max(12,Math.round(p)),far:i,asked:0,cool:0,line:pv(i?x8.far:n.hail),eta:s,jam:c,talked:!1,t:0})}answer(e){let t=this.offer;if(!t||this.ride)return;if(e===`no`){t.cool=12,this.offer=null,this.ui.offer(null),this.snd.fx(`click`);return}if(e===`more`){if(t.asked++,Math.random()<J(.82-t.ty.hag*.5+t.jam*.35-(t.asked-1)*.3+(this.sh.day.pay-1)*.4))t.price=Math.round(t.price*1.22),t.line=pv(x8.yes),this.snd.fx(`cash`);else if(Math.random()<.3+t.asked*.22){t.line=pv(x8.gone),this.ui.say(t.line,t.ty,.2),this.snd.fx(`no`),this.drop(t),this.offer=null,this.ui.offer(null);return}else t.line=pv(x8.no),this.snd.fx(`no`);this.offerT=12,this.snd.speak(t.ty.voice,Z(t.line).length),this.ui.offer(t);return}this.offer=null,this.ui.offer(null),t.p.st=3,t.p.wave=0,this.hails=this.hails.filter(e=>e!==t);let n=t.ty.pat,r=this.ride={...t,pat:1,T:(t.eta*1.8+45)*n,route:null,long:null,li:0,chat:5+Math.random()*4,passes:0,hits:0,start:this.time,warned:!1,left:t.len};t.far&&(r.long=this.mg.route(this.pl.x,this.pl.z,t.tx,t.tz)?.pts||null),this.rt=0,this.snd.fx(`door`),setTimeout(()=>{this.peds.remove(t.p),this.ride===r&&(this.ui.say(pv(x8.board),t.ty,.8),this.snd.fx(`door`))},900),this.inp.controls?.pulse(`pickup`),this.ui.ride(r),this.hint<5&&(this.hint=4)}drop(e){e.p.keep=!1,e.p.wave=0,e.p.st=0,e.p.e=e.e,e.p.s=this.g.nearest(e.p.x,e.p.z,0,30)?.s??1,this.hails=this.hails.filter(t=>t!==e)}yell(e,t){this.yells.length<3&&(this.yells.push({p:e,b:t,t:1.7}),this.snd.yell(e.x,e.z,120+e.id%9*16))}talk(e,t=.6){let n=this.ride;n&&n.chat<90&&(this.ui.say(pv(x8[e]),n.ty,t),n.chat=7+Math.random()*6)}endRide(e){let t=this.ride,n=this.sh;this.ride=null,this.marker.visible=!1,this.ribbon.visible=!1;let r=this.pl.x-this.pl.hz*2,i=this.pl.z+this.pl.hx*1*2,a=this.peds.make(r,i,this.pl.y,t.ty.m),o=this.g.nearest(r,i,this.pl.y,30);if(o&&!o.e.br&&(a.e=o.e,a.s=o.s,a.sd=o.lat>=0?1:-1,a.st=0),this.snd.fx(`door`),e){let e=t.pat<=0,r=Math.round(t.price*(e?.7:1)),i=e?0:Math.round(t.price*.42*t.pat+Math.min(t.passes,14)*(t.ty.like===`thread`?1:.35));n.cash+=r,n.tips+=i,n.trips++;let a=e?.15:t.pat>.4?.95:.62;this.ui.say(pv(e?x8.bad:t.pat>.4?x8.good:x8.ok),t.ty,a),this.snd.fx(`cash`),this.ui.combo(0,[`+${g8(r+i)} ج`,`+${r+i} EGP`],i?Z([`بقشيش ${g8(i)}`,`${i} tip`]):``),this.loadT=0}else this.ui.say(pv(x8.quit),t.ty,.05),this.snd.fx(`no`);this.ui.ride(null),this.ht=0,this.hint<99&&(this.hint=99),n.over&&setTimeout(()=>this.sh===n&&this.state===`play`&&this.finish(),2300)}update(e){this.state===`play`&&(e=this.fx.time(e)),this.time+=e,q.uTime.value+=e;let t=this.pl,n=this.state===`menu`;if(this.state===`pause`){this.render(0);return}if(n){l6()||(this.menuCam+=e);let n=this.menuCam*.035+1.1;this.cam.position.set(t.x+Math.cos(n)*25,7.2+Math.sin(this.menuCam*.1)*1.6,t.z+Math.sin(n)*25),this.cam.lookAt(t.x-Math.cos(n)*20+(m8.v===`ar`?1:-1)*Math.sin(n)*9,5.4,t.z-Math.sin(n)*20-(m8.v===`ar`?1:-1)*Math.cos(n)*9),this.fov=58,this.sim(e),this.render(e);return}let r=this.bot?(this.auto??=new tx(this)).drive(e):this.inp.read(e,t),i=this.sh;this.state===`end`&&(r.gas=0,r.brake=+(t.v>.3),r.steer=0,this.inp.horn=!1),this.fuel<=0&&(r.gas=0),this.steam>0&&(r.gas*=.38);let a=this.solids,o=0;for(let e of this.lm.items){let n=e.l.solid;if(!n||(e.x-t.x)**2+(e.z-t.z)**2>(n+65)**2)continue;let r=a[o++]??={x:0,z:0,r:0};r.x=e.x,r.z=e.z,r.r=n}a.length=o,t.update(e,r,this.rain,this.avoid,a);for(let e of t.ev)this.event(e);t.crash.dodge(this.peds.ps),!t.on&&t.y<.5&&this.water(t.x,t.z)&&(this.rescue(),i.fines+=25,this.ui.news([`العربية نزلت النيل! الونش بـ ٢٥ جنيه`,`You drove into the Nile! The winch costs 25 EGP`]),this.snd.fx(`crash`)),this.sim(e),this.state===`play`&&this.rules(e,r),this.camera(e,r),this.render(e),this.snd.update(this,r.gas,this.cy)}avoid=(e,t)=>this.lm.items.some(n=>Math.abs(n.x-e)<180&&Math.hypot(n.x-e,n.z-t)<n.l.clear);water(e,t){let n=this.g.tiles.get(Math.floor(e/1024)+`_`+Math.floor(t/1024));if(!n)return!1;let r=n=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r};return n.t.areas.some(e=>e.k===1&&r(e.r[0])&&!e.r.slice(1).some(r))}rescue(){let e=this.pl,t=this.g.nearest(e.lx,e.lz,e.ly,60)||this.g.nearest(e.x,e.z,NaN,200,e=>!e.br);if(t){this.g.pose(t.e,t.s,1,t.e.one?0:t.e.w*.22,ix),e.place(ix.x,ix.z,ix.y,Math.atan2(ix.hz,ix.hx)),this.cy=e.h,this.resetCam=!0;for(let t of this.tr.vs)Math.hypot(t.x-e.x,t.z-e.z)<7&&(t.dead=!0)}}event(e){let t=this.sh,n=this.ride;switch(this.inp.controls?.pulse(e.k),e.k){case`pass`:{this.combo++,this.comboT=6.5,t.passes++,t.bestCombo=Math.max(t.bestCombo,this.combo);let r=Math.min(5,.5+this.combo*.3)*(e.both?1.8:1)*(e.big?1.3:1);t.tips+=r,t.style+=r,this.snd.fx(`pass`,this.combo);let i=e.both?[`زنقة!`,`Squeezed!`]:this.combo>=25?[`ملك الزحمة`,`King of the jam`]:this.combo>=14?[`أسطورة`,`Legend`]:this.combo>=8?[`يا فنان`,`Artist`]:this.combo>=4?[`الله ينوّر`,`Smooth`]:[`سلكت`,`Threaded`];this.ui.combo(this.combo,i,`${g8(Math.max(0,Math.round(e.gap*100)))} ${Z([`سم`,`cm`])}`),n&&(n.passes++,n.pat=Math.min(1,n.pat+(n.ty.like===`thread`?.03:n.ty.like===`smooth`?-.006:.012)),this.combo===5||this.combo===12)&&this.talk(`thread`,.95);break}case`scrape`:case`crash`:case`wall`:case`edge`:{let t=e.k===`crash`||e.v>5;if(e.v<.7)break;if(this.snd.fx(t?`crash`:`scrape`,e.v),!this.fx.reduced&&e.v>9&&(this.shake=Math.min(1,(e.v-5)*.09),this.fx.kick(e.v),this.ui.flash()),n&&(n.hits++,this.talk(t?`crash`:`scrape`,.15)),`veh`in e&&e.veh){let n=e.veh;(t||Math.random()<.4)&&this.yell(n,pv(x8.hit))}break}case`bump`:this.snd.fx(`bump`,e.v)}}sim(e){let t=this.pl;if(this.loadT-=e,this.loadT<=0&&(this.loadT=.5,this.g.update(t.x,t.z)),this.world.update(t.x,t.z,t.vx,t.vz),this.fx.props(),this.lm.update(this.cam.position.x,this.cam.position.z),this.tr.extra.length=0,this.body.visible)for(let[e,t]of this.officers)this.tr.extra.push(t);for(let e of this.world.solid)!e.broken&&Math.abs(e.x-t.x)+Math.abs(e.z-t.z)<(t.crash.active?82:35)&&this.tr.extra.push(e);this.peds.update(e,t,this.vis),this.tr.update(e,t,this.vis)}rules(e,t){let n=this.sh,r=this.pl,i=Math.abs(r.v);n.hour=this.hour+=e*(n.mode===`free`?.006:8/540),this.tr.mood.hour=this.hour,this.tr.mood.rain=this.rain;let a=this.tr.mood,o=n.mode===`free`?void 0:n.day.beats[n.beat];o&&this.hour>=o.h&&(n.beat++,this.ui.news(o.m,!0),this.snd.fx(`msg`),o.do===`surge`?(a.density=n.day.density*1.3,a.empty=0):o.do===`calm`?a.density=n.day.density*.75:o.do===`empty`?a.empty=.9:o.do===`night`?(a.empty=0,a.density=.85,this.peds.empty=0):o.do===`iftar`&&(a.empty=1,this.peds.empty=1,this.snd.fx(`cannon`),this.shake=.5,this.iftar=1)),a.empty<.5&&(this.peds.empty=lv(this.peds.empty,0,.5,e)),n.mode!==`free`&&!n.over&&this.hour>=n.h0+8&&(n.over=!0,this.ui.news(this.ride?[`الوردية خلصت. وصّل آخر زبون`,`Shift over. Drop your last passenger`]:[`الوردية خلصت`,`Shift over`]),this.snd.fx(`msg`),this.hails.slice().forEach(e=>this.drop(e)),this.offer&&(this.offer=null,this.ui.offer(null)),this.ride||setTimeout(()=>this.sh===n&&this.state===`play`&&this.finish(),2200));let s=this.car.cool*(1+this.up(`cool`)*.3),c=J(1-Math.abs(this.hour-14.5)/8)*(1-this.rain*.8),l=(i<2.5?.0045+c*.0025:-.02*cv(2.5,12,i))+(this.ac?.003:0)+t.gas*.002*(i<5);if(this.heat=J(this.heat+e*(l>0?l/s:l*s)),this.heat>=1&&this.steam<=0&&(this.steam=1,this.ac=!1,this.ui.news([`الموتور سخّن! سيبه يبرد وامشي بهدوء`,`The engine overheated! Drive gently until it cools`]),this.snd.fx(`no`)),this.steam>0&&(this.heat-=e*.035,this.heat<.55&&(this.steam=0)),this.fuel=Math.max(0,this.fuel-e*(34e-5+i*42e-6+(this.ac?12e-5:0))),this.fuel<=0&&i<.5&&(n.fuelCost+=35,this.fuel=.25,this.ui.news([`البنزين خلص! جركن بـ ٣٥ جنيه`,`Out of petrol! A jerrycan cost 35 EGP`])),i<1&&(this.fuel<.96||r.dyn.dmg.some(e=>e>0))&&this.city.pois.some(e=>e[0]===`fuel`&&Math.abs(e[3]-r.x)<24&&Math.abs(e[4]-r.z)<24)&&(r.heal(1),this.fuel<.96&&(this.fuel=Math.min(1,this.fuel+e*.16),n.fuelCost+=e*.16*70)),this.inp.horn){this.hornT===0&&(this.snd.my(this.up(`horn`),!0),this.tr.nudge(r,.75+this.up(`horn`)*.22)),this.hornT+=e,this.hornT>1.1&&this.ride&&this.ride.ty.id!==`preg`&&(this.ride.pat-=e*.035,Math.random()<e*.5&&this.talk(`horn`,.25));for(let t of this.peds.ps)(t.st===2||t.st===4)&&Math.hypot(t.x-r.x,t.z-r.z)<14&&(t.s+=e*2)}else this.hornT&&this.snd.my(0,!1),this.hornT=0;this.lastHorn,(this.comboT-=e)<0&&this.combo&&(this.combo=0),this.lt-=e,this.lt<=0&&(this.lt=.3,this.signals());for(let[e,t]of this.officers){let a=Math.hypot(e.x-r.x,e.z-r.z),o=this.red.get(e)??99,s=e.r+2;this.red.set(e,a),a<s&&o>=s&&i>2.2&&r.hit&&!this.tr.green(e,r.hx,r.hz)&&r.y<2&&(n.fines+=15,this.yell(t,[`وقّف يا أسطى! رخصك!`,`Stop, boss! Your licence!`]),this.snd.fx(`whistle`),this.ui.news([`كسرت الإشارة قدام العسكري: ١٥ جنيه`,`You ran a red in front of the officer: 15 EGP`]),this.ride&&(this.ride.pat-=.05))}let u=r.hit;u&&r.on&&u.e.one&&!u.e.link&&u.e.cls<5&&r.v>3&&r.hx*u.tx+r.hz*u.tz<-.6?(this.wrong+=e,this.wrong>1.4&&this.wrong<1.4+e*1.5&&(this.ui.news([`انت ماشي عكسي!`,`You are driving the wrong way!`]),[...this.officers.keys()].some(e=>Math.hypot(e.x-r.x,e.z-r.z)<80)&&(n.fines+=25,this.snd.fx(`whistle`)))):this.wrong=Math.max(0,this.wrong-e*2),u&&u.d<16&&(this.street=u.e,this.zone=this.city.zones[mv(this.city.zones,r.x,r.z)]),this.stuck=i<.4&&t.gas>.5?this.stuck+e:0,this.stuck>7&&(this.stuck=-12,this.ui.news([`اتزنقت؟ من القايمة: رجعني على الطريق`,`Stuck? Pause menu: put me back on the road`],!0)),this.ht-=e;let d=n.over?0:this.hint<3?2:5;this.ht<=0&&this.hails.length<d&&(this.ht=this.hails.length<2?.25:2.5,this.spawnHail());for(let t of this.hails.slice()){t.cool-=e;let a=Math.hypot(t.p.x-r.x,t.p.z-r.z);t.t=(t.p.x-r.x)*r.hx+(t.p.z-r.z)*r.hz<0&&a>55?t.t+e:0,a>this.q.carR+90||t.t>9&&!this.vis(t.p.x,t.p.z)?(t.p.keep=!1,this.peds.remove(t.p),this.hails=this.hails.filter(e=>e!==t),this.offer===t&&(this.offer=null,this.ui.offer(null))):(a<30&&(t.p.h+=uv(t.p.h,Math.atan2(r.z-t.p.z,r.x-t.p.x))*Math.min(1,e*4)),!this.ride&&!this.offer&&t.cool<=0&&a<8.5&&i<1.6&&Math.abs(r.y)<2&&!n.over&&(this.offer=t,this.offerT=14,this.ui.offer(t),this.snd.speak(t.ty.voice,Z(t.line).length),this.hint<3&&(this.hint=3)))}if(this.offer){this.offerT-=e;let t=Math.hypot(this.offer.p.x-r.x,this.offer.p.z-r.z);this.offer.p.tx=r.x,this.offer.p.tz=r.z,(t>14||this.offerT<=0)&&(this.offer.cool=5,this.offer=null,this.ui.offer(null))}let f=this.ride;f?this.riding(f,e,i,c,t):(this.ribbon.visible=!1,this.marker.visible=!1),this.tutorial();for(let t of this.yells)t.t-=e;this.yells=this.yells.filter(e=>e.t>0)}riding(e,t,n,r,i){let a=this.pl,o=e.ty.like,s=1;if(o===`music`&&(s=this.snd.station?.72:1.12),o===`cool`&&(s=this.ac?.74:1.15),o===`smooth`&&n>16&&(s*=1.35),o===`fast`&&n>11&&(s*=.8),r>.55&&!this.ac&&o!==`cool`&&(s*=1.07),e.pat-=t/e.T*s,e.pat<0&&!e.warned&&(e.warned=!0,this.talk(`late`,.15)),e.pat<-.7){this.endRide(!1);return}if(e.chat-=t,e.chat<=0){let t=J(e.pat,0,1)*.6+.35;n<1.2&&a.idle>4?this.talk(`jam`,.35):r>.6&&!this.ac&&Math.random()<.35?this.talk(`hot`,.4):n>19&&o===`smooth`?this.talk(`fast`,.3):n>13&&Math.random()<.3?this.talk(`open`,.9):(this.ui.say(pv(e.ty.chat),e.ty,t),e.chat=10+Math.random()*9)}this.rt-=t;let c=Math.hypot(e.tx-a.x,e.tz-a.z);if(e.far&&c<700&&e.route?.edges.length,e.far&&c<600){let t=this.g.nearest(e.tx,e.tz,NaN,250,e=>!e.br&&!e.link&&e.cls>=2);t&&(this.g.pose(t.e,J(t.s,Math.min(8,t.e.len/2),Math.max(t.e.len/2,t.e.len-8)),1,(t.e.one,t.e.w/2-1.2),ix),e.tx=ix.x,e.tz=ix.z,e.far=!1,e.long=null)}if(this.rt<=0){this.rt=.8;let t=e.tx,n=e.tz,r=0;if(e.long){let i=e.long,o=e.li,s=1e9;for(let t=e.li;t<Math.min(i.length,e.li+160);t+=2){let e=Math.hypot(i[t]-a.x,i[t+1]-a.z);e<s&&(s=e,o=t)}if(s>260){let t=this.mg.route(a.x,a.z,e.tx,e.tz);t&&(e.long=t.pts,e.li=0,o=0)}else e.li=o;let c=e.long,l=o,u=0;for(;l<c.length-2&&u<620;)u+=Math.hypot(c[l+2]-c[l],c[l+3]-c[l+1]),l+=2;t=c[l],n=c[l+1];for(let e=l;e<c.length-2;e+=2)r+=Math.hypot(c[e+2]-c[e],c[e+3]-c[e+1])}let i=this.up(`map`)>0,o=this.g.route(a.x,a.z,a.y,t,n,this.tr.cost(i),a.hx,a.hz);o&&(e.route=o,e.left=o.len+r),this.drawRoute(e.route)}this.marker.visible=!e.far&&c<400,this.marker.position.set(e.tx,0,e.tz),!e.far&&c<11&&n<1.4&&a.y<2.5&&(c=0,this.endRide(!0))}drawRoute(e){if(this.ribbon.visible=!!e,!e)return;let t=e.pts,n=this.ribbon.geometry.attributes.position,r=this.ribbon.geometry.attributes.uv,i=0,a=0,o=[];for(let e=0;e<t.length&&o.length<199&&a<190;e+=3)if(e){let n=Math.hypot(t[e]-t[e-3],t[e+2]-t[e-1]);if(n<.3)continue;let r=Math.ceil(n/9);for(let i=1;i<=r&&o.length<199;i++){let s=i/r;o.push([sv(t[e-3],t[e],s),sv(t[e-2],t[e+1],s),sv(t[e-1],t[e+2],s),a+n*s])}a+=n}else o.push([t[0],t[1],t[2],0]);for(let e=0;e<2;e++)for(let e=1;e<o.length-1;e++)o[e][0]=(o[e-1][0]+o[e][0]*2+o[e+1][0])/4,o[e][2]=(o[e-1][2]+o[e][2]*2+o[e+1][2])/4;for(let e=0;e<o.length;e++){let t=o[Math.max(0,e-1)],a=o[Math.min(o.length-1,e+1)],s=a[0]-t[0],c=a[2]-t[2],l=Math.hypot(s,c)||1;s/=l,c/=l,n.setXYZ(i,o[e][0]-c*.95,o[e][1]+.07,o[e][2]+s*.95),r.setXY(i++,0,o[e][3]),n.setXYZ(i,o[e][0]+c*.95,o[e][1]+.07,o[e][2]-s*.95),r.setXY(i++,1,o[e][3])}n.needsUpdate=r.needsUpdate=!0,this.ribbon.geometry.setDrawRange(0,Math.max(0,(o.length-1)*6))}signals(){let e=this.pl,t=[];for(let n of this.tr.near)for(let r of[n.a,n.b])r.ctl&&!t.includes(r)&&Math.hypot(r.x-e.x,r.z-e.z)<130&&t.push(r);t.sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z));let n=0,r=new or,i=new H;for(let e of t.slice(0,9))for(let t of e.es){if(n>=48||t.link||t.cls===5||t.one&&t.b!==e)continue;let a=this.g.dirAt(t,e),o=e.r+1.5,s=t.w/2+.8,c=e.x+a[0]*o+a[1]*s*1,l=e.z+a[1]*o-a[0]*s*1;r.makeTranslation(c,0,l),this.lights[0].setMatrixAt(n,r),r.makeTranslation(c,3.8,l),this.lights[1].setMatrixAt(n,r),this.lights[1].setColorAt(n,i.set(this.tr.green(e,a[0],a[1])?`#2bff7a`:`#ff2a1a`)),n++}this.lights.forEach(e=>{e.count=n,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)});let a=new Set(t.filter(e=>fv(e.x,e.z)<.62&&e.big>=2).slice(0,3));for(let[e,t]of this.officers)a.has(e)||(this.peds.remove(t),this.officers.delete(e),this.red.delete(e));for(let e of a){let t=this.officers.get(e);t||(t=this.peds.make(e.x+e.r*.3,e.z+e.r*.3,0,0),t.keep=!0,t.st=1,t.sh=[.86,.86,.84],t.tr=[.06,.07,.1],t.wave=1,this.officers.set(e,t)),t.h=e.ax+(this.tr.green(e,Math.cos(e.ax),Math.sin(e.ax))?0:Math.PI/2)}}tutorial(){if(this.sh.mode!==`shift`||this.hint>=99)return;let e=this.inp.touch,t=(e,t)=>{this.hint===e&&(this.hint=e+.5,this.ui.news(t,!0))};t(0,e?[`دوس على السهم عشان تتحرك. خليك دايس على المربّع عشان ترجع`,`Press the arrow to drive. Hold the square to reverse`]:[`سوق بالأسهم أو WASD`,`Drive with the arrows or WASD`]),this.hint<1&&Math.abs(this.pl.v)>4&&(this.hint=1),t(1,[`في زبون بيشاورلك. اقف جنبه`,`Someone is waving at you. Stop next to them`]),this.hint===3&&(this.hint=3.5,this.ui.news([`وافق، أو قوله «زوّد» لو الطريق زحمة`,`Accept, or ask for more if the road is jammed`],!0)),this.hint===4&&(this.hint=4.5,this.ui.news([`امشي على الخط الأزرق. قرّب من العربيات من غير ما تلمس عشان تكسب`,`Follow the blue line. Pass close to cars without touching to earn`],!0))}camera(e,t){this.cy=this.chase.update(this,e,this.resetCam),this.resetCam=!1}render(e){let t=this.pl,n=this.cars;this.cam.getWorldDirection(rx);let r=rx.x,i=rx.z,a=this.cam.position;this.sky.set(this.hour,rx.set(t.x+r*18,t.y,t.z+i*18),this.rain,this.dust),n.begin(this.state===`menu`&&!q.uNight.value?0:q.uNight.value,e);let o=(e,t,o,s,c,l,u,d,f,p,m)=>n.add(e,t,o,s,c,l,u,d,f,p,a,r,i,(t-a.x)**2+(s-a.z)**2,0,m);for(let e of this.tr.vs)o(e.t,e.x,e.y,e.z,e.hx,e.hz,e.c,e.brake,e.dyn.wreck?2:e.blink,1,e);for(let e of this.tr.parked)o(e.t,e.x,e.y,e.z,e.hx,e.hz,e.c,0,0,-1,e);if((this.gt-=e)<=0&&e>0){this.gt=1.2;let e=this.tr.Re,n=Math.min(this.q.view*.85,620);this.ghosts=[];let r=this.q.geo?this.q.geo>1?190:90:40;for(let i of this.g.edges.values()){if(i.cls>3||this.ghosts.length>=r)continue;let a=Math.hypot(i.mx-t.x,i.mz-t.z);if(a<e*.8||a>n||!this.vis(i.mx,i.mz))continue;let o=this.tr.jamAt(i),s=this.tr.lanesOf(i),c=this.tr.ghostCount(i);for(let e=0;e<c;e++){let t=fv(i.id*13,e),n=this.tr.ghostType(i,t);this.ghosts.push({e:i,s:t*i.len,d:i.one||e&1?1:-1,lat:this.tr.laneLat(i,e%s.n),t:n,c:g2[s1[n]][(t*91|0)%g2[s1[n]].length],v:sv(11,1.5,o)})}}}for(let e of this.ghosts){if(!this.g.edges.has(e.e.id))continue;let n=(e.s+this.time*e.v)%e.e.len;this.g.pose(e.e,n,e.d,e.lat,ix),(ix.x-t.x)**2+(ix.z-t.z)**2<this.tr.Re**2||o(e.t,ix.x,ix.y,ix.z,ix.hx,ix.hz,e.c,0,0,1)}let s=q.uNight.value;if(this.body.visible||this.camMode===2){let r=this.body;r.position.set(t.x,t.y+function(e){let t=e.dyn;if(Math.abs(t.roll)<.12)return t.up;let n=c1[o3(e)]?.[2]??1.5;return t.up+Math.abs(Math.sin(t.roll))*e.hw*J((Math.abs(t.roll)-.12)*4)+Math.max(0,-Math.cos(t.roll))*n}(t)+t.susp*.65,t.z),r.rotation.set(0,0,0),r.rotation.order=`YXZ`,r.rotation.y=-t.h,r.rotation.x=t.roll,r.rotation.z=-t.pitch*-1,this.spin-=t.v*e/.31;let i=r.getObjectByName(`shell`)?.geometry;i&&n.player(i,t.dyn,this.spin,t.dyn.steerA);let a=i?.attributes.iSt;a&&(a.setXYZW(0,+(this.inp.ctl.brake>0),0,+!this.ride,1),a.needsUpdate=!0),n.pool(t.x,t.y,t.z,t.hx,t.hz,t.hl),this.body.visible&&n.shadow(t.x,t.y,t.z,t.hx,t.hz,t.hl*2.44,t.hw*2.9),q.uHeadY.value=t.y,q.uHead.value.set(t.x+t.hx*t.hl,t.z+t.hz*t.hl,t.hx,t.hz),q.uHeadOn.value=this.state===`menu`?0:this.inp.controls?.beams?2:Math.max(cv(.25,.7,s),this.dust*.6,this.rain*.4,q.uWeather.value.z*.6),t.dyn.dmg[0]>.58&&(q.uHeadOn.value*=.57,q.uHead.value.x-=t.hz*.48,q.uHead.value.y+=t.hx*.48)}n.end(),this.fx.update(e,t,this.steam,s),this.tr.incidents.draw(this.scene,this.tr.t),this.peds.draw(a,r,i),this.world.lampM.visible=!0,q.uCityHour.value=this.hour,q.uWet.value=lv(q.uWet.value,this.rain,1,e||.016),this.rainM.visible=this.rain>.05,this.rainM.material.uniforms.uC.value.copy(a),this.world.glow.material.uniforms.uS.value=innerHeight*this.r.getPixelRatio()*this.post.scale*.9,this.contacts.update(this),this.post.render(this.scene,this.cam)}rank(){let e=E8[0];for(let t of E8)X.xp>=t[0]&&(e=t);return e[1]}tip(){return pv(ex)}jamNow(e){return this.tr.districtLoad(e,this.hour)}},ox=()=>new Date().toISOString().slice(0,10),sx=e=>{let t=dv([...ox()].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)),n=e.filter(e=>e.start);return{zone:n[t()*n.length|0],day:S8[t()*S8.length|0]}},cx=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})};function lx(e,t,n,r,i,a){for(let o=0;o<i;o++){let i=r()*t,o=r()*n,s=6+r()*40,c=e.createRadialGradient(i,o,0,i,o,s),l=r()<.6?`60,44,28`:`255,250,235`;c.addColorStop(0,`rgba(${l},${a*r()})`),c.addColorStop(1,`rgba(${l},0)`),e.fillStyle=c,e.fillRect(i-s,o-s,s*2,s*2)}}function ux(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`rgba(50,38,26,${a})`),o.addColorStop(1,`rgba(50,38,26,0)`),e.fillStyle=o,e.fillRect(t,n,r,i)}function dx(e,t,n,r,i,a,o,s){e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(n-3,r-2,i+8,a+7),e.fillStyle=o.frame||`#e9e2d2`;let c=(e,t)=>{e.beginPath(),o.arch?(e.moveTo(n-t,r+a+t),e.lineTo(n-t,r+i/2),e.arc(n+i/2,r+i/2,i/2+t,Math.PI,0),e.lineTo(n+i+t,r+a+t),e.closePath()):e.rect(n-t,r-t,i+t*2,a+t*2),e.fill()};c(e,3);let l=e.createLinearGradient(n,r,n+i*.4,r+a);l.addColorStop(0,`#4c5a62`),l.addColorStop(.5,`#2b343a`),l.addColorStop(1,`#3a4448`),e.fillStyle=l,c(e,0),t.fillStyle=`#fff`,c(t,-1),e.save(),e.clip(),ux(e,n,r,i,a*.35,.75),e.fillStyle=`rgba(10,13,16,.42)`,e.fillRect(n,r,i*.09,a),e.restore(),e.strokeStyle=o.frame||`#d8d0be`,e.lineWidth=2,e.beginPath(),e.moveTo(n+i/2,r+(o.arch?4:0)),e.lineTo(n+i/2,r+a),e.moveTo(n,r+a*.32),e.lineTo(n+i,r+a*.32),e.stroke(),t.clearRect(n+i/2-1.3,r,2.6,a),t.clearRect(n,r+a*.32-1.3,i,2.6),e.save(),e.beginPath(),e.rect(n,r+(o.arch?i*.43:0),i,a-(o.arch?i*.43:0)),e.clip();let u=s();if(u<.64){let t=i*(.08+.26*s());e.fillStyle=u<.25?`rgba(157,104,75,.53)`:`rgba(220,204,169,.45)`,e.fillRect(n,r,t,a),e.fillRect(n+i-t,r,t,a)}if(e.restore(),o.sh){let s=o.open?i*.32:i/2;for(let c of o.open?[n-s+2,n+i-2]:[n,n+i/2]){e.fillStyle=o.sh,e.fillRect(c,r+(o.arch?i*.3:0),s,a-(o.arch?i*.3:0)),o.open||t.clearRect(c,r,s,a),e.fillStyle=`rgba(0,0,0,.22)`;for(let t=r+4+(o.arch?i*.3:0);t<r+a-2;t+=5)e.fillRect(c+2,t,s-4,1.6)}}if(o.grille){e.strokeStyle=`rgba(30,30,30,.7)`,e.lineWidth=1.5;for(let t=n+5;t<n+i;t+=7)e.beginPath(),e.moveTo(t,r),e.lineTo(t,r+a),e.stroke()}if(e.fillStyle=`rgba(255,255,255,.4)`,e.fillRect(n-5,r+a+3,i+10,4),e.fillStyle=`rgba(0,0,0,.25)`,e.fillRect(n-5,r+a+7,i+10,3),ux(e,n-2,r+a+9,4,24,.3),ux(e,n+i-2,r+a+9,4,20,.26),o.laundry){let t=[`#d64b3c`,`#f3efe4`,`#3b7fb5`,`#e7b53c`,`#6b9b57`,`#f0f0ee`];for(let o=0;o<4;o++)e.fillStyle=t[s()*6|0],e.fillRect(n-4+o*(i+8)/4,r+a+6,(i+8)/4-2,12+s()*9)}if(o.ac){let t=n+i+6,o=r+a-16;e.fillStyle=`#cfccc2`,e.fillRect(t,o,22,15),e.fillStyle=`#8d8a82`,e.beginPath(),e.arc(t+9,o+7.5,5.5,0,7),e.fill(),e.strokeStyle=`#6d6a64`,e.lineWidth=1,e.strokeRect(t,o,22,15),ux(e,t+8,o+15,3,30,.42)}}function fx(e,t){let n=cx(t,t),r=cx(t,t),i=dv(e*131+7),a=t/256;n.scale(a,a),r.scale(a,a);let o=e>>1,s=e&1,c=e=>{n.fillStyle=e,n.fillRect(0,0,256,256)},l=e=>{for(let t=0;t<2;t++)for(let n=0;n<2;n++)e(n*128,t*128,t*2+n)};if(e<20){if(o===0){c(`#f2ead9`),lx(n,256,256,i,26,.16);for(let e of[0,128])n.fillStyle=`rgba(255,255,255,.55)`,n.fillRect(0,e+116,256,6),n.fillStyle=`rgba(70,50,30,.34)`,n.fillRect(0,e+122,256,4),n.fillStyle=`rgba(255,255,255,.35)`,n.fillRect(0,e+110,256,2);l((e,t,a)=>{dx(n,r,e+38,t+24,46,72,{arch:s===1,sh:[`#5d7058`,`#7a5a3e`,`#5d7058`,`#6d6350`][a],open:i()<.5,ac:i()<.4},i),n.fillStyle=`rgba(255,255,255,.4)`,s||(n.beginPath(),n.moveTo(e+32,t+18),n.lineTo(e+61,t+6),n.lineTo(e+90,t+18),n.fill()),n.fillStyle=`rgba(90,70,46,.18)`,n.fillRect(e+6,t,5,110),n.fillRect(e+114,t,5,110)})}else if(o===1){if(s===0){c(`#a9674a`);for(let e=0;e<256;e+=8)for(let t=(e/8&1)*8-8;t<256;t+=16){let r=i();n.fillStyle=`rgb(${158+r*40|0},${86+r*30|0},${58+r*26|0})`,n.fillRect(t+1,e+1,15,7)}}else c(`#cdb79a`),lx(n,256,256,i,50,.3);n.fillStyle=`#a39c90`;for(let e of[0,128])n.fillRect(0,e+112,256,14);for(let e of[0,128])n.fillRect(e,0,12,256);lx(n,256,256,i,26,.26),l((e,t,a)=>dx(n,r,e+42,t+28,48,56,{sh:[`#8a5f3a`,`#4d7a86`,`#7b8c5c`,`#a07a4c`][a],open:i()<.45,laundry:i()<.5,ac:i()<.35,frame:`#c9b79a`},i))}else if(o===2){c(`#ece6da`),lx(n,256,256,i,34,.2),n.fillStyle=s?`rgba(150,110,80,.35)`:`rgba(120,120,116,.28)`;for(let e of[0,128])n.fillRect(0,e+108,256,16);l((e,t,a)=>{dx(n,r,e+24,t+26,s?76:60,58,{ac:i()<.7,sh:i()<.4?`#8f8674`:void 0,open:i()<.4,laundry:i()<.25},i)})}else if(o===3){c(`#f4ead0`),lx(n,256,256,i,22,.13),l((e,t,a)=>{dx(n,r,e+40,t+26,46,72,{arch:!0,sh:s?`#6f8a72`:`#8a6a4a`,open:a===s||a===3-s||i()<.3,ac:i()<.3},i),n.strokeStyle=`rgba(160,110,60,.5)`,n.lineWidth=4,n.beginPath(),n.arc(e+63,t+49,32,Math.PI,0),n.stroke()}),n.fillStyle=`rgba(176,120,70,.4)`;for(let e of[0,128])n.fillRect(0,e+114,256,8)}else if(o===4){c(`#efe9dc`),lx(n,256,256,i,22,.15),l((e,t)=>dx(n,r,e+26,t+24,72,64,{frame:`#f6f3ea`,ac:i()<.4,sh:s?`#5f7f6a`:void 0,open:!0},i)),n.fillStyle=`rgba(0,0,0,.1)`;for(let e of[0,128])n.fillRect(0,e+118,256,4)}else if(o===5){if(c(`#f6ecd8`),lx(n,256,256,i,14,.1),s){n.fillStyle=`rgba(180,130,80,.4)`;for(let e=0;e<256;e+=14)for(let t=(e/14&1)*12;t<256;t+=24)n.fillRect(t,e,21,12)}l((e,t)=>{n.fillStyle=`rgba(255,255,255,.75)`,n.fillRect(e+28,t+16,72,84),dx(n,r,e+36,t+24,56,68,{frame:`#5a4636`,ac:i()<.2,arch:s===0&&i()<.5},i)})}else if(o===6)c(`#faf0dc`),lx(n,256,256,i,12,.08),n.fillStyle=s?`rgba(196,118,74,.55)`:`rgba(206,150,96,.5)`,n.fillRect(0,0,256,10),n.fillRect(0,128,256,10),l((e,t)=>dx(n,r,e+30,t+30,66,62,{frame:`#fffdf6`,ac:i()<.5},i));else if(o===7){c(`#d9bd92`);for(let e=0;e<256;e+=16)n.fillStyle=e/16&1?`rgba(170,110,70,.24)`:`rgba(255,240,214,.22)`,n.fillRect(0,e,256,15);lx(n,256,256,i,50,.3),l((e,t)=>{if(dx(n,r,e+36,t+24,54,72,{arch:i()<.5,frame:`#6b4526`},i),s){n.fillStyle=`#6b4526`,n.fillRect(e+28,t+20,70,62);for(let r=0;r<9;r++)for(let i=0;i<8;i++)n.fillStyle=r+i&1?`#8a5c36`:`#45290f`,n.fillRect(e+31+r*7,t+24+i*7,5.5,5.5)}})}else if(o===8){let e=n.createLinearGradient(0,0,256,256);e.addColorStop(0,s?`#7f9db0`:`#8fb0bd`),e.addColorStop(.5,s?`#50687a`:`#5d7f8e`),e.addColorStop(1,`#7c98a8`),n.fillStyle=e,n.fillRect(0,0,256,256),r.fillStyle=`#fff`;for(let e=0;e<256;e+=64)for(let t=0;t<256;t+=64)n.fillStyle=`rgba(${i()<.5?`255,255,255`:`20,36,46`},${i()*.16})`,n.fillRect(t,e,64,64),r.fillRect(t+4,e+6,56,46);n.fillStyle=`rgba(230,236,238,.75)`;for(let e=0;e<256;e+=64)n.fillRect(e,0,3,256);for(let e=0;e<256;e+=s?64:128)n.fillRect(0,e+54,256,s?6:12)}else{c(`#d4cab6`);for(let e=0;e<256;e+=8)n.fillStyle=`rgba(56,47,41,.18)`,n.fillRect(e,0,1.6,256),n.fillStyle=`rgba(255,248,227,.25)`,n.fillRect(e+2,0,1.4,256);for(let e=0;e<256;e+=128)n.fillStyle=`#847d71`,n.fillRect(0,e+104,256,9);lx(n,256,256,i,50,.26),n.strokeStyle=`rgba(90,70,50,.3)`,n.strokeRect(0,0,256,256),l((e,t,a)=>{(a&1||s)&&dx(n,r,e+20,t+34,80,34,{grille:!0},i)})}}else if(e===20||e===21){let t=e===20;c(t?`#b05d43`:`#536e71`),n.strokeStyle=`#edd9ac`,n.lineWidth=3,n.strokeRect(8,9,240,238),n.fillStyle=`#eedbb8`,n.textAlign=`center`,n.textBaseline=`middle`,n.direction=`rtl`,n.font=`74px Rakkas`,n.fillText(t?`شاي العِشرة`:`ورشة أبو مفك`,128,67,222),n.font=`700 27px "Readex Pro Variable"`,n.fillText(t?`على مزاجك`:`تصليح راديو وتليفزيون`,128,142,224),n.direction=`ltr`,n.font=`700 19px "Readex Pro Variable"`,n.fillText(t?`ESHRA TEA`:`ABU MEFAK`,128,194,224),n.font=`600 15px "Readex Pro Variable"`,n.fillText(t?`JUST HOW YOU LIKE IT`:`RADIO AND TV REPAIRS`,128,219,223);for(let e=0;e<600;e++)n.fillStyle=`rgba(215,194,153,.24)`,n.fillRect(i()*256,i()*256,1+i()*8,1+i()*3);lx(n,256,256,i,48,.34)}else if(e===22){c(`#e9dfcf`),lx(n,256,256,i,72,.15);for(let e=0;e<256;e+=7)for(let t=e%2*7;t<256;t+=15)Math.sin(t*.038)+Math.cos(e*.052)+i()*.41>1.89&&(n.fillStyle=i()<.5?`#b98b72`:`#c59d82`,n.fillRect(t,e,14,6));for(let e=0;e<8;e++)ux(n,i()*256,0,6,256,.12);n.fillStyle=`rgba(77,57,42,.53)`,n.fillRect(23,0,6,256),n.fillStyle=`#aa9380`,n.fillRect(22,0,4,256);for(let e=0;e<256;e+=85)n.fillStyle=`#756352`,n.fillRect(21,e,7,4)}else if(e===23){c(`#96583c`);for(let e=0;e<256;e+=8)for(let t=(e/8&1)*8-8;t<256;t+=16){let r=i();n.fillStyle=`rgb(${150+r*44|0},${80+r*32|0},${54+r*28|0})`,n.fillRect(t+1,e+1,15,7)}n.fillStyle=`#a19a8f`;for(let e of[0,128])n.fillRect(0,e+114,256,12);n.fillRect(0,0,14,256),lx(n,256,256,i,30,.3)}else if(e===24){c(`#efe0c0`);for(let e=0;e<256;e+=32)n.fillStyle=e/32&1?`rgba(186,120,80,.2)`:`rgba(255,250,235,.3)`,n.fillRect(0,e,256,31);lx(n,256,256,i,24,.16);for(let e of[40,168])n.fillStyle=`rgba(90,60,34,.55)`,n.beginPath(),n.moveTo(e,230),n.lineTo(e,90),n.quadraticCurveTo(e+4,60,e+24,46),n.quadraticCurveTo(e+44,60,e+48,90),n.lineTo(e+48,230),n.fill(),r.fillStyle=`#9f9`,r.fillRect(e+10,96,28,120)}else if(e===25){c(`#e2d8c8`),lx(n,256,256,i,120,.3),n.strokeStyle=`rgba(80,66,50,.22)`;for(let e=0;e<256;e+=32)n.beginPath(),n.moveTo(e,0),n.lineTo(e,256),n.moveTo(0,e),n.lineTo(256,e),n.stroke()}else if(e===27){c(`#f4e8cf`),lx(n,256,256,i,20,.16),n.fillStyle=`rgba(150,100,60,.4)`,n.fillRect(0,170,256,10);for(let e=0;e<256;e+=32){n.fillStyle=`rgba(109,77,50,.24)`,n.fillRect(0,e,256,2);for(let t=e%64?32:0;t<256;t+=64)n.fillRect(t,e,1.5,32)}ux(n,0,0,256,38,.32)}else if(e===28){c(`#706050`);let e=(e,t,r,i)=>{n.fillStyle=`#35251d`,n.fillRect(e,t,r,i),n.lineWidth=3,n.strokeStyle=`#876640`,n.strokeRect(e+3,t+3,r-6,i-6),n.strokeStyle=`#211a14`,n.strokeRect(e+8,t+7,r-16,i-14)};for(let t of[9,130]){e(t,8,117,241),e(t+8,175,101,68),n.fillStyle=`#384349`,n.fillRect(t+14,17,89,144),r.fillStyle=`#fff`,r.fillRect(t+14,17,89,144);for(let e=0;e<5;e++)n.fillStyle=`#2a2019`,n.fillRect(t+18+e*19,17,4,144),r.clearRect(t+18+e*19,17,4,144);n.fillStyle=`#b29058`,n.fillRect(t===9?112:137,117,6,38)}}else if(e===29){c(`#4e3b31`);for(let e=0;e<18;e++)n.fillStyle=e%2?`#57453d`:`#6e5544`,n.fillRect(e*14,0,13,256),n.fillStyle=`#322920`,n.fillRect(e*14,0,2,256);for(let e of[8,76,195,242])n.fillStyle=`#2e2420`,n.fillRect(0,e,256,8),n.fillStyle=`#867058`,n.fillRect(0,e,256,2);n.fillStyle=`#2c2523`,n.fillRect(125,0,6,256);for(let e=0;e<6;e++)n.beginPath(),n.ellipse(22+e*42,44,15,22,0,0,7),n.lineWidth=3,n.strokeStyle=`#ae9062`,n.stroke()}else if(e===30){c(`#dddacf`),n.strokeStyle=`#8b8a85`,n.lineWidth=3,n.strokeRect(2,2,252,252),n.fillStyle=`#544f49`,n.beginPath(),n.ellipse(90,128,76,114,0,0,7),n.fill(),n.strokeStyle=`#bbb6aa`;for(let e=1;e<11;e++)n.beginPath(),n.ellipse(90,128,e*7.5,e*11.3,0,0,7),n.stroke();n.fillStyle=`#bcbcb3`,n.fillRect(177,0,4,256),n.fillRect(75,103,30,50),n.fillStyle=`#28708a`,n.fillRect(191,23,51,16);for(let e=0;e<8;e++)n.fillStyle=`#928f82`,n.fillRect(191,132+e*10,47,5)}else e===31?(c(`#a29b90`),l((e,t,r)=>{if(n.fillStyle=r===0?`#6f4536`:`#353331`,n.fillRect(e+9,t+10,111,108),n.fillStyle=`#504942`,n.fillRect(e+12,t+75,105,36),n.fillStyle=`#6b655e`,n.fillRect(e+9,t+107,110,9),n.fillStyle=`#777067`,n.fillRect(e+70,t+23,9,84),n.fillStyle=`#554e49`,n.fillRect(e+10,t+10,109,16),n.fillStyle=`#857b70`,n.fillRect(e+8,t+9,6,100),r%2==0)for(let a=0;a<r*3+2;a++)for(let r=0;r<8;r++)n.fillStyle=i()<.42?`#a76042`:`#924934`,n.fillRect(e+10+r*13,t+112-a*6,12,5)}),lx(n,256,256,i,65,.32)):c(`#ffffff`);return[n,r]}var px=[[`كشري السلطان`,`#c8102e`,`#ffe14d`,`#e2c08a`,3],[`عصير قصب المعلم`,`#0b7a3b`,`#ffffff`,`#9ccc65`],[`صيدلية الشفا`,`#0a8f7a`,`#ffffff`,`#f4fbfa`],[`قهوة الندى`,`#5b3414`,`#ffd27a`,`#7a5a3a`,3],[`موبايلات الهرم`,`#1d3fbf`,`#ffffff`,`#5fd0ff`],[`مخبز رغيف وسكر`,`#b5651d`,`#fff3d6`,`#d99a4e`,1],[`عربية فول عم فلفل`,`#e07b00`,`#fff`,`#8fa84a`],[`حلواني الأمراء`,`#b0186b`,`#fff`,`#f7c6dd`],[`مكوجي الأمانة`,`#30506e`,`#fff`,`#dfe7ee`],[`سوبر ماركت ليمونة`,`#d0272a`,`#fff`,`#e8b64a`],[`جزارة الحاج علي`,`#8e1212`,`#fff`,`#c94a45`,2],[`كهربائيات لمبة`,`#f0b400`,`#1b1b1b`,`#ffe9a6`],[`مكتبة النور`,`#14637a`,`#fff`,`#cfe3e8`],[`ملابس العيلة`,`#5a2a82`,`#fff`,`#e8b7c8`,2],[`فاكهة أبو موزة`,`#2e7d32`,`#fff`,`#e58a1f`,1],[`كبدة ومخ`,`#b3261e`,`#ffe14d`,`#c07a4a`,3],[`حلاق الملوك`,`#1b2a49`,`#ffffff`,`#c9d3e2`,3],[`سنترال الكوثر`,`#006c9e`,`#fff`,`#ffd54a`],[`عطارة الأصيل`,`#6b4a1c`,`#ffe7b0`,`#a8742f`,1],[`فطير مشلتت`,`#c98a12`,`#3a1f00`,`#f0d08a`,3],[`ميكانيكي الحريف`,`#333a40`,`#ffb300`,`#8d979e`],[`نظارات الشروق`,`#0f4c5c`,`#fff`,`#d9eef2`],[``,`#8c8f92`,`#fff`,``],[``,`#5f7d8c`,`#fff`,``]],mx=[`SULTAN KOSHARY`,`MOALLEM CANE JUICE`,`SHIFA PHARMACY`,`NADA CAFÉ`,`PYRAMID MOBILE`,`BREAD & SUGAR BAKERY`,`AMM FELFEL FOUL CART`,`PRINCES PASTRY`,`AMANA PRESSING`,`LEMON SUPERMARKET`,`HAG ALI BUTCHER`,`LAMBA ELECTRICS`,`NOUR BOOKS`,`FAMILY CLOTHING`,`ABU MOZA FRUIT`,`LIVER & BRAINS`,`KINGS BARBER`,`KAWTHAR TELECOM`,`ASEEL SPICES`,`FETEER MESHALTET`,`EL HARIF AUTO REPAIR`,`SHOROUK OPTICAL`];function hx(e){let t=cx(512,256),n=cx(512,256),r=dv(e*77+3),[i,a,o,s,c=0]=px[e];if(t.fillStyle=`#b8aa94`,t.fillRect(0,0,512,256),lx(t,512,256,r,20,.3),i){let l=t.createLinearGradient(0,80,0,256);l.addColorStop(0,`#2a221c`),l.addColorStop(1,`#5e4c3a`),t.fillStyle=l,t.fillRect(16,78,480,178),n.fillStyle=`rgba(255,255,255,.55)`,n.fillRect(16,78,480,150);let u=()=>r()<.55?s:`hsl(${r()*360},55%,${40+r()*30}%)`;if(c===1)for(let e=0;e<3;e++)for(let n=0;n<9;n++){t.fillStyle=`#7a5a34`,t.fillRect(22+n*53,132+e*40,49,34),t.fillStyle=u();for(let r=0;r<12;r++)t.beginPath(),t.arc(29+n*53+r%6*7,138+e*40+(r/6|0)*11,6,0,7),t.fill()}if(c===2)for(let e=0;e<2;e++){t.fillStyle=`#9a9a9a`,t.fillRect(24,112+e*66,464,3);for(let n=30;n<470;n+=24)t.fillStyle=u(),t.beginPath(),t.moveTo(n+10,115+e*66),t.lineTo(n+22,124+e*66),t.lineTo(n+18,164+e*66),t.lineTo(n+2,164+e*66),t.lineTo(n-2,124+e*66),t.fill()}if(c===3){t.fillStyle=`#c9b48f`,t.fillRect(20,104,472,70),t.fillStyle=`rgba(0,0,0,.12)`;for(let e=20;e<490;e+=16)t.fillRect(e,104,1,70);t.fillStyle=s,t.fillRect(20,186,472,70),t.fillStyle=`rgba(255,255,255,.4)`,t.fillRect(20,186,472,5);for(let e=50;e<470;e+=46+r()*34)t.fillStyle=[`#2b3950`,`#6b2b2b`,`#e6e0d2`,`#38523a`][r()*4|0],t.beginPath(),t.roundRect(e-2,146,28,46,[8,8,0,0]),t.fill(),t.fillStyle=`#8a5a3c`,t.beginPath(),t.arc(e+12,137,9,0,7),t.fill(),t.fillStyle=`#33231b`,t.beginPath(),t.arc(e+12,135,9,Math.PI,Math.PI*2),t.fill()}for(let e=0;e<(c?0:3);e++){t.fillStyle=`rgba(20,14,8,.6)`,t.fillRect(24,120+e*38,464,4);for(let n=28;n<480;n+=13){t.fillStyle=r()<.55?s:`hsl(${r()*360},55%,${40+r()*30}%)`;let i=12+r()*15,a=120+e*38;t.fillRect(n,a-i,10,i),t.fillStyle=`rgba(252,237,194,.67)`,t.fillRect(n+1,a-i*.68,8,i*.31),t.fillStyle=`rgba(26,21,16,.35)`,t.fillRect(n+8,a-i,2,i),t.fillRect(n+2,a-i-2,6,3)}}t.fillStyle=c?`rgba(0,0,0,0)`:`rgba(30,22,16,.9)`,t.fillRect(200,110,84,146),n.fillStyle=`rgba(255,255,255,.4)`,n.fillRect(204,114,76,142),t.fillStyle=c?`rgba(0,0,0,0)`:`rgba(255,214,150,.35)`,t.fillRect(204,114,76,142);for(let e of[17,192,292,488])t.fillStyle=`#161a1e`,t.fillRect(e,81,9,175),t.fillStyle=`#a1a099`,t.fillRect(e+2,81,3,175),n.clearRect(e,80,9,176);let d=t.createLinearGradient(0,80,35,232);d.addColorStop(0,`rgba(18,19,21,.84)`),d.addColorStop(.46,`rgba(161,193,207,.25)`),d.addColorStop(1,`rgba(34,40,49,.19)`),t.fillStyle=d,t.fillRect(19,81,472,172),t.fillStyle=`rgba(213,237,255,.17)`;for(let e of[65,343])t.beginPath(),t.moveTo(e,84),t.lineTo(e+70,84),t.lineTo(e+6,244),t.lineTo(e-26,244),t.fill();t.fillStyle=`#f6e9c5`,n.fillStyle=`#fff`;for(let e of[42,316])t.fillRect(e,94,140,4),n.fillRect(e,94,140,4);if(t.fillStyle=`#25211f`,t.fillRect(0,0,512,81),t.fillStyle=a,t.fillRect(5,3,502,74),t.lineWidth=2,t.strokeStyle=o,e%3==0?t.strokeRect(11,8,490,64):(t.fillStyle=o,t.fillRect(6,72,500,3)),t.fillStyle=o,t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.font=e%3?`700 45px "Readex Pro Variable"`:`51px Rakkas`,t.shadowColor=`rgba(0,0,0,.54)`,t.shadowOffsetY=2,t.fillText(i,256,29,e===2?358:465),t.shadowOffsetY=0,t.direction=`ltr`,t.font=`700 16px "Readex Pro Variable"`,t.fillText(mx[e],256,60,425),e===2)for(let e of[45,467])t.fillRect(e-6,18,12,42),t.fillRect(e-21,33,42,12);n.fillStyle=`rgba(255,255,255,.95)`,n.fillRect(5,3,502,74)}else for(let e of[18,268]){t.fillStyle=a,t.fillRect(e,60,226,196),t.fillStyle=`rgba(0,0,0,.18)`;for(let n=62;n<256;n+=9)t.fillRect(e,n,226,3);t.fillStyle=`rgba(255,255,255,.12)`;for(let n=66;n<256;n+=9)t.fillRect(e,n,226,2);t.strokeStyle=[`#c0392b`,`#2456a8`][r()*2|0],t.lineWidth=5,t.font=`600 40px "Readex Pro Variable"`,t.fillStyle=`rgba(180,30,30,.6)`,t.textAlign=`center`;let n=r()<.5;t.fillText(n?`للإيجار`:`ممنوع الركن`,e+113,170,215),t.font=`700 18px "Readex Pro Variable"`,t.fillText(n?`FOR RENT`:`NO PARKING`,e+113,202,210)}return t.fillStyle=`rgba(0,0,0,.35)`,t.fillRect(0,246,512,10),[t,n]}var gx=[[`كمبوند لا لا لاند`,`استلام ٢٠٤٧ إن شاء الله`,`#0e6b57`,`#ffffff`,`#ffd65a`],[`على بعد ٥ دقايق`,`من كل حاجة (بالهليكوبتر)`,`#f3e7cf`,`#7a2e12`,`#1d6f8a`],[`مقدم ٠٪`,`وقسط على ٤٠ سنة وعيالك يكملوا`,`#142850`,`#ffffff`,`#ff9d2e`],[`شاي أبو فتلة`,`عشان الزحمة طويلة`,`#9e1b1b`,`#fff3d6`,`#ffc93c`],[`مروحة العمدة`,`هوا يجيب من الآخر`,`#0a7bb5`,`#ffffff`,`#ffe14d`],[`جبنة الريف`,`طعم بيت ستك`,`#fff6df`,`#1d6b2f`,`#d8432c`],[`بطاريات الفارس`,`تدور من أول سلف`,`#f2b705`,`#1a1a1a`,`#c8102e`],[`المساحة دي للإيجار`,`من أيام الملك فاروق`,`#e9e4d8`,`#3a3a3a`,`#8a8a8a`]],_x=[`LA LA LAND  •  HANDOVER 2047, WE HOPE`,`EVERYTHING IN 5 MINUTES  •  BY HELICOPTER`,`0% DOWN  •  40 YEARS, THEN YOUR KIDS PAY`,`ABU FETLA TEA  •  FOR LONG TRAFFIC JAMS`,`OMDA FANS  •  A PROPER BREEZE`,`REEF CHEESE  •  JUST LIKE GRANDMA’S`,`FARES BATTERIES  •  START ON THE FIRST TRY`,`FOR RENT SINCE THE DAYS OF KING FAROUK`];function vx(e){let t=cx(512,256),n=cx(512,256),r=dv(e*31+9),[i,a,o,s,c]=gx[e];if(t.fillStyle=o,t.fillRect(0,0,512,256),t.fillStyle=c,e<3){for(let e=0;e<9;e++)t.fillRect(e*60-10,210-r()*50,46,80);t.fillStyle=`rgba(255,255,255,.35)`;for(let e=0;e<60;e++)t.fillRect(e%20*26+4,190+(e/20|0)*20,8,10)}else t.beginPath(),t.arc(70,256,110,0,7),t.fill(),t.beginPath(),t.arc(480,0,70,0,7),t.fill();return t.textAlign=`center`,t.textBaseline=`middle`,t.direction=`rtl`,t.fillStyle=s,t.font=`84px Rakkas`,t.fillText(i,256,82,480),t.font=`600 34px "Readex Pro Variable"`,t.fillText(a,256,150,470),t.direction=`ltr`,t.font=`700 16px "Readex Pro Variable"`,t.fillText(_x[e],256,185,457),t.strokeStyle=`rgba(0,0,0,.55)`,t.lineWidth=8,t.strokeRect(2,2,508,252),lx(t,512,256,r,6,.12),n.fillStyle=`rgba(255,255,255,.7)`,n.fillRect(0,0,512,256),[t,n]}function yx(e,t,n,r){let i=new Uint8Array(t*n*4*e.length);e.forEach(([e,r],a)=>{let o=e.getImageData(0,0,t,n).data,s=r.getImageData(0,0,t,n).data;for(let e=0;e<n;e++)for(let r=0;r<t;r++){let c=((n-1-e)*t+r)*4,l=(a*t*n+e*t+r)*4;i[l]=o[c],i[l+1]=o[c+1],i[l+2]=o[c+2],i[l+3]=s[c+3]}});let a=new ir(i,t,n,e.length);return a.format=w,a.colorSpace=mt,a.wrapS=a.wrapT=ar,a.minFilter=c,a.magFilter=o,a.generateMipmaps=!0,a.anisotropy=r,a.needsUpdate=!0,a}async function bx(e,t){let n=[];for(let e=0;e<32;e++)n.push(fx(e,256)),e%6==5&&(t(e/64),await new Promise(e=>setTimeout(e)));let r=yx(n,256,256,e),i=[];for(let e=0;e<px.length+gx.length;e++)i.push(e<px.length?hx(e):vx(e-px.length)),e%6==5&&(t((32+e)/64),await new Promise(e=>setTimeout(e)));let a=yx(i,512,256,e),o=cx(256,256),s=dv(5),l=o.createImageData(256,256),u=Array.from({length:4},(e,t)=>{let n=8<<t;return Array.from({length:n*n},()=>s())});for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;for(let r=0;r<4;r++){let i=8<<r,a=t/256*i,o=e/256*i,s=a|0,c=o|0,l=a-s,d=o-c,f=u[r],p=(e,t)=>f[t%i*i+e%i];n+=((p(s,c)*(1-l)+p(s+1,c)*l)*(1-d)+(p(s,c+1)*(1-l)+p(s+1,c+1)*l)*d)/(1<<r)}let r=n/1.875,i=(e*256+t)*4;l.data[i]=r*255,l.data[i+1]=s()*255,l.data[i+2]=(s()*.35+r*.65)*255,l.data[i+3]=255}o.putImageData(l,0,0);let d=new cl(o.canvas);return d.wrapS=d.wrapT=ar,d.anisotropy=e,d.generateMipmaps=!0,d.minFilter=c,{facades:r,shops:a,noise:d}}var xx=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,Sx={pause:xx(`<path d="M8 5v14M16 5v14"/>`),map:xx(`<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>`),radio:xx(`<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`),ac:xx(`<path d="M12 2v20M3.4 7l17.2 10M20.6 7 3.4 17M9 3.5 12 6l3-2.5M9 20.5 12 18l3 2.5"/>`),cam:xx(`<path d="M3 7h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.6"/>`),heat:xx(`<path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4.5 4.5 0 1 1-4 0zM12 9v8"/>`),fuel:xx(`<path d="M4 21V4h10v17M3 21h12M6.500 7.500h5v4h-5zM14 11h3v6.500a1.700 1.700 0 0 0 3.400 0V9L17 5.500"/>`),gas:xx(`<path d="M12 19V6M6 11l6-6 6 6"/>`),brk:xx(`<path d="M6 6h12v12H6z"/>`),horn:xx(`<path d="M3 10v4h4l6 5V5L7 10zM17 8.500a5 5 0 0 1 0 7M20 6a9 9 0 0 1 0 12"/>`),hnd:xx(`<circle cx="12" cy="12" r="8"/><path d="M12 7.500v5.500M12 16.200v.3"/>`),dmg:xx(`<path d="M3 16v-3l3-1 2-4h7l3 4 3 1v3h-3M9 16h6"/><circle cx="7" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/>`)},Cx={stick:[`سحب`,`Slide`],wheel:[`دريكسيون`,`Wheel`],arrows:[`أسهم`,`Arrows`],tilt:[`ميل`,`Tilt`]},wx=Object.keys(Cx),Tx={mirror:[`إيد شمال`,`Left-handed`],auto:[`بنزين تلقائي`,`Auto gas`],assist:[`مساعدة في التوجيه`,`Steering assist`],vibrate:[`اهتزاز`,`Vibration`]},Ex=`zahma.touch.v1`,e5=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,t5=e5(`<circle cx="12" cy="12" r="10"/><path d="M2 11Q12 8 22 11M12 14v8"/><circle cx="12" cy="12" r="2.4"/><path class="mark" d="M11 2h2"/>`),n5=e5(`<path d="M15 5l-7 7 7 7"/>`),r5={stick:e5(`<path d="M6 8l-4 4 4 4m12-8 4 4-4 4"/><circle cx="12" cy="12" r="3"/>`),wheel:t5,arrows:e5(`<path d="M8 6l-6 6 6 6m8-12 6 6-6 6"/>`),tilt:e5(`<rect x="4" y="7" width="16" height="10" rx="2" transform="rotate(-24 12 12)"/><path d="M2 8q0-5 6-5M16 21q6 0 6-5"/>`),lamp:e5(`<path d="M12 5q10 0 10 7t-10 7q-3-7 0-14ZM2 6h5M1 10h5M1 14h5M2 18h5"/>`),call:e5(`<path d="M6 3q1-1 2 1l2 4-2 3q2 4 5 5l3-2 5 3q1 2-3 4C11 22 2 12 3 6Z"/><path d="M15 3q5 1 6 6M15 7l2 2"/>`),setup:e5(`<path d="M3 7h3m4 0h11M3 17h10m4 0h4"/><circle cx="8" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>`),gas:Sx.gas,brake:Sx.brk,horn:Sx.horn,hand:e5(`<path d="M4 5q-5 7 0 14M20 5q5 7 0 14"/><circle cx="12" cy="12" r="7"/><path d="M12 9v3m0 3v.1"/>`)},i5={steer:[`توجيه`,`Steer`],gas:[`بنزين`,`Gas`],brake:[`فرامل ورجوع`,`Brake and reverse`],horn:[`كلاكس`,`Horn`],hand:[`فرامل اليد`,`Handbrake`],lamp:[`النور العالي`,`High beams`],call:[`اتصل بالزبون`,`Call passenger`],setup:[`التحكّم باللمس`,`Touch controls`]},a5=Object.keys(i5),o5=e=>e===`steer`||e===`lamp`||e===`call`||e===`setup`,s5=e=>e===`gas`||e===`brake`,c5=(e,t)=>Math.sign(e)*J((Math.abs(e)-t)/(1-t)),l5=()=>screen.orientation?.angle??window.orientation??0,u5=class{ui;game;el=document.createElement(`div`);prefs=function(){let e={mode:X.steer===`tilt`?`tilt`:`stick`,size:100,opacity:90,mirror:!1,auto:X.auto,assist:!1,vibrate:!0,layout:{}};try{let t=JSON.parse(localStorage.getItem(Ex)||`{}`);wx.includes(t.mode)&&(e.mode=t.mode);for(let n of Object.keys(Tx))typeof t[n]==`boolean`&&(e[n]=t[n]);Number.isFinite(t.size)&&(e.size=J(t.size,80,125)),Number.isFinite(t.opacity)&&(e.opacity=J(t.opacity,35,100)),t.layout&&typeof t.layout==`object`&&!Array.isArray(t.layout)&&(e.layout=t.layout)}catch{}return e}();boxes={};fingers=[];unit=80;left=0;top=0;width=0;height=0;portrait=!1;visible=!1;idle=0;cruising=!1;set auto(e){this.cruising!==e&&(this.cruising=e,this.el.classList.toggle(`tc-auto`,e))}get auto(){return this.cruising}reverse=!1;ramp=0;filtered=0;lastTap=-1e3;tapX=0;tapY=0;back=0;lastPulse=0;hornTap=!1;mode=`stick`;dial;sensor;center;angle=l5();sensorTimeout=0;panel=document.createElement(`dialog`);editing=!1;drag;get busy(){return this.panel.open}look=0;beams=!1;constructor(e,t){this.ui=e,this.game=t,this.el.className=`touch hide`,this.el.dir=`ltr`,this.panel.className=`tc-panel`,e.prepend(this.el,this.panel);for(let e of a5){let t=document.createElement(`div`);t.className=`tc-key tc-`+e,t.dataset.b=e,e!==`steer`&&(t.innerHTML=(s5(e)?`<i></i>`:``)+r5[e]+(e===`brake`?`<b>R</b>`:``)),this.boxes[e]={key:e,el:t,x:0,y:0,w:0,h:0},this.el.append(t)}this.el.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),this.el.addEventListener(`pointermove`,e=>this.move(e)),this.el.addEventListener(`pointerup`,e=>this.release(e,!0)),this.el.addEventListener(`pointercancel`,e=>this.release(e,!1)),this.el.addEventListener(`lostpointercapture`,e=>this.release(e,!1)),this.el.addEventListener(`pointerdown`,e=>{this.editing&&this.startDrag(e)}),addEventListener(`resize`,()=>{this.reset(),(this.visible||this.busy)&&this.layout(),this.visible&&!this.busy&&this.wake(),this.angle!==l5()&&this.recenter()}),screen.orientation?.addEventListener?.(`change`,()=>this.recenter())}show(e){this.visible=e,this.reset(),this.el.classList.toggle(`hide`,!e),this.ui.classList.toggle(`istouch`,this.game.inp.touch),e&&(this.layout(),this.wake()),this.listen()}wake(){clearTimeout(this.idle),this.el.classList.remove(`tc-idle`),this.fingers.length||(this.idle=window.setTimeout(()=>this.el.classList.add(`tc-idle`),4200))}reset(){this.fingers.length=0,this.hornTap=!1,this.drag=void 0,this.auto=!1,this.ramp=this.filtered=this.look=this.back=0,this.lastTap=-1e3,clearTimeout(this.idle);for(let e of a5){let t=this.boxes[e].el;t.classList.remove(`tc-held`,`tc-drag`),s5(e)&&t.style.removeProperty(`--pressure`)}this.resetSteer()}resetSteer(){this.boxes.steer.el.style.transform=``,this.dial&&(this.dial.style.transform=``),this.boxes.steer.el.removeAttribute(`data-turn`)}layoutKey(e){return(this.portrait?`portrait`:`wide`)+`.`+this.mode+`.`+e}place(e){e.el.style.left=e.x-e.w/2+`px`,e.el.style.top=e.y-e.h/2+`px`}layout(){let e=this.el.getBoundingClientRect();this.left=e.left,this.top=e.top;let t=this.width=e.width,n=this.height=e.height;if(!t||!n)return;let r=this.prefs;this.portrait=n>t,this.mode=r.mode===`tilt`&&this.sensor===void 0&&!this.busy?`stick`:r.mode;let i=this.mode===`wheel`,a=this.portrait?Math.min(96,t*.205,n*.15):Math.min(96,t*.124,n*.216),o=this.unit=Math.max(47,Math.min(a*r.size/100,t*(this.portrait?.227:.14),n*(i?.215:.258),116)),s=Math.max(6,o*.115),c=o*.94,l=Math.max(44,o*.625);this.el.style.setProperty(`--tc-alpha`,String(r.opacity/100)),this.el.style.setProperty(`--tc-u`,o+`px`);let u=this.boxes.steer.el;u.dataset.mode=this.mode,u.innerHTML=this.mode===`wheel`?t5:this.mode===`arrows`?`<i>${n5}</i><i>${n5}</i>`:`${n5}<i>${this.mode===`tilt`?r5.tilt:t5}</i>${n5}`,this.dial=u.querySelector(this.mode===`wheel`?`svg`:`i`);let d=(e,i,a,o,s)=>{let c=this.boxes[e];c.w=o,c.h=s,c.x=o5(e)===r.mirror?t-i:i,c.y=n-a,c.el.style.width=o+`px`,c.el.style.height=s+`px`,c.el.setAttribute(`aria-label`,Z(i5[e])),this.place(c)},f=Math.max(2.08*o,l*3+10),p=i?o*1.78:Math.max(50,o*.92),m=p/2+(i?0:o*.15);d(`steer`,f/2,m,i?p:f,p);let h=m+p/2+s+l/2;d(`lamp`,l/2,h,l,l),d(`call`,f/2,h,l,l),d(`setup`,f-l/2,h,l,l),d(`gas`,c/2,.76*o,c,1.52*o),d(`brake`,c*1.5+s,.585*o,c,1.17*o);let g=Math.max(44,o*.7);d(`horn`,c/2,1.52*o+s+g/2,c,g),d(`hand`,c*1.5+s,1.17*o+s+g/2,c,g);for(let e of a5){let i=r.layout[this.layoutKey(e)];if(!Array.isArray(i)||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let a=this.boxes[e];this.moveBox(a,o5(e)===r.mirror?t-i[0]*o:i[0]*o,n-i[1]*o)}this.busy&&!this.editing&&this.preview()}hit(e,t,n){let r,i=1/0;for(let a of a5){let o=this.boxes[a],s=Math.max(0,Math.abs(e-o.x)-o.w/2),c=Math.max(0,Math.abs(t-o.y)-o.h/2),l=s*s+c*c;l<=n*n&&l<i&&(r=a,i=l)}return r}down(e){if(!this.visible||e.button!==0||this.game.state!==`play`)return;let t=e.clientX-this.left,n=e.clientY-this.top,r=this.hit(t,n,12)??`look`;if(r===`look`&&this.mode===`stick`&&(this.prefs.mirror?this.width-t:t)<this.width*.455&&n>this.height*.34&&(r=`steer`),r===`steer`&&this.fingers.some(e=>e.role===`steer`))return;e.preventDefault(),this.el.setPointerCapture(e.pointerId);let i=this.boxes.steer,a={id:e.pointerId,role:r,x:t,y:n,value:0,angle:Math.atan2(n-i.y,t-i.x),start:e.timeStamp,moved:!1};this.fingers.push(a),this.wake(),r!==`look`&&this.boxes[r].el.classList.add(`tc-held`),r===`steer`?this.mode===`tilt`?this.recenter():(this.prefs.auto&&this.game.pl.v>=0&&(this.auto=!0),this.steer(a,t,n)):s5(r)?this.press(a,t,n):r===`horn`?this.hornTap=!0:r===`hand`?this.auto=!1:r===`lamp`?(this.beams=!this.beams,this.boxes.lamp.el.classList.toggle(`tc-lit`,this.beams)):r===`call`?this.call():r===`look`&&(e.timeStamp-this.lastTap<340&&Math.hypot(this.tapX-t,this.tapY-n)<38?(this.look=Math.PI,this.back=1.2,this.lastTap=-1e3,a.moved=!0):this.back=this.look=0)}move(e){if(this.editing){let t=this.drag;t?.id===e.pointerId&&this.moveBox(t.box,e.clientX-t.dx,e.clientY-t.dy);return}let t=this.fingers.find(t=>t.id===e.pointerId);if(!t)return;let n=e.clientX-this.left,r=e.clientY-this.top;t.role===`steer`?this.steer(t,n,r):s5(t.role)?this.press(t,n,r):t.role===`look`&&Math.hypot(n-t.x,r-t.y)>6&&(t.moved=!0,this.back=0,this.look=J((t.x-n)*Math.PI/Math.min(230,this.width*.4),-Math.PI,Math.PI))}release(e,t){if(this.drag?.id===e.pointerId){let e=this.drag.box;e.el.classList.remove(`tc-drag`),this.drag=void 0,t?(this.prefs.layout[this.layoutKey(e.key)]=[(o5(e.key)===this.prefs.mirror?this.width-e.x:e.x)/this.unit,(this.height-e.y)/this.unit],this.store()):this.layout()}let n=this.fingers.findIndex(t=>t.id===e.pointerId);if(n<0)return;if(!t){this.reset(),this.wake();return}let r=this.fingers[n];this.fingers.splice(n,1),r.role===`look`?!r.moved&&e.timeStamp-r.start<250&&(this.lastTap=e.timeStamp,this.tapX=r.x,this.tapY=r.y):(this.unpress(r.role),r.role===`steer`&&this.resetSteer(),r.role===`setup`&&this.open()),!this.fingers.length&&!this.busy&&this.wake()}unpress(e){let t=this.boxes[e],n=this.fingers.find(t=>t.role===e);n||t.el.classList.remove(`tc-held`),s5(e)&&t.el.style.setProperty(`--pressure`,String(n?.value??0))}press(e,t,n){let r=e.role,i=this.boxes[r],a=this.boxes[r===`gas`?`brake`:`gas`];Math.hypot(t-a.x,n-a.y)+9<Math.hypot(t-i.x,n-i.y)&&(Math.abs(n-a.y)<a.h*.75||Math.abs(t-a.x)<a.w*.55)&&(e.role=a.key,this.unpress(r),a.el.classList.add(`tc-held`));let o=this.boxes[e.role];e.value=J(.87+(o.y-n)/o.h*1.58,.08,1),o.el.style.setProperty(`--pressure`,e.value.toFixed(3)),this.auto=this.prefs.auto&&e.role===`gas`}steer(e,t,n){let r=this.boxes.steer;if(this.mode===`stick`){let i=Math.min(this.unit*.78,Math.max(25,(t<e.x?e.x:this.width-e.x)-4)),a=J(t-e.x,-i,i);e.x=t-a,e.value=c5(a/i,.058);let o=this.portrait?this.width/2:this.width*.42,s=this.prefs.mirror?J(e.x,this.width-o+r.w*.45,this.width-r.w*.37):J(e.x,r.w*.37,o-r.w*.45),c=J(n,Math.min(r.y,this.height*.58+r.h/2),this.height-r.h*.5);r.el.style.transform=`translate(${s-r.x}px,${c-r.y}px)`,this.dial.style.transform=`translateX(${e.value*r.w*.285}px)`}else if(this.mode===`arrows`)e.value=t>r.x?1:-1,r.el.dataset.turn=e.value>0?`right`:`left`;else if(this.mode===`wheel`){let i=Math.atan2(n-r.y,t-r.x);Math.hypot(e.x-r.x,e.y-r.y)<r.w*.16?e.value=J((t-e.x)/(r.w*.42),-1,1):Math.hypot(t-r.x,n-r.y)>r.w*.12&&(e.value=J(e.value+uv(e.angle,i)/1.65,-1,1)),e.angle=i,this.dial.style.transform=`rotate(${e.value*1.65}rad)`}}read(e,t,n){let r=0,i=0,a=0,o=this.hornTap,s=!1;for(let t=0;t<this.fingers.length;t++){let n=this.fingers[t];if(!this.el.hasPointerCapture(n.id))return this.reset(),this.wake(),!1;switch(n.role){case`steer`:r=n.value;break;case`gas`:i=Math.max(i,n.value);break;case`brake`:a=Math.max(a,n.value);break;case`hand`:e.hand=!0;break;case`horn`:o=!0;break;case`look`:s=!0}}this.hornTap=!1,s||(this.back?(this.back=Math.max(0,this.back-t),this.back||(this.look=0)):this.look=Math.abs(this.look)<.01?0:this.look*Math.exp(-t*13)),this.auto&&(a||e.hand||this.game.offer)&&(this.auto=!1);let c=n.v<-.25;this.reverse!==c&&(this.reverse=c,this.boxes.brake.el.classList.toggle(`tc-reverse`,this.reverse)),e.brake=Math.max(e.brake,a),e.gas=e.brake?0:Math.max(e.gas,i||+!!this.auto);let l=cv(5,27,Math.abs(n.v));if(this.mode===`tilt`&&(r=c5(((this.sensor??0)-(this.center??0))/27,.055)),this.mode===`arrows`){let e=r&&r*this.ramp>=0?3.5-l*2:9;this.ramp+=J(r-this.ramp,-e*t,e*t),r=this.ramp}else r*=.62-.32*l+(.38+.32*l)*Math.abs(r);(!r||this.filtered*r<0)&&(this.filtered=0),this.filtered=lv(this.filtered,r,60-l*38,t);let u=n.hit;if(this.prefs.assist&&!r&&u&&n.on&&n.v>5&&!e.hand&&Math.abs(n.yaw)<.22){let e=u.tz*n.hx-u.tx*n.hz;Math.abs(e)<.16&&(r=J(e*Math.sign(u.tx*n.hx+u.tz*n.hz)*.82,-.065,.065))}else r=this.filtered;return e.steer||=r,o}pulse(e){if(!this.visible||!this.prefs.vibrate||!navigator.vibrate)return;let t=e===`pickup`,n=e===`crash`||e===`wall`?48:e===`bump`||e===`edge`?12:0;!t&&(!n||performance.now()-this.lastPulse<160)||(this.lastPulse=performance.now(),navigator.vibrate(t?[16,45,16]:n))}call(){let e=this.game,t=e.pl;if(e.offer){e.answer(`yes`);return}if(e.ride){let t=e.ride;e.snd.speak(t.ty.voice,14),e.ui.news([`فاضل ${v8(t.left)} على ${t.to[0]}`,`${v8(t.left)} to ${t.to[1]}`],!0);return}let n=1/0,r=0,i=0;for(let a of e.hails){let e=a.p.x-t.x,o=a.p.z-t.z,s=Math.hypot(e,o);a.cool<=0&&s<n&&(n=s,r=a.ty.voice,i=uv(t.h,Math.atan2(o,e)))}if(!isFinite(n)){e.ui.news([`مفيش زباين قريبين دلوقتي`,`No passengers nearby yet`],!0);return}e.snd.speak(r,10);let a=Math.abs(i)>2.36?[`وراك`,`behind you`]:Math.abs(i)<.78?[`قدامك`,`ahead`]:i>0?[`على يمينك`,`on your right`]:[`على شمالك`,`on your left`];e.ui.news([`أقرب زبون ${a[0]} على بُعد ${v8(n)}`,`Nearest pickup · ${v8(n)} ${a[1]}`],!0)}recenter(){this.angle=l5(),this.center=void 0,this.sensor=void 0,this.listen()}onTilt=e=>{if(e.beta===null||e.gamma===null)return;let t=l5(),n=t===90?e.beta:t===270||t===-90?-e.beta:t===180?-e.gamma:e.gamma;if(!Number.isFinite(n))return;let r=this.sensor===void 0;if(this.sensor=n,this.center??=n,r&&(clearTimeout(this.sensorTimeout),this.visible&&!this.busy&&this.mode!==`tilt`&&(this.reset(),this.layout()),this.status(Z([`اتظبط. دوس على الموبايل عشان تظبطه تاني`,`Centered. Tap the phone to recenter`]))),this.mode===`tilt`){let e=this.busy?this.panel.querySelector(`.tc-sample .tc-steer i`):this.dial;e&&(e.style.transform=`rotate(${J(n-this.center,-28,28)}deg)`)}};status(e){let t=this.panel.querySelector(`output`);t&&(t.textContent=e)}listen(){clearTimeout(this.sensorTimeout),removeEventListener(`deviceorientation`,this.onTilt),this.prefs.mode===`tilt`?(this.visible||this.busy)&&(addEventListener(`deviceorientation`,this.onTilt),this.sensor===void 0&&(this.status(Z([`ثبّت الموبايل زي ما هتسوق`,`Hold the phone in driving position`])),this.sensorTimeout=window.setTimeout(()=>{let e=[`الميل مش متاح. اسحب عشان تلف`,`No motion signal. Slide to steer`];this.status(Z(e)),this.visible&&!this.busy&&this.game.ui.news(e,!0)},2200))):this.sensor=this.center=void 0}async calibrate(){try{let e=window.DeviceOrientationEvent;if(e?.requestPermission&&await e.requestPermission()!==`granted`)throw Error();this.recenter()}catch{this.sensor=void 0,clearTimeout(this.sensorTimeout),this.status(Z([`اسمح بالوصول للحركة أو اختار السحب`,`Allow motion access or use Slide`]))}}store(){try{localStorage.setItem(Ex,JSON.stringify(this.prefs))}catch{}}moveBox(e,t,n){let r=o5(e.key)!==this.prefs.mirror,i=this.portrait?this.width*.5:this.width*.31,a={...e,x:J(t,(r?0:this.width-i)+e.w/2,(r?i:this.width)-e.w/2),y:J(n,Math.max(this.height*(this.portrait?.45:.28),this.portrait?214:r?this.height>424?245:132:65)+e.h/2,this.height-e.h/2)};a5.some(t=>t!==e.key&&((e,t,n)=>Math.abs(e.x-t.x)<(e.w+t.w)/2+n&&Math.abs(e.y-t.y)<(e.h+t.h)/2+n)(a,this.boxes[t],3))||(e.x=a.x,e.y=a.y,this.place(e))}startDrag(e){if(this.drag)return;let t=this.hit(e.clientX-this.left,e.clientY-this.top,4);if(!t)return;this.el.setPointerCapture(e.pointerId);let n=this.boxes[t];this.drag={id:e.pointerId,box:n,dx:e.clientX-n.x,dy:e.clientY-n.y},n.el.classList.add(`tc-drag`)}preview(){let e=this.panel.querySelector(`.tc-preview`),t=this.el.cloneNode(!0);t.className=`touch tc-sample`,t.style.width=this.width+`px`,t.style.height=this.height+`px`;let n=Math.min((e.clientWidth-10)/this.width,(e.clientHeight-10)/this.height);t.style.left=(e.clientWidth-this.width*n)/2+`px`,t.style.top=e.clientHeight-this.height*n-5+`px`,t.style.transform=`scale(${n})`,e.replaceChildren(t)}open(){if(this.busy)return;this.reset();let e=this.game,t=this.prefs,n=this.panel,r=e.state===`play`;r&&(e.state=`pause`,e.snd.my(0,!1),e.snd.pause(!0));let i=Object.keys(Tx),a=(e,n,r,i)=>`<label>${Z(n)}<input type="range" min="${r}" max="${i}" value="${t[e]}" data-range="${e}"><b>${g8(t[e])}%</b></label>`;n.innerHTML=`<header><h2>${Z(i5.setup)}</h2><button class="btn pri" data-done>${Z([`تمام`,`Done`])}</button></header>
      <section><div class="tc-pick">${wx.map(e=>`<button data-mode="${e}">${r5[e]}${Z(Cx[e])}</button>`).join(``)}</div>
      <div class="tc-cal"><button class="btn">${Z([`ظبّط الميل`,`Calibrate`])}</button><output></output></div>
      <div class="tc-options">${i.map(e=>`<button data-option="${e}">${Z(Tx[e])}<i></i></button>`).join(``)}</div>
      ${a(`size`,[`الحجم`,`Size`],80,125)}${a(`opacity`,[`الوضوح`,`Opacity`],35,100)}
      <p>${Z([`اسحب لفوق عشان تدوس أكتر. دوس مرتين في النص عشان تبص وراك.`,`Slide up for more pedal pressure. Double-tap the road to look back.`])}</p></section>
      <aside><div class="tc-preview"></div><button class="btn" data-edit>${Z([`حرّك الأزرار`,`Move controls`])}</button></aside>
      <div class="tc-tools"><button class="btn" data-reset>${Z([`رجّع الأصلي`,`Reset`])}</button><b>${Z([`اسحب الأزرار`,`Drag controls`])}</b><button class="btn pri" data-finish>${Z([`تمام`,`Done`])}</button></div>`;let o=e=>n.querySelector(e);n.showModal(),n.append(this.el),this.el.classList.remove(`hide`,`tc-idle`);let s=()=>{for(let e of wx)o(`[data-mode="${e}"]`).setAttribute(`aria-pressed`,String(e===t.mode));for(let e of i)o(`[data-option="${e}"]`).setAttribute(`aria-pressed`,String(t[e]));o(`.tc-cal`).hidden=t.mode!==`tilt`,this.layout(),this.store()},c=e=>{this.drag=void 0,this.editing=e,n.classList.toggle(`tc-edit`,e),s()},l=()=>{this.ui.prepend(this.el),n.close(),n.replaceChildren(),r&&(e.snd.pause(!1),e.state=`play`),this.show(this.visible)};for(let e of wx)o(`[data-mode="${e}"]`).onclick=()=>{t.mode=e,s(),e===`tilt`?this.calibrate():this.listen()};for(let e of i)o(`[data-option="${e}"]`).onclick=()=>{t[e]=!t[e],s(),e===`vibrate`&&t.vibrate&&navigator.vibrate?.(18)};navigator.vibrate||(o(`[data-option=vibrate]`).disabled=!0);for(let e of[`size`,`opacity`]){let n=o(`[data-range="${e}"]`);n.oninput=()=>{t[e]=+n.value,n.nextElementSibling.textContent=g8(t[e])+`%`,s()}}o(`.tc-cal button`).onclick=()=>void this.calibrate(),o(`[data-edit]`).onclick=()=>c(!0),o(`[data-finish]`).onclick=()=>c(!1),o(`[data-reset]`).onclick=()=>{for(let e of a5)delete t.layout[this.layoutKey(e)];s()},o(`[data-done]`).onclick=l,n.oncancel=e=>{e.preventDefault(),this.editing?c(!1):l()},s(),this.listen()}},d5=[``,``,``,`KeyC`,`KeyF`,`KeyR`,``,``,`KeyM`,`Escape`,``,``,`Digit1`,`Digit3`,``,`Digit2`],f5=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyW`,`KeyS`,`KeyA`,`KeyD`,`Space`,`KeyH`,`ShiftLeft`,`ShiftRight`]),p5=class{k=new Set;ctl={steer:0,gas:0,brake:0,hand:!1};horn=!1;on=()=>{};touch=matchMedia(`(pointer:coarse)`).matches||new URLSearchParams(location.search).has(`touch`);controls;pad=!1;pb=[];playing=!1;game;useTouch(e){this.touch!==e&&(this.touch=e,this.controls?.show(e&&this.playing))}constructor(){addEventListener(`keydown`,e=>{e.target?.closest?.(`input,textarea,dialog,[contenteditable]`)||(e.code!==`Space`||e.target?.tagName!==`BUTTON`)&&(f5.has(e.code)&&e.preventDefault(),e.repeat||(this.useTouch(!1),this.k.add(e.code),this.on(e.code)))}),addEventListener(`keyup`,e=>this.k.delete(e.code));let e=()=>{this.clear(),this.controls?.reset()};addEventListener(`blur`,e),addEventListener(`pagehide`,e),addEventListener(`orientationchange`,e),screen.orientation?.addEventListener?.(`change`,e),document.addEventListener(`visibilitychange`,e),document.addEventListener(`freeze`,e),addEventListener(`contextmenu`,e=>e.preventDefault())}mount(e,t){this.game=t;let n=()=>this.controls??=new u5(e,t);(this.touch||navigator.maxTouchPoints)&&n(),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&(n(),this.useTouch(!0)),this.playing&&this.touch&&!this.controls?.busy&&(e.target===t.r.domElement||e.target===this.controls?.el)&&this.controls?.down(e)},!0)}clear(){this.k.clear(),this.horn&&this.game?.snd.my(0,!1),this.horn=this.ctl.hand=!1,this.ctl.steer=this.ctl.gas=this.ctl.brake=0}show(e){e||this.clear(),this.playing=e,this.controls?.show(e&&this.touch)}read(e=1/60,t){let n=this.k,r=this.ctl;r.steer=+(n.has(`ArrowRight`)||n.has(`KeyD`))-(n.has(`ArrowLeft`)||n.has(`KeyA`)),r.gas=+(n.has(`ArrowUp`)||n.has(`KeyW`)),r.brake=+(n.has(`ArrowDown`)||n.has(`KeyS`)),r.hand=n.has(`Space`),this.horn=n.has(`KeyH`)||n.has(`ShiftLeft`)||n.has(`ShiftRight`);let i=navigator.getGamepads?.(),a=i?.[0]||i?.find(Boolean);if(this.pad=!!a,a){let e=Math.abs(a.axes[0])>.12?a.axes[0]:0,t=a.buttons[7]?.value||0,n=a.buttons[6]?.value||0;(e||t>.05||n>.05||a.buttons[0]?.pressed||a.buttons[2]?.pressed)&&this.useTouch(!1),e&&(r.steer=e),r.gas=Math.max(r.gas,t),r.brake=Math.max(r.brake,n),r.hand||=!!a.buttons[0]?.pressed,this.horn||=!!a.buttons[2]?.pressed;for(let e=0;e<d5.length;e++){if(!d5[e])continue;let t=!!a.buttons[e]?.pressed;t&&!this.pb[e]&&(this.useTouch(!1),this.on(d5[e])),this.pb[e]=t}}else this.pb.length&&(this.pb.length=0);return this.playing&&this.touch&&this.controls&&!this.controls.busy&&(this.horn=this.controls.read(r,e,t??this.game.pl)||this.horn),r}},m5=e=>e>.72?`#a8201a`:e>.5?`#e5432d`:e>.3?`#f5b82e`:`#4fae72`,h5=class{c;x;n=0;constructor(e){this.c=e,this.x=e.getContext(`2d`)}draw(e,t,n,r,i,a,o,s){let c=this.c,l=Math.min(2,devicePixelRatio||1),u=Math.round(c.clientWidth*l);if(!u)return;c.width!==u&&(c.width=c.height=u);let d=this.x,f=u/2,p=f/(130+i*5);d.setTransform(1,0,0,1,0,0),d.fillStyle=`#232a33`,d.fillRect(0,0,u,u);let m=Math.cos(-r-Math.PI/2),h=Math.sin(-r-Math.PI/2);d.setTransform(m*p,h*p,-h*p,m*p,f,f*1.24),d.translate(-t,-n),d.lineCap=`round`,d.lineJoin=`round`;let g=f/p*1.9,_=new Map;for(let r of e.edges.values()){if(Math.abs(r.mx-t)>g+r.len/2||Math.abs(r.mz-n)>g+r.len/2)continue;let e=r.cls===5?`5#5a6472`:`${r.br?1:2}${s||r.cls<5?m5(r.jam):`#8a94a0`}`,i=_.get(e);i||_.set(e,i=new Path2D),i.moveTo(r.p[0],r.p[1]);for(let e=2;e<r.p.length;e+=2)i.lineTo(r.p[e],r.p[e+1])}for(let e of[..._.keys()].sort((e,t)=>+t[0]-e[0]))d.strokeStyle=e.slice(1),d.lineWidth=e[0]===`5`?5:9.5,d.stroke(_.get(e));if(a){d.strokeStyle=`#fff`,d.lineWidth=7.5,d.beginPath();for(let e=0;e<a.length;e+=3)e?d.lineTo(a[e],a[e+2]):d.moveTo(a[e],a[e+2]);d.stroke(),d.strokeStyle=`#2f7cf0`,d.lineWidth=4.5,d.stroke()}d.setTransform(1,0,0,1,0,0);for(let e of o){let r=e.x-t,i=e.z-n,a=(r*m-i*h)*p,o=(r*h+i*m)*p+f*.24,s=Math.hypot(a,o),c=f*.87;s>c&&(a*=c/s,o*=c/s),d.beginPath(),d.arc(f+a,f+o,(e.r||5)*l,0,7),d.fillStyle=e.c,d.fill(),d.lineWidth=2*l,d.strokeStyle=`#14161b`,d.stroke()}d.translate(f,f*1.24),d.fillStyle=`#fff`,d.strokeStyle=`#14161b`,d.lineWidth=2*l,d.beginPath(),d.moveTo(0,-9*l),d.lineTo(6.5*l,7*l),d.lineTo(0,3.5*l),d.lineTo(-6.5*l,7*l),d.closePath(),d.fill(),d.stroke()}},g5=class{c;city;mg;lm;x;cx=6e3;cz=0;s=.02;paths=null;water;onPick=null;sel=null;me=null;dest=null;route=null;dirty=!0;live=!1;jamOf=()=>0;constructor(e,t,n,r){this.c=e,this.city=t,this.mg=n,this.lm=r,this.x=e.getContext(`2d`),this.water=new Path2D;for(let e of t.water)for(let t of e){for(let e=0;e<t.length;e+=2)e?this.water.lineTo(t[e],t[e+1]):this.water.moveTo(t[e],t[e+1]);this.water.closePath()}let i=new Map,a=0,o=0;e.addEventListener(`pointerdown`,t=>{i.set(t.pointerId,[t.clientX,t.clientY]),e.setPointerCapture(t.pointerId),a=0,o=0}),e.addEventListener(`pointermove`,e=>{let t=i.get(e.pointerId);if(!t)return;let n=e.clientX-t[0],r=e.clientY-t[1];if(a+=Math.abs(n)+Math.abs(r),i.set(e.pointerId,[e.clientX,e.clientY]),i.size===1)this.cx-=n/this.s,this.cz-=r/this.s;else{let[e,t]=[...i.values()],n=Math.hypot(e[0]-t[0],e[1]-t[1]);o&&this.zoom(n/o,(e[0]+t[0])/2,(e[1]+t[1])/2),o=n}this.dirty=!0});let s=n=>{if(i.has(n.pointerId)&&i.size===1&&a<9&&this.onPick){let r=e.getBoundingClientRect(),i=this.cx+(n.clientX-r.left-r.width/2)/this.s,a=this.cz+(n.clientY-r.top-r.height/2)/this.s,o=null,s=1e9;for(let e of t.zones){let t=Math.hypot(e.x-i,e.z-a)/e.r;t<s&&(s=t,o=e)}o&&s<1.7&&(this.sel=o,this.onPick(o),this.dirty=!0)}i.delete(n.pointerId),o=0};e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(-e.deltaY*.0016),e.clientX,e.clientY)},{passive:!1})}zoom(e,t,n){let r=this.c.getBoundingClientRect(),i=t-r.left-r.width/2,a=n-r.top-r.height/2,o=J(this.s*e,.006,.6);this.cx+=i/this.s-i/o,this.cz+=a/this.s-a/o,this.s=o,this.dirty=!0}fit(e,t,n){this.cx=e,this.cz=t,this.s=n,this.dirty=!0}build(){let e=this.paths=[new Path2D,new Path2D,new Path2D,new Path2D,new Path2D],t=this.mg;for(let n=0;n<t.ep.length;n++){let r=t.ep[n],i=e[t.ef[n]&7];i.moveTo(r[0],r[1]);for(let e=2;e<r.length;e+=2)i.lineTo(r[e],r[e+1])}}draw(){if(!this.mg.ready||!this.dirty)return;this.paths||this.build(),this.dirty=!1;let e=this.c,t=Math.min(2,devicePixelRatio||1),n=e.clientWidth,r=e.clientHeight;(e.width!==Math.round(n*t)||e.height!==Math.round(r*t))&&(e.width=Math.round(n*t),e.height=Math.round(r*t));let i=this.x,a=this.s;i.setTransform(1,0,0,1,0,0),i.fillStyle=`#10151c`,i.fillRect(0,0,e.width,e.height),i.setTransform(t*a,0,0,t*a,t*(n/2-this.cx*a),t*(r/2-this.cz*a));for(let e of this.city.zones){let t=this.jamOf(e);i.fillStyle=e===this.sel?`rgba(242,138,28,.34)`:t>.75?`rgba(200,50,34,.17)`:t>.45?`rgba(230,170,40,.13)`:`rgba(80,170,120,.11)`,i.beginPath(),i.arc(e.x,e.z,e.r,0,7),i.fill()}i.fillStyle=`#1f4e78`,i.fill(this.water,`evenodd`),i.lineCap=`round`;let o=[`#ffb45e`,`#f0a04c`,`#c9c3b4`,`#8d93a0`,`#565d6b`],s=[2.6,2.2,1.6,1.1,.7];for(let e=4;e>=0;e--)e===4&&a<.03||e===3&&a<.012||(i.strokeStyle=o[e],i.lineWidth=Math.max(s[e]*(a>.08?1.8:1)/a,e<3?9:6),i.stroke(this.paths[e]));if(this.route){i.strokeStyle=`#4c97ff`,i.lineWidth=5/a,i.beginPath();let e=this.route;for(let t=0;t<e.length;t+=2)t?i.lineTo(e[t],e[t+1]):i.moveTo(e[t],e[t+1]);i.stroke()}i.setTransform(t,0,0,t,0,0);let c=(e,t)=>[n/2+(e-this.cx)*a,r/2+(t-this.cz)*a];i.textAlign=`center`,i.textBaseline=`middle`,i.lineJoin=`round`;let l=[],u=(e,t,a,o,s,c=600)=>{i.font=`${c} ${o}px "Readex Pro Variable"`;let u=i.measureText(e).width/2+4;t+u<0||t-u>n||a<0||a>r||l.some(e=>Math.abs(e[0]-t)<e[2]+u&&Math.abs(e[1]-a)<o*.72+e[3])||(l.push([t,a,u,o*.72]),i.strokeStyle=`rgba(12,16,22,.9)`,i.lineWidth=4,i.strokeText(e,t,a),i.fillStyle=s,i.fillText(e,t,a))},d=m8.v===`ar`;if(this.sel){let[e,t]=c(this.sel.x,this.sel.z);u(d?this.sel.ar:this.sel.en,e,t,19,`#ffb45e`,700)}for(let e of[...this.city.zones].sort((e,t)=>t.start-e.start||t.r-e.r)){let[t,n]=c(e.x,e.z);u(d?e.ar:e.en,t,n,e.start?15:12.5,e.start?`#fff`:`#c9cdd4`)}if(a>.035)for(let e of this.lm.items){let[t,n]=c(e.x,e.z);i.fillStyle=`#f5b82e`,i.fillRect(t-3,n-3,6,6),u(d?e.l.ar:e.l.en,t,n-13,12,`#f5d98a`)}if(a>.09)for(let e of this.city.places){let[t,n]=c(e[2],e[3]);u(d?e[0]:e[1]||e[0],t,n,11,`#9fa8b5`,500)}if(a>.05){for(let e of this.city.pois)if(e[0]===`fuel`){let[t,n]=c(e[3],e[4]);i.fillStyle=`#3ecf77`,i.beginPath(),i.arc(t,n,3.5,0,7),i.fill()}}if(this.dest){let[e,t]=c(...this.dest);i.fillStyle=`#3ecf77`,i.strokeStyle=`#10151c`,i.lineWidth=3,i.beginPath(),i.arc(e,t,9,0,7),i.fill(),i.stroke()}if(this.me){let[e,t]=c(this.me[0],this.me[1]);i.save(),i.translate(e,t),i.rotate(this.me[2]+Math.PI/2),i.fillStyle=`#fff`,i.strokeStyle=`#10151c`,i.lineWidth=2.5,i.beginPath(),i.moveTo(0,-12),i.lineTo(8,9),i.lineTo(0,4),i.lineTo(-8,9),i.closePath(),i.stroke(),i.fill(),i.restore()}}};function _5(e,t,n=.7,r=0){let i=e.width=148,a=e.height=164,o=e.getContext(`2d`),s=o.createLinearGradient(0,0,0,a),[c,l]=n>.5?[`#7fb2cf`,`#d9e4df`]:n>.22?[`#d8a04a`,`#f0dcae`]:[`#b5422f`,`#e59a78`];s.addColorStop(0,c),s.addColorStop(1,l),o.fillStyle=s,o.fillRect(0,0,i,a);let u=(e,t,n,r,i,a=0)=>{o.fillStyle=i,o.beginPath(),o.ellipse(e,t,n,r,a,0,7),o.fill()};if(o.fillStyle=t.top,o.beginPath(),o.moveTo(8,a),o.quadraticCurveTo(14,122,54,116),o.lineTo(94,116),o.quadraticCurveTo(134,122,140,a),o.fill(),t.acc===`curly`)for(let e=0;e<13;e++){let n=Math.PI+e/12*Math.PI;u(74+Math.cos(n)*34,64+Math.sin(n)*34,13,13,t.hair)}if(t.acc===`hijab`&&(u(74,72,43,50,t.hair),o.fillStyle=t.hair,o.beginPath(),o.moveTo(34,84),o.quadraticCurveTo(38,134,74,142),o.quadraticCurveTo(110,134,114,84),o.fill()),o.fillStyle=t.skin,o.fillRect(61,96,26,26),o.fillStyle=`rgba(0,0,0,.16)`,o.fillRect(61,104,26,9),t.acc!==`hijab`&&(u(43,76,6,9,t.skin),u(105,76,6,9,t.skin)),u(74,72,30,37,t.skin),t.acc===`hijab`)o.strokeStyle=t.hair,o.lineWidth=9,o.beginPath(),o.ellipse(74,73,33,40,0,Math.PI*.98,Math.PI*2.02),o.stroke();else if(t.acc===`turban`){u(74,40,38,19,`#ece7da`),u(74,33,29,14,`#f8f5ec`),o.strokeStyle=`rgba(0,0,0,.15)`,o.lineWidth=2;for(let e of[-12,0,12])o.beginPath(),o.moveTo(42,44+e*.3),o.quadraticCurveTo(74,28+e,106,44+e*.3),o.stroke()}else t.acc===`hat`?(u(74,42,50,11,`#d8c48f`),o.fillStyle=`#e8d6a4`,o.beginPath(),o.moveTo(45,42),o.quadraticCurveTo(48,12,74,12),o.quadraticCurveTo(100,12,103,42),o.fill(),o.fillStyle=`#7a4a2a`,o.fillRect(45,33,58,7)):t.acc!==`curly`&&(o.fillStyle=t.hair,o.beginPath(),o.moveTo(42,68),o.quadraticCurveTo(38,30,74,28),o.quadraticCurveTo(110,30,106,68),o.quadraticCurveTo(102,48,84,46),o.quadraticCurveTo(62,52,48,50),o.fill(),t.m===2&&(o.beginPath(),o.moveTo(42,60),o.quadraticCurveTo(30,110,46,122),o.quadraticCurveTo(48,90,48,62),o.moveTo(106,60),o.quadraticCurveTo(118,110,102,122),o.quadraticCurveTo(100,90,100,62),o.fill()));t.acc===`tie`&&(o.fillStyle=`#f4f0e6`,o.beginPath(),o.moveTo(56,116),o.lineTo(74,142),o.lineTo(92,116),o.fill(),o.fillStyle=`#a5302a`,o.beginPath(),o.moveTo(69,124),o.lineTo(79,124),o.lineTo(82,a),o.lineTo(66,a),o.fill());let d=n<.35?1:n<.6?.3:-.35;o.strokeStyle=t.acc===`turban`?`#e6e2d8`:`#2a1c14`,o.lineWidth=4,o.lineCap=`round`;for(let e of[-1,1])o.beginPath(),o.moveTo(74+e*21,61-d*3),o.lineTo(74+e*8,61+d*4),o.stroke(),u(74+e*14,72,6.4,n<.2?3.6:5.2,`#fff`),u(74+e*13,72.5,3,3.4,`#22150e`);if(t.acc===`glasses`){o.strokeStyle=`#1b1b1f`,o.lineWidth=3;for(let e of[-1,1])o.beginPath(),o.roundRect(74+e*14-11,62,22,19,6),o.stroke();o.beginPath(),o.moveTo(71,69),o.lineTo(77,69),o.stroke()}if(o.strokeStyle=`rgba(70,30,14,.45)`,o.lineWidth=3,o.beginPath(),o.moveTo(75,76),o.quadraticCurveTo(81,85,73,86),o.stroke(),(t.acc===`tie`||t.acc===`turban`)&&(o.fillStyle=t.acc===`turban`?`#e6e2d8`:`#2a1c14`,o.beginPath(),o.ellipse(74,91,12,4,0,0,7),o.fill()),r>.1)u(74,98,7,2+r*5,`#5b1f1a`);else{o.strokeStyle=`#6b2a20`,o.lineWidth=3.4;let e=(n-.42)*15;o.beginPath(),o.moveTo(63,97),o.quadraticCurveTo(74,97+e,85,97),o.stroke()}}var v5=new URLSearchParams(location.search);m8.v=v5.get(`lang`)||X.lang;var y5=[`زحمة`,`ZAHMA`],b5=document.getElementById(`ui`),Q=(e,t=b5)=>t.querySelector(e),x5=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},S5=()=>{document.documentElement.lang=m8.v,document.documentElement.dir=m8.v===`ar`?`rtl`:`ltr`,document.title=m8.v===`ar`?`زحمة | لعبة تاكسي القاهرة`:`Zahma | Cairo taxi game`};S5();var C5=new p5,$,w5,T5,E5,e7,t7=null,n7,r7=`medium`,i7=x5(`<div class="load"><h1>${Z(y5)}</h1><div class="road"><i></i></div><p>${Z(pv(ex))}</p></div>`);b5.append(i7);var a7=e=>{Q(`.road i`,i7).style.width=`${Math.round(e*100)}%`},o7=0,s7=0,c7=0,l7=0,u7=0,d7=0,f7=0,p7={fps:0,worst:0,scale:1,stage:0};window.STATS=p7;function m7(){let e=nx[r7]||nx.medium,t=X.power===`battery`,n=Math.max(u7,t?3:0);$.sky.shadowHz=n>=2?0:e.shadow===512?n===1?1:4:n===1?15:e.shadow<=1280?30:60,$.q.view=n>=2?Math.max(240,Math.round(.69*e.view)):e.view,$.q.trees=n>=2?Math.round(.58*e.trees):e.trees,$.peds.cap=n>=3?Math.max(14,Math.round(.6*e.peds)):e.peds,$.post.scale=Math.max(.7,1-.05*Math.max(0,u7-3)),p7.scale=$.post.scale*n7.getPixelRatio(),p7.stage=n}function h7(e){if(requestAnimationFrame(h7),document.hidden){o7=s7=c7=l7=0;return}let t=X.power===`30`||X.power===`battery`||$.state===`pause`;if(t&&e<s7-1)return;let n=o7?(e-o7)/1e3:1/60;if(n<=0)return;o7=e,s7=t?Math.max(s7,e-1e3/60)+1e3/30:e;let r=Math.min(.05,n);c7+=n,l7++,c7>1&&(p7.fps=l7/c7,!v5.has(`q`)&&X.quality===`auto`&&$.state===`play`?function(e,t){if(e>(t?39:23)?(d7++,f7=0):e<(t?34:17.8)?(f7++,d7=0):d7=f7=0,d7>=3||f7>=12){let e=d7>=3?Math.min(9,u7+1):Math.max(0,u7-1);e!==u7&&((u7=e)===1&&!$.q.shadow&&(u7=d7?2:0),m7()),d7=f7=0}}(1e3*c7/l7,t):d7=f7=0,c7=l7=0),$.update(r),$.state!==`menu`&&function(e){let t=$.sh;if(!t)return;let n=$.pl;if((_7-=e)<0&&Q(`.say`,g7).classList.add(`hide`),(y7-=e)<0){let e=E7.shift();e?e9(e):Q(`.news`,g7).classList.add(`hide`)}if((b7-=e)<0&&Q(`.combo`,g7).classList.add(`hide`),v7-=e,x7=Math.max(0,x7-e*1.6),Q(`.vig`,g7).style.opacity=String(x7),Q(`.spd span`,g7).textContent=g8(Math.round(Math.abs(n.v)*3.6)),$.offer&&(Q(`.offer .tm`,g7).style.transform=`scaleX(${J($.offerT/14)})`),function(){let e=[],t=$.pl;if($.state===`play`){if(!$.ride&&!$.offer)for(let n of $.hails.slice().sort((e,n)=>Math.hypot(e.p.x-t.x,e.p.z-t.z)-Math.hypot(n.p.x-t.x,n.p.z-t.z)).slice(0,4)){let r=Math.hypot(n.p.x-t.x,n.p.z-t.z);r<210&&e.push([n.p.x,2.7,n.p.z,`${Z(n.to)}، ${_8(n.price)}`,`tagp`+(n.far?` far`:``),r>60])}if($.ride&&!$.ride.far){let n=Math.hypot($.ride.tx-t.x,$.ride.tz-t.z);n<420&&e.push([$.ride.tx,4,$.ride.tz,n<26?Z([`اقف هنا`,`Stop here`]):v8(n),`tagp dst`,!1])}for(let t of $.yells)e.push([t.p.x,t.p.y+2.5,t.p.z,Z(t.b),`tagp yl`,!1])}let n=Q(`.tags`,g7),r=[];for(;r9.length<e.length;){let e=document.createElement(`div`);n.append(e),r9.push(e)}r9.forEach((t,n)=>{let i=e[n];if(!i||(n9.set(i[0],i[1],i[2]).project($.cam),n9.z>1||Math.abs(n9.x)>1.05||Math.abs(n9.y)>1.1)){t.style.display=`none`;return}let a=(n9.x+1)/2*innerWidth,o=i[3].length*4.2+14,s=(1-n9.y)/2*innerHeight;for(let e=0;e<4;e++)r.some(e=>Math.abs(e[0]-a)<e[2]+o&&Math.abs(e[1]-s)<30)&&(s-=31);r.push([a,s,o]),t.className!==i[4]&&(t.className=i[4]),t.textContent!==i[3]&&(t.textContent=i[3]),t.style.display=``,t.style.opacity=i[5]?`.82`:`1`;let c=i[5]?.82:1;t.style.transform=`translate(${a.toFixed(1)}px,${s.toFixed(1)}px) translate(-50%,-120%) scale(${c})`})}(),(C7-=e)>0)return;C7=.1;let r=t.cash+t.tips-t.fines-t.fuelCost,i=Q(`.meter`,g7);Math.round(r)!==T7&&(T7=Math.round(r),Q(`.led`,i).textContent=_8(T7)),Q(`.bar i`,i).style.width=`${J(r/(t.rent||300))*100}%`,i.classList.toggle(`paid`,r>=t.rent),Q(`.rent`,i).textContent=t.mode===`free`?Z([`سواقة حرة`,`Free drive`]):Z([`الإيراد ${g8(t.rent)}`,`Rent ${t.rent}`]),Q(`.ck`,i).textContent=y8(t.hour);let a=$.street;Q(`.sign b`,g7).textContent=a?.ar||a?.en?Z([a.ar||a.en,a.en||a.ar]):Z([$.zone.ar,$.zone.en]),Q(`.sign span`,g7).textContent=a?.ar||a?.en?Z([$.zone.ar,$.zone.en]):Z([`شارع جانبي`,`Side street`]);let o=Q(`.hot`,g7);Q(`i`,o).style.setProperty(`--v`,String($.heat)),Q(`i`,o).style.setProperty(`--c`,$.heat>.8?`var(--bad)`:$.heat>.55?`var(--mid)`:`var(--ok)`),o.classList.toggle(`warn`,$.heat>.85||$.steam>0);let s=Q(`.fu`,g7);Q(`i`,s).style.setProperty(`--v`,String($.fuel)),Q(`i`,s).style.setProperty(`--c`,$.fuel<.2?`var(--bad)`:`var(--mid)`),s.classList.toggle(`warn`,$.fuel<.12),Q(`[data-a=ac]`,g7).classList.toggle(`on`,$.ac),Q(`[data-a=radio]`,g7).classList.toggle(`on`,$.snd.station>0);let c=$.ride;if(c){Q(`.fare .ds`,g7).textContent=v8(c.left),Q(`.fare .pp`,g7).textContent=_8(c.price);let e=Q(`.fare .pb i`,g7);e.style.width=`${J(c.pat)*100}%`,e.style.background=c.pat>.5?`var(--ok)`:c.pat>.22?`var(--mid)`:`var(--bad)`,((w7-=.1)<0||v7>0)&&(w7=.5,S7&&_5(Q(`.fare canvas`,g7),S7,J(c.pat*.7+.28),v7>0?Math.random():0))}let l=[];for(let e of w5.pois)e[0]===`fuel`&&Math.abs(e[3]-n.x)<900&&Math.abs(e[4]-n.z)<900&&l.push({x:e[3],z:e[4],c:`#3ecf77`,r:3.5});if(c)l.push({x:c.tx,z:c.tz,c:`#fff`,r:6});else for(let e of $.hails)l.push({x:e.p.x,z:e.p.z,c:e.far?`#4c8cff`:`#f5b82e`,r:5.5});if($.fuel<.2){let e=null,t=1e9;for(let r of w5.pois)if(r[0]===`fuel`){let i=Math.hypot(r[3]-n.x,r[4]-n.z);i<t&&(t=i,e=r)}e&&l.push({x:e[3],z:e[4],c:`#3ecf77`,r:7})}E5.draw($.g,n.x,n.z,$.pl.h,Math.abs(n.v),c?.route?.pts||null,l,!0)}(r),e7.live&&e7.draw()}var g7=x5(`<div class="hud hide"><div class="tags"></div><div class="vig"></div><div class="tl"><div class="mini" role="button" aria-label="map"><canvas></canvas></div><div class="meter"><div class="led">0</div><div class="bar"><i></i></div><div class="sub"><span class="rent"></span><span class="ck"></span></div></div></div><div class="sign"><b></b><span></span></div><div class="tr"><button class="ib" data-a="ac" aria-label="AC">${Sx.ac}</button><button class="ib" data-a="radio" aria-label="radio">${Sx.radio}</button><button class="ib" data-a="cam" aria-label="camera">${Sx.cam}</button><button class="ib" data-a="pause" aria-label="pause">${Sx.pause}</button></div><div class="dash"><div class="gs"><div class="g hot">${Sx.heat}<i></i></div><div class="g fu">${Sx.fuel}<i></i></div></div><div class="spd"><span>0</span><small></small></div></div><div class="combo hide"></div><div class="news hide" role="status"></div><div class="fare hide"><canvas></canvas><div class="in"><div class="to"></div><div class="mt"><span class="ds"></span><span class="pp"></span></div><div class="pb"><i></i></div></div></div><div class="say hide"></div><div class="offer hide"></div></div>`),_7=0,v7=0,y7=0,b7=0,x7=0,S7=null,C7=0,w7=0,T7=-1,E7=[],e9=([e,t])=>{let n=Q(`.news`,g7);n.textContent=Z(e),n.className=`news`+(t?` blue`:``),y7=3.2+Z(e).length*.035},t9={say(e,t,n){let r=Q(`.say`,g7);r.textContent=Z(e),r.classList.remove(`hide`),_7=1.9+Z(e).length*.055,v7=Math.min(2,Z(e).length*.05),S7=t,$.snd.speak(t.voice,Z(e).length,n)},news(e,t=!1){y7>1.2?E7.length<2&&E7.push([e,t]):e9([e,t])},combo(e,t,n){let r=Q(`.combo`,g7);if(r.innerHTML=``,r.append(e>1?`${Z(t)} ×${g8(e)}`:Z(t)),n){let e=document.createElement(`small`);e.textContent=n,r.append(e)}r.classList.remove(`hide`,`pop`),r.offsetWidth,r.classList.add(`pop`),b7=e?1.15:1.8},flash(){x7=.55},end(){m9()},ride(e){Q(`.fare`,g7).classList.toggle(`hide`,!e),e&&(S7=e.ty,Q(`.fare .to`,g7).textContent=Z(e.to))},offer(e){let t=Q(`.offer`,g7);if(t.classList.toggle(`hide`,!e),!e)return;let n=e.jam>.58?[Z([`واقف`,`Gridlock`]),`#a8201a`]:e.jam>.32?[Z([`زحمة`,`Busy`]),`#b56a00`]:[Z([`سالك`,`Clear`]),`#1f7a45`];t.innerHTML=`<div class="top"><canvas class="pt"></canvas><div class="tx"><q></q><div class="d"><b></b><span>${v8(e.len)}</span><span class="jam" style="background:${n[1]}">${n[0]}</span><span class="pr">${_8(e.price)}</span></div></div></div><div class="ac"><button class="y" data-o="yes">${Z([`اركب`,`Get in`])}<kbd>1</kbd></button><button data-o="more">${Z([`زوّد`,`Ask for more`])}<kbd>2</kbd></button><button data-o="no">${Z([`مش رايح`,`No thanks`])}<kbd>3</kbd></button></div><div class="tm"></div>`,Q(`q`,t).textContent=Z(e.line),Q(`b`,t).textContent=Z(e.to),_5(Q(`canvas`,t),e.ty,e.asked?.5:.8,.5),setTimeout(()=>t.isConnected&&Q(`canvas`,t)&&_5(Q(`canvas`,t),e.ty,e.asked?.5:.8),700),t.querySelectorAll(`[data-o]`).forEach(e=>e.onclick=()=>$.answer(e.dataset.o))}},n9=new B,r9=[];g7.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t?(i9(t.dataset.a),t.blur()):e.target.closest(`.mini`)&&i9(`map`)});function i9(e){$.state===`play`&&(e===`ac`?($.ac=!$.ac,$.snd.fx(`click`),$.steam>0&&$.ac&&($.ac=!1,$.snd.fx(`no`))):e===`radio`?($.snd.station=X.station=($.snd.station+1)%Tb.length,s6(),$.snd.fx(`click`),t9.news(Tb[X.station],!0)):e===`cam`?($.camMode=X.cam=($.camMode+1)%4,s6()):e===`pause`?p9():e===`map`&&u9(!1))}function a9(e){if($.state===`play`){let t={Escape:`pause`,KeyP:`pause`,KeyC:`cam`,KeyR:`radio`,KeyF:`ac`,KeyM:`map`};t[e]?i9(t[e]):e===`Digit1`||e===`Enter`?$.answer(`yes`):e===`Digit2`?$.answer(`more`):e===`Digit3`&&$.answer(`no`)}else e===`Escape`&&o9&&o9()}var o9=null;function s9(e,t=null){t7?.remove(),t7=e,o9=t,e7.live=!1,e&&(b5.append(e),e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,()=>$.snd.fx(`click`))),Q(`.pri,.go`,e)?.focus({preventScroll:!0})),g7.classList.toggle(`hide`,!!e&&$.state===`menu`),C5.show(!e&&$.state===`play`)}async function c9(e,t,n,r){s9(null),g7.classList.add(`hide`),$.snd.start(),C5.touch&&!v5.has(`go`)&&document.documentElement.requestFullscreen?.().catch(()=>{}),navigator.wakeLock?.request(`screen`).catch(()=>{});let i=x5(`<div class="load"><h1 style="font-size:clamp(44px,13vh,96px);line-height:1.2">${Z(e===`free`?[`سواقة حرة`,`Free drive`]:t.n)}</h1><div class="road"><i style="width:60%"></i></div><p>${Z(pv(ex))}</p></div>`);b5.append(i),await new Promise(e=>setTimeout(e,60)),await $.start(e,t,n,r),T7=-1,E7.length=0,g7.classList.remove(`hide`),Q(`.spd small`,g7).textContent=Z([`كم/س`,`km/h`]),t9.offer(null),t9.ride(null),C5.show(!0),i.style.opacity=`0`,i.style.pointerEvents=`none`,setTimeout(()=>i.remove(),500)}function l9(){let e=S8[X.day],t=sx(w5.zones),n=X.daily[ox()];w5.zones.find(t=>t.id===e.zone);let r=x5(`<div class="scr menu"><h1>${Z(y5)}</h1><p class="tag">${Z([`القاهرة كلها قدامك، وكلها واقفة. سلّك.`,`All of Cairo is ahead of you, and none of it is moving. Thread it.`])}</p><nav><button class="go"><span>${Z([`ابدأ الوردية`,`Start the shift`])}</span></button><button data-g="free"><span>${Z([`سواقة حرة`,`Free drive`])}</span><small>${Z([`اختار من ${g8(w5.zones.length)} منطقة`,`${w5.zones.length} districts`])}</small></button><button data-g="daily"><span>${Z([`تحدي النهارده`,`Today’s challenge`])}</span><small>${Z(n===void 0?[t.zone.ar,t.zone.en]:[`أحسنك ${g8(n)}`,`Your best ${n}`])}</small></button><button data-g="garage"><span>${Z([`الجراج`,`Garage`])}</span><small>${Z($.car.n)}</small></button></nav><div class="row"><button data-g="set">${Z([`الإعدادات`,`Settings`])}</button><button data-g="lang">${m8.v===`ar`?`English`:`عربي`}</button></div><div class="wallet"><b>${_8(X.money)}</b>${Z($.rank())}</div><div class="credit">${Z([`بيانات الشوارع`,`Street data`])} © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></div></div>`),i=document.createElement(`small`);i.textContent=`${Z(e.n)}`,Q(`.go`,r).append(i),Q(`.go`,r).onclick=()=>c9(`shift`,e,e.zone),r.querySelectorAll(`[data-g]`).forEach(e=>e.onclick=()=>{let n=e.dataset.g;n===`free`?u9(!0):n===`daily`?c9(`daily`,t.day,t.zone.id):n===`garage`?d9(l9):n===`set`?f9(l9):(X.lang=m8.v=m8.v===`ar`?`en`:`ar`,s6(),S5(),l9())}),s9(r)}function u9(e){let t=$.state;e||($.state=`pause`);let n=()=>{e?l9():($.state=t,s9(null))},r=x5(`<div class="scr city panel"><header><h2>${Z(e?[`اختار منطقتك`,`Choose your district`]:[`خريطة القاهرة`,`Map of Cairo`])}</h2><button class="btn">${Z([`رجوع`,`Back`])}</button></header><div class="cv"></div></div>`);Q(`.btn`,r).onclick=n,Q(`.cv`,r).append(e7.c),s9(r,n),e7.live=!0,e7.sel=null;let i=e=>{Q(`.pickd`,r)?.remove();let t=$.jamNow(e),n=x5(`<div class="pickd"><b>${Z([e.ar,e.en])}</b><p>${Z(t>.75?[`واقفة تماماً دلوقتي`,`At a standstill right now`]:t>.42?[`زحمة، بس بتمشي`,`Busy but moving`]:[`الطريق سالك`,`Roads are clear`])}</p><div class="row"><button class="btn pri" data-h="15">${Z([`انزل العصر`,`Go at 3 pm`])}</button><button class="btn" data-h="17.3">${Z([`الغروب`,`Sunset`])}</button><button class="btn" data-h="21">${Z([`بالليل`,`Night`])}</button></div></div>`);n.querySelectorAll(`[data-h]`).forEach(t=>t.onclick=()=>{X.zone=e.id,s6(),c9(`free`,S8[0],e.id,+t.dataset.h)}),Q(`.cv`,r).append(n)};if(e){e7.me=null,e7.dest=null,e7.route=null,e7.onPick=i,e7.fit(7500,500,Math.max(.0125,innerWidth/62e3));let e=w5.zones.find(e=>e.id===X.zone);e&&(e7.sel=e,i(e))}else e7.onPick=null,e7.me=[$.pl.x,$.pl.z,$.pl.h],e7.dest=$.ride?[$.ride.tx,$.ride.tz]:null,e7.route=$.ride?.long||null,e7.fit($.pl.x,$.pl.z,$.ride?.long?.03:.11);e7.dirty=!0}function d9(e){let t=x5(`<div class="scr panel"><header><h2>${Z([`الجراج`,`Garage`])}</h2><span class="row"><b style="font-size:22px">${_8(X.money)}</b><button class="btn">${Z([`رجوع`,`Back`])}</button></span></header><div class="shop"></div></div>`);Q(`header .btn`,t).onclick=e;let n=Q(`.shop`,t);n.append(x5(`<h3>${Z([`العربيات`,`Cars`])}</h3>`));let r=()=>{let n=t.scrollTop;d9(e),t7.scrollTop=n};for(let e of C8){let t=X.cars.includes(e.id),i=X.car===e.id,a=(e,t)=>`<span>${Z(e)}</span><i style="--v:${Math.round(J(t)*100)}%"></i>`,o={taxiold:1.64,taxi:1.74,tuktuk:1.3,micro:1.82,suv:1.86}[e.t]||1.7,s=x5(`<div class="item${i?` sel`:``}"><b>${Z(e.n)}</b><p>${Z(e.d)}</p><div class="bars">${a([`السرعة`,`Speed`],e.vmax/38)}${a([`بتعدي`,`Fits`],(2.15-o)/.85)}${a([`التحمل`,`Toughness`],e.tough/1.8)}${a([`الأجرة`,`Fares`],e.seats/1.9)}</div><button class="btn${t?``:` pri`}" ${i||!t&&X.money<e.price?`disabled`:``}>${Z(i?[`معاك`,`In use`]:t?[`سوقها`,`Drive it`]:[`اشتريها بـ ${_8(e.price)}`,`Buy for ${_8(e.price)}`])}</button></div>`);Q(`button`,s).onclick=()=>{t||(X.money-=e.price,X.cars.push(e.id),$.snd.fx(`cash`)),X.car=e.id,s6(),$.setCar(),r()},n.append(s)}n.append(x5(`<h3>${Z([`الورشة`,`Workshop`])}</h3>`));for(let e of w8){let t=X.upg[e.id]||0,i=t>=e.price.length,a=e.price[t],o=x5(`<div class="item"><b>${Z(e.n)}</b><p>${Z(e.d)}</p><div class="pips">${e.price.map((e,n)=>`<i class="${n<t?`on`:``}"></i>`).join(``)}</div><button class="btn${i?``:` pri`}" ${i||X.money<a?`disabled`:``}>${Z(i?[`تمام كده`,`Fully upgraded`]:[`ركّبه بـ ${_8(a)}`,`Fit for ${_8(a)}`])}</button></div>`);Q(`button`,o).onclick=()=>{X.money-=a,X.upg[e.id]=t+1,s6(),$.setCar(),$.snd.fx(`cash`),r()},n.append(o)}n.append(x5(`<h3>${Z([`اكتب إيه على الإزاز؟`,`What goes on the back window?`])}</h3>`));let i=x5(`<div class="seg" style="grid-column:1/-1"></div>`);T8.forEach((e,t)=>{let n=x5(`<button class="${X.sticker===t?`on`:``}">${Z(e)}</button>`);n.onclick=()=>{X.sticker=t,s6(),$.setCar(),r()},i.append(n)}),n.append(i),s9(t,e)}function f9(e){let t=(e,t,n)=>`<div class="seg" data-k="${e}">${t.map(([e,t])=>`<button data-v="${e}" class="${e===n?`on`:``}">${Z(t)}</button>`).join(``)}</div>`,n=x5(`<div class="scr panel"><header><h2>${Z([`الإعدادات`,`Settings`])}</h2><button class="btn">${Z([`رجوع`,`Back`])}</button></header><div class="set"><label>${Z([`المؤثرات`,`Effects`])}<input type="range" min="0" max="1" step=".05" value="${X.sfx}" data-r="sfx"></label><label>${Z([`جو الشارع`,`Ambience`])}<input type="range" min="0" max="1" step=".05" value="${X.amb}" data-r="amb"></label><label>${Z([`الراديو`,`Radio`])}<input type="range" min="0" max="1" step=".05" value="${X.mus}" data-r="mus"></label><label>${Z([`الجرافيك`,`Graphics`])}${t(`quality`,[[`auto`,[`تلقائي`,`Auto`]],[`low`,[`خفيف`,`Light`]],[`medium`,[`متوسط`,`Medium`]],[`high`,[`عالي`,`High`]],[`ultra`,[`خرافي`,`Ultra`]]],X.quality)}</label><label>${Z([`استهلاك الطاقة`,`Power`])}${t(`power`,[[`auto`,[`عادي`,`Normal`]],[`30`,[`٣٠ إطار`,`30 fps`]],[`battery`,[`توفير البطارية`,`Battery saver`]]],X.power??`auto`)}</label><label>${Z([`حركة الكاميرا`,`Camera motion`])}${t(`motion`,[[`system`,[`زي الجهاز`,`System`]],[`reduced`,[`أقل`,`Reduced`]],[`full`,[`عادية`,`Full`]]],X.motion??`system`)}</label>${C5.controls?`<button class="btn" data-touch>${Z([`التحكّم باللمس`,`Touch controls`])}</button>`:`<div class="keys"><kbd>WASD ↑↓←→</kbd><span>${Z([`السواقة`,`Drive`])}</span><kbd>Space</kbd><span>${Z([`فرامل يد`,`Handbrake`])}</span><kbd>H</kbd><span>${Z([`كلاكس`,`Horn`])}</span><kbd>F</kbd><span>${Z([`تكييف`,`AC`])}</span><kbd>R</kbd><span>${Z([`راديو`,`Radio`])}</span><kbd>C</kbd><span>${Z([`الكاميرا`,`Camera`])}</span><kbd>X</kbd><span>${Z([`بص ورا`,`Look back`])}</span><kbd>M</kbd><span>${Z([`الخريطة`,`Map`])}</span></div>`}</div></div>`);C5.controls&&(Q(`[data-touch]`,n).onclick=()=>C5.controls?.open());let r=!1;Q(`header .btn`,n).onclick=()=>{r&&$.state===`menu`?location.reload():e()},n.querySelectorAll(`[data-r]`).forEach(e=>e.oninput=()=>{X[e.dataset.r]=+e.value,$.snd.setVol(X.sfx,X.mus,X.amb),s6()}),n.querySelectorAll(`.seg`).forEach(e=>e.onclick=t=>{let n=t.target.closest(`button`);if(!n)return;let i=e.dataset.k;X[i]=n.dataset.v,i===`quality`&&(r=!0),i===`power`&&(u7=d7=f7=0,m7(),s7=0),s6(),e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===n))}),s9(n,()=>Q(`header .btn`,n).click())}function p9(){$.state=`pause`,$.snd.my(0,!1),$.snd.pause(!0);let e=()=>{$.snd.pause(!1),$.state=`play`,s9(null)},t=x5(`<div class="scr menu"><h1 style="font-size:clamp(48px,15vh,110px);line-height:1.15">${Z([`واقفين`,`Paused`])}</h1><nav><button class="go">${Z([`كمّل`,`Resume`])}</button><button data-p="map">${Z([`خريطة القاهرة`,`Map of Cairo`])}</button><button data-p="fix">${Z([`رجّعني على الطريق`,`Put me back on the road`])}</button><button data-p="set">${Z([`الإعدادات`,`Settings`])}</button><button data-p="end">${$.sh?.mode===`free`?Z([`روّح`,`Go home`]):Z([`سلّم الوردية بدري`,`End the shift early`])}</button></nav></div>`);Q(`.go`,t).onclick=e,t.querySelectorAll(`[data-p]`).forEach(t=>t.onclick=()=>{let n=t.dataset.p;n===`fix`?($.rescue(),e()):n===`set`?f9(p9):n===`map`?($.snd.pause(!1),$.state=`play`,u9(!1)):($.snd.pause(!1),$.finish())}),s9(t,e)}function m9(){let e=$.sh,t=e.mode===`free`,n=Math.round(e.cash+e.tips-e.fines-e.fuelCost-e.rent),r=n>=0,i=(e,t,n=!1)=>t>=.5?`<dt>${Z(e)}</dt><dd>${n?`−`:``}${g8(Math.round(t))}</dd>`:``,a=x5(`<div class="scr rcp"><div class="paper">${t?``:`<div class="stamp ${r?`g`:``}">${Z(r?[`اتسدد`,`Paid`]:[`ناقص`,`Short`])}</div>`}<h2>${Z(t?[`مشوار حلو`,`Nice drive`]:[`حساب الوردية`,`Shift account`])}</h2><p class="s">${Z(t?[$.zone.ar,$.zone.en]:e.day.n)}</p><div class="two"><dl>${i([`أجرة ${g8(e.trips)} زبون`,`Fares, ${e.trips} trips`],e.cash)}${i([`بقشيش وتسليك`,`Tips and threading`],e.tips)}${i([`بنزين`,`Petrol`],e.fuelCost,!0)}${i([`مخالفات`,`Fines`],e.fines,!0)}${i([`إيراد صاحب العربية`,`Car owner’s rent`],e.rent,!0)}<div class="ln"></div><dt class="tot">${Z(r?[`روّحت بـ`,`You take home`]:[`عليك`,`You owe`])}</dt><dd class="tot">${_8(Math.abs(n))}</dd><dt>${Z([`تسليكات`,`Threads`])}</dt><dd>${g8(e.passes)}</dd><dt>${Z([`أطول سلسلة`,`Longest chain`])}</dt><dd>×${g8(e.bestCombo)}</dd></dl><div class="end"><p class="v">${t?Z($.rank()):r?e.bestCombo>=14?Z([`الشارع كله بيتكلم عنك`,`The whole street is talking about you`]):Z([`بكرة وردية جديدة`,`Tomorrow is another shift`]):Z([`صاحب العربية زعلان. جرّب اليوم تاني`,`The owner is not happy. Try the day again`])}</p><div class="row"><button class="btn pri" data-e="next">${t?Z([`القائمة`,`Menu`]):r&&e.mode===`shift`?Z([`اليوم اللي بعده`,`Next day`]):Z([`من الأول`,`Try again`])}</button><button class="btn" data-e="share">${Z([`شير`,`Share`])}</button>${t?``:`<button class="btn" data-e="menu">${Z([`القائمة`,`Menu`])}</button>`}<button class="btn" data-e="gar">${Z([`الجراج`,`Garage`])}</button></div></div></div></div></div>`),o=async()=>{await $.menuScene(),l9()},s=(e,t)=>{let n=Q(`[data-e=${e}]`,a);n&&(n.onclick=t)};s(`menu`,o),s(`gar`,()=>d9(m9)),s(`share`,()=>h9(n,e)),s(`next`,()=>{if(t)o();else if(e.mode===`daily`)c9(`daily`,e.day,sx(w5.zones).zone.id);else{let e=S8[X.day];c9(`shift`,e,e.zone)}}),s9(a,o)}async function h9(e,t){let n=document.createElement(`canvas`);n.width=1080,n.height=1080;let r=n.getContext(`2d`);$.render(0),r.drawImage(n7.domElement,(n7.domElement.width-n7.domElement.height)/2,0,n7.domElement.height,n7.domElement.height,0,0,1080,1080);let i=r.createLinearGradient(0,300,0,1080);i.addColorStop(0,`rgba(16,18,24,0)`),i.addColorStop(.6,`rgba(16,18,24,.92)`),r.fillStyle=i,r.fillRect(0,0,1080,1080),r.textAlign=`center`,r.fillStyle=`#f28a1c`,r.font=`210px Rakkas`,r.fillText(Z(y5),540,690),r.fillStyle=`#fff`,r.font=`700 74px "Readex Pro Variable"`,r.fillText(Z(e>=0?[`روّحت بـ ${_8(e)}`,`Took home ${_8(e)}`]:[`عليّا ${_8(-e)}`,`I owe ${_8(-e)}`]),540,820),r.font=`500 46px "Readex Pro Variable"`,r.fillText(Z([`${g8(t.passes)} تسليكة، أطول سلسلة ×${g8(t.bestCombo)}`,`${t.passes} threads, longest chain ×${t.bestCombo}`]),540,900),r.fillText(Z([$.zone.ar,$.zone.en]),540,970);for(let e=0;e<54;e++)for(let t=0;t<2;t++)r.fillStyle=e+t&1?`#14161b`:`#f4f0e6`,r.fillRect(e*20,1040+t*20,20,20);let a=await new Promise(e=>n.toBlob(t=>e(t),`image/png`)),o=new File([a],`zahma.png`,{type:`image/png`});try{if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o]});return}}catch{return}let s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=`zahma.png`,s.click()}document.addEventListener(`visibilitychange`,()=>{document.hidden&&$?.state===`play`&&!$.bot&&p9()}),async function(){let e=document.getElementById(`gl`);try{n7=new r1({canvas:e,antialias:!1,powerPreference:X.power===`battery`?`low-power`:`high-performance`})}catch{Q(`p`,i7).textContent=Z([`المتصفح ده مش بيشغل ثري دي. جرّب كروم أو حدّثه`,`This browser cannot draw 3D. Try Chrome or update it`]);return}r7=v5.get(`q`)||(X.quality===`auto`?function(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``),r=navigator.deviceMemory||4,i=navigator.hardwareConcurrency||4;if(/swiftshader|llvmpipe|software|powervr|mali-[tg][45]|adreno.*[45]\d\d/i.test(n)||r<=2||i<=2||e.getParameter(e.MAX_TEXTURE_SIZE)<4096)return`low`;if(C5.touch){let e=/Adreno.*?(\d{3})/.exec(n),t=/Mali-G(\d+)/.exec(n);return e?+e[1]>=730?`high`:+e[1]>=618?`medium`:`low`:t?+t[1]>=710?`high`:+t[1]>=76&&+t[1]<100||+t[1]>=610?`medium`:`low`:/Apple/.test(n)?i>=6?`high`:`medium`:r>=6&&i>=8?`medium`:`low`}return/RTX|RX [67]\d|Apple M/i.test(n)?`ultra`:/Intel/i.test(n)&&!/Arc|Iris/i.test(n)?`medium`:i>=8?`high`:`medium`}(n7.getContext()):X.quality),X.power===`battery`&&!v5.has(`q`)&&(r7=`low`);let t={...nx[r7]||nx.medium};X.power===`battery`&&!v5.has(`q`)&&(t.shadow=0),n7.shadowMap.enabled=t.shadow>0,n7.shadowMap.type=1;let n=()=>{let e=C5.touch?31e5:83e5;n7.setPixelRatio(Math.min(devicePixelRatio||1,t.pr,Math.sqrt(e/Math.max(1,innerWidth*innerHeight)))),n7.setSize(innerWidth,innerHeight,!1),$&&($.cam.aspect=innerWidth/innerHeight,$.cam.updateProjectionMatrix()),e7&&(e7.dirty=!0)};n(),addEventListener(`resize`,n),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),s6(),location.reload()}),a7(.08),T5=new e2;let[r]=await Promise.all([fetch(`map/city.json`).then(e=>e.json()),document.fonts.load(`40px Rakkas`,`كشري`),document.fonts.load(`700 40px "Readex Pro Variable"`,`كشري`),document.fonts.load(`600 40px "Readex Pro Variable"`,`Cairo`)]);w5=r,a7(.25),T5.load().then(()=>{e7&&(e7.dirty=!0)});let i=await bx(Math.min(t.aniso,n7.capabilities.getMaxAnisotropy()),e=>a7(.25+e*.4));q.uNoise.value=i.noise,q.uFac.value=i.facades,q.uShop.value=i.shops,$=new ax(n7,w5,T5,t,C5),$.ui=t9,m7(),$.bot=v5.has(`bot`),window.G=$,window.S=X,$.snd.setVol(X.sfx,X.mus,X.amb),a7(.72),C5.mount(b5,$),b5.append(g7),E5=new h5(Q(`.mini canvas`)),e7=new g5(document.createElement(`canvas`),w5,T5,$.lm),e7.jamOf=e=>$.jamNow(e),C5.on=a9,await $.menuScene(),a7(.85);let a=performance.now();for(;$.world.ready($.pl.x,$.pl.z,150)<1&&performance.now()-a<12e3;)$.world.update($.pl.x,$.pl.z),await new Promise(e=>setTimeout(e,50));if(await $.post.warm($.scene,$.cam),a7(1),requestAnimationFrame(h7),setTimeout(()=>{i7.style.opacity=`0`,i7.style.pointerEvents=`none`,setTimeout(()=>i7.remove(),550)},150),v5.has(`go`)){let e=S8[+(v5.get(`day`)||0)];await c9(v5.get(`go`)||`shift`,e,v5.get(`zone`)||e.zone,v5.has(`h`)?+v5.get(`h`):void 0)}else l9();`serviceWorker`in navigator&&navigator.serviceWorker.register(`sw.js?v=my9i8wt9`).catch(()=>{})}().catch(e=>{console.error(e),Q(`p`,i7).textContent=Z([`التحميل وقف. اتأكد من النت وجرّب تاني`,`Loading stopped. Check your connection and try again`])});