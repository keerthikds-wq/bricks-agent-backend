(()=>{var fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fd=0,Wh=1,Od=2;var Gs=1,Bd=2,Ur=3,ps=0,dn=1,Se=2,Ws=0,Fr=1,Go=2,Xh=3,qh=4,kd=5;var Xs=100,zd=101,Hd=102,Vd=103,Gd=104,Wd=200,Xd=201,qd=202,Yd=203,Yh=204,$h=205,$d=206,Zd=207,Jd=208,jd=209,Qd=210,Kd=211,tp=212,ep=213,np=214,Ja=0,ja=1,Qa=2,Sr=3,Ka=4,tl=5,el=6,nl=7,Zh=0,ip=1,sp=2,wi=0,Jh=1,jh=2,Qh=3,Kh=4,Wo=5,tu=6,eu=7;var nu=300,qs=301,Or=302,Il=303,Ll=304,hi=1e3,bi=1001,il=1002,Ee=1003,rp=1004;var Xo=1005;var Oe=1006,Dl=1007;var Qn=1008;var Ke=1009,iu=1010,su=1011,Br=1012,Nl=1013,Xn=1014,Sn=1015,pn=1016,Ul=1017,Fl=1018,Ys=1020,ru=35902,ou=35899,au=1021,lu=1022,wn=1023,Hi=1026,Xi=1027,kr=1028,Ol=1029,ms=1030,Bl=1031;var kl=1033,qo=33776,Yo=33777,$o=33778,Zo=33779,zl=35840,Hl=35841,Vl=35842,Gl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,$l=37489,Jo=37490,Zl=37491,Jl=37808,jl=37809,Ql=37810,Kl=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,jo=36285,mc=36286;var yo=2300,sl=2301,$a=2302,Dh=2303,Nh=2400,Uh=2401,Fh=2402;var op=3200;var gc=0,ap=1,mi="",Le="srgb",Mo="srgb-linear",bo="linear",ue="srgb";var Za=7680;var lp=519,cp=512,hp=513,up=514,cu=515,fp=516,dp=517,hu=518,uu=519,pp=35044;var fu="300 es",Jn=2e3,wr=2001;function lg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){let n=So("canvas");return n.style.display="block",n}var Kf={},Er=null;function du(...n){let t="THREE."+n.shift();Er?Er("log",t,...n):console.log(t,...n)}function gp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ft(...n){n=gp(n);let t="THREE."+n.shift();if(Er)Er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=gp(n);let t="THREE."+n.shift();if(Er)Er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fs(...n){let t=n.join(" ");t in Kf||(Kf[t]=!0,Ft(...n))}function xp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _p={[Ja]:Ja,[Qa]:el,[Ka]:Ka,[Sr]:tl,[ja]:ja,[el]:Qa,[nl]:nl,[tl]:Sr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,_o=Math.PI/180,Tr=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function pu(n,t){return(n%t+t)%t}function hg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ug(n,t,e){return n!==t?(e-n)/(t-n):0}function vo(n,t,e){return(1-e)*n+e*t}function fg(n,t,e,i){return vo(n,t,1-Math.exp(-e*i))}function dg(n,t=1){return t-Math.abs(pu(n,t*2)-t)}function pg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function mg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function gg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xg(n,t){return n+Math.random()*(t-n)}function _g(n){return n*(.5-Math.random())}function vg(n){n!==void 0&&(td=n);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yg(n){return n*_o}function Mg(n){return n*Tr}function bg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Sg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(n,t){if(t.constructor===Float32Array)return n;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yp(n,t){if(t.constructor===Float32Array)return n;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ei={DEG2RAD:_o,RAD2DEG:Tr,generateUUID:zr,clamp:Zt,euclideanModulo:pu,mapLinear:hg,inverseLerp:ug,lerp:vo,damp:fg,pingpong:dg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:_g,seededRandom:vg,degToRad:yg,radToDeg:Mg,isPowerOfTwo:bg,ceilPowerOfTwo:Sg,floorPowerOfTwo:mu,setQuaternionFromProperEuler:wg,normalize:yp,denormalize:vp},bu=class bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var St=bu,Be=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);p=Math.sin(p*v)/y,a=Math.sin(a*v)/y,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+x*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var O=Su,ch=new O,ed=new Be,wu=class wu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],M=s[7],E=s[2],T=s[5],_=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*g+a*y+l*T,r[6]=o*p+a*M+l*_,r[1]=c*x+h*v+u*E,r[4]=c*g+h*y+u*T,r[7]=c*p+h*M+u*_,r[2]=f*x+d*v+m*E,r[5]=f*g+d*y+m*T,r[8]=f*p+d*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var Xt=wu,hh=new Xt,nd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let n={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mo]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}var se=Eg();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=So("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tg=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Ag=0,fh=new O,Ln=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,s=bi,r=Oe,o=Qn,a=wn,l=Ke,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=zr(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=nu;Ln.DEFAULT_ANISOTROPY=1;var Eu=class Eu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,E=(p+1)/2,T=(h+f)/4,_=(u+x)/4,b=(m+g)/4;return y>M&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=_/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eu.prototype.isVector4=!0;var xe=Eu,ol=class extends ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wo=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pl=class Pl{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Cg)}lookAt(t,e,i){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Qi.crossVectors(i,Hn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Qi.crossVectors(i,Hn)),Qi.normalize(),Sa.crossVectors(Hn,Qi),s[0]=Qi.x,s[4]=Sa.x,s[8]=Hn.x,s[1]=Qi.y,s[5]=Sa.y,s[9]=Hn.y,s[2]=Qi.z,s[6]=Sa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],M=i[11],E=i[15],T=s[0],_=s[4],b=s[8],S=s[12],A=s[1],R=s[5],C=s[9],L=s[13],P=s[2],U=s[6],k=s[10],z=s[14],$=s[3],Z=s[7],J=s[11],rt=s[15];return r[0]=o*T+a*A+l*P+c*$,r[4]=o*_+a*R+l*U+c*Z,r[8]=o*b+a*C+l*k+c*J,r[12]=o*S+a*L+l*z+c*rt,r[1]=h*T+u*A+f*P+d*$,r[5]=h*_+u*R+f*U+d*Z,r[9]=h*b+u*C+f*k+d*J,r[13]=h*S+u*L+f*z+d*rt,r[2]=m*T+x*A+g*P+p*$,r[6]=m*_+x*R+g*U+p*Z,r[10]=m*b+x*C+g*k+p*J,r[14]=m*S+x*L+g*z+p*rt,r[3]=v*T+y*A+M*P+E*$,r[7]=v*_+y*R+M*U+E*Z,r[11]=v*b+y*C+M*k+E*J,r[15]=v*S+y*L+M*z+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15],v=l*d-c*f,y=a*d-c*u,M=a*f-l*u,E=o*d-c*h,T=o*f-l*h,_=o*u-a*h;return e*(x*v-g*y+p*M)-i*(m*v-g*E+p*T)+s*(m*y-x*E+p*_)-r*(m*M-x*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=e*a-i*o,y=e*l-s*o,M=e*c-r*o,E=i*l-s*a,T=i*c-r*a,_=s*c-r*l,b=h*x-u*m,S=h*g-f*m,A=h*p-d*m,R=u*g-f*x,C=u*p-d*x,L=f*p-d*g,P=v*L-y*C+M*R+E*A-T*S+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(a*L-l*C+c*R)*U,t[1]=(s*C-i*L-r*R)*U,t[2]=(x*_-g*T+p*E)*U,t[3]=(f*T-u*_-d*E)*U,t[4]=(l*A-o*L-c*S)*U,t[5]=(e*L-s*A+r*S)*U,t[6]=(g*M-m*_-p*y)*U,t[7]=(h*_-f*M+d*y)*U,t[8]=(o*C-a*A+c*b)*U,t[9]=(i*A-e*C-r*b)*U,t[10]=(m*T-x*M+p*v)*U,t[11]=(u*M-h*T-d*v)*U,t[12]=(a*S-o*R-l*b)*U,t[13]=(e*R-i*S+s*b)*U,t[14]=(x*y-m*E-g*v)*U,t[15]=(h*E-u*y+f*v)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=l*c,y=l*h,M=l*u,E=i.x,T=i.y,_=i.z;return s[0]=(1-(x+p))*E,s[1]=(d+M)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+y)*_,s[9]=(g-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let c=1/o,h=1/a,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Jn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===wr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Pl.prototype.isMatrix4=!0;var qt=Pl,cr=new O,ai=new qt,Rg=new O(0,0,0),Cg=new O(1,1,1),Qi=new O,Sa=new O,Hn=new O,sd=new qt,rd=new Be,yn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pg=0,od=new O,hr=new Be,Ni=new qt,wa=new O,co=new O,Ig=new O,Lg=new Be,ad=new O(1,0,0),ld=new O(0,1,0),cd=new O(0,0,1),hd={type:"added"},Dg={type:"removed"},ur={type:"childadded",child:null},dh={type:"childremoved",child:null},Mn=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new yn,i=new Be,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Xt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(co,wa,this.up):Ni.lookAt(wa,co,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ni),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),ur.child=t,this.dispatchEvent(ur),ur.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,Ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new O(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=pu(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=Mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return se.workingToColorSpace(vn.copy(this),t),Math.round(Zt(vn.r*255,0,255))*65536+Math.round(Zt(vn.g*255,0,255))*256+Math.round(Zt(vn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Le){se.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Ea);let i=vo(Ki.h,Ea.h,e),s=vo(Ki.s,Ea.s,e),r=vo(Ki.l,Ea.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new mt;mt.NAMES=Mp;var Eo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new O,Ui=new O,mh=new O,Fi=new O,fr=new O,dr=new O,ud=new O,gh=new O,xh=new O,_h=new O,vh=new xe,yh=new xe,Mh=new xe,is=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Ui.subVectors(i,e),mh.subVectors(t,e);let o=li.dot(li),a=li.dot(Ui),l=li.dot(mh),c=Ui.dot(Ui),h=Ui.dot(mh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return vh.setScalar(0),yh.setScalar(0),Mh.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(Mh,r.z),o}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Ui.subVectors(t,e),li.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),li.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,i),dr.subVectors(r,i),gh.subVectors(t,i);let l=fr.dot(gh),c=dr.dot(gh);if(l<=0&&c<=0)return e.copy(i);xh.subVectors(t,s);let h=fr.dot(xh),u=dr.dot(xh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(fr,o);_h.subVectors(t,r);let d=fr.dot(_h),m=dr.dot(_h);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(dr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ud.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ud,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ho),Aa.subVectors(this.max,ho),pr.subVectors(t.a,ho),mr.subVectors(t.b,ho),gr.subVectors(t.c,ho),ts.subVectors(mr,pr),es.subVectors(gr,mr),Ls.subVectors(pr,gr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ls.z,Ls.y,ts.z,0,-ts.x,es.z,0,-es.x,Ls.z,0,-Ls.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ls.y,Ls.x,0];return!bh(e,pr,mr,gr,Aa)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,pr,mr,gr,Aa))?!1:(Ra.crossVectors(ts,es),e=[Ra.x,Ra.y,Ra.z],bh(e,pr,mr,gr,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new O,new O,new O,new O,new O,new O,new O,new O],ci=new O,Ta=new Fn,pr=new O,mr=new O,gr=new O,ts=new O,es=new O,Ls=new O,ho=new O,Aa=new O,Ra=new O,Ds=new O;function bh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ki=Ug();function Ug(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fg(n){Math.abs(n)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),n=Zt(n,-65504,65504),ki.floatView[0]=n;let t=ki.uint32View[0],e=t>>23&511;return ki.baseTable[e]+((t&8388607)>>ki.shiftTable[e])}function Og(n){let t=n>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[t]+(n&1023)]+ki.exponentTable[t],ki.floatView[0]}var Pr=class{static toHalfFloat(t){return Fg(t)}static fromHalfFloat(t){return Og(t)}},Ye=new O,Ca=new St,Bg=0,$e=class extends ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.array)}};var Os=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bs=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},kg=new Fn,uo=new O,Sh=new O,fi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);let e=uo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Sh)),this.expandByPoint(uo.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zg=0,Zn=new qt,wh=new Mn,xr=new O,Vn=new Fn,fo=new Fn,an=new O,_e=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lg(t)?Bs:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Vn.min,fo.min),Vn.expandByPoint(an),an.addVectors(Vn.max,fo.max),Vn.expandByPoint(an)):(Vn.expandByPoint(fo.min),Vn.expandByPoint(fo.max))}Vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),an.add(xr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new O,l[S]=new O;let h=new O,u=new O,f=new O,d=new St,m=new St,x=new St,g=new O,p=new O;function v(S,A,R){c[S]=c[A]=c[R]=1,h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),a[S].add(g),a[A].add(g),a[R].add(g),l[S].add(p),l[A].add(p),l[R].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,A=y.length;S<A;++S){let R=y[S],C=R.start,L=R.count;for(let P=C,U=C+L;P<U;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new O,E=new O,T=new O,_=new O;function b(S){T.fromBufferAttribute(s,S),_.copy(T);let A=a[S];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(_,A);let C=E.dot(l[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,C)}for(let S=0,A=i.count;S<A;++S)c[S]&&b(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=new O,Hg=new O,Vg=new Xt,Pn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eh.subVectors(i,e).cross(Hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vg.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gg=0,Vi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Fr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=$h,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new O,Th=new O,Pa=new O,Ia=new O,ss=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Th.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=Ia.dot(this.direction),l=-Ia.dot(Pa),c=Ia.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Th).addScaledVector(Pa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=i.x-o.x,v=i.y-o.y,y=i.z-o.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,b,S,A,R,C,L,P,U,k,z,$;if(M>=E&&M>=T?(S=l,C=u,U=m,$=p,l>=0?(_=c,b=h,A=f,R=d,L=x,P=g,k=v,z=y):(_=h,b=c,A=d,R=f,L=g,P=x,k=y,z=v)):E>=T?(S=c,C=f,U=x,$=v,c>=0?(_=h,b=l,A=d,R=u,L=g,P=m,k=y,z=p):(_=l,b=h,A=u,R=d,L=m,P=g,k=p,z=y)):(S=h,C=d,U=g,$=y,h>=0?(_=l,b=c,A=u,R=f,L=m,P=x,k=p,z=v):(_=c,b=l,A=f,R=u,L=x,P=m,k=v,z=p)),S===0)return null;let Z=_/S,J=b/S,rt=1/S,dt=A-Z*C,Rt=R-J*C,tt=L-Z*U,it=P-J*U,lt=k-Z*$,gt=z-J*$,ct=lt*it-gt*tt,Dt=dt*gt-Rt*lt,de=tt*Rt-it*dt;if(s){if(ct<0||Dt<0||de<0)return null}else if((ct<0||Dt<0||de<0)&&(ct>0||Dt>0||de>0))return null;let Bt=ct+Dt+de;if(Bt===0)return null;let re=rt*(ct*C+Dt*U+de*$);return(Bt>0?re<0:re>0)?null:this.at(re/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new qt,Ns=new ss,La=new fi,dd=new O,Da=new O,Na=new O,Ua=new O,Ah=new O,Fa=new O,pd=new O,Oa=new O,jt=class extends Mn{constructor(t=new _e,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ah.fromBufferAttribute(u,t),o?Fa.addScaledVector(Ah,h):Fa.addScaledVector(Ah.sub(e),h))}e.add(Fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(La.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(La,dd)===null||Ns.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=y;M<E;M+=3){let T=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);s=Ba(this,p,t,i,c,h,u,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Ba(this,o,t,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,E=y;M<E;M+=3){let T=M,_=M+1,b=M+2;s=Ba(this,p,t,i,c,h,u,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,M=g+2;s=Ba(this,o,t,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wg(n,t,e,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:n}}function Ba(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Da),n.getVertexPosition(l,Na),n.getVertexPosition(c,Ua);let h=Wg(n,t,e,i,Da,Na,Ua,pd);if(h){let u=new O;is.getBarycoord(pd,Da,Na,Ua,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,l,c,u,new St)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=is.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};is.getNormal(Da,Na,Ua,f.normal),h.face=f,h.barycoord=u}return h}var jn=class extends Ln{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ee,h=Ee,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new qt,md=new qt,ka=[],gd=new Fn,Xg=new qt,po=new jt,mo=new fi,di=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),gd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_r),mo.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),t.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),md.multiplyMatrices(i,_r),po.matrixWorld=md,po.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let l=ka[o];l.instanceId=r,l.object=this,e.push(l)}ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,kr,Sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new fi,qg=new St(.5,.5),za=new O,rs=class{constructor(t=new Pn,e=new Pn,i=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-m,E-v).normalize(),s[1].setComponents(c+o,d+h,p+m,E+v).normalize(),s[2].setComponents(c+a,d+u,p+x,E+y).normalize(),s[3].setComponents(c-a,d-u,p-x,E-y).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,p-g,E-M).normalize();else if(s[4].setComponents(c-l,d-f,p-g,E-M).normalize(),e===Jn)s[5].setComponents(c+l,d+f,p+g,E+M).normalize();else if(e===wr)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=qg.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new qt,ll=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ir=class extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new O,hl=new O,_d=new qt,go=new ss,Ha=new fi,Rh=new O,vd=new O,ul=class extends Mn{constructor(t=new _e,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new Ht(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;_d.copy(s).invert(),go.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),y=Va(this,t,go,l,p,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Va(this,t,go,l,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Va(this,t,go,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Va(this,t,go,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(cl.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(cl,hl,Rh,vd)>i)return;Rh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rh);if(!(c<t.near||c>t.far))return{distance:c,point:vd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var yd=new O,Md=new O,To=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)yd.fromBufferAttribute(e,s),Md.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yd.distanceTo(Md);t.setAttribute("lineDistance",new Ht(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ao=class extends Ln{constructor(t=[],e=qs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends Ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Ln{constructor(t,e,i=Xn,s,r,o,a=Ee,l=Ee,c,h=Hi,u=1){if(h!==Hi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends pi{constructor(t,e=Xn,i=qs,s,r,o=Ee,a=Ee,l,c=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function m(x,g,p,v,y,M,E,T,_,b,S){let A=M/_,R=E/b,C=M/2,L=E/2,P=T/2,U=_+1,k=b+1,z=0,$=0,Z=new O;for(let J=0;J<k;J++){let rt=J*R-L;for(let dt=0;dt<U;dt++){let Rt=dt*A-C;Z[x]=Rt*v,Z[g]=rt*y,Z[p]=P,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(dt/_),u.push(1-J/b),z+=1}}for(let J=0;J<b;J++)for(let rt=0;rt<_;rt++){let dt=f+rt+U*J,Rt=f+rt+U*(J+1),tt=f+(rt+1)+U*(J+1),it=f+(rt+1)+U*J;l.push(dt,Rt,it),l.push(Rt,tt,it),$+=6}a.addGroup(d,$,S),d+=$,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Po=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Io=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function v(){let M=new O,E=new O,T=0,_=(e-t)/i;for(let b=0;b<=r;b++){let S=[],A=b/r,R=A*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,P=L*l+a,U=Math.sin(P),k=Math.cos(P);E.x=R*U,E.y=-A*i+g,E.z=R*k,u.push(E.x,E.y,E.z),M.set(U,_,k).normalize(),f.push(M.x,M.y,M.z),d.push(L,1-A),S.push(m++)}x.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let A=x[S][b],R=x[S+1][b],C=x[S+1][b+1],L=x[S][b+1];(t>0||S!==0)&&(h.push(A,R,L),T+=3),(e>0||S!==r-1)&&(h.push(R,C,L),T+=3)}c.addGroup(p,T,0),p+=T}function y(M){let E=m,T=new St,_=new O,b=0,S=M===!0?t:e,A=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let R=m;for(let C=0;C<=s;C++){let P=C/s*l+a,U=Math.cos(P),k=Math.sin(P);_.x=S*k,_.y=g*A,_.z=S*U,u.push(_.x,_.y,_.z),f.push(0,A,0),T.x=U*.5+.5,T.y=k*.5*A+.5,d.push(T.x,T.y),m++}for(let C=0;C<s;C++){let L=E+C,P=R+C;M===!0?h.push(P,P+1,L):h.push(P+1,P,L),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fl=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new O,M=new O,E=new O;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],M),d(e[T+2],E),l(y,M,E,v)}function l(v,y,M,E){let T=E+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let S=v.clone().lerp(M,b/T),A=y.clone().lerp(M,b/T),R=T-b;for(let C=0;C<=R;C++)C===0&&b===T?_[b][C]=S:_[b][C]=S.clone().lerp(A,C/R)}for(let b=0;b<T;b++)for(let S=0;S<2*(T-b)-1;S++){let A=Math.floor(S/2);S%2===0?(f(_[b][A+1]),f(_[b+1][A]),f(_[b][A])):(f(_[b][A+1]),f(_[b+1][A+1]),f(_[b+1][A]))}}function c(v){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let M=g(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(M,1-E)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],M=o[v+2],E=o[v+4],T=Math.max(y,M,E),_=Math.min(y,M,E);T>.9&&_<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let v=new O,y=new O,M=new O,E=new O,T=new St,_=new St,b=new St;for(let S=0,A=0;S<r.length;S+=9,A+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),T.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(v).add(y).add(M).divideScalar(3);let R=g(E);x(T,A+0,v,R),x(_,A+2,y,R),x(b,A+4,M,R)}}function x(v,y,M,E){E<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var dl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new qt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function xu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var bd=new O,Sd=new O,Ch=new xu,Ph=new xu,Ih=new xu,Lo=class extends dl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),c=Sd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ch.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Ph.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Ih.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ph.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ih.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ch.calc(l),Ph.calc(l),Ih.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=bp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Qg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,e,a,l,c,0),o}function bp(n,t,e,i,s){let r;if(s===cx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=wd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=wd(o/i|0,n[o],n[o+1],r);return r&&Lr(r,r.next)&&(Uo(r),r=r.next),r}function ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lr(e,e.next)||De(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ix(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Zg(n,i,s,r):$g(n)){t.push(l.i,n.i,c.i),Uo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Jg(ks(n),t),Do(n,t,e,i,s,r,2)):o===2&&jg(n,t,e,i,s,r):Do(ks(n),t,e,i,s,r,1);break}}}function $g(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&xo(s,a,r,l,o,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=Oh(d,m,t,e,i),v=Oh(x,g,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&xo(a,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&xo(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&xo(a,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&xo(a,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Lr(i,s)&&wp(i,e,e.next,s)&&No(i,s)&&No(s,i)&&(t.push(i.i,e.i,s.i),Uo(e),Uo(e.next),e=n=s),e=e.next}while(e!==n);return ks(e)}function jg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ox(o,a)){let l=Ep(o,a);o=ks(o,o.next),l=ks(l,l.next),Do(o,t,e,i,s,r,0),Do(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Qg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=bp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(rx(c))}s.sort(Kg);for(let r=0;r<s.length;r++)e=tx(s[r],e);return e}function Kg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function tx(n,t){let e=ex(n,t);if(!e)return t;let i=Ep(e,n);return ks(i,i.next),ks(e,e.next)}function ex(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Lr(n,e))return e;do{if(Lr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);No(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&nx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function nx(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function ix(n,t,e,i){let s=n;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sx(s)}function sx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Oh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function xo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Sp(n,t,e,i,s,r,o,a)}function ox(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ax(n,t)&&(No(n,t)&&No(t,n)&&lx(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||Lr(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lr(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){let s=Wa(De(n,t,e)),r=Wa(De(n,t,i)),o=Wa(De(e,i,n)),a=Wa(De(e,i,t));return!!(s!==r&&o!==a||s===0&&Ga(n,e,t)||r===0&&Ga(n,i,t)||o===0&&Ga(e,n,i)||a===0&&Ga(e,t,i))}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wa(n){return n>0?1:n<0?-1:0}function ax(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function No(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function lx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=Bh(n.i,n.x,n.y),i=Bh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wd(n,t,e,i){let s=Bh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var kh=class{static triangulate(t,e,i=2){return Yg(t,e,i)}},Fo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ed(t),Td(i,t);let o=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Td(i,e[l]);let a=kh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ed(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Td(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Oo=class n extends fl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var fn=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,M=v+c*(p+1),E=v+1+c*(p+1),T=v+1+c*p;d.push(y,M,T),d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Bo=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new O,m=new St;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let v=p+g,y=v,M=v+i+1,E=v+i+2,T=v+1;a.push(y,M,T),a.push(M,E,T)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var as=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let v=[],y=p/i,M=o+y*a,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let S=b/e,A=s+S*r;u.x=-T*Math.cos(A),u.y=E,u.z=T*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=h[p][v+1],M=h[p][v],E=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(y,M,T),(p!==i-1||l<Math.PI)&&d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ad(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function Ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _u(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Tp={clone:$s,merge:En},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new St().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends bn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ml=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-i;break;case Fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,l=2*i-e;break;case Fh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+y*o[l+E]+M*o[u+E];return r}},_l=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},vl=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends ls{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],p=d*f+m*2,v=u[p],y=u[p+1],M=t*f+m*2,E=h[M],T=h[M+1],_=px(i,e,v,E,s);r[m]=Ap(_,x,y,T,g)}return r}};function Ap(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function dx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function px(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ap(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=dx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xa(t.settings)&&(i.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Xa(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Xa(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=sl;var cs=class extends Wn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=yo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="color";var bl=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";var Sl=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Wn{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=yo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Wn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Lh=new qt,Pd=new O,Id=new O,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qa=new O,Ya=new Be,Mi=new O,zs=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Ya,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(qa,Ya,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new O,Ld=new St,Dd=new St,In=class extends zs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends zs{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zh=class extends Rl{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,Mr=1,us=class extends Mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new In(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new In(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new In(yr,Mr,t,e);a.layers=this.layers,this.add(a);let l=new In(yr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new In(yr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Cl=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",mx=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",gx="[^"+vu.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",yu),_x=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Mx=new RegExp("^"+xx+_x+vx+yx+"$"),bx=["material","materials","bones","map"],Hh=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=Mx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Hh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var Nd=new qt,Vs=class{constructor(t,e,i=0,s=1/0){this.ray=new ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(t,e=!0,i=[]){return Vh(t,this,i,e),i.sort(Ud),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,i,e);return i.sort(Ud),i}};function Ud(n,t){return n.distance-t.distance}function Vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],t,e,!0)}}var Ho=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ft("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Nr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Tu=class Tu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Tu.prototype.isMatrix2=!0;var Gh=Tu;var Vo=class extends ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mu(n,t,e,i){let s=Sx(i);switch(e){case au:return n*t;case kr:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case Bl:return n*t*2/s.components*s.byteLength;case lu:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case kl:return n*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Gl:return Math.max(n,16)*Math.max(t,8)/4;case zl:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case Wl:case Xl:case Yl:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ql:case Jo:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jo:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(n){switch(n){case Ke:case iu:return{byteLength:1,components:1};case Br:case su:case pn:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case Xn:case Nl:case Sn:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ex(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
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
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,Jx=`vec3 transformedNormal = objectNormal;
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
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,S_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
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
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform float backgroundBlurriness;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Vv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,jv=`#define TOON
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
}`,Qv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 color;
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
}`,iy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Px,alphatest_pars_fragment:Ix,aomap_fragment:Lx,aomap_pars_fragment:Dx,batching_pars_vertex:Nx,batching_vertex:Ux,begin_vertex:Fx,beginnormal_vertex:Ox,bsdfs:Bx,iridescence_fragment:kx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:$x,common:Zx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:jx,displacementmap_vertex:Qx,emissivemap_fragment:Kx,emissivemap_pars_fragment:t_,colorspace_fragment:e_,colorspace_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:s_,envmap_pars_fragment:r_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:x_,envmap_vertex:a_,fog_vertex:l_,fog_pars_vertex:c_,fog_fragment:h_,fog_pars_fragment:u_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:d_,lights_lambert_fragment:p_,lights_lambert_pars_fragment:m_,lights_pars_begin:g_,lights_toon_fragment:__,lights_toon_pars_fragment:v_,lights_phong_fragment:y_,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:S_,lights_fragment_begin:w_,lights_fragment_maps:E_,lights_fragment_end:T_,lightprobes_pars_fragment:A_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:I_,map_fragment:L_,map_pars_fragment:D_,map_particle_fragment:N_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:B_,morphcolor_vertex:k_,morphnormal_vertex:z_,morphtarget_pars_vertex:H_,morphtarget_vertex:V_,normal_fragment_begin:G_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:Q_,opaque_fragment:K_,packing:tv,premultiplied_alpha_fragment:ev,project_vertex:nv,dithering_fragment:iv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:av,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:hv,skinbase_vertex:uv,skinning_pars_vertex:fv,skinning_vertex:dv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:xv,tonemapping_pars_fragment:_v,transmission_fragment:vv,transmission_pars_fragment:yv,uv_pars_fragment:Mv,uv_pars_vertex:bv,uv_vertex:Sv,worldpos_vertex:wv,background_vert:Ev,background_frag:Tv,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Pv,depth_vert:Iv,depth_frag:Lv,distance_vert:Dv,distance_frag:Nv,equirect_vert:Uv,equirect_frag:Fv,linedashed_vert:Ov,linedashed_frag:Bv,meshbasic_vert:kv,meshbasic_frag:zv,meshlambert_vert:Hv,meshlambert_frag:Vv,meshmatcap_vert:Gv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:$v,meshphysical_vert:Zv,meshphysical_frag:Jv,meshtoon_vert:jv,meshtoon_frag:Qv,points_vert:Kv,points_frag:ty,shadow_vert:ey,shadow_frag:ny,sprite_vert:iy,sprite_frag:sy},wt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Ai={basic:{uniforms:En([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:En([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:En([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:En([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:En([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:En([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:En([wt.points,wt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:En([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:En([wt.common,wt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:En([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:En([wt.sprite,wt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:En([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:En([wt.lights,wt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ai.physical={uniforms:En([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var xc={r:0,b:0,g:0},ry=new qt,jp=new Xt;jp.set(-1,0,0,0,1,0,0,0,1);function oy(n,t,e,i,s,r){let o=new mt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let M=v.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(v){let y=!1,M=d(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new jt(new os(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$s(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=se.getTransfer(M.colorSpace)!==ue,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new jt(new fn(2,2),new Qe({name:"BackgroundMaterial",uniforms:$s(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(xc,_u(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:x,dispose:p}}function ay(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,C,L,P,U){let k=!1,z=u(R,P,L,C);r!==z&&(r=z,c(r.object)),k=d(R,P,L,U),k&&m(R,P,L,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(R,C,L,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,C,L,P){let U=P.wireframe===!0,k=i[C.id];k===void 0&&(k={},i[C.id]=k);let z=R.isInstancedMesh===!0?R.id:0,$=k[z];$===void 0&&($={},k[z]=$);let Z=$[L.id];Z===void 0&&(Z={},$[L.id]=Z);let J=Z[U];return J===void 0&&(J=f(l()),Z[U]=J),J}function f(R){let C=[],L=[],P=[];for(let U=0;U<e;U++)C[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:P,object:R,attributes:{},index:null}}function d(R,C,L,P){let U=r.attributes,k=C.attributes,z=0,$=L.getAttributes();for(let Z in $)if($[Z].location>=0){let rt=U[Z],dt=k[Z];if(dt===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor)),rt===void 0||rt.attribute!==dt||dt&&rt.data!==dt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function m(R,C,L,P){let U={},k=C.attributes,z=0,$=L.getAttributes();for(let Z in $)if($[Z].location>=0){let rt=k[Z];rt===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor));let dt={};dt.attribute=rt,rt&&rt.data&&(dt.data=rt.data),U[Z]=dt,z++}r.attributes=U,r.attributesNum=z,r.index=P}function x(){let R=r.newAttributes;for(let C=0,L=R.length;C<L;C++)R[C]=0}function g(R){p(R,0)}function p(R,C){let L=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;L[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),U[R]!==C&&(n.vertexAttribDivisor(R,C),U[R]=C)}function v(){let R=r.newAttributes,C=r.enabledAttributes;for(let L=0,P=C.length;L<P;L++)C[L]!==R[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function y(R,C,L,P,U,k,z){z===!0?n.vertexAttribIPointer(R,C,L,U,k):n.vertexAttribPointer(R,C,L,P,U,k)}function M(R,C,L,P){x();let U=P.attributes,k=L.getAttributes(),z=C.defaultAttributeValues;for(let $ in k){let Z=k[$];if(Z.location>=0){let J=U[$];if(J===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let rt=J.normalized,dt=J.itemSize,Rt=t.get(J);if(Rt===void 0)continue;let tt=Rt.buffer,it=Rt.type,lt=Rt.bytesPerElement,gt=it===n.INT||it===n.UNSIGNED_INT||J.gpuType===Nl;if(J.isInterleavedBufferAttribute){let ct=J.data,Dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,de=J.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Bt=0;Bt<Z.locationSize;Bt++)p(Z.location+Bt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Bt=0;Bt<Z.locationSize;Bt++)g(Z.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Bt=0;Bt<Z.locationSize;Bt++)y(Z.location+Bt,dt/Z.locationSize,it,rt,Dt*lt,(de+dt/Z.locationSize*Bt)*lt,gt)}else{if(J.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)p(Z.location+ct,J.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ct=0;ct<Z.locationSize;ct++)g(Z.location+ct);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let ct=0;ct<Z.locationSize;ct++)y(Z.location+ct,dt/Z.locationSize,it,rt,dt*lt,dt/Z.locationSize*ct*lt,gt)}}else if(z!==void 0){let rt=z[$];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(Z.location,rt);break;case 3:n.vertexAttrib3fv(Z.location,rt);break;case 4:n.vertexAttrib4fv(Z.location,rt);break;default:n.vertexAttrib1fv(Z.location,rt)}}}}v()}function E(){S();for(let R in i){let C=i[R];for(let L in C){let P=C[L];for(let U in P){let k=P[U];for(let z in k)h(k[z].object),delete k[z];delete P[U]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let C=i[R.id];for(let L in C){let P=C[L];for(let U in P){let k=P[U];for(let z in k)h(k[z].object),delete k[z];delete P[U]}}delete i[R.id]}function _(R){for(let C in i){let L=i[C];for(let P in L){let U=L[P];if(U[R.id]===void 0)continue;let k=U[R.id];for(let z in k)h(k[z].object),delete k[z];delete U[R.id]}}}function b(R){for(let C in i){let L=i[C],P=R.isInstancedMesh===!0?R.id:0,U=L[P];if(U!==void 0){for(let k in U){let z=U[k];for(let $ in z)h(z[$].object),delete z[$];delete U[k]}delete L[P],Object.keys(L).length===0&&delete i[C]}}}function S(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function ly(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==wn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ke&&_!==Sn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:T}}function hy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Pn,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,y=v*4,M=p.clippingState||null;l.value=M,M=h(m,f,y,d);for(let E=0;E!==y;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Zs=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Ws});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Oe),new us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Cp=256,uy=3,fy=20,Qp=256,Kp=16,dy=3,py=new O,my=new mt,Js=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new jt(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=py}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(my));let g=new us(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cp,mu(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===Or?this._setSize(t.image.length===0?Cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pp(t,!1,!1),i=Math.log2(t)-uy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gy(),this._integrationMaterial=xy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-dy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_y());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Pp(n,t,e){return new Zs(n,{minFilter:Qn,generateMipmaps:t,type:pn,colorSpace:Mo,depthBuffer:e})}function ta(n,t,e){return new Qe({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:dn,blending:Ws,depthTest:!1,depthWrite:!1})}function gy(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function xy(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function _y(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function Ip(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lp(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Il||d===Ll)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Zs(m.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Il||d===Ll,x=d===qs||d===Or;if(m||x){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Js(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Js(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Il?f.mapping=qs:d===Ll&&(f.mapping=Or),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function yy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fs("WebGLRenderer: "+i+" extension not supported."),s}}}function My(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,y=g.count>=65535?Bs:Os,M=new y(Math.ceil(v/3)*6,1),E=M.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,S=0;b<v;b+=3){let A=_[b+0],R=_[b+1],C=_[b+2];E[S++]=A,E[S++]=R,E[S++]=R,E[S++]=C,E[S++]=C,E[S++]=A}}else{p=g.version;for(let _=0,b=0;_<v;_+=3){let S=_+0,A=_+1,R=_+2;E[b++]=S,E[b++]=A,E[b++]=A,E[b++]=R,E[b++]=R,E[b++]=S}}M.version=p;let T=r.get(m);T&&t.remove(T),r.set(m,M)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function by(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function wy(n,t,e){let i=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*u),_=new wo(T,M,E,u);_.type=Sn,_.needsUpdate=!0;let b=y*4;for(let A=0;A<u;A++){let R=g[A],C=p[A],L=v[A],P=M*E*4*A;for(let U=0;U<R.count;U++){let k=U*b;d===!0&&(s.fromBufferAttribute(R,U),T[P+k+0]=s.x,T[P+k+1]=s.y,T[P+k+2]=s.z,T[P+k+3]=0),m===!0&&(s.fromBufferAttribute(C,U),T[P+k+4]=s.x,T[P+k+5]=s.y,T[P+k+6]=s.z,T[P+k+7]=0),x===!0&&(s.fromBufferAttribute(L,U),T[P+k+8]=s.x,T[P+k+9]=s.y,T[P+k+10]=s.z,T[P+k+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new St(M,E)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ey(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ty={[Jh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Wo]:"CUSTOM_TONE_MAPPING"};function Ay(n,t,e,i,s,r){let o=new ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new Hs(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,v=null,y=[],M=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<y.length;_++){let b=y[_];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;let T=o.width,_=o.height;y.length>0&&a===null&&(a=new ln(T,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(T,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(S=>S.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new pi(T,_),r===!0&&(c.format=Xi,c.type=Ys)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let S=0;S<y.length;S++){let A=y[S];A.setSize&&A.setSize(T,_),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,T){if(g||E.toneMapping===wi&&y.length===0)return!1;if(v=T,T!==null){let _=T.width,b=T.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=p,g=!0;let _=o,b=a;for(let S=0;S<y.length;S++){let A=y[S];A.enabled!==!1&&(A.render(E,b,_,T),A.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,u.defines={},se.getTransfer(m)===ue&&(u.defines.SRGB_TRANSFER="");let S=Ty[x];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var t0=new Ln,e0=new pi(1,1),n0=new Ro(1),i0=new wo,s0=new al,r0=new Ao,Dp=[],Np=[],Up=new Float32Array(16),Fp=new Float32Array(9),Op=new Float32Array(4);function Vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yc(n,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function Ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Op.set(i),n.uniformMatrix2fv(this.addr,!1,Op),en(e,i)}}function Dy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Fp.set(i),n.uniformMatrix3fv(this.addr,!1,Fp),en(e,i)}}function Ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Up.set(i),n.uniformMatrix4fv(this.addr,!1,Up),en(e,i)}}function Uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function Vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function Mc(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function Gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Mc(e0):r=t0,e.setTexture2D(t||r,s)}function Wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||s0,s)}function Xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Mc(n0):r=r0,e.setTextureCube(t||r,s)}function qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||i0,s)}function Yy(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return ky;case 36294:return zy;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}function $y(n,t){n.uniform1fv(this.addr,t)}function Zy(n,t){let e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function Jy(n,t){let e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function jy(n,t){let e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function Qy(n,t){let e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ky(n,t){let e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t1(n,t){let e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e1(n,t){n.uniform1iv(this.addr,t)}function n1(n,t){n.uniform2iv(this.addr,t)}function i1(n,t){n.uniform3iv(this.addr,t)}function s1(n,t){n.uniform4iv(this.addr,t)}function r1(n,t){n.uniform1uiv(this.addr,t)}function o1(n,t){n.uniform2uiv(this.addr,t)}function a1(n,t){n.uniform3uiv(this.addr,t)}function l1(n,t){n.uniform4uiv(this.addr,t)}function c1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Mc(e0):o=t0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||s0,r[o])}function u1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Mc(n0):o=r0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||i0,r[o])}function d1(n){switch(n){case 5126:return $y;case 35664:return Zy;case 35665:return Jy;case 35666:return jy;case 35674:return Qy;case 35675:return Ky;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}var Cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yy(e.type)}},Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d1(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Bp(n,t){n.seq.push(t),n.map[t.id]=t}function p1(n,t,e){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bp(e,c===void 0?new Cu(a,n,t):new Pu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Iu(a),Bp(e,u)),e=u}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);p1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function kp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m1=37297,g1=0;function x1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zp=new Xt;function _1(n){se._getMatrix(zp,se.workingColorSpace,n);let t=`mat3( ${zp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x1(n.getShaderSource(t),a)}else return r}function v1(n,t){let e=_1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y1={[Jh]:"Linear",[jh]:"Reinhard",[Qh]:"Cineon",[Kh]:"ACESFilmic",[tu]:"AgX",[eu]:"Neutral",[Wo]:"Custom"};function M1(n,t){let e=y1[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new O;function b1(){se.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function w1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function E1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ko(n){return n!==""}function Vp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(T1,A1)}function A1(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(n){return n.replace(R1,C1)}function C1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var P1={[Gs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function I1(n){return P1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L1={[Or]:"ENVMAP_MODE_REFRACTION"};function D1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":L1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N1={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function U1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":N1[n.combine]||"ENVMAP_BLENDING_NONE"}function F1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=I1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D1(e),u=U1(e),f=S1(e),d=w1(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ko).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(x=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==wi?M1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),b1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Lu(o),o=Vp(o,e),o=Gp(o,e),a=Lu(a),a=Vp(a,e),a=Gp(a,e),o=Wp(o),a=Wp(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+x+o,y=p+g+a,M=kp(s,s.VERTEX_SHADER,v),E=kp(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",P=R.trim(),U=C.trim(),k=L.trim(),z=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,E);else{let Z=Hp(s,M,"vertex"),J=Hp(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+Z+`
`+J)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(U===""||k==="")&&($=!1);$&&(A.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(E),_=new Hr(s,m),b=E1(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,m1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var O1=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nu(t),e.set(t,i)),i}},Nu=class{constructor(t){this.id=O1++,this.code=t,this.usedTimes=0}};function B1(n){return n===ms||n===Jo||n===jo}function k1(n,t,e,i,s,r){let o=new Rr,a=new Du,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,S,A,R,C){let L=A.fog,P=R.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||U,k),$=f[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&Ft("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=J!==void 0?J.length:0,dt=0;P.morphAttributes.position!==void 0&&(dt=1),P.morphAttributes.normal!==void 0&&(dt=2),P.morphAttributes.color!==void 0&&(dt=3);let Rt,tt,it,lt;if($){let bt=Ai[$];Rt=bt.vertexShader,tt=bt.fragmentShader}else{Rt=_.vertexShader,tt=_.fragmentShader;let bt=a.getVertexShaderStage(_),me=a.getFragmentShaderStage(_);a.update(_,bt,me),it=bt.id,lt=me.id}let gt=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),Dt=R.isInstancedMesh===!0,de=R.isBatchedMesh===!0,Bt=!!_.map,re=!!_.matcap,pe=!!z,Kt=pe&&z.isPMREMTexture===!0,Xe=!!_.aoMap,te=!!_.lightMap,Fe=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,Un=!!_.displacementMap,Ae=!!_.emissiveMap,hn=!!_.metalnessMap,Je=!!_.roughnessMap,le=_.anisotropy>0,X=_.clearcoat>0,je=_.diffuseRoughness>0,Me=_.dispersion>0,ge=_.retroreflectivity>0,xt=_.iridescence>0,Ve=_.sheen>0,kt=_.transmission>0,Gt=le&&!!_.anisotropyMap,N=X&&!!_.clearcoatMap,w=X&&!!_.clearcoatNormalMap,D=X&&!!_.clearcoatRoughnessMap,V=je&&!!_.diffuseRoughnessMap,B=xt&&!!_.iridescenceMap,Y=xt&&!!_.iridescenceThicknessMap,G=Ve&&!!_.sheenColorMap,W=Ve&&!!_.sheenRoughnessMap,q=!!_.specularMap,st=!!_.specularColorMap,F=!!_.specularIntensityMap,et=kt&&!!_.transmissionMap,K=kt&&!!_.thicknessMap,ht=!!_.gradientMap,ut=!!_.alphaMap,_t=_.alphaTest>0,Ut=!!_.alphaHash,Qt=!!_.extensions,pt=wi;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(pt=n.toneMapping);let zt=Kt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Jt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Rt,fragmentShader:tt,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:de,batchingColor:de&&R._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&R.instanceColor!==null,instancingMorph:Dt&&R.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:re,envMap:pe,envMapMode:pe&&z.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?zt.length-1:null,envMapSize:Kt?zt[0].width:null,aoMap:Xe,lightMap:te,bumpMap:Fe,normalMap:ae,displacementMap:Un,emissiveMap:Ae,normalMapObjectSpace:ae&&_.normalMapType===ap,normalMapTangentSpace:ae&&_.normalMapType===gc,packedNormalMap:ae&&_.normalMapType===gc&&B1(_.normalMap.format),metalnessMap:hn,roughnessMap:Je,anisotropy:le,anisotropyMap:Gt,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:D,diffuseRoughness:je,diffuseRoughnessMap:V,dispersion:Me,retroreflection:ge,iridescence:xt,iridescenceMap:B,iridescenceThicknessMap:Y,sheen:Ve,sheenColorMap:G,sheenRoughnessMap:W,specularMap:q,specularColorMap:st,specularIntensityMap:F,transmission:kt,transmissionMap:et,thicknessMap:K,gradientMap:ht,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:_t,alphaHash:Ut,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:Xe&&d(_.aoMap.channel),lightMapUv:te&&d(_.lightMap.channel),bumpMapUv:Fe&&d(_.bumpMap.channel),normalMapUv:ae&&d(_.normalMap.channel),displacementMapUv:Un&&d(_.displacementMap.channel),emissiveMapUv:Ae&&d(_.emissiveMap.channel),metalnessMapUv:hn&&d(_.metalnessMap.channel),roughnessMapUv:Je&&d(_.roughnessMap.channel),anisotropyMapUv:Gt&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:B&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:G&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(_.sheenRoughnessMap.channel),specularMapUv:q&&d(_.specularMap.channel),specularColorMapUv:st&&d(_.specularColorMap.channel),specularIntensityMapUv:F&&d(_.specularIntensityMap.channel),transmissionMapUv:et&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:ut&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ae||le),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Bt||ut),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Se,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let S in _.defines)b.push(S),b.push(_.defines[S]);return _.isRawShaderMaterial===!1&&(g(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=f[_.type],S;if(b){let A=Ai[b];S=Tp.clone(A.uniforms)}else S=_.uniforms;return S}function y(_,b){let S=h.get(b);return S!==void 0?++S.usedTimes:(S=new F1(n,b,_,s),c.push(S),h.set(b,S)),S}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function z1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function H1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,g,p){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=p),t++,v}function l(f,d,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let y=a(f,d,m,x,g,p);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,x,g,p){let v=a(f,d,m,x,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||H1),i.length>1&&i.sort(d||qp),s.length>1&&s.sort(d||qp)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Yp,n.set(i,[o])):s>=r.length?(o=new Yp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function G1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new mt};break;case"SpotLight":e={position:new O,direction:new O,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function W1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X1=0;function q1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y1(n){let t=new G1,e=W1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new qt,o=new qt;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,M=0,E=0,T=0,_=0,b=0,S=0,A=0;c.sort(q1);for(let C=0,L=c.length;C<L;C++){let P=c[C],U=P.color,k=P.intensity,z=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ms?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],k);A++}else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,rt=e.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=rt,i.sunShadowMap[m]=$;let dt=J.getViewportCount();for(let Rt=0;Rt<dt;Rt++)i.sunShadowMatrix[x+Rt]=J.getMatrix(Rt),i.sunShadowCascade[x+Rt]=J._cascadeData[Rt];x+=dt,m++}i.sun[d]=Z,d++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,rt=e.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,i.directionalShadow[g]=rt,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=Z,g++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(k),Z.distance=z,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[v]=Z;let J=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,J.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[v]=J.matrix,P.castShadow){let rt=e.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,i.spotShadow[v]=rt,i.spotShadowMap[v]=$,_++}v++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(U).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=Z,y++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let J=P.shadow,rt=e.get(P);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,rt.shadowCameraNear=J.camera.near,rt.shadowCameraFar=J.camera.far,i.pointShadow[p]=rt,i.pointShadowMap[p]=$,i.pointShadowMatrix[p]=P.shadow.matrix,T++}i.point[p]=Z,p++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=Z,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,R.sunLength=d,R.directionalLength=g,R.pointLength=p,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=A,i.version=X1++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let M=c[v];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(M.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function $p(n){let t=new Y1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $p(n),t.set(s,[a])):r>=o.length?(a=new $p(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,j1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Q1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Zp=new qt,Qo=new O,Ru=new O;function K1(n,t,e){let i=new rs,s=new St,r=new St,o=new xe,a=new ml,l=new gl,c={},h=e.maxTextureSize,u={[ps]:dn,[dn]:ps,[Se]:Se},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let p=this.type;this.render=function(T,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Bd&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let S=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ws),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==this.type;L&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=T.length;P<U;P++){let k=T[P],z=k.shadow;if(z===void 0){Ft("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ur){if(k.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ln(s.x,s.y,{format:ms,type:pn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new pi(s.x,s.y,Sn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ee,z.map.depthTexture.magFilter=Ee}else k.isPointLight?(z.map=new Zs(s.x),z.map.depthTexture=new Ro(s.x,Xn)):(z.map=new ln(s.x,s.y),z.map.depthTexture=new pi(s.x,s.y,Xn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Hi,this.type===Gs?(z.map.depthTexture.compareFunction=Z?hu:cu,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ee,z.map.depthTexture.magFilter=Ee);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,b);let rt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let dt=0;dt<J;dt++){let Rt=z.getCamera(dt);if(k.isPointLight){let tt=z.camera,it=z.matrix,lt=k.distance||tt.far;lt!==tt.far&&(tt.far=lt,tt.updateProjectionMatrix()),Qo.setFromMatrixPosition(k.matrixWorld),tt.position.copy(Qo),Ru.copy(tt.position),Ru.add(j1[dt]),tt.up.copy(Q1[dt]),tt.lookAt(Ru),tt.updateMatrixWorld(),it.makeTranslation(-Qo.x,-Qo.y,-Qo.z),Zp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Zp,tt.coordinateSystem,tt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(z.map),n.clear());let tt=z.getViewport(dt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),C.viewport(o)}i=z.getFrustum(dt),M(_,b,Rt,k,rt,this.type)}z.isPointLightShadow!==!0&&this.type===Ur&&v(z,b),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,A,R)};function v(T,_){let b=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:ms,type:pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,b,d,x,null)}function y(T,_,b,S){let A=null,R=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=A.uuid,L=_.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let U=P[L];U===void 0&&(U=A.clone(),P[L]=U,_.addEventListener("dispose",E)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,S===Ur?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=b}return A}function M(T,_,b,S,A,R){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Ur)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),U=T.material;if(Array.isArray(U)){let k=P.groups;for(let z=0,$=k.length;z<$;z++){let Z=k[z],J=U[Z.materialIndex];if(J&&J.visible){let rt=y(T,J,S,R);T.onBeforeShadow(n,T,_,b,P,rt,Z),n.renderBufferDirect(b,null,P,rt,T,Z),T.onAfterShadow(n,T,_,b,P,rt,Z)}}}else if(U.visible){let k=y(T,U,S,R);T.onBeforeShadow(n,T,_,b,P,k,null),n.renderBufferDirect(b,null,P,k,T,null),T.onAfterShadow(n,T,_,b,P,k,null)}}let L=T.children;for(let P=0,U=L.length;P<U;P++)M(L[P],_,b,S,A,R)}function E(T){T.target.removeEventListener("dispose",E);for(let b in c){let S=c[b],A=T.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function tM(n,t){function e(){let F=!1,et=new xe,K=null,ht=new xe(0,0,0,0);return{setMask:function(ut){K!==ut&&!F&&(n.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){F=ut},setClear:function(ut,_t,Ut,Qt,pt){pt===!0&&(ut*=Qt,_t*=Qt,Ut*=Qt),et.set(ut,_t,Ut,Qt),ht.equals(et)===!1&&(n.clearColor(ut,_t,Ut,Qt),ht.copy(et))},reset:function(){F=!1,K=null,ht.set(-1,0,0,0)}}}function i(){let F=!1,et=!1,K=null,ht=null,ut=null;return{setReversed:function(_t){if(et!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),et=_t;let Qt=ut;ut=null,this.setClear(Qt)}},getReversed:function(){return et},setTest:function(_t){_t?ct(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(_t){K!==_t&&!F&&(n.depthMask(_t),K=_t)},setFunc:function(_t){if(et&&(_t=_p[_t]),ht!==_t){switch(_t){case Ja:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=_t}},setLocked:function(_t){F=_t},setClear:function(_t){ut!==_t&&(ut=_t,et&&(_t=1-_t),n.clearDepth(_t))},reset:function(){F=!1,K=null,ht=null,ut=null,et=!1}}}function s(){let F=!1,et=null,K=null,ht=null,ut=null,_t=null,Ut=null,Qt=null,pt=null;return{setTest:function(zt){F||(zt?ct(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(zt){et!==zt&&!F&&(n.stencilMask(zt),et=zt)},setFunc:function(zt,Jt,bt){(K!==zt||ht!==Jt||ut!==bt)&&(n.stencilFunc(zt,Jt,bt),K=zt,ht=Jt,ut=bt)},setOp:function(zt,Jt,bt){(_t!==zt||Ut!==Jt||Qt!==bt)&&(n.stencilOp(zt,Jt,bt),_t=zt,Ut=Jt,Qt=bt)},setLocked:function(zt){F=zt},setClear:function(zt){pt!==zt&&(n.clearStencil(zt),pt=zt)},reset:function(){F=!1,et=null,K=null,ht=null,ut=null,_t=null,Ut=null,Qt=null,pt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,v=null,y=null,M=null,E=null,T=null,_=null,b=new mt(0,0,0),S=0,A=!1,R=null,C=null,L=null,P=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=$>=2);let J=null,rt={},dt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),tt=new xe().fromArray(dt),it=new xe().fromArray(Rt);function lt(F,et,K,ht){let ut=new Uint8Array(4),_t=n.createTexture();n.bindTexture(F,_t),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<K;Ut++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(et+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return _t}let gt={};gt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(Sr),Fe(!1),ae(Wh),ct(n.CULL_FACE),Xe(Ws);function ct(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Dt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function de(F,et){return f[F]!==et?(n.bindFramebuffer(F,et),f[F]=et,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=et),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Bt(F,et){let K=m,ht=!1;if(F){K=d.get(et),K===void 0&&(K=[],d.set(et,K));let ut=F.textures;if(K.length!==ut.length||K[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ut=ut.length;_t<Ut;_t++)K[_t]=n.COLOR_ATTACHMENT0+_t;K.length=ut.length,ht=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ht=!0);ht&&n.drawBuffers(K)}function re(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let pe={[Xs]:n.FUNC_ADD,[zd]:n.FUNC_SUBTRACT,[Hd]:n.FUNC_REVERSE_SUBTRACT};pe[Vd]=n.MIN,pe[Gd]=n.MAX;let Kt={[Wd]:n.ZERO,[Xd]:n.ONE,[qd]:n.SRC_COLOR,[Yh]:n.SRC_ALPHA,[Qd]:n.SRC_ALPHA_SATURATE,[Jd]:n.DST_COLOR,[$d]:n.DST_ALPHA,[Yd]:n.ONE_MINUS_SRC_COLOR,[$h]:n.ONE_MINUS_SRC_ALPHA,[jd]:n.ONE_MINUS_DST_COLOR,[Zd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[tp]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(F,et,K,ht,ut,_t,Ut,Qt,pt,zt){if(F===Ws){g===!0&&(Dt(n.BLEND),g=!1);return}if(g===!1&&(ct(n.BLEND),g=!0),F!==kd){if(F!==p||zt!==A){if((v!==Xs||E!==Xs)&&(n.blendEquation(n.FUNC_ADD),v=Xs,E=Xs),zt)switch(F){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Go:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",F);break}else switch(F){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",F);break}y=null,M=null,T=null,_=null,b.set(0,0,0),S=0,p=F,A=zt}return}ut=ut||et,_t=_t||K,Ut=Ut||ht,(et!==v||ut!==E)&&(n.blendEquationSeparate(pe[et],pe[ut]),v=et,E=ut),(K!==y||ht!==M||_t!==T||Ut!==_)&&(n.blendFuncSeparate(Kt[K],Kt[ht],Kt[_t],Kt[Ut]),y=K,M=ht,T=_t,_=Ut),(Qt.equals(b)===!1||pt!==S)&&(n.blendColor(Qt.r,Qt.g,Qt.b,pt),b.copy(Qt),S=pt),p=F,A=!1}function te(F,et){F.side===Se?Dt(n.CULL_FACE):ct(n.CULL_FACE);let K=F.side===dn;et&&(K=!K),Fe(K),F.blending===Fr&&F.transparent===!1?Xe(Ws):Xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;a.setTest(ht),ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function ae(F){F!==Fd?(ct(n.CULL_FACE),F!==C&&(F===Wh?n.cullFace(n.BACK):F===Od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),C=F}function Un(F){F!==L&&(z&&n.lineWidth(F),L=F)}function Ae(F,et,K){F?(ct(n.POLYGON_OFFSET_FILL),(P!==et||U!==K)&&(P=et,U=K,o.getReversed()&&(et=-et,K=-K),n.polygonOffset(et,K))):Dt(n.POLYGON_OFFSET_FILL)}function hn(F){F?ct(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Je(F){F===void 0&&(F=n.TEXTURE0+k-1),J!==F&&(n.activeTexture(F),J=F)}function le(F,et,K){K===void 0&&(J===null?K=n.TEXTURE0+k-1:K=J);let ht=rt[K];ht===void 0&&(ht={type:void 0,texture:void 0},rt[K]=ht),(ht.type!==F||ht.texture!==et)&&(J!==K&&(n.activeTexture(K),J=K),n.bindTexture(F,et||gt[F]),ht.type=F,ht.texture=et)}function X(){let F=rt[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(F){Wt("WebGLState:",F)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(F){Wt("WebGLState:",F)}}function ge(){try{n.texSubImage2D(...arguments)}catch(F){Wt("WebGLState:",F)}}function xt(){try{n.texSubImage3D(...arguments)}catch(F){Wt("WebGLState:",F)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Wt("WebGLState:",F)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Wt("WebGLState:",F)}}function Gt(){try{n.texStorage2D(...arguments)}catch(F){Wt("WebGLState:",F)}}function N(){try{n.texStorage3D(...arguments)}catch(F){Wt("WebGLState:",F)}}function w(){try{n.texImage2D(...arguments)}catch(F){Wt("WebGLState:",F)}}function D(){try{n.texImage3D(...arguments)}catch(F){Wt("WebGLState:",F)}}function V(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function B(F,et){u[F]!==et&&(n.pixelStorei(F,et),u[F]=et)}function Y(F){tt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),tt.copy(F))}function G(F){it.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),it.copy(F))}function W(F,et){let K=c.get(et);K===void 0&&(K=new WeakMap,c.set(et,K));let ht=K.get(F);ht===void 0&&(ht=n.getUniformBlockIndex(et,F.name),n.uniformBlockBinding(et,ht,ht),K.set(F,ht))}function q(F,et,K){let ut=c.get(et).get(F);l[ut]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,K),l[ut]=K)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,rt={},f={},l={},d=new WeakMap,m=[],x=null,g=!1,p=null,v=null,y=null,M=null,E=null,T=null,_=null,b=new mt(0,0,0),S=0,A=!1,R=null,C=null,L=null,P=null,U=null,tt.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Dt,bindFramebuffer:de,drawBuffers:Bt,useProgram:re,setBlending:Xe,setMaterial:te,setFlipSided:Fe,setCullFace:ae,setLineWidth:Un,setPolygonOffset:Ae,setScissorTest:hn,activeTexture:Je,bindTexture:le,unbindTexture:X,compressedTexImage2D:je,compressedTexImage3D:Me,texImage2D:w,texImage3D:D,pixelStorei:B,getParameter:V,updateUBOMapping:W,uniformBlockBinding:q,texStorage2D:Gt,texStorage3D:N,texSubImage2D:ge,texSubImage3D:xt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:kt,scissor:Y,viewport:G,reset:st}}function eM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,w){return g?new OffscreenCanvas(N,w):So("canvas")}function v(N,w,D){let V=1,B=Gt(N);if((B.width>D||B.height>D)&&(V=D/Math.max(B.width,B.height)),V<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let Y=Math.floor(V*B.width),G=Math.floor(V*B.height);f===void 0&&(f=p(Y,G));let W=w?p(Y,G):f;return W.width=Y,W.height=G,W.getContext("2d").drawImage(N,0,0,Y,G),Ft("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Y+"x"+G+")."),W}else return"data"in N&&Ft("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),N;return N}function y(N){return N.generateMipmaps}function M(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,w,D,V,B,Y=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let G;V&&(G=t.get("EXT_texture_norm16"),G||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=w;if(w===n.RED&&(D===n.FLOAT&&(W=n.R32F),D===n.HALF_FLOAT&&(W=n.R16F),D===n.UNSIGNED_BYTE&&(W=n.R8),D===n.UNSIGNED_SHORT&&G&&(W=G.R16_EXT),D===n.SHORT&&G&&(W=G.R16_SNORM_EXT)),w===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(W=n.R8UI),D===n.UNSIGNED_SHORT&&(W=n.R16UI),D===n.UNSIGNED_INT&&(W=n.R32UI),D===n.BYTE&&(W=n.R8I),D===n.SHORT&&(W=n.R16I),D===n.INT&&(W=n.R32I)),w===n.RG&&(D===n.FLOAT&&(W=n.RG32F),D===n.HALF_FLOAT&&(W=n.RG16F),D===n.UNSIGNED_BYTE&&(W=n.RG8),D===n.UNSIGNED_SHORT&&G&&(W=G.RG16_EXT),D===n.SHORT&&G&&(W=G.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(W=n.RG8UI),D===n.UNSIGNED_SHORT&&(W=n.RG16UI),D===n.UNSIGNED_INT&&(W=n.RG32UI),D===n.BYTE&&(W=n.RG8I),D===n.SHORT&&(W=n.RG16I),D===n.INT&&(W=n.RG32I)),w===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(W=n.RGB8UI),D===n.UNSIGNED_SHORT&&(W=n.RGB16UI),D===n.UNSIGNED_INT&&(W=n.RGB32UI),D===n.BYTE&&(W=n.RGB8I),D===n.SHORT&&(W=n.RGB16I),D===n.INT&&(W=n.RGB32I)),w===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),D===n.UNSIGNED_INT&&(W=n.RGBA32UI),D===n.BYTE&&(W=n.RGBA8I),D===n.SHORT&&(W=n.RGBA16I),D===n.INT&&(W=n.RGBA32I)),w===n.RGB&&(D===n.UNSIGNED_SHORT&&G&&(W=G.RGB16_EXT),D===n.SHORT&&G&&(W=G.RGB16_SNORM_EXT),D===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),w===n.RGBA){let q=Y?bo:se.getTransfer(B);D===n.FLOAT&&(W=n.RGBA32F),D===n.HALF_FLOAT&&(W=n.RGBA16F),D===n.UNSIGNED_BYTE&&(W=q===ue?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT&&G&&(W=G.RGBA16_EXT),D===n.SHORT&&G&&(W=G.RGBA16_SNORM_EXT),D===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(N,w){let D;return N?w===null||w===Xn||w===Ys?D=n.DEPTH24_STENCIL8:w===Sn?D=n.DEPTH32F_STENCIL8:w===Br&&(D=n.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xn||w===Ys?D=n.DEPTH_COMPONENT24:w===Sn?D=n.DEPTH_COMPONENT32F:w===Br&&(D=n.DEPTH_COMPONENT16),D}function b(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ee&&N.minFilter!==Oe?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function S(N){let w=new WeakRef(N);i.get(N).__ref=w,m.add(w),x.register(N,w,w)}function A(N){let w=i.get(N).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function R(N){L(N.target)}function C(N){P(N.target)}function L(N){N.removeEventListener("dispose",R),A(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function P(N){N.removeEventListener("dispose",C),A(N),$(N)}function U(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):L(w))}m.clear(),u.clear()}function k(N){let w=i.get(N);if(w.__webglInit===void 0)return;let D=N.source,V=d.get(D);if(V){let B=V[w.__cacheKey];B.usedTimes--,B.usedTimes===0&&z(N),Object.keys(V).length===0&&d.delete(D)}i.remove(N)}function z(N){let w=i.get(N);n.deleteTexture(w.__webglTexture);let D=N.source,V=d.get(D);delete V[w.__cacheKey],o.memory.textures--}function $(N){let w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let D=N.depthTexture;if(D&&D.renderTarget===N&&L(D),N.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(w.__webglFramebuffer[B]))for(let Y=0;Y<w.__webglFramebuffer[B].length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[B][Y]);else n.deleteFramebuffer(w.__webglFramebuffer[B]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[B])}else{if(Array.isArray(w.__webglFramebuffer))for(let B=0;B<w.__webglFramebuffer.length;B++)n.deleteFramebuffer(w.__webglFramebuffer[B]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let B=0;B<w.__webglColorRenderbuffer.length;B++)w.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[B]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=N.textures;for(let B=0,Y=V.length;B<Y;B++){let G=i.get(V[B]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(V[B])}i.remove(N)}let Z=0;function J(){Z=0}function rt(){return Z}function dt(N){Z=N}function Rt(){let N=Z;return N>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,N}function tt(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function it(N,w){let D=i.get(N);if(N.isVideoTexture&&Ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&D.__version!==N.version){let V=N.image;if(V===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{te(D,N,w);return}}else N.isExternalTexture&&(D.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+w)}function lt(N,w){let D=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&D.__version!==N.version){te(D,N,w);return}else N.isExternalTexture&&(D.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+w)}function gt(N,w){let D=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&D.__version!==N.version){te(D,N,w);return}e.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+w)}function ct(N,w){let D=i.get(N);if(N.version>0&&D.__version!==N.version){Fe(D,N,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+w)}let Dt={[hi]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[il]:n.MIRRORED_REPEAT},de={[Ee]:n.NEAREST,[rp]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[Oe]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},Bt={[cp]:n.NEVER,[uu]:n.ALWAYS,[hp]:n.LESS,[cu]:n.LEQUAL,[up]:n.EQUAL,[hu]:n.GEQUAL,[fp]:n.GREATER,[dp]:n.NOTEQUAL};function re(N,w){if(w.type===Sn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Oe||w.magFilter===Dl||w.magFilter===Xo||w.magFilter===Qn||w.minFilter===Oe||w.minFilter===Dl||w.minFilter===Xo||w.minFilter===Qn)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Dt[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Dt[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Dt[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,de[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ee||w.minFilter!==Xo&&w.minFilter!==Qn||w.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function pe(N,w){let D=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",R),S(w));let V=w.source,B=d.get(V);B===void 0&&(B={},d.set(V,B));let Y=tt(w);if(Y!==N.__cacheKey){B[Y]===void 0&&(B[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),B[Y].usedTimes++;let G=B[N.__cacheKey];G!==void 0&&(B[N.__cacheKey].usedTimes--,G.usedTimes===0&&z(w)),N.__cacheKey=Y,N.__webglTexture=B[Y].texture}return D}function Kt(N,w,D){return Math.floor(Math.floor(N/D)/w)}function Xe(N,w,D,V){let Y=N.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,D,V,w.data);else{Y.sort((F,et)=>F.start-et.start);let G=0;for(let F=1;F<Y.length;F++){let et=Y[G],K=Y[F],ht=et.start+et.count,ut=Kt(K.start,w.width,4),_t=Kt(et.start,w.width,4);K.start<=ht+1&&ut===_t&&Kt(K.start+K.count-1,w.width,4)===ut?et.count=Math.max(et.count,K.start+K.count-et.start):(++G,Y[G]=K)}Y.length=G+1;let W=e.getParameter(n.UNPACK_ROW_LENGTH),q=e.getParameter(n.UNPACK_SKIP_PIXELS),st=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let F=0,et=Y.length;F<et;F++){let K=Y[F],ht=Math.floor(K.start/4),ut=Math.ceil(K.count/4),_t=ht%w.width,Ut=Math.floor(ht/w.width),Qt=ut,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,_t,Ut,Qt,pt,D,V,w.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,W),e.pixelStorei(n.UNPACK_SKIP_PIXELS,q),e.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function te(N,w,D){let V=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(V=n.TEXTURE_3D);let B=pe(N,w),Y=w.source;e.bindTexture(V,N.__webglTexture,n.TEXTURE0+D);let G=i.get(Y);if(Y.version!==G.__version||B===!0){if(e.activeTexture(n.TEXTURE0+D),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let pt=se.getPrimaries(se.workingColorSpace),zt=w.colorSpace===mi?null:se.getPrimaries(w.colorSpace),Jt=w.colorSpace===mi||pt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let q=v(w.image,!1,s.maxTextureSize);q=kt(w,q);let st=r.convert(w.format,w.colorSpace),F=r.convert(w.type),et=T(w.internalFormat,st,F,w.normalized,w.colorSpace,w.isVideoTexture);re(V,w);let K,ht=w.mipmaps,ut=w.isVideoTexture!==!0,_t=G.__version===void 0||B===!0,Ut=Y.dataReady,Qt=b(w,q);if(w.isDepthTexture)et=_(w.format===Xi,w.type),_t&&(ut?e.texStorage2D(n.TEXTURE_2D,1,et,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,et,q.width,q.height,0,st,F,null));else if(w.isDataTexture)if(ht.length>0){ut&&_t&&e.texStorage2D(n.TEXTURE_2D,Qt,et,ht[0].width,ht[0].height);for(let pt=0,zt=ht.length;pt<zt;pt++)K=ht[pt],ut?Ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,K.width,K.height,st,F,K.data):e.texImage2D(n.TEXTURE_2D,pt,et,K.width,K.height,0,st,F,K.data);w.generateMipmaps=!1}else ut?(_t&&e.texStorage2D(n.TEXTURE_2D,Qt,et,q.width,q.height),Ut&&Xe(w,q,st,F)):e.texImage2D(n.TEXTURE_2D,0,et,q.width,q.height,0,st,F,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ut&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,et,ht[0].width,ht[0].height,q.depth);for(let pt=0,zt=ht.length;pt<zt;pt++)if(K=ht[pt],w.format!==wn)if(st!==null)if(ut){if(Ut)if(w.layerUpdates.size>0){let Jt=Mu(K.width,K.height,w.format,w.type);for(let bt of w.layerUpdates){let me=K.data.subarray(bt*Jt/K.data.BYTES_PER_ELEMENT,(bt+1)*Jt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,bt,K.width,K.height,1,st,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,q.depth,st,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,et,K.width,K.height,q.depth,0,K.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,K.width,K.height,q.depth,st,F,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,et,K.width,K.height,q.depth,0,st,F,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ut&&_t&&e.texStorage2D(n.TEXTURE_2D,Qt,et,ht[0].width,ht[0].height);for(let pt=0,zt=ht.length;pt<zt;pt++)K=ht[pt],w.format!==wn?st!==null?ut?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,K.width,K.height,st,K.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,et,K.width,K.height,0,K.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,K.width,K.height,st,F,K.data):e.texImage2D(n.TEXTURE_2D,pt,et,K.width,K.height,0,st,F,K.data)}else if(w.isDataArrayTexture)if(ut){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,et,q.width,q.height,q.depth),Ut)if(w.layerUpdates.size>0){let pt=Mu(q.width,q.height,w.format,w.type);for(let zt of w.layerUpdates){let Jt=q.data.subarray(zt*pt/q.data.BYTES_PER_ELEMENT,(zt+1)*pt/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,q.width,q.height,1,st,F,Jt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,st,F,q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,q.width,q.height,q.depth,0,st,F,q.data);else if(w.isData3DTexture)ut?(_t&&e.texStorage3D(n.TEXTURE_3D,Qt,et,q.width,q.height,q.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,st,F,q.data)):e.texImage3D(n.TEXTURE_3D,0,et,q.width,q.height,q.depth,0,st,F,q.data);else if(w.isFramebufferTexture){if(_t)if(ut)e.texStorage2D(n.TEXTURE_2D,Qt,et,q.width,q.height);else{let pt=q.width,zt=q.height;for(let Jt=0;Jt<Qt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,et,pt,zt,0,st,F,null),pt>>=1,zt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),q.parentNode!==pt){pt.appendChild(q),u.add(w),pt.onpaint=zt=>{let Jt=zt.changedElements;for(let bt of u)Jt.includes(bt.image)&&(bt.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,q);else{let Jt=n.RGBA,bt=n.RGBA,me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Jt,bt,me,q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ut&&_t){let pt=Gt(ht[0]);e.texStorage2D(n.TEXTURE_2D,Qt,et,pt.width,pt.height)}for(let pt=0,zt=ht.length;pt<zt;pt++)K=ht[pt],ut?Ut&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,st,F,K):e.texImage2D(n.TEXTURE_2D,pt,et,st,F,K);w.generateMipmaps=!1}else if(ut){if(_t){let pt=Gt(q);e.texStorage2D(n.TEXTURE_2D,Qt,et,pt.width,pt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,F,q)}else e.texImage2D(n.TEXTURE_2D,0,et,st,F,q);y(w)&&w.mipmapsAutoUpdate===!0&&M(V),G.__version=Y.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Fe(N,w,D){if(w.image.length!==6)return;let V=pe(N,w),B=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+D);let Y=i.get(B);if(B.version!==Y.__version||V===!0){e.activeTexture(n.TEXTURE0+D);let G=se.getPrimaries(se.workingColorSpace),W=w.colorSpace===mi?null:se.getPrimaries(w.colorSpace),q=w.colorSpace===mi||G===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let st=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,et=[];for(let bt=0;bt<6;bt++)!st&&!F?et[bt]=v(w.image[bt],!0,s.maxCubemapSize):et[bt]=F?w.image[bt].image:w.image[bt],et[bt]=kt(w,et[bt]);let K=et[0],ht=r.convert(w.format,w.colorSpace),ut=r.convert(w.type),_t=T(w.internalFormat,ht,ut,w.normalized,w.colorSpace),Ut=w.isVideoTexture!==!0,Qt=Y.__version===void 0||V===!0,pt=B.dataReady,zt=b(w,K);re(n.TEXTURE_CUBE_MAP,w);let Jt;if(w.isDepthTexture){if(_t=_(w.format===Xi,w.type),Qt)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,K.width,K.height,0,ht,ut,null)}else if(st){Ut&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,_t,K.width,K.height);for(let bt=0;bt<6;bt++){Jt=et[bt].mipmaps;for(let me=0;me<Jt.length;me++){let rn=Jt[me];w.format!==wn?ht!==null?Ut?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me,0,0,rn.width,rn.height,ht,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me,_t,rn.width,rn.height,0,rn.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me,0,0,rn.width,rn.height,ht,ut,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me,_t,rn.width,rn.height,0,ht,ut,rn.data)}}}else{if(Jt=w.mipmaps,Ut&&Qt){Jt.length>0&&zt++;let bt=Gt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,_t,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(F){Ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,et[bt].width,et[bt].height,ht,ut,et[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,et[bt].width,et[bt].height,0,ht,ut,et[bt].data);for(let me=0;me<Jt.length;me++){let Ji=Jt[me].image[bt].image;Ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me+1,0,0,Ji.width,Ji.height,ht,ut,Ji.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me+1,_t,Ji.width,Ji.height,0,ht,ut,Ji.data)}}else{Ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ht,ut,et[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,_t,ht,ut,et[bt]);for(let me=0;me<Jt.length;me++){let rn=Jt[me];Ut?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me+1,0,0,ht,ut,rn.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,me+1,_t,ht,ut,rn.image[bt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Y.__version=B.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ae(N,w,D,V,B,Y){let G=r.convert(D.format,D.colorSpace),W=r.convert(D.type),q=T(D.internalFormat,G,W,D.normalized,D.colorSpace),st=i.get(w),F=i.get(D);if(F.__renderTarget=w,!st.__hasExternalTextures){let et=Math.max(1,w.width>>Y),K=Math.max(1,w.height>>Y);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?e.texImage3D(B,Y,q,et,K,w.depth,0,G,W,null):e.texImage2D(B,Y,q,et,K,0,G,W,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,B,F.__webglTexture,0,ge(w)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,B,F.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(N,w,D){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){let V=w.depthTexture,B=V&&V.isDepthTexture?V.type:null,Y=_(w.stencilBuffer,B),G=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(w),Y,w.width,w.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(w),Y,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Y,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,N)}else{let V=w.textures;for(let B=0;B<V.length;B++){let Y=V[B],G=r.convert(Y.format,Y.colorSpace),W=r.convert(Y.type),q=T(Y.internalFormat,G,W,Y.normalized,Y.colorSpace);xt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(w),q,w.width,w.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(w),q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(N,w,D){let V=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(w.depthTexture);B.__renderTarget=w;let Y=V?w.depthTexture.image[0]:w.depthTexture.image;(!B.__webglTexture||Y.width!==w.width||Y.height!==w.height)&&(Y.width=w.width,Y.height=w.height,w.depthTexture.needsUpdate=!0),V?ct(w.depthTexture,0):it(w.depthTexture,0);let G=B.__webglTexture,W=ge(w),q=V?n.TEXTURE_CUBE_MAP_POSITIVE_X+D:n.TEXTURE_2D,st=w.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,q,G,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,st,q,G,0);else if(w.depthTexture.format===Xi)xt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,q,G,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,st,q,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(N){let w=i.get(N),D=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let V=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),V){let B=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,V.removeEventListener("dispose",B)};V.addEventListener("dispose",B),w.__depthDisposeCallback=B}w.__boundDepthTexture=V}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(D)for(let V=0;V<6;V++)Ae(w.__webglFramebuffer[V],N,V);else N.texture.mipmaps.length>0?Ae(w.__webglFramebuffer[0],N,0):Ae(w.__webglFramebuffer,N,0);else if(D){w.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[V]),w.__webglDepthbuffer[V]===void 0)w.__webglDepthbuffer[V]=n.createRenderbuffer(),Un(w.__webglDepthbuffer[V],N,!1);else{let B=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Y)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Un(w.__webglDepthbuffer,N,!1);else{let B=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Y)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(N,w,D){let V=i.get(N);w!==void 0&&ae(V.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&hn(N)}function le(N){let w=N.texture,D=i.get(N),V=i.get(w);N.addEventListener("dispose",C),S(N);let B=N.textures,Y=N.isWebGLCubeRenderTarget===!0,G=B.length>1;if(G||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=w.version,o.memory.textures++),Y){D.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps.length>0){D.__webglFramebuffer[W]=[];for(let q=0;q<w.mipmaps.length;q++)D.__webglFramebuffer[W][q]=n.createFramebuffer()}else D.__webglFramebuffer[W]=n.createFramebuffer()}else{if(w.mipmaps.length>0){D.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)D.__webglFramebuffer[W]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(G)for(let W=0,q=B.length;W<q;W++){let st=i.get(B[W]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&xt(N)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let W=0;W<B.length;W++){let q=B[W];D.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[W]);let st=r.convert(q.format,q.colorSpace),F=r.convert(q.type),et=T(q.internalFormat,st,F,q.normalized,q.colorSpace,N.isXRRenderTarget===!0),K=ge(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,et,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,D.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Un(D.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),re(n.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ae(D.__webglFramebuffer[W][q],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,q);else ae(D.__webglFramebuffer[W],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(G){for(let W=0,q=B.length;W<q;W++){let st=B[W],F=i.get(st),et=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(et=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,F.__webglTexture),re(et,st),ae(D.__webglFramebuffer,N,st,n.COLOR_ATTACHMENT0+W,et,0),y(st)&&M(et)}e.unbindTexture()}else{let W=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(W,V.__webglTexture),re(W,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ae(D.__webglFramebuffer[q],N,w,n.COLOR_ATTACHMENT0,W,q);else ae(D.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,W,0);y(w)?M(W):w.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&hn(N)}function X(N){let w=N.textures;for(let D=0,V=w.length;D<V;D++){let B=w[D];if(y(B)&&B.mipmapsAutoUpdate===!0){let Y=E(N),G=i.get(B).__webglTexture;e.bindTexture(Y,G),M(Y),e.unbindTexture()}}}let je=[];function Me(N){if(N.samples>0){if(xt(N)===!1){let w=N.textures,D=N.width,V=N.height,B=n.COLOR_BUFFER_BIT,Y=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=i.get(N),W=w.length>1;if(W)for(let st=0;st<w.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let st=0;st<w.length;st++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,G.__webglColorRenderbuffer[st]);let F=i.get(w[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,D,V,0,0,D,V,B,n.NEAREST),l===!0&&(je.length=0,je.push(n.COLOR_ATTACHMENT0+st),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&je.push(Y),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let st=0;st<w.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,G.__webglColorRenderbuffer[st]);let F=i.get(w[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ge(N){return Math.min(s.maxSamples,N.samples)}function xt(N){let w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function kt(N,w){let D=N.colorSpace,V=N.format,B=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||D!==Mo&&D!==mi&&(se.getTransfer(D)===ue?(V!==wn||B!==Ke)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",D)),w}function Gt(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=J,this.getTextureUnits=rt,this.setTextureUnits=dt,this.setTexture2D=it,this.setTexture2DArray=lt,this.setTexture3D=gt,this.setTextureCube=ct,this.rebindTextures=Je,this.setupRenderTarget=le,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=xt,this.dispose=U}function nM(n,t){function e(i,s=mi){let r,o=se.getTransfer(s);if(i===Ke)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===su)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===lu)return n.RGB;if(i===wn)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===kr)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===qo||i===Yo||i===$o||i===Zo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zl||i===Hl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Jo||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===Xl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yl)return r.COMPRESSED_R11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jo)return r.COMPRESSED_RG11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jl||i===jl||i===Ql||i===Kl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===pc||i===jo||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qe({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends ui{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding!="undefined",g=new Uu,p={},v=e.getContextAttributes(),y=null,M=null,E=[],T=[],_=new St,b=null,S=null,A=new In;A.viewport=new xe;let R=new In;R.viewport=new xe;let C=[A,R],L=new Cl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=E[tt];return it===void 0&&(it=new Cr,E[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=E[tt];return it===void 0&&(it=new Cr,E[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=E[tt];return it===void 0&&(it=new Cr,E[tt]=it),it.getHandSpace()};function k(tt){let it=T.indexOf(tt.inputSource);if(it===-1)return;let lt=E[it];lt!==void 0&&(lt.update(tt.inputSource,tt.frame,c||o),lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let tt=0;tt<E.length;tt++){let it=T[tt];it!==null&&(T[tt]=null,E[tt].disconnect(it))}P=null,U=null,g.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),S!==null){let tt=S.camera;tt.fov=S.fov,tt.zoom=S.zoom,tt.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,gt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?Xi:Hi,gt=v.stencil?Ys:Xn);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ln(f.textureWidth,f.textureHeight,{format:wn,type:Ke,depthTexture:new pi(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ln(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(tt){for(let it=0;it<tt.removed.length;it++){let lt=tt.removed[it],gt=T.indexOf(lt);gt>=0&&(T[gt]=null,E[gt].disconnect(lt))}for(let it=0;it<tt.added.length;it++){let lt=tt.added[it],gt=T.indexOf(lt);if(gt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=T.length){T.push(lt),gt=Dt;break}else if(T[Dt]===null){T[Dt]=lt,gt=Dt;break}if(gt===-1)break}let ct=E[gt];ct&&ct.connect(lt)}}function Z(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let it=tt.near,lt=tt.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),L.near=R.near=A.near=it,L.far=R.far=A.far=lt,(P!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,U=L.far),L.layers.mask=tt.layers.mask|6,A.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let gt=tt.parent,ct=L.cameras;Z(L,gt);for(let Dt=0;Dt<ct.length;Dt++)Z(ct[Dt],gt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&tt.isPerspectiveCamera&&(S={camera:tt,fov:tt.fov,zoom:tt.zoom}),J(tt,L,gt)};function J(tt,it,lt){lt===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Tr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(tt){return p[tt]};let rt=null;function dt(tt,it){if(h=it.getViewerPose(c||o),m=it,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,gt=!0);for(let Bt=0;Bt<lt.length;Bt++){let re=lt[Bt],pe=null;if(d!==null)pe=d.getViewport(re);else{let Xe=u.getViewSubImage(f,re);pe=Xe.viewport,Bt===0&&(t.setRenderTargetTextures(M,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(M))}let Kt=C[Bt];Kt===void 0&&(Kt=new In,Kt.layers.enable(Bt),Kt.viewport=new xe,C[Bt]=Kt),Kt.matrix.fromArray(re.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(re.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(pe.x,pe.y,pe.width,pe.height),Bt===0&&(L.matrix.copy(Kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),gt===!0&&L.cameras.push(Kt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Bt=u.getDepthInformation(lt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<lt.length;Bt++){let re=lt[Bt].camera;if(re){let pe=p[re];pe||(pe=new Co,p[re]=pe);let Kt=u.getCameraImage(re);pe.sourceTexture=Kt}}}}for(let lt=0;lt<E.length;lt++){let gt=T[lt],ct=E[lt];gt!==null&&ct!==void 0&&ct.update(gt,it,c||o)}rt&&rt(tt,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let Rt=new Jp;Rt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){rt=tt},this.dispose=function(){}}},rM=new qt,o0=new Xt;o0.set(-1,0,0,0,1,0,0,0,1);function oM(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,_u(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(o0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aM(n,t,e,i){let s={},r={};function o(v,y){let M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let y=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){let b=M[T];if(Array.isArray(b))for(let S=0,A=b.length;S<A;S++)h(b[S],T,S,E);else h(b,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,M,E){if(f(v,y,M,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let S=0;S<_.length;S++){let A=_[S],R=x(A,!0);u(A,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,E){let T=v.value,_=y+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let b=E[_],S=!1;for(let A=0;A<T.length;A++)d(T[A],b,A)===!0&&(S=!0);return S}return d(T,E,_)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let E=y[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let y=v.uniforms,M=0,E=16;for(let _=0,b=y.length;_<b;_++){let S=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,R=S.length;A<R;A++){let C=S[A],L=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(y[_])||Array.isArray(C.value),U=M;for(let z=0,$=L.length;z<$;z++){let Z=L[z],J=x(Z,P),rt=M%E,dt=rt%J.boundary,Rt=rt+dt;M+=dt,Rt!==0&&E-Rt<J.storage&&(M+=E-Rt),z===0&&(U=M),M+=J.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((M-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function cM(){return Ti===null&&(Ti=new jn(lM,16,16,ms,pn),Ti.name="DFG_LUT",Ti.minFilter=Oe,Ti.magFilter=Oe,Ti.wrapS=bi,Ti.wrapT=bi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var vc=class{constructor(t={}){let{canvas:e=mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ke}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,g=new Set([kl,Bl,Ol]),p=new Set([Ke,Xn,Br,Ys,Ul,Fl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],b=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,C=null,L=null,P=null,U=null;this._outputColorSpace=Le;let k=0,z=0,$=null,Z=-1,J=null,rt=new xe,dt=new xe,Rt=null,tt=new mt(0),it=0,lt=e.width,gt=e.height,ct=1,Dt=null,de=null,Bt=new xe(0,0,lt,gt),re=new xe(0,0,lt,gt),pe=!1,Kt=new rs,Xe=new ll,te=!1,Fe=!1,ae=new qt,Un=new O,Ae=new xe,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function le(){return $===null?ct:1}let X=i;function je(I,H){return e.getContext(I,H)}let Me,ge,xt,Ve,kt,Gt,N,w,D,V,B,Y,G,W,q,st,F,et,K,ht,ut,_t,Ut;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),X===null){let H="webgl2";if(X=je(H,I),X===null)throw je(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(I){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+I.message),I}function Qt(){Me=new yy(X),Me.init(),ut=new nM(X,Me),ge=new cy(X,Me,t,ut),xt=new tM(X,Me),ge.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),L=X.createFramebuffer(),P=X.createFramebuffer(),U=X.createFramebuffer(),Ve=new Sy(X),kt=new z1,Gt=new eM(X,Me,xt,kt,ge,ut,Ve),N=new vy(A),w=new Ex(X),_t=new ay(X,w),D=new My(X,w,Ve,_t),V=new Ey(X,D,w,_t,Ve),et=new wy(X,ge,Gt),q=new hy(kt),B=new k1(A,N,Me,ge,_t,q),Y=new oM(A,kt),G=new V1,W=new $1(Me),F=new oy(A,N,xt,V,m,l),st=new K1(A,V,ge),Ut=new aM(X,Ve,ge,xt),K=new ly(X,Me,Ve),ht=new by(X,Me,Ve),Ve.programs=B.programs,A.capabilities=ge,A.extensions=Me,A.properties=kt,A.renderLists=G,A.shadowMap=st,A.state=xt,A.info=Ve}x!==Ke&&(S=new Ay(x,e.width,e.height,a,s,r));let pt=new Fu(A,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=Me.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Me.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(I){I!==void 0&&(ct=I,this.setSize(lt,gt,!1))},this.getSize=function(I){return I.set(lt,gt)},this.setSize=function(I,H,nt=!0){if(pt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=I,gt=H,e.width=Math.floor(I*ct),e.height=Math.floor(H*ct),nt===!0&&(e.style.width=I+"px",e.style.height=H+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(lt*ct,gt*ct).floor()},this.setDrawingBufferSize=function(I,H,nt){lt=I,gt=H,ct=nt,e.width=Math.floor(I*nt),e.height=Math.floor(H*nt),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(x===Ke){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(rt)},this.getViewport=function(I){return I.copy(Bt)},this.setViewport=function(I,H,nt,j){I.isVector4?Bt.set(I.x,I.y,I.z,I.w):Bt.set(I,H,nt,j),xt.viewport(rt.copy(Bt).multiplyScalar(le()).round())},this.getScissor=function(I){return I.copy(re)},this.setScissor=function(I,H,nt,j){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,H,nt,j),xt.scissor(dt.copy(re).multiplyScalar(le()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(I){xt.setScissorTest(pe=I)},this.setOpaqueSort=function(I){Dt=I},this.setTransparentSort=function(I){de=I},this.getClearColor=function(I){return I.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,nt=!0){let j=0;if(I){let Q=!1;if($!==null){let yt=$.texture.format;Q=g.has(yt)}if(Q){let yt=$.texture.type,Ct=p.has(yt),vt=F.getClearColor(),Et=F.getClearAlpha(),Lt=vt.r,$t=vt.g,ne=vt.b;Ct?(v[0]=Lt,v[1]=$t,v[2]=ne,v[3]=Et,X.clearBufferuiv(X.COLOR,0,v)):(y[0]=Lt,y[1]=$t,y[2]=ne,y[3]=Et,X.clearBufferiv(X.COLOR,0,y))}else j|=X.COLOR_BUFFER_BIT}H&&(j|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&X.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),F.dispose(),G.dispose(),W.dispose(),Gt.dispose(),kt.dispose(),N.dispose(),V.dispose(),D.dispose(),_t.dispose(),Ut.dispose(),B.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Gf),pt.removeEventListener("sessionend",Wf),Cs.stop()};function zt(I){I.preventDefault(),du("WebGLRenderer: Context Lost."),R=!0}function Jt(){du("WebGLRenderer: Context Restored."),R=!1;let I=Ve.autoReset,H=st.enabled,nt=st.autoUpdate,j=st.needsUpdate,Q=st.type;Qt(),Ve.autoReset=I,st.enabled=H,st.autoUpdate=nt,st.needsUpdate=j,st.type=Q}function bt(I){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){let H=I.target;H.removeEventListener("dispose",me),rn(H)}function rn(I){Ji(I),kt.remove(I)}function Ji(I){let H=kt.get(I).programs;H!==void 0&&(H.forEach(function(nt){B.releaseProgram(nt)}),I.isShaderMaterial&&B.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,nt,j,Q,yt){H===null&&(H=hn);let Ct=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,vt=rg(I,H,nt,j,Q);xt.setMaterial(j,Ct);let Et=nt.index,Lt=1;if(j.wireframe===!0){if(Et=D.getWireframeAttribute(nt),Et===void 0)return;Lt=2}let $t=nt.drawRange,ne=nt.attributes.position,Pt=$t.start*Lt,ie=($t.start+$t.count)*Lt;yt!==null&&(Pt=Math.max(Pt,yt.start*Lt),ie=Math.min(ie,(yt.start+yt.count)*Lt)),Et!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,Et.count)):ne!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,ne.count));let qe=ie-Pt;if(qe<0||qe===1/0)return;_t.setup(Q,j,vt,nt,Et);let be,ve=K;if(Et!==null&&(be=w.get(Et),ve=ht,ve.setIndex(be)),Q.isMesh)j.wireframe===!0?(xt.setLineWidth(j.wireframeLinewidth*le()),ve.setMode(X.LINES)):ve.setMode(X.TRIANGLES);else if(Q.isLine){let gn=j.linewidth;gn===void 0&&(gn=1),xt.setLineWidth(gn*le()),Q.isLineSegments?ve.setMode(X.LINES):Q.isLineLoop?ve.setMode(X.LINE_LOOP):ve.setMode(X.LINE_STRIP)}else Q.isPoints?ve.setMode(X.POINTS):Q.isSprite&&ve.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let gn=Q._multiDrawStarts,It=Q._multiDrawCounts,Cn=Q._multiDrawCount,ce=Et?w.get(Et).bytesPerElement:1,Ps=kt.get(j).currentProgram.getUniforms();for(let xn=0;xn<Cn;xn++)Ps.setValue(X,"_gl_DrawID",xn),ve.render(gn[xn]/ce,It[xn])}else if(Q.isInstancedMesh)ve.renderInstances(Pt,qe,Q.count);else if(nt.isInstancedBufferGeometry){let gn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,It=Math.min(nt.instanceCount,gn);ve.renderInstances(Pt,qe,It)}else ve.render(Pt,qe)};function Vf(I,H,nt,j){C!==null&&I.isNodeMaterial&&C.setObject(j,I),te===!0&&q.setState(I,nt,!1),I.transparent===!0&&I.side===Se&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,lo(I,H,j),I.side=ps,I.needsUpdate=!0,lo(I,H,j),I.side=Se):lo(I,H,j)}this.compile=function(I,H,nt=null){nt===null&&(nt=I),C!==null&&C.renderStart(I,H,nt),T=W.get(nt),T.init(H),b.push(T),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),I!==nt&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Fe=this.localClippingEnabled,te=q.init(this.clippingPlanes,Fe),te===!0&&q.setGlobalState(this.clippingPlanes,H),C!==null&&st.render(T.state.shadowsArray,nt,H);let j=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let yt=Q.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let vt=yt[Ct];Vf(vt,nt,H,Q),j.add(vt)}else Vf(yt,nt,H,Q),j.add(yt)}),T=b.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(I,H,nt=null){let j=this.compile(I,H,nt);return new Promise(Q=>{function yt(){if(j.forEach(function(Ct){let Et=kt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&j.delete(Ct)}),j.size===0){Q(I);return}setTimeout(yt,10)}Me.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ah=null;function ig(I){ah&&ah(I)}function Gf(){Cs.stop()}function Wf(){Cs.start()}let Cs=new Jp;Cs.setAnimationLoop(ig),typeof self!="undefined"&&Cs.setContext(self),this.setAnimationLoop=function(I){ah=I,pt.setAnimationLoop(I),I===null?Cs.stop():Cs.start()},pt.addEventListener("sessionstart",Gf),pt.addEventListener("sessionend",Wf),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(I,H);let nt=pt.enabled===!0&&pt.isPresenting===!0,j=S!==null&&($===null||nt)&&S.begin(A,$);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(H),H=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,H,$),T=W.get(I,b.length),T.init(H),T.state.textureUnits=Gt.getTextureUnits(),b.push(T),ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Xe.setFromArrayCamera(H):Kt.setFromProjectionMatrix(ae,Jn,H.reversedDepth),Fe=this.localClippingEnabled,te=q.init(this.clippingPlanes,Fe),E=G.get(I,_.length),E.init(),_.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&lh(Ct,H,-1/0,A.sortObjects)}lh(I,H,0,A.sortObjects),E.finish(),C!==null&&C.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Dt,de),Je=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Je&&F.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),te===!0&&q.beginShadows();let Q=T.state.shadowsArray;if(st.render(Q,I,H),te===!0&&q.endShadows(),(j&&S.hasRenderPass())===!1){let Ct=E.opaque,vt=E.transmissive;if(T.setupLights(),H.isArrayCamera){let Et=H.cameras;if(vt.length>0)for(let Lt=0,$t=Et.length;Lt<$t;Lt++){let ne=Et[Lt];qf(Ct,vt,I,ne)}Je&&F.render(I);for(let Lt=0,$t=Et.length;Lt<$t;Lt++){let ne=Et[Lt];Xf(E,I,ne,ne.viewport)}}else vt.length>0&&qf(Ct,vt,I,H),Je&&F.render(I),Xf(E,I,H)}$!==null&&z===0&&(Gt.updateMultisampleRenderTarget($),Gt.updateRenderTargetMipmap($)),j&&S.end(A),I.isScene===!0&&I.onAfterRender(A,I,H),_t.resetDefaultState(),Z=-1,J=null,b.pop(),b.length>0?(T=b[b.length-1],Gt.setTextureUnits(T.state.textureUnits),te===!0&&q.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,C!==null&&C.renderEnd()};function lh(I,H,nt,j){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ct=H.isArrayCamera?Xe:Kt;if(!I.frustumCulled||I.intersectsFrustum(Ct)){j&&Ae.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ae);let vt=V.update(I),Et=I.material;Et.visible&&E.push(I,vt,Et,nt,Ae.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Ct=H.isArrayCamera?Xe:Kt;if(!I.frustumCulled||I.intersectsFrustum(Ct)){let vt=V.update(I),Et=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ae.copy(I.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ae.copy(vt.boundingSphere.center)),Ae.applyMatrix4(I.matrixWorld).applyMatrix4(ae)),Array.isArray(Et)){let Lt=vt.groups;for(let $t=0,ne=Lt.length;$t<ne;$t++){let Pt=Lt[$t],ie=Et[Pt.materialIndex];ie&&ie.visible&&E.push(I,vt,ie,nt,Ae.z,Pt,H)}}else Et.visible&&E.push(I,vt,Et,nt,Ae.z,null,H)}}}let yt=I.children;for(let Ct=0,vt=yt.length;Ct<vt;Ct++)lh(yt[Ct],H,nt,j)}function Xf(I,H,nt,j){let{opaque:Q,transmissive:yt,transparent:Ct}=I;T.setupLightsView(nt),te===!0&&q.setGlobalState(A.clippingPlanes,nt),j&&xt.viewport(rt.copy(j)),Q.length>0&&Ma(Q,H,nt),yt.length>0&&Ma(yt,H,nt),Ct.length>0&&Ma(Ct,H,nt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function qf(I,H,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Pt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new ln(1,1,{generateMipmaps:!0,type:Pt?pn:Ke,minFilter:Qn,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let yt=T.state.transmissionRenderTarget[j.id],Ct=j.viewport||rt;yt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let vt=A.getRenderTarget(),Et=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(yt),A.getClearColor(tt),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),Je&&F.render(nt);let $t=A.toneMapping;A.toneMapping=wi;let ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),te===!0&&q.setGlobalState(A.clippingPlanes,j),Ma(I,nt,j),Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,qe=H.length;ie<qe;ie++){let be=H[ie],{object:ve,geometry:gn,material:It,group:Cn}=be;if(It.side===Se&&ve.layers.test(j.layers)){let ce=It.side;It.side=dn,It.needsUpdate=!0,Yf(ve,nt,j,gn,It,Cn),It.side=ce,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt))}A.setRenderTarget(vt,Et,Lt),A.setClearColor(tt,it),ne!==void 0&&(j.viewport=ne),A.toneMapping=$t}function Ma(I,H,nt){let j=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,yt=I.length;Q<yt;Q++){let Ct=I[Q],{object:vt,geometry:Et,group:Lt}=Ct,$t=Ct.material;$t.allowOverride===!0&&j!==null&&($t=j),vt.layers.test(nt.layers)&&Yf(vt,H,nt,Et,$t,Lt)}}function Yf(I,H,nt,j,Q,yt){C!==null&&Q.isNodeMaterial&&C.setObject(I,Q),I.onBeforeRender(A,H,nt,j,Q,yt),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(A,H,nt,j,I,yt),Q.transparent===!0&&Q.side===Se&&Q.forceSinglePass===!1?(Q.side=dn,Q.needsUpdate=!0,A.renderBufferDirect(nt,H,j,Q,I,yt),Q.side=ps,Q.needsUpdate=!0,A.renderBufferDirect(nt,H,j,Q,I,yt),Q.side=Se):A.renderBufferDirect(nt,H,j,Q,I,yt),I.onAfterRender(A,H,nt,j,Q,yt)}function $f(I){let H=0;for(let nt of I)nt.texture!==null&&H++;return H}function lo(I,H,nt){H.isScene!==!0&&(H=hn);let j=kt.get(I),Q=T.state.lights,yt=T.state.shadowsArray,Ct=Q.state.version,vt=B.getParameters(I,Q.state,yt,H,nt,T.state.lightProbeGridArray),Et=B.getProgramCacheKey(vt),Lt=j.programs;j.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let $t=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;j.envMap=N.get(I.envMap||j.environment,$t),j.envMapRotation=j.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Lt===void 0&&(I.addEventListener("dispose",me),Lt=new Map,j.programs=Lt,j.programVariants=new Map);let ne=Lt.get(Et);if(ne!==void 0){if(j.currentProgram===ne&&j.lightsStateVersion===Ct)return Jf(I,vt),ne}else vt.uniforms=B.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,nt,vt),I.onBeforeCompile(vt,A),ne=B.acquireProgram(vt,Et),Lt.set(Et,ne),j.uniforms=vt.uniforms;let Pt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pt.clippingPlanes=q.uniform),Jf(I,vt),j.needsLights=ag(I),j.lightsStateVersion=Ct,j.needsLights&&(Pt.ambientLightColor.value=Q.state.ambient,Pt.lightProbe.value=Q.state.probe,Pt.sunLights.value=Q.state.sun,Pt.sunLightShadows.value=Q.state.sunShadow,Pt.directionalLights.value=Q.state.directional,Pt.directionalLightShadows.value=Q.state.directionalShadow,Pt.spotLights.value=Q.state.spot,Pt.spotLightShadows.value=Q.state.spotShadow,Pt.rectAreaLights.value=Q.state.rectArea,Pt.ltc_1.value=Q.state.rectAreaLTC1,Pt.ltc_2.value=Q.state.rectAreaLTC2,Pt.pointLights.value=Q.state.point,Pt.pointLightShadows.value=Q.state.pointShadow,Pt.hemisphereLights.value=Q.state.hemi,Pt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Pt.sunShadowCascade.value=Q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Q.state.spotLightMatrix,Pt.spotLightMap.value=Q.state.spotLightMap,Pt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=$f(T.state.lightProbeGridArray),j.currentProgram=ne,j.uniformsList=null,ne}function sg(I,H,nt,j,Q){let yt=kt.get(I),Ct=yt.currentProgram.id+","+j+","+Q,vt=yt.programVariants.get(Ct);return vt===void 0?(vt=lo(I,H,nt),yt.programVariants.set(Ct,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=j,yt.toneMapping=Q),vt}function Zf(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=Hr.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Jf(I,H){let nt=kt.get(I);nt.outputColorSpace=H.outputColorSpace,nt.batching=H.batching,nt.batchingColor=H.batchingColor,nt.instancing=H.instancing,nt.instancingColor=H.instancingColor,nt.instancingMorph=H.instancingMorph,nt.skinning=H.skinning,nt.morphTargets=H.morphTargets,nt.morphNormals=H.morphNormals,nt.morphColors=H.morphColors,nt.morphTargetsCount=H.morphTargetsCount,nt.numClippingPlanes=H.numClippingPlanes,nt.numIntersection=H.numClipIntersection,nt.vertexAlphas=H.vertexAlphas,nt.vertexTangents=H.vertexTangents,nt.toneMapping=H.toneMapping}function rg(I,H,nt,j,Q){H.isScene!==!0&&(H=hn),Gt.resetTextureUnits();let yt=H.fog,Ct=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,vt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:se.workingColorSpace,Et=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Lt=N.get(j.envMap||Ct,Et),$t=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Pt=!!nt.morphAttributes.position,ie=!!nt.morphAttributes.normal,qe=!!nt.morphAttributes.color,be=wi;j.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(be=A.toneMapping);let ve=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,gn=ve!==void 0?ve.length:0,It=kt.get(j),Cn=T.state.lights;if(te===!0&&(Fe===!0||I!==J)){let Ie=I===J&&j.id===Z;q.setState(j,I,Ie)}let ce=!1,Ps=!1;j.version===It.__version?It.needsLights&&It.lightsStateVersion!==Cn.state.version||Q.isBatchedMesh&&It.batching===!1||!Q.isBatchedMesh&&It.batching===!0||Q.isBatchedMesh&&It.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&It.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&It.instancing===!1||!Q.isInstancedMesh&&It.instancing===!0||Q.isSkinnedMesh&&It.skinning===!1||!Q.isSkinnedMesh&&It.skinning===!0||Q.isInstancedMesh&&It.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&It.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&It.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&It.instancingMorph===!1&&Q.morphTexture!==null||It.envMap!==Lt||j.fog===!0&&It.fog!==yt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==q.numPlanes||It.numIntersection!==q.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==ne||It.morphTargets!==Pt||It.morphNormals!==ie||It.morphColors!==qe||It.morphTargetsCount!==gn||It.numLightProbeGrids!==$f(T.state.lightProbeGridArray)?ce=!0:(It.outputColorSpace!==vt||It.toneMapping!==be)&&(Ps=!0):(ce=!0,It.__version=j.version);let xn=It.currentProgram;(ce===!0||Ps===!0)&&(xn=Ps===!0?sg(j,H,Q,vt,be):lo(j,H,Q),C&&j.isNodeMaterial&&C.onUpdateProgram(j,xn,It));let ba=!1,ji=!1,Is=!1,oe=xn.getUniforms(),un=It.uniforms;if(xt.useProgram(xn.program)&&(ba=!0,ji=!0,Is=!0),j.id!==Z&&(Z=j.id,ji=!0),ba||J!==I){xt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),oe.setValue(X,"projectionMatrix",I.projectionMatrix),oe.setValue(X,"viewMatrix",I.matrixWorldInverse);let on=oe.map.cameraPosition;on!==void 0&&on.setValue(X,Un.setFromMatrixPosition(I.matrixWorld)),ge.logarithmicDepthBuffer&&oe.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&oe.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,ji=!0,Is=!0)}if(It.needsLights&&(Cn.state.sunShadowMap.length>0&&oe.setValue(X,"sunShadowMap",Cn.state.sunShadowMap,Gt),Cn.state.directionalShadowMap.length>0&&oe.setValue(X,"directionalShadowMap",Cn.state.directionalShadowMap,Gt),Cn.state.spotShadowMap.length>0&&oe.setValue(X,"spotShadowMap",Cn.state.spotShadowMap,Gt),Cn.state.pointShadowMap.length>0&&oe.setValue(X,"pointShadowMap",Cn.state.pointShadowMap,Gt)),Q.isSkinnedMesh){oe.setOptional(X,Q,"bindMatrix"),oe.setOptional(X,Q,"bindMatrixInverse");let Ie=Q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),oe.setValue(X,"boneTexture",Ie.boneTexture,Gt))}Q.isBatchedMesh&&(oe.setOptional(X,Q,"batchingTexture"),oe.setValue(X,"batchingTexture",Q._matricesTexture,Gt),oe.setOptional(X,Q,"batchingIdTexture"),oe.setValue(X,"batchingIdTexture",Q._indirectTexture,Gt),oe.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&oe.setValue(X,"batchingColorTexture",Q._colorsTexture,Gt));let oi=nt.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&et.update(Q,nt,xn),(ji||It.receiveShadow!==Q.receiveShadow)&&(It.receiveShadow=Q.receiveShadow,oe.setValue(X,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=cM()),ji){if(oe.setValue(X,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&og(un,Is),yt&&j.fog===!0&&Y.refreshFogUniforms(un,yt),Y.refreshMaterialUniforms(un,j,ct,gt,T.state.transmissionRenderTarget[I.id]),It.needsLights&&It.numLightProbeGrids>0){let Ie=M,on=0;for(let Di of T.state.lightProbeGridArray)Di.texture!==null&&(Ie.textures[on]=Di.texture,Ie.min[on]=Di.boundingBox.min,Ie.max[on]=Di.boundingBox.max,Ie.resolution[on]=Di.resolution,on++);for(let Di in Ie)Ie[Di].length=on;un.probesSH.value=Ie.textures,un.probesMin.value=Ie.min,un.probesMax.value=Ie.max,un.probesResolution.value=Ie.resolution}Hr.upload(X,Zf(It),un,Gt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Hr.upload(X,Zf(It),un,Gt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&oe.setValue(X,"center",Q.center),oe.setValue(X,"modelViewMatrix",Q.modelViewMatrix),oe.setValue(X,"normalMatrix",Q.normalMatrix),oe.setValue(X,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Ie=j.uniformsGroups;for(let on=0,Di=Ie.length;on<Di;on++){let Qf=Ie[on];Ut.update(Qf,xn),Ut.bind(Qf,xn)}}return xn}function og(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function ag(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(I,H,nt){let j=kt.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),kt.get(I.texture).__webglTexture=H,kt.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let nt=kt.get(I);nt.__webglFramebuffer=H,nt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,nt=0){$=I,k=H,z=nt;let j=null,Q=!1,yt=!1;if(I){let vt=kt.get(I);if(vt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(X.FRAMEBUFFER,vt.__webglFramebuffer),rt.copy(I.viewport),dt.copy(I.scissor),Rt=I.scissorTest,xt.viewport(rt),xt.scissor(dt),xt.setScissorTest(Rt),Z=-1;return}else if(vt.__webglFramebuffer===void 0)Gt.setupRenderTarget(I);else if(vt.__hasExternalTextures)Gt.rebindTextures(I,kt.get(I.texture).__webglTexture,kt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $t=I.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(I)}}let Et=I.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);let Lt=kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Lt[H])?j=Lt[H][nt]:j=Lt[H],Q=!0):I.samples>0&&Gt.useMultisampledRTT(I)===!1?j=kt.get(I).__webglMultisampledFramebuffer:Array.isArray(Lt)?j=Lt[nt]:j=Lt,rt.copy(I.viewport),dt.copy(I.scissor),Rt=I.scissorTest}else rt.copy(Bt).multiplyScalar(ct).floor(),dt.copy(re).multiplyScalar(ct).floor(),Rt=pe;if(nt!==0&&(j=L),xt.bindFramebuffer(X.FRAMEBUFFER,j)&&xt.drawBuffers(I,j),xt.viewport(rt),xt.scissor(dt),xt.setScissorTest(Rt),Q){let vt=kt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,vt.__webglTexture,nt)}else if(yt){let vt=H;for(let Et=0;Et<I.textures.length;Et++){let Lt=kt.get(I.textures[Et]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Et,Lt.__webglTexture,nt,vt)}}else if(I!==null&&nt!==0){let vt=kt.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,nt)}Z=-1};function jf(I){let H=kt.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=ge.textureFormatReadable(I.format),H.__typeReadable=ge.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,nt,j,Q,yt,Ct,vt=0){if(!(I&&I.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et){xt.bindFramebuffer(X.FRAMEBUFFER,Et);try{let Lt=I.textures[vt],$t=Lt.format,ne=Lt.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let Pt=jf(Lt);if(Pt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-j&&nt>=0&&nt<=I.height-Q&&X.readPixels(H,nt,j,Q,ut.convert($t),ut.convert(ne),yt)}finally{let Lt=$!==null?kt.get($).__webglFramebuffer:null;xt.bindFramebuffer(X.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(I,H,nt,j,Q,yt,Ct,vt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et)if(H>=0&&H<=I.width-j&&nt>=0&&nt<=I.height-Q){xt.bindFramebuffer(X.FRAMEBUFFER,Et);let Lt=I.textures[vt],$t=Lt.format,ne=Lt.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let Pt=jf(Lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ie),X.bufferData(X.PIXEL_PACK_BUFFER,yt.byteLength,X.STREAM_READ),X.readPixels(H,nt,j,Q,ut.convert($t),ut.convert(ne),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let qe=$!==null?kt.get($).__webglFramebuffer:null;xt.bindFramebuffer(X.FRAMEBUFFER,qe);let be=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await xp(X,be,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ie),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,yt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ie),X.deleteSync(be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,nt=0){let j=Math.pow(2,-nt),Q=Math.floor(I.image.width*j),yt=Math.floor(I.image.height*j),Ct=H!==null?H.x:0,vt=H!==null?H.y:0;Gt.setTexture2D(I,0),X.copyTexSubImage2D(X.TEXTURE_2D,nt,0,0,Ct,vt,Q,yt),xt.unbindTexture()},this.copyTextureToTexture=function(I,H,nt=null,j=null,Q=0,yt=0){let Ct,vt,Et,Lt,$t,ne,Pt,ie,qe,be=I.isCompressedTexture?I.mipmaps[yt]:I.image;if(nt!==null)Ct=nt.max.x-nt.min.x,vt=nt.max.y-nt.min.y,Et=nt.isBox3?nt.max.z-nt.min.z:1,Lt=nt.min.x,$t=nt.min.y,ne=nt.isBox3?nt.min.z:0;else{let oe=Math.pow(2,-Q);Ct=Math.floor(be.width*oe),vt=Math.floor(be.height*oe),I.isDataArrayTexture?Et=be.depth:I.isData3DTexture?Et=Math.floor(be.depth*oe):Et=1,Lt=0,$t=0,ne=0}j!==null?(Pt=j.x,ie=j.y,qe=j.z):(Pt=0,ie=0,qe=0);let ve=ut.convert(H.format),gn=ut.convert(H.type),It;H.isData3DTexture?(Gt.setTexture3D(H,0),It=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Gt.setTexture2DArray(H,0),It=X.TEXTURE_2D_ARRAY):(Gt.setTexture2D(H,0),It=X.TEXTURE_2D),xt.activeTexture(X.TEXTURE0),xt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),xt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xt.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let Cn=xt.getParameter(X.UNPACK_ROW_LENGTH),ce=xt.getParameter(X.UNPACK_IMAGE_HEIGHT),Ps=xt.getParameter(X.UNPACK_SKIP_PIXELS),xn=xt.getParameter(X.UNPACK_SKIP_ROWS),ba=xt.getParameter(X.UNPACK_SKIP_IMAGES);xt.pixelStorei(X.UNPACK_ROW_LENGTH,be.width),xt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,be.height),xt.pixelStorei(X.UNPACK_SKIP_PIXELS,Lt),xt.pixelStorei(X.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(X.UNPACK_SKIP_IMAGES,ne);let ji=I.isDataArrayTexture||I.isData3DTexture,Is=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let oe=kt.get(I),un=kt.get(H),oi=kt.get(oe.__renderTarget),Ie=kt.get(un.__renderTarget);xt.bindFramebuffer(X.READ_FRAMEBUFFER,oi.__webglFramebuffer),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let on=0;on<Et;on++)ji&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(I).__webglTexture,Q,ne+on),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(H).__webglTexture,yt,qe+on)),X.blitFramebuffer(Lt,$t,Lt+Ct,$t+vt,Pt,ie,Pt+Ct,ie+vt,X.DEPTH_BUFFER_BIT,X.NEAREST);xt.bindFramebuffer(X.READ_FRAMEBUFFER,null),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||kt.has(I)){let oe=kt.get(I),un=kt.get(H);xt.bindFramebuffer(X.READ_FRAMEBUFFER,P),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,U);for(let oi=0;oi<Et;oi++)ji?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,oe.__webglTexture,Q,ne+oi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,oe.__webglTexture,Q),Is?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,un.__webglTexture,yt,qe+oi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,un.__webglTexture,yt),Q!==0?X.blitFramebuffer(Lt,$t,Lt+Ct,$t+vt,Pt,ie,Pt+Ct,ie+vt,X.COLOR_BUFFER_BIT,X.NEAREST):Is?X.copyTexSubImage3D(It,yt,Pt,ie,qe+oi,Lt,$t,Ct,vt):X.copyTexSubImage2D(It,yt,Pt,ie,Lt,$t,Ct,vt);xt.bindFramebuffer(X.READ_FRAMEBUFFER,null),xt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Is?I.isDataTexture||I.isData3DTexture?X.texSubImage3D(It,yt,Pt,ie,qe,Ct,vt,Et,ve,gn,be.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(It,yt,Pt,ie,qe,Ct,vt,Et,ve,be.data):X.texSubImage3D(It,yt,Pt,ie,qe,Ct,vt,Et,ve,gn,be):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,yt,Pt,ie,Ct,vt,ve,gn,be.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,yt,Pt,ie,be.width,be.height,ve,be.data):X.texSubImage2D(X.TEXTURE_2D,yt,Pt,ie,Ct,vt,ve,gn,be);xt.pixelStorei(X.UNPACK_ROW_LENGTH,Cn),xt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ce),xt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ps),xt.pixelStorei(X.UNPACK_SKIP_ROWS,xn),xt.pixelStorei(X.UNPACK_SKIP_IMAGES,ba),yt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(It),xt.unbindTexture()},this.initRenderTarget=function(I){kt.get(I).__webglFramebuffer===void 0&&Gt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Gt.setTextureCube(I,0):I.isData3DTexture?Gt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Gt.setTexture2DArray(I,0):Gt.setTexture2D(I,0),xt.unbindTexture()},this.resetState=function(){k=0,z=0,$=null,xt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var a0={type:"change"},Bu={type:"start"},c0={type:"end"},bc=new ss,l0=new Pn,hM=Math.cos(70*Ei.DEG2RAD),nn=new O,On=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ou=1e-6,Sc=class extends Vo{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:ds.ROTATE,TWO:ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Be,this._lastTargetPosition=new O,this._quat=new Be().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new O,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new O,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fM.bind(this),this._onPointerDown=uM.bind(this),this._onPointerUp=dM.bind(this),this._onContextMenu=yM.bind(this),this._onMouseWheel=gM.bind(this),this._onKeyDown=xM.bind(this),this._onTouchStart=_M.bind(this),this._onTouchMove=vM.bind(this),this._onMouseDown=pM.bind(this),this._onMouseMove=mM.bind(this),this._interceptControlDown=MM.bind(this),this._interceptControlUp=bM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=he.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(a0),this.update(),this.state=he.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<hM?this.object.lookAt(this.target):(l0.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(l0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ou||this._lastTargetPosition.distanceToSquared(this.target)>Ou?(this.dispatchEvent(a0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?On/60*this.autoRotateSpeed*t:On/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function uM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(c0),this.state=he.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=he.DOLLY;break;case fs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}break;case fs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Bu)}function mM(n){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gM(n){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(n.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(c0))}function xM(n){this.enabled!==!1&&this._handleKeyDown(n)}function _M(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ds.ROTATE:if(this.enableRotate===!1){this.state=he.NONE;break}this._handleTouchStartRotate(n),this.state=he.TOUCH_ROTATE;break;case ds.PAN:if(this.enablePan===!1){this.state=he.NONE;break}this._handleTouchStartPan(n),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=he.TOUCH_DOLLY_PAN;break;case ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Bu)}function vM(n){switch(this._trackPointer(n),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=he.NONE}}function yM(n){this.enabled!==!1&&n.preventDefault()}function MM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var SM=`precision highp float; varying vec2 vUv; uniform int mode; uniform vec3 base, base2; uniform vec2 texel; uniform float bump;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 7.7)); }
// value noise that repeats every P cells, so the picture has no seam
float vn(vec2 p, vec2 P){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = mod(i, P), b = mod(i + 1.0, P);
  return mix(mix(h1(a), h1(vec2(b.x, a.y)), f.x), mix(h1(vec2(a.x, b.y)), h1(b), f.x), f.y); }
float fbm(vec2 p, vec2 P){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * vn(p, P); p *= 2.0; P *= 2.0; a *= 0.5; } return s; }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
`,wM=`
void main(){
  vec3 c; float h, r; surf(vUv, c, h, r);
  if (mode == 0) { gl_FragColor = vec4(lin(clamp(c, 0.0, 1.0)), 1.0); return; }
  if (mode == 2) { gl_FragColor = vec4(0.0, clamp(r, 0.03, 1.0), 0.0, 1.0); return; }
  vec3 c2; float hx, hy, r2; surf(vUv + vec2(texel.x, 0.0), c2, hx, r2); surf(vUv + vec2(0.0, texel.y), c2, hy, r2);
  vec3 n = normalize(vec3((h - hx) * bump, (h - hy) * bump, 1.0));
  gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
}`,EM={wall:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 4.0, vec2(4.0)), stip = fbm(p * 90.0, vec2(90.0));
    h = wave * 0.9 + stip * 0.16; c = base * (0.975 + 0.05 * wave); r = 0.86 + 0.1 * stip; }`,render:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 5.0, vec2(5.0)), grit = fbm(p * 120.0, vec2(120.0));
    h = wave * 0.35 + grit * 0.5; c = base * (0.975 + 0.02 * wave + 0.02 * grit); r = 0.93; }`,marble:`uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n, id = floor(g), f = fract(g); vec2 o = floor(h2(mod(id, n) + 3.0) * 13.0);
    vec2 q = p * 6.0 + o; vec2 P = vec2(6.0);
    float w = fbm(q, P), w2 = fbm(q * 2.0 + 5.0, P * 2.0);
    float band = 0.5 + 0.5 * sin((p.y * 6.0 + o.y) * 6.2832 + w * 9.0 + w2 * 3.0);
    float vein = pow(1.0 - abs(2.0 * fbm(q + vec2(w * 1.6, w2), P) - 1.0), 14.0);
    c = mix(base, base2, 0.42 * band * w + 0.55 * vein * opt.y); c *= 0.97 + 0.05 * h1(id + 1.7);
    vec2 e = min(f, 1.0 - f) / n; float j = smoothstep(0.0009, 0.0022, min(e.x, e.y));
    c = mix(c * 0.62, c, j); h = j * 1.4 + 0.02 * w; r = mix(0.75, opt.z + 0.1 * w2, j); }`,planks:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = 16.0; float row = floor(p.y * n); float sh = floor(h1(vec2(row, 4.0)) * 8.0) / 8.0; float x = p.x * 2.0 + sh * 2.0; float k = floor(x); vec2 id = vec2(mod(k, 2.0), row);
    vec2 f = vec2(fract(x), fract(p.y * n)); float rn = h1(id + 0.31);
    vec2 q = vec2(p.x * 3.0, p.y * 24.0) + floor(h2(id) * 9.0); vec2 P = vec2(3.0, 24.0);
    float fig = fbm(q + vec2(0.0, 0.9 * vn(q * vec2(1.0, 0.25), vec2(3.0, 6.0))), P);
    float ring = 0.5 + 0.5 * sin(fig * 34.0 + rn * 9.0); float pore = fbm(vec2(p.x * 12.0, p.y * 190.0), vec2(12.0, 190.0));
    c = mix(base, base2, 0.42 * ring * fig + 0.42 * smoothstep(0.52, 0.78, pore)); c *= 0.84 + 0.3 * rn;
    float e = min(min(f.y, 1.0 - f.y) / n, min(f.x, 1.0 - f.x) / 2.0); float j = smoothstep(0.0004, 0.0016, e);
    c *= mix(0.42, 1.0, j); h = j * 1.1 - 0.22 * pore + 0.1 * ring; r = mix(0.8, 0.34 + 0.2 * pore, j); }`,timber:`void surf(vec2 p, out vec3 c, out float h, out float r){
    vec2 q = vec2(p.x * 10.0, p.y * 2.0), P = vec2(10.0, 2.0); float w = fbm(q, P);
    float fig = fbm(q + vec2(1.1 * w, 0.0), P); float ring = 0.5 + 0.5 * sin(fig * 44.0); float pore = fbm(vec2(p.x * 150.0, p.y * 7.0), vec2(150.0, 7.0));
    c = mix(base, base2, 0.3 * ring * (0.4 + w) + 0.36 * smoothstep(0.5, 0.8, pore)); c *= 0.92 + 0.17 * w;
    h = 0.12 * ring - 0.3 * pore; r = 0.38 + 0.24 * pore; }`,weave:`uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n; vec2 id = floor(g), f = fract(g) - 0.5; float over = mod(id.x + id.y, 2.0);
    float a = cos(f.x * 3.1416), b = cos(f.y * 3.1416); float slub = fbm(vec2(p.x * n * 0.25, p.y * 9.0), vec2(n * 0.25, 9.0)), slub2 = fbm(vec2(p.x * 9.0, p.y * n * 0.25) + 5.0, vec2(9.0, n * 0.25));
    float t = over > 0.5 ? a * (0.7 + 0.3 * b) : b * (0.7 + 0.3 * a); float tone = over > 0.5 ? slub : slub2;
    h = t * opt.y; c = mix(base2, base, 0.35 + 0.65 * t) * (0.93 + 0.13 * tone); r = 0.95; }`,leather:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float m = 9.0; vec2 g = p * 46.0, i = floor(g), f = fract(g); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec2 q = o + h2(mod(i + o, 46.0)) - f; m = min(m, dot(q, q)); }
    float w = fbm(p * 5.0, vec2(5.0)); h = sqrt(m); c = mix(base2, base, 0.35 + 0.9 * w) * (0.86 + 0.2 * h); r = 0.36 + 0.24 * w + 0.1 * (1.0 - h); }`,lawn:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float d = fbm(p * 5.0, vec2(5.0)), a = fbm(vec2(p.x * 160.0, p.y * 46.0), vec2(160.0, 46.0)), b = fbm(vec2(p.x * 52.0, p.y * 150.0) + 9.0, vec2(52.0, 150.0));
    h = max(a, b); float t = smoothstep(0.35, 0.72, h); c = mix(base2, base, t) * (0.86 + 0.24 * d); c = mix(c, vec3(0.52, 0.5, 0.26), 0.12 * smoothstep(0.55, 0.75, d)); r = 0.95; }`,granite:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float a = fbm(p * 60.0, vec2(60.0)), b = vn(p * 150.0, vec2(150.0)), d = vn(p * 110.0 + 5.0, vec2(110.0));
    c = base * (0.7 + 0.6 * a); c = mix(c, base2, smoothstep(0.78, 0.92, b)); c = mix(c, vec3(0.72, 0.58, 0.34), smoothstep(0.9, 0.97, d)); h = 0.0; r = 0.16 + 0.12 * a; }`,asphalt:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float g = vn(p * 170.0, vec2(170.0)), s = fbm(p * 90.0, vec2(90.0)), w = fbm(p * 4.0, vec2(4.0));
    h = 0.6 * g + 0.4 * s; c = base * (0.87 + 0.1 * w + 0.35 * smoothstep(0.62, 0.95, g)); r = 0.93; }`,paving:`uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
    float n = opt.x; vec2 g = p * n; float row = floor(g.y); g.x += opt.y * mod(row, 2.0) * 0.5; vec2 id = mod(floor(g), n), f = fract(g);
    float w = fbm(p * 14.0, vec2(14.0)), s = fbm(p * 80.0, vec2(80.0)); vec2 e = min(f, 1.0 - f); float j = smoothstep(0.012, 0.05, min(e.x, e.y));
    c = mix(base, base2, h1(id + 2.2) * 0.6 + 0.3 * w) * (0.88 + 0.22 * s); c = mix(vec3(0.42, 0.38, 0.33), c, j); h = j * 0.9 + 0.22 * s; r = mix(0.95, opt.z, j); }`,rug:`void surf(vec2 p, out vec3 c, out float h, out float r){
    vec2 g = vec2(p.x * 64.0, p.y * 90.0); vec2 id = floor(g); g.x += 0.5 * mod(id.y, 2.0); vec2 f = fract(g) - 0.5; float l = 1.0 - dot(f, f) * 2.6;
    float t = h1(floor(g) + 0.4), w = fbm(p * 6.0, vec2(6.0)); h = l * (0.8 + 0.3 * t); c = mix(base2, base, clamp(0.25 + 0.6 * l, 0.0, 1.0)) * (0.84 + 0.2 * t + 0.14 * w); r = 1.0; }`},wc=new jt(new fn(2,2));wc.frustumCulled=!1;var ku=new Si;ku.add(wc);var u0=new Hs(-1,1,1,-1,0,1),zu=[];function f0(n){for(let t of zu)t(n)}function d0(n,t,{base:e,base2:i=e,ft:s,size:r=512,bump:o=1,opt:a=[0,0,0],maps:l=7}){let c=()=>new Qe({uniforms:{mode:{value:0},base:{value:h0(e)},base2:{value:h0(i)},texel:{value:new St(1/r,1/r)},bump:{value:o*(r/100)},opt:{value:new O(...a)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:SM+EM[t]+wM,depthTest:!1,depthWrite:!1,toneMapped:!1}),h={},u=[],f=(m,x,g)=>{let p=new ln(x,x,{depthBuffer:!1,generateMipmaps:!0,minFilter:Qn,magFilter:Oe,wrapS:hi,wrapT:hi,anisotropy:Math.min(8,n.capabilities.getMaxAnisotropy()),colorSpace:g?Le:mi});return p.texture.repeat.set(1/s,1/s),u.push([m,p]),p.texture};l&1&&(h.map=f(0,r,!0)),l&2&&(h.normalMap=f(1,r,!1)),l&4&&(h.roughnessMap=f(2,r>>1,!1));let d=m=>{let x=c(),g=m.getRenderTarget();wc.material=x;for(let[p,v]of u)x.uniforms.mode.value=p,m.setRenderTarget(v),m.render(ku,u0);m.setRenderTarget(g),x.dispose()};return d(n),zu.push(d),h}function h0(n){let t=new mt(n);return t.convertLinearToSRGB(),new O(t.r,t.g,t.b)}function p0(n,t,e,i){let s=()=>new Qe({uniforms:{t:{value:t},texel:{value:new St(1/e,1/e)},bump:{value:i*(e/100)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 texel; uniform float bump; float H(vec2 p){ float s = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += dot(texture2D(t, p + vec2(float(x), float(y)) * texel).rgb, vec3(0.33)); return s / 9.0; } void main(){ float h = H(vUv); vec3 n = normalize(vec3((h - H(vUv + vec2(texel.x * 1.5, 0.0))) * bump, (h - H(vUv + vec2(0.0, texel.y * 1.5))) * bump, 1.0)); gl_FragColor = vec4(n * 0.5 + 0.5, 1.0); }",depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new ln(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Qn,wrapS:hi,wrapT:hi,anisotropy:4});r.texture.repeat.copy(t.repeat);let o=a=>{let l=s(),c=a.getRenderTarget();wc.material=l,a.setRenderTarget(r),a.render(ku,u0),a.setRenderTarget(c),l.dispose()};return o(n),zu.push(o),r.texture}var mn=[{id:"ivory",name:"Ivory & terracotta",wall:"#EFE5D3",trim:"#B4532A",plinth:"#6F5F52"},{id:"sage",name:"Sage & teak",wall:"#D9E1CF",trim:"#6E5135",plinth:"#5D6359"},{id:"monsoon",name:"Monsoon grey",wall:"#D6DADD",trim:"#3E5568",plinth:"#4E5862"},{id:"sandstone",name:"Sandstone",wall:"#E6C9A0",trim:"#7E4B2B",plinth:"#6B5848"},{id:"coastal",name:"Coastal blue",wall:"#D3E3EC",trim:"#245A7A",plinth:"#51606B"},{id:"marigold",name:"Marigold",wall:"#F1D79B",trim:"#9C3D22",plinth:"#6C5A45"}];function gs(n,t,e){let i=document.createElement("canvas");i.width=i.height=n,t(i.getContext("2d"),n);let s=new Wi(i);return s.wrapS=s.wrapT=hi,s.colorSpace=Le,s.anisotropy=4,s.repeat.set(1/e,1/e),s}var TM=()=>gs(512,(n,t)=>{let e=t/2;for(let i=0;i<2;i++)for(let s=0;s<2;s++){n.save(),n.translate((i+.5)*e,(s+.5)*e);let r=1+((i*7+s*3)%5-2)*.012;n.fillStyle=`rgb(${47*r},${101*r},${88*r})`,n.fillRect(-e/2,-e/2,e,e),n.fillStyle="#e6d5ab";for(let o=0;o<4;o++)n.save(),n.rotate(o*Math.PI/2),n.beginPath(),n.arc(-e/2,-e/2,e*.2,0,Math.PI/2),n.lineTo(-e/2,-e/2),n.fill(),n.fillStyle="#a33d28",n.beginPath(),n.arc(-e/2,-e/2,e*.11,0,Math.PI/2),n.lineTo(-e/2,-e/2),n.fill(),n.fillStyle="#e6d5ab",n.restore();for(let o=0;o<8;o++)n.save(),n.rotate(o*Math.PI/4),n.fillStyle=o%2?"#c98a2c":"#e6d5ab",n.beginPath(),n.ellipse(0,-e*.2,e*.062,e*.15,0,0,7),n.fill(),n.restore();n.fillStyle="#a33d28",n.beginPath(),n.arc(0,0,e*.065,0,7),n.fill(),n.strokeStyle="rgba(20,30,25,.45)",n.lineWidth=1.5,n.strokeRect(-e/2,-e/2,e,e),n.restore()}},1.67),Hu=(n,t,e,i)=>{for(let s=0;s<e;s++){let r=Math.random()>.5?255:0;n.fillStyle=`rgba(${r},${r},${r},${i*Math.random()})`,n.fillRect(Math.random()*t,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}},AM=()=>gs(512,(n,t)=>{let s=t/8,r=t/8;n.fillStyle="#4a4a4a",n.fillRect(0,0,t,t);for(let o=0;o<8;o++)for(let a=0;a<8;a++){let l=a*r+(o%2?r/2:0),c=o*s,h=n.createLinearGradient(l,0,l+r,0),u=.92+Math.random()*.16;h.addColorStop(0,"rgb(120,120,120)"),h.addColorStop(.5,`rgb(${Math.round(250*u)},${Math.round(250*u)},${Math.round(250*u)})`),h.addColorStop(1,"rgb(120,120,120)"),n.fillStyle=h,n.fillRect(l-t,c,r-3,s-4),n.fillRect(l,c,r-3,s-4),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(l,c+s-5,r-3,4)}Hu(n,t,3e3,.05)},3),RM=()=>gs(512,(n,t)=>{n.fillStyle="#4a4540",n.fillRect(0,0,t,t);let e=0;for(;e<t;){let i=28+Math.random()*34,s=-Math.random()*60;for(;s<t;){let r=50+Math.random()*90,o=new mt("#A39A8E").offsetHSL((Math.random()-.5)*.04,(Math.random()-.5)*.1,(Math.random()-.5)*.22);n.fillStyle=`#${o.getHexString()}`,n.fillRect(s+2,e+2,r-4,i-4),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(s+2,e+2,r-4,3),s+=r}e+=i}Hu(n,t,9e3,.08)},4),CM=(n="#A44A2C",t="#D8CDBF")=>gs(512,(e,i)=>{e.fillStyle=t,e.fillRect(0,0,i,i);let s=16,r=i/s,o=r*3;for(let a=0;a<s;a++)for(let l=a%2?-o/2:0;l<i;l+=o){let c=new mt(n).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.14);e.fillStyle=`#${c.getHexString()}`,e.fillRect(l+2,a*r+2,o-4,r-4)}Hu(e,i,6e3,.06)},4),PM=()=>gs(512,(n,t)=>{n.fillStyle="#6e2a15",n.fillRect(0,0,t,t);let e=6,i=t/e,s=i*2.2;for(let r=0;r<e;r++)for(let o=r%2?-s/2:0;o<t;o+=s){let a=new mt("#A8492A").offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.12);n.fillStyle=`#${a.getHexString()}`,n.fillRect(o+3,r*i+3,s-6,i-6)}for(let r=0;r<2600;r++)n.fillStyle=`rgba(50,15,5,${.25+Math.random()*.4})`,n.beginPath(),n.arc(Math.random()*t,Math.random()*t,1+Math.random()*2.5,0,6.3),n.fill()},4),IM=n=>gs(512,(t,e)=>{let s=e/10;for(let r=0;r<10;r++){let o=new mt(n).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.1);t.fillStyle=`#${o.getHexString()}`,t.fillRect(r*s,0,s-3,e),t.strokeStyle="rgba(40,22,10,0.12)";for(let a=0;a<6;a++){t.beginPath();let l=r*s+4+Math.random()*(s-8);t.moveTo(l,0),t.bezierCurveTo(l+3,e/3,l-3,2*e/3,l,e),t.stroke()}}},4),LM=()=>gs(256,(t,e)=>{t.fillStyle="#ffffff",t.fillRect(0,0,e,e),t.globalCompositeOperation="destination-out";let i=4,s=e/i;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=r*s+s/2,l=o*s+s/2;t.beginPath();for(let c=0;c<4;c++){let h=c*Math.PI/2;t.ellipse(a+Math.cos(h)*s*.2,l+Math.sin(h)*s*.2,s*.17,s*.09,h,0,Math.PI*2)}t.fill()}},1.5),DM=()=>gs(256,(n,t)=>{n.fillStyle="#ffffff",n.fillRect(0,0,t,t);let e=16,i=t/e;for(let s=0;s<e;s++)n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(0,s*i+i*.7,t,i*.3)},1.2),NM=()=>{let n=document.createElement("canvas");n.width=1024,n.height=320;let t=n.getContext("2d"),e=(s,r,o)=>{t.save(),t.beginPath(),t.rect(s,0,r,320),t.clip(),o(s,r),t.restore()};e(0,512,(s,r)=>{t.fillStyle="#dccdb4",t.fillRect(s,0,r,320),t.fillStyle="#c98a2c",t.beginPath(),t.arc(s+350,105,52,0,7),t.fill(),[["#c9a878",150,24],["#a9683a",190,30],["#6f4a30",225,26],["#4c5238",262,20],["#2c2f27",292,14]].forEach(([o,a,l],c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(s,320);for(let h=0;h<=r;h+=4)t.lineTo(s+h,a+l*Math.sin(h*.011*(1+c*.35)+c*2)+5*Math.sin(h*.09+c)+3*Math.sin(h*.31));t.lineTo(s+r,320),t.fill()})}),e(512,512,(s,r)=>{t.fillStyle="#e6dccb",t.fillRect(s,0,r,320);for(let[o,a,l,c,h]of[[60,40,170,230,"#b9744a"],[190,90,150,190,"#54604c"],[310,50,130,170,"#d3b07a"],[260,190,190,90,"#3b3430"]])t.globalAlpha=.9,t.fillStyle=h,t.beginPath(),t.roundRect?t.roundRect(s+o,a,l,c,60):t.rect(s+o,a,l,c),t.fill();t.globalAlpha=1});for(let s=0;s<26e3;s++){let r=Math.random()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.07*Math.random()})`,t.fillRect(Math.random()*1024,Math.random()*320,1+Math.random()*7,1)}let i=new Wi(n);return i.colorSpace=Le,i.anisotropy=4,i};function m0(n,{quick:t=!1}={}){let e=t?512:1024,i=t?256:512,s=M=>new bn({roughness:.85,metalness:0,...M}),r=(M,E)=>d0(n,M,{size:i,...E}),o=M=>new St(M,M),a=r("wall",{base:"#ffffff",ft:5,bump:1.6,maps:3}),l=r("render",{base:"#ffffff",ft:6,bump:3,maps:3}),c={map:a.map,normalMap:a.normalMap,normalScale:o(.5)},h={map:l.map,normalMap:l.normalMap,normalScale:o(.14)},u=(M,E,T={})=>s({map:M,normalMap:p0(n,M,i,E),...T}),f=(M,E,T={})=>s({...r(M,{size:e,...E}),roughness:1,normalScale:o(.6),...T}),d=r("timber",{base:"#ffffff",base2:"#a8917c",ft:2.2,bump:.7,size:e}),m=r("weave",{base:"#ffffff",base2:"#cfc6ba",ft:.8,bump:1.3,opt:[t?40:56,1,0],maps:3}),x={base:"#e9dfcf",base2:"#b79f80",ft:8,bump:1.6},g={ext:s({color:mn[0].wall,...h,roughness:.93}),int:s({color:"#efe6d8",...c,roughness:.9}),ceil:s({color:"#f7f3ea",...c,roughness:.95}),skirt:s({color:"#d9cbb4",roughness:.4}),rail:s({color:"#eee5d7",...c}),coping:s({color:mn[0].trim,...h,roughness:.7}),band:s({color:mn[0].wall,...h,roughness:.9}),shade:s({color:"#E9E4DA",...h}),slab:s({color:"#E7E2D9",...h,roughness:.95}),plinth:s({color:mn[0].plinth,...h,roughness:.9}),frame:s({color:"#2f2a26",roughness:.42,metalness:.35}),teak:s({color:"#7a4726",...d,roughness:.9}),glass:new Dr({color:"#c9dbe0",roughness:.03,metalness:0,transparent:!0,opacity:.2,emissive:"#FFC56E",emissiveIntensity:0,specularIntensity:1,envMapIntensity:1.6,depthWrite:!1}),tread:s({...r("granite",{base:"#262426",base2:"#77736f",ft:2,maps:5}),roughness:1}),steel:s({color:"#23211f",roughness:.42,metalness:.6}),handrail:s({color:"#7a4d2e",...d,roughness:.75}),lining:s({color:"#7a5236",...d,roughness:.85}),"floor:tile":f("marble",{...x,opt:[4,.8,.14]}),"floor:kitchen":f("marble",{base:"#dfd3c0",base2:"#a48c70",ft:8,bump:1.6,opt:[4,.4,.26]}),"floor:wood":f("planks",{base:"#a8744a",base2:"#5f3a22",ft:8,bump:2}),"floor:wet":f("marble",{base:"#c9c4b8",base2:"#8b8375",ft:8,bump:2.2,opt:[8,.7,.3],size:i}),"floor:terrace":f("paving",{base:"#b9694a",base2:"#9a5236",ft:8,bump:2.4,opt:[8,0,.7],size:i}),"floor:paver":f("paving",{base:"#a39c90",base2:"#8a8378",ft:6,bump:3,opt:[8,1,.85],size:i}),"floor:granite":f("granite",{base:"#6e655c",base2:"#a79c8f",ft:3,size:i,maps:5}),"floor:marble":f("marble",{base:"#f2ece2",base2:"#b9b0a4",ft:8,bump:1.2,opt:[4,1,.1]}),grass:s({...r("lawn",{base:"#8d9c60",base2:"#4d5a38",ft:7,bump:3.4,size:e,maps:3}),roughness:1}),road:s({...r("asphalt",{base:"#6a696a",ft:5,bump:2.2,maps:3}),roughness:.95,normalScale:o(.35)}),paver:s({...r("paving",{base:"#c9beac",base2:"#a99d8a",ft:6,bump:2.6,opt:[4,0,.8]}),roughness:1}),compound:s({color:"#E8E1D4",...h}),trunk:s({color:"#6B4A2F"}),leaf:s({color:"#5E8C4A",roughness:.9,flatShading:!0}),gatepier:s({color:mn[0].trim,...h,roughness:.75}),slat:s({color:"#8a5a36",...d,roughness:.6}),lamp:s({color:"#fff3dd",emissive:"#ffc98a",emissiveIntensity:.3,roughness:.5}),concrete:s({...r("render",{base:"#a9a49c",ft:8,bump:1.6,size:i}),roughness:.88,normalScale:o(.2)}),furniture:s({vertexColors:!0,roughness:.75}),trim:s({color:mn[0].trim,...h,roughness:.8}),accent:s({color:mn[0].trim,...h,roughness:.75}),accentSoft:s({color:"#EADFCF",roughness:.9,side:Se}),column:s({color:"#F6F1E7",...h,roughness:.7}),roofTile:u(AM(),5,{color:"#B4532A",roughness:.78,side:Se}),roofRidge:s({color:"#7A2E17",roughness:.7}),fascia:s({color:"#4E3020",roughness:.6,side:Se}),stone:u(RM(),5,{roughness:.92}),brick:u(CM(),4,{roughness:.9}),laterite:u(PM(),5,{roughness:.95}),wood:u(IM("#8A5A35"),4,{roughness:.55}),acp:s({color:"#3A3F46",roughness:.35,metalness:.45}),jaali:s({color:"#C46A43",alphaMap:LM(),transparent:!1,alphaTest:.5,side:Se,roughness:.85}),shutter:s({color:"#2F5B45",map:DM(),roughness:.6}),glassrail:new Dr({color:"#BFDCE3",roughness:.03,transparent:!0,opacity:.2,side:Se,depthWrite:!1,envMapIntensity:1.5}),capExt:s({color:mn[0].wall,roughness:.92}),capInt:s({color:"#F6F2EA",roughness:.95})};g.int.userData.paint=!0;let p={"floor:kota":()=>f("paving",{base:"#8b9384",base2:"#7b8475",ft:8,bump:1.4,opt:[4,0,.3],size:i}),"floor:oak":()=>f("planks",{base:"#c49a6c",base2:"#93683e",ft:8,bump:1.8}),"floor:oxide":()=>f("marble",{base:"#8e3527",base2:"#6d2419",ft:14,bump:.6,opt:[1,.25,.16],size:i}),"floor:athangudi":()=>s({map:TM(),roughness:.3})};for(let M in p){let E;Object.defineProperty(g,M,{get:()=>E||(E=p[M]())})}for(let M of[g.wood,g.stone])M.emissive.set("#ffb676"),M.emissiveMap=M.map,M.emissiveIntensity=0;let v=M=>s({vertexColors:!0,...M}),y={side:Se};return g.f={wood:v({...d,roughness:.95,normalScale:o(.5),...y}),fabric:v({...m,roughness:.96,normalScale:o(.8),...y}),cloth:v({...m,roughness:.92,normalScale:o(.25),...y}),leather:v({...r("leather",{base:"#ffffff",base2:"#8a6a58",ft:1.6,bump:1.8}),roughness:1,normalScale:o(.6)}),rug:v({...r("rug",{base:"#ffffff",base2:"#94836d",ft:2.6,bump:4,maps:3}),roughness:1}),metal:v({roughness:.28,metalness:.92}),steel:v({roughness:.36,metalness:.75}),dark:v({roughness:.5}),ceramic:v({roughness:.12,...y}),stone:v({...r("marble",{base:"#ffffff",base2:"#cdbda6",ft:5,bump:0,opt:[1,.8,.2],maps:5,size:i}),roughness:1}),granite:v({map:null,...r("granite",{base:"#2b2a2c",base2:"#8b8782",ft:2,maps:5}),roughness:1}),tile:v({...r("paving",{base:"#f1eadd",base2:"#ddd2bf",ft:2,bump:1.6,opt:[8,1,.16]}),roughness:1}),gloss:v({roughness:.32}),matt:v({roughness:.9}),clay:v({roughness:.82,...y}),paint:v({roughness:.25,metalness:.15,envMapIntensity:1.4,...y}),leaf:v({roughness:.5,...y}),screen:v({roughness:.08}),mirror:v({roughness:.03,metalness:1}),glass:new bn({color:"#eef6f6",roughness:.04,transparent:!0,opacity:.22,depthWrite:!1,...y}),pane:new bn({color:"#dff0ee",roughness:.04,transparent:!0,opacity:.16,depthWrite:!1,...y}),art:v({map:NM(),roughness:.8}),drape:Object.assign(v({...m,roughness:.96,normalScale:o(.6),...y}),{userData:{sway:.022}}),sheer:Object.assign(new bn({color:"#fffaf0",map:m.map,roughness:1,transparent:!0,opacity:.5,depthWrite:!1,...y}),{userData:{sway:.05}}),cove:new Gn({vertexColors:!0,blending:Go,transparent:!0,depthWrite:!1,fog:!1,...y}),shade:v({roughness:.9,emissive:"#ffc98a",emissiveIntensity:.25,...y}),glow:v({roughness:.6,emissive:"#ffd7a0",emissiveIntensity:1.2,...y})},g}function Vu(n,t){n.ext.color.set(t.wall);let e=i=>{let s=.3*i.r+.6*i.g+.1*i.b;return i.lerp(new mt(s,s,s),.2).multiplyScalar(.92)};e(n.coping.color.set(t.trim)),n.plinth.color.set(t.plinth),e(n.trim.color.set(t.trim)),e(n.accent.color.set(t.accent||t.trim)),n.gatepier.color.copy(n.accent.color),n.acp.color.set(t.accent||"#3A3F46"),n.accentSoft.color.set(t.wall).offsetHSL(0,0,-.06),t.roofColor&&(n.roofTile.color.set(t.roofColor),n.roofRidge.color.set(t.roofColor).offsetHSL(0,0,-.12)),n.capExt.userData.dark||n.capExt.color.set(t.wall),n.band.color.set(t.wall).offsetHSL(0,.02,-.12)}var _0=new Set(["living","dining","bedroom","master_bedroom","study","passage","pooja","dress"]),v0=new Set(["living","dining","bedroom","master_bedroom","study"]),xs=(n,t)=>`${n.index}|${String(t.name||t.type||"").slice(0,60)}`;function y0(n,t){let e={...n};return v0.has(t)||delete e.feature,_0.has(t)||delete e.floor,e}function UM(n,t){var r;let e=o=>n.items&&n.items.find(a=>a.room===t&&a.k===o),i=e("bed")||e("sofa")||e("tvunit")||e("table")||e("desk");if(i&&i.k!=="table")return(r={0:0,270:1,180:2,90:3}[i.r])!=null?r:0;let s=n.rooms[t];return s.w>=s.d?0:1}function na(n,t,e){let i=t.rooms[e],s=n&&n.all||{},r=n&&n.rooms&&n.rooms[xs(t,i)]||{},o={...s,...r};return!r.feature&&!v0.has(i.type)&&delete o.feature,!r.floor&&!_0.has(i.type)&&delete o.floor,r.feature===""&&delete o.feature,o.feature&&r.side==null&&(o.side=UM(t,e)),o}var FM={wood:"#8a5a38",bed:"#ece5d8",sofa:"#d9d0c1",curtain:"#b79f80",rug:"#d6c4a8",kitchen:"#cbbfa9",wall:"#f3ede1",door:"#c9b99f"},OM="#f4f2ec",BM=new Set(["#5b6b3a","#6b5436"]),kM=new Set(["#7d7a52","#b0683f","#c2a684"]),Ec=new mt,g0=n=>(Ec.set(n),.2126*Ec.r+.7152*Ec.g+.0722*Ec.b),x0=new Map,zM=(n,t)=>{let e=n+t,i=x0.get(e);return i==null&&x0.set(e,i=Math.max(.3,Math.min(1.3,g0(n)/g0(FM[t])))),i};function M0(n,t,e,i){let s=(r,o=n[r])=>o?new mt(o).multiplyScalar(zM(i,r)):null;return e==="drape"?s("curtain"):e==="rug"?s("rug"):e==="wood"?BM.has(i)?null:s("wood"):t==="room"?e==="matt"&&i==="#f3ede1"?s("wall"):null:t==="bed"?(e==="fabric"||e==="cloth")&&i!==OM?i==="#b0683f"&&n.curtain?new mt(n.curtain):s("bed"):null:e==="fabric"||e==="leather"?kM.has(i)?n.curtain&&n.sofa?new mt(n.curtain):null:t==="table"?null:e==="leather"?n.sofa?new mt(n.sofa).lerp(new mt("#7d4a2c"),.6).multiplyScalar(.85):null:s("sofa"):e==="gloss"&&(t==="counter"||t==="uppers")?s("kitchen"):e==="gloss"&&t==="wardrobe"&&n.wood?new mt(n.wall||"#efe6d8").lerp(new mt(n.wood),.22):null}var ea=.5,Ac=(n,t,e,i)=>{let s=new jn(i,t,e,n?wn:kr,n?Sn:Ke);return s.minFilter=s.magFilter=Ee,s.unpackAlignment=1,s.needsUpdate=!0,s},qi={pRoom:{value:Ac(!1,1,1,new Uint8Array([255]))},pCol:{value:Ac(!0,1,1,new Float32Array(4))},pGrid:{value:new xe(1,1,1,1)},pRise:{value:new St(0,10)}};function b0(n){let t=Math.ceil(n.footprint.width/ea)+4,e=Math.ceil(n.footprint.depth/ea)+4,i=n.floors.length,s=new Uint8Array(t*e*i).fill(255),r=0;n.floors.forEach((o,a)=>o.rooms.forEach(l=>{let c=r++;if(!(c>250))for(let h=0;h<e;h++)for(let u=0;u<t;u++){let f=(u-1.5)*ea,d=(h-1.5)*ea,m=(a*e+h)*t+u;(f>=l.x&&f<l.x+l.w&&d>=l.z&&d<l.z+l.d||s[m]===255&&f>l.x-.8&&f<l.x+l.w+.8&&d>l.z-.8&&d<l.z+l.d+.8)&&(s[m]=c)}})),qi.pRoom.value.dispose(),qi.pRoom.value=Ac(!1,t,e*i,s),qi.pGrid.value.set(t,e,i,r),qi.pRise.value.set(n.floors[0].base-.4,n.heights.floor)}function Gu(n,t){let e=qi.pGrid.value.w,i=new Float32Array(e*16),s=new mt,r=0;for(let o of n.floors)o.rooms.forEach((a,l)=>{let c=na(t,o,l);for(let h=0;h<4;h++){let u=c.feature&&c.side===h?c.feature:c.wall;u&&(s.set(u),i.set([s.r,s.g,s.b,1],(r*4+h)*4))}r++});qi.pCol.value.dispose(),qi.pCol.value=Ac(!0,4,e,i)}var Wu={pars:"varying vec3 vPw, vPn;",main:"vPw = vec3(position.x, uv.y, -position.z); vPn = vec3(normal.x, normal.y, -normal.z);"},Xu={pars:"varying vec3 vPw, vPn; uniform sampler2D pRoom, pCol; uniform vec4 pGrid; uniform vec2 pRise;",main:`if (abs(vPn.y) < 0.5) {
      vec2 pq = (vPw.xz + vPn.xz * 0.55) / ${ea.toFixed(1)} + 2.0; float pf = clamp(floor((vPw.y - pRise.x) / pRise.y), 0.0, pGrid.z - 1.0);
      float pr = floor(texture2D(pRoom, vec2(clamp(pq.x, 0.5, pGrid.x - 0.5) / pGrid.x, (clamp(pq.y, 0.5, pGrid.y - 0.5) + pf * pGrid.y) / (pGrid.y * pGrid.z))).r * 255.0 + 0.5);
      if (pr < 254.0) {
        // the wall on the far side faces the road, and so on round
        float ps = vPn.z < -0.5 ? 0.5 : vPn.x < -0.5 ? 1.5 : vPn.z > 0.5 ? 2.5 : 3.5;
        vec4 pc = texture2D(pCol, vec2(ps / 4.0, (pr + 0.5) / pGrid.w));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb / max(diffuse, vec3(0.02)) * pc.rgb, pc.a);
      }
    }`},Tc=new WeakMap;function qu(n,t){let e=new Set;for(let i of n.floors)for(let s of i.floors){Tc.has(s)||Tc.set(s,s[6]);let r=(s[0]+s[3])/2,o=(s[2]+s[5])/2,a=i.rooms.findIndex(h=>r>h.x&&r<h.x+h.w&&o>h.z&&o<h.z+h.d),l=s[6],c=a<0||Tc.get(s)==="floor:paver"?{}:na(t,i,a);s[6]=c.floor?`floor:${c.floor}`:Tc.get(s),s[6]!==l&&e.add(i.index)}return e}var $u=document.currentScript&&(document.currentScript.src.match(/[?&]v=([a-f0-9]+)/)||[])[1],HM={int:[.8,.76,.69],ceil:[.86,.84,.79],rail:[.78,.74,.68],slab:[.76,.73,.68],riser:[.76,.72,.66],tread:[.05,.05,.05],frame:[.05,.06,.07],teak:[.16,.08,.04],steel:[.04,.04,.05],handrail:[.08,.05,.03],grass:[.09,.16,.04],road:[.09,.09,.1],paver:[.4,.36,.3],plinth:[.22,.18,.15],shade:[.75,.71,.64],compound:[.7,.66,.57],"floor:tile":[.62,.55,.45],"floor:marble":[.68,.63,.55],"floor:kitchen":[.55,.49,.4],"floor:wood":[.3,.16,.08],"floor:wet":[.42,.41,.38],"floor:terrace":[.4,.17,.09],"floor:paver":[.35,.32,.28],"floor:granite":[.12,.11,.1],"floor:kota":[.24,.27,.22],"floor:oak":[.48,.31,.17],"floor:oxide":[.26,.04,.03],"floor:athangudi":[.24,.24,.18],stone:[.32,.29,.25],brick:[.33,.1,.05],laterite:[.35,.09,.04],wood:[.24,.12,.06],acp:[.06,.07,.08]},VM=new Set(["glass","glassrail","jaali","contact"]),S0=1,Yu=1.9,GM=2.6,Ne={uniforms:{lmDay:{value:null},lmLamp:{value:null},lmSize:{value:new St(1,1)},uDay:{value:new mt(1,1,1)},uLamp:{value:new mt(0,0,0)},uBaked:{value:0},uSkyE:{value:1},uTime:{value:0},uProbe:{value:0},uRoomE:{value:1},pMin:{value:new O},pMax:{value:new O},pAt:{value:new O}}},Cc=new jn(new Float32Array([1,1,1,1]),1,1,wn,Sn);Cc.needsUpdate=!0;Ne.uniforms.lmDay.value=Ne.uniforms.lmLamp.value=Cc;var WM={map:{v:"attribute vec2 aLm; centroid varying vec2 vLm;",vs:"vLm = aLm;",f:"centroid varying vec2 vLm; uniform sampler2D lmDay, lmLamp; uniform vec2 lmSize;",fs:"vec3 bakedDay = texture2D(lmDay, vLm / lmSize).rgb, bakedLamp = texture2D(lmLamp, vLm / lmSize).rgb;"},point:{v:"attribute vec3 aDay, aLamp; centroid varying vec3 vDay, vLamp;",vs:"vDay = aDay; vLamp = aLamp;",f:"centroid varying vec3 vDay, vLamp;",fs:"vec3 bakedDay = max(vDay, vec3(0.0)), bakedLamp = max(vLamp, vec3(0.0));"}},XM=Yt.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
  if (uProbe > 0.0) {
    vec3 wp = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
    if (all(greaterThan(wp, pMin - 0.5)) && all(lessThan(wp, pMax + 0.5))) {
      vec3 a = (pMax - wp) / reflectVec, b = (pMin - wp) / reflectVec, m = max(a, b); float far = max(0.0, min(min(m.x, m.y), m.z));
      reflectVec = normalize(wp + reflectVec * far - pAt);
    }
  }`),js=[],Zu=new WeakMap,T0=(n,t)=>(Zu.get(n)||{})["baked_"+t];function vs(n,t){let e="baked_"+t,i=Zu.get(n)||{};if(i[e])return i[e];let s=n.clone();s.color=n.color,n.emissive&&(s.emissive=n.emissive);let r=WM[t],o=n.userData.sway||0,a=n.userData.paint;return js.push(s),s.onBeforeCompile=l=>{Object.assign(l.uniforms,Ne.uniforms,a?qi:null),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r.v}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.vs}`),o&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace(r.vs,`${r.vs}
 float sw = sin(uTime * 0.9 + position.x * 0.7 + position.z * 0.9) * 0.6 + sin(uTime * 1.7 + position.y * 0.8 + position.x * 2.1 + position.z * 1.7) * 0.4; transformed += vec3(normal.x, 0.0, normal.z) * sw * ${o.toFixed(3)};`)),a&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Wu.pars}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Wu.main}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${Xu.pars}`).replace("#include <color_fragment>",`#include <color_fragment>
${Xu.main}`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${r.f}
uniform vec3 uDay, uLamp; uniform float uBaked, uSkyE, uProbe, uRoomE; uniform vec3 pMin, pMax, pAt;`).replace("#include <envmap_physical_pars_fragment>",XM).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        ${r.fs}
        vec3 bakedE = bakedDay * uDay + bakedLamp * uLamp;
        irradiance = mix(irradiance, bakedE, uBaked);
        iblIrradiance *= 1.0 - uBaked;
        // what this spot can see of the sky, it can also reflect; indoors that is the lit room
        vec3 openTo = min(bakedE / max(uSkyE, 0.02), vec3(1.15)), lit = 0.35 + 0.65 * min(bakedE / max(uRoomE, 0.02), vec3(1.2));
        radiance *= mix(vec3(1.0), mix(openTo, lit, uProbe), uBaked);`)},s.customProgramCacheKey=()=>e+o+(a?"paint":""),i[e]=s,Zu.set(n,i),s}function A0(n){let t=[],e=(b,S)=>{for(let A of b)VM.has(A[6])||t.push({b:A,dens:typeof S=="function"?S(A[6]):S})};e(n.site.boxes,GM);let i=b=>b==="int"||b==="rail"||b.startsWith("floor:")||b==="ceil"?S0:b.startsWith("f:")?1.5:Yu;for(let b of n.floors){e(b.slab,Yu),e(b.ceil||[],S0),e(b.floors,i),e(b.walls.inside,i),e(b.detail,i),e(b.stairs,i),e(b.furniture,i);for(let S of["front","back","left","right"])e(b.walls[S],i)}e(n.roof.boxes,Yu);let s=t.length,r=new Float32Array(s*9),o=new mt,a=new Map(t.map(({b},S)=>[b,S]));t.forEach(({b},S)=>{r.set([b[0],b[1],-b[5],b[3],b[4],-b[2]],S*9);let A=b[6].startsWith("f:")?(o.set(b[6].slice(2)),[o.r,o.g,o.b]):HM[b[6]]||[.6,.55,.48];r.set(A,S*9+6)});let l=4,c=new Map,h=(b,S)=>b*4096+S;for(let b=0;b<s;b++){let S=b*9;if(!(r[S+3]-r[S]>60))for(let A=Math.floor(r[S]/l);A<=Math.floor(r[S+3]/l);A++)for(let R=Math.floor(r[S+2]/l);R<=Math.floor(r[S+5]/l);R++){let C=h(A+2e3,R+2e3),L=c.get(C);L||c.set(C,L=[]),L.push(b)}}let u=(b,S,A,R)=>{let C=c.get(h(Math.floor(b/l)+2e3,Math.floor(A/l)+2e3));if(C)for(let L of C){let P=L*9;if(L!==R&&b>r[P]&&b<r[P+3]&&S>r[P+1]&&S<r[P+4]&&A>r[P+2]&&A<r[P+5])return!0}return!1},f=[[0,1,2,1],[0,-1,2,1],[1,1,0,2],[1,-1,0,2],[2,1,0,1],[2,-1,0,1]],d=[],m=new Map;for(let b=0;b<s;b++){let S=b*9,A=t[b].dens,R=new Array(6).fill(null);for(let C=0;C<6;C++){let[L,P,U,k]=f[C],z=r[S+3+U]-r[S+U],$=r[S+3+k]-r[S+k];if(z<.02||$<.02)continue;let Z=!1,J=[0,0,0];J[L]=(P>0?r[S+3+L]:r[S+L])+P*.02;for(let it=0;it<25&&!Z;it++)J[U]=r[S+U]+z*(.03+.235*(it%5)),J[k]=r[S+k]+$*(.03+.235*Math.floor(it/5)),Z=!u(J[0],J[1],J[2],b);if(!Z)continue;let rt=it=>it<.6?1:Math.max(2,Math.min(96,Math.ceil(it/A)+1)),dt=rt(z),Rt=rt($),tt={nu:dt,nv:Rt,box:b,face:C,x:0,y:0};d.push(tt),R[C]=tt}m.set(t[b].b,R)}let x=512,g=2,p=0,v=2;for(let b of[...d].sort((S,A)=>A.nv-S.nv))g+b.nu>x&&(g=0,p+=v,v=0),b.x=g,b.y=p,g+=b.nu,v=Math.max(v,b.nv);let y=p+v,M=new Int32Array(d.length*7);d.forEach((b,S)=>M.set([b.x,b.y,b.nu,b.nv,b.box,b.face,0],S*7));let E=new Map,T=[],_=b=>{let S=b.box*9,[A,R,C,L]=f[b.face];return{at:R>0?r[S+3+A]:r[S+A],u0:r[S+C],u1:r[S+3+C],v0:r[S+L],v1:r[S+3+L]}};for(let b of d){b.w=_(b);let S=b.face+":"+Math.round(b.w.at*20),A=E.get(S);A||E.set(S,A=[]),A.push(b)}for(let b of E.values())for(let S of b)for(let A of b)if(!(S===A||S.w.u0>A.w.u1+.06||A.w.u0>S.w.u1+.06||S.w.v0>A.w.v1+.06||A.w.v0>S.w.v1+.06))for(let R=0;R<S.nv;R++)for(let C=0;C<S.nu;C++){let L=C===0||C===S.nu-1,P=R===0||R===S.nv-1;if(!L&&!P)continue;let U=S.w.u0+(S.w.u1-S.w.u0)*(S.nu>1?C/(S.nu-1):.5),k=S.w.v0+(S.w.v1-S.w.v0)*(S.nv>1?R/(S.nv-1):.5);if(U<A.w.u0-.06||U>A.w.u1+.06||k<A.w.v0-.06||k>A.w.v1+.06)continue;let z=A.nu>1?Math.max(0,Math.min(1,(U-A.w.u0)/(A.w.u1-A.w.u0)))*(A.nu-1):0,$=A.nv>1?Math.max(0,Math.min(1,(k-A.w.v0)/(A.w.v1-A.w.v0)))*(A.nv-1):0,Z=Math.min(Math.floor(z),Math.max(0,A.nu-2)),J=Math.min(Math.floor($),Math.max(0,A.nv-2));T.push((S.y+R)*x+S.x+C,(A.y+J)*x+A.x+Z,A.nu>1?1:0,A.nv>1?x:0,z-Z,$-J)}return{index:a,seams:T,boxes:r,charts:M,place:m,W:x,H:y,patches:d.reduce((b,S)=>b+S.nu*S.nv,0)}}var _s=[.3,2.2,5,8.9],Pc=class{constructor(t){this.rooms=[];let e=0,i=[];for(let s of t.floors)for(let r of s.rooms){let a=r.x+.5,l=r.z+.5,c=Math.max(.1,r.w-2*.5),h=Math.max(.1,r.d-2*.5),u=Math.max(2,Math.min(9,Math.round(c/2.6)+1)),f=Math.max(2,Math.min(9,Math.round(h/2.6)+1)),d={F:s,r,x0:a,z0:l,w:c,d:h,nx:u,nz:f,at:e,base:s.base};for(let m=0;m<f;m++)for(let x=0;x<_s.length;x++)for(let g=0;g<u;g++)for(let p=0;p<6;p++)i.push(a+c*g/(u-1),s.base+_s[x],-(l+h*m/(f-1)),p===0?1:p===1?-1:0,p===2?1:p===3?-1:0,p===4?1:p===5?-1:0),e++;d.n=e-d.at,this.rooms.push(d)}this.data=new Float32Array(i),this.meshes=[],this.day=this.lamp=null}add(t,e){this.meshes.push({mesh:t,ranges:e})}room(t,e){let i=this.rooms.findIndex(s=>s.F===t);return this.rooms[i+e]}meter(t){if(!this.day)return null;let e=0,i=0;for(let s=t.at*3;s<(t.at+t.n)*3;s+=3)e+=.21*this.day[s]+.72*this.day[s+1]+.07*this.day[s+2],i+=.21*this.lamp[s]+.72*this.lamp[s+1]+.07*this.lamp[s+2];return[e/t.n,i/t.n]}spread(){for(let t of this.pouring());}spreadSlowly(t){let e=this.pouring();this.job=i=>{let s=performance.now();do if(e.next().done){this.job=null,t&&t();return}while(performance.now()-s<i)}}*pouring(t=this.meshes){if(!this.day)return;let e=[],i=0;for(let{mesh:s,ranges:r}of t){let o=s.geometry.attributes.position,a=s.geometry.attributes.normal,l=s.geometry.attributes.aDay,c=s.geometry.attributes.aLamp,h=new Float32Array(l.array.length),u=new Float32Array(c.array.length);e.push([l,h],[c,u]);for(let f of r){let d=f.room,[m,x,g]=f.off||[0,0,0];for(let p=f.start;p<f.start+f.count;p++){++i&511||(yield);let v=o.getX(p)+m,y=o.getY(p)+x-d.base,M=-(o.getZ(p)+g),E=(v-d.x0)/d.w*(d.nx-1),T=(M-d.z0)/d.d*(d.nz-1);E=Math.max(0,Math.min(d.nx-1.001,E)),T=Math.max(0,Math.min(d.nz-1.001,T));let _=0;for(;_<_s.length-2&&y>_s[_+1];)_++;let b=Math.max(0,Math.min(1,(y-_s[_])/(_s[_+1]-_s[_]))),S=Math.floor(E),A=Math.floor(T),R=E-S,C=T-A,L=a.getX(p),P=a.getY(p),U=a.getZ(p),k=[L>0?0:1,P>0?2:3,U>0?4:5],z=[L*L,P*P,U*U],$=0,Z=0,J=0,rt=0,dt=0,Rt=0;for(let tt=0;tt<8;tt++){let it=(tt&1?R:1-R)*(tt&2?b:1-b)*(tt&4?C:1-C);if(it<1e-4)continue;let lt=d.at+(((A+(tt>>2))*_s.length+_+(tt>>1&1))*d.nx+S+(tt&1))*6;for(let gt=0;gt<3;gt++){let ct=it*z[gt],Dt=(lt+k[gt])*3;ct<1e-4||($+=ct*this.day[Dt],Z+=ct*this.day[Dt+1],J+=ct*this.day[Dt+2],rt+=ct*this.lamp[Dt],dt+=ct*this.lamp[Dt+1],Rt+=ct*this.lamp[Dt+2])}}h[p*3]=$,h[p*3+1]=Z,h[p*3+2]=J,u[p*3]=rt,u[p*3+1]=dt,u[p*3+2]=Rt}}}for(let[s,r]of e)s.array.set(r),s.needsUpdate=!0,yield}},Gr=[],Rc=0,Ju=0;function R0(n){if(n!==Ju){Ju=n;for(let t of Gr)t.postMessage({rest:n})}}var w0=(n,t,e)=>{let i=new jn(n instanceof Uint16Array?n:ju(n),t,e,wn,pn);return i.minFilter=i.magFilter=Oe,i.needsUpdate=!0,i};function C0(n,t,e,i,s=!1){Ne.report=null;let r=++Rc,o=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),a=[],l=performance.now();for(let m of Gr)m.terminate();Gr=[];let c=0,h=m=>{let x=a.filter(Boolean),g=y=>{let M=new Float32Array(x[0][y].length),E=0;for(let T of x){let _=T.pass*T.pass;E+=_;let b=T[y];for(let S=0;S<M.length;S++)M[S]+=b[S]*_}for(let T=0;T<M.length;T++)M[T]/=E;return M},p=Ne.uniforms,v=y=>{let M=n.seams,E=y.slice(),T=new Uint8Array(y.length/4).fill(1);for(let _=0;_<M.length;_+=6){let[b,S,A,R,C,L]=[M[_],M[_+1],M[_+2],M[_+3],M[_+4],M[_+5]];T[b]++;for(let P=0;P<3;P++){let U=k=>y[k*4+P];E[b*4+P]+=(U(S)*(1-C)+U(S+A)*C)*(1-L)+(U(S+R)*(1-C)+U(S+A+R)*C)*L}}for(let _=0;_<T.length;_++)if(T[_]>1)for(let b=0;b<3;b++)E[_*4+b]/=T[_];return E};for(let[y,M]of[[p.lmDay,"day"],[p.lmLamp,"lamps"]]){let E=y.value;y.value=w0(v(g(M)),n.W,n.H),E!==Cc&&E.dispose()}p.lmSize.value.set(n.W,n.H),t.day=g("probeDay"),t.lamp=g("probeLamps"),m&&ZM(f,n,p,t),u(m)},u=(m,x=!1)=>{let g=++c;t.spreadSlowly(()=>{r===Rc&&g===c&&i(m)}),Ne.report={ms:Math.round(performance.now()-l),workers:o,patches:n.patches,done:m,kept:x}},f=YM(n,t,e),d=()=>{try{for(let m=0;m<o;m++){let x=new Worker(`baker.js${$u?`?v=${$u}`:""}`);Gr.push(x),x.onmessage=g=>{let p=g.data;if(p.id!==Rc||p.ms)return;a[m]=p;let v=a.filter(Boolean);if(v.length===o&&v.every(y=>y.done)){h(!0);for(let y of Gr)y.terminate();Gr=[]}else v.length===o&&Math.min(...v.map(y=>y.pass))>(a.shown||1)&&(a.shown=Math.min(...v.map(y=>y.pass)),s||h(!1))},x.postMessage({id:r,rest:Ju,part:m,boxes:n.boxes,charts:n.charts,atlasW:n.W,atlasH:n.H,probes:t.data,...e,rays:Math.round(e.rays/o)})}}catch{}};$M(f).then(m=>{if(r!==Rc)return;if(!m||m.W!==n.W||m.H!==n.H||m.probeDay.length!==t.data.length/2)return d();let x=Ne.uniforms,g=(p,v)=>{let y=p.value;p.value=w0(v,n.W,n.H),y!==Cc&&y.dispose()};g(x.lmDay,m.day),g(x.lmLamp,m.lamp),x.lmSize.value.set(n.W,n.H),t.day=m.probeDay,t.lamp=m.probeLamp,u(!0,!0)})}var qM=6;function YM(n,t,e){let i=2166136261,s=5381,r=o=>{let a=new Uint32Array(o.buffer,o.byteOffset,o.byteLength>>2);for(let l=0;l<a.length;l++)i=Math.imul(i^a[l],16777619),s=Math.imul(s,33)+a[l]|0};return r(n.boxes),r(n.charts),r(t.data),r(e.lamps),r(new Float32Array([...e.sun.dir,e.sun.e,...e.sky.top,...e.sky.horizon,e.rays,e.passes])),`${$u||"dev"}:${(i>>>0).toString(36)}${(s>>>0).toString(36)}`}var P0=()=>new Promise((n,t)=>{try{let e=indexedDB.open("bricks3d-light",1);e.onupgradeneeded=()=>e.result.createObjectStore("light",{keyPath:"name"}),e.onsuccess=()=>n(e.result),e.onerror=e.onblocked=()=>t(new Error("shut"))}catch(e){t(e)}}),ju=n=>{let t=new Uint16Array(n.length);for(let e=0;e<n.length;e++)t[e]=Pr.toHalfFloat(Math.min(n[e],6e4));return t},E0=n=>{let t=new Float32Array(n.length);for(let e=0;e<n.length;e++)t[e]=Pr.fromHalfFloat(n[e]);return t};async function $M(n){try{let t=await Promise.race([P0(),new Promise((i,s)=>setTimeout(()=>s(new Error("slow")),1200))]),e=await new Promise((i,s)=>{let r=t.transaction("light").objectStore("light").get(n);r.onsuccess=()=>i(r.result),r.onerror=()=>s(r.error)});return t.close(),e?{W:e.W,H:e.H,day:e.day,lamp:e.lamp,probeDay:E0(e.probeDay),probeLamp:E0(e.probeLamp)}:null}catch{return null}}async function ZM(n,t,e,i){try{let s={name:n,at:Date.now(),W:t.W,H:t.H,day:e.lmDay.value.image.data.slice(),lamp:e.lmLamp.value.image.data.slice(),probeDay:ju(i.day),probeLamp:ju(i.lamp)},r=await P0(),o=r.transaction("light","readwrite").objectStore("light");o.put(s),o.getAll().onsuccess=a=>{for(let l of a.target.result.sort((c,h)=>h.at-c.at).slice(qM))o.delete(l.name)},o.transaction.oncomplete=()=>r.close()}catch{}}var I0=n=>new Float32Array(n.floors.flatMap(t=>(t.ceil||[]).filter(e=>!e[7]).flatMap(e=>[e[0],t.base-.1,-e[5],e[3],e[4]+.05,-e[2]])));var ys=new mt;function ot(n,t,e,i=.03,s=1,r=0){i=Math.min(i,n/2-.001,t/2-.001,e/2-.001);let o=h=>{let u=h/2,f=[];for(let d=0;d<=s;d++)f.push(-u+i*d/s);for(let d=1;d<=r;d++)f.push(-u+i+(h-2*i)*d/(r+1));for(let d=s;d>=0;d--)f.push(u-i*d/s);return f},a=[n,t,e],l=a.map(o),c={pos:[],nor:[],uv:[],idx:[]};for(let h=0;h<6;h++){let u=h>>1,f=h&1?-1:1,d=u===0?2:0,m=u===1?2:1,x=l[d],g=l[m],p=c.pos.length/3,v=a[d]>a[m];for(let E of g)for(let T of x){let _=[0,0,0];_[u]=f*a[u]/2,_[d]=T,_[m]=E;let b=_.map((R,C)=>Math.max(-a[C]/2+i,Math.min(a[C]/2-i,R))),S=_.map((R,C)=>R-b[C]),A=Math.hypot(...S)||1;for(let R=0;R<3;R++)c.pos.push(b[R]+S[R]/A*i),c.nor.push(S[R]/A);v?c.uv.push(E,T):c.uv.push(T,E)}let y=(u===0||u===1?-1:1)*f<0,M=x.length;for(let E=0;E<g.length-1;E++)for(let T=0;T<M-1;T++){let _=p+E*M+T,b=_+1,S=_+M,A=S+1;y?c.idx.push(_,S,b,b,S,A):c.idx.push(_,b,S,b,A,S)}}return c}function Tn(n,t){for(let e=0;e<n.pos.length;e+=3){let i=t(n.pos[e],n.pos[e+1],n.pos[e+2]);n.pos[e]=i[0],n.pos[e+1]=i[1],n.pos[e+2]=i[2]}return Ms(n)}function Ms(n){let t=new Map,e=s=>`${Math.round(n.pos[s*3]*400)},${Math.round(n.pos[s*3+1]*400)},${Math.round(n.pos[s*3+2]*400)}`,i=[];for(let s=0;s<n.pos.length/3;s++)i.push(e(s)),t.has(i[s])||t.set(i[s],[0,0,0]);for(let s=0;s<n.idx.length;s+=3){let[r,o,a]=[n.idx[s],n.idx[s+1],n.idx[s+2]],l=(g,p)=>n.pos[g*3+p],c=l(o,0)-l(r,0),h=l(o,1)-l(r,1),u=l(o,2)-l(r,2),f=l(a,0)-l(r,0),d=l(a,1)-l(r,1),m=l(a,2)-l(r,2),x=[h*m-u*d,u*f-c*m,c*d-h*f];for(let g of[r,o,a]){let p=t.get(i[g]);p[0]+=x[0],p[1]+=x[1],p[2]+=x[2]}}for(let s=0;s<i.length;s++){let r=t.get(i[s]),o=Math.hypot(...r)||1;n.nor[s*3]=r[0]/o,n.nor[s*3+1]=r[1]/o,n.nor[s*3+2]=r[2]/o}return n}function bs(n,t,e,{r:i=.16,puff:s=.12,seed:r=1}={}){let o=n/2,a=e/2;return Tn(ot(n,t,e,i,2,3),(l,c,h)=>{let u=(1-(l/o)**2)*(1-(h/a)**2),f=Math.sin(l*2.3+r*5.1)*Math.cos(h*2.9+r*3.7);return[l*(1+.012*f),c+Math.sign(c)*s*Math.max(0,u)+.02*f*(c>0?1:0),h]})}function Yi(n,t,e,i=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o of[1,-1]){let a=r.pos.length/3;for(let l=0;l<9;l++)for(let c=0;c<9;c++){let h=c/8*2-1,u=l/8*2-1,f=Math.pow(Math.max(0,(1-h**4)*(1-u**4)),.55),d=1-.09*(1-Math.abs(h*u)),m=.05*Math.sin(h*7+i*9)*Math.cos(u*5+i)*f;r.pos.push(h*n/2*(Math.abs(u)>.99?d:1-.09*(1-Math.abs(u))*(Math.abs(h)>.99?1:0)),u*t/2*(Math.abs(h)>.99?1:d+.09*(1-Math.abs(u))),o*(e/2)*(f+m)),r.nor.push(0,0,o),r.uv.push(h*n/2,u*t/2)}for(let l=0;l<8;l++)for(let c=0;c<8;c++){let h=a+l*9+c,u=h+1,f=h+9,d=f+1;o>0?r.idx.push(h,u,f,u,d,f):r.idx.push(h,f,u,u,f,d)}}return Ms(r)}function Nt(n,t=20,e=1,i=1){let s={pos:[],nor:[],uv:[],idx:[]},r=[];for(let a=0;a<n.length-1;a++){let l=n[a+1][0]-n[a][0],c=n[a+1][1]-n[a][1],h=Math.hypot(l,c)||1;r.push([c/h,-l/h])}let o=0;for(let a=0;a<n.length-1;a++){let l=s.pos.length/3,c=(u,f)=>u&&f&&u[0]*f[0]+u[1]*f[1]>.72?[u[0]+f[0],u[1]+f[1]]:f||u,h=Math.hypot(n[a+1][0]-n[a][0],n[a+1][1]-n[a][1]);for(let u of[0,1]){let[f,d]=n[a+u],m=c(u?r[a+1]:r[a-1],r[a]),x=u&&r[a+1]&&r[a][0]*r[a+1][0]+r[a][1]*r[a+1][1]<=.72?r[a]:m;for(let g=0;g<=t;g++){let p=g/t*Math.PI*2,v=Math.cos(p),y=Math.sin(p);s.pos.push(f*v*e,d,f*y*i);let M=Math.hypot(x[0]*v/e,x[1],x[0]*y/i)||1;s.nor.push(x[0]*v/e/M,x[1]/M,x[0]*y/i/M),s.uv.push(g/t*Math.max(.6,f*6.28),o+u*h)}}o+=h;for(let u=0;u<t;u++){let f=l+u,d=f+1,m=f+t+1,x=m+1;s.idx.push(f,m,d,d,m,x)}}return s}function ee(n,t,e,i=e,s=10){let r=new O(...n),o=new O(...t),a=r.distanceTo(o),l=Nt([[0,0],[e,0],[i,a],[0,a]],s),c=new Be().setFromUnitVectors(new O(0,1,0),o.clone().sub(r).normalize()),h=new O;for(let u=0;u<l.pos.length;u+=3)h.fromArray(l.pos,u).applyQuaternion(c).add(r).toArray(l.pos,u),h.fromArray(l.nor,u).applyQuaternion(c).toArray(l.nor,u);return l}function Ri(n,t,e,i=1,s=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)r.pos.push(...n(a/t,o/e)),r.nor.push(0,1,0),r.uv.push(a/t*i,o/e*s);for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*(t+1)+a,c=l+1,h=l+t+1,u=h+1;r.idx.push(l,c,h,c,u,h)}return Ms(r)}var Yn=class{constructor(){this.slots=new Map,this.m=new qt,this.room=null,this.tag=null,this.item=-1,this.tint=null}at(t,e,i,s=0,r=!1){return this.m.makeRotationY(s*Math.PI/180).setPosition(t,e,i),r&&this.m.multiply(new qt().makeScale(-1,1,1)),this.flip=r,this}in(t){return this.room=t,this}add(t,e,i,s=0,r=0,o=0,a=0,l=0,c=0){let h=this.slots.get(t);h||this.slots.set(t,h={pos:[],nor:[],uv:[],col:[],idx:[],ranges:[],parts:[]});let u=Math.PI/180,f=new qt().makeRotationFromEuler(new yn(a*u,l*u,c*u,"YXZ")).setPosition(s,r,o).premultiply(this.m),d=new Xt().setFromMatrix4(f),m=h.pos.length/3,x=i.pos.length/3,g=new O,p=this.tint&&this.tint(this.room,this.tag,t,e);p?ys.copy(p):ys.set(e),i.col||h.parts.push({start:m,count:x,hex:e,tag:this.tag,item:this.item,room:this.room});let v=i.raw?0:m*.37%7,y=i.raw?0:m*.73%5;for(let E=0;E<x;E++)g.fromArray(i.pos,E*3).applyMatrix4(f),h.pos.push(g.x,g.y,g.z),g.fromArray(i.nor,E*3).applyMatrix3(d).normalize(),h.nor.push(g.x,g.y,g.z),h.uv.push(i.uv[E*2]+v,i.uv[E*2+1]+y),i.col?h.col.push(ys.r*i.col[E],ys.g*i.col[E],ys.b*i.col[E]):h.col.push(ys.r,ys.g,ys.b);for(let E=0;E<i.idx.length;E+=3)this.flip?h.idx.push(m+i.idx[E],m+i.idx[E+2],m+i.idx[E+1]):h.idx.push(m+i.idx[E],m+i.idx[E+1],m+i.idx[E+2]);let M=h.ranges[h.ranges.length-1];return M&&M.room===this.room?M.count+=x:h.ranges.push({start:m,count:x,room:this.room}),this}meshes(t=!0,e=!1){let i=[];for(let[s,r]of this.slots){let o=null;if(e){let h=new Map,u=f=>{let d=0,m=r.ranges.length-1;for(;d<m;){let x=d+m+1>>1;r.ranges[x].start<=f?d=x:m=x-1}return r.ranges[d].room};for(let f=0;f<r.idx.length;f+=3){let d=u(r.idx[f]),m=h.get(d);m||h.set(d,m=[]),m.push(r.idx[f],r.idx[f+1],r.idx[f+2])}r.idx=[],o=[];for(let[f,d]of h){o.push({room:f,start:r.idx.length,count:d.length});for(let m of d)r.idx.push(m)}}let a=new _e,l=r.pos.length/3;a.setAttribute("position",new Ht(r.pos,3)),a.setAttribute("normal",new Ht(r.nor,3)),a.setAttribute("uv",new Ht(r.uv,2)),a.setAttribute("color",new Ht(r.col,3)),t&&(a.setAttribute("aDay",new Ht(new Float32Array(l*3).fill(.5),3)),a.setAttribute("aLamp",new Ht(new Float32Array(l*3),3))),a.setIndex(l>65535?new Bs(r.idx,1):new Os(r.idx,1)),a.computeBoundingSphere();let c=o&&o.map(({room:h,start:u,count:f})=>{let d=new _e,m=new Fn,x=new O;for(let g in a.attributes)d.setAttribute(g,a.attributes[g]);d.setIndex(a.index),d.setDrawRange(u,f);for(let g=u;g<u+f;g++)m.expandByPoint(x.fromArray(r.pos,r.idx[g]*3));return d.boundingBox=m,d.boundingSphere=m.getBoundingSphere(new fi),{room:h,geometry:d}});i.push({slot:s,geometry:a,ranges:r.ranges,rooms:c,parts:r.parts})}return i}};Yn.prototype.at2=function(n,t,e,i){let s=this.m.clone();this.m.multiply(new qt().makeTranslation(n,t,e)),i(),this.m.copy(s)};Yn.prototype.addRaw=function(n,t,e){return e.raw=!0,this.add(n,t,e)};var L0=["#e9e9e5","#8f2f1d","#b4b8bb","#3a3f46","#e9e9e5","#2d4a68"],U0=n=>Fo.triangulateShape(n.map(([t,e])=>new St(t,e)),[]),Wr=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function D0(n,t,e,i,s=6){let r=n.length,o={pos:[],nor:[],uv:[],idx:[]},a=0;for(let m=0;m<r;m++){let x=n[m],g=n[(m+1)%r];a+=x[0]*g[1]-g[0]*x[1]}let l=a>0?1:-1,c=n.map((m,x)=>{let g=n[(x+r-1)%r],p=n[(x+1)%r],v=[m[1]-g[1],g[0]-m[0]],y=[p[1]-m[1],m[0]-p[0]],M=Math.hypot(...v)||1,E=Math.hypot(...y)||1,T=[v[0]/M+y[0]/E,v[1]/M+y[1]/E],_=Math.hypot(...T)||1;return[l*T[0]/_,l*T[1]/_]}),h=[];for(let m=0;m<=3;m++){let x=m/3*(Math.PI/2);h.push([-t+e-e*Math.cos(x),e-e*Math.sin(x)])}for(let m=1;m<s;m++)h.push([-t+e+2*(t-e)*m/s,0]);for(let m=3;m>=0;m--){let x=m/3*(Math.PI/2);h.push([t-e+e*Math.cos(x),e-e*Math.sin(x)])}for(let[m,x]of h)for(let g=0;g<r;g++){let p=i(m,n[g][1]-c[g][1]*x,n[g][0]-c[g][0]*x);o.pos.push(...p),o.nor.push(0,1,0),o.uv.push(p[2],p[1])}for(let m=0;m<h.length-1;m++)for(let x=0;x<r;x++){let g=m*r+x,p=m*r+(x+1)%r,v=g+r,y=p+r;o.idx.push(g,p,v,p,y,v)}let u=(h.length-1)*r;for(let[m,x,g]of U0(n))o.idx.push(m,g,x,u+m,u+x,u+g);let f=0,d=m=>[o.pos[m*3],o.pos[m*3+1],o.pos[m*3+2]];for(let m=0;m<o.idx.length;m+=3){let[x,g,p]=[d(o.idx[m]),d(o.idx[m+1]),d(o.idx[m+2])];f+=x[0]*(g[1]*p[2]-g[2]*p[1])-x[1]*(g[0]*p[2]-g[2]*p[0])+x[2]*(g[0]*p[1]-g[1]*p[0])}if(f<0)for(let m=0;m<o.idx.length;m+=3)[o.idx[m+1],o.idx[m+2]]=[o.idx[m+2],o.idx[m+1]];return Ms(o)}function N0(n,t,e){let i={pos:[],nor:[],uv:[],idx:[]};for(let[r,o]of n)i.pos.push(e*t(o,r),o,r),i.nor.push(e,0,0),i.uv.push(r,o);let s=0;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length];s+=o[0]*a[1]-a[0]*o[1]}for(let[r,o,a]of U0(n))e*s>0?i.idx.push(r,a,o):i.idx.push(r,o,a);return Ms(i)}function F0(n,{w:t,d:e,x:i=0,z:s=0}){let r=e/2,o=t/2-.05,a=L0[Math.abs(Math.round(i*7+s*13+e*31))%L0.length],l=1,c=1.2,h=[.65*r,-.62*r],u=S=>1-.13*Wr(.62,1,Math.abs(S)),f=(S,A)=>Math.sign(A)*.55*Wr(.55,1,Math.abs(A))*Math.min(1.2,Math.abs(S/o))**3,d=S=>1-.045*Math.abs((S-2.2)/1.4)**2,m=(S,A,R)=>{let C=R/r;return[S*u(C)*d(A),A+.07*(1-(S/o)**2)*Wr(2.4,3,A),R-f(S,C)]},x=S=>{let A=[],R=Math.asin((.74-l)/c);for(let C=0;C<=14;C++){let L=Math.PI-R-(Math.PI-2*R)*C/14;A.push([S+c*Math.cos(L),l+c*Math.sin(L)])}return A},g=[[.965*r,.78],[.99*r,1.05],[r,1.45],[.995*r,1.85],[.975*r,2.15],[.935*r,2.42],[.88*r,2.6],[.76*r,2.8],[.62*r,2.97],[.47*r,3.12],[.3*r,3.18],[0,3.24],[-.3*r,3.3],[-.6*r,3.36],[-.86*r,3.36],[-.945*r,3.24],[-.965*r,2.9],[-.972*r,2.4],[-.985*r,2.1],[-r,1.8],[-.995*r,1.3],[-.97*r,.82],...x(h[1]),...x(h[0])];n.add("paint",a,D0(g,o,.2,m));let p=S=>.93-.235*Wr(3,5.1,S)*1.15,v=[[.5*r,3],[.43*r,3.3],[.3*r,3.92],[.2*r,4.4],[.13*r,4.66],[.03*r,4.82],[-.14*r,4.9],[-.36*r,4.87],[-.56*r,4.76],[-.655*r,4.64],[-.72*r,4.4],[-.82*r,3.86],[-.9*r,3.36],[-.91*r,3]],y=(S,A,R)=>[S*p(A),A+.05*(1-(S/o)**2)*Wr(4.4,4.8,A),R-.22*Math.sign(R)*Math.min(1,Math.abs(S/o))**2.4*Wr(.2,.6,Math.abs(R/r))];n.add("paint",a,D0(v,o,.16,y));let M="#171c21",E=S=>o*p(S)+.012;for(let S of[-1,1])n.add("screen",M,N0([[.375*r,3.36],[.18*r,4.3],[.11*r,4.5],[.02*r,4.6],[-.15*r,4.64],[-.15*r,3.4]],E,S)),n.add("screen",M,N0([[-.19*r,3.41],[-.19*r,4.64],[-.38*r,4.6],[-.52*r,4.48],[-.62*r,4.1],[-.66*r,3.72],[-.6*r,3.46]],E,S));let T=(S,A,R)=>Ri((C,L)=>{let P=S[1]+(A[1]-S[1])*L,U=S[0]+(A[0]-S[0])*L,k=C*2-1,z=o*p(P)-.24-.1*L,$=y(k*z/p(P),P,U);return[$[0],$[1]+.03,$[2]+R*.045]},10,6),_=T([.445*r,3.24],[.14*r,4.62],1),b=T([-.885*r,3.5],[-.69*r,4.52],-1);for(let S=0;S<b.idx.length;S+=3)[b.idx[S+1],b.idx[S+2]]=[b.idx[S+2],b.idx[S+1]];Ms(b);for(let S of[_,b]){let A=S.idx.length,R=0;for(let C=1;C<S.nor.length;C+=3)R+=S.nor[C];if(R<0){for(let C=0;C<A;C+=3)[S.idx[C+1],S.idx[C+2]]=[S.idx[C+2],S.idx[C+1]];Ms(S)}n.add("screen",M,S)}n.add("dark","#0d0d0e",ot(2*o-1.5,1.5,1.84*r,.1),0,1.45,0);for(let S of[-1,1])for(let A of h){let R=S*(o-.47),C=S*-90;n.add("dark","#17181a",Nt([[.64,-.3],[.94,-.3],[l,-.2],[l,.2],[.94,.3],[.64,.3]],26),R,l,A,0,0,90),n.add("dark","#101112",Nt([[.66,.05],[0,.05]],20),R,l,A,0,0,C),n.add("paint","#aeb3b8",Nt([[.67,.2],[.67,.29],[.62,.27],[.56,.12]],26),R,l,A,0,0,C),n.add("paint","#aeb3b8",Nt([[.17,.12],[.13,.24],[0,.24]],14),R,l,A,0,0,C);for(let L=0;L<5;L++){let P=L/5*Math.PI*2+.3,U=R+S*.18;n.add("paint","#aeb3b8",ee([U,l+Math.sin(P)*.1,A+Math.cos(P)*.1],[U+S*.03,l+Math.sin(P)*.62,A+Math.cos(P)*.62],.085,.07,6))}}for(let S of[-1,1]){let A=(R,C)=>S*(o*u(C/r)*d(R)+.016);for(let R of[.33,-.17])for(let C=0;C<5;C++){let L=.95+C*.44,P=L+.44;n.add("dark","#1a1b1c",ee([A(L,R*r),L,R*r],[A(P,R*r),P,R*r],.014,.014,4))}for(let R of[-.09,-.46])n.add("paint",a,ot(.07,.09,.42,.03),A(2.82,R*r)+S*.02,2.82,R*r);n.add("dark","#17181a",ot(.1,.2,.62*r,.04),S*(o-.06),.8,.015*r),n.add("dark","#17181a",ee([S*(o-.3),3.3,.36*r],[S*(o+.12),3.42,.35*r],.05,.05,6)),n.add("paint",a,ot(.42,.34,.24,.1,2),S*(o+.2),3.5,.35*r,0,S*8),n.add("dark","#22262a",ot(1.3,.34,.5,.1,2),S*(o-.98),2.16,r-.52,-16,S*24,S*5),n.add("ceramic","#eef2f4",ot(1.12,.21,.5,.07,2),S*(o-.98),2.16,r-.495,-16,S*24,S*5),n.add("paint","#8d1713",ot(.62,.86,.34,.1,2),S*(o-.68),2.74,-.966*r+.24,0,S*-18),n.add("dark","#17181a",ot(.5,.22,.2,.06),S*(o-1.05),1.18,r-.36,0,S*18)}n.add("dark","#121314",ot(2.4,.24,.16,.06),0,2.1,.985*r-.05),n.add("paint","#c4c8cb",ot(2.3,.045,.05,.015),0,2.1,.985*r+.03),n.add("dark","#121314",ot(2.7,.46,.2,.08),0,1.14,r-.09),n.add("dark","#17181a",ot(3.4,.5,.2,.08),0,1.1,-r+.1);for(let[S,A,R]of[[1.62,r+.02,1],[2.32,-.98*r-.02,-1]]){n.add("ceramic","#f4f4ef",ot(1.62,.36,.05,.02),0,S,A);for(let C=0;C<9;C++)C!==2&&C!==5&&n.add("dark","#1b1c1d",ot(.085,.18,.02,.005),-.62+C*.155,S,A+R*.03)}}var O0=["#8f2f1d","#e9e9e5","#2d4a68","#3a3f46"];function B0(n,{d:t,x:e=0,z:i=0}){let s=t/2,r=.72,o=O0[Math.abs(Math.round(e*5+i*11))%O0.length],a="#17181a",l="#aeb3b8";for(let c of[s-r,-s+r+.25])n.add("dark",a,Nt([[.42,-.15],[.64,-.15],[r,-.07],[r,.07],[.64,.15],[.42,.15]],24),0,r,c,0,0,90),n.add("paint",l,Nt([[.44,-.08],[.44,.08],[0,.1]],18),0,r,c,0,0,90),n.add("paint",l,Nt([[.44,-.08],[.44,.08],[0,.1]],18),0,r,c,0,0,-90);n.add("paint",o,ot(.46,.3,1.25,.14,3),0,1.5,s-r+.02,6),n.add("dark",a,ee([0,r,s-r],[0,2.6,s-1.25],.09,.09,8)),n.add("paint",o,ot(1.25,1.75,.2,.1,3),0,1.95,s-1.2,-14),n.add("paint",o,ot(.75,.5,.55,.16,3),0,3,s-1.38,-14),n.add("ceramic","#eef2f4",ot(.42,.26,.1,.05,2),0,3.02,s-1.08,-14);for(let c of[-1,1])n.add("dark",a,ee([c*.25,3.15,s-1.45],[c*1.02,3.22,s-1.66],.055,.075,8)),n.add("dark",a,ee([c*.62,3.2,s-1.5],[c*.8,3.72,s-1.45],.025,.025,6)),n.add("dark",a,ot(.34,.24,.06,.03,2),c*.84,3.78,s-1.45);n.add("dark",a,ot(.95,.16,1.5,.05),0,1.02,.42),n.add("paint",o,ot(1.02,1.05,2.5,.3,4),0,1.72,-s+1.62,5),n.add("dark",a,ot(.86,.3,2.35,.14,4),0,2.4,-s+1.72,3),n.add("paint",l,ee([-.36,2.5,-s+.42],[.36,2.5,-s+.42],.05,.05,8)),n.add("paint","#8d1713",ot(.5,.22,.1,.05,2),0,1.98,-s+.36),n.add("ceramic","#f4f4ef",ot(.62,.32,.04,.015),0,1.42,-s+.3),n.add("dark",a,ee([.4,.85,-.2],[.62,.03,-.35],.045,.045,6)),n.add("dark",a,ee([-.4,.85,-.2],[-.62,.03,-.35],.045,.045,6)),n.add("dark","#22262a",ee([.48,.8,.1],[.5,.95,-s+.5],.09,.13,10))}var Ce="#8a5a38",Ze="#b98a5c",Ic="#4a2f20",ia="#d9d0c1",Qu="#ece5d8",k0="#a5532c",Kn="#b08a4c",Qs="#1d1c1b",JM="#c2a684",Ku="#bb8a68",Lc="#b0683f",z0="#7d7a52",Ks="#f4f2ec",tf=(n,t,e,i,s=.075,r=.12,o=Ce)=>n.add("wood",o,ee([t+Math.sign(t)*r,0,e+Math.sign(e)*r],[t,i,e],s*.62,s,8)),H0=(n,t,e,i)=>Ri((s,r)=>{let o=r*n,a=t*Math.sin(Math.PI*Math.min(1,r*.94+.06))**.75*(s-.5);return[a,e*r-i*r*r+Math.abs(a)*.32,o*(1-.18*r)]},2,6);function Nc(n,t,e,i,s=1,r=0){for(let o=0;o<i;o++){let a=(o+.5)/i,l=o*137.5+s*40,c=1-a*.75,h=e*(.75+.45*((o*7+s)%5)/5),u=r+(t-r)*(.45+.4*c),f=["#5f7d45","#4e6f3c","#6d8a4e","#587a48"][o%4],d=l*Math.PI/180,m=.1+.1*a;n.add("wood","#5b6b3a",ee([0,r,0],[Math.sin(d)*m,u*.72,Math.cos(d)*m],.03,.018,5)),n.add("leaf",f,H0(h,h*.34,(t-u)*1.5+.5,.35+a*1.3),Math.sin(d)*m,u*.72,Math.cos(d)*m,-26*c,l,0)}}function ef(n,t,e,i,s,r=.5,o=0,a=0){for(let l=0;l<i;l++){let c=l*2.4+s,h=.4+.6*((l*5+s)%7)/7,u=Math.cos(c)*r*h,f=Math.sin(c)*r*h;n.add("wood","#6b5436",ee([o,t,a],[o+u,t+e*(.7+.3*h),a+f],.016,.008,4));for(let d=0;d<5;d++){let m=.45+d*.13;n.add("leaf",["#7f8f55","#94a062","#6c7f47"][d%3],H0(.24,.1,.08,.1),o+u*m,t+e*(.7+.3*h)*m,a+f*m,-20,c*57+d*97,0)}}}var jM=(n,t)=>Nt([[0,0],[n*.72,0],[n*.9,t*.3],[n,t*.82],[n*.98,t],[n*.86,t],[n*.82,t*.88],[0,t*.88]],24),Xr=(n,t)=>Nt([[0,0],[n*.6,0],[n,t*.35],[n*.85,t*.62],[n*.34,t*.82],[n*.42,t],[n*.3,t],[n*.26,t*.8]],22);function Dc(n,t,e,i,s=1){n.add("clay","#8d8172",Nt([[0,0],[.24*s,0],[.33*s,.22*s],[.3*s,.6*s],[.1*s,.86*s],[.05*s,1*s]],20),t,e,i),n.add("shade","#fff1d8",Nt([[.5*s,.95*s],[.38*s,1.75*s]],24),t,e,i)}var nf=(n,t,e,i,s,r=0)=>{let o=e;for(let a=0;a<s;a++){let l=.09+.03*((a+r)%3);n.add("matt",["#e6ddcd","#5a4436","#a3603a","#6f7862"][(a+r)%4],ot(.85-a*.06,l,.62-a*.04,.015),t,o+l/2,i,0,a*9-6,0),o+=l}};function $i(n,t,e,i,s,r,o,a="wood",l=!0){let c=t/r;for(let h=0;h<r;h++){let u=-t/2+c*(h+.5);if(n.add(a,o,ot(c-.025,e-.03,.07,.012),u,s+e/2,i),l){let f=r===1?1:h%2?-1:1;e>t/r?n.add("metal",Kn,ot(.035,Math.min(1,e*.35),.05,.012),u+f*(c/2-.13),s+e*.52,i+.07):n.add("metal",Kn,ot(Math.min(.7,c*.4),.035,.05,.012),u,s+e-.16,i+.07)}}}var sf={bed(n,t){let{w:e,d:i}=t,s=-i/2;n.add("wood",Ce,ot(e+.1,.55,i-.25,.05),0,.62,.1);for(let u of[-1,1])for(let f of[-1,1])n.add("wood",Ic,ot(.2,.36,.2,.02),u*(e/2-.3),.18,f*(i/2-.5));let r=Math.round(e/.72),o=(e+.3)/r;for(let u=0;u<r;u++)n.add("fabric","#b9a88f",bs(o,3,.24,{r:.09,puff:.03,seed:u}),-(e+.3)/2+o*(u+.5),2.15,s+.16);n.add("cloth",Ks,ot(e-.06,.72,i-.45,.17,3),0,1.24,.18);let a=i*.64,l=i/2-a/2+.03;n.add("cloth",Qu,Tn(ot(e+.22,.62,a,.15,2,9),(u,f,d)=>{let m=Math.abs(u)/(e/2+.11);return[u+.02*Math.sin(d*5+u),f+(f>0?.035*Math.sin(u*3.1+d*1.7)*Math.cos(d*2.6-u)+.04*(1-m*m):-.05*Math.sin(d*4+1)),d+.02*Math.sin(u*4)]}),0,1.37,l),n.add("cloth",Ks,Tn(ot(e+.24,.16,.85,.07,2,6),(u,f,d)=>[u,f+.02*Math.sin(u*4+d*3),d]),0,1.71,l-a/2+.36),n.add("fabric","#b08d6b",Tn(ot(e+.3,.68,1.5,.1,2,7),(u,f,d)=>[u,f+(f>0?.03*Math.sin(u*5+d*2):0),d+.05*Math.sin(u*2.2)]),0,1.47,i/2-1.15);let c=Math.min(2.4,e/2-.15),h=e>4.2?[-1,1]:[0];for(let u of h)n.add("cloth",Ks,Yi(c,1.5,.62,u+2),u*(e/4),2.18,s+.7,-28),n.add("cloth","#e3d6c2",Yi(c*.86,1.25,.55,u+4),u*(e/4),2.08,s+1.12,-40);n.add("fabric",Lc,Yi(1.35,.95,.42,9),.1,1.98,s+1.55,-48,4)},sofa(n,t){let{w:e,d:i}=t,s=e>5.6?3:2,r=.55,o=e-2*r,a=o/s;for(let h of[-1,1])for(let u of[-1,1])tf(n,h*(e/2-.35),u*(i/2-.35),.42,.08,.04,Ze);n.add("fabric",ia,ot(e-.06,.5,i-.14,.07,2),0,.66,0);for(let h of[-1,1])n.add("fabric",ia,Tn(ot(r,1.62,i-.02,.16,3,3),(u,f,d)=>[u+(f>0?.03*Math.cos(d*1.6)*Math.sign(u):0),f,d]),h*(e/2-r/2),1.25,0);n.add("fabric",ia,ot(o+.1,1.95,.5,.16,3),0,1.42,-i/2+.27);for(let h=0;h<s;h++){let u=-o/2+a*(h+.5);n.add("fabric",ia,bs(a-.02,.52,i-.72,{r:.13,puff:.09,seed:h+1}),u,1.15,.3),n.add("fabric",ia,bs(a-.04,.58,1.45,{r:.17,puff:.13,seed:h+5}),u,2.02,-i/2+.83,78)}n.add("fabric",z0,Yi(1.45,1.4,.5,3),-o/2+.72,2.02,-i/2+1.3,-20,14),n.add("fabric",JM,Yi(1.25,1.2,.45,5),-o/2+1.5,1.92,-i/2+1.52,-26,-8,6),n.add("fabric",Lc,Yi(1.4,1.35,.5,7),o/2-.72,2,-i/2+1.32,-20,-14);let l=-(e/2-r/2),c=1.25;n.add("fabric",Lc,Ri((h,u)=>{let f=u*3.1-1.05,d=r/2+.06,m=f<0?2.1+f:f<2*d?2.1+.03:2.1-(f-2*d),x=f<0?d:f<2*d?d-f:-d-.02;return[l+x+.02*Math.sin(h*14),m+.01*Math.sin(h*9+u*4),(h-.5)*c+.55+.05*Math.sin(u*5)]},10,14,c,3))},armchair(n,t){let{w:e,d:i}=t,s=e/2-.12,r=i/2-.2,o=-i/2+.25;for(let a of[-1,1])n.add("wood",Ze,ee([a*s,0,r+.12],[a*s,1.95,r-.12],.055,.08,8)),n.add("wood",Ze,ee([a*s,0,o-.2],[a*s,1.86,o+.25],.055,.08,8)),n.add("wood",Ze,Tn(ot(.24,.11,i-.25,.05,2,4),(l,c,h)=>[l*(1+.18*h),c+.06*h,h]),a*s,1.95,0),n.add("wood",Ze,ot(.1,.2,i-.7,.03),a*s,1,0,6);for(let a of[r-.05,o+.12])n.add("wood",Ze,ot(2*s,.17,.1,.03),0,1.02+(a>0?.06:-.06),a);n.add("leather",k0,bs(2*s-.2,.42,i-.6,{r:.14,puff:.07}),0,1.3,.1,5),n.add("leather",k0,bs(2*s-.2,.42,1.75,{r:.15,puff:.09,seed:3}),0,2.15,o+.1,72)},chair(n,t){let{w:e,d:i}=t,s=e/2-.12,r=i/2-.14;for(let o of[-1,1])n.add("wood",Ce,ee([o*s,0,r],[o*(s-.06),1.4,r-.05],.045,.065,8)),n.add("wood",Ce,ee([o*s,0,-r-.05],[o*(s-.02),2.85,-r-.12],.045,.05,8));n.add("wood",Ce,ot(e-.24,.14,i-.28,.04),0,1.36,0),n.add("fabric","#cdbfa8",bs(e-.14,.24,i-.2,{r:.09,puff:.05}),0,1.5,.02),n.add("wood",Ce,Ri((o,a)=>[(o-.5)*(e-.16),2.25+a*.62,-r-.1-.12*Math.sin(o*Math.PI)],8,2,e,.6)),n.add("wood",Ce,Ri((o,a)=>[(.5-o)*(e-.16),2.25+a*.62,-r-.16-.12*Math.sin(o*Math.PI)],8,2,e,.6)),n.add("wood",Ce,Tn(ot(e-.12,.07,.1,.03,1,6),(o,a,l)=>[o,a,l-.12*Math.cos(o/(e-.12)*Math.PI)]),0,2.88,-r-.13)},table(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ce,Tn(ot(e,.14,i,.06,2,6),(a,l,c)=>[a*(1-.035*(2*c/i)**2),l,c*(1-.05*(2*a/e)**2)]),0,s-.07,0);for(let a of[-1,1])n.add("wood",Ic,Nt([[0,0],[.62,0],[.58,.1],[.3,.55],[.26,s-.6],[.5,s-.14]],22,.55,1.15),a*e*.29,0,0);n.add("fabric",Qu,Tn(ot(e*.82,.014,.95,.006,1,6),(a,l,c)=>[a,l+.004*Math.sin(a*9),c]),0,s+.01,0),n.add("clay","#d9cdbb",Xr(.26,.85),.05,s+.02,0),ef(n,s+.7,1.1,7,2,.6);let r=e>5?3:2,o=e>5?1.75:.92;for(let a=0;a<r;a++)for(let l of[-1,1]){let c=r===3?(a-1)*o:a?o:-o,h=l*(i/2-.48);n.add("ceramic",Ks,Nt([[0,0],[.24,0],[.4,.05],[.41,.065],[.24,.025],[0,.02]],22),c,s+.01,h),n.add("ceramic","#c9a98a",Nt([[0,.02],[.13,.02],[.24,.12],[.23,.13],[.1,.05],[0,.045]],18),c,s+.01,h),n.add("glass","#ffffff",Nt([[.08,0],[.105,.36]],12),c+.5,s+.01,h-l*.2)}},coffee(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ce,Nt([[0,s-.17],[.92,s-.17],[.99,s-.12],[1,s-.05],[.97,s],[0,s]],40,e/2,i/2));for(let r of[-1,1])n.add("wood",Ic,Nt([[0,0],[.5,0],[.5,s-.16]],24,1,.9),r*e*.24,0,r*.05);n.add("clay","#d8c4aa",Xr(.3,.72),e*.14,s,-.1),ef(n,s+.6,.95,8,4,.55,e*.14,-.1),nf(n,-e*.2,s,.1,3),n.add("clay",Ze,Nt([[0,0],[.12,0],[.26,.14],[.24,.15],[.1,.03],[0,.03]],18),-e*.2,s+.34,.1)},side(n,t){let e=Math.min(t.w,t.d)/2,i=t.h;n.add("stone","#d9cbb6",Nt([[0,i-.12],[e,i-.12],[e,i-.02],[e-.02,i],[0,i]],30)),n.add("wood",Ic,Nt([[0,0],[e*.6,0],[e*.6,i-.12]],26)),Dc(n,0,i,0,.95)},tvunit(n,t){let{w:e,d:i,h:s}=t,r=-i/2;if(n.add("wood",Ce,ot(e,s-.55,i-.1,.04),0,.5+(s-.55)/2,0),$i(n,e-.06,s-.68,i/2-.02,.56,Math.max(2,Math.round(e/1.7)),Ce,"wood",!1),n.add("dark",Qs,ot(e-.7,.5,i-.5,.02),0,.25,-.1),n.add("stone","#cbbba4",ot(e+.08,.08,i+.02,.02),0,s,0),e>4.6&&!t.bare)for(let a of[-1,1])for(let l=0;l<7;l++)n.add("wood",Ce,ot(.12,7.9-s,.13,.02),a*(e/2+.05-l*.2),s+(7.9-s)/2,r+.06);let o=Math.min(4.4,e-(e>4.6?2.9:.6))||3;n.add("dark","#0c0d0f",ot(Math.max(2.8,o),Math.max(2.8,o)*.565,.12,.03),0,s+2.05,r+.14),n.add("screen","#0a0d12",ot(Math.max(2.8,o)-.08,Math.max(2.8,o)*.565-.08,.02,.005),0,s+2.05,r+.205),nf(n,-e*.33,s+.04,.1,2,1),n.add("clay","#6d655b",Xr(.2,.62),e*.36,s+.04,.05),n.add("clay",Ku,Xr(.15,.4),e*.29,s+.04,.16)},nightstand(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ce,ot(e,s-.45,i,.04),0,.45+(s-.45)/2,0),$i(n,e-.08,s-.6,i/2,.52,1,Ce);for(let r of[-1,1])for(let o of[-1,1])tf(n,r*(e/2-.15),o*(i/2-.15),.46,.05,.02);Dc(n,0,s,-.12,.82),n.add("matt","#e6ddcd",ot(.5,.08,.36,.012),.3,s+.04,.38,0,14)},wardrobe(n,t){let{w:e,d:i,h:s}=t,r=Math.max(2,Math.round(e/1.6));n.add("dark","#2a211b",ot(e-.1,.25,i-.2,.02),0,.125,-.05),n.add("wood",Ce,ot(e,s-.25,i-.06,.03),0,.25+(s-.25)/2,-.03);let o=s>6.8?1.4:0;$i(n,e-.06,s-.35-o,i/2-.01,.3,r,"#c9b99f","gloss"),o&&$i(n,e-.06,o-.02,i/2-.01,s-o-.03,r,"#c9b99f","gloss",!1)},dresser(n,t){sf.nightstand(n,t)},rug(n,t){let{w:e,d:i}=t;n.add("rug","#8d6a4a",ot(e,.05,i,.02),0,.03,0),n.add("rug","#d6c4a8",ot(e-.5,.05,i-.5,.02),0,.036,0),n.add("rug","#8d6a4a",ot(e-.78,.05,i-.78,.02),0,.04,0),n.add("rug","#c4ab89",ot(e-.92,.055,i-.92,.02),0,.043,0);let s=Math.round(i*5);for(let r of[-1,1])for(let o=0;o<s;o++)n.add("rug","#d6c4a8",ot(.24,.02,.05,.008),r*(e/2+.1),.02,-i/2+i*(o+.5)/s,0,o*37%13-6)},plant(n,t){n.add("clay",["#c3a489","#8b7b6a","#b98b68"][Math.abs(Math.round(t.x*3))%3],jM(.62,1.25)),n.add("matt","#3b2a1e",Nt([[0,1.1],[.52,1.12]],18)),Nc(n,t.h,1.35,12,Math.round(t.x+t.z),1.05)},planter(n,t){n.add("clay",Ku,ot(t.w,1.2,t.d,.06),0,.6,0),Nc(n,2.6,.9,10,3,1.1)},counter(n,t){let{w:e,d:i,h:s,role:r}=t;if(n.add("dark","#26221e",ot(e-.04,.32,i-.35,.02),0,.16,-.12),n.add("gloss","#cbbfa9",ot(e,s-.46,i-.12,.02),0,.32+(s-.46)/2,-.06),$i(n,e-.02,.62,i/2-.08,s-.8,Math.max(1,Math.round(e/2)),"#d8ccb7","gloss"),$i(n,e-.02,s-1.16,i/2-.08,.34,Math.max(2,Math.round(e/1.5)),Ce),n.add("granite","#ffffff",ot(e+.02,.13,i+.06,.03,2),0,s-.065,.03),n.add("tile","#ffffff",ot(e,1.95,.05,.01),0,s+.98,-i/2+.03),r==="hob"){n.add("dark","#101113",ot(2.3,.06,1.35,.03),0,s+.03,.02);for(let o of[-.62,.62]){n.add("metal","#55585c",Nt([[0,.05],[.22,.05],[.24,.1],[0,.11]],18),o,s,.02);for(let a of[0,60,120])n.add("dark",Qs,ot(.85,.035,.05,.01),o,s+.14,.02,0,a)}if(n.add("metal","#c9ccd0",Nt([[0,.16],[.4,.16],[.42,.62],[.44,.63],[.42,.66],[.06,.74],[.05,.82],[0,.83]],26),-.62,s,.02),n.add("dark",Qs,ot(.7,.07,.1,.03),-1.32,s+.52,.02),e>5){n.add("wood",Ze,ot(.95,1.3,.07,.03),e/2-.75,s+.62,-i/2+.2,-9);for(let o=0;o<3;o++)n.add("ceramic",["#efe9dd","#b98b68","#8a8f78"][o],Nt([[0,0],[.17,0],[.18,.4],[.15,.46],[.15,.5],[0,.52]],18),-e/2+.4+o*.44,s,-i/2+.4)}}else if(n.add("metal","#b9bcbf",ot(1.9,.05,1.25,.02),0,s+.012,.02),n.add("dark","#5d6165",ot(1.66,.02,1.02,.008),0,s+.036,.02),n.add("metal","#cfd2d4",ee([0,s,-.72],[0,s+.95,-.72],.045)),n.add("metal","#cfd2d4",ee([0,s+.95,-.74],[0,s+.86,-.1],.042,.036)),e>4){n.add("clay",Ze,Nt([[0,0],[.2,0],[.55,.28],[.52,.3],[.2,.06],[0,.05]],22),e/2-.9,s,0);for(let o=0;o<5;o++)n.add("matt",["#d98a2b","#c4502b","#d9a53b"][o%3],Nt([[0,0],[.13,.06],[.16,.16],[.1,.28],[0,.3]],12),e/2-.9+.22*Math.cos(o*1.3),s+.12,.2*Math.sin(o*1.3))}},uppers(n,t){let{w:e,d:i}=t,s=e>5.4?2.4:0,r=(e-s)/2;for(let o of s?[-1,1]:[0]){let a=s?r:e,l=o*(s/2+r/2);n.at2(l,0,0,()=>{n.add("gloss","#d8ccb7",ot(a-.02,2.2,i-.08,.02),0,6,-.04),$i(n,a-.04,2.2,i/2-.03,4.9,Math.max(1,Math.round(a/1.4)),"#d8ccb7","gloss",!1),n.add("glow","#ffe2b5",ot(a-.4,.02,.1,.005),0,4.89,i/2-.35)})}s&&(n.add("metal","#8f9498",Tn(ot(2.3,.5,i+.35,.03,1,1),(o,a,l)=>a>0?[o*.45,a,(l+(i+.35)/2)*.55-(i+.35)/2]:[o,a,l]),0,5.2,.17),n.add("metal","#8f9498",ot(.95,3.9,.75,.02),0,7.4,-i/2+.38))},fridge(n,t){let{w:e,d:i,h:s}=t;n.add("steel","#a9adb1",ot(e,s-.12,i-.14,.05,2),0,s/2+.06,-.07),n.add("steel","#b9bdc1",ot(e-.02,s*.62,.13,.05,2),0,s*.35,i/2-.08),n.add("steel","#b9bdc1",ot(e-.02,s*.31,.13,.05,2),0,s*.825,i/2-.08);for(let[r,o]of[[s*.5,1.5],[s*.76,.8]])n.add("metal","#5f6468",ee([-e/2+.2,r-o/2,i/2+.08],[-e/2+.2,r+o/2,i/2+.08],.035))},wc(n,t){let e=-t.d/2;n.add("ceramic",Ks,Tn(Nt([[0,.45],[.3,.42],[.46,.75],[.58,1.1],[.6,1.28],[0,1.28]],30,1,1.42),(i,s,r)=>[i*(r<-.4?1+(.4+r)*-.25:1),s,Math.max(r,-.82)]),0,0,e+.95),n.add("ceramic","#ffffff",Tn(Nt([[0,1.29],[.6,1.29],[.62,1.34],[.6,1.39],[0,1.41]],30,1,1.42),(i,s,r)=>[i,s,Math.max(r,-.78)]),0,0,e+.95),n.add("ceramic",Ks,ot(1.2,.95,.16,.04),0,.85,e+.08),n.add("metal","#c7cacc",ot(.72,.46,.05,.03),0,3.1,e+.04),n.add("metal","#c7cacc",ee([.95,1.2,e+.1],[.95,1.9,e+.1],.035))},basin(n,t){let{w:e,d:i,h:s}=t,r=-i/2;n.add("wood",Ce,ot(e,1,i-.06,.03),0,s-.72,0),$i(n,e-.04,.94,i/2-.02,s-1.2,2,Ce),n.add("stone","#e4dccd",ot(e+.06,.12,i+.04,.03),0,s-.16,0),n.add("ceramic",Ks,Nt([[0,-.1],[.3,-.1],[.62,.32],[.64,.35],[.61,.36],[.3,0],[0,-.02]],30,1,.8),0,s,.06),n.add("metal",Kn,ee([0,s-.1,r+.22],[0,s+.72,r+.22],.04)),n.add("metal",Kn,ee([0,s+.7,r+.22],[0,s+.64,r+.72],.035));let o=Math.min(e-.1,1.9);n.add("dark",Qs,Nt([[0,0],[o/2+.05,0],[o/2+.05,.07],[0,.07]],40),0,s+2.35,r+.02,90),n.add("mirror","#ffffff",Nt([[o/2,0],[0,.001]],40),0,s+2.35,r+.1,90),n.add("glow","#ffe9c8",ot(.12,.75,.12,.05,2),o/2+.35,s+2.35,r+.16)},shower(n,t){let{w:e,d:i}=t;n.add("pane","#e8f3f1",ot(.035,6.4,i-.3,.008),-e/2,3.35,0),n.add("dark",Qs,ot(.06,.06,i-.3,.01),-e/2,6.58,0),n.add("metal",Kn,Nt([[0,0],[.42,0],[.42,.05],[0,.09]],26),0,7,0),n.add("metal",Kn,ee([0,7.05,0],[0,7.1,-i/2+.05],.035)),n.add("metal",Kn,ee([0,3.6,-i/2+.08],[0,7.1,-i/2+.08],.032)),n.add("metal",Kn,Nt([[0,0],[.18,0],[.18,.06],[0,.06]],18),0,3.6,-i/2+.02,90)},mandir(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ze,ot(e,1.9,i,.04),0,.95,0),$i(n,e-.1,1.6,i/2,.15,2,Ze),n.add("stone","#efe8dc",ot(e+.1,.1,i+.08,.03),0,1.95,0);for(let r of[-1,1])for(let o of[-1,1])n.add("wood",Ze,Nt([[.12,0],[.12,.12],[.06,.2],[.09,.8],[.06,1.5],[.12,1.62],[.12,1.75]],14),r*(e/2-.2),2,o*(i/2-.2));n.add("wood",Ze,ot(e*.96,1.75,.08,.02),0,2.88,-i/2+.08),[[1.06,.14],[.84,.2],[.58,.22],[.32,.24]].reduce((r,[o,a])=>(n.add("wood",Ze,ot(e*o,a,i*o,.04),0,r+a/2,0),r+a),3.75),n.add("metal",Kn,Nt([[0,0],[.09,0],[.11,.12],[.03,.22],[.04,.28],[0,.42]],14),0,4.55,0);for(let r of[-1,1])n.add("metal",Kn,Nt([[0,0],[.16,0],[.05,.1],[.04,.5],[.17,.62],[.15,.64],[0,.58]],16),r*e*.24,2,.2),n.add("glow","#ffb347",Nt([[0,0],[.035,.05],[0,.16]],8),r*e*.24,2.6,.2);n.add("metal",Kn,Nt([[0,0],[.22,0],[.26,.08],[.12,.2],[0,.24]],18),0,2,-.1);for(let r=0;r<9;r++)n.add("matt",r%2?"#e08a1e":"#d9531f",Nt([[0,0],[.07,.03],[.07,.09],[0,.12]],9),-.45+r*.11,2.02,.48)},desk(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ze,ot(e,.12,i,.04),0,s-.06,0);for(let r of[-1,1])for(let o of[-1,1])tf(n,r*(e/2-.2),o*(i/2-.2),s-.1,.08,.05,Ze);n.add("dark",Qs,ot(1.9,1.12,.06,.02),0,s+.85,-i/2+.5),n.add("screen","#131a22",ot(1.82,1.04,.02,.005),0,s+.85,-i/2+.54),n.add("metal","#8a8d90",ot(.12,.5,.05,.01),0,s+.25,-i/2+.46),n.add("metal","#8a8d90",ot(.7,.03,.5,.012),0,s+.015,-i/2+.5),n.add("matt","#d9dadb",ot(1.35,.05,.42,.015),0,s+.025,.3),Dc(n,-e/2+.5,s,-i/2+.45,.72),nf(n,e/2-.6,s,.1,3,2)},shelf(n,t){let{w:e,d:i,h:s}=t,r=Math.max(2,Math.round(e/1.8)),o=5;for(let a=0;a<=r;a++)n.add("wood",Ce,ot(.08,s,i,.015),-e/2+e*a/r,s/2,0);n.add("wood",Ce,ot(e,s,.05,.01),0,s/2,-i/2+.03);for(let a=0;a<=o;a++)n.add("wood",Ce,ot(e,.08,i,.015),0,.12+(s-.16)*a/o,0);for(let a=0;a<o;a++)for(let l=0;l<r;l++){let c=.16+(s-.16)*a/o,h=-e/2+e*l/r+.1,u=(a*3+l*5)%4;if(u===3){n.add("clay",Ku,Xr(.22,.7),h+.7,c,0);continue}let f=h;for(let d=0;d<5+u;d++){let m=.09+.05*((d*7+a)%3),x=.72+.09*((d*5+l)%4);n.add("matt",["#7d3f2a","#d9cfbc","#39464f","#8a7a52","#a9927a","#5b2f28"][(d+a*2+l)%6],ot(m-.01,x,.62,.012),f+m/2,c+x/2,.02),f+=m}}},console(n,t){let{w:e,d:i,h:s}=t;n.add("wood",Ce,ot(e,.12,i,.04),0,s-.06,0),n.add("wood",Ce,ot(e-.3,.55,i-.15,.03),0,s-.42,0);for(let r of[-1,1])for(let o of[-1,1])n.add("metal",Qs,ee([r*(e/2-.15),0,o*(i/2-.12)],[r*(e/2-.15),s-.6,o*(i/2-.12)],.035));Dc(n,-e/2+.5,s,0,.85),n.add("clay","#d8c4aa",Xr(.22,.6),e/2-.5,s,0),ef(n,s+.5,.8,5,3,.4)},washer(n,t){let{w:e,d:i,h:s}=t;n.add("ceramic","#eceeee",ot(e,s,i,.06,2),0,s/2,0),n.add("metal","#b7bbbf",Nt([[.5,0],[.62,.02],[.6,.1],[.5,.1]],32),0,s*.45,i/2,90),n.add("screen","#20262c",Nt([[.51,.06],[.3,.12],[0,.14]],32),0,s*.45,i/2,90),n.add("dark","#30353a",ot(e-.5,.22,.03,.01),.1,s-.3,i/2+.01)},swing(n,t){let{w:e,d:i}=t,s=9.3;n.add("wood",Ze,ot(e,.16,i,.05),0,1.35,0),n.add("wood",Ze,ot(e,.14,.1,.03),0,2.9,-i/2+.05);for(let r=0;r<9;r++)n.add("wood",Ze,Nt([[.05,0],[.035,.5],[.05,1],[.035,1.4]],8),-e/2+.3+r*(e-.6)/8,1.43,-i/2+.05);for(let r of[-1,1]){n.add("wood",Ze,ot(.12,.12,i-.1,.03),r*(e/2-.08),2.25,0);for(let o of[-1,1])n.add("metal",Kn,ee([r*(e/2-.06),1.3,o*(i/2-.12)],[r*(e/2-.06),s,o*.3],.03,.03,6))}n.add("fabric",Qu,bs(e-.3,.32,i-.3,{r:.1,puff:.05}),0,1.58,.04),n.add("fabric",Lc,Yi(1.3,1.2,.45,2),-e/2+.85,2.25,-i/2+.42,-14),n.add("fabric",z0,Yi(1.3,1.2,.45,4),e/2-.85,2.25,-i/2+.42,-14)},car:F0,scooter:B0};function*V0(n,t,e){var s;let i=new Map;for(let r=0;r<t.items.length;r++){let o=t.items[r],a=sf[o.k];if(!a)continue;n.tag=o.k,n.item=r;let l={...o};if(o.k==="counter"){let c=i.get(o.room)||0;i.set(o.room,c+1),l.role=c?"sink":t.rooms[o.room].type==="kitchen"?"hob":"sink"}n.in(e(o.room)).at(o.x,(s=o.y)!=null?s:t.base+.03,-o.z,o.r,!!o.m),a(n,l),yield}n.tag=null,n.item=-1}function G0(n,t,e,i){var s;n.tag=e.k,n.item=0,n.in(i).at(e.x,(s=e.y)!=null?s:t.base+.03,-e.z,e.r,!!e.m),sf[e.k](n,{...e})}var cn=.375,qr=new Set(["living","dining","bedroom","master_bedroom","kitchen","passage","study","pooja","store","dress","bathroom","toilet","utility"]),QM=new Set(["living","dining","bedroom","master_bedroom","study"]),tr=(n,t,e=.3)=>Math.abs(n-t)<e,KM=new Set(["living","dining","bedroom","master_bedroom","study"]),sa=1.35,X0=.4,q0=n=>KM.has(n.type)&&Math.min(n.w,n.d)>=8;function Y0(n){let t=n.heights.wall;for(let e of n.floors){e.ceil=[];let i=e.base+t;if(e.rooms.forEach(a=>{(qr.has(a.type)||a.type==="parking"||a.type==="sitout")&&e.ceil.push([a.x,i-.03,a.z,a.x+a.w,i-.005,a.z+a.d,"ceil",qr.has(a.type)?"":"open"])}),e.rooms.forEach(a=>{if(!q0(a))return;let l=a.x+cn,c=a.x+a.w-cn,h=a.z+cn,u=a.z+a.d-cn,f=i-X0,d=i-.03,m=sa;for(let x of[[l,h,c,h+m],[l,u-m,c,u],[l,h+m,l+m,u-m],[c-m,h+m,c,u-m]])e.ceil.push([x[0],f,x[1],x[2],d,x[3],"ceil","tray"])}),e.runs=tb(e),e.skirt)continue;e.skirt=!0;let s=e.rooms.find(a=>a.type==="stairs"),r=e.index<n.floors.length-1?n.floors[e.index+1].base:n.roof.boxes.length?e.base+n.heights.floor:0;if(s&&r){let a=cn-.012,l=i-.1,c=r+.1,h=s.x,u=s.x+s.w,f=s.z,d=s.z+s.d,m=(x,g,p)=>[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].some(v=>v[4]>i-.1&&v[1]<i-1&&(x==="h"?v[2]<g+.02&&v[5]>g-.02&&v[0]<p&&v[3]>p:v[0]<g+.02&&v[3]>g-.02&&v[2]<p&&v[5]>p));for(let x of[f,d])m("h",x,(h+u)/2)&&e.detail.push([h-a,l,x-a,u+a,c,x+a,"int"]);for(let x of[h,u])m("v",x,(f+d)/2)&&e.detail.push([x-a,l,f-a,x+a,c,d+a,"int"])}let o=[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].filter(a=>(a[6]==="int"||a[6]==="rail")&&a[1]<e.base+.1);for(let a of e.rooms){if(!qr.has(a.type)||a.type==="bathroom"||a.type==="toilet")continue;let l=.045,c=.32,h=cn;for(let[u,f,d]of[["h",a.z,1],["h",a.z+a.d,-1],["v",a.x,1],["v",a.x+a.w,-1]]){let m=(u==="h"?a.x:a.z)+h,x=(u==="h"?a.x+a.w:a.z+a.d)-h,g=f+d*h;for(let p of o){if(!(u==="h"?d>0?tr(p[5],g,.02):tr(p[2],g,.02):d>0?tr(p[3],g,.02):tr(p[0],g,.02)))continue;let y=Math.max(m,u==="h"?p[0]:p[2]),M=Math.min(x,u==="h"?p[3]:p[5]);if(M-y<.2)continue;let[E,T]=d>0?[g,g+l]:[g-l,g];e.detail.push(u==="h"?[y,e.base+.03,E,M,e.base+.03+c,T,"skirt"]:[E,e.base+.03,y,T,e.base+.03+c,M,"skirt"])}}}}}function tb(n){let t=[],e=[...n.walls.inside,...n.walls.front,...n.walls.back,...n.walls.left,...n.walls.right].filter(i=>i[1]<n.base+.2&&i[4]>n.base+8);return n.rooms.forEach((i,s)=>{if(qr.has(i.type))for(let[r,o,a]of[["h",i.z,1],["h",i.z+i.d,-1],["v",i.x,1],["v",i.x+i.w,-1]]){let l=o+a*cn,c=(r==="h"?i.x:i.z)+cn,h=(r==="h"?i.x+i.w:i.z+i.d)-cn,u=[];for(let d of e){if(!tr(r==="h"?a>0?d[5]:d[2]:a>0?d[3]:d[0],l,.02))continue;let x=Math.max(c,r==="h"?d[0]:d[2]),g=Math.min(h,r==="h"?d[3]:d[5]);g-x>.1&&u.push([x,g])}u.sort((d,m)=>d[0]-m[0]);let f=null;for(let d of u)f&&d[0]<=f.b+.03?f.b=Math.max(f.b,d[1]):t.push(f={room:s,o:r,at:l,sg:a,a:d[0],b:d[1]})}}),t.flatMap(i=>{let s=[[i.a,i.b]];for(let r of n.openings||[])r.o===i.o&&Math.abs(r.at-i.at)<.8&&(s=s.flatMap(([o,a])=>r.b<=o||r.a>=a?[[o,a]]:[[o,r.a],[r.b,a]].filter(([l,c])=>c-l>.3)));return s.map(([r,o])=>({...i,a:r,b:o}))})}function $0(n){let t=[];for(let o of n.floors)for(let a of o.rooms){if(a.type==="terrace"||a.type==="parking")continue;let l=a.w*a.d>150,c=a.w>a.d,h=a.type==="bathroom"||a.type==="toilet",u=a.type==="balcony"||a.type==="sitout",f=l?[-.23,.23].map(m=>c?[.5+m,.5]:[.5,.5+m]):[[.5,.5]],d=Math.max(35,Math.min(170,a.w*a.d))*(u?.2:h?.5:.42)/f.length;for(let[m,x]of f)t.push(a.x+a.w*m,o.base+(a.type==="stairs"?7.4:9),-(a.z+a.d*x),d*1,d*.74,d*.46,20)}let e=n.floors[0],i=(e.openings||[]).find(o=>o.main&&o.o==="h"),s=e.rooms.find(o=>o.type==="parking"),r=(o,a,l,c)=>t.push(o,a,l,c,c*.7,c*.38,20);return i&&r((i.a+i.b)/2,n.heights.plinth+7.7,1.5-i.at,26),s&&r(s.x+s.w/2,7.9,-(s.z+s.d*.4),34),new Float32Array(t)}function W0(n,t,e,i,s){let[r,o]=t==="h"?[i,e+s*.6]:[e+s*.6,i];return n.rooms.findIndex(a=>r>a.x&&r<a.x+a.w&&o>a.z&&o<a.z+a.d)}function rf(n,t,e,i,s,r=1,o="#ffb56b"){let a={pos:[],nor:[],uv:[],idx:[],col:[],raw:!0},l=5;for(let c=0;c<=l;c++)for(let[h,u]of[[t,s],[e,i]]){let f=c/l;a.pos.push(h[0]+(u[0]-h[0])*f,h[1]+(u[1]-h[1])*f,h[2]+(u[2]-h[2])*f),a.nor.push(0,1,0),a.uv.push(0,0),a.col.push(r*(1-f)**2.2)}for(let c=0;c<l;c++){let h=c*2;a.idx.push(h,h+1,h+2,h+1,h+3,h+2)}n.add("cove",o,a)}function Z0(n,t,e,i){var a;e.leaves=[],e.fans=[],n.tag="room";let s=e.base+.03,r=e.base+t.heights.wall-.03,o=l=>{let c=l.r%180===0;return[l.x-(c?l.w:l.d)/2,l.z-(c?l.d:l.w)/2,l.x+(c?l.w:l.d)/2,l.z+(c?l.d:l.w)/2]};for(let l of e.openings||[]){let c=(l.a+l.b)/2,h=l.b-l.a;for(let u of[-1,1]){let f=W0(e,l.o,l.at,c,u),d=e.rooms[f];if(!d)continue;let m=l.o==="h"?u>0?180:0:u>0?90:270,x=()=>n.in(i(f)).at(l.o==="h"?c:l.at+u*cn,0,-(l.o==="h"?l.at+u*cn:c),m);if(l.kind==="window"){if(!qr.has(d.type)||(x(),n.add("stone","#e6ddcf",ot(h+.5,.1,.42,.025),0,e.base+((a=l.sill)!=null?a:3)+.02,.05),!QM.has(d.type)))continue;let g=l.o==="h"?[l.a,Math.min(l.at,l.at+u*1.7),l.b,Math.max(l.at,l.at+u*1.7)]:[Math.min(l.at,l.at+u*1.7),l.a,Math.max(l.at,l.at+u*1.7),l.b],p=e.items.some(C=>C.room===f&&C.k!=="rug"&&(()=>{let L=o(C);return L[0]<g[2]-.1&&L[2]>g[0]+.1&&L[1]<g[3]-.1&&L[3]>g[1]+.1})()),v=p&&e.items.some(C=>C.room===f&&C.k==="bed"&&(()=>{let L=o(C);return L[0]<g[2]&&L[2]>g[0]&&L[1]<g[3]&&L[3]>g[1]})()),y=v?e.base+3.72:p?e.base+2.55:s+.04,M=r-.35,E=l.o==="h"?[l.a-d.x,d.x+d.w-l.b]:[l.a-d.z,d.z+d.d-l.b],T=Math.min(.9,Math.max(.05,Math.min(...E)-cn-.08)),_=h+2*T;n.add("metal","#6a553a",ee([-_/2-.08,M+.06,.56],[_/2+.08,M+.06,.56],.045));let b=(C,L,P,U,k,z,$,Z)=>n.add(z,$,Ri((J,rt)=>{let dt=M+((z==="drape"&&v?e.base+2.75:y)-M)*rt,Rt=.75+.35*rt,tt=J*P*Math.PI*2;return[C+(L-C)*(J+.012*Math.sin(tt*.5+Z))+.05*rt*Math.sin(Z+J*3),dt+.015*Math.cos(tt)*rt,k+U*Rt*(Math.sin(tt)+.28*Math.sin(tt*.47+Z+rt*1.1))]},P*7,7,(L-C)*2.2,M-y)),S=Math.min(1.15,_*.2);b(-_/2,-_/2+S,5,.1,.56,"drape","#b79f80",1+c),b(_/2-S,_/2,5,.1,.56,"drape","#b79f80",4+c);let A=["living","bedroom","master_bedroom"].includes(d.type),R=(_-2*S)*(A?.41:.26);b(-_/2+S*.8,-_/2+S+R,A?9:6,.045,.41,"sheer","#fffaf0",2+c),b(_/2-S-R,_/2-S*.8,A?9:6,.045,.41,"sheer","#fffaf0",7+c)}else if(l.kind==="door"&&!l.main&&h<4.6){let g=W0(e,l.o,l.at,c,-u),p=e.rooms[g],v=!p||(d.type==="passage"?0:d.w*d.d<34?1:2)>(p.type==="passage"?0:p.w*p.d<34?1:2)||d.type!=="passage"&&p.type!=="passage"&&u>0;x();for(let S of[-1,1])n.add("wood","#8a6244",ot(.3,7.25,.09,.025),S*(h/2+.12),e.base+3.62,.03);n.add("wood","#8a6244",ot(h+.54,.3,.09,.025),0,e.base+7.15,.03);let y=S=>S&&["bedroom","master_bedroom","bathroom","toilet","store","study","pooja","dress","utility"].includes(S.type);if(!(y(d)||y(p))||(y(d)!==y(p)?!y(d):!v)||d.w*d.d<42)continue;let[M,E]=l.o==="h"?[l.a-d.x,d.x+d.w-l.b]:[l.a-d.z,d.z+d.d-l.b],T=l.o==="h"?u<=0:!(u>0),_=M<E===T?-1:1,b=h-.1;{let S=m*Math.PI/180,A=l.o==="h"?c:l.at+u*cn,R=-(l.o==="h"?l.at+u*cn:c),C=_*(h/2-.06),L=(P,U)=>[A+P*Math.cos(S)+U*Math.sin(S),-(R-P*Math.sin(S)+U*Math.cos(S))];(e.leaves=e.leaves||[]).push([...L(C,0),...L(C,b)])}n.at2(_*(h/2-.06),e.base,.02,()=>{n.add("wood","#8f6446",ot(.13,6.86,b,.02),0,3.48,b/2);for(let S of[-1,1]){for(let[A,R]of[[1.7,2.4],[5,3]])n.add("wood","#83593c",ot(.02,R,b-.9,.008),S*.068,A,b/2);n.add("metal","#b08a4c",ee([S*.12,3.35,b-.22],[S*.12,3.35,b-.62],.03)),n.add("metal","#b08a4c",Nt([[0,0],[.09,0],[.09,.04],[0,.04]],16),S*.07,3.35,b-.22,0,0,S*-90)}})}}}e.rooms.forEach((l,c)=>{if(!qr.has(l.type))return;let h=l.x+l.w/2,u=l.z+l.d/2,f=e.items.filter(x=>x.room===c);if(n.in(i(c)).at(h,0,-u),q0(l)){let x=r-X0+.03,g=l.w/2-cn,p=l.d/2-cn,v=g-sa/2,y=p-sa/2,M=Math.max(2,Math.round(2*v/3.6)+1),E=Math.max(2,Math.round(2*y/3.6)+1),T=[];for(let R=0;R<M;R++)T.push([-v+2*v*R/(M-1),-y],[-v+2*v*R/(M-1),y]);for(let R=1;R<E-1;R++)T.push([-v,-y+2*y*R/(E-1)],[v,-y+2*y*R/(E-1)]);for(let[R,C]of T)n.add("dark","#2b2622",Nt([[.11,.03],[.17,.03],[.17,0],[.145,-.012],[.11,.015]],16),R,x-.02,C),n.add("glow","#ffe3b8",Nt([[.115,0],[0,5e-4]],14),R,x-.014,C,180);let _=g-sa,b=p-sa,S=r-.012,A=Math.min(2.6,Math.min(_,b)*.8);for(let R of[-1,1])rf(n,[-_,S,R*b],[_,S,R*b],[_-A,S,R*(b-A)],[-_+A,S,R*(b-A)],1),rf(n,[R*_,S,-b],[R*_,S,b],[R*(_-A),S,b-A],[R*(_-A),S,-b+A],1),n.add("glow","#ffcf94",ot(2*_,.05,.05,.01),0,r-.09,R*(b+.01)),n.add("glow","#ffcf94",ot(.05,.05,2*b,.01),R*(_+.01),r-.09,0)}else{let x=l.w>11?3:l.w>5.4?2:1,g=l.d>11?3:l.d>5.4?2:1;for(let p=0;p<x;p++)for(let v=0;v<g;v++){if(x===3&&g===3&&p===1&&v===1)continue;let y=((p+.5)/x-.5)*l.w*.92,M=((v+.5)/g-.5)*l.d*.92;n.add("dark","#2b2622",Nt([[.13,.03],[.2,.03],[.2,0],[.17,-.015],[.13,.02]],20),y,r-.02,M),n.add("glow","#ffe3b8",Nt([[.135,0],[0,5e-4]],16),y,r-.012,M,180)}}if(["living","bedroom","master_bedroom","study"].includes(l.type)&&Math.min(l.w,l.d)>7){let x=r;n.add("dark","#2a2421",Nt([[0,-.3],[.2,-.26],[.26,-.06],[.26,0]],22),0,x,0),n.add("dark","#2a2421",ee([0,x,0],[0,x-1.05,0],.04)),n.add("dark","#2a2421",Nt([[0,-1.42],[.26,-1.38],[.38,-1.22],[.34,-1.04],[.12,-.94],[0,-.92]],26),0,x,0),e.fans.push({room:c,x:h,y:x-1.2,z:-u})}let m=f.find(x=>x.k==="table");if(m){let x=m.w>5?3:1,g=m.r%180===0;n.at(m.x,0,-m.z);for(let p=0;p<x;p++){let v=(p-(x-1)/2)*1.6,y=g?v:0,M=g?0:v,E=e.base+5.5;n.add("dark","#211d1a",ee([y,E+.5,M],[y,r,M],.012,.012,5)),n.add("metal","#a47c42",Nt([[.5,0],[.42,.24],[.2,.44],[.05,.56],[0,.57]],28),y,E,M),n.add("shade","#fff0d2",Nt([[0,.1],[.1,.12],[.14,.22],[.08,.34]],16),y,E-.05,M)}}eb(n,e,l,c,f,r,o);for(let x of f){if(x.k!=="sofa"&&x.k!=="bed"&&x.k!=="console")continue;let g=o(x),p={0:["h",l.z+l.d],180:["h",l.z],90:["v",l.x],270:["v",l.x+l.w]}[x.r],v=p[0]==="h"?x.x:x.z,y=x.w/2,M=(e.openings||[]).some(R=>R.o===p[0]&&tr(R.at,p[1])&&R.b>v-y&&R.a<v+y),E=p[0]==="h"?Math.min(Math.abs(g[1]-p[1]),Math.abs(g[3]-p[1])):Math.min(Math.abs(g[0]-p[1]),Math.abs(g[2]-p[1]));if(M||E>1)continue;let T=Math.min(4.2,x.w*.66),_=x.k==="console"?2.4:T*.6,b=x.r===0||x.r===270?-1:1,S=e.base+(x.k==="bed"?5.6:5.35);n.at(p[0]==="h"?x.x:p[1]+b*cn,S,-(p[0]==="h"?p[1]+b*cn:x.z),x.r);let A=Ri((R,C)=>[(R-.5)*(T-.16),(C-.5)*(_-.16),.125],1,1);A.uv=[0,0,1,0,0,1,1,1].map((R,C)=>C%2?R:R*.5+c%2*.5),n.add("dark","#5a3c26",ot(T,_,.1,.015),0,0,.05),n.addRaw("art","#ffffff",A)}})}function J0(n){for(let t=0;t<4;t++){let e=t*Math.PI/2;n.add("wood","#4d3021",Tn(ot(1.85,.03,.44,.012,1,4),(i,s,r)=>[i,s-.12*(r/.22)*.5+.05*(i/.92)**2,r*(.8+.25*(i/.92))+.03*(i/.92)**2]),Math.cos(e)*1.24,0,-Math.sin(e)*1.24,0,e*57.2958)}}function eb(n,t,e,i,s,r,o){let a=(t.runs||[]).filter(x=>x.room===i),l=t.base+.03,c=(x,g)=>{let p=x.o==="h"?x.sg>0?180:0:x.sg>0?90:270;n.at(x.o==="h"?g:x.at,0,-(x.o==="h"?x.at:g),p)},h=x=>{let g=x.r%180===0?"h":"v",p=x.r===180||x.r===90?1:-1,v=g==="h"?x.x:x.z;return a.find(y=>y.o===g&&y.sg===p&&y.a<v&&y.b>v&&Math.abs((g==="h"?p>0?o(x)[1]:o(x)[3]:p>0?o(x)[0]:o(x)[2])-y.at)<.9)},u=new Set,f=s.find(x=>x.k==="bed"),d=s.find(x=>x.k==="tvunit"),m=s.find(x=>x.k==="sofa");if(d){let x=h(d);x&&u.add(x)}if(f){let x=h(f);if(x){u.add(x);let g=f.r%180===0?f.x:f.z,p=Math.min(f.w/2+2.2,g-x.a-.02,x.b-g-.02),v=p*2,y=4.45;if(p>f.w/2-.2){c(x,g);let M=Math.max(3,Math.round(v/1.35)),E=v/M;for(let _=0;_<M;_++)n.add("wood",["#86603f","#805a3b","#8a6443"][_%3],ot(E-.035,y,.06,.012),-v/2+E*(_+.5),l+y/2,.035);for(let _=1;_<M;_++)n.add("metal","#b9935a",ot(.022,y,.03,.005),-v/2+E*_,l+y/2,.025);n.add("wood","#6f4d33",ot(v+.04,.07,.13,.015),0,l+y+.03,.065);let T=l+y+.07;rf(n,[-v/2,T,.012],[v/2,T,.012],[v/2+.25,T+2.5,.012],[-v/2-.25,T+2.5,.012],.85)}}}if(e.type==="living"||e.type==="dining")for(let x of a){if(u.has(x)||x.b-x.a<2.6||s.some(y=>y.h>5&&h(y)===x))continue;let g=x.b-x.a-.7,p=Math.max(1,Math.round(g/3.4)),v=(g-(p-1)*.42)/p;c(x,(x.a+x.b)/2);for(let y=0;y<p;y++)for(let[M,E]of[[.62,2.5],[2.92,8.35]]){let T=-g/2+v/2+y*(v+.42),_="#f3ede1",b=.085;for(let S of[-1,1])n.add("matt",_,ot(b,E-M,.05,.02),T+S*(v/2-b/2),l+(M+E)/2,.02),n.add("matt",_,ot(v-b,b,.05,.02),T,l+(S<0?M+b/2:E-b/2),.02)}}if(["living","bedroom","master_bedroom","study"].includes(e.type)){let x=a.filter(g=>!u.has(g)&&g.b-g.a>3.6&&!(m&&h(m)===g)).sort((g,p)=>p.b-p.a-(g.b-g.a))[0];if(x){c(x,(x.a+x.b)/2);let g=l+7.95;n.add("gloss","#f3f2ee",Tn(ot(3.05,.92,.72,.12,3,2),(p,v,y)=>[p,v,y+(v<0&&y>0?v*.35:0)]),0,g,.38),n.add("dark","#3b3c3d",ot(2.7,.03,.3,.01),0,g-.42,.42,14),n.add("metal","#c9ccce",ot(.34,.05,.02,.004),1.15,g-.02,.745)}}for(let x of t.openings||[]){if(x.kind!=="door")continue;let g=a.find(v=>v.o===x.o&&Math.abs(v.at-x.at)<.8&&(v.a>x.b-.3&&v.a<x.b+.4&&v.b-v.a>1.2||v.b<x.a+.3&&v.b>x.a-.4&&v.b-v.a>1.2));if(!g)continue;let p=g.a>x.b-.3?Math.max(g.a,x.b)+.72:Math.min(g.b,x.a)-.72;if(!(p<g.a+.2||p>g.b-.2)){c(g,p),n.add("gloss","#f7f6f2",ot(.52,.3,.04,.02,2),0,l+4.1,.02);for(let v of[-.15,0,.15])n.add("gloss","#ffffff",ot(.1,.17,.03,.01),v,l+4.1,.045,-7)}}}function j0(n,{originY:t=0,colors:e=!1,caps:i=!1,place:s=null}={}){let r=n.length,o=new Float32Array(r*24*3),a=new Float32Array(r*24*3),l=new Float32Array(r*24*2),c=e?new Float32Array(r*24*3):null,h=new Uint32Array(r*36),u=i?[]:null,f=new mt,d=s?new Float32Array(r*24*2).fill(.5):null,m=0,x=0;for(let p of n){let v=p[0],y=p[3],M=p[1]-t,E=p[4]-t,T=-p[5],_=-p[2];e&&f.set(String(p[6]).slice(2)).convertSRGBToLinear();let b=[[[1,0,0],[[y,M,_],[y,M,T],[y,E,T],[y,E,_]],"zy"],[[-1,0,0],[[v,M,T],[v,M,_],[v,E,_],[v,E,T]],"zy"],[[0,1,0],[[v,E,_],[y,E,_],[y,E,T],[v,E,T]],"xz"],[[0,-1,0],[[v,M,T],[y,M,T],[y,M,_],[v,M,_]],"xz"],[[0,0,1],[[v,M,_],[y,M,_],[y,E,_],[v,E,_]],"xy"],[[0,0,-1],[[y,M,T],[v,M,T],[v,E,T],[y,E,T]],"xy"]],S=s?s.get(p):null;b.forEach(([A,R,C],L)=>{let P=S&&S[L];for(let k of R){o.set(k,m*3),a.set(A,m*3);let z=C==="zy"?k[2]:k[0],$=C==="xz"?k[2]:k[1]+t;if(l[m*2]=z,l[m*2+1]=$,e&&c.set([f.r,f.g,f.b],m*3),P){let Z=C==="zy"?(k[2]-T)/(_-T):(k[0]-v)/(y-v),J=C==="xz"?(k[2]-T)/(_-T):(k[1]-M)/(E-M);d[m*2]=P.x+.5+Z*(P.nu-1),d[m*2+1]=P.y+.5+J*(P.nv-1)}m++}let U=m-4;u&&A[1]===1?u.push(U,U+1,U+2,U,U+2,U+3):(h.set([U,U+1,U+2,U,U+2,U+3],x),x+=6)})}let g=new _e;return g.setAttribute("position",new $e(o,3)),g.setAttribute("normal",new $e(a,3)),g.setAttribute("uv",new $e(l,2)),e&&g.setAttribute("color",new $e(c,3)),d&&g.setAttribute("aLm",new $e(d,2)),u&&(h.set(u,x),g.addGroup(0,x,0),g.addGroup(x,u.length,1)),g.setIndex(new $e(h,1)),g.computeBoundingSphere(),g}var nb=new Gn({colorWrite:!1,depthWrite:!1,shadowSide:Se});function ib(n,t,{originY:e=0,shadows:i=!0,name:s="",place:r=null}={}){let o=new Re;o.name=s,o.position.y=e;let a=new Map;for(let l of n){let c=String(l[6]).startsWith("f:")?"furniture":l[6];a.has(c)||a.set(c,[]),a.get(c).push(l)}for(let[l,c]of a){let h=r&&r.get(c[0]),u=t[l]||t.int,f=h?vs(u,"map"):u,d=l==="ext"?t.capExt:l==="int"||l==="rail"?t.capInt:null,m=new jt(j0(c,{originY:e,colors:l==="furniture",caps:!!d,place:h?r:null}),d?[f,d]:f),x=l==="glass"||l==="glassrail"||l==="skirt";if(m.castShadow=i&&!x,m.receiveShadow=i&&!l.startsWith("glass"),m.userData.material=l,o.add(m),l==="slab"&&i){let g=c.filter(p=>p[4]-p[1]>.4).map(p=>[p[0],p[4]-.32,p[2],p[3],p[4]-.3,p[5],"slab"]);if(g.length){let p=new jt(j0(g,{originY:e}),nb);p.castShadow=!0,p.userData.material="sheet",o.add(p)}}}return o}function sb(n){let t=n.map(([l,c,h])=>new O(l,c,-h)),e=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],i=[],s=[],r=[],o=t.reduce((l,c)=>l.add(c),new O).multiplyScalar(1/8);for(let l of e){let[c,h,u,f]=l.map(m=>t[m]),d=new O().subVectors(h,c).cross(new O().subVectors(f,c)).normalize();d.dot(new O().subVectors(c,o))<0&&([h,f]=[f,h],d.negate());for(let m of[c,h,u,c,u,f])i.push(m.x,m.y,m.z),s.push(d.x,d.y,d.z),r.push(m.x+m.z,m.y)}let a=new _e;return a.setAttribute("position",new Ht(i,3)),a.setAttribute("normal",new Ht(s,3)),a.setAttribute("uv",new Ht(r,2)),a}function rb(n,t){let e=new Map;for(let h of n)e.has(h.m)||e.set(h.m,[]),e.get(h.m).push(h);let i=[],s=new O,r=new O,o=new O,a=new O,l=new O,c=new O;for(let[h,u]of e){let f=[],d=[],m=[];for(let p of u){let v=p.p.map(([y,M,E])=>new O(y,M,-E));for(let y=0;y+2<v.length;y+=3)if(s.copy(v[y]),r.copy(v[y+1]),o.copy(v[y+2]),a.subVectors(r,s).cross(l.subVectors(o,s)),!(a.lengthSq()<1e-10)){a.normalize(),p.u?l.set(p.u[0],p.u[1],-p.u[2]):l.subVectors(r,s),l.addScaledVector(a,-l.dot(a)).normalize(),c.crossVectors(a,l);for(let M of[s,r,o])f.push(M.x,M.y,M.z),d.push(a.x,a.y,a.z),m.push(M.dot(l),M.dot(c))}}if(!f.length)continue;let x=new _e;x.setAttribute("position",new Ht(f,3)),x.setAttribute("normal",new Ht(d,3)),x.setAttribute("uv",new Ht(m,2)),x.computeBoundingSphere();let g=new jt(x,t[h+":2"]||t[h]||t.int);g.castShadow=g.receiveShadow=!0,g.userData.material=h,i.push(g)}return i}function Uc(n,t){let e=new Re;for(let i of rb(n.filter(s=>s.t==="tri"),t))e.add(i);for(let i of n){let s;i.t==="dome"?(s=new jt(new as(i.r,20,10,0,Math.PI*2,0,Math.PI/2),t[i.m]||t.int),s.position.set(i.x,i.y,-i.z)):i.t==="hex"?s=new jt(sb(i.p),t[i.m]||t.int):i.t==="cyl"?(s=new jt(new Io(i.r,i.r,i.y1-i.y0,20),t[i.m]),s.position.set(i.x,(i.y0+i.y1)/2,-i.z)):i.t==="sph"&&(s=new jt(new Oo(i.r,1),t[i.m]),s.position.set(i.x,i.y,-i.z),s.scale.y=.85),s&&(s.castShadow=s.receiveShadow=!0,e.add(s))}return e}function ob(...n){let t=of(...n),e;for(;!(e=t.next()).done;);return e.value}function*of(n,t,e,i,s){let r=new Re,o=[],a=[];r.name="furniture";let l=u=>i.room(t,u),c=new Yn,h=new Yn;c.tint=h.tint=s,yield*V0(c,t,l),Z0(h,n,t,l),yield;for(let[u,f]of[[c,!1],[h,!0]]){yield;for(let{slot:d,geometry:m,ranges:x,rooms:g,parts:p}of u.meshes(!0,!0)){let v=d==="cove"?e.f.cove:vs(e.f[d]||e.f.matt,"point"),y=(E,T)=>{let _=new jt(E,v);return _.name=d,_.castShadow=!["glass","pane","glow","shade","sheer","cove"].includes(d),_.receiveShadow=!["glow","screen","mirror","cove"].includes(d),_.userData.hang=f,_.userData.room=T,d==="cove"&&(_.renderOrder=2),r.add(_),_},M=y(m,null);a.push({slot:d,geometry:m,parts:p}),d!=="cove"&&o.push({mesh:M,ranges:x});for(let E of g)y(E.geometry,t.rooms.indexOf(E.room.r)).visible=!1}}return t.fans.forEach((u,f)=>{let d=new Yn;d.tint=s,d.in(l(u.room)).at(0,0,0),J0(d);let{geometry:m,ranges:x,parts:g}=d.meshes()[0],p=new jt(m,vs(e.f.wood,"point"));p.position.set(u.x,u.y,u.z),p.rotation.y=f*1.3,p.receiveShadow=!0,Object.assign(p.userData,{hang:!0,fan:!0,room:u.room}),a.push({slot:"wood",geometry:m,parts:g}),o.push({mesh:p,ranges:x.map(v=>({...v,off:[u.x,u.y,u.z]}))}),r.add(p)}),{group:r,lit:o,parts:a}}function Q0(n,t){let e=new mt;for(let{slot:i,geometry:s,parts:r}of n){let o=s.attributes.color,a=!1;for(let l of r){let c=t(l.room,l.tag,i,l.hex);if(c?e.copy(c):e.set(l.hex),!(Math.abs(o.getX(l.start)-e.r)+Math.abs(o.getY(l.start)-e.g)+Math.abs(o.getZ(l.start)-e.b)<1e-4)){a=!0;for(let h=l.start;h<l.start+l.count;h++)o.setXYZ(h,e.r,e.g,e.b)}}a&&(o.needsUpdate=!0)}}function K0(n,t,{place:e=null,points:i=null,tint:s=null}={}){let r=(f,d)=>ib(f,t,{...d,place:e}),o=new Re,a=new Re,l=r(n.site.boxes,{name:"site"});for(let f of l.children)f.userData.material==="road"&&(f.material=t.road);a.add(l),a.add(Uc(n.site.shapes.filter(f=>f.m!=="trunk"&&f.m!=="leaf"),t)),o.add(a);let c=n.floors.map(f=>{let d=new Re;d.name=`floor-${f.index}`;let m=new Re;d.add(m),f.slab.length&&m.add(r(f.slab,{name:"slab"}));let x=()=>r(f.floors,{name:"floors",shadows:!0}),g=x();m.add(g);let p=r([...f.walls.inside,...f.detail,...f.stairs],{name:"interior"}),v={coping:t.handrail,frame:t.lining};for(let b of p.children){let S=v[b.userData.material];S&&(b.material=e?vs(S,"map"):S)}let y=r(f.ceil||[],{name:"ceilings"});m.add(y),m.add(p);let M,E=[];if(f.items&&i){let b=ob(n,f,t,i,s);M=b.group,E=b.parts;for(let S of b.lit)i.add(S.mesh,S.ranges)}else M=r(f.furniture,{name:"furniture"});if(m.add(M),f.shapes&&f.shapes.length){let b=Uc(f.shapes,t);if(i)for(let S of b.children){if(!S.isMesh||S.position.lengthSq()>1e-6)continue;let A=S.geometry;A.computeBoundingBox();let R=A.boundingBox.getCenter(new O),C=f.rooms.findIndex(P=>R.x>P.x&&R.x<P.x+P.w&&-R.z>P.z&&-R.z<P.z+P.d);if(C<0)continue;let L=A.attributes.position.count;A.setAttribute("aDay",new Ht(new Float32Array(L*3).fill(.5),3)),A.setAttribute("aLamp",new Ht(new Float32Array(L*3),3)),S.material=vs(S.material,"point"),i.add(S,[{start:0,count:L,room:i.room(f,C)}])}m.add(b)}let T={};for(let b of["front","back","left","right"]){T[b]=r(f.walls[b],{originY:f.base,name:`facade-${b}`});let S=f.facadeShapes&&f.facadeShapes[b];if(S&&S.length){let A=Uc(S,t);A.position.y=-f.base,T[b].add(A)}m.add(T[b])}let _=f.rooms.map(b=>{let S=new jt(new fn(b.w,b.d),new Gn({visible:!1}));return S.rotation.x=-Math.PI/2,S.position.set(b.x+b.w/2,f.base+.05,-(b.z+b.d/2)),S.userData.room={...b,floor:f.index},m.add(S),S});return o.add(d),{F:f,group:d,content:m,facades:T,interior:p,furniture:M,parts:E,ceil:y,pick:_,laid:g,lay:x}}),h=new Re,u=f=>(f[6]==="slab"||f[6]==="sheet")&&f[1]<n.roof.base+1;return h.add(r(n.roof.boxes.filter(u),{name:"deck"}),r(n.roof.boxes.filter(f=>!u(f)),{name:"roof"})),h.add(Uc(n.roof.shapes,t)),o.add(h),{root:o,site:a,floors:c,roof:h}}var tm={front:new O(0,0,1),back:new O(0,0,-1),left:new O(-1,0,0),right:new O(1,0,0)};function Fc(n,t,e){let i=n.frame,s=i.alongZ?t-i.x0:e-i.z0,r=i.alongZ?e-i.z0:t-i.x0;return{u:i.flipU?i.A-s:s,v:i.flipV?i.L-r:r}}function lf(n,t,e){let i=n.frame,s=i.flipU?i.A-t:t,r=i.flipV?i.L-e:e;return i.alongZ?[i.x0+s,i.z0+r]:[i.x0+r,i.z0+s]}var em=(n,t)=>t>=0&&t<=n.w,af=(n,t)=>t>=n.w+n.gap&&t<=n.frame.A;function Oc(n,t,e){let i=n.frame.L,s=n.frame.A,r=i-n.Ld;return t<-.01||t>s+.01||e>i+.01?null:e>=r?"LND":em(n,t)&&e>=n.arr0?"F1":af(n,t)&&e>=n.va?"F2":null}function ra(n,t,e){let i=n.base+n.n1*n.r,s=n.frame.L-n.Ld;return t==="LND"?i:t==="F1"?n.base+Math.min(1,Math.max(0,(e-n.arr0)/(s-n.arr0)))*(i-n.base):t==="F2"?i+Math.min(1,Math.max(0,(s-e)/(s-n.va)))*(n.base+n.H-i):n.base}function Bc(n,t,e,i){let s=Fc(n,e[0],e[1]),r=Fc(n,i[0],i[1]),o=t==="stair"?Oc(n,s.u,s.v):null,a=Oc(n,r.u,r.v);return t==="below"?a==="F1"&&s.v<n.arr0+.3&&s.u<=n.w+n.gap?{level:"stair",y:ra(n,"F1",r.v)}:null:t==="above"?a==="F2"&&s.v<n.va+.3&&af(n,s.u)?{level:"stair",y:ra(n,"F2",r.v)}:null:a&&(a===o||a==="LND"||o==="LND")?{level:"stair",y:ra(n,a,r.v)}:o==="F1"&&em(n,r.u)&&r.v<n.arr0?{level:"below",y:n.base}:o==="F2"&&af(n,r.u)&&r.v<n.va?{level:"above",y:n.base+n.H}:{blocked:!0}}function nm(n,t=!0){let e=n.frame.A,i=n.frame.L,s=i-n.Ld,r=n.w/2,o=(n.w+n.gap+e)/2,a=[[r,Math.max(.2,n.arr0*.4)],[r,n.arr0+.05],[r,s-.1],[r,s+n.Ld*.45],[(r+o)/2,s+n.Ld*.6],[o,s+n.Ld*.45],[o,s-.1],[o,n.va-.05],[o,Math.max(.2,n.va*.45)]];return n.exit==="side"?a.push([e+1.6,Math.max(.2,n.va*.45)]):n.exit==="front"&&a.push([o,-1.6]),t?a:a.slice().reverse()}function Hc(n,t,e,i,s=1/0){let r=2/Math.max(1e-4,e),o=r*i,a=1/(1+o+.48*o*o+.235*o*o*o),l=s*e,c=Math.max(-l,Math.min(l,n.at-t)),h=n.at-c,u=(n.v+r*c)*i;n.v=(n.v-r*u)*a;let f=h+(c+u)*a;return t-n.at>0==f>t&&(f=t,n.v=0),n.at=f,f}var cf=(n,t)=>{let e=(t-n)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ab=.2,ti=(n,t,e)=>t<0||e<0||t>=n.nx||e>=n.nz||n.rows[e][t]!=="0";function oa(n,t,e){return!!n&&!ti(n,Math.floor(t/n.cell),Math.floor(e/n.cell))}var im=new WeakMap;function aa(n,t,e){let i=im.get(n);if(!i){i=new Int32Array(n.nx*n.nz);let o=0,a=0,l=0;for(let c=0;c<i.length;c++){if(i[c]||ti(n,c%n.nx,Math.floor(c/n.nx)))continue;let h=[c];i[c]=++o;for(let u=0;u<h.length;u++){let f=h[u]%n.nx,d=Math.floor(h[u]/n.nx);for(let[m,x]of[[1,0],[-1,0],[0,1],[0,-1]])if(!ti(n,f+m,d+x)){let g=(d+x)*n.nx+f+m;i[g]||(i[g]=o,h.push(g))}}h.length>l&&(l=h.length,a=o)}i.main=a,im.set(n,i)}let s=Math.floor(t/n.cell),r=Math.floor(e/n.cell);return!ti(n,s,r)&&i[r*n.nx+s]===i.main}function lb(n,t,e,i){let s=n.cell;for(let r=0;r<4;r++){let o=1e-4,a=0,l=0,c=Math.floor((t-i)/s),h=Math.floor((t+i)/s),u=Math.floor((e-i)/s),f=Math.floor((e+i)/s);for(let d=u;d<=f;d++)for(let m=c;m<=h;m++){if(!ti(n,m,d))continue;let x=Math.max(m*s,Math.min((m+1)*s,t)),g=Math.max(d*s,Math.min((d+1)*s,e)),p=t-x,v=e-g,y=Math.hypot(p,v);if(!(y>=i))if(y>1e-6)i-y>o&&(o=i-y,a=p/y*o,l=v/y*o);else return null}if(o<=1e-4)return[t,e];t+=a,e+=l}return oa(n,t,e)?[t,e]:null}function am(n,t,e,i,s){let r=Math.hypot(i,s);if(r<1e-7)return[t,e];if(!oa(n,t,e)){let d=null;for(let m=.05;m<2.5&&!d;m+=.05)for(let x=0;x<16&&!d;x++){let g=[t+Math.cos(x*.3927)*m,e+Math.sin(x*.3927)*m];oa(n,g[0],g[1])&&(d=g)}if(!d)return[t,e];[t,e]=d}let o=(d,m,x,g,p)=>{let v=Math.max(1,Math.ceil(p/.12)),y=p/v,M=[d,m];for(let E=0;E<v;E++){let T=lb(n,M[0]+x*y,M[1]+g*y,ab);if(!T)break;M=T}return M},a=i/r,l=s/r,c=o(t,e,a,l,r),h=(c[0]-t)*a+(c[1]-e)*l;if(h>r*.4)return c;let u=c,f=Math.max(0,h);for(let d of[.35,-.35,.75,-.75,1.15,-1.15]){let m=Math.cos(d),x=Math.sin(d),g=a*m-l*x,p=a*x+l*m,v=o(t,e,g,p,1.1),y=o(v[0],v[1],a,l,.9);if((y[0]-t)*a+(y[1]-e)*l<.95)continue;let E=o(t,e,g,p,r*.75),T=(E[0]-t)*a+(E[1]-e)*l;T>f+r*.05&&(u=E,f=T)}return u}var sm=new WeakMap;function cb(n){let t=sm.get(n);if(t)return t;t=new Float32Array(n.nx*n.nz).fill(0);let e=n.cell,i=Math.ceil(3/e);for(let s=0;s<n.nz;s++)for(let r=0;r<n.nx;r++){if(ti(n,r,s))continue;let o=3;for(let a=-i;a<=i;a++)for(let l=-i;l<=i;l++)if(ti(n,r+l,s+a)){let c=Math.max(0,Math.abs(l)-.5)*e,h=Math.max(0,Math.abs(a)-.5)*e,u=Math.hypot(c,h);u<o&&(o=u)}t[s*n.nx+r]=o}return sm.set(n,t),t}function Vc(n,t,e){let i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(i/.03));for(let r=1;r<s;r++){let o=r/s;if(!oa(n,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return!1}return!0}function lm(n,t,e){if(!n)return null;let i=n.cell,s=n.nx,r=n.nz,o=S=>[Math.floor(S[0]/i),Math.floor(S[1]/i)],[a,l]=o(t),[c,h]=o(e);if(ti(n,a,l)||ti(n,c,h))return null;let u=cb(n),f=s*r,d=new Float32Array(f).fill(1/0),m=new Int32Array(f).fill(-1),x=l*s+a,g=h*s+c,p=[],v=[],y=(S,A)=>{let R=p.length;for(p.push(S),v.push(A);R;){let C=R-1>>1;if(v[C]<=A)break;p[R]=p[C],v[R]=v[C],R=C}p[R]=S,v[R]=A},M=()=>{let S=p[0],A=p.pop(),R=v.pop();if(p.length){let C=0;for(;;){let L=2*C+1;if(L>=p.length||(L+1<p.length&&v[L+1]<v[L]&&L++,v[L]>=R))break;p[C]=p[L],v[C]=v[L],C=L}p[C]=A,v[C]=R}return S};d[x]=0,y(x,0);let E=new Uint8Array(f);for(;p.length;){let S=M();if(E[S])continue;if(E[S]=1,S===g)break;let A=S%s,R=(S-A)/s;for(let C=-1;C<=1;C++)for(let L=-1;L<=1;L++){if(!L&&!C||ti(n,A+L,R+C)||L&&C&&(ti(n,A+L,R)||ti(n,A,R+C)))continue;let P=(R+C)*s+A+L,U=d[S]+(L&&C?1.4142:1)*(1+.55*Math.max(0,1.1-u[P]));U<d[P]-1e-5&&(d[P]=U,m[P]=S,y(P,U+Math.hypot(A+L-c,R+C-h)))}}if(!E[g])return null;let T=[];for(let S=g;S!==-1;S=m[S])T.push([(S%s+.5)*i,(Math.floor(S/s)+.5)*i]);T.reverse(),T[0]=t.slice(),T[T.length-1]=e.slice(),T.length===1&&T.push(e.slice());let _=(S,A)=>{let R=Math.hypot(A[0]-S[0],A[1]-S[1]),C=Math.ceil(R/.4),L=3;for(let P=1;P<C;P++){let U=P/C;L=Math.min(L,u[Math.floor((S[1]+(A[1]-S[1])*U)/i)*s+Math.floor((S[0]+(A[0]-S[0])*U)/i)])}return L},b=[T[0]];for(let S=0;S<T.length-1;){let A=T.length-1;for(;A>S+1&&!Vc(n,T[S],T[A]);)A--;if(A>S+3&&A<T.length-1&&_(T[S],T[A])<.3){let R=A-1;for(;R>S+1&&_(T[S],T[R])<.3;)R--;R>S+1&&(A=R)}b.push(T[A]),S=A}return b}function hf(n,t,e=1.8){if(!t||t.length<3)return t;let i=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],l=Math.hypot(r[0]-o[0],r[1]-o[1]),c=Math.hypot(a[0]-o[0],a[1]-o[1]),h=Math.min(e,l*.48,c*.48),u=!1;for(;h>.2&&!u;h*=.55){let f=[o[0]+(r[0]-o[0])/l*h,o[1]+(r[1]-o[1])/l*h],d=[o[0]+(a[0]-o[0])/c*h,o[1]+(a[1]-o[1])/c*h],m=[];for(let x=0;x<=8;x++){let g=x/8,p=1-g;m.push([p*p*f[0]+2*p*g*o[0]+g*g*d[0],p*p*f[1]+2*p*g*o[1]+g*g*d[1]])}(!n||m.every(([x,g])=>oa(n,x,g))&&m.every((x,g)=>!g||Vc(n,m[g-1],x)))&&(i.push(...m),u=!0)}u||i.push(o)}return i.push(t[t.length-1]),i}var rm=new WeakMap;function cm(n){let t=rm.get(n);if(t)return t;let e=.25,i=1,s=Math.max(...n.rooms.map(f=>f.x+f.w))+2*i,r=Math.max(...n.rooms.map(f=>f.z+f.d))+2*i,o=Math.ceil(s/e),a=Math.ceil(r/e),l=new Uint8Array(o*a),c=n.base+3.6,h=n.base+6.4,u=n.walls||{};for(let f of[...u.inside||[],...u.front||[],...u.back||[],...u.left||[],...u.right||[],...n.detail||[]])if(!(String(f[6]).startsWith("glass")||f[1]>c||f[4]<h))for(let d=Math.max(0,Math.ceil((f[2]+i)/e-.5));d<=Math.min(a-1,Math.floor((f[5]+i)/e-.5));d++)for(let m=Math.max(0,Math.ceil((f[0]+i)/e-.5));m<=Math.min(o-1,Math.floor((f[3]+i)/e-.5));m++)l[d*o+m]=1;return t={c:e,pad:i,nx:o,nz:a,a:l},rm.set(n,t),t}var hm=(n,t,e)=>{let i=Math.floor((t+n.pad)/n.c),s=Math.floor((e+n.pad)/n.c);return i>=0&&s>=0&&i<n.nx&&s<n.nz&&n.a[s*n.nx+i]===1},om=(n,t,e)=>n.rooms.findIndex(i=>t>i.x&&t<i.x+i.w&&e>i.z&&e<i.z+i.d);function uf(n,t,e,i=240){let s=cm(n),r=new Set,o=om(n,t,e);o>=0&&r.add(o);let a=Math.hypot(s.nx,s.nz)*s.c;for(let l=0;l<i;l++){let c=l/i*Math.PI*2,h=Math.cos(c),u=Math.sin(c),f=o;for(let d=.2;d<a;d+=.2){let m=t+h*d,x=e+u*d;if(m<-1||x<-1||m>s.nx*s.c||x>s.nz*s.c||hm(s,m,x))break;let g=n.rooms[f];g&&m>g.x&&m<g.x+g.w&&x>g.z&&x<g.z+g.d||(f=om(n,m,x),f>=0&&r.add(f))}}return r}function um(n,t,e,i,s,r,o,a=70){let l=cm(n),c=n.walk,h=e-n.base,u=t,f=i;for(let d=.1;d<a;d+=.1){let m=t+s*d,x=i+o*d,g=h+r*d;if(g<=.02)return{x:m,z:x,floor:!0};let p=Math.floor(m/c.cell),v=Math.floor(x/c.cell);if(p<0||v<0||p>=c.nx||v>=c.nz||hm(l,m,x)||g>10)return{x:u,z:f,floor:!1};if(c.rows[v][p]==="2"&&g<2.4)return{x:u,z:f,floor:!1};c.rows[v][p]==="0"&&(u=m,f=x)}return{x:u,z:f,floor:!1}}var kc=class{constructor(){this.hz=60,this.div=1,this.at=0,this.was=0,this.gaps=[],this.err=0,this.known=!1}get rate(){return this.hz/this.div}due(t){if(this.was){let e=t-this.was;e>2&&e<60&&this.gaps.push(e)}if(this.was=t,this.gaps.length>=48){let e=this.gaps.sort((s,r)=>s-r)[12],i=[60,72,90,120,144,165].reduce((s,r)=>Math.abs(1e3/r-e)<Math.abs(1e3/s-e)?r:s);if(this.gaps=[],i!==this.hz||!this.known){let s=this.known?this.rate:60;this.hz=i,this.known=!0,this.div=Math.max(1,Math.round(i/Math.min(i,Math.max(30,s))))}}return t-this.at<(this.div-.5)*(1e3/this.hz)?!1:(this.at=t,!0)}even(t){let e=1/this.rate;if(t>.2)return this.err=0,t;let i=Math.max(1,Math.round(t/e)),s=Math.max(-.08*e,Math.min(.08*e,this.err+t-i*e));return this.err=Math.max(-e,Math.min(e,this.err+t-i*e-s)),i*e+s}ease(){return this.hz/(this.div+1)<29?!1:(this.div++,this.err=0,!0)}},zc=class{constructor(t,e=0){this.levels=t,this.level=e,this.t=0,this.n=0,this.good=0,this.ban={},this.clock=0,this.trail=[],this.capped=!1,this.skip=0}frame(t,e=60,i=!1){if(t*=e/60,this.clock+=t,t>.25)return this.t=this.n=0,null;if(this.skip>0)return this.skip--,null;if(this.t+=t,this.n++,this.t<.7)return null;let s=this.n/this.t;this.t=this.n=0;let r=this.level;if(s<46&&!this.capped){this.good=0;let o=this.trail[this.trail.length-2];o&&s<o.fps*1.12&&s>24?(this.capped=!0,this.level=o.level,this.trail=[]):r<this.levels-1?(this.trail.push({level:r,fps:s}),this.ban[r]=this.clock+45,this.level=Math.min(this.levels-1,r+(s<24?2:1))):this.slow=(this.slow||0)+1}else s<24&&r<this.levels-1?(this.good=0,this.capped=!1,this.level++):s<46?this.slow=(this.slow||0)+1:s>56&&(this.trail=[],this.slow=0,++this.good>=7&&!i&&r>0&&!(this.ban[r-1]>this.clock)&&(this.level--,this.good=0));return this.level===r?null:(this.skip=3,this.level)}};var fm=.9,dm=n=>Math.max(-fm,Math.min(fm,n)),pm,hb=typeof window!="undefined"&&((pm=window.matchMedia)==null?void 0:pm.call(window,"(prefers-reduced-motion: reduce)").matches),Gc=class{constructor(t){this.pts=t,this.at=[0];for(let e=1;e<t.length;e++)this.at.push(this.at[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.length=this.at[this.at.length-1]}point(t){let{pts:e,at:i}=this,s=e.length;if(t>=this.length){let a=e[s-2],l=e[s-1],c=Math.hypot(l[0]-a[0],l[1]-a[1])||1,h=t-this.length;return[l[0]+(l[0]-a[0])/c*h,l[1]+(l[1]-a[1])/c*h]}let r=1;for(;r<s-1&&i[r]<t;)r++;let o=Math.max(0,Math.min(1,(t-i[r-1])/(i[r]-i[r-1]||1e-6)));return[e[r-1][0]+(e[r][0]-e[r-1][0])*o,e[r-1][1]+(e[r][1]-e[r-1][1])*o]}},Wc=class{constructor(t,e,i,s){this.camera=t,this.dom=e,this.levels=s,this.active=!1,this.look={yaw:{at:0,v:0},pitch:{at:-.05,v:0},toYaw:0,toPitch:-.05,spin:0,nod:0,held:!1},this.floor=null,this.onStair=null,this.y=0,this.rise={at:0,v:0},this.move={x:0,y:0},this.vel={x:0,z:0},this.stride=0,this.sway=0,this.speed=4.6,this.guide=null,this.auto=null,this.turn=null,this._look(e),this._stick(i)}get yaw(){return this.look.yaw.at}set yaw(t){this.look.yaw.at=this.look.toYaw=t,this.look.yaw.v=this.look.spin=0}get pitch(){return this.look.pitch.at}set pitch(t){this.look.pitch.at=this.look.toPitch=t,this.look.pitch.v=this.look.nod=0}get busy(){let t=this.look;return!!(this.auto||this.guide||this.turn!=null||t.held||Math.abs(t.spin)+Math.abs(t.nod)>.01||Math.abs(t.yaw.v)+Math.abs(t.pitch.v)>.003||Math.hypot(this.vel.x,this.vel.z)>.02||Math.abs(this.move.x)+Math.abs(this.move.y)>.02||Math.abs(this.rise.at-this.y)>.004)}free(t,e,i){let s=t.walk;if(!s)return!1;let r=Math.floor(e/s.cell),o=Math.floor(i/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]==="0"}nearestFree(t,e,i){if(!t.walk)return[e,i];if(aa(t.walk,e,i))return[e,i];for(let s=.5;s<12;s+=.5)for(let r=0;r<Math.PI*2;r+=Math.PI/12){let o=e+Math.cos(r)*s,a=i+Math.sin(r)*s;if(aa(t.walk,o,a))return[o,a]}return[e,i]}clearance(t,e,i){let s=3;for(let r=0;r<8;r++){let o=r/8*Math.PI*2,a=Math.cos(o),l=Math.sin(o),c=.25;for(;c<s&&this.free(t,e+a*c,i+l*c);)c+=.25;s=Math.min(s,c)}return s}roomySpot(t,e,i){let[s,r]=this.nearestFree(t,e,i),o={x:s,pz:r,s:this.clearance(t,s,r)*2};if(o.s>=4)return[s,r];for(let a=.5;a<=3;a+=.5)for(let l=0;l<Math.PI*2;l+=Math.PI/8){let c=s+Math.cos(l)*a,h=r+Math.sin(l)*a;if(!this.free(t,c,h))continue;let u=this.clearance(t,c,h)*2-a*.6;u>o.s&&(o={x:c,pz:h,s:u})}return[o.x,o.pz]}enter(t,e,i){this.floor=t,this.eye=i,this.onStair=null,this.guide=null,this.auto=null,this.turn=null,this.vel={x:0,z:0};let s=e.w*e.d>2?this.bestSpot(t.F,e):null,[r,o]=s?[s.x,s.pz]:this.nearestFree(t.F,e.x+e.w/2,e.z+e.d/2);this.y=t.F.base,this.rise={at:this.y,v:0},this.camera.position.set(r,this.y+i,-o),this.yaw=s?s.yaw:this.bestView(t.F,r,o),this.pitch=this.tiltFor(e),this.active=!0,this._apply()}tiltFor(t){return(t&&t.w*t.d<60?-.26:-.07)-(this.camera.aspect<.8?.09:0)}seeThrough(t,e,i){let s=t.walk,r=Math.floor(e/s.cell),o=Math.floor(i/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]!=="1"}sight(t,e,i,s,r=40){let o=-Math.sin(s),a=Math.cos(s),l=0;for(;l<r&&this.seeThrough(t,e+o*l,i+a*l);)l+=.25;return l}bestSpot(t,e){if(e.type==="stairs"&&t.stair){let v=t.stair,y=lf(v,v.w/2,v.frame.L*.55),M=v.foot,E=null;for(let T=2;T<=8;T+=.5)for(let _=0;_<6.28;_+=.26){let b=M[0]+Math.cos(_)*T,S=M[1]+Math.sin(_)*T;if(!aa(t.walk,b,S)||this.sight(t,b,S,Math.atan2(-(M[0]-b),M[1]-S),T)<T-1.2)continue;let A=[y[0]-M[0],y[1]-M[1]],R=[M[0]-b,M[1]-S],C=(A[0]*R[0]+A[1]*R[1])/(Math.hypot(...A)*T||1),L=Math.atan2(-(y[0]-b),y[1]-S),P=[-.55,-.3,.3,.55].reduce((k,z)=>k+Math.min(1,this.sight(t,b,S,L+z,T)/T),0),U=C*5-Math.abs(T-5.5)+Math.min(1.5,this.clearance(t,b,S))+P*2;(!E||U>E.s)&&(E={x:b,pz:S,s:U})}if(E)return{x:E.x,pz:E.pz,yaw:Math.atan2(-(y[0]-E.x),y[1]-E.pz)}}let i=null,s=Math.max(1,Math.min(e.w,e.d)/7),r=[],o={bed:16,sofa:12,table:10,counter:9,tvunit:5,basin:9,desk:7,mandir:12,armchair:3,coffee:3,wardrobe:1,wc:5,plant:1,shelf:3,swing:9,fridge:2},a=t.items?t.items.filter(v=>t.rooms[v.room]&&t.rooms[v.room].x===e.x&&t.rooms[v.room].z===e.z):[],l=v=>{let y=v.r%360;return y===180?[0,-1]:y===0?[0,1]:y===90?[-1,0]:[1,0]};for(let v of a)if(o[v.k]){let y=l(v),M=v.k==="bed"?v.d/2-1.5:0;r.push({x:v.x+y[0]*M,z:v.z+y[1]*M,w:o[v.k],face:v.k==="bed"||v.k==="sofa"?y:null})}let c=(v,y,M)=>Math.abs(v-y)<.5||Math.abs(v-M)<.5;for(let v of t.openings||[]){let y=(v.a+v.b)/2,M=v.o==="h";(M?y>e.x&&y<e.x+e.w&&c(v.at,e.z,e.z+e.d):y>e.z&&y<e.z+e.d&&c(v.at,e.x,e.x+e.w))&&r.push({x:M?y:v.at,z:M?v.at:y,w:v.kind==="window"?e.w*e.d<60?2:5:-14})}r.some(v=>v.w>0)||(r.length=0);let h=v=>{let y=v.r%180!==0,M=(y?v.d:v.w)/2,E=(y?v.w:v.d)/2;return[v.x-M,v.z-E,v.x+M,v.z+E]},u=a.filter(v=>v.h>5).map(h),f=a.filter(v=>v.h>1&&v.h<=5).map(h),d=([v,y,M,E],T,_,b,S,A)=>{let R=0,C=A;for(let[L,P,U,k]of[[T,b,v,M],[_,S,y,E]]){if(Math.abs(P)<1e-6){if(L<U||L>k)return 1/0;continue}let z=(U-L)/P,$=(k-L)/P;R=Math.max(R,Math.min(z,$)),C=Math.min(C,Math.max(z,$))}return R<C?R:1/0},m=Math.atan(Math.tan((this.camera.aspect<.8?77:60)*Math.PI/360)*this.camera.aspect),x=Math.cos(Math.min(1.1,m*1.15)),g=Math.max(e.w,e.d),p=Math.min(13,g);for(let v=e.x+.9;v<=e.x+e.w-.9;v+=s)for(let y=e.z+.9;y<=e.z+e.d-.9;y+=s)if(!(!t.walk||!aa(t.walk,v,y)))for(let M=0;M<24;M++){let E=M/24*Math.PI*2,T=-Math.sin(E),_=Math.cos(E),b=0;for(let S of[-.35,0,.35]){let A=-Math.sin(E+S),R=Math.cos(E+S),C=Math.min(A>0?(e.x+e.w-v)/A:A<0?(e.x-v)/A:99,R>0?(e.z+e.d-y)/R:R<0?(e.z-y)/R:99),L=this.sight(t,v,y,E+S,30);b+=r.length?.8*Math.min(p,L,C)+.1*Math.min(6,Math.max(0,L-C)):S?Math.min(7,L):2.4*Math.min(24,L)}r.length||(b+=5*Math.min(4,this.sight(t,v,y,E+.5,4),this.sight(t,v,y,E-.5,4)));for(let S of[-.5,-.25,0,.25,.5]){let A=this.toLeaf(t,v,y,E+S);A<7&&(b-=7-A)}for(let S of f){let A=d(S,v,y,T,_,4);A<2.2&&(b-=(2.2-A)*3)}for(let S of u)for(let A of[-.25,0,.25]){let R=d(S,v,y,-Math.sin(E+A),Math.cos(E+A),6);R<5&&(b-=(5-R)*2)}for(let S of r){let A=S.x-v,R=S.z-y,C=Math.hypot(A,R)||.001,L=(T*A+_*R)/C;if(L<x||S.w>0&&u.some(U=>d(U,v,y,A/C,R/C,C-1.6)<1/0))continue;let P=Math.min(1,.45+.55*(L-x)/(1-x)*1.6);b+=S.w*(S.w<0?1:Math.min(1,Math.max(0,C-1)/Math.min(7,g*.62))*(S.face?.35+.65*Math.max(-1,(S.face[0]*A+S.face[1]*R)/C):1))*P}(!i||b>i.s)&&(i={s:b,x:v,pz:y,yaw:E})}return i}toLeaf(t,e,i,s){let r=-Math.sin(s),o=Math.cos(s),a=1/0;for(let[l,c,h,u]of t.leaves||[]){let f=h-l,d=u-c,m=r*d-o*f;if(Math.abs(m)<1e-6)continue;let x=((l-e)*d-(c-i)*f)/m,g=((l-e)*o-(c-i)*r)/m;x>0&&g>-.05&&g<1.05&&(a=Math.min(a,x))}return a}bestView(t,e,i){let s=0,r=-1;for(let o=0;o<36;o++){let a=o/36*Math.PI*2,l=0;for(let c of[-.45,-.22,0,.22,.45])l+=Math.min(18,this.sight(t,e,i,a+c));l>r+.5&&(r=l,s=a)}return s}route(t,e,i){return t.walk?lm(t.walk,this.nearestFree(t,e[0],e[1]),this.nearestFree(t,i[0],i[1])):null}goTo(t,e=null){if(!t||t.length<2)return e&&e(),!1;let i=new Gc(hf(this.floor.F.walk,t));return i.length<.4?(e&&e(),!1):(this.auto={trail:i,s:0,v:Math.hypot(this.vel.x,this.vel.z),then:e,end:t[t.length-1],look:!1},this.turn=null,!0)}get walking(){return!!this.auto}get destination(){return this.auto?this.auto.end:null}stopAuto(){this.auto=null,this.turn=null}_along(t,e,i,s){let r=t.trail.length-t.s,o=t.trail.point(t.s+s),a=t.trail.point(t.s),l=Math.hypot(o[0]-a[0],o[1]-a[1])>.2?cf(this.yaw,Math.atan2(-(o[0]-a[0]),o[1]-a[1])):0,c=t.look?1:Math.max(.12,Math.min(1,1.35-Math.abs(l)/1.5)),h=Math.min(i*c,Math.sqrt(10*Math.max(0,r))+.12);return t.v+=(h-t.v)*(1-Math.exp(-e*(h>t.v?3.2:9))),t.s=Math.min(t.trail.length,t.s+t.v*e),t.look||(this.look.toYaw=this.yaw+l),t.trail.length-t.s<.03}_auto(t){let e=this.auto,i=this._along(e,t,5.2,3.6),[s,r]=e.trail.point(e.s),o=this.camera.position;this.vel={x:(s-o.x)/Math.max(t,.001),z:(r+o.z)/Math.max(t,.001)},this.y=this.floor.F.base,this._place(s,r),e.look||(this.look.toPitch=this.tiltFor(null)),i&&(this.auto=null,this.vel={x:0,z:0},e.then&&e.then(),e.look&&(this.turn=null))}stairUp(t=this.floor){return(t==null?void 0:t.F.stair)||null}stairDown(t=this.floor){let e=this.levels().indexOf(t);return e>0?this.levels()[e-1].F.stair:null}levelAt(t){return this.levels()[t]||null}roomHere(){if(this.onStair)return{name:"Staircase",type:"stairs"};if(!this.floor)return null;let t=this.camera.position.x,e=-this.camera.position.z;return this.floor.F.rooms.find(i=>t>=i.x&&t<=i.x+i.w&&e>=i.z&&e<=i.z+i.d)||null}update(t){if(!this.active||!this.floor)return;let e=[this.camera.position.x,this.camera.position.z];for(let i=Math.min(t,.12);i>1e-5;i-=1/60)this._step(Math.min(i,1/60));this._see(t,Math.hypot(this.camera.position.x-e[0],this.camera.position.z-e[1]))}_step(t){if(this.guide)return this._guided(t);let{x:e,y:i}=this.move,s=Math.min(1.8,Math.hypot(e,i));if(this.auto&&s>.05&&(this.auto=null,this.turn=null),this.auto)return this._auto(t);s>.05&&(this.turn=null);let r=s>.05?this.speed*(s<=1?s**1.35:s):0,o=s>.05?1/s:0,a=-Math.sin(this.yaw),l=Math.cos(this.yaw),c=Math.cos(this.yaw),h=Math.sin(this.yaw),u=(a*-i+c*e)*o*r,f=(l*-i+h*e)*o*r,d=1-Math.exp(-t*(r?7:10));if(this.vel.x+=(u-this.vel.x)*d,this.vel.z+=(f-this.vel.z)*d,!r&&Math.hypot(this.vel.x,this.vel.z)<.03){this.vel.x=this.vel.z=0;return}let m=this.camera.position,x=m.x,g=-m.z,p=this.vel.x*t,v=this.vel.z*t,y=this._stairs(x,g,x+p,g+v);if(!y&&!this.onStair){let _=this.floor.F.walk?am(this.floor.F.walk,x,g,p,v):[x,g];y=Math.hypot(_[0]-x,_[1]-g)>Math.hypot(p,v)*.25,y&&(this.y=this.floor.F.base,this._place(_[0],_[1]))}if(!y){for(let[_,b]of[[p,0],[0,v]])if(this._stairs(x,g,x+_,g+b)){y=!0;break}}let M=1-Math.exp(-t*14),E=(m.x-x)/t,T=(-m.z-g)/t;this.vel.x+=(E-this.vel.x)*M,this.vel.z+=(T-this.vel.z)*M}_see(t,e){let i=this.look,s=.075;if(this.turn!=null)i.toYaw=this.yaw+cf(this.yaw,this.turn),s=.62,Math.abs(i.toYaw-this.yaw)<.004&&(this.turn=null);else if(this.auto&&!this.auto.look||this.guide&&!this.guide.look)s=.42;else if(!i.held&&(i.spin||i.nod)){i.toYaw+=i.spin*t,i.toPitch=dm(i.toPitch+i.nod*t);let o=Math.exp(-t*4.4);i.spin*=o,i.nod*=o,Math.abs(i.spin)+Math.abs(i.nod)<.02&&(i.spin=i.nod=0)}Hc(i.yaw,i.toYaw,s,t,s>.3?2.5:1/0),Hc(i.pitch,i.toPitch,Math.max(s,this.auto||this.guide?.6:0),t),Hc(this.rise,this.y,.14,t);let r=t>0?e/t:0;this.sway+=(Math.min(1,r/4)-this.sway)*(1-Math.exp(-t*5)),this.stride+=e*2.35,this.camera.position.y=this.rise.at+this.eye+(hb?0:.022*this.sway*Math.sin(this.stride)),this._apply()}_stairs(t,e,i,s){let r=[t,e],o=[i,s];if(this.onStair){let h=this.onStair.S,u=Bc(h,"stair",r,o);return!u||u.blocked?!1:(u.level==="below"?(this.floor=this.onStair.from,this.onStair=null):u.level==="above"&&(this.floor=this.onStair.to,this.onStair=null),this.y=u.y,this._place(i,s),!0)}let a=this.stairUp(),l=this.stairDown(),c=this.levels().indexOf(this.floor);if(a){let h=Bc(a,"below",r,o);if(h&&!h.blocked)return this.onStair={S:a,from:this.floor,to:this.levelAt(c+1)},this.y=h.y,this._place(i,s),!0}if(l){let h=Bc(l,"above",r,o);if(h&&!h.blocked)return this.onStair={S:l,from:this.levelAt(c-1),to:this.floor},this.floor=this.levelAt(c-1),this.y=h.y,this._place(i,s),!0}return!1}_place(t,e){this.camera.position.x=t,this.camera.position.z=-e}climb(t){let e=this.floor,i=this.levels().indexOf(e),s=t?this.stairUp():this.stairDown();if(!s)return!1;let r=nm(s,t).map(([u,f])=>lf(s,u,f)),o=[this.camera.position.x,-this.camera.position.z],a=[o,...r],l=Math.hypot(r[0][0]-o[0],r[0][1]-o[1]),c=t?e:this.levelAt(i-1),h=t?this.levelAt(i+1):e;return this.guide={S:s,up:t,trail:new Gc(hf(null,a,1.1)),s:0,v:0,first:l,start:t?c:h,end:t?h:c,reached:!1,look:!1},this.auto=null,this.turn=null,this.vel={x:0,z:0},this.onStair=null,!0}_guided(t){let e=this.guide,i=this._along(e,t,3.1,3),[s,r]=e.trail.point(e.s),{u:o,v:a}=Fc(e.S,s,r),l=e.s>=e.first-.3?Oc(e.S,o,a):null;l?(e.reached=!0,this.y=ra(e.S,l,a)):this.y=(e.reached?e.end:e.start).F.base,this._place(s,r),e.look||(this.look.toPitch=l==="F1"||l==="F2"?e.up?.14:-.34:-.06),i&&(this.floor=e.end,this.y=e.end.F.base,this.guide=null,this.onStair=null)}get guiding(){return!!this.guide}_apply(){let t=new yn(this.pitch,this.yaw,0,"YXZ");this.camera.quaternion.setFromEuler(t)}_look(t){let e=null;t.addEventListener("pointerdown",s=>{if(!(!this.active||e)){e={id:s.pointerId,x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t:performance.now(),vx:0,vy:0,drag:!1},this.look.spin=this.look.nod=0;try{t.setPointerCapture(s.pointerId)}catch{}}}),t.addEventListener("pointermove",s=>{if(!this.active||!e||s.pointerId!==e.id)return;if(!e.drag){if(Math.hypot(s.clientX-e.x0,s.clientY-e.y0)<6)return;e.drag=!0,e.x=s.clientX,e.y=s.clientY,e.t=performance.now(),this.look.held=!0,this.turn=null,this.look.toYaw=this.yaw,this.auto&&(this.auto.look=!0),this.guide&&(this.guide.look=!0);return}let r=Math.max(320,Math.min(900,t.clientWidth||360)),o=2.7/r,a=(s.clientX-e.x)*o,l=(s.clientY-e.y)*o*.8,c=performance.now(),h=Math.max(1,c-e.t)/1e3;this.look.toYaw+=a,this.look.toPitch=dm(this.look.toPitch+l);let u=Math.min(1,h*22);e.vx+=(a/h-e.vx)*u,e.vy+=(l/h-e.vy)*u,e.x=s.clientX,e.y=s.clientY,e.t=c});let i=s=>{if(!(!e||s&&s.pointerId!==e.id)){if(e.drag&&performance.now()-e.t<60){let r=(o,a)=>Math.max(-a,Math.min(a,o));this.look.spin=r(e.vx,7),this.look.nod=r(e.vy,2.5)}e=null,this.look.held=!1}};for(let s of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(s,i);window.addEventListener("blur",()=>i())}_stick(t){if(!t)return;let e=t.querySelector(".knob"),i=null,s=null,r=l=>{let c=t.getBoundingClientRect();s=s||[c.left+c.width/2,c.top+c.height/2];let h=l.clientX-s[0],u=l.clientY-s[1],f=c.width/2-14,d=Math.hypot(h,u);d>f&&(h*=f/d,u*=f/d),e.style.transform=`translate(${h}px, ${u}px)`;let m=Math.hypot(h,u)/f;this.move=m<.12?{x:0,y:0}:{x:h/f,y:u/f}};t.addEventListener("pointerdown",l=>{i=l.pointerId,s=null;try{t.setPointerCapture(i)}catch{}this.stopAuto(),this.look.toYaw=this.yaw,r(l),l.stopPropagation()}),t.addEventListener("pointermove",l=>{l.pointerId===i&&r(l)});let o=()=>{i=null,e.style.transform="",this.move={x:0,y:0}},a=l=>{l.pointerId===i&&o()};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a),window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()})}};var qc=new jt(new _e);qc.geometry.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));qc.frustumCulled=!1;var mm=new Si;mm.add(qc);var ub=new zs,fb="varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Yr=(n,t)=>new Qe({uniforms:Object.fromEntries(Object.entries(n).map(([e,i])=>[e,{value:i}])),vertexShader:fb,fragmentShader:`precision highp float; varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,toneMapped:!1}),ff=`uniform sampler2D tDepth; uniform vec2 clip, tanHalf;
float zOf(vec2 uv){ float d = texture2D(tDepth, uv).r; return clip.x * clip.y / (clip.y - d * (clip.y - clip.x)); }
`,db=ff+`uniform vec2 px; uniform float radius, turn;
vec3 at(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0) * tanHalf * z, -z); }
void main(){
  float z = zOf(vUv);
  if (z > 160.0) { gl_FragColor = vec4(1.0); return; }
  vec3 p = at(vUv, z);
  float zl = zOf(vUv - vec2(px.x, 0.0)), zr = zOf(vUv + vec2(px.x, 0.0)), zd = zOf(vUv - vec2(0.0, px.y)), zu = zOf(vUv + vec2(0.0, px.y));
  vec3 dx = abs(zl - z) < abs(zr - z) ? p - at(vUv - vec2(px.x, 0.0), zl) : at(vUv + vec2(px.x, 0.0), zr) - p;
  vec3 dy = abs(zd - z) < abs(zu - z) ? p - at(vUv - vec2(0.0, px.y), zd) : at(vUv + vec2(0.0, px.y), zu) - p;
  vec3 n = normalize(cross(dx, dy));
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + turn);
  vec2 reach = min(vec2(radius) / (tanHalf * z) * 0.5, vec2(0.22));
  float sum = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float k = (float(i) + 0.5) / float(SAMPLES), a = (float(i) * 2.39996 + noise * 6.28318);
    vec2 uv = vUv + vec2(cos(a), sin(a)) * reach * (0.12 + 0.88 * k);
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) continue;
    vec3 v = at(uv, zOf(uv)) - p; float d2 = dot(v, v), fall = max(0.0, 1.0 - d2 / (radius * radius));
    sum += fall * max(0.0, dot(v, n) - 0.012 * z * 0.12 - 0.012) / sqrt(d2 + 0.0004);
  }
  gl_FragColor = vec4(clamp(1.0 - 2.1 * sum / float(SAMPLES), 0.0, 1.0));
}`,pb=ff+`uniform sampler2D tMap; uniform vec2 dir;
void main(){ float z = zOf(vUv), w = 1.0, s = texture2D(tMap, vUv).r;
  for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 uv = vUv + dir * float(i); float k = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(zOf(uv) - z) * 7.0 / (0.35 + 0.05 * z)); s += texture2D(tMap, uv).r * k; w += k; }
  gl_FragColor = vec4(s / w); }`,mb=`uniform sampler2D tMap; uniform vec2 px; uniform float exposure;
void main(){ vec3 c = vec3(0.0); float w = 0.0;
  for (int j = -1; j <= 1; j += 2) for (int i = -1; i <= 1; i += 2) { vec3 q = min(texture2D(tMap, vUv + px * vec2(float(i), float(j))).rgb * exposure, vec3(24.0)); float k = 1.0 / (1.0 + max(q.r, max(q.g, q.b))); c += q * k; w += k; }
  c /= w; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.85, 2.6, l), 1.0); }`,gb="uniform sampler2D tMap; uniform vec2 px; void main(){ vec3 c = texture2D(tMap, vUv).rgb * 4.0; c += texture2D(tMap, vUv + px).rgb + texture2D(tMap, vUv - px).rgb + texture2D(tMap, vUv + vec2(px.x, -px.y)).rgb + texture2D(tMap, vUv - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }",xb=`uniform sampler2D tMap, tOwn; uniform vec2 px; uniform float mixIn; void main(){ vec2 o = px; vec3 c = texture2D(tMap, vUv + vec2(-o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(0.0, o.y * 2.0)).rgb + texture2D(tMap, vUv - vec2(0.0, o.y * 2.0)).rgb
  + 2.0 * (texture2D(tMap, vUv + o).rgb + texture2D(tMap, vUv - o).rgb + texture2D(tMap, vUv + vec2(o.x, -o.y)).rgb + texture2D(tMap, vUv - vec2(o.x, -o.y)).rgb); gl_FragColor = vec4(texture2D(tOwn, vUv).rgb + mixIn * c / 12.0, 1.0); }`,_b=ff+`uniform sampler2D tMap, tShade, tGlow; uniform vec2 px, spx; uniform float exposure, shade, glow, sharp, vig, seed;
vec3 agx(vec3 c){
  const mat3 I = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 O = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const mat3 A = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956)), B = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  c = I * (A * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  return clamp(B * pow(max(O * c, vec3(0.0)), vec3(2.2)), 0.0, 1.0);
}
float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  vec3 c = texture2D(tMap, vUv).rgb;
  if (sharp > 0.0) {
    vec3 a = texture2D(tMap, vUv + vec2(px.x, 0.0)).rgb, b = texture2D(tMap, vUv - vec2(px.x, 0.0)).rgb, d = texture2D(tMap, vUv + vec2(0.0, px.y)).rgb, e = texture2D(tMap, vUv - vec2(0.0, px.y)).rgb;
    float l = lum(c) * exposure, hi = max(l, max(max(lum(a), lum(b)), max(lum(d), lum(e))) * exposure);
    c = max(vec3(0.0), c + (c - (a + b + d + e) * 0.25) * sharp / (1.0 + 2.0 * hi));
  }
  if (shade > 0.0) {
    // the shade was worked out at half size: take it only from neighbours at this depth
    float z = zOf(vUv), w = 1e-4, s = 0.0; vec2 f = vUv / spx - 0.5, i = floor(f); f -= i;
    for (int k = 0; k < 4; k++) { vec2 o = vec2(float(k == 1 || k == 3), float(k > 1)), uv = (i + o + 0.5) * spx; float q = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) / (0.02 + abs(zOf(uv) - z)); s += texture2D(tShade, uv).r * q; w += q; }
    float ao = mix(1.0, s / w, shade);
    // light finds its way back into a corner of a bright room, warmed by the walls
    vec3 al = clamp(c / (0.35 + max(c.r, max(c.g, c.b))), 0.0, 0.85); c *= ao / (1.0 - al * (1.0 - ao) * 0.7);
  }
  c = c * exposure + texture2D(tGlow, vUv).rgb * glow;
  vec2 q = vUv - 0.5; c *= 1.0 - vig * smoothstep(0.12, 0.72, dot(q, q) * 1.5);
  c = agx(c);
  c = pow(c, vec3(1.32)) * 1.16; float l = lum(c); c = clamp(mix(vec3(l), c, 1.06), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy + seed, vec2(0.06711056, 0.00583715)))) - 0.5) / 220.0;
  gl_FragColor = vec4(c, 1.0);
}`,Xc=class{constructor(t,{phone:e=!1}={}){this.r=t,this.w=this.h=1,this.scale=1,this.shade=!0,this.glow=!0;let i=(o={})=>new ln(1,1,{type:pn,depthBuffer:!1,minFilter:Oe,magFilter:Oe,...o});this.main=i({depthBuffer:!0,samples:4,depthTexture:new pi(1,1,Xn)}),this.ao=[i({type:Ke,minFilter:Ee,magFilter:Ee}),i({type:Ke,minFilter:Ee,magFilter:Ee})],this.down=[0,1,2,3].map(()=>i()),this.up=[0,1,2].map(()=>i());let s=()=>new St,r={tDepth:null,clip:s(),tanHalf:s()};this.p={shade:Yr({...r,px:s(),radius:1.35,turn:0},db.replace(/SAMPLES/g,e?"9":"14")),soften:Yr({...r,tMap:null,dir:s()},pb),bright:Yr({tMap:null,px:s(),exposure:1},mb),down:Yr({tMap:null,px:s()},gb),up:Yr({tMap:null,tOwn:null,px:s(),mixIn:1},xb),print:Yr({...r,tMap:null,tShade:null,tGlow:null,px:s(),spx:s(),exposure:1,shade:0,glow:0,sharp:0,vig:0,seed:0},_b)};for(let o of Object.values(this.p))o.uniforms.clip&&(o.uniforms.clip.value=this.p.shade.uniforms.clip.value,o.uniforms.tanHalf.value=this.p.shade.uniforms.tanHalf.value);this.black=new jn(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,i=this.scale){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e));let s=Math.max(1,Math.round(t*i)),r=Math.max(1,Math.round(e*i));if(this.w=t,this.h=e,this.scale=i,!(this.main.width===s&&this.main.height===r)){this.main.setSize(s,r);for(let o of this.ao)o.setSize(Math.max(1,s>>1),Math.max(1,r>>1));this.down.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2))),this.up.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2)))}}_go(t,e){qc.material=t,this.r.setRenderTarget(e),this.r.render(mm,ub)}render(t,e,{exposure:i=1,shade:s=.7,glow:r=.05,vig:o=.16}={}){let a=this.r,l=this.p,c=this.main;a.setRenderTarget(c),a.render(t,e);let h=l.shade.uniforms,u=c.depthTexture,f=this.shade&&s>0,d=this.glow&&r>0;h.clip.value.set(e.near,e.far);let m=Math.tan(Ei.degToRad(e.fov)/2)/e.zoom;if(h.tanHalf.value.set(m*e.aspect,m),f){let[g,p]=this.ao;h.tDepth.value=u,h.px.value.set(1/c.width,1/c.height),this._go(l.shade,g);let v=l.soften.uniforms;v.tDepth.value=u,v.tMap.value=g.texture,v.dir.value.set(1/g.width,0),this._go(l.soften,p),v.tMap.value=p.texture,v.dir.value.set(0,1/g.height),this._go(l.soften,g)}if(d){let g=this.down,p=this.up,v=l.bright.uniforms,y=l.down.uniforms,M=l.up.uniforms;v.tMap.value=c.texture,v.px.value.set(1/c.width,1/c.height),v.exposure.value=i,this._go(l.bright,g[0]);for(let T=1;T<g.length;T++)y.tMap.value=g[T-1].texture,y.px.value.set(1/g[T-1].width,1/g[T-1].height),this._go(l.down,g[T]);let E=g[3];for(let T=2;T>=0;T--)M.tMap.value=E.texture,M.tOwn.value=g[T].texture,M.px.value.set(.5/E.width,.5/E.height),this._go(l.up,p[T]),E=p[T]}let x=l.print.uniforms;x.tMap.value=c.texture,x.tDepth.value=u,x.tShade.value=this.ao[0].texture,x.tGlow.value=d?this.up[0].texture:this.black,x.px.value.set(1/c.width,1/c.height),x.spx.value.set(1/this.ao[0].width,1/this.ao[0].height),x.exposure.value=i,x.shade.value=f?s:0,x.glow.value=d?r:0,x.vig.value=o,x.sharp.value=.35+.9*Math.max(0,1-this.scale),x.seed.value=(x.seed.value+5.588238)%64,this._go(l.print,null)}dispose(){for(let t of[this.main,...this.ao,...this.down,...this.up])t.dispose();for(let t of Object.values(this.p))t.dispose()}};var df=[["Soft white","#F7F4EC"],["Ivory","#F2E8D5"],["Cream","#EFDDB8"],["Sand","#DDC9A6"],["Oat","#D8CDBB"],["Mushroom","#B8A996"],["Clay","#C98A66"],["Terracotta","#B5633F"],["Brick","#8C4030"],["Blush","#E8CFC2"],["Turmeric","#D9A441"],["Lime wash","#E4E6C9"],["Sage","#A9B79C"],["Olive","#7C805A"],["Forest","#3D5A48"],["Teal","#2F6468"],["Sky","#C6D8E2"],["Slate blue","#6A8496"],["Indigo","#33465F"],["Pearl grey","#DAD9D5"],["Dove","#A7A6A2"],["Charcoal","#46474A"],["Lavender","#CFC8DA"],["Plum","#6A4356"]],Yc=[["Linen","#E4DDD0"],["Oat","#CDBFA9"],["Camel","#B58A5E"],["Rust","#A8552F"],["Maroon","#7A2F2B"],["Mustard","#C9962F"],["Sage","#A9B79C"],["Olive","#74774F"],["Bottle green","#2F5545"],["Teal","#2E6A70"],["Sky","#9DB7C6"],["Navy","#2F4058"],["Grey","#8E8E8C"],["Charcoal","#4B4B4D"],["Blush","#D9B3A3"],["White","#F1EEE6"]],vb=[["White oak","#C8A478"],["Oak","#B98A5C"],["Honey teak","#A8744A"],["Teak","#8A5A38"],["Walnut","#6F452B"],["Rosewood","#52291C"],["Wenge","#3A2A21"],["White duco","#EDE9E0"],["Grey ash","#9A9186"],["Sage duco","#94A58E"]],yb=[["White","#F1EEE6"],["Cream","#E8DCC4"],["Sage","#94A58E"],["Forest","#3F5C4A"],["Slate blue","#516B7A"],["Navy","#2F3F55"],["Charcoal","#3F4042"],["Clay","#C07A55"],["Turmeric","#D3A048"],["Walnut","#7A4E33"],["Wine","#6E2F36"],["Grey","#A9A7A2"]],Mb=[["Teak","#6E4A2E"],["Walnut","#4A3428"],["Terracotta","#B4532A"],["Red oxide","#8E3527"],["Charcoal","#3B3F44"],["Slate","#3E5568"],["Deep blue","#245A7A"],["Forest","#3D5A48"],["Olive","#6C6F45"],["Turmeric","#C98F2C"],["Stone","#A2937E"],["White","#EFECE5"]],bb={frontWall:{"":"Plain",stone:"Stone",brick:"Brick",concrete:"Bare concrete",wood:"Wood",laterite:"Laterite",accent:"Painted"},rail:{glass:"Glass",ms:"Steel bars",slats:"Wood slats",jaali:"Jaali",balustrade:"Balusters",solid:"Solid wall"},windows:{chajja:"With sunshade",box:"Boxed frame",slim:"Slim lines",tile:"Tiled hood",arch:"Arched",shutter:"Shutters",jharokha:"Jharokha"},roof:{flat:"Flat terrace",hip:"Sloped, four sides",gable:"Sloped, two sides",kerala:"Kerala roof"},screen:{"":"None",wood:"Wood louvers",acp:"Metal louvers",accent:"Painted louvers",jaali:"Jaali screen"}},Sb={stone:"#a39a8c",brick:"#a4553a",concrete:"#a9a49c",wood:"#8a5a35",laterite:"#9d4e36",accent:"#7a5a44",glass:"#bfdce3",ms:"#3b3a38",slats:"#8a5a36",jaali:"#c46a43",balustrade:"#efe8da",solid:"#e8e1d4",acp:"#3a3f46"},la=.37,wb=new Set(["counter","uppers","wc","basin","shower","car","scooter"]),pf=new Set(["sofa","chaise","bed","wardrobe","tvunit","nightstand","dresser","desk","shelf","console","mandir","fridge","washer","armchair"]),gm={sofa:[4.5,8.5],wardrobe:[3,10],table:[3,8],rug:[4,11],shelf:[2,8],tvunit:[4,8],bed:[3.2,6.6],desk:[3,7],console:[2.4,6],mandir:[1.8,4.5]},Eb={looks:"Looks",wall:"Walls",feature:"Feature wall",floor:"Floor",curtain:"Curtains",items:"Furniture",sofa:"Sofa",bed:"Bed",wood:"Woodwork",kitchen:"Kitchen",rug:"Rug",style:"Style",palette:"Colours",paint:"Wall colour",trim:"Trim",frontWall:"Wall by the door",rail:"Railings",windows:"Windows",roof:"Roof",screen:"Screens",idea:"Your idea"},ca={turn:'<svg viewBox="0 0 24 24"><path d="M19.5 12a7.5 7.5 0 1 1-2.3-5.4"/><path d="M19.8 3.2v4.3h-4.3"/></svg>',out:'<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7"/></svg>',more:'<svg viewBox="0 0 24 24"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>',less:'<svg viewBox="0 0 24 24"><path d="M2 12h7M22 12h-7M6 8.5 9.5 12 6 15.5M18 8.5 14.5 12l3.5 3.5"/></svg>'},er=n=>JSON.parse(JSON.stringify(n)),ha=n=>n.r%180===0?[n.w,n.d]:[n.d,n.w];function xm(n){let t=w=>document.getElementById(w),e=t("diy"),i=t("diy-row"),s=t("diy-tabs"),r=t("diy-idea"),o=!1,a=null,l="",c=!1,h=null,u=null,f=[],d=null,m=null,x=null,g=null,p=null,v=new Map,y=()=>n.S,M=()=>n.mode!=="outside",E=()=>y().floors[h[0]],T=()=>E().rooms[h[1]],_=w=>{let D=new Map;return(V,B,Y,G)=>{let W=V?w.rooms.indexOf(V.r):-1;return W<0?null:(D.has(W)||D.set(W,na(u,w,W)),M0(D.get(W),B,Y,G))}},b=(w,D)=>w.items.filter(V=>V.room===D);function S(w,D){let V=D?u:null;u=V||(w.decor?er(w.decor):{all:{},rooms:{}}),u.all=u.all||{},u.rooms=u.rooms||{},m=w.floors.map(B=>B.items?B.rooms.map((Y,G)=>er(B.asPlanned&&B.asPlanned[G]||b(B,G))):null),V||(f=[],Fe=[],h=null),te=null,v.clear(),g=null,Z(),J(),qu(w,u),Gu(w,u)}function A(w,{back:D=!1,still:V=!1}={}){!D&&!V&&(f.push(er(u)),f.length>40&&f.shift()),u=w,J(D||V);let B=y(),Y=new Set;B.floors.forEach((G,W)=>{G.items&&G.rooms.forEach((q,st)=>{let F=u.rooms[xs(G,q)],et=F&&F.items&&Math.abs(F.size[0]-q.w)<.11&&Math.abs(F.size[1]-q.d)<.11?F.items.map(ht=>({...ht,x:q.x+ht.x,z:q.z+ht.z,room:st})):m[W][st].map(ht=>({...ht,room:st})),K=ht=>ht.map(ut=>[ut.k,ut.x.toFixed(2),ut.z.toFixed(2),ut.r,ut.w,ut.d]).join("|");K(b(G,st))!==K(et)&&(G.items=[...G.items.filter(ht=>ht.room!==st),...et],Y.add(W),n.restamp(W,st))})});for(let G of qu(B,u))n.relay(G);Gu(B,u),n.built.floors.forEach((G,W)=>Y.has(W)?R(W):Q0(G.parts,_(G.F))),n.changed(),Y.size&&n.rebake(),V||C(),xt()}function R(w){let D=n.built.floors[w],V=n.built,B=V.points,Y={},G=null,W=(function*(){G=yield*of(y(),D.F,n.M,B,_(D.F)),yield,yield*B.pouring(G.lit)})();v.set(w,Y);let q=()=>{if(v.get(w)!==Y||n.built!==V)return G&&n.dispose(G.group);let st=performance.now(),F=!1;for(;!F&&performance.now()-st<7;)F=W.next().done;if(!F)return void setTimeout(q,0);v.delete(w);let et=D.furniture;B.meshes=B.meshes.filter(K=>K.mesh.parent!==et);for(let K of G.lit)B.add(K.mesh,K.ranges);D.content.add(G.group),D.content.remove(et),D.furniture=G.group,D.parts=G.parts,n.dispose(et),Z(),n.changed()};q()}function C(){clearTimeout(x),x=setTimeout(L,60)}function L(){clearTimeout(x),x=null;let w=!u.theme&&!Object.keys(u.all).length&&!Object.keys(u.rooms).length;n.post({type:"decor",decor:w?null:u})}let P=w=>{let D=er(u);w(D);for(let V in D.rooms)Object.keys(D.rooms[V]).length||delete D.rooms[V];A(D)};function U(w,D){if(c)return P(B=>{delete B.theme,D==null?delete B.all[w]:B.all[w]=D;for(let Y of Object.values(B.rooms))delete Y[w],w==="feature"&&delete Y.side});let V=xs(E(),T());P(B=>{let Y=B.rooms[V]||(B.rooms[V]={});D==null?(delete Y[w],w==="feature"&&delete Y.side):Y[w]=D})}function k(w){let D=w?w.look:null,V=["wall","feature","side","floor","curtain","sofa","bed","wood","kitchen","rug"];if(c)return P(Y=>{w?Y.theme=w.id:delete Y.theme,Y.all=D?{...D}:{};for(let G of Object.values(Y.rooms))for(let W of V)delete G[W]});let B=xs(E(),T());P(Y=>{let G=Y.rooms[B]||{},W=G.items?{size:G.size,items:G.items}:{};Y.rooms[B]={...W,...D?y0(D,T().type):{}}})}let z=new jt(new fn(1,1),new Qe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:{value:new St(1,1)},ink:{value:new mt("#e8b04a")}},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 q; uniform vec2 size; uniform vec3 ink; void main(){ vec2 e = min(q, 1.0 - q) * size; float d = min(e.x, e.y); gl_FragColor = vec4(ink, d < 0.11 ? 0.95 : 0.16); }"}));z.rotation.x=-Math.PI/2,z.renderOrder=11,z.visible=!1;let $=()=>{if(!d){z.visible=!1;return}let w=d.p,[D,V]=ha(w),B=y().floors[d.fi];z.visible=!0,z.position.set(w.x,B.base+.08,-w.z),z.scale.set(D+.3,V+.3,1),z.material.uniforms.size.value.set(D+.3,V+.3),z.material.uniforms.ink.value.set(d.bad?"#e0503a":"#e8b04a"),z.parent!==n.scene&&n.scene.add(z)};function Z(){p&&!g&&(n.scene.remove(p.g),p.g.traverse(w=>w.geometry&&w.geometry.dispose()),p=null)}function J(w=!0){(w||!d)&&(d=null),g=null,$()}function rt(){Z();let w=d.p,D=n.built.floors[d.fi],V=n.built.points,B=new Yn,Y=V.room(D.F,w.room),G=new Re,W=[];B.tint=_(D.F),G0(B,D.F,w,Y);for(let{slot:q,geometry:st,ranges:F}of B.meshes()){let et=new jt(st,vs(n.M.f[q]||n.M.f.matt,"point"));et.castShadow=et.receiveShadow=!0,G.add(et),W.push({mesh:et,ranges:F})}for(let q of V.pouring(W));for(let q of G.children)q.geometry.translate(-w.x,0,w.z),q.frustumCulled=!1;if(p={g:G,r0:w.r},dt(),n.scene.add(G),!d.fresh)for(let{geometry:q,parts:st}of D.parts){let F=q.attributes.position,et=!1;for(let K of st)if(K.item===d.i){et=!0;for(let ht=K.start;ht<K.start+K.count;ht++)F.setXYZ(ht,w.x,-9,-w.z)}et&&(F.needsUpdate=!0)}}function dt(){if(!p)return;let w=d.p;p.g.position.set(w.x,0,-w.z),p.g.rotation.y=(w.r-p.r0)*Math.PI/180,n.changed(!1)}function Rt(w,D,V){if(D.k==="rug")return!0;let[B,Y]=ha(D),G=[D.x-B/2+.05,D.z-Y/2+.05,D.x+B/2-.05,D.z+Y/2-.05],W=q=>G[0]<q[2]&&G[2]>q[0]&&G[1]<q[3]&&G[3]>q[1];for(let q=0;q<w.items.length;q++){let st=w.items[q];if(q===V||st.room!==D.room||st.k==="rug"||st.k==="uppers")continue;let[F,et]=ha(st);if(W([st.x-F/2,st.z-et/2,st.x+F/2,st.z+et/2]))return!1}for(let q of w.openings||[])if(q.kind!=="window"&&W(q.o==="h"?[q.a,q.at-1.9,q.b,q.at+1.9]:[q.at-1.9,q.a,q.at+1.9,q.b]))return!1;return!0}function tt(w,D,V=!0){let B=(st,F)=>{let et=[st-D.x,D.x+D.w-st,F-D.z,D.z+D.d-F],K=Math.min(...et);return[et.indexOf(K),K]};if(V&&pf.has(w.k)){let[st,F]=B(w.x,w.z);F<w.d/2+la+.9&&(w.r=[90,270,180,0][st])}let[Y,G]=ha(w),W=[D.x+la+Y/2,D.x+D.w-la-Y/2],q=[D.z+la+G/2,D.z+D.d-la-G/2];if(W[0]>W[1]||q[0]>q[1])return!1;w.x=Math.max(W[0],Math.min(W[1],w.x)),w.z=Math.max(q[0],Math.min(q[1],w.z));for(let st of W)Math.abs(w.x-st)<.45&&(w.x=st);for(let st of q)Math.abs(w.z-st)<.45&&(w.z=st);return!0}function it(w,D,V){let B=w.rooms[D],Y=W=>Math.round(W*100)/100,G=xs(w,B);P(W=>{let q=W.rooms[G]||(W.rooms[G]={});q.size=[Y(B.w),Y(B.d)],q.items=V.map(st=>({k:st.k,x:Y(st.x-B.x),z:Y(st.z-B.z),w:Y(st.w),d:Y(st.d),h:Y(st.h),r:st.r,...st.m?{m:1}:{}}))})}function lt(){let{p:w,i:D,fi:V,fresh:B}=d,Y=y().floors[V],G=w.room,W=Y.items.filter(F=>F.room===G),q=B?W.length:W.indexOf(Y.items[D]);B?W.push(w):W[q]=w,it(Y,G,W);let st=Y.items.filter(F=>F.room===G)[q];p&&!v.has(V)&&R(V),st&&(d={p:{...st},i:Y.items.indexOf(st),fi:V},$(),xt())}let gt={turn(){let w={...d.p,r:(d.p.r+270)%360};if(!tt(w,T(),!1)||!Rt(E(),w,d.i))return n.hint("No space to turn it here. Slide it first.");d.p=w,rt(),dt(),lt()},size(w){let D={...d.p},[V,B]=gm[D.k];if(D.w=Math.max(V,Math.min(B,Math.round((D.w+w)*2)/2)),D.w===d.p.w)return n.hint(w>0?"That is as wide as it comes":"That is as narrow as it comes");if(!tt(D,T(),!1)||!Rt(E(),D,d.i))return n.hint("No space to make it wider here");d.p=D,lt()},out(){let w=E(),D=w.items[d.i],V=b(w,h[1]).filter(B=>B!==D);d=null,$(),it(w,h[1],V),n.hint("Taken out. Undo brings it back.")},add(w){let D=E(),V=T(),B={k:w.k,w:w.w,d:w.d,h:w.h,r:0,room:h[1]},Y=[];if(pf.has(w.k))for(let[G,W,q,st]of[[0,null,V.z+V.d,"x"],[180,null,V.z,"x"],[90,V.x,null,"z"],[270,V.x+V.w,null,"z"]]){let F=st==="x"?V.w:V.d,et=st==="x"?V.x:V.z;for(let K=.5;K<F;K+=.5)Y.push({...B,r:G,x:W!=null?W:et+K,z:q!=null?q:et+K,off:Math.abs(K-F/2)})}else for(let G=.5;G<V.w;G+=.5)for(let W=.5;W<V.d;W+=.5){let q=Math.min(G,V.w-G)+Math.min(W,V.d-W);Y.push({...B,x:V.x+G,z:V.z+W,off:w.k==="rug"||w.k==="table"||w.k==="coffee"?-Math.min(G,V.w-G)-Math.min(W,V.d-W):q})}Y.sort((G,W)=>G.off-W.off);for(let G of Y){let{off:W,...q}=G;if(tt(q,V,!1)&&Rt(D,q,-1))return d={p:q,i:-1,fi:h[0],fresh:!0},rt(),lt()}n.hint(`No clear space for a ${w.name.toLowerCase()} in this room`)}},ct=new Vs,Dt=new Fn,de=new O,Bt=new Pn(new O(0,1,0),0);function re(w){let D=n.dom.getBoundingClientRect();ct.setFromCamera(new St((w.clientX-D.left)/D.width*2-1,-((w.clientY-D.top)/D.height)*2+1),n.camera)}function pe(w,D){let V=y().floors[w],B=null;return V.items.forEach((Y,G)=>{var et;if(Y.room!==D)return;let[W,q]=ha(Y),st=(et=Y.y)!=null?et:V.base;Dt.min.set(Y.x-W/2-.15,st,-Y.z-q/2-.15),Dt.max.set(Y.x+W/2+.15,st+Math.max(.3,Y.h),-Y.z+q/2+.15);let F=ct.ray.intersectBox(Dt,de);if(F){let K=F.distanceTo(ct.ray.origin)+(Y.k==="rug"?60:0);(!B||K<B.far)&&(B={i:G,p:Y,far:K})}}),B}let Kt=w=>(Bt.constant=-y().floors[w].base,ct.ray.intersectPlane(Bt,de)?[de.x,-de.z]:null);n.dom.parentElement.addEventListener("pointerdown",w=>{if(!o||l!=="items"||!M()||!w.isPrimary||w.target!==n.dom||!h||g)return;re(w);let D=pe(...h);if(!D)return;if(wb.has(D.p.k)){n.hint(D.p.k==="car"||D.p.k==="scooter"?"This stays in its parking":"This stays where its pipes are");return}w.stopPropagation(),(!d||d.i!==D.i||d.fi!==h[0])&&(d={p:{...D.p},i:D.i,fi:h[0]},$(),xt());let V=Kt(h[0]);g={id:w.pointerId,from:[w.clientX,w.clientY],off:V?[d.p.x-V[0],d.p.z-V[1]]:[0,0],was:{...d.p},on:!1}},!0),window.addEventListener("pointermove",w=>{if(!g||w.pointerId!==g.id)return;if(!g.on){if(Math.hypot(w.clientX-g.from[0],w.clientY-g.from[1])<6)return;g.on=!0,rt()}re(w);let D=Kt(d.fi);if(!D)return;let V={...d.p,x:D[0]+g.off[0],z:D[1]+g.off[1]};tt(V,y().floors[d.fi].rooms[V.room])&&(d.p=V),d.bad=!Rt(y().floors[d.fi],d.p,d.i),dt(),$()});let Xe=w=>{if(!g||w.pointerId!==g.id)return;let D=g;if(g=null,!!D.on){if(d.bad||w.type==="pointercancel"){d.p=D.was,d.bad=!1,dt(),$(),R(d.fi),w.type!=="pointercancel"&&n.hint("Something is already there, or it blocks a door");return}lt()}};window.addEventListener("pointerup",Xe),window.addEventListener("pointercancel",Xe);let te=null,Fe=[],ae=()=>y().elevation,Un=()=>(te||(te={style:ae().id,overrides:er(ae().overrides||{})}),te);function Ae(w,D){let V=Un();Fe.push(er(V)),w.style?te={style:w.style,overrides:{}}:te={style:V.style,overrides:{...V.overrides,...w}},D?n.restyle(te,w.style?`Building the ${D} front\u2026`:"Changing the front\u2026"):hn(),xt()}function hn(){let w={...ae().palette,...te.overrides.palette||{}};n.palette(w),clearTimeout(hn.t),hn.t=setTimeout(()=>n.post({type:"elevation",quiet:!0,style:te.style,overrides:te.overrides}),500)}let Je=()=>({...ae().palette,...Un().overrides.palette||{}}),le=(w,D,V="")=>{let B=document.createElement("button");return B.innerHTML=w,B.className=V,B.onclick=D,B},X=(w,D,V,B)=>le(`<i style="background:${D}"></i><span>${w}</span>`,B,`sw${V?" on":""}`),je=(w,D)=>String(w||"").toLowerCase()===String(D||"").toLowerCase();function Me(){if(!M()){let V=ae().now||{},B=["style","palette","paint","trim"];for(let Y of["frontWall","screen"])V[Y]!=null&&B.push(Y);return[...B,"rail","windows","roof","idea"]}let w=(...V)=>c?!0:b(E(),h[1]).some(B=>V.includes(B.k)),D=["looks","wall","feature","floor"];return(c||(E().openings||[]).some(V=>V.kind==="window"))&&D.push("curtain"),c||D.push("items"),w("sofa","chaise","armchair","chair","swing")&&D.push("sofa"),w("bed")&&D.push("bed"),w("counter")&&D.push("kitchen"),D.push("wood"),w("rug")&&D.push("rug"),D}function ge(w,D,V,B){V&&i.append(le('<i class="none"></i><span>As designed</span>',()=>B(null),`sw${D?"":" on"}`));for(let[Y,G]of w)i.append(X(Y,G,je(D,G),()=>B(G)))}function xt(){if(!o)return;let w=Me();w.includes(l)||(l=w[0]);let D=i.dataset.tab===l+c+(h||"")?i.scrollLeft:0;i.dataset.tab=l+c+(h||""),a=M(),t("diy-name").textContent=M()?c?"Whole house":T().name:"Front of the house",t("diy-scope").hidden=!M();for(let B of t("diy-scope").children)B.classList.toggle("on",B.dataset.all==="1"===c);if(t("diy-undo").disabled=!(M()?f:Fe).length,s.dataset.list!==w.join()){s.dataset.list=w.join(),s.innerHTML="";for(let B of w){let Y=le(Eb[B],()=>{l=B,B!=="items"&&(d=null,$()),xt(),Y.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),B==="items"&&n.hint("Touch a piece and slide it")});Y.dataset.k=B,s.append(Y)}}for(let B of s.children)B.classList.toggle("on",B.dataset.k===l);i.innerHTML="",i.className="diy-row";let V=y().diy||{themes:[],floors:[],pieces:[]};if(M()){let B=c?u.all:na(u,E(),h[1]);if(l==="looks"){i.append(le('<em><i class="none"></i></em><b>As designed</b>',()=>k(null),`look${(c?u.theme||Object.keys(u.all).length:B.wall||B.floor)?"":" on"}`));for(let Y of V.themes)i.append(le(`<em>${["wall","feature","sofa","wood"].map(G=>`<i style="background:${Y.look[G]}"></i>`).join("")}</em><b>${Y.name}</b>`,()=>k(Y),`look${(c?u.theme===Y.id:je(B.wall,Y.look.wall)&&je(B.wood,Y.look.wood))?" on":""}`))}else if(l==="floor"){i.append(le('<i class="none"></i><span>As designed</span>',()=>U("floor",null),`sw wide${B.floor?"":" on"}`));for(let Y of V.floors)i.append(le(`<i style="background:${Y.colour}"></i><span>${Y.name}</span>`,()=>U("floor",Y.k),`sw wide${B.floor===Y.k?" on":""}`))}else if(l==="feature"){!c&&B.feature&&i.append(le(`${ca.turn}<span>Other wall</span>`,()=>{let Y=(B.side+1)%4;P(G=>{let W=G.rooms[xs(E(),T())]||(G.rooms[xs(E(),T())]={});W.feature=B.feature,W.side=Y})},"do")),i.append(le('<i class="none"></i><span>None</span>',()=>U("feature",c?null:""),`sw${B.feature?"":" on"}`));for(let[Y,G]of df)i.append(X(Y,G,je(B.feature,G),()=>U("feature",G)))}else l==="items"?Ve(V.pieces):ge({wall:df,curtain:Yc,sofa:Yc,bed:Yc,rug:Yc,wood:vb,kitchen:yb}[l],B[l],!0,Y=>U(l,Y))}else{let B=Un(),Y=ae().now||{};if(l==="style")for(let G of ae().styles||[])i.append(le(`<em>${G.colors.map(W=>`<i style="background:${W}"></i>`).join("")}</em><b>${G.name}</b><small>${G.region}</small>`,()=>Ae({style:G.id},G.name),`look${G.id===ae().id?" on":""}`));else if(l==="palette"){i.append(le('<i class="none"></i><span>As designed</span>',()=>{let G={...B.overrides};delete G.palette,Fe.push(er(B)),te={style:B.style,overrides:G},n.restyle(te,"Changing the front\u2026")},`sw${B.overrides.palette?"":" on"}`));for(let G of n.PALETTES)i.append(le(`<i style="background:linear-gradient(${G.wall} 62%, ${G.trim} 62%)"></i><span>${G.name}</span>`,()=>Ae({palette:{wall:G.wall,trim:G.trim,accent:G.trim,plinth:G.plinth}}),`sw wide${je(Je().wall,G.wall)&&je(Je().trim,G.trim)?" on":""}`))}else if(l==="paint")ge(df,Je().wall,!1,G=>Ae({palette:{...B.overrides.palette,wall:G}}));else if(l==="trim")ge(Mb,Je().accent,!1,G=>Ae({palette:{...B.overrides.palette,trim:G,accent:G}}));else if(l==="idea")i.append(r);else for(let[G,W]of Object.entries(bb[l]))i.append(le(`<i style="background:${G&&Sb[G]||Je().wall}"></i><span>${W}</span>`,()=>{(Y[l]||"")!==G&&Ae({[l]:G||null},W.toLowerCase())},`sw wide${(Y[l]||"")===G?" on":""}`))}if(i.scrollLeft=D,!D){let B=i.querySelector(".on");B&&B.offsetLeft>i.clientWidth-90&&(i.scrollLeft=B.offsetLeft-60)}}function Ve(w){if(d){let B=d.p,Y=w.find(G=>G.k===B.k);i.classList.add("hand"),i.append(Object.assign(document.createElement("p"),{className:"held",innerHTML:`<b>${Y?Y.name:"This piece"}</b><small>${kt(B.w)} \xD7 ${kt(B.d)}</small>`})),i.append(le(`${ca.turn}<span>Turn</span>`,gt.turn,"do")),gm[B.k]&&i.append(le(`${ca.less}<span>Smaller</span>`,()=>gt.size(-.5),"do"),le(`${ca.more}<span>Bigger</span>`,()=>gt.size(.5),"do")),i.append(le(`${ca.out}<span>Take out</span>`,gt.out,"do"),le("<span>Done</span>",()=>{d=null,$(),xt()},"do gold"));return}let D=T().type,V=w.filter(B=>B.rooms.includes(D));i.append(Object.assign(document.createElement("p"),{className:"held",innerHTML:V.length?"<b>Add</b><small>or touch a piece<br>and slide it</small>":"<b>Nothing to add here</b><small>Colours and floor can change</small>"}));for(let B of V)i.append(le(`<svg viewBox="-4 -3.6 8 7.2"><rect x="${-B.w/2}" y="${-B.d/2}" width="${B.w}" height="${B.d}" rx=".35"/>${pf.has(B.k)?`<path d="M${-B.w/2} ${-B.d/2+.45}h${B.w}"/>`:""}</svg><span>${B.name}</span>`,()=>gt.add(B),"piece"))}let kt=w=>{let D=Math.round(w*12);return`${Math.floor(D/12)}'${D%12?` ${D%12}"`:""}`};function Gt(){if(n.mode==="walk"){let w=n.here();w&&(h=w)}if(!h){let w=Math.max(0,n.focus),D=y().floors[w],V=["living","dining","master_bedroom","bedroom","kitchen"].map(B=>D.rooms.findIndex(Y=>Y.type===B)).find(B=>B>=0);h=[w,V!=null?V:0]}}let N={get open(){return o},take:S,tintOf:_,get decor(){return u},get room(){return h},get dragging(){return!!g},back(){A(u,{still:!0})},start(){if(o)return N.stop();o=!0,c=!1,d=null,te=null,Fe=[],M()&&Gt(),document.body.classList.add("designing"),e.hidden=!1,l="",xt(),n.mode==="dollhouse"?(n.see(...h),n.hint("Touch any room to change it")):n.mode==="walk"?n.hint("Walk to a room, then change it"):n.hint("")},stop(){o&&(o=!1,J(),document.body.classList.remove("designing"),e.hidden=!0,x&&L(),n.mode==="dollhouse"&&n.home())},enter(w,D){!o||h&&h[0]===w&&h[1]===D||g||(h=[w,D],d=null,$(),xt(),n.mode==="dollhouse"&&n.see(w,D))},turned(){o&&(d=null,$(),M()!==a&&(l=""),M()?Gt():te=null,xt(),n.mode==="dollhouse"&&n.see(...h))},failed(w){n.hint(w||"Not saved. Check the signal and try again.")}};t("diy-x").onclick=N.stop,t("diy-undo").onclick=()=>{if(M()){f.length&&A(f.pop(),{back:!0});return}if(!Fe.length)return;let w=te;te=Fe.pop();let{palette:D,...V}=w.overrides,{palette:B,...Y}=te.overrides;w.style===te.style&&JSON.stringify(V)===JSON.stringify(Y)&&B?hn():n.restyle(te,"Putting the front back\u2026"),xt()};for(let w of t("diy-scope").children)w.onclick=()=>{c=w.dataset.all==="1",d=null,$(),!c&&!h&&Gt(),xt()};return N}var ym=n=>()=>((n=n*16807%2147483647)-1)/2147483646,Mm={value:0},bm=n=>{Mm.value=n},Ss=new mt,ua=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}quad(t,e,i,s,r,o,a=0,l=0){let c=this.p.length/3;Ss.set(o);for(let h of[t,e,i,s])this.p.push(...h),this.n.push(...r),this.c.push(Ss.r,Ss.g,Ss.b),this.k.push(a,l);return this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,i,s,r,o,a,l=0,c=!1){return this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],[0,0,1],a,l),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],[0,0,-1],a,l),this.quad([s,e,o],[s,e,i],[s,r,i],[s,r,o],[1,0,0],a,l),this.quad([t,e,i],[t,e,o],[t,r,o],[t,r,i],[-1,0,0],a,l),this.quad([t,r,o],[s,r,o],[s,r,i],[t,r,i],[0,1,0],a,l),c&&this.quad([t,e,i],[s,e,i],[s,e,o],[t,e,o],[0,-1,0],a,l),this}drum(t,e,i,s,r,o,a=12){for(let l=0;l<a;l++){let c=l/a*6.2832,h=(l+1)/a*6.2832,u=(d,m)=>[t+Math.cos(d)*s,m,i+Math.sin(d)*s],f=(c+h)/2;this.quad(u(h,e),u(c,e),u(c,e+r),u(h,e+r),[Math.cos(f),0,Math.sin(f)],o),this.quad([t,e+r,i],u(h,e+r),u(c,e+r),[t,e+r,i],[0,1,0],o)}return this}window(t,e,i,s,r,o,a,l){let c=(x,g,p)=>t===0?[e+x,g,o+p]:t===1?[e-x,g,o-p]:t===2?[o+p,g,e-x]:[o-p,g,e+x],h=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]][t],u=s/2,f=(x,g,p,v,y,M,E)=>this.quad(c(x,p,y),c(g,p,y),c(g,v,y),c(x,v,y),h,M,0,E);if(f(-u,u,i,i+r,.04,"#cfc8ba",0),l?(f(-u+.15,-.07,i+.15,i+r-.15,.07,"#2b363d",a),f(.07,u-.15,i+.15,i+r-.15,.07,"#303c44",a*.8)):f(-u+.15,u-.15,i+.15,i+r-.15,.08,"#2d383f",a),!l)return this;let d=c(-u-.5,i+r+.25,0),m=c(u+.5,i+r+.55,1.6);return this.box(Math.min(d[0],m[0]),d[1],Math.min(d[2],m[2]),Math.max(d[0],m[0]),m[1],Math.max(d[2],m[2]),"#d9d3c6",0,!0)}geometry(){let t=new _e;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("color",new Ht(this.c,3)),t.setAttribute("aKind",new Ht(this.k,2)),t.setIndex(this.i),t}};function Tb(n,t,e,i){let s="#d8d0c0",a=t/2-.05;n.box(-a,0,-.4,i-5,4.6,0,s,.6).box(i+5,0,-.4,a,4.6,0,s,.6).box(-a,0,-e,-a+.4,4.6,0,s,.6).box(a-.4,0,-e,a,4.6,0,s,.6),n.box(i-5.7,0,-.6,i-4.7,5.6,.15,"#b9ae9c").box(i+4.7,0,-.6,i+5.7,5.6,.15,"#b9ae9c"),n.box(i-4.7,.35,-.3,i+4.7,.6,-.15,"#2f3336").box(i-4.7,4.5,-.3,i+4.7,4.72,-.15,"#2f3336");for(let l=0;l<=14;l++){let c=i-4.65+l*9.3/14;n.box(c-.05,.5,-.26,c+.05,4.6,-.18,"#34383b")}n.box(i-4.6,-.05,-10,i+4.6,.08,.6,"#a59c8d")}function _m({w:n,d:t,floors:e,seed:i,near:s,tiled:r=!1,stilt:o=!1,balcony:a=1}){let l=new ua,c=ym(i),h=3+c()*1.4,u=n/2-h,f=-9.5,d=-t+4,m=10,x=o?9:1.6,g="#ffffff",p=x+e*m,v=c()<.5?-n/2+8:n/2-8,y=Math.sign(-v)||1;if(s?Tb(l,n,t,v):l.box(-n/2+.1,0,-t,-n/2+.5,4.6,0,"#d8d0c0",.6).box(-n/2,0,-.4,n/2,4.6,0,"#d8d0c0",.6),o){for(let R of[-u+.5,0,u-.5])for(let C of[f-.5,(d+f)/2,d+.5])l.box(R-.5,0,C-.5,R+.5,x,C+.5,"#b8b0a3");l.box(-u,x-.6,d,u,x,f,"#c9c2b6",0,!0)}else l.box(-u-.2,0,d-.2,u+.2,x,f+.2,"#8d8478");l.box(-u,x,d,u,p,f,g,1);for(let R=1;R<=e;R++)l.box(-u-.12,x+R*m-.55,d-.12,u+.12,x+R*m,f+.12,"#efe9dd",.35);for(let R=0;R<e;R++){let C=x+R*m,L=()=>c()<.55?.6+.4*c():0,P=a&&R>0&&u>7;if(l.window(0,y*u*.48,C+3,Math.min(5.5,u*.7),4.2,f,L(),s),R===0&&!o&&(l.quad([v*.6-1.8,C,f+.05],[v*.6+1.8,C,f+.05],[v*.6+1.8,C+7,f+.05],[v*.6-1.8,C+7,f+.05],[0,0,1],"#5b3420"),s&&l.box(v*.6-3,C+7.6,f,v*.6+3,C+8,f+3.4,"#ded7ca",0,!0).box(v*.6-2.6,0,f,v*.6+2.6,x*.66,f+1.6,"#9a9083")),P){let k=y>0?-u:u*.12,z=y>0?-u*.12:u;if(l.box(k,C-.5,f,z,C,f+3.6,"#e6dfd2",.4,!0),s){l.box(k,C+3,f+3.45,z,C+3.15,f+3.6,"#3a3f43");for(let $=k+.1;$<z;$+=.62)l.box($,C,f+3.49,$+.07,C+3,f+3.56,"#454a4e")}else l.box(k,C,f+3.4,z,C+3,f+3.6,"#efe9dd",.5);l.quad([(k+z)/2-1.6,C,f+.05],[(k+z)/2+1.6,C,f+.05],[(k+z)/2+1.6,C+7,f+.05],[(k+z)/2-1.6,C+7,f+.05],[0,0,1],"#38444b",0,L())}let U=f-d;for(let k of[2,3])for(let z of s?[.24,.55,.82]:[.3,.72]){let $=z>.8;l.window(k,f-U*z,C+($?5:3),$?2:4,$?2:4.2,u*(k===2?1:-1),L(),s)}for(let k of[-.45,.45])l.window(1,k*u,C+3,4,4.2,d,L(),s)}if(r){let C=-u-2,L=u+2,P=d-2,U=f+2,k=Math.min(u,(f-d)/2)*.62,z=(P+U)/2,$=Math.max(0,(U-P)/2-(L-C)/2),Z="#8d5038",J=p,rt=.85,dt=.52;return l.quad([C,J,U],[L,J,U],[0,J+k,z+$],[0,J+k,z+$],[0,rt,dt],Z).quad([L,J,P],[C,J,P],[0,J+k,z-$],[0,J+k,z-$],[0,rt,-dt],Z),l.quad([L,J,U],[L,J,P],[0,J+k,z-$],[0,J+k,z+$],[dt,rt,0],Z).quad([C,J,P],[C,J,U],[0,J+k,z+$],[0,J+k,z-$],[-dt,rt,0],Z),l.quad([C,J,P],[L,J,P],[L,J,U],[C,J,U],[0,-1,0],"#5d3a28"),l}let M=3,E=.4;l.box(-u,p,f-E,u,p+M,f,g,1).box(-u,p,d,u,p+M,d+E,g,1).box(-u,p,d,-u+E,p+M,f,g,1).box(u-E,p,d,u,p+M,f,g,1),l.quad([-u,p+.05,f],[u,p+.05,f],[u,p+.05,d],[-u,p+.05,d],[0,1,0],"#b7ada0");let T=y*u*.42,_=d+7;if(l.box(T-4,p,_-6,T+4,p+8.2,_+4,g,1).box(T-4.5,p+8.2,_-6.5,T+4.5,p+8.7,_+4.5,"#e3dccf",.3,!0),!s)return l;l.box(-u-.05,x,d-.05,u+.05,x+3,f+.05,"#cdbfa9",.8);for(let[R,C]of[[u+.12,f-1.4],[-u-.36,d+2]])l.box(R,.4,C,R+.24,p,C+.24,"#cfcac0");for(let R=0;R<e;R++)if(c()<.7){let C=f-(f-d)*.4,L=x+R*m+6.2;l.box(u,L,C-1.4,u+1.1,L+2,C+1.4,"#e4e3de",0,!0).quad([u+1.12,L+.25,C+.9],[u+1.12,L+.25,C-.7],[u+1.12,L+1.75,C-.7],[u+1.12,L+1.75,C+.9],[1,0,0],"#6d7274")}for(let R of[-u+.5,u-.5])for(let C of[-.25,.25])l.box(R+C-.03,p+M,f-.5+C,R+C+.03,p+M+2+c(),f-.44+C,"#6b4a38");let b=p+5.6,S=(f+_+4)/2;l.box(-u+1.4,p,S-.08,-u+1.56,b+.2,S+.08,"#8b8f92").box(u-1.56,p,S-.08,u-1.4,b+.2,S+.08,"#8b8f92").box(-u+1.5,b,S-.02,u-1.5,b+.04,S+.02,"#3a3d3f");let A=["#c9c4bb","#7d8fa6","#a8695c","#d8cfae","#6f7f6a","#b9a7b4"];for(let R=-u+2.4;R<u-4;R+=2.1+c()*1.6){let C=1.4+c()*1.3,L=2+c()*2;l.quad([R,b-L,S+.25],[R+C,b-L,S-.1],[R+C,b,S],[R,b,S],[0,0,1],A[Math.floor(c()*A.length)])}return l}function Ab(n,t){let e=new ua,i=n/2-4,s=-9,r=-t+5,o="#a8a297",a=1.4;e.box(-i-.3,0,r-.3,i+.3,a,s+.3,"#8b857b");for(let[f,d]of[[0,1],[1,1]]){let m=a+f*10;for(let x of[-i+.5,0,i-.5])for(let g of[s-.5,(r+s)/2,r+.5])e.box(x-.45,m,g-.45,x+.45,m+9.5,g+.45,o);d&&f===0&&e.box(-i-1,m+9.5,r-1,i+1,m+10,s+1,"#b3ada2",0,!0)}e.box(-i,a,r+1,-i+.5,a+7,s-1,"#b98a6c").box(-i+1,a,r,i-1,a+4,r+.5,"#b07f61");for(let f of[-i+.5,0,i-.5])for(let d of[s-.5,(r+s)/2,r+.5])for(let[m,x]of[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]])e.box(f+m-.04,a+19.5,d+x-.04,f+m+.04,a+22.4,d+x+.04,"#6b4a38");for(let f=0;f<12;f++){let d=-i+2+f%4*((2*i-4)/3),m=s-4-Math.floor(f/4)*7;e.box(d-.12,a,m-.12,d+.12,a+9.5,m+.12,"#8c6b45")}e.box(i-6,0,-6,i-1,3,-3.4,"#a55a3b");let l=14,c=5,h=2.7,u=[-i+5,-4.6];for(let f=0;f<l;f++){let d=f/l*6.2832,m=(f+1)/l*6.2832,x=.86+.2*Math.sin(f*2.3),g=.86+.2*Math.sin((f+1)*2.3);e.quad([u[0]+Math.cos(m)*c*g,0,u[1]+Math.sin(m)*3*g],[u[0]+Math.cos(d)*c*x,0,u[1]+Math.sin(d)*3*x],[u[0],h,u[1]],[u[0],h,u[1]],[Math.cos(d)*.45,.88,Math.sin(d)*.45],"#c4a878")}return e}var nr=27,$r=96;function Rb(){let n=new ua;n.box(-.38,0,-.3,.38,nr,.3,"#a9a59c").box(-.18,nr-2,-2.6,.18,nr-1.6,2.6,"#6f7274",0,!0).box(-.18,nr-4.5,-1.6,.18,nr-4.2,1.6,"#6f7274",0,!0);for(let t of[-2.4,0,2.4])n.drum(0,nr-1.6,t,.16,.6,"#5a3b30",6);return n.box(-.1,19.5,0,.1,19.8,5,"#7c8082",0,!0).box(-.35,19.2,4.4,.35,19.55,6.4,"#8f9496"),n.quad([-.3,19.18,4.5],[.3,19.18,4.5],[.3,19.18,6.3],[-.3,19.18,6.3],[0,-1,0],"#e8e4d8",0,1.6),n}var Zr=null;function Cb(){return Zr||(Zr=new bn({vertexColors:!0,roughness:.92,side:Se}),Zr.onBeforeCompile=n=>{fa(n),Object.assign(n.uniforms,ws,{uNight:Mm}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aKind; attribute vec4 aWall; uniform vec3 uHouse; uniform float uClear; varying float vGlow; varying vec3 vAt;`).replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb = mix(vColor.rgb, vColor.rgb * aWall.rgb, aKind.x); vGlow = aKind.y;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        // a building standing on the line from you to the house, and tall enough to hide it, sinks
        vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, -20.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001);
        vec2 dir = to / d, rel = ip.xz - cameraPosition.xz; float along = dot(rel, dir), off = abs(rel.x * dir.y - rel.y * dir.x);
        float line = cameraPosition.y * (1.0 - clamp((along + 16.0) / d, 0.0, 1.0));
        float hides = uClear < 0.0 ? 0.0 : (1.0 - smoothstep(38.0, 58.0, off)) * (1.0 - smoothstep(d - 24.0, d - 10.0, along)) * (1.0 - smoothstep(aWall.w * 0.8, aWall.w * 1.25, line));
        transformed.y *= 1.0 - 0.985 * hides;
        vAt = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      }`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <common>",`#include <common>
      uniform float uNight; varying float vGlow; varying vec3 vAt;
      float sN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
      { // years of weather: streaks down the walls, darker near the ground
        float up = abs(normalize(cross(dFdx(vAt), dFdy(vAt))).y), streak = sN(vec2((vAt.x + vAt.z) * 1.7, vAt.y * 0.12)), blot = sN(vec2(vAt.x + vAt.z, vAt.y) * 0.21);
        if (up > 0.5) { streak = 0.5; blot = sN(vAt.xz * 0.3); }
        diffuseColor.rgb *= (0.95 + 0.06 * streak) * (0.95 + 0.07 * blot) * mix(0.88, 1.0, smoothstep(0.0, 4.0, vAt.y));
        // courses of tile up a sloping roof, while they are big enough to see
        if (up > 0.6 && up < 0.97) { float t = vAt.y * 2.1, w = fwidth(t); diffuseColor.rgb *= mix(0.94, 0.8 + 0.28 * smoothstep(0.0, 0.5, fract(t)) , 1.0 - smoothstep(0.2, 0.6, w)) * (0.86 + 0.28 * sN(vAt.xz * 0.9)); }
        // a step quieter than the house you came to see
        diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1))), diffuseColor.rgb, 0.8) * 0.9; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(1.0, 0.55, 0.22) * vGlow * uNight * 0.34;`)},Zr.customProgramCacheKey=()=>"street",Zr)}function Sm(n){return n.onBeforeCompile=t=>{fa(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vG = (modelMatrix * vec4(position, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vG;
      float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
      { float a = gN(vG * 0.03) * 0.34 + gN(vG * 0.11 + 7.0) * 0.26 + gN(vG * 0.42) * 0.2 + gN(vG * 1.9) * 0.2, l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 soil = mix(vec3(0.3, 0.22, 0.15), vec3(0.42, 0.33, 0.235), gN(vG * 0.3) * 0.6 + gN(vG * 2.3) * 0.4) * (0.72 + 1.3 * l);
        diffuseColor.rgb = mix(soil, mix(diffuseColor.rgb, vec3(l) * vec3(1.12, 1.0, 0.68), 0.35), 0.88 * smoothstep(0.3, 0.62, a)); }`)},n.customProgramCacheKey=()=>"earth",n}var vm=["#f3ead8","#f1e3c4","#ead9c0","#f4efe6","#dfe6dd","#e9cdb0","#f0d9a8","#d8dfe3","#e7bfa4","#f6f2ea","#cfdccb","#e4e0d8"];function wm(n,t,e,i){let s=new Re,r=ym(2711),[o,,a,l]=n,c=Cb();s.name="street";let h=34,u=Math.max(44,Math.min(62,l)),f=t[1]-t[0],d=(o+a)/2,m=e?430:520,x=[],g=[{floors:2,seed:11},{floors:1,seed:29},{floors:3,seed:47,stilt:!0},{floors:2,seed:83,tiled:!0,balcony:0},{floors:2,seed:101},{floors:3,seed:131}].map(L=>({...L,tall:(L.stilt?9:2)+L.floors*10+10,near:[],far:[]})),p=[],v=[],y=u*2+f+3;for(let L=-3;L<=3;L++){let P=L*y;v.push([P,1,L]),v.push([P-f-1,-1,L])}let M=[a+h*3+14,o-h*4-14,a+h*10+42,o-h*11-42],E=[];for(let L=0;L<16;L++){let P=a+h*(L+.5)+(L>=3?28:0)+(L>=10?28:0),U=o-h*(L+.5)-(L>=4?28:0)-(L>=11?28:0);E.push([P,L+1],[U,-L-1])}for(let[L,P,U]of v){let k=U===0&&P===1?E:[[d,0],...E];for(let[z,$]of k){let Z=L+P*u*.5,J=Math.hypot(z-d,Z-l/2),rt=r(),dt=r(),Rt=r();if(J>m)continue;let tt=U===0&&P===1,it=U===0&&P===-1;if(U===-1&&P===1&&Math.abs($)<=2){x.push([z+(Rt-.5)*20,L+12+dt*24,.7+.4*Rt]);continue}if(tt&&$===-1||it&&Math.abs($)<=2){tt?x.push([z-9,L+u-8,.9]):$&&x.push([z+6,L-u+10,.8],[z-10,L-12-8*Rt,.6]);continue}let lt=new qt().makeRotationY(P>0?0:Math.PI).setPosition(z,-.12,-L);if(it&&$===-3){p.push([lt,"#ffffff",34]);continue}if(rt<.13&&!(tt&&$===1)){dt<.6&&x.push([z+(Rt-.5)*16,L+P*(12+dt*30),.8+.5*Rt]);continue}let gt=g[tt&&$===1?0:tt&&$===2?3:Math.floor(dt*g.length)];lt.multiply(new qt().makeScale((r()<.5?-1:1)*(.93+.07*r()),.94+.12*r(),.9+.1*r())),(J<(e?108:140)?gt.near:gt.far).push([lt,vm[Math.floor(Rt*vm.length)],gt.tall]),r()<.3&&x.push([z+(r()-.5)*12,L+P*(u-3.5),.75+.5*r()]),r()<.55&&x.push([z+(r()<.5?-1:1)*(h/2-3.5),L+P*(r()<.45?4:u-4),.6+.45*r()])}}let T=(L,P,U,k)=>{if(!P.length)return;let z=new di(L,c,P.length),$=new Float32Array(P.length*4);P.forEach(([Z,J,rt],dt)=>{z.setMatrixAt(dt,Z),Ss.set(J),$.set([Ss.r,Ss.g,Ss.b,rt],dt*4)}),L.setAttribute("aWall",new Gi($,4)),z.name=U,z.castShadow=k,z.receiveShadow=k,z.frustumCulled=!1,z.userData.far=!0,s.add(z)};for(let L of g){let P={w:h,d:u,...L};T(_m({...P,near:!0}).geometry(),L.near,"homes",!0),T(_m({...P,near:!1}).geometry(),L.far,"homes-far",!1)}T(Ab(h,u).geometry(),p,"going-up",!0);let _=(L,P,U,k,z)=>{let $=new fn(P-L,k-U);$.rotateX(-Math.PI/2),$.translate((L+P)/2,z,-(U+k)/2);let Z=$.attributes.position,J=$.attributes.uv;for(let dt=0;dt<Z.count;dt++)J.setXY(dt,Z.getX(dt),Z.getZ(dt));let rt=new jt($,i);rt.receiveShadow=!0,rt.userData.far=!0,rt.name="road",s.add(rt)};for(let L=-3;L<=3;L++)L&&_(d-700,d+700,L*y-f-1,L*y-1,-.03);M.forEach(L=>_(L-10,L+10,-3.4*y,3.4*y,-.04));let b=t[0]-1.2,S=[],A=[];for(let[L,P,U]of[[b,d-4*$r+40,0],[b+y,d-3.5*$r+12,0],[b-y,d-3.5*$r-8,0]])for(let k=0;k<8;k++){let z=P+k*$r;if((L!==b||Math.abs(z-d)>45)&&S.push([new qt().makeRotationY(U+Math.PI).setPosition(z,0,-L),"#ffffff",0]),k<7){for(let $ of[-2.4,0,2.4])for(let Z=0;Z<12;Z++)if(L!==b||Math.abs(z+Z/12*$r-d)>70)for(let J of[Z/12,(Z+1)/12])A.push(z+J*$r,nr-.95-2.6*4*J*(1-J),-L+$)}}T(Rb().geometry(),S,"poles",!0);let R=new _e;R.setAttribute("position",new Ht(A,3));let C=new To(R,new Ir({color:"#26292b",transparent:!0,opacity:.4}));C.userData.far=!0,C.name="wires",s.add(C);for(let L=-5;L<=5;L++){let P=d+L*47+20;Math.abs(P-d)>44&&x.push([P,t[0]-3.5,.75+.3*r()])}return{group:s,trees:x,edge:m}}var mf=n=>()=>((n=n*16807%2147483647)-1)/2147483646,ws={uHouse:{value:new O},uClear:{value:-1},uOut:{value:1}},fa=n=>{n.uniforms.uOut=ws.uOut,n.fragmentShader=`uniform float uOut;
`+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= uOut;
#include <opaque_fragment>`)},Em=n=>{ir&&ir.far.color.copy(n)},ke={top:{value:new mt("#3f78b8")},horizon:{value:new mt("#d9e4ea")},bottom:{value:new mt("#a9a58f")},sunDir:{value:new O(.4,.8,.5)},sunC:{value:new mt("#fff0d6")},cloud:{value:.55},cloudLit:{value:new mt("#ffffff")},cloudShade:{value:new mt("#93a5ba")},disc:{value:1},gain:{value:1}},gf=()=>new Qe({uniforms:ke,side:dn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; uniform vec3 top, horizon, bottom, sunDir, sunC, cloudLit, cloudShade; uniform float cloud, disc, gain;
    float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float s = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 6; i++) { s += a * vn(p); p = m * p; a *= 0.5; } return s; }
    void main(){
      vec3 d = normalize(vP); float h = d.y;
      vec3 c = h > 0.0 ? mix(horizon * 0.96, top, pow(h, 0.62) * smoothstep(0.0, 0.09, h)) : mix(horizon * 0.96, bottom, smoothstep(0.14, 0.6, -h));
      float s = max(dot(d, sunDir), 0.0);
      c += sunC * (0.16 * pow(s, 8.0) + 0.35 * pow(s, 90.0)) * disc;
      if (h > 0.015) {
        vec2 p = d.xz / (h + 0.16) * 1.35 + vec2(3.1, 1.7);
        float base = fbm(p), n = fbm(p * 2.6 + base * 1.4);
        float dens = smoothstep(1.0 - cloud, 1.0 - cloud + 0.26, base * 0.78 + n * 0.3);
        float lit = clamp(0.55 + 2.4 * (base * 0.78 + n * 0.3 - fbm((p + sunDir.xz * 0.16)) * 0.78 - 0.13), 0.0, 1.0);
        vec3 cc = mix(cloudShade, cloudLit, lit) + sunC * 0.25 * pow(s, 6.0) * disc;
        c = mix(c, cc, dens * smoothstep(0.04, 0.26, h) * 0.92);
      }
      c += sunC * smoothstep(0.9993, 0.9998, dot(d, sunDir)) * 12.0 * disc;
      gl_FragColor = vec4(c * gain, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function Pb(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=mf(17);e.fillStyle="rgba(70,84,46,0)",e.fillRect(0,0,512,512);for(let r=0;r<30;r++){let o=i()*6.283,a=Math.sqrt(i())*150,l=512/2+Math.cos(o)*a*.7,c=512/2+Math.sin(o)*a*.7,h=o+(i()-.5)*1.6;for(let u=0;u<17;u++){let f=l+Math.cos(h)*8.5,d=c+Math.sin(h)*8.5;if(Math.hypot(f-512/2,d-512/2)>236)break;e.strokeStyle="rgb(96,84,60)",e.lineWidth=1.6,e.beginPath(),e.moveTo(l,c),e.lineTo(f,d),e.stroke();for(let m of[-1,1]){let x=19+i()*13,g=(.5+.5*Math.min(1,Math.hypot(f-512/2,d-512/2)/200))*(.72+.28*i()),p=i()<.06;e.save(),e.translate(f,d),e.rotate(h+m*(.75+i()*.5)),e.fillStyle=`rgb(${Math.round((p?250:214)*g)},${Math.round(236*g)},${Math.round((p?120:178)*g)})`,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(x*.5,-x*.26,x,0),e.quadraticCurveTo(x*.5,x*.26,0,0),e.fill(),e.restore()}l=f,c=d,h+=(i()-.5)*.5}}let s=new Wi(t);return s.colorSpace=Le,s.anisotropy=4,s}function Ib(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=mf(91);t.scale(2,2);for(let s of[0,256]){t.fillStyle="#4b3e2f",t.beginPath(),t.moveTo(s+122,256),t.lineTo(s+125,150),t.lineTo(s+132,150),t.lineTo(s+136,256),t.fill();let r=[];for(let o=0;o<30;o++){let a=e()*6.283,l=Math.sqrt(e());r.push([s+128+Math.cos(a)*l*(s?62:80),(s?112:134)+Math.sin(a)*l*(s?84:66),11+e()*23])}r.sort((o,a)=>o[1]-a[1]),r.reverse();for(let[o,a,l]of r)for(let c=0;c<l*22;c++){let h=e()*6.283,u=Math.pow(e(),.42)*l*(.8+.34*e()),f=o+Math.cos(h)*u,d=a+Math.sin(h)*u*.85,m=(a-d)/l,x=Math.max(.42,.74+.34*m+.16*(e()-.5)-.12*((f-s-128)/100));t.fillStyle=`rgb(${Math.round(118*x)},${Math.round(130*x)},${Math.round(80*x)})`,t.beginPath(),t.ellipse(f,d,1.5+e()*1.3,.9+e()*.8,e()*3.1,0,7),t.fill()}}let i=new Wi(n);return i.colorSpace=Le,i.anisotropy=4,i}var ir=null;function Lb(){if(ir)return ir;let n=i=>{let s=new bn({side:Se,roughness:.62,...i});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * (iblIrradiance * vec3(0.07, 0.09, 0.025) + 0.002);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 #ifdef DOUBLE_SIDED
 normal *= faceDirection; 
 #endif`)},s},t=n({map:Pb(),alphaTest:.3,color:"#ffffff",roughness:.78}),e=t.onBeforeCompile;return t.onBeforeCompile=i=>{e(i),fa(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aOut; varying float vDeep;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal = normalize(normalMatrix * aOut.xyz); vDeep = aOut.w;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vDeep;`).replace(/#include <normal_fragment_begin>[\s\S]*?#endif/,"float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb *= vDeep;`)},t.customProgramCacheKey=()=>"crown",ir={crown:t,far:new Gn({map:Ib(),alphaTest:.45,side:Se}),leaf:n({vertexColors:!0}),bark:new bn({vertexColors:!0,roughness:.95}),blade:n({color:"#ffffff",roughness:.9})},ir.far.onBeforeCompile=i=>{fa(i),Object.assign(i.uniforms,ws),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uHouse; uniform float uClear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001); float along = dot(ip.xz - cameraPosition.xz, to / d); transformed *= uClear < 0.0 ? 1.0 : smoothstep(d + uClear - 14.0, d + uClear, along);
#endif`)},ir}var Db=()=>new fn(1,1);function $c(n,t,e,i,s,r,o){let a=[],l=new mt,c=(f,d,m,x,g)=>{let p=[f[0]+d[0]*m,f[1]+d[1]*m,f[2]+d[2]*m];if(n.add("bark",["#6d5a44","#7a664d","#5f4d3a"][g%3],ee(f,p,x,x*.66,g?6:9)),g>=3){for(let E=0;E<9;E++){let T=r()*6.28,_=r()*1.2-.35,b=s*(.06+.22*r());a.push([p[0]+Math.cos(T)*b,p[1]+_*b+.2,p[2]+Math.sin(T)*b,s*(.2+.13*r()),l.set(o).offsetHSL((r()-.5)*.035,0,(r()-.5)*.07).clone()])}return}let v=g===0?4:3,y=r()*6.28;for(let M=0;M<v;M++){let E=y+M/v*6.283+(r()-.5)*.7,T=.5+.35*r(),_=[d[0]*.5+Math.cos(E)*T,d[1]*.62+.35+.2*r(),d[2]*.5+Math.sin(E)*T],b=Math.hypot(..._);c(p,_.map(S=>S/b),m*(.6+.16*r()),x*.6,g+1)}};c([t,0,e],[(r()-.5)*.18,1,(r()-.5)*.18],i*.34,.032*i,0);let h=[0,0,0];for(let f of a)for(let d=0;d<3;d++)h[d]+=f[d]/a.length;let u=.1;for(let f of a)u=Math.max(u,Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2]));for(let f of a){let d=[f[0]-h[0],f[1]-h[1]+u*.25,f[2]-h[2]],m=Math.hypot(...d)||1,x=Math.hypot(f[0]-h[0],f[1]-h[1],f[2]-h[2])/u;f.push([d[0]/m,d[1]/m,d[2]/m,.42+.58*Math.min(1,x*.75+.35*(f[1]-h[1])/u+.18)])}return a}function Nb(n,t,e,i,s){let r=(s()-.5)*.22,o=s()*6.28,a=[t,0,e];for(let l=0;l<9;l++){let c=(l+1)/9,h=[t+Math.cos(o)*r*i*c*c,i*c,e+Math.sin(o)*r*i*c*c];n.add("bark",l%2?"#8a7760":"#7b6852",ee(a,h,.42-.2*(l/9),.4-.2*c,9)),a=h}for(let l=0;l<17;l++){let c=l*2.4+s(),h=.75-l/17*1.15,u=6.2+s()*1.6,f=["#56683a","#66743f","#485a32"][l%3],d=v=>{let y=u*v,M=h*y-.115*y*y*(.8+.4*(l/17));return[a[0]+Math.cos(c)*y*.92,a[1]+M,a[2]+Math.sin(c)*y*.92]},m={pos:[],nor:[],uv:[],idx:[]},x=20,g=-Math.sin(c),p=Math.cos(c);for(let v=1;v<x;v++)for(let y of[-1,1]){let M=v/x,E=d(M),T=d(Math.min(1,M+.045)),_=1.5*Math.sin(Math.PI*(.16+.8*M))+.2,b=m.pos.length/3,S=Math.cos(c)*_*.42,A=Math.sin(c)*_*.42;m.pos.push(...E,...T,E[0]+y*g*_+S,E[1]-.42*_,E[2]+y*p*_+A);for(let R=0;R<3;R++)m.nor.push(y*g*.35,.9,y*p*.35),m.uv.push(0,0);m.idx.push(b,b+1,b+2)}n.add("leaf",f,m)}for(let l=0;l<6;l++)n.add("bark","#7d8a3c",Nt([[0,-.42],[.26,-.25],[.3,0],[0,.3]],10),a[0]+Math.cos(l)*.42,a[1]-.35,a[2]+Math.sin(l)*.42)}function Tm(n,t,e){let i=new Re,s=Lb(),r=mf(4711),o=new Yn,a=new Yn,l=[];i.name="garden";let c=n.site.boxes.find(_=>_[6]==="grass"),h=n.footprint.width,u=n.footprint.depth,f=[];for(let _ of n.site.boxes){if(_[6]!=="road"&&!(_[6]==="paver"&&_[3]-_[0]>h&&_[5]<0))continue;let b=900,S=_[5]-_[2];for(let[A,R]of[[_[0]-b,_[0]],[_[3],_[3]+b]]){let C=new fn(b,S);C.rotateX(-Math.PI/2),C.translate((A+R)/2,_[4]-.002,-(_[2]+_[5])/2);let L=C.attributes.position,P=C.attributes.uv;for(let k=0;k<L.count;k++)P.setXY(k,L.getX(k),L.getZ(k));let U=new jt(C,e[_[6]]);U.receiveShadow=!0,U.userData.far=!0,U.name="road",i.add(U)}}if(c){let[_,,b,S,,A]=c,R=n.site.boxes.filter(it=>it[6]==="paver"||it[6]==="plinth").concat(n.floors[0].walls.front.filter(it=>it[1]<1)),C=(it,lt,gt=.35)=>it>-1-gt&&it<h+1+gt&&lt>-1-gt&&lt<u+1+gt&&it>-.4-gt&&it<h+.4+gt&&lt>-.4-gt&&lt<u+.4+gt||R.some(ct=>it>ct[0]-gt&&it<ct[3]+gt&&lt>ct[2]-gt&&lt<ct[5]+gt);for(let it of n.site.shapes.filter(lt=>lt.m==="trunk"))f.push(...it.y1<4?$c(o,it.x,-it.z,7+r(),3.6,r,"#86975c"):$c(o,it.x,-it.z,11+r()*3,8,r,"#8fa067"));let L=t?2.5:1.9,P=[];for(let it=_+1.3;it<S-1;it+=L)P.push([it,b+1.25],[it,A-1.25]);for(let it=b+3;it<A-2;it+=L)P.push([_+1.2,it],[S-1.2,it]);if(b<-5)for(let it=.8;it<h;it+=L)P.push([it,-1.15]);for(let[it,lt]of P){if(C(it,lt,.55)||r()<.12)continue;let gt=r()<.55;o.at(it+(r()-.5)*.7,0,-lt-(r()-.5)*.4,r()*360),Nc(o,gt?2.6+r():1.3+r()*.5,gt?1.5:.8,gt?10:8,Math.floor(r()*90),0)}o.at(0,0,0);let U=[],k=t?2600:6500,z=0;for(;U.length<k&&z++<k*6;){let it=_+.6+r()*(S-_-1.2),lt=b+.6+r()*(A-b-1.2);C(it,lt,.12)||U.push([it,lt])}let $={pos:[],nor:[],uv:[],idx:[]};for(let it=0;it<6;it++){let lt=it*1.05+.3,gt=$.pos.length/3,ct=.09+.05*(it%3),Dt=Math.cos(lt*2.1)*.07,de=Math.sin(lt*1.7)*.07,Bt=.17+.05*(it%2);$.pos.push(Dt-Math.sin(lt)*.014,0,de+Math.cos(lt)*.014,Dt+Math.sin(lt)*.014,0,de-Math.cos(lt)*.014,Dt+Math.cos(lt)*ct,Bt,de+Math.sin(lt)*ct);for(let re=0;re<3;re++)$.nor.push(0,1,0);$.uv.push(0,0,0,0,0,1),$.idx.push(gt,gt+1,gt+2)}let Z=new _e;Z.setAttribute("position",new Ht($.pos,3)),Z.setAttribute("normal",new Ht($.nor,3)),Z.setIndex($.idx);let J=new di(Z,s.blade,U.length),rt=new qt,dt=new Be,Rt=new O(0,1,0),tt=new mt;U.forEach(([it,lt],gt)=>{let ct=.8+r()*.7;J.setMatrixAt(gt,rt.compose(new O(it,0,-lt),dt.setFromAxisAngle(Rt,r()*6.28),new O(ct,ct,ct))),J.setColorAt(gt,tt.set("#6d7f45").offsetHSL((r()-.5)*.05,0,(r()-.5)*.12))}),J.receiveShadow=!0,J.name="blades",i.add(J),Nb(a,S+6,-(A+9),23+r()*3,r),l.push(...$c(a,_-20,-(A-7),17,13,r,"#7d8f58"))}let d=n.site.boxes.find(_=>_[6]==="paver"&&_[5]<=.01&&_[5]>-.5&&_[3]-_[0]<12),m=n.heights.plinth+n.floors.length*n.heights.floor+6;for(let _=f.length-1;_>=0;_--){let[b,S,A,R]=f[_],C=R*.8+.6;b>-C&&b<h+C&&-A>-C&&-A<u+C&&S<m&&f.splice(_,1)}if(d)for(let _=f.length-1;_>=0;_--){let b=f[_];b[0]>d[0]-b[3]&&b[0]<d[3]+b[3]&&b[2]>-1&&b[1]-b[3]<11&&f.splice(_,1)}let x=n.site.boxes.find(_=>_[6]==="road"),g=c?[c[0],c[2],c[3],c[5]]:[-6,-10,h+6,u+6],p=wm(g,x?[x[2],x[5]]:[g[1]-17,g[1]-1],t,e.road);for(let _ of[...p.group.children])i.add(_);let v=(g[0]+g[2])/2,y=-g[3]/2,M=p.trees.filter(([_,b])=>b>14&&Math.hypot(_-v,-b-y)<125&&(_<g[0]-6||_>g[2]+2||b>g[3]+3)).sort((_,b)=>Math.hypot(_[0]-v,-_[1]-y)-Math.hypot(b[0]-v,-b[1]-y)).slice(0,t?5:8),E=p.trees.filter(_=>!M.includes(_)).map(([_,b,S])=>[_,-b,21*S,r()*6.28]);M.forEach(([_,b,S],A)=>l.push(...$c(a,_,-b,15*S+2,10*S+2,r,["#84955c","#73854f","#8c9a62"][A%3])));let T=t?150:240;for(let _=0;_<T;_++){let b=_*2.39996,S=p.edge+40+r()*260;E.push([v+Math.cos(b)*S,y+Math.sin(b)*S,24+r()*14,b])}for(let _ of[0,1]){let b=E.filter((k,z)=>z%2===_),S=new fn(1,1);S.translate(0,.47,0);let A=S.attributes.uv;for(let k=0;k<4;k++)A.setX(k,A.getX(k)*.5+_*.5);let R=new di(S,s.far,b.length),C=new qt,L=new Be,P=new yn,U=new mt;b.forEach(([k,z,$,Z],J)=>{L.setFromEuler(P.set(0,-Z-Math.PI/2+(r()-.5)*.5,0)),R.setMatrixAt(J,C.compose(new O(k,-.3,z),L,new O($*(r()<.5?1:-1),$*(.7+.5*r()),$))),R.setColorAt(J,U.setRGB(.92+.16*r(),.95,.84).multiplyScalar(.8+.45*r()))}),R.name="belt",R.userData.far=!0,i.add(R)}for(let[_,b]of[[o,!1],[a,!0]])for(let{slot:S,geometry:A}of _.meshes(!1)){let R=new jt(A,S==="leaf"?s.leaf:s.bark);R.castShadow=!0,R.receiveShadow=!0,R.name=`garden-${S}`,R.userData.far=b,i.add(R)}for(let[_,b]of[[f,!1],[l,!0]])if(_.length){let S=new di(Db(),s.crown,_.length),A=new qt,R=new Be,C=new yn;_.forEach(([L,P,U,k,z],$)=>{R.setFromEuler(C.set((r()-.5)*2.2,r()*6.28,(r()-.5)*1.4)),S.setMatrixAt($,A.compose(new O(L,P,U),R,new O(k*1.5,k*1.5,k*1.5))),S.setColorAt($,z)}),S.castShadow=S.receiveShadow=!0,S.name="crowns",S.userData.far=b,S.geometry.setAttribute("aOut",new Gi(new Float32Array(_.flatMap(L=>L[5])),4)),i.add(S)}return i}var Ot=n=>document.getElementById(n),Nn=n=>{var t;try{(t=window.BricksBridge)==null||t.postMessage(JSON.stringify(n))}catch{}},Om,Df=(Om=window.matchMedia)==null?void 0:Om.call(window,"(prefers-reduced-motion: reduce)").matches,Qc=/[?&]shared(&|=|$)/.test(location.search);Qc&&document.body.classList.add("shared");var vi=new Set,ih={out:n=>1-Math.pow(1-n,3),inOut:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,back:n=>1+(1.45+1)*Math.pow(n-1,3)+1.45*Math.pow(n-1,2)};function oo(n,t,{e=ih.inOut,delay:i=0,done:s,cast:r=!1}={}){let o={t:-i,dur:Df?.001:n,fn:t,e,done:s,cast:r};return vi.add(o),o}function Ub(n){var t;for(let e of[...vi]){if(e.t+=n,e.t<0)continue;e.cast&&(Tt.shadowMap.needsUpdate=!0);let i=Math.min(1,e.t/e.dur);e.fn(e.e(i)),i>=1&&(vi.delete(e),(t=e.done)==null||t.call(e))}}var sn=(n,t,e)=>n+(t-n)*e,Ts=Ot("stage"),Tt=new vc({antialias:!1,powerPreference:"high-performance"}),As=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||Math.min(screen.width,screen.height)<600,Bm=window.devicePixelRatio||1,Mf=Math.min(Bm,2),ma=[{scale:1},{scale:.86},{scale:.74},{scale:.64,shade:!1},{scale:.52,shade:!1,glow:!1}],km="bricks3d.level",zm=As?2:0;try{let n=parseInt(localStorage.getItem(km),10);n>=0&&n<ma.length&&(zm=n)}catch{}var kn=new zc(ma.length,zm),Zi=new kc;Tt.setPixelRatio(Mf);Tt.info.autoReset=!1;Tt.shadowMap.enabled=!0;Tt.shadowMap.autoUpdate=!1;Tt.shadowMap.type=Gs;Yt.tonemapping_pars_fragment=Yt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0.0, 1.0);
  c = pow(c, vec3(1.32)) * 1.16;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return clamp(mix(vec3(l), c, 1.2), 0.0, 1.0);
}`);Tt.toneMapping=Wo;Tt.toneMappingExposure=1;Tt.outputColorSpace=Le;Ts.appendChild(Tt.domElement);var Te=new Si,At=new In(40,1,.3,4e3),ye=new Sc(At,Tt.domElement);ye.enableDamping=!0;ye.dampingFactor=.08;ye.minPolarAngle=.12;ye.maxPolarAngle=1.42;ye.enablePan=!0;ye.screenSpacePanning=!0;var Ge=null;if(!/[?&]plain(&|$)/.test(location.search))try{Ge=new Xc(Tt,{phone:As})}catch{Ge=null}function sh(){if(!Ge)return;let n=ma[kn.level];Ge.shade=n.shade!==!1&&!/[?&]noao(&|$)/.test(location.search),Ge.glow=n.glow!==!1,Ge.size(Ts.clientWidth*Tt.getPixelRatio(),Ts.clientHeight*Tt.getPixelRatio(),n.scale)}function ga(n=At){Tt.info.reset();let t=Tt.shadowMap.needsUpdate&&si;if(t&&Rs(null),Ge)try{let e=Vt==="walk";Ge.render(Te,n,{exposure:Tt.toneMappingExposure,shade:e?.75:.6,glow:e?.055:.035,vig:e?.2:.06})}catch{Ge=null,Tt.setRenderTarget(null)}Ge||Tt.render(Te,n),t&&Rs(si)}ke.gain.value=1.9;var Nf=new jt(new as(1500,48,24),gf());Nf.renderOrder=-1;Te.add(Nf);Te.fog=new Eo("#EDE6DA",260,900);var Ii=new jt(new Po(1,64),new bn({color:"#8f9c63",roughness:1}));Ii.rotation.x=-Math.PI/2;Ii.position.y=-.2;Ii.receiveShadow=!0;Te.add(Ii);var rr={day:null,dusk:null};function Am(n){let t=new Js(Tt),e=new Si,i=new as(40,32,16),s={};for(let c of["top","horizon","bottom","cloudLit","cloudShade"])s[c]=ke[c].value.clone(),ke[c].value.set(n[c]);let r=ke.disc.value;ke.disc.value=.25;let o=ke.gain.value;ke.gain.value=1;let a=new jt(i,gf());e.add(a);let l=t.fromScene(e,.01,1,100);for(let c in s)ke[c].value.copy(s[c]);return ke.disc.value=r,ke.gain.value=o,i.dispose(),a.material.dispose(),t.dispose(),l.texture}var He=new zo("#FFF4E2",3.2);He.castShadow=!0;He.shadow.mapSize.set(As?2048:4096,As?2048:4096);He.shadow.bias=-8e-5;He.shadow.normalBias=.05;He.shadow.radius=2;Te.add(He,He.target);var fe=m0(Tt,{quick:As}),Hm=Ii.material,va=fe.grass.clone();Hm.color.set("#c3bda6");va.color.set("#b9b493");va.normalScale.setScalar(.35);Sm(va);Ii.material=va;var _i=new jt(new Bo(.42,.56,48),new Gn({color:"#ffd48a",transparent:!0,opacity:.85,depthWrite:!1,side:Se}));_i.rotation.x=-Math.PI/2;_i.renderOrder=10;_i.visible=!1;Te.add(_i);var ii=[],at=new Wc(At,Tt.domElement,Ot("stick"),()=>ii),ft=null,Mt=null,Vt="outside",Ue=-1,Pe=!1,Rn=!1,bf=new Map,Fb=3/9.5;function Uf(){let n=Ts.clientWidth,t=Ts.clientHeight;Tt.setSize(n,t,!1),At.aspect=n/t,Vt==="walk"&&at.active&&(At.fov=Af()),At.updateProjectionMatrix(),sh(),yi()}window.addEventListener("resize",Uf);function Ob(){let n=[],t=new xe;Mt.root.traverse(e=>{n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1});try{let e=Ge?Ge.main:null;Tt.setRenderTarget(e),e&&(t.copy(e.scissor),e.scissor.set(0,0,2,2),e.scissorTest=!0,Tt.setRenderTarget(e)),Tt.render(Te,At),e&&(e.scissor.copy(t),e.scissorTest=!1)}catch{}Tt.setRenderTarget(null);for(let[e,i,s]of n)e.visible=i,e.frustumCulled=s;Tt.shadowMap.needsUpdate=!0}function Bb(n,t={}){var e;try{if(!n||!Array.isArray(n.floors)||!n.floors.length)throw new Error("no floors");let i=!!(t.keep&&Mt&&ft);ar(),qm(),si=null,jc="",Mt&&(Te.remove(Mt.root),Ef(Mt.root)),ft=n,Y0(ft),"diy"in t&&(Qr=!!t.diy&&!Qc&&!!ft.diy);let s=i&&Vt==="walk"&&at.active?ii.indexOf(at.floor):-1;b0(ft),We.take(ft,i);let r=A0(ft),o=new Pc(ft);Jc=r,Mt=K0(ft,fe,{place:r.place,points:o,tint:Es}),Mt.points=o,Mt.garden=Tm(ft,As,fe),Mt.site.add(Mt.garden),Te.add(Mt.root),ii=[...Mt.floors],ft.roof.walk&&ii.push({F:{index:ft.floors.length,label:"Terrace",base:ft.roof.base,walk:ft.roof.walk,rooms:ft.roof.rooms,stairRoom:ft.roof.stairRoom,stair:null},group:Mt.roof}),Gb(),Vm(r,o),$b(),Ot("name").textContent=t.title||ft.name||"Your house",Ot("sub").textContent=`${ft.floors.length===1?"1 floor":`${ft.floors.length} floors`} \xB7 ${Math.round(ft.footprint.width)}' \xD7 ${Math.round(ft.footprint.depth)}'${ft.elevation?` \xB7 ${ft.elevation.name}`:""}`;let a=kf(),l=t.palette||(Qr?null:localStorage.getItem(`bricks3d.palette.${((e=ft.elevation)==null?void 0:e.id)||""}`)),c=mn.find(f=>f.id===l);zf(c?c.id:a?"style":mn[0].id,!1),tg(),Ot("front").hidden=Qc||t.view||!ft.elevation,document.body.classList.toggle("diy",Qr),Ot("front").querySelector("span").textContent=Qr?"Design":"Change front",Uf(),Tt.shadowMap.needsUpdate=!0,_a=performance.now()+2500,Ot("restyle").hidden=!0,clearTimeout(Pf);let h=!1,u=()=>{h||ft!==n||(h=!0,i||Ob(),_a=performance.now()+1500,yi(3e3),i?(Ot("loading").classList.add("gone"),pa(!1),s>=0&&ii[s]?(at.floor=ii[s],rh(),Ff()):ri(Vt==="walk"?"outside":Vt,{fly:!1}),Qr&&We.back(),ft.elevation&&zn(`${ft.elevation.name}${ft.elevation.note?" \u2014 "+ft.elevation.note:""}`),setTimeout(()=>Nn({type:"settled"}),900)):Ym(!!t.film))};if(Dn&&(Dn=null,Rn=!1),i)u();else{no=!!t.film,Rn=!0,Of(),Pe&&ya(!1);let f=null;try{Tt.setRenderTarget(Ge?Ge.main:null),f=Tt.compileAsync(Te,At)}catch{}Tt.setRenderTarget(null),f?(f.then(u,u),setTimeout(u,5e3)):u()}return Nn({type:"ready",floors:ft.floors.length}),{ok:!0}}catch(i){return Nn({type:"error",error:String(i&&i.message||i)}),{ok:!1,error:String(i&&i.message||i)}}}var Qr=!1,Jc=null,xf=null,Es=(n,t,e,i)=>{let s=n&&n.F;if(!s)return null;let r=Es.of.get(s);return(!r||Es.for!==We.decor)&&(Es.for!==We.decor&&(Es.of=new WeakMap),Es.for=We.decor,Es.of.set(s,r=We.tintOf(s))),r(n,t,e,i)};Es.of=new WeakMap;var We=xm({get S(){return ft},get mode(){return Vt},get focus(){return Ue},get built(){return Mt},M:fe,scene:Te,camera:At,dom:Tt.domElement,PALETTES:mn,post:n=>{Nn(n),!window.BricksBridge&&typeof window.__bricks3dRestyle=="function"&&n.type==="elevation"&&window.__bricks3dRestyle(n)},hint:n=>zn(n),dispose:Ef,changed(n=!0){n&&(kb(),si?Rs(si):rh()),Tt.shadowMap.needsUpdate=!0,yi(900)},restyle:(n,t)=>oh({style:n.style,overrides:n.overrides},null,t),palette:n=>{Vu(fe,n),yi(900)},relay(n){let t=Mt.floors[n],e=t.laid;t.laid=t.lay(),t.content.add(t.laid),t.content.remove(e),Ef(e)},restamp(n,t){let e=ft.floors[n],i=e.rooms[t],s=e.walk;if(!s)return;let r=s.rows.map(a=>a.split("")),o=(a,l,c,h,u)=>{for(let f=Math.max(0,Math.floor(l/s.cell));f<=Math.min(s.nz-1,Math.floor(h/s.cell));f++)for(let d=Math.max(0,Math.floor(a/s.cell));d<=Math.min(s.nx-1,Math.floor(c/s.cell));d++)u(f,d)};o(i.x,i.z,i.x+i.w-.01,i.z+i.d-.01,(a,l)=>{r[a][l]==="2"&&(r[a][l]="0")});for(let a of e.items){if(a.room!==t||a.h<.5||a.k==="uppers")continue;let l=a.r%180===0,c=(l?a.w:a.d)/2+.35,h=(l?a.d:a.w)/2+.35;o(a.x-c,a.z-h,a.x+c,a.z+h,(u,f)=>{r[u][f]==="0"&&(r[u][f]="2")})}e.walk={...s,rows:r.map(a=>a.join(""))}},rebake(){clearTimeout(xf);let n=Mt;xf=setTimeout(function t(){var r;if(Mt!==n)return;if(We.dragging||!(Ne.report&&Ne.report.done)){xf=setTimeout(t,900);return}let e=Jc.boxes.slice(),i=[];for(let o of ft.floors){for(let a of o.furniture){let l=Jc.index.get(a);l!=null&&o.items&&e.fill(-500,l*9,l*9+6)}for(let a of o.items||[]){if(a.h<.4)continue;let l=a.r%180===0,c=(l?a.w:a.d)/2,h=(l?a.d:a.w)/2,u=(r=a.y)!=null?r:o.base,f=["table","coffee","desk","console","side","uppers"].includes(a.k);i.push(a.x-c,a.k==="uppers"?u+4.9:f?u+a.h-.35:u+.1,-a.z-h,a.x+c,u+a.h,-a.z+h,.42,.36,.3)}}let s=new Float32Array(e.length+i.length);s.set(e),s.set(i,e.length),Vm({...Jc,boxes:s},Mt.points,!0)},1200)},see(n,t){let e=Mt.floors[n],i=e.F.rooms[t],s=Math.tan(Ei.degToRad(20)),r=At.aspect,o=Ts.clientHeight,a=Math.min(.62,(Ot("diy").offsetHeight+104)/o);ft.floors.length>1&&Ue!==n&&(Ue=n,or(!1),Bf());let l=new O(.1,1.5,.62).normalize(),c=1-a-.08,h=Math.max((i.w/2+1.4)/(s*r),(i.d/2+2.4)/(s*c),16),u=s*h*(a-.08),f=new O(i.x+i.w/2,e.F.base+2,-(i.z+i.d/2)+u);Tf(f.clone().addScaledVector(l,h),f,.8)},home:()=>ri(Vt),here(){let n=at.floor,t=at.active&&n&&n.F.index<ft.floors.length?at.roomHere():null,e=t?n.F.rooms.findIndex(i=>i.name===t.name&&i.x===t.x):-1;return e<0?null:[n.F.index,e]}}),eo=0;function Vm(n,t,e=!1){e||(eo=0,wf());let i=o=>{let a=new mt(o);return[a.r,a.g,a.b].map(l=>l*Math.PI*ze.env)},s=He.position.clone().sub(He.target.position).normalize(),r=new mt(ze.sunC);Ne.uniforms.uSkyE.value=.72*Math.PI*ze.env*.62,C0(n,t,{tris:new Float32Array(0),lamps:$0(ft),rooms:I0(ft),open:5,sun:{dir:[s.x,s.y,s.z],e:ze.sun,colour:[r.r,r.g,r.b]},sky:{top:i(ze.top),horizon:i(ze.horizon),ground:i(ze.bottom)},passes:5,rays:As?69:111},()=>{wf(),yi(900),eo||oo(.9,o=>{eo=o})},e)}var $n=new Map,Sf=0,to=null,xi=null,Bn=null,_f=null,gi=null;function kb(){for(let[t,e]of $n)t!==xi&&(e.rt.dispose(),$n.delete(t));let n=xi&&$n.get(xi);if(n)for(let t of js)t.envMap=n.rt.texture,t.envMapIntensity=1;to=n?xi:null,Bn=null,Sf=0}function wf(){to=null;for(let n of $n.values())n.rt.dispose();$n.clear(),xi=Bn=null,Ne.uniforms.uProbe.value=0;for(let n of js)n.envMap=null}function zb(n,t,e){let i=n.F.rooms[t],s=`${n.F.index}:${t}:${Pe}`,r=Ne.uniforms;if(xi===s&&(r.uProbe.value=Math.min(1,r.uProbe.value+e*3),to!==s))return;let o=$n.get(s);if(o&&to!==s){if(r.uProbe.value-=e*7,xi&&r.uProbe.value>0)return;r.uProbe.value=0,xi=s,Bn=null,$n.delete(s),$n.set(s,o);for(let c of js)c.envMap=o.rt.texture,c.envMapIntensity=1;r.uRoomE.value=o.E,r.pAt.value.copy(o.at),r.pMin.value.set(i.x+.37,n.F.base,-(i.z+i.d)+.37),r.pMax.value.set(i.x+i.w-.37,n.F.base+9.5,-i.z-.37);return}if(gi||(gi=new us(.2,2e3,new Zs(256,{type:pn}))),(!Bn||Bn.key!==s)&&(Bn={key:s,side:0,rooms:Gm(n.F,i.x+i.w/2,i.z+i.d/2)},gi.position.set(i.x+i.w/2,n.F.base+4.6,-(i.z+i.d/2)),gi.coordinateSystem!==Tt.coordinateSystem&&(gi.coordinateSystem=Tt.coordinateSystem,gi.updateCoordinateSystem()),gi.updateMatrixWorld(!0)),at.busy){Sf=0;return}if((Sf+=e)<.3)return;if(Bn.side<6){let c=r.uProbe.value,h=_i.visible;r.uProbe.value=0,_i.visible=!1,Rs(Bn.rooms),Tt.setRenderTarget(gi.renderTarget,Bn.side++),Tt.render(Te,gi.children[Bn.side-1]),Tt.setRenderTarget(null),r.uProbe.value=c,_i.visible=h,Rs(si);return}_f||(_f=new Js(Tt));let a=Mt.points.meter(Mt.points.room(n.F,t)),l={rt:_f.fromCubemap(gi.renderTarget.texture),at:gi.position.clone(),E:a?a[0]*Kc(r.uDay.value)+a[1]*Kc(r.uLamp.value):1};if(to===s){$n.get(s).rt.dispose();for(let c of js)c.envMap=l.rt.texture;r.uRoomE.value=l.E,to=null,Bn=null}if($n.set(s,l),$n.size>5){for(let[c,h]of $n)if(c!==xi&&c!==s){h.rt.dispose(),$n.delete(c);break}}}var si=null,jc="";function Gm(n,t,e){let i=new Map,s=uf(n,t,e),r=n.rooms.findIndex(o=>o.type==="stairs");if(i.set(n.index,s),r>=0&&s.has(r)||at.onStair||at.guiding||n.index>=ft.floors.length)for(let o of[n.index-1,n.index+1]){let a=Mt.floors[o]&&Mt.floors[o].F,l=a&&a.rooms.find(c=>c.type==="stairs");l&&i.set(o,uf(a,l.x+l.w/2,l.z+l.d/2))}return i}var Hb=new Set(["rug","metal","matt","gloss"]);function Rs(n){let t=Vt==="walk"||Vt==="outside";for(let e of Mt.floors){let i=n&&n.get(e.F.index),s=e.F.items&&Mt.points;for(let r of e.furniture.children){let o=r.userData;s?n?r.visible=o.room!=null&&!!i&&i.has(o.room):r.visible=o.fan?t:o.room==null&&(t||!o.hang)&&!(Vt==="outside"&&Hb.has(r.name)):r.visible=!n||!!i}e.interior.visible=!n||!!i,e.ceil&&(e.ceil.visible=t&&(!n||!!i))}}function Ff(){if(Vt==="walk"&&at.active&&at.floor){let n=At.position,t=at.floor.F,e=`${t.index}:${Math.floor(n.x*2)}:${Math.floor(n.z*2)}:${at.onStair||at.guiding?1:0}`;if(e===jc)return;jc=e,si=Gm(t,n.x,-n.z),Rs(si)}else si&&(si=null,jc="",Rs(null))}var Ci=1,Kc=n=>.2126*n.r+.7152*n.g+.0722*n.b;function Vb(n){let t=Ne.uniforms,e=Vt==="walk"&&at.active,i=Vt==="dollhouse"?.45:1;t.uBaked.value+=(eo*i-t.uBaked.value)*Math.min(1,n*5);let s=ft.camera.radius,r=Math.hypot(At.position.x-ft.footprint.width/2,At.position.z+ft.footprint.depth/2);Te.fog.near=r+s*.9,Te.fog.far=r+s*10.5,Te.fog.color.copy(ke.horizon.value).multiplyScalar(ke.gain.value*.96),ws.uHouse.value.set(ft.footprint.width/2,0,-ft.footprint.depth/2),ws.uClear.value=Vt==="walk"&&at.active?-1:s*.45;let o=(Pe?so.exp:ze.exp)*(Vt==="dollhouse"?1.2:1);if(Vt==="walk"&&eo){let a=At.position,l=Mt.floors.find(u=>a.y>u.F.base&&a.y<u.F.base+9.6),c=l?l.F.rooms.findIndex(u=>a.x>u.x&&a.x<u.x+u.w&&-a.z>u.z&&-a.z<u.z+u.d):-1;!e&&c<0&&l===Mt.floors[0]&&(o*=1+1.4*Math.max(0,Math.min(1,(7-a.z)/6)));let h=c>=0?Mt.points.meter(Mt.points.room(l.F,c)):null;h&&e&&!vi.size&&!at.guiding&&!Mt.points.job&&zb(l,c,n),h&&(o=Math.max(o*.9,Math.min(o*7,sS/Math.max(.05,h[0]*Kc(t.uDay.value)+h[1]*Kc(t.uLamp.value)))))}if(!e&&(xi||Bn)){xi=Bn=null,t.uProbe.value=0;for(let a of js)a.envMap=null}Ci+=(o-Ci)*Math.min(1,n*(o<Ci?2.6:1.7)),Tt.toneMappingExposure=Ci,ws.uOut.value=Math.min(1,Math.pow((Pe?so.exp:ze.exp)/Ci,.7))}function Ef(n){n.traverse(t=>{t.geometry&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function Gb(){let n=ft.footprint.width,t=ft.footprint.depth,e=Math.max(n,t)*1.4+20,i=ft.camera.radius;{let r=i*12,o=Ii.geometry,a=o.attributes.uv,l=o.attributes.position;Ii.scale.setScalar(r);for(let c=0;c<l.count;c++)a.setXY(c,l.getX(c)*r*.6,l.getY(c)*r*.6);a.needsUpdate=!0}Ii.position.set(n/2,-.2,-t/2),Te.fog.near=i*1.8,Te.fog.far=i*9,He.position.set(n/2-e*1.55,e*2.5*(Pe?so.sunH:ze.sunH),-t/2+e*2.15),ke.sunDir.value.copy(He.position).sub(new O(n/2,0,-t/2)).normalize(),He.target.position.set(n/2,0,-t/2);let s=He.shadow.camera;s.left=s.bottom=-e,s.right=s.top=e,s.near=e*.8,s.far=e*7,s.updateProjectionMatrix()}function Wm(n,{lift:t=0,open:e=!1}={}){let i=ft.footprint.width,s=ft.footprint.depth,r=ft.heights.plinth+ft.floors.length*ft.heights.floor+(e?-5:3)+t,o=[];for(let M of[-1,i+1])for(let E of[0,r])for(let T of[1,-s-1])o.push(new O(M,E,T));let a=Math.max(1,Ts.clientHeight),l=a<500,c=1-2*(l?70:100)/a,h=-1+2*(l?96:146)/a,u=-.9,f=Math.max(1,Ts.clientWidth),d=e&&ft.floors.length>1?1-152/f:.9,m=At.clone();m.fov=40,m.aspect=At.aspect,m.updateProjectionMatrix();let x=n.clone().normalize(),g=new O(i/2,r*.42,-s/2),p=M=>{m.position.copy(g).addScaledVector(x,M),m.lookAt(g),m.updateMatrixWorld();let E=1/0,T=-1/0,_=1/0,b=-1/0;for(let S of o){let A=S.clone().project(m);E=Math.min(E,A.x),T=Math.max(T,A.x),_=Math.min(_,A.y),b=Math.max(b,A.y)}return{x0:E,x1:T,y0:_,y1:b}},v=M=>M.x0>=u&&M.x1<=d&&M.y0>=h&&M.y1<=c,y=10;for(let M=0;M<2;M++){let E=5,T=3e3;for(let P=0;P<40;P++){let U=(E+T)/2;v(p(U))?T=U:E=U}y=T;let _=p(y),b=(_.x0+_.x1)/2-(u+d)/2,S=(_.y0+_.y1)/2-(c+h)/2,A=new O().setFromMatrixColumn(m.matrixWorld,0),R=new O().setFromMatrixColumn(m.matrixWorld,1),C=Math.tan(Ei.degToRad(m.fov)/2)*y,L=C*m.aspect;g=g.clone().addScaledVector(A,b*L).addScaledVector(R,S*C)}return{pos:g.clone().addScaledVector(x,y),target:g}}var Xm=()=>Wm(new O(.52,.17,.84)),An=null;function ar(){if(!An)return;let n=An;An=null,vi.delete(n.tw),n.undo&&n.undo()}function th(n,t,{e,done:i,undo:s}={}){ar();let r=()=>{An=null,i&&i()},o=An={tw:oo(n,t,{e,done:r}),undo:s,skip:()=>{An===o&&(vi.delete(o.tw),t(1),r())}}}function Tf(n,t,e=1.1,i){let s=At.position.clone(),r=ye.target.clone(),o=At.fov;th(e,a=>{At.position.lerpVectors(s,n,a),ye.target.lerpVectors(r,t,a),At.lookAt(ye.target),At.fov!==40&&(At.fov=sn(o,40,a),At.updateProjectionMatrix())},{done:i})}ye.addEventListener("start",()=>{!Rn&&Vt!=="walk"&&ar()});var da=new Map;function Rm(n,t,e){let i=da.get(n),s=n.position.y;i&&vi.delete(i),n.visible=!0,da.set(n,oo(.7,r=>{n.position.y=sn(s,t,r)},{cast:!0,done:()=>{da.delete(n),e&&e()}}))}function qm(){for(let n of da.values())vi.delete(n);da.clear()}var Dn=null,Wb=new Set(["ext","int"]);function Of(){Dn&&Dn.rig&&Dn.end();let n=new Re,t=[],e=[],i=[],s=ft.floors.length;ft.floors.forEach((y,M)=>{let E=[],T=ft.footprint.width,_=ft.footprint.depth,b=[];for(let P of y.rooms)for(let U of[P.x,P.x+P.w])for(let k of[P.z,P.z+P.d])b.push([U,k,(U<.2||U>T-.2?1:0)+(k<.2||k>_-.2?1:0)]);b.sort((P,U)=>U[2]-P[2]);let S=y.rooms.filter(P=>P.type==="balcony"&&/terrace/i.test(P.name));for(let[P,U]of b)E.every(k=>Math.hypot(k[0]-P,k[1]-U)>7.5)&&!S.some(k=>P>k.x-.1&&P<k.x+k.w+.1&&U<k.z+k.d-.1&&U>k.z-.1)&&E.push([P,U]);let A=new di(new os(.7,1,.7).translate(0,.5,0),fe.concrete,E.length),R=new qt,C=M?y.base:0,L=y.base+ft.heights.floor-C;E.forEach(([P,U],k)=>A.setMatrixAt(k,R.makeScale(1,L,1).setPosition(P,0,-U))),A.position.y=C,A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,n.add(A),t.push(A)});let r=new Map,o=(y,M)=>{if(r.has(y))return;let E=new jt(M,y);E.scale.setScalar(1e-5),E.receiveShadow=!0,r.set(y,E),n.add(E)};Mt.root.add(n);let a=(y,M,E,T=ih.out)=>{e.push({t:y,d:M,f:E,e:T,x:-1}),E(0)},l=(y,M)=>a(M,.01,E=>{for(let T of y)T.visible=E>.5}),c=(y,M,E)=>a(M,E,T=>{y.visible=T>0,y.scale.y=Math.max(.001,T)}),h=y=>{let M=[];return y.traverse(E=>{E.isMesh&&M.push(E)}),M},u=.5,[f,...d]=Mt.roof.children,m=y=>y.content.children.filter(M=>M.name==="slab"||M.name==="floors"),x=Mt.floors.map(y=>{let M=m(y).flatMap(h),E=M.map(_=>_.material);M.forEach(_=>{o(_.material,_.geometry),o(fe.concrete,_.geometry),_.material=fe.concrete});let T=()=>M.forEach((_,b)=>{_.material=E[b]});return i.push(T),T});Mt.floors.forEach((y,M)=>{c(t[M],u,.6),M&&l(m(y),u-.12),u+=.72}),l([f],u-.12);let g=u+.15;u=g;let p=[];Mt.floors.forEach((y,M)=>{let E=y.content.children.filter(S=>!m(y).includes(S)),T=[y.interior,...Object.values(y.facades)];for(let S of T){let A=h(S).filter(U=>Wb.has(U.userData.material)),R=h(S).filter(U=>!A.includes(U));A.forEach(U=>{o(fe.brick,U.geometry);for(let k of[U.material].flat())o(k,U.geometry)});let C=A.map(U=>U.material),L=R.map(U=>U.visible);A.forEach(U=>{U.material=Array.isArray(U.material)?[fe.brick,fe.brick]:fe.brick});let P=()=>{A.forEach((U,k)=>{U.material=C[k]}),R.forEach((U,k)=>{U.visible=L[k]}),S.scale.y=1,S.visible=!0};R.forEach(U=>{U.visible=!1}),c(S,u,.75),i.push(P),p.push({i:M,g:S,done:P})}let _=E.filter(S=>!T.includes(S)&&!S.userData.room),b=_.map(S=>S.visible);_.forEach(S=>{S.visible=!1}),i.push(()=>_.forEach((S,A)=>{S.visible=b[A]})),p.push({i:M,g:null,done:()=>_.forEach((S,A)=>{S.visible=b[A]})}),u+=.62});let v=u+.35;u=v,l(d,u);for(let y=s-1;y>=0;y--)for(let M of["back","left","right","front",null]){let E=Mt.floors[y],T=p.filter(_=>_.i===y&&(M?_.g===E.facades[M]:_.g===E.interior||!_.g));T.length&&(a(u,.01,_=>{_>.5&&(T.forEach(b=>b.done()),M||x[y]())}),u+=.17)}return l([],u),a(u,.01,y=>{n.visible=y<.5}),Dn={rig:n,steps:e,len:u+.5,marks:[["frame",0],["walls",g],["finish",v]],at:"",set(y){for(let M of this.steps){let E=Math.max(0,Math.min(1,(y-M.t)/M.d));E!==M.x&&(M.x=E,M.f(M.e(E)))}for(let[M,E]of this.marks)y>=E&&this.marks.findIndex(T=>T[0]===M)>this.marks.findIndex(T=>T[0]===this.at)&&(this.at=M,Nn({type:"film",at:M}))},end(){this.set(1e6),i.forEach(y=>y()),Mt.root.remove(n),t.forEach(y=>{y.geometry.dispose(),y.dispose()}),this.rig=null}},Tt.shadowMap.needsUpdate=!0,Dn}function Ym(n=!1){Rn=!0;let t=Dn&&Dn.rig?Dn:Of();ye.enabled=!1,pa(!0),setTimeout(()=>Ot("loading").classList.add("gone"),150);let e=Xm(),i=e.pos.distanceTo(e.target),s=Math.atan2(e.pos.x-e.target.x,e.pos.z-e.target.z),r=(e.pos.y-e.target.y)/i,o=s-(n?1.75:.7),a=t.len*(n?1.35:.62);th(a,c=>{t.set(c*t.len);let h=ih.inOut(c),u=sn(o,s,h),f=sn(r+.2,r,h),d=i*sn(1.06,1,h),m=Math.sqrt(Math.max(0,1-f*f));At.position.set(e.target.x+Math.sin(u)*m*d,e.target.y+f*d,e.target.z+Math.cos(u)*m*d),ye.target.copy(e.target),At.lookAt(e.target)},{e:c=>c,done:()=>{if(t.end(),Dn=null,Rn=!1,ye.enabled=!0,At.position.copy(e.pos),ye.target.copy(e.target),At.lookAt(e.target),Tt.shadowMap.needsUpdate=!0,_a=performance.now()+1500,yi(3e3),no||(pa(!1),zn(ft.floors.length>1?"Tap Rooms to see inside every floor":"Tap Rooms to see inside")),ri("outside",{fly:!1}),no&&pa(!0),Nn({type:"settled"}),n){let c=performance.now(),h=ft,u=()=>{if(!(ft!==h||!no||Dn||performance.now()-c>4e4)){if(!eo)return setTimeout(u,200);Pe||ya(!0)}};u(),Nn({type:"film",at:"done"})}}}),An.tw.cast=!0}function Xb(){!Mt||Rn||(Vt!=="outside"&&ri("outside",{fly:!1}),Pe&&ya(!1),ar(),Of(),Ym(!0))}var no=!1;function qb(n){no=!!n,Mt&&!Rn&&pa(no)}var $m=["outside","dollhouse","walk"];function Zm(n){let t=document.querySelector(".modes");t.style.setProperty("--at",String(Math.max(0,$m.indexOf(n))));for(let e of t.querySelectorAll("button"))e.classList.toggle("on",e.dataset.mode===n),e.setAttribute("aria-selected",String(e.dataset.mode===n));document.body.dataset.mode=n,ao()}function ri(n,{fly:t=!0}={}){if($m.includes(n)||(n="dollhouse"),!(n==="walk"&&Vt==="walk"&&(at.active||An))){if(ar(),yi(1500),Vt=n,Zm(n),jm(n==="dollhouse"),n==="walk"){let i=We.open&&We.room;return i?io({...ft.floors[i[0]].rooms[i[1]],floor:i[0]},i[0]):io()}if(Kb(!t),Ff(),rh(),ye.enabled=!0,Bf(),t){let i=Xm();if(n==="dollhouse"){let s=Ue>=0?Mt.floors[Ue].F:null,r=Wm(s?new O(.12,1.5,.62):new O(.34,.95,.86),{lift:s?0:(Mt.floors.length-1)*12,open:!0});if(s){let o=s.base+2-r.target.y;r.target.y+=o,r.pos.y+=o}Tf(r.pos,r.target)}else Tf(i.pos,i.target)}We.turned()}}function rh(){let n=Vt==="walk"||Vt==="outside";Rs(si),Ii.material=n?va:Hm;for(let t of Mt.garden.children)t.userData.far&&(t.visible=n)}function Bf(){let n=Mt.floors.length,t=Vt==="dollhouse"&&n>1&&Ue<0?12:0;Mt.floors.forEach((i,s)=>{let r=Ue>=0&&s>Ue&&Vt!=="walk";Rm(i.group,r?70+s*10:s*t,()=>{i.group.visible=!r})});let e=Vt==="dollhouse"||Ue>=0;Rm(Mt.roof,e?80:n*t,()=>{Mt.roof.visible=!e})}var Yb=(n,t)=>t===0?"G":String(t);function $b(){let n=Ot("floors");if(n.innerHTML="",ft.floors.length<2){n.hidden=!0;return}n.hidden=Vt==="walk";let t=document.createElement("span");t.className="lift-slider";let e=document.createElement("span");e.className="lift-name",n.append(t,e);let i=(s,r,o)=>{let a=document.createElement("button");a.innerHTML=s,a.dataset.i=r,a.dataset.label=o,a.setAttribute("aria-label",o),a.onclick=()=>Jm(r),n.appendChild(a)};i('<svg viewBox="0 0 24 24"><path d="M12 3.5 20 7.5 12 11.5 4 7.5z"/><path d="M4 12 12 16 20 12"/><path d="M4 16.5 12 20.5 20 16.5"/></svg>',-1,"All floors");for(let s=ft.floors.length-1;s>=0;s--)i(Yb(ft.floors[s].label,s),s,String(ft.floors[s].label).split(" \u2014 ")[0]);or(!1)}function or(n=!0){let t=Ot("floors"),e=[...t.querySelectorAll("button")];if(!e.length)return;let i=e.findIndex(r=>Number(r.dataset.i)===Ue);e.forEach((r,o)=>r.classList.toggle("on",o===i)),t.style.setProperty("--at",String(Math.max(0,i)));let s=t.querySelector(".lift-name");s&&i>=0&&(s.textContent=e[i].dataset.label,s.classList.remove("flash"),n&&(s.offsetWidth,s.classList.add("flash")))}function Jm(n){if(Ue=ft.floors.length===1?-1:n,or(),Vt==="walk"){let t=Mt.floors[Math.max(0,n)],e=Qm(t.F);at.enter(t,e,ft.heights.eye);return}ri(Vt==="outside"&&n>=0?"dollhouse":Vt)}var Cm=!1;function jm(n){if(n===Cm)return;Cm=n,fe.capExt.userData.dark=n;let t=new mt("#3A3531"),e=fe.capExt.color.clone(),i=fe.capInt.color.clone(),s=n?t:fe.ext.color.clone(),r=n?t:new mt("#F6F2EA");oo(.45,o=>{fe.capExt.color.lerpColors(e,s,o),fe.capInt.color.lerpColors(i,r,o)})}function Zb(n){let t=Ot("here");t.textContent!==n&&(t.textContent=n,t.classList.remove("roll"),t.offsetWidth,t.classList.add("roll"))}function Qm(n){let t=["living","dining","passage","master_bedroom","bedroom","kitchen"];for(let e of t){let i=n.rooms.find(s=>s.type===e);if(i)return i}return n.rooms[0]}var ni=null;function Af(){let n=Math.max(.3,At.aspect),t=Ei.radToDeg(2*Math.atan(Math.tan(Ei.degToRad(60)/2)/n));return Math.max(56,Math.min(77,t))}function Jb(n){let t=(n.F.openings||[]).find(s=>s.main&&s.kind==="door"&&s.o==="h"&&Math.abs(s.at)<.6);if(!t)return null;let e=n.facades.front.children.find(s=>s.userData.material==="teak"),i=-t.at;return{x:(t.a+t.b)/2,swing:(s,r)=>{if(!e)return;let o=s*(r?-1.65:1.65),a=r?t.b:t.a;e.rotation.y=o,e.position.set(a-(a*Math.cos(o)+i*Math.sin(o)),e.position.y,i-(-a*Math.sin(o)+i*Math.cos(o)))}}}function io(n=null,t=null,e=!1,i=null){ar(),qm(),jm(!1),Vt="walk",rh(),Zm("walk");let s=t!=null?t:Math.max(0,Ue);Mt.floors.forEach(p=>{p.group.visible=!0,p.group.position.y=0}),Mt.roof.visible=!0,Mt.roof.position.y=0;for(let p of Mt.floors)for(let v of Object.values(p.facades))v.scale.y=1,bf.set(v,1);ni={pos:At.position.clone(),target:ye.target.clone()},ye.enabled=!1;let r=Mt.floors[s],o=n||Qm(r.F),a=r.F.base+ft.heights.eye,l=at.bestSpot(r.F,o)||{x:o.x+o.w/2,pz:o.z+o.d/2,yaw:0},c=()=>{at.enter(r,o,ft.heights.eye),Tt.shadowMap.needsUpdate=!0,jb(),i&&i()},h=At.fov,u=s===0&&(e||!n)&&Jb(r);Tt.shadowMap.needsUpdate=!0;let f=u&&at.route(r.F,at.nearestFree(r.F,u.x,2.2),[l.x,l.pz]),d=-1,m=p=>{Math.abs(p-d)<.02&&p!==0||(d=p,u.swing(p,l.x<u.x),Tt.shadowMap.needsUpdate=!0)},x=(p,v,y)=>new O(p,v,y),g=x(l.x-Math.sin(l.yaw)*6,a+6*Math.tan(at.tiltFor(o)),-l.pz-Math.cos(l.yaw)*6);if(f){let p=[ni.pos,x(u.x+1,a+3,19),x(u.x,a+.4,7),x(u.x,a,1.4),...f.map(([R,C])=>x(R,a,-C)),x(l.x,a,-l.pz)].filter((R,C,L)=>!C||R.distanceTo(L[C-1])>.6),v=new Lo(p,!1,"centripetal"),y=ni.target.clone(),M=x(u.x,a-.3,0),E=new O,T=x(l.x,a-.5,-l.pz),_=(R,C,L)=>{let P=Math.max(0,Math.min(1,(L-R)/(C-R)));return P*P*(3-2*P)},b=v.getLength(),S=(b-ni.pos.distanceTo(p[1]))/b,A=R=>R<.32?(1-S)*_(0,.36,R)/_(0,.36,.32):1-S+S*(1-Math.pow(1-(R-.32)/.68,1.5));th(5.2,R=>{let C=A(R);v.getPointAt(Math.min(1,C),At.position);let L=At.position.z,P=_(16,3,L);E.lerpVectors(y,M,_(0,.3,R)),E.lerp(T,_(8,-1,L)),E.lerp(g,_(.72,1,R)),E.distanceTo(At.position)<1.5&&E.copy(g),At.lookAt(E),m(L>-3.5?P:1-_(.8,.98,R)),At.fov=sn(h,Af(),_(0,.6,R)),At.updateProjectionMatrix()},{e:R=>R,done:()=>{m(0),c()},undo:()=>m(0)}),zn("Tap to step straight in")}else{let p=x(l.x,a,-l.pz),v=At.quaternion.clone(),y=new qt().lookAt(p,g,eg),M=new Be().setFromRotationMatrix(y);th(1.1,E=>{At.position.lerpVectors(ni.pos,p,E),At.quaternion.slerpQuaternions(v,M,E),At.fov=sn(h,Af(),E),At.updateProjectionMatrix()},{done:c})}Ot("labels").innerHTML=""}function jb(){document.body.classList.add("walking"),Ot("walkui").hidden=!1,Km(),We.open?We.turned():zn("Tap a room, or tap the floor, to walk there")}var Rf=null;function Km(){let n=Ot("goto");n.innerHTML="";let t=at.floor;if(Rf=t,!t)return;let e=at.roomHere(),i=(o,a,l="")=>{let c=document.createElement("button");c.textContent=o,l&&(c.className=l),c.style.setProperty("--i",String(n.children.length)),c.onclick=a,n.appendChild(c)},s=t.F.rooms.filter(o=>o.type!=="stairs"&&o.w*o.d>=12).sort((o,a)=>(o.type==="living"?-1:0)-(a.type==="living"?-1:0)||o.name.localeCompare(a.name));for(let o of s)i(o.name,()=>Qb(o),e&&e.name===o.name?"on":"");let r=ii.indexOf(t);at.stairUp(t)&&ii[r+1]&&i(`\u2191 ${String(ii[r+1].F.label).split(" \u2014 ")[0]}`,()=>Cf(!0),"floor"),at.stairDown(t)&&ii[r-1]&&i(`\u2193 ${String(ii[r-1].F.label).split(" \u2014 ")[0]}`,()=>Cf(!1),"floor")}function Qb(n){let t=at.floor.F,e=at.camera.position,i=at.bestSpot(t,n),s=i?[i.x,i.pz]:at.nearestFree(t,n.x+n.w/2,n.z+n.d/2),r=at.route(t,[e.x,-e.z],s);if(!r)return zn(`No way through to the ${n.name.toLowerCase()} from here`);let o=()=>{i&&(at.turn=i.yaw,at.look.toPitch=at.tiltFor(n))};at.goTo(r,o)?zn(`Walking to the ${n.name.toLowerCase()}`):o()}function Cf(n){let t=n?at.stairUp():at.stairDown();if(!t)return;let e=at.floor.F,i=at.camera.position,s=n?t.foot:t.head,r=at.route(e,[i.x,-i.z],s),o=()=>{at.climb(n)&&zn(n?`Climbing \u2014 ${t.report?t.report.risers:""} steps, turning on the landing`:"Going down")};if(!r||Math.hypot(s[0]-i.x,s[1]+i.z)<5&&Vc(e.walk,[i.x,-i.z],s))return o();at.goTo(r,o),zn("Walking to the stair")}function Kb(n=!0){let t=()=>{At.fov!==40&&(At.fov=40,At.updateProjectionMatrix()),ni&&(At.position.copy(ni.pos),ye.target.copy(ni.target),ni=null),ye.update()};if(!at.active){ni&&(n?t():(ye.target.copy(At.getWorldDirection(new O)).multiplyScalar(10).add(At.position),ni=null));return}at.active=!1,at.stopAuto(),at.guide=null,at.move={x:0,y:0},document.body.classList.remove("walking"),Ot("walkui").hidden=!0,At.up.set(0,1,0),_i.visible=!1,n?t():(ye.target.copy(At.getWorldDirection(new O)).multiplyScalar(10).add(At.position),ni=null)}var eh=new Vs,Kr=null;Tt.domElement.addEventListener("pointerdown",n=>{Kr=n.isPrimary?[n.clientX,n.clientY,performance.now()]:null});Tt.domElement.addEventListener("pointerup",n=>{if(!Kr||Rn&&!Dn)return;let t=Math.hypot(n.clientX-Kr[0],n.clientY-Kr[1]),e=Kr[2];if(Kr=null,t>8||performance.now()-e>450)return;if(Rn&&Dn&&An||Vt==="walk"&&An&&!at.active)return An.skip();let i=Tt.domElement.getBoundingClientRect();if(Vt==="walk")return tS((n.clientX-i.left)/i.width,(n.clientY-i.top)/i.height);eh.setFromCamera(new St((n.clientX-i.left)/i.width*2-1,-((n.clientY-i.top)/i.height)*2+1),At);let s=Mt.floors.filter(o=>o.group.visible).flatMap(o=>o.pick),r=eh.intersectObjects(s,!1)[0];if(r&&Vt==="dollhouse"){let o=r.object.userData.room;We.open?We.enter(o.floor,Mt.floors[o.floor].pick.indexOf(r.object)):io(o,o.floor)}else r&&Vt==="outside"&&zn("Tap Rooms to step into one")});function tS(n,t){if(!at.active||at.guiding||!at.floor)return;eh.setFromCamera(new St(n*2-1,-t*2+1),At);let e=at.floor.F,i=At.position,s=eh.ray.direction,r=um(e,i.x,i.y,-i.z,s.x,s.y,-s.z);if(!r)return;let o=r.x,a=r.z,l=at.roomySpot(e,o,a),c=at.route(e,[i.x,-i.z],l);if(!c)return zn("Can't get there from here");let h=()=>{let u=At.position;at.sight(e,u.x,-u.z,at.yaw)<6&&(at.turn=at.bestView(e,u.x,-u.z))};at.goTo(c,h)||h()}var Jr=new Map,Zc=new O;function eS(){let n=Ot("labels");if(Vt!=="dollhouse"||Rn){Jr.size&&(n.innerHTML="",Jr.clear());return}let t=Tt.domElement.clientWidth,e=Tt.domElement.clientHeight,i=[],s=Ue<0&&Mt.floors.length>1;for(let a of Mt.floors)if(a.group.visible){if(s){i.push({key:`floor|${a.F.index}`,text:`${String(a.F.label).split(" \u2014 ")[0]} \u203A`,sub:"",tap:()=>Jm(a.F.index),cls:"label floor",at:[-1.5,a.group.position.y+a.F.base+4.5,1.5],prio:0});continue}if(!(Ue>=0&&a.F.index!==Ue)){if(a.F.stair&&a.F.stairRoom){let l=a.F.stair,c=a.F.stairRoom;i.push({key:`stair|${a.F.index}`,text:"Stairs",sub:l.report?`${l.report.risers} steps`:"",tap:()=>nS(a.F.index),cls:"label stair",at:[c.x+c.w/2,a.group.position.y+a.F.base+6.5,-(c.z+c.d/2)],prio:-1e6})}for(let l of a.F.rooms)l.type==="stairs"||l.area<30||i.push({key:`d${a.F.index}|${l.name}|${l.x}|${l.z}`,text:l.name,sub:`${nh(l.w)} \xD7 ${nh(l.d)}`,tap:()=>{Ue=a.F.index,io(l,a.F.index)},cls:"label",at:[l.x+l.w/2,a.group.position.y+a.F.base+1.2,-(l.z+l.d/2)],prio:-l.area*(/bath|toilet|dress|passage|store|utility|balcony|sitout/.test(l.type)?.2:1)})}}i.sort((a,l)=>a.prio-l.prio);let r=[],o=new Set;for(let a of i){o.add(a.key);let l=Jr.get(a.key);l||(l=document.createElement("button"),l.className=a.cls,l.innerHTML=a.sub?`${a.text}<small>${a.sub}</small>`:a.text,l.onclick=a.tap,n.appendChild(l),Jr.set(a.key,l),l._w=l.offsetWidth||90,l._h=l.offsetHeight||26),Zc.set(a.at[0],a.at[1],a.at[2]).project(At);let c=l._w,h=l._h,u=(1-Zc.y)/2*e,f=(Zc.x+1)/2*t;a.prio===0&&f>-c&&f<t+c&&(f=Math.max(c/2+10,Math.min(t-c/2-10,f)));let d=Zc.z<1&&f>0&&f<t&&u>74&&u<e-150,m=!1,x=0;if(d)for(x of[l._dy||0,0,-h*.55,h*.55]){let g=[f-c/2-3,u+x-h/2-2,f+c/2+3,u+x+h/2+2];if(!r.some(p=>g[0]<p[2]&&g[2]>p[0]&&g[1]<p[3]&&g[3]>p[1])){r.push(g),l._dy=x,m=!0;break}}l._on!==m&&(l._on=m,l.style.opacity=m?"1":"0",l.style.pointerEvents=m?"auto":"none"),m&&(l.style.translate=`${f.toFixed(1)}px ${(u+x).toFixed(1)}px`)}for(let[a,l]of Jr)o.has(a)||(l.remove(),Jr.delete(a))}function nh(n){let t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e===12&&(t++,e=0),`${t}'${e?e+'"':""}`}function nS(n){let[t,e]=Mt.floors[n].F.stair.foot;Ue=n,io({name:"Staircase",type:"stairs",x:t-.5,z:e-.5,w:1,d:1},n,!1,()=>at.climb(!0))}var Pm=new O;function iS(n){var t;Pm.copy(At.position).sub(ye.target).setY(0).normalize();for(let e of Mt.floors)for(let[i,s]of Object.entries(e.facades)){let r=tm[i].dot(Pm)>.18,o=Vt==="dollhouse"&&r?Fb:1,a=(t=bf.get(s))!=null?t:1,l=a+(o-a)*Math.min(1,n*7);Math.abs(l-a)>.001&&(Tt.shadowMap.needsUpdate=!0),bf.set(s,l),Math.abs(l-a)>.002&&(Tt.shadowMap.needsUpdate=!0,yi(200)),s.scale.y=l;let c=l>.92;for(let h of s.children)(h.userData.material==="shade"||h.userData.material==="glass"||h.userData.material==="frame")&&(h.visible=c)}}function kf(){let n=ft&&ft.elevation;return n&&n.palette?{id:"style",name:"As designed",...n.palette}:null}function tg(){let n=Ot("palette-list");n.innerHTML="";let t=kf();for(let e of t?[t,...mn]:mn){let i=document.createElement("button");i.dataset.id=e.id,i.innerHTML=`<i style="background:${e.wall};--trim:${e.trim}"></i>${e.name}`,i.onclick=()=>zf(e.id),n.appendChild(i)}}function zf(n,t=!0){var s;let e=kf(),i=n==="style"&&e||mn.find(r=>r.id===n)||e||mn[0];Vu(fe,e&&i!==e?{...e,...i,accent:e.accent,roofColor:e.roofColor}:i);for(let r of Ot("palette-list").children)r.classList.toggle("on",r.dataset.id===i.id);try{localStorage.setItem(`bricks3d.palette.${((s=ft==null?void 0:ft.elevation)==null?void 0:s.id)||""}`,i.id)}catch{}t&&Nn({type:"palette",id:i.id})}var ze={top:"#3f78b8",horizon:"#d5e2ea",bottom:"#a7aa98",cloudLit:"#ffffff",cloudShade:"#bccad8",env:1,sun:7.4,sunC:"#FFE7C4",exp:.84,sunH:.92,uDay:"#ffffff",dayK:1,lampC:"#c9dfff",lampK:.5,glassOp:.2,glow:.35,shade:.35,cove:1.1},so={top:"#1c356f",horizon:"#b7958c",bottom:"#33353c",cloudLit:"#d99a8c",cloudShade:"#465482",env:.3,sun:.16,sunC:"#ffb48a",exp:1.8,sunH:.24,uDay:"#e6c9a8",dayK:.24,lampC:"#dfe9ff",lampK:2.4,glassOp:.24,glow:7,shade:2.6,cove:1.5},sS=2.5;{let n=()=>{rr.day=Am(ze),rr.dusk=Am({...so,top:"#4a4b5c",horizon:"#7d8094",cloudLit:"#8d8fae"})};n(),Tt.domElement.addEventListener("webglcontextrestored",()=>setTimeout(()=>{f0(Tt),n(),Te.environment=Pe?rr.dusk:rr.day,wf(),Tt.shadowMap.needsUpdate=!0},0)),Te.environment=rr.day,Te.environmentIntensity=ze.env;for(let t of["top","horizon","bottom","cloudLit","cloudShade"])ke[t].value.set(ze[t]);fe.f.cove.color.setScalar(ze.cove),Ne.uniforms.uLamp.value.set(ze.lampC).multiplyScalar(ze.lampK),ke.sunC.value.set(ze.sunC),He.color.set(ze.sunC),He.intensity=ze.sun,Ci=ze.exp}function ya(n){if(n===Pe&&!vi.size)return;Pe=n,Ot("time").classList.toggle("on",Pe),Ot("time-label").textContent=Pe?"Daytime":"Evening";let t=Pe?ze:so,e=Pe?so:ze,i=Ne.uniforms,s={},r={};for(let l of["top","horizon","bottom","cloudLit","cloudShade","sunC","uDay","lampC"])s[l]=new mt(t[l]),r[l]=new mt(e[l]);let o=He.position.y,a=o/t.sunH*e.sunH;oo(1.8,l=>{for(let h of["top","horizon","bottom","cloudLit","cloudShade"])ke[h].value.lerpColors(s[h],r[h],l);ke.sunC.value.lerpColors(s.sunC,r.sunC,l),ke.disc.value=sn(Pe?1:.5,Pe?.5:1,l),ke.gain.value=sn(Pe?1.9:.95,Pe?.95:1.9,l),l>.5&&(Te.environment=Pe?rr.dusk:rr.day),Te.environmentIntensity=sn(t.env,e.env,l),He.intensity=sn(t.sun,e.sun,l),He.color.lerpColors(s.sunC,r.sunC,l),He.position.y=sn(o,a,l),fe.f.cove.color.setScalar(sn(t.cove,e.cove,l)),ke.sunDir.value.copy(He.position).sub(He.target.position).normalize(),i.uDay.value.lerpColors(s.uDay,r.uDay,l).multiplyScalar(sn(t.dayK,e.dayK,l)),i.uLamp.value.lerpColors(s.lampC,r.lampC,l).multiplyScalar(sn(t.lampK,e.lampK,l)),fe.glass.opacity=sn(t.glassOp,e.glassOp,l),fe.f.glow.emissiveIntensity=sn(t.glow,e.glow,l),fe.f.shade.emissiveIntensity=sn(t.shade,e.shade,l),fe.lamp.emissiveIntensity=sn(t.glow,e.glow,l)*.6;let c=Pe?l:1-l;fe.wood.emissiveIntensity=c*.55,fe.stone.emissiveIntensity=c*.16;for(let h of[fe.f.glow,fe.f.shade]){let u=T0(h,"point");u&&(u.emissiveIntensity=h.emissiveIntensity)}bm(Pe?l:1-l),Em(new mt("#ffffff").lerp(new mt("#2e3350"),Pe?l:1-l))},{cast:!0}),Nn({type:"time",dusk:Pe})}for(let n of document.querySelectorAll(".modes button"))n.onclick=()=>ri(n.dataset.mode);Ot("time").onclick=()=>ya(!Pe);function rS(){let n=ft&&ft.elevation;if(!n||Qc)return;let t=Ot("style-list");t.innerHTML="";for(let e of n.styles||[]){let i=document.createElement("button");i.className=`style-card${e.id===n.id?" on":""}`,i.innerHTML=`<span class="sw">${e.colors.map(s=>`<i style="background:${s}"></i>`).join("")}</span><b>${e.name}</b><small>${e.region}</small>`,i.title=e.blurb,i.onclick=()=>oh({style:e.id},e.name),t.appendChild(i)}Ot("styles").hidden=!1,Ot("sheet-body").scrollTop=0}function ao(){Ot("styles").hidden=!0}var Pf=null;function oh(n,t,e){ao(),Ot("restyle").hidden=!1,clearTimeout(Pf),Pf=setTimeout(()=>{Ot("restyle").hidden||(Ot("restyle").hidden=!0,zn("Couldn't change the front \u2014 update the app, or try again on a better connection."))},n.photo?12e4:45e3),Ot("restyle-text").textContent=e||(t?`Building the ${t} front\u2026`:"Reading your idea\u2026"),Nn({type:"elevation",...n}),!window.BricksBridge&&typeof window.__bricks3dRestyle=="function"&&window.__bricks3dRestyle(n)}Ot("front").onclick=()=>Qr?We.start():Ot("styles").hidden?rS():ao();Ot("styles-close").onclick=ao;for(let[n,t]of[["style-describe","style-words"],["diy-describe","diy-words"]])Ot(n).onsubmit=e=>{e.preventDefault();let i=Ot(t).value.trim();i.length<3||oh({prompt:i.slice(0,300)})};Ot("style-photo").onclick=Ot("diy-photo").onclick=()=>oh({photo:!0});Tt.domElement.addEventListener("pointerdown",ao);tg();function pa(n){Ot("top").hidden=n,Ot("tour").hidden=n,Ot("dock").hidden=n,Ot("tools").hidden=n,Ot("floors").hidden=n||!ft||ft.floors.length<2}var Im=null;function zn(n){if(Li)return;let t=Ot("hint");t.textContent=n,t.hidden=!1,clearTimeout(Im),Im=setTimeout(()=>{t.hidden=!0},3800)}var Li=null,eg=new O(0,1,0);function sr(n,t,e){let i=Ot("tourcap");i.hidden=!1;let s=i.querySelector(".tc-text");Ot("tc-title").textContent=n,Ot("tc-sub").textContent=t||"",s.classList.remove("roll"),s.offsetWidth,s.classList.add("roll"),e!=null&&Ot("tc-fill").style.setProperty("--p",`${Math.round(e*100)}%`)}function ro(n=!1){if(!Li)return;let t=Li;t.stop=!0,Li=null;for(let e of t.tw)vi.delete(e);at.active||(Vt==="walk"&&An?An.skip():ar()),at.active&&!at.guide&&(at.stopAuto(),at.move={x:0,y:0}),document.body.classList.remove("touring"),Ot("tourcap").hidden=!0,(Vt==="outside"||Vt==="dollhouse")&&(ye.enabled=!0),n||zn("Tour stopped \u2014 you're in control"),Nn({type:"tour",playing:!1}),Ue>=0&&(Ue=-1,or(!1),Vt!=="walk"&&Bf())}var Lm=n=>`${Math.round(n).toLocaleString("en-IN")} sq ft`;function vf(n,t=3){return n.rooms.filter(e=>e.type!=="stairs"&&e.area>=70).sort((e,i)=>(i.type==="living")-(e.type==="living")||i.area-e.area).slice(0,t)}async function Hf(){if(!Mt||Rn)return;if(Li)return ro();We.open&&We.stop();let n=Li={stop:!1,tw:[]},t=()=>Li===n,e=m=>new Promise(x=>setTimeout(x,Df?Math.min(m,500):m)),i=(m,x,g=ih.inOut)=>new Promise(p=>{n.tw.push(oo(m,x,{e:g,done:p}))}),s=(m,x)=>{let g=ye.target.clone(),p=At.position.clone().sub(g);return i(m,v=>{t()&&At.position.copy(g).add(p.clone().applyAxisAngle(eg,x*v))})},r=async(m,x=.5)=>{at.turn=null;let g=at.yaw,p=m-x-g;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;let v=g+p;await i(1,y=>{t()&&at.active&&(at.yaw=g+p*y)}),t()&&await i(3.4,y=>{t()&&at.active&&(at.yaw=v+x*2*y)})},o=m=>new Promise(x=>{let g=at.floor.F,p=At.position,v=at.bestSpot(g,m),y=v?[v.x,v.pz]:at.nearestFree(g,m.x+m.w/2,m.z+m.d/2),M=at.route(g,[p.x,-p.z],y),E=!1,T=()=>{E||(E=!0,x(v?v.yaw:at.bestView(g,At.position.x,-At.position.z)))};(!M||!at.goTo(M,T))&&T(),setTimeout(T,16e3)}),a=(m,x)=>new Promise(g=>{let p=performance.now();(function v(){if(!t()||m()||performance.now()-p>x)return g();setTimeout(v,150)})()});document.body.classList.add("touring"),ao(),Nn({type:"tour",playing:!0});let l=Mt.floors.slice(0,2).filter(m=>vf(m.F).length),c=1+Mt.floors.length+l.reduce((m,x)=>m+vf(x.F,x.F.index?2:3).length,0)+1,h=0,u=()=>++h/c,f=ft.elevation?`${ft.elevation.name} front`:"",d=ft.floors.length===1?"1 floor":`${ft.floors.length} floors`;if(Ue=-1,or(!1),ri("outside"),sr(ft.name||Ot("name").textContent,[d,`${Math.round(ft.footprint.width)}' \xD7 ${Math.round(ft.footprint.depth)}'`,f].filter(Boolean).join(" \xB7 "),u()),await e(1300),!!t()&&(await s(10,Math.PI*2),!!t())){for(let m of Mt.floors){let x=m.F.rooms.filter(p=>p.type!=="stairs"),g=x.reduce((p,v)=>p+(v.area||0),0);if(Ue=Mt.floors.length>1?m.F.index:-1,or(),ri("dollhouse"),sr(String(m.F.label).split(" \u2014 ")[0],`${x.length} rooms \xB7 ${Lm(g)}`,u()),await e(1400),!t()||(await s(5.5,Math.PI/2.2),!t()))return}for(let m=0;m<l.length;m++){let x=l[m],g=vf(x.F,x.F.index?2:3);if(m===0){if(Ue=x.F.index,sr("Come in","Through the front door"),io(g[0],x.F.index,!0),await a(()=>at.active,9e3),!t())return}else{let p=at.stairUp();if(!p)break;sr("Up the stairs",p.report?`${p.report.risers} steps \xB7 ${p.report.riser_mm} mm risers`:String(x.F.label).split(" \u2014 ")[0]);let v=at.floor;if(Cf(!0),await a(()=>at.floor!==v&&!at.guide,3e4),!t()||(await e(500),!t()))return}for(let p=0;p<g.length;p++){let v=g[p],y=at.yaw;if(!(m===0&&p===0)&&(sr(v.name,"Walking there\u2026"),y=await o(v),!t())||(sr(v.name,`${nh(v.w)} \xD7 ${nh(v.d)} \xB7 ${Lm(v.area)}${l.length>1?" \xB7 "+String(x.F.label).split(" \u2014 ")[0]:""}`,u()),await r(y),!t())||(await e(300),!t()))return}}Ue=-1,or(!1),ri("outside"),sr("That's the house","Turn it, open a floor, or walk in yourself",1),await e(3600),t()&&ro(!0)}}Ot("tour").onclick=()=>Hf();Ot("tour-stop").onclick=n=>{n.stopPropagation(),ro()};document.addEventListener("pointerdown",n=>{Li&&!n.target.closest("#tourcap")&&ro()},!0);var xa=new Set,jr=!1;window.addEventListener("keydown",n=>{if(n.target&&n.target.closest&&n.target.closest("input, textarea"))return;let t=n.key.toLowerCase();if(Li&&t!=="t"&&ro(!0),["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&(xa.add(t),Vt==="walk"&&n.preventDefault()),n.repeat||n.ctrlKey||n.metaKey||n.altKey)return;let e={1:"outside",2:"dollhouse",3:"walk"}[t];e&&Mt&&!Rn?ri(e):t==="t"?Hf():t==="escape"&&Vt==="walk"&&ri("dollhouse")});window.addEventListener("keyup",n=>xa.delete(n.key.toLowerCase()));window.addEventListener("blur",()=>xa.clear());function oS(n){if(!(Vt==="walk"&&at.active)||at.guide){jr&&(at.move={x:0,y:0},jr=!1);return}let t=(...r)=>r.some(o=>xa.has(o)),e=(t("w","arrowup")?1:0)-(t("s","arrowdown")?1:0),i=(t("d")?1:0)-(t("a")?1:0),s=(t("e","arrowright")?1:0)-(t("q","arrowleft")?1:0);if(s&&(at.look.toYaw-=s*2*n,at.turn=null,at.auto&&(at.auto.look=!0)),e||i){jr||at.stopAuto();let r=xa.has("shift")?1.7:1;at.move={x:i*r,y:-e*r},jr=!0}else jr&&(at.move={x:0,y:0},jr=!1)}var _a=0,If=0;function yi(n=600){If=Math.max(If,performance.now()+n)}for(let n of["pointerdown","pointerup","wheel","keydown","input"])window.addEventListener(n,()=>yi(),{capture:!0,passive:!0});var ei={p:new O,q:new Be,zoom:0,eye:0,baked:0,t:0};function aS(){let n=Ne.uniforms,t=At,e=t.fov,i=ei.p.distanceToSquared(t.position)<1e-7&&1-Math.abs(ei.q.dot(t.quaternion))<1e-9&&ei.zoom===e&&Math.abs(ei.eye-Ci)<.0015*Ci&&Math.abs(ei.baked-n.uBaked.value)<.002;return i||(ei.p.copy(t.position),ei.q.copy(t.quaternion),ei.zoom=e,ei.eye=Ci,ei.baked=n.uBaked.value),!i}var lS=new Ho,Pi={frames:0,cpuMs:0,worstMs:0},Dm=NaN,yf=!1,Nm=null;function Lf(n){if(performance.now()<_a&&Rn&&(Tt.shadowMap.needsUpdate=!0),Ub(n),oS(n),Mt){if(Vt==="walk"&&at.active){at.update(n);let e=at.destination;_i.visible=!!e,e&&(_i.position.set(e[0],at.floor.F.base+.06,-e[1]),_i.scale.setScalar(1+.1*Math.sin(performance.now()/260)));let i=at.roomHere();if(Zb(at.guiding?"Staircase":i?i.name:""),We.open&&i&&!at.guiding&&at.floor.F.index<ft.floors.length){let r=at.floor.F.rooms.findIndex(o=>o.name===i.name&&o.x===i.x);r>=0&&We.enter(at.floor.F.index,r)}if(at.guiding!==yf&&(yf=at.guiding,Ot("stick").style.opacity=yf?"0.35":""),at.floor!==Rf&&!at.guiding){if(Rf){let r=At.position;at.turn=at.bestView(at.floor.F,r.x,-r.z)}Km()}let s=i?i.name:"";if(s!==Nm){Nm=s;for(let r of Ot("goto").children)r.classList.toggle("on",r.textContent===s)}}else Vt!=="walk"&&!An&&ye.update(),iS(n);Ff();let t=Mt.roof.visible?Math.round(Mt.roof.position.y*8):-1;for(let e of Mt.floors)t=t*31+(e.group.visible?Math.round(e.group.position.y*8)+7:0);if(t!==Dm&&(Dm=t,Tt.shadowMap.needsUpdate=!0,yi(200)),Mt.points&&Mt.points.job&&Mt.points.job(Vt==="walk"&&at.busy?1:As?3:5),Vt==="walk"&&(Ne.uniforms.uTime.value=(Ne.uniforms.uTime.value+n)%3600,!Df))for(let e of Mt.floors)for(let i of e.furniture.children)i.userData.fan&&i.visible&&(i.rotation.y=(i.rotation.y+n*2.6)%6.28318);eS(),Vb(n)}Nf.position.copy(At.position)}var cS=0,Um=0,Fm=-1e9;function ng(n){if(requestAnimationFrame(ng),!Zi.due(n||performance.now()))return;let t=performance.now(),e=lS.getDelta();Lf(Math.min(Zi.even(e),.12));let i=Vt==="walk"&&at.active,s=i&&at.busy,r=Rn||vi.size>0||t<If||!!Bn||(i?at.busy:!1)||!!(Mt&&Mt.points&&Mt.points.job),o=aS();if((s||o&&!i)&&!Rn&&!Li&&(Fm=t),R0(Ne.report&&t-Fm<350?60:0),!r&&!o){if(Um=0,i?++cS%2:t-ei.t<1500)return}else if(++Um>2&&!Rn&&t>_a&&Ne.report&&Ne.report.done&&!(Mt&&Mt.points&&Mt.points.job)){if(kn.frame(e,Zi.rate,s)!=null){sh(),Nn({type:"quality",level:kn.level});try{localStorage.setItem(km,String(kn.level))}catch{}}else kn.slow>=2&&(kn.slow=0,kn.trail=[],kn.capped=!1,Zi.ease());i&&s&&uS(e)}ei.t=t,ga();let a=performance.now()-t;Pi.frames++,Pi.cpuMs+=a,Pi.worstMs=Math.max(Pi.worstMs,a)}var hS={n:0,t:0,late:0,worst:0};function uS(n){let t=hS,e=1/Zi.rate;t.n++,t.t+=n,n>e*1.5&&t.late++,t.worst=Math.max(t.worst,n),!(t.t<10)&&(Nn({type:"smooth",fps:Math.round(t.n/t.t),hz:Zi.hz,beat:Math.round(Zi.rate),late:Math.round(t.late/t.n*100),worst:Math.round(t.worst*1e3),level:kn.level}),t.n=t.t=t.late=t.worst=0)}Uf();requestAnimationFrame(ng);window.bricks3d={load:Bb,setPalette:n=>zf(n),setTime:n=>ya(n==="dusk"),mode:n=>ri(n),film:()=>Xb(),bare:n=>qb(n),tour:()=>Hf(),stopTour:()=>ro(!0),snapshot:(n=1200,t=630,e=null)=>{if(!Mt)return null;let i=Tt.getSize(new St),s=Tt.getPixelRatio(),r=At.clone();r.aspect=n/t,r.fov=40,r.updateProjectionMatrix();let o=e?new O(...e.dir).normalize():Vt==="outside"||Vt==="dollhouse"?At.position.clone().sub(ye.target).normalize():new O(.42,.36,.86).normalize(),a=ft.footprint.width,l=ft.footprint.depth,c=e&&ft.roof?Math.max(0,...(ft.roof.boxes||[]).map(p=>p[4]),...(ft.roof.shapes||[]).flatMap(p=>(p.p||[]).map(v=>v[1]))):0,h=Math.max(ft.heights.plinth+ft.floors.length*ft.heights.floor+3,c+.5),u=[];for(let p of e?[-1,a+1]:[-4,a+4])for(let v of[0,h])for(let y of e?[4,-l*.4]:[4,-l-4])u.push(new O(p,v,y));let f=e?new O(a/2,h*.44,-l*.12):new O(a/2,h*.42,-l/2),d=p=>(r.position.copy(f).addScaledVector(o,p),r.lookAt(f),r.updateMatrixWorld(),u.every(v=>{let y=v.clone().project(r);return Math.abs(y.x)<(e?.94:.86)&&Math.abs(y.y)<(e?.94:.86)})),m=5,x=3e3;for(let p=0;p<40;p++){let v=(m+x)/2;d(v)?x=v:m=v}d(x),Tt.setPixelRatio(1),Tt.setSize(n,t,!1),Ge&&(Ge.shade=Ge.glow=!0,Ge.size(n,t,1)),ga(r);let g=Tt.domElement.toDataURL("image/jpeg",.86);return Tt.setPixelRatio(s),Tt.setSize(i.x,i.y,!1),sh(),ga(),yi(),g},styleFailed:n=>{Ot("restyle").hidden=!0,n&&zn(String(n))},saveFailed:n=>We.failed(n),palettes:mn.map(({id:n,name:t})=>({id:n,name:t})),quality:()=>({level:kn.level,scale:ma[kn.level].scale,dpr:+(Mf*ma[kn.level].scale).toFixed(2),max:Mf,device:Bm,fov:+At.fov.toFixed(1),ao:!!(Ge&&Ge.shade),capped:kn.capped,hz:Zi.hz,rate:Math.round(Zi.rate)}),stats:()=>({calls:Tt.info.render.calls,triangles:Tt.info.render.triangles,frames:Pi.frames,avgMs:Pi.frames?+(Pi.cpuMs/Pi.frames).toFixed(2):0,worstMs:+Pi.worstMs.toFixed(2)})};/[?&]dev(&|$)/.test(location.search)&&(window.bricks3d._dev={pace:kn,diy:We,get film(){return Dn},get lens(){return Ge},get seen(){return si},get flight(){return An},draw:ga,tick:Lf,sizeLens:sh,renderer:Tt,scene:Te,camera:At,perf:Pi,M:fe,sun:He,controls:ye,walker:at,LIGHT:Ne,scene3:Te,get built(){return Mt},get eye(){return Ci},step(n){for(let t=0;t<n;t+=.05)Lf(.05);return Tt.shadowMap.needsUpdate=!0,ga(),Tt.domElement.toDataURL("image/jpeg",.92)},get levels(){return ii}});Nn({type:"boot"});})();
/*! For license information please see viewer3d.js.LEGAL.txt */
