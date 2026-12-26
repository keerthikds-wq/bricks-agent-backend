(()=>{var rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,ah=1,Of=2;var Rs=1,Bf=2,Mr=3,as=0,sn=1,me=2,Cs=0,br=1,Mo=2,lh=3,ch=4,zf=5;var Ps=100,kf=101,Hf=102,Vf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,hh=204,uh=205,Zf=206,$f=207,Jf=208,jf=209,Qf=210,Kf=211,td=212,ed=213,nd=214,Sa=0,wa=1,Ea=2,hr=3,Ta=4,Aa=5,Ra=6,Ca=7,fh=0,id=1,sd=2,mi=0,dh=1,ph=2,mh=3,gh=4,bo=5,xh=6,_h=7;var vh=300,Is=301,Sr=302,sl=303,rl=304,Kn=1e3,fi=1001,Pa=1002,Ae=1003,rd=1004;var So=1005;var Pe=1006,ol=1007;var Gn=1008;var rn=1009,yh=1010,Mh=1011,wr=1012,al=1013,Dn=1014,En=1015,on=1016,ll=1017,cl=1018,Ls=1020,bh=35902,Sh=35899,wh=1021,Eh=1022,Tn=1023,Li=1026,Fi=1027,hl=1028,ul=1029,ls=1030,fl=1031;var dl=1033,wo=33776,Eo=33777,To=33778,Ao=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,vl=37492,yl=37496,Ml=37488,bl=37489,Ro=37490,Sl=37491,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Hl=36283,Vl=36284,Co=36285,Gl=36286;var to=2300,Ia=2301,Ma=2302,Kc=2303,th=2400,eh=2401,nh=2402;var od=3200;var Wl=0,ad=1,si="",Te="srgb",eo="srgb-linear",no="linear",ae="srgb";var ba=7680;var ld=519,cd=512,hd=513,ud=514,Th=515,fd=516,dd=517,Ah=518,Rh=519,pd=35044;var Ch="300 es",Hn=2e3,ur=2001;function k0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=io("canvas");return i.style.display="block",i}var ef={},fr=null;function Ph(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=gd(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=gd(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ss(...i){let t=i.join(" ");t in ef||(ef[t]=!0,Nt(...i))}function xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d={[Sa]:Sa,[Ea]:Ra,[Ta]:Ta,[hr]:Aa,[wa]:wa,[Ra]:Ea,[Ca]:Ca,[Aa]:hr},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=1234567,Qr=Math.PI/180,dr=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Ih(i,t){return(i%t+t)%t}function V0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function G0(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function W0(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function X0(i,t=1){return t-Math.abs(Ih(i,t*2)-t)}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Z0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $0(i,t){return i+Math.random()*(t-i)}function J0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(nf=i);let t=nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q0(i){return i*Qr}function K0(i){return i*dr}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*u,a*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yd(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oi={DEG2RAD:Qr,RAD2DEG:dr,generateUUID:Er,clamp:$t,euclideanModulo:Ih,mapLinear:V0,inverseLerp:G0,lerp:Kr,damp:W0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:$0,randFloatSpread:J0,seededRandom:j0,degToRad:Q0,radToDeg:K0,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:Lh,setQuaternionFromProperEuler:nm,normalize:yd,denormalize:vd},zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var Et=zh,Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==x){let m=l*f+c*d+u*x+h*_;m<0&&(f=-f,d=-d,x=-x,_=-_,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);p=Math.sin(p*v)/M,a=Math.sin(a*v)/M,l=l*p+f*a,c=c*p+d*a,u=u*p+x*a,h=h*p+_*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+x*a,h=h*p+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*d-c*f,t[e+1]=l*x+u*f+c*h-a*d,t[e+2]=c*x+u*d+a*f-l*h,t[e+3]=u*x-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var U=kh,Cc=new U,sf=new Ie,Hh=class Hh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],p=s[6],v=s[1],M=s[4],y=s[7],S=s[2],w=s[5],g=s[8];return r[0]=o*_+a*v+l*S,r[3]=o*m+a*M+l*w,r[6]=o*p+a*y+l*g,r[1]=c*_+u*v+h*S,r[4]=c*m+u*M+h*w,r[7]=c*p+u*y+h*g,r[2]=f*_+d*v+x*S,r[5]=f*m+d*M+x*w,r[8]=f*p+d*y+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var Vt=Hh,Pc=new Vt,rf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[eo]:{primaries:t,whitePoint:n,transfer:no,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var ne=im();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=io("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var rm=0,Lc=new U,yn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=Pe,o=Gn,a=Tn,l=rn,c=i.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Er(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=vh;yn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,S=(p+1)/2,w=(u+f)/4,g=(h+_)/4,b=(x+m)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=g/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var Me=Vh,Da=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var il=class il{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,x,_,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+x*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,x=c*u,_=c*h;e[0]=f+_*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,x=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=l*u,e[4]=x*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,x=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+x,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,d=o*c,x=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Xi.crossVectors(n,Rn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Xi.crossVectors(n,Rn)),Xi.normalize(),Qo.crossVectors(Rn,Xi),s[0]=Xi.x,s[4]=Qo.x,s[8]=Rn.x,s[1]=Xi.y,s[5]=Qo.y,s[9]=Rn.y,s[2]=Xi.z,s[6]=Qo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],p=n[14],v=n[3],M=n[7],y=n[11],S=n[15],w=s[0],g=s[4],b=s[8],E=s[12],A=s[1],T=s[5],C=s[9],L=s[13],I=s[2],N=s[6],F=s[10],B=s[14],V=s[3],H=s[7],G=s[11],j=s[15];return r[0]=o*w+a*A+l*I+c*V,r[4]=o*g+a*T+l*N+c*H,r[8]=o*b+a*C+l*F+c*G,r[12]=o*E+a*L+l*B+c*j,r[1]=u*w+h*A+f*I+d*V,r[5]=u*g+h*T+f*N+d*H,r[9]=u*b+h*C+f*F+d*G,r[13]=u*E+h*L+f*B+d*j,r[2]=x*w+_*A+m*I+p*V,r[6]=x*g+_*T+m*N+p*H,r[10]=x*b+_*C+m*F+p*G,r[14]=x*E+_*L+m*B+p*j,r[3]=v*w+M*A+y*I+S*V,r[7]=v*g+M*T+y*N+S*H,r[11]=v*b+M*C+y*F+S*G,r[15]=v*E+M*L+y*B+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],_=t[7],m=t[11],p=t[15],v=l*d-c*f,M=a*d-c*h,y=a*f-l*h,S=o*d-c*u,w=o*f-l*u,g=o*h-a*u;return e*(_*v-m*M+p*y)-n*(x*v-m*S+p*w)+s*(x*M-_*S+p*g)-r*(x*y-_*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],_=t[13],m=t[14],p=t[15],v=e*a-n*o,M=e*l-s*o,y=e*c-r*o,S=n*l-s*a,w=n*c-r*a,g=s*c-r*l,b=u*_-h*x,E=u*m-f*x,A=u*p-d*x,T=h*m-f*_,C=h*p-d*_,L=f*p-d*m,I=v*L-M*C+y*T+S*A-w*E+g*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(a*L-l*C+c*T)*N,t[1]=(s*C-n*L-r*T)*N,t[2]=(_*g-m*w+p*S)*N,t[3]=(f*w-h*g-d*S)*N,t[4]=(l*A-o*L-c*E)*N,t[5]=(e*L-s*A+r*E)*N,t[6]=(m*y-x*g-p*M)*N,t[7]=(u*g-f*y+d*M)*N,t[8]=(o*C-a*A+c*b)*N,t[9]=(n*A-e*C-r*b)*N,t[10]=(x*w-_*y+p*v)*N,t[11]=(h*y-u*w-d*v)*N,t[12]=(a*E-o*T-l*b)*N,t[13]=(e*T-n*E+s*b)*N,t[14]=(_*M-x*S-m*v)*N,t[15]=(u*S-h*M+f*v)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,x=r*h,_=o*u,m=o*h,p=a*h,v=l*c,M=l*u,y=l*h,S=n.x,w=n.y,g=n.z;return s[0]=(1-(_+p))*S,s[1]=(d+y)*S,s[2]=(x-M)*S,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(x+M)*g,s[9]=(m-v)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,u=1/a,h=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===Hn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ur)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===Hn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===ur)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};il.prototype.isMatrix4=!0;var Wt=il,Js=new U,Jn=new Wt,om=new U(0,0,0),am=new U(1,1,1),Xi=new U,Qo=new U,Rn=new U,af=new Wt,lf=new Ie,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,cf=new U,js=new Ie,Ei=new Wt,Ko=new U,Xr=new U,cm=new U,hm=new Ie,hf=new U(1,0,0),uf=new U(0,1,0),ff=new U(0,0,1),df={type:"added"},um={type:"removed"},Qs={type:"childadded",child:null},Dc={type:"childremoved",child:null},fn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new un,n=new Ie,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Vt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Xr,Ko,this.up):Ei.lookAt(Ko,Xr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ei),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new U(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ih(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nc(o,r,t+1/3),this.g=Nc(o,r,t),this.b=Nc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ne.workingToColorSpace(hn.copy(this),t),Math.round($t(hn.r*255,0,255))*65536+Math.round($t(hn.g*255,0,255))*256+Math.round($t(hn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Te){ne.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ta);let n=Kr(qi.h,ta.h,e),s=Kr(qi.s,ta.s,e),r=Kr(qi.l,ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new yt;yt.NAMES=Md;var ro=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},di=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new U,Ti=new U,Uc=new U,Ai=new U,Ks=new U,tr=new U,pf=new U,Fc=new U,Oc=new U,Bc=new U,zc=new Me,kc=new Me,Hc=new Me,Ji=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ti.subVectors(n,e),Uc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ti),l=jn.dot(Uc),c=Ti.dot(Ti),u=Ti.dot(Uc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return zc.setScalar(0),kc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ti.subVectors(t,e),jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),tr.subVectors(r,n),Fc.subVectors(t,n);let l=Ks.dot(Fc),c=tr.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let u=Ks.dot(Oc),h=tr.dot(Oc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Ks,o);Bc.subVectors(t,r);let d=Ks.dot(Bc),x=tr.dot(Bc);if(x>=0&&d<=x)return e.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(tr,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return pf.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(pf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ks,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),na.subVectors(this.max,qr),er.subVectors(t.a,qr),nr.subVectors(t.b,qr),ir.subVectors(t.c,qr),Yi.subVectors(nr,er),Zi.subVectors(ir,nr),vs.subVectors(er,ir);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return!Vc(e,er,nr,ir,na)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,er,nr,ir,na))?!1:(ia.crossVectors(Yi,Zi),e=[ia.x,ia.y,ia.z],Vc(e,er,nr,ir,na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,ea=new Vn,er=new U,nr=new U,ir=new U,Yi=new U,Zi=new U,vs=new U,qr=new U,na=new U,ia=new U,ys=new U;function Vc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Pi=dm();function dm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function pm(i){Math.abs(i)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),i=$t(i,-65504,65504),Pi.floatView[0]=i;let t=Pi.uint32View[0],e=t>>23&511;return Pi.baseTable[e]+((t&8388607)>>Pi.shiftTable[e])}function mm(i){let t=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[t]+(i&1023)]+Pi.exponentTable[t],Pi.floatView[0]}var xr=class{static toHalfFloat(t){return pm(t)}static fromHalfFloat(t){return mm(t)}},Fe=new U,sa=new Et,gm=0,Oe=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var ws=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new Vn,Yr=new U,Gc=new U,ei=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Gc)),this.expandByPoint(Yr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,kn=new Wt,Wc=new fn,sr=new U,Cn=new Vn,Zr=new Vn,je=new U,ce=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Cn.min,Zr.min),Cn.expandByPoint(je),je.addVectors(Cn.max,Zr.max),Cn.expandByPoint(je)):(Cn.expandByPoint(Zr.min),Cn.expandByPoint(Zr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)je.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),je.add(sr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new U,l[E]=new U;let u=new U,h=new U,f=new U,d=new Et,x=new Et,_=new Et,m=new U,p=new U;function v(E,A,T){c[E]=c[A]=c[T]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,T),h.sub(u),f.sub(u),x.sub(d),_.sub(d);let C=1/(x.x*_.y-_.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(C),p.copy(f).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(C),a[E].add(m),a[A].add(m),a[T].add(m),l[E].add(p),l[A].add(p),l[T].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,A=M.length;E<A;++E){let T=M[E],C=T.start,L=T.count;for(let I=C,N=C+L;I<N;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new U,S=new U,w=new U,g=new U;function b(E){w.fromBufferAttribute(s,E),g.copy(w);let A=a[E];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(g,A);let C=S.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,A=n.count;E<A;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new Oe(f,u,h)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xc=new U,vm=new U,ym=new Vt,Pn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xc.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,Di=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=br,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new U,qc=new U,ra=new U,oa=new U,ji=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qc).addScaledVector(ra,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,x=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(u),g,b,E,A,T,C,L,I,N,F,B,V;if(y>=S&&y>=w?(E=l,C=h,N=x,V=p,l>=0?(g=c,b=u,A=f,T=d,L=_,I=m,F=v,B=M):(g=u,b=c,A=d,T=f,L=m,I=_,F=M,B=v)):S>=w?(E=c,C=f,N=_,V=v,c>=0?(g=u,b=l,A=d,T=h,L=m,I=x,F=M,B=p):(g=l,b=u,A=h,T=d,L=x,I=m,F=p,B=M)):(E=u,C=d,N=m,V=M,u>=0?(g=l,b=c,A=h,T=f,L=x,I=_,F=p,B=v):(g=c,b=l,A=f,T=h,L=_,I=x,F=v,B=p)),E===0)return null;let H=g/E,G=b/E,j=1/E,lt=A-H*C,Tt=T-G*C,Y=L-H*N,Q=I-G*N,st=F-H*V,ht=B-G*V,ot=st*Q-ht*Y,Gt=lt*ht-Tt*st,_e=Y*Tt-Q*lt;if(s){if(ot<0||Gt<0||_e<0)return null}else if((ot<0||Gt<0||_e<0)&&(ot>0||Gt>0||_e>0))return null;let zt=ot+Gt+_e;if(zt===0)return null;let se=j*(ot*C+Gt*N+_e*V);return(zt>0?se<0:se>0)?null:this.at(se/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mf=new Wt,Ms=new ji,aa=new ei,gf=new U,la=new U,ca=new U,ha=new U,Yc=new U,ua=new U,xf=new U,fa=new U,Qt=class extends fn{constructor(t=new ce,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Yc.fromBufferAttribute(h,t),o?ua.addScaledVector(Yc,u):ua.addScaledVector(Yc.sub(e),u))}e.add(ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(aa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(aa,gf)===null||Ms.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(mf.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(mf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){let w=a.getX(y),g=a.getX(y+1),b=a.getX(y+2);s=da(this,p,t,n,c,u,h,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=da(this,o,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=M;y<S;y+=3){let w=y,g=y+1,b=y+2;s=da(this,p,t,n,c,u,h,w,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let v=m,M=m+1,y=m+2;s=da(this,o,t,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bm(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let u=bm(i,t,e,n,la,ca,ha,xf);if(u){let h=new U;Ji.getBarycoord(xf,la,ca,ha,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,l,c,h,new Et)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,l,c,h,new Et)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ji.getNormal(la,ca,ha,f.normal),u.face=f,u.barycoord=h}return u}var pi=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ae,u=Ae,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Wt,_f=new Wt,pa=[],vf=new Vn,Sm=new Wt,$r=new Qt,Jr=new ei,ni=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),vf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Jr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),_f.multiplyMatrices(n,rr),$r.matrixWorld=_f,$r.raycast(t,pa);for(let o=0,a=pa.length;o<a;o++){let l=pa[o];l.instanceId=r,l.object=this,e.push(l)}pa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,hl,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new ei,wm=new Et(.5,.5),ma=new U,Qi=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],p=r[11],v=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,p-x,S-v).normalize(),s[1].setComponents(c+o,d+u,p+x,S+v).normalize(),s[2].setComponents(c+a,d+h,p+_,S+M).normalize(),s[3].setComponents(c-a,d-h,p-_,S-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,S-y).normalize(),e===Hn)s[5].setComponents(c+l,d+f,p+m,S+y).normalize();else if(e===ur)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=wm.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yf=new Wt,Ua=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _r=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fa=new U,Oa=new U,Mf=new Wt,jr=new ji,ga=new ei,Zc=new U,bf=new U,Ba=class extends fn{constructor(t=new ce,e=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),Oa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new Ft(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Mf.copy(s).invert(),jr.copy(t.ray).applyMatrix4(Mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=c){let p=u.getX(_),v=u.getX(_+1),M=xa(this,t,jr,l,p,v,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(x-1),m=u.getX(d),p=xa(this,t,jr,l,_,m,x-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=c){let p=xa(this,t,jr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=xa(this,t,jr,l,x-1,d,x-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),e.distanceSqToSegment(Fa,Oa,Zc,bf)>n)return;Zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zc);if(!(c<t.near||c>t.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sf=new U,wf=new U,oo=class extends Ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sf.fromBufferAttribute(e,s),wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sf.distanceTo(wf);t.setAttribute("lineDistance",new Ft(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ao=class extends yn{constructor(t=[],e=Is,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends yn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends yn{constructor(t,e,n=Dn,s,r,o,a=Ae,l=Ae,c,u=Li,h=1){if(u!==Li&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends ii{constructor(t,e=Dn,n=Is,s,r,o=Ae,a=Ae,l,c=Li){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function x(_,m,p,v,M,y,S,w,g,b,E){let A=y/g,T=S/b,C=y/2,L=S/2,I=w/2,N=g+1,F=b+1,B=0,V=0,H=new U;for(let G=0;G<F;G++){let j=G*T-L;for(let lt=0;lt<N;lt++){let Tt=lt*A-C;H[_]=Tt*v,H[m]=j*M,H[p]=I,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(lt/g),h.push(1-G/b),B+=1}}for(let G=0;G<b;G++)for(let j=0;j<g;j++){let lt=f+j+N*G,Tt=f+j+N*(G+1),Y=f+(j+1)+N*(G+1),Q=f+(j+1)+N*G;l.push(lt,Tt,Q),l.push(Tt,Y,Q),V+=6}a.addGroup(d,V,E),d+=V,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ho=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uo=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,_=[],m=n/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function v(){let y=new U,S=new U,w=0,g=(e-t)/n;for(let b=0;b<=r;b++){let E=[],A=b/r,T=A*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,I=L*l+a,N=Math.sin(I),F=Math.cos(I);S.x=T*N,S.y=-A*n+m,S.z=T*F,h.push(S.x,S.y,S.z),y.set(N,g,F).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-A),E.push(x++)}_.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let A=_[E][b],T=_[E+1][b],C=_[E+1][b+1],L=_[E][b+1];(t>0||E!==0)&&(u.push(A,T,L),w+=3),(e>0||E!==r-1)&&(u.push(T,C,L),w+=3)}c.addGroup(p,w,0),p+=w}function M(y){let S=x,w=new Et,g=new U,b=0,E=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),x++;let T=x;for(let C=0;C<=s;C++){let I=C/s*l+a,N=Math.cos(I),F=Math.sin(I);g.x=E*F,g.y=m*A,g.z=E*N,h.push(g.x,g.y,g.z),f.push(0,A,0),w.x=N*.5+.5,w.y=F*.5*A+.5,d.push(w.x,w.y),x++}for(let C=0;C<s;C++){let L=S+C,I=T+C;y===!0?u.push(I,I+1,L):u.push(I+1,I,L),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var za=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new U,y=new U,S=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],y),d(e[w+2],S),l(M,y,S,v)}function l(v,M,y,S){let w=S+1,g=[];for(let b=0;b<=w;b++){g[b]=[];let E=v.clone().lerp(y,b/w),A=M.clone().lerp(y,b/w),T=w-b;for(let C=0;C<=T;C++)C===0&&b===w?g[b][C]=E:g[b][C]=E.clone().lerp(A,C/T)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let A=Math.floor(E/2);E%2===0?(f(g[b][A+1]),f(g[b+1][A]),f(g[b][A])):(f(g[b][A+1]),f(g[b+1][A+1]),f(g[b+1][A]))}}function c(v){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new U;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(y,1-S)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],S=o[v+4],w=Math.max(M,y,S),g=Math.min(M,y,S);w>.9&&g<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function x(){let v=new U,M=new U,y=new U,S=new U,w=new Et,g=new Et,b=new Et;for(let E=0,A=0;E<r.length;E+=9,A+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),w.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),S.copy(v).add(M).add(y).divideScalar(3);let T=m(S);_(w,A+0,v,T),_(g,A+2,M,T),_(b,A+4,y,T)}}function _(v,M,y,S){S<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ka=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Wt;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ef=new U,Tf=new U,$c=new Nh,Jc=new Nh,jc=new Nh,fo=class extends ka{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Tf.subVectors(s[0],s[1]).add(s[0]),c=Tf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),$c.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,_,m),Jc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,_,m),jc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,_,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Jc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set($c.calc(l),Jc.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var po=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mn=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],x=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let M=0;M<c;M++){let y=M*h-r;x.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),w=v+1+c*p;d.push(M,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},mo=class i extends ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new U,x=new Et;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,u.push(x.x,x.y)}h+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,y=v+n+1,S=v+n+2,w=v+1;a.push(M,y,w),a.push(y,S,w)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ts=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,y=o+M*a,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),g=0;p===0&&o===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let E=b/e,A=s+E*r;h.x=-w*Math.cos(A),h.y=S,h.z=w*Math.sin(A),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(E+g,1-M),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let M=u[p][v+1],y=u[p][v],S=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&d.push(M,y,w),(p!==n-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Af(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Em(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var bd={clone:Ds,merge:pn},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vr=class extends dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Va=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,l=2*n-e;break;case nh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,p=-f*m+2*f*_-f*x,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,M=(-1-d)*m+(1.5+d)*_+.5*x,y=d*m-d*_;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+v*o[c+S]+M*o[l+S]+y*o[h+S];return r}},Xa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},qa=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-e)/(s-e),_=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*x;return r}let f=a*2,d=t-1;for(let x=0;x!==a;++x){let _=o[c+x],m=o[l+x],p=d*f+x*2,v=h[p],M=h[p+1],y=t*f+x*2,S=u[y],w=u[y+1],g=Cm(n,e,v,S,s);r[x]=Sd(g,_,M,w,m)}return r}};function Sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Sd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Rm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(Rf(this.settings.inTangents,t),Rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&H0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let _=e[h+x];if(_!==e[f+x]||_!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ia;var ns=class extends Ln{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=to;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var $a=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var Ja=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ln{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=to;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new Qa,Ka=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var tl=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Qc=new Wt,Pf=new U,If=new U,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pf),If.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(If),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new U,ya=new Ie,ui=new U,Ts=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,ya,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(va,ya,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new U,Lf=new Et,Df=new Et,vn=class extends Ts{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends Ts{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends el{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,lr=1,ss=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new vn(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new vn(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new vn(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new vn(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new vn(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},nl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Pm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",Im="[^"+Fh.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Dm=/(WCOD+)?/.source.replace("WCOD",Im),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Fm=new RegExp("^"+Lm+Dm+Nm+Um+"$"),Om=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pm,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=sh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var Nf=new Wt,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(Uf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(Uf),n}};function Uf(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}var vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},yr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gh=class Gh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var oh=Gh;var yo=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Bh(i,t,e,n){let s=Bm(n);switch(e){case wh:return i*t;case hl:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case vl:case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ro:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case rn:case yh:return{byteLength:1,components:1};case wr:case Mh:case on:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case Dn:case al:case En:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function km(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,h_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,d_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Hm,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:$m,batching_vertex:Jm,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:Km,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:dg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:_g,envmap_common_pars_fragment:vg,envmap_pars_fragment:yg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Eg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Ig,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Ug,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:zg,lights_fragment_maps:kg,lights_fragment_end:Hg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Yg,map_pars_fragment:Zg,map_particle_fragment:$g,map_particle_pars_fragment:Jg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:Kg,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Ex,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Hx,backgroundCube_vert:Vx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distance_vert:Zx,distance_frag:$x,equirect_vert:Jx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:Kx,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:f_,meshtoon_frag:d_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:x_,sprite_vert:__,sprite_frag:v_},bt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},xi={basic:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:pn([bt.points,bt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:pn([bt.common,bt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:pn([bt.sprite,bt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:pn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:pn([bt.lights,bt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};xi.physical={uniforms:pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Xl={r:0,b:0,g:0},y_=new Wt,Yd=new Vt;Yd.set(-1,0,0,0,1,0,0,0,1);function M_(i,t,e,n,s,r){let o=new yt(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function x(v){let M=!1,y=d(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Qt(new Ki(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ds(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=ne.getTransfer(y.colorSpace)!==ae,(u!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qt(new Mn(2,2),new nn({name:"BackgroundMaterial",uniforms:Ds(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Xl,Uh(i)),e.buffers.color.setClear(Xl.r,Xl.g,Xl.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:x,addToRenderList:_,dispose:p}}function b_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,C,L,I,N){let F=!1,B=h(T,I,L,C);r!==B&&(r=B,c(r.object)),F=d(T,I,L,N),F&&x(T,I,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(T,C,L,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,C,L,I){let N=I.wireframe===!0,F=n[C.id];F===void 0&&(F={},n[C.id]=F);let B=T.isInstancedMesh===!0?T.id:0,V=F[B];V===void 0&&(V={},F[B]=V);let H=V[L.id];H===void 0&&(H={},V[L.id]=H);let G=H[N];return G===void 0&&(G=f(l()),H[N]=G),G}function f(T){let C=[],L=[],I=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:T,attributes:{},index:null}}function d(T,C,L,I){let N=r.attributes,F=C.attributes,B=0,V=L.getAttributes();for(let H in V)if(V[H].location>=0){let j=N[H],lt=F[H];if(lt===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(lt=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(lt=T.instanceColor)),j===void 0||j.attribute!==lt||lt&&j.data!==lt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function x(T,C,L,I){let N={},F=C.attributes,B=0,V=L.getAttributes();for(let H in V)if(V[H].location>=0){let j=F[H];j===void 0&&(H==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),H==="instanceColor"&&T.instanceColor&&(j=T.instanceColor));let lt={};lt.attribute=j,j&&j.data&&(lt.data=j.data),N[H]=lt,B++}r.attributes=N,r.attributesNum=B,r.index=I}function _(){let T=r.newAttributes;for(let C=0,L=T.length;C<L;C++)T[C]=0}function m(T){p(T,0)}function p(T,C){let L=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;L[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),N[T]!==C&&(i.vertexAttribDivisor(T,C),N[T]=C)}function v(){let T=r.newAttributes,C=r.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==T[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function M(T,C,L,I,N,F,B){B===!0?i.vertexAttribIPointer(T,C,L,N,F):i.vertexAttribPointer(T,C,L,I,N,F)}function y(T,C,L,I){_();let N=I.attributes,F=L.getAttributes(),B=C.defaultAttributeValues;for(let V in F){let H=F[V];if(H.location>=0){let G=N[V];if(G===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let j=G.normalized,lt=G.itemSize,Tt=t.get(G);if(Tt===void 0)continue;let Y=Tt.buffer,Q=Tt.type,st=Tt.bytesPerElement,ht=Q===i.INT||Q===i.UNSIGNED_INT||G.gpuType===al;if(G.isInterleavedBufferAttribute){let ot=G.data,Gt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,_e=G.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt,ot.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let zt=0;zt<H.locationSize;zt++)M(H.location+zt,lt/H.locationSize,Q,j,Gt*st,(_e+lt/H.locationSize*zt)*st,ht)}else{if(G.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot,G.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ot=0;ot<H.locationSize;ot++)M(H.location+ot,lt/H.locationSize,Q,j,lt*st,lt/H.locationSize*ot*st,ht)}}else if(B!==void 0){let j=B[V];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}v()}function S(){E();for(let T in n){let C=n[T];for(let L in C){let I=C[L];for(let N in I){let F=I[N];for(let B in F)u(F[B].object),delete F[B];delete I[N]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let L in C){let I=C[L];for(let N in I){let F=I[N];for(let B in F)u(F[B].object),delete F[B];delete I[N]}}delete n[T.id]}function g(T){for(let C in n){let L=n[C];for(let I in L){let N=L[I];if(N[T.id]===void 0)continue;let F=N[T.id];for(let B in F)u(F[B].object),delete F[B];delete N[T.id]}}}function b(T){for(let C in n){let L=n[C],I=T.isInstancedMesh===!0?T.id:0,N=L[I];if(N!==void 0){for(let F in N){let B=N[F];for(let V in B)u(B[V].object),delete B[V];delete N[F]}delete L[I],Object.keys(L).length===0&&delete n[C]}}}function E(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function S_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Tn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==rn&&g!==En&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function E_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=p.clippingState||null;l.value=y,y=u(x,f,M,d);for(let S=0;S!==M;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ns=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Cs});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=Pe),new ss(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ed=256,T_=3,A_=20,Zd=256,$d=16,R_=3,C_=new U,P_=new yt,Us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new Qt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=C_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(P_));let m=new ss(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ed,Lh(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===Sr?this._setSize(t.image.length===0?Ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Td(t,!1,!1),n=Math.log2(t)-T_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I_(),this._integrationMaterial=L_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-R_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Td(i,t,e){return new Ns(i,{minFilter:Gn,generateMipmaps:t,type:on,colorSpace:eo,depthBuffer:e})}function Lo(i,t,e){return new nn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:sn,blending:Cs,depthTest:!1,depthWrite:!1})}function I_(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function L_(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function D_(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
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
	`)}function Ad(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===sl||d===rl)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let _=new Ns(x.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===sl||d===rl,_=d===Is||d===Sr;if(x||_){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Us(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Us(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===sl?f.mapping=Is:d===rl&&(f.mapping=Sr),f}function l(f){let d=0,x=6;for(let _=0;_<x;_++)f[_]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function U_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(x){let _=x.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function h(x){let _=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Es:ws,y=new M(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let g=_.array;p=_.version;for(let b=0,E=0;b<v;b+=3){let A=g[b+0],T=g[b+1],C=g[b+2];S[E++]=A,S[E++]=T,S[E++]=T,S[E++]=C,S[E++]=C,S[E++]=A}}else{p=m.version;for(let g=0,b=0;g<v;g+=3){let E=g+0,A=g+1,T=g+2;S[b++]=E,S[b++]=A,S[b++]=A,S[b++]=T,S[b++]=T,S[b++]=E}}y.version=p;let w=r.get(x);w&&t.remove(w),r.set(x,y)}function f(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&h(x)}else h(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function O_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function B_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*h),g=new so(w,y,S,h);g.type=En,g.needsUpdate=!0;let b=M*4;for(let A=0;A<h;A++){let T=m[A],C=p[A],L=v[A],I=y*S*4*A;for(let N=0;N<T.count;N++){let F=N*b;d===!0&&(s.fromBufferAttribute(T,N),w[I+F+0]=s.x,w[I+F+1]=s.y,w[I+F+2]=s.z,w[I+F+3]=0),x===!0&&(s.fromBufferAttribute(C,N),w[I+F+4]=s.x,w[I+F+5]=s.y,w[I+F+6]=s.z,w[I+F+7]=0),_===!0&&(s.fromBufferAttribute(L,N),w[I+F+8]=s.x,w[I+F+9]=s.y,w[I+F+10]=s.z,w[I+F+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new Et(y,S)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var H_={[dh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[bo]:"CUSTOM_TONE_MAPPING"};function V_(i,t,e,n,s,r){let o=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ce;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let h=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(u,h),d=new As(-1,1,1,-1,0,1),x=null,_=null,m=!1,p,v=null,M=[],y=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let g=0;g<M.length;g++){let b=M[g];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,g=o.height;M.length>0&&a===null&&(a=new Qe(w,g,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(w,g,{type:on,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ii(w,g),r===!0&&(c.format=Fi,c.type=Ls)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let A=M[E];A.setSize&&A.setSize(w,g),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===mi&&M.length===0)return!1;if(v=w,w!==null){let g=w.width,b=w.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=p,m=!0;let g=o,b=a;for(let E=0;E<M.length;E++){let A=M[E];A.enabled!==!1&&(A.render(S,b,g,w),A.needsSwap!==!1&&(g=b,b=b===a?l:a))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,h.defines={},ne.getTransfer(x)===ae&&(h.defines.SRGB_TRANSFER="");let E=H_[_];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(v),S.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Jd=new yn,jd=new ii(1,1),Qd=new lo(1),Kd=new so,tp=new Na,ep=new ao,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),We(e,n)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),We(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),We(e,n)}}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Rh,i.needsUpdate=!0),i}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(jd):r=Jd,e.setTexture2D(t||r,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tp,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(Qd):r=ep,e.setTextureCube(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kd,s)}function lv(i){switch(i){case 5126:return G_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return $_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return K_;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function cv(i,t){i.uniform1fv(this.addr,t)}function hv(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function uv(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function dv(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pv(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mv(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gv(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function _v(i,t){i.uniform3iv(this.addr,t)}function vv(i,t){i.uniform4iv(this.addr,t)}function yv(i,t){i.uniform1uiv(this.addr,t)}function Mv(i,t){i.uniform2uiv(this.addr,t)}function bv(i,t){i.uniform3uiv(this.addr,t)}function Sv(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$l(jd):o=Jd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ev(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tp,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$l(Qd):o=ep;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kd,r[o])}function Rv(i){switch(i){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return yv;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Nd(i,t){i.seq.push(t),i.map[t.id]=t}function Cv(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nd(e,c===void 0?new qh(a,i,t):new Yh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Zh(a),Nd(e,h)),e=h}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Cv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pv=37297,Iv=0;function Lv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Fd=new Vt;function Dv(i){ne._getMatrix(Fd,ne.workingColorSpace,i);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case no:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lv(i.getShaderSource(t),a)}else return r}function Nv(i,t){let e=Dv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[dh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[bo]:"Custom"};function Fv(i,t){let e=Uv[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new U;function Ov(){ne.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function Bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Hv,Vv)}function Vv(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(Gv,Wv)}function Wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xv={[Rs]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function qv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yv={[Sr]:"ENVMAP_MODE_REFRACTION"};function Zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $v={[fh]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$v[i.combine]||"ENVMAP_BLENDING_NONE"}function jv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zv(e),h=Jv(e),f=Bv(e),d=zv(r),x=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(_=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=$h(o),o=Bd(o,e),o=zd(o,e),a=$h(a),a=Bd(a,e),a=zd(a,e),o=kd(o),a=kd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,M=p+m+a,y=Ud(s,s.VERTEX_SHADER,v),S=Ud(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(S)||"",I=T.trim(),N=C.trim(),F=L.trim(),B=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,S);else{let H=Od(s,y,"vertex"),G=Od(s,S,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+G)}else I!==""?Nt("WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(V=!1);V&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:N,prefix:_},fragmentShader:{log:F,prefix:m}})}s.deleteShader(y),s.deleteShader(S),g=new Tr(s,x),b=kv(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Pv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}var Qv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function Kv(i){return i===ls||i===Ro||i===Co}function ty(i,t,e,n,s,r){let o=new mr,a=new Jh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,E,A,T,C){let L=A.fog,I=T.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||N,F),V=f[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Nt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=G!==void 0?G.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let Tt,Y,Q,st;if(V){let Mt=xi[V];Tt=Mt.vertexShader,Y=Mt.fragmentShader}else{Tt=g.vertexShader,Y=g.fragmentShader;let Mt=a.getVertexShaderStage(g),le=a.getFragmentShaderStage(g);a.update(g,Mt,le),Q=Mt.id,st=le.id}let ht=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Gt=T.isInstancedMesh===!0,_e=T.isBatchedMesh===!0,zt=!!g.map,se=!!g.matcap,ue=!!B,Kt=ue&&B.isPMREMTexture===!0,tn=!!g.aoMap,He=!!g.lightMap,wn=!!g.bumpMap&&g.wireframe===!1,we=!!g.normalMap,hi=!!g.displacementMap,Ze=!!g.emissiveMap,Fn=!!g.metalnessMap,On=!!g.roughnessMap,Bn=g.anisotropy>0,k=g.clearcoat>0,zn=g.diffuseRoughness>0,ve=g.dispersion>0,ye=g.retroreflectivity>0,vt=g.iridescence>0,Ve=g.sheen>0,kt=g.transmission>0,qt=Bn&&!!g.anisotropyMap,D=k&&!!g.clearcoatMap,R=k&&!!g.clearcoatNormalMap,X=k&&!!g.clearcoatRoughnessMap,rt=zn&&!!g.diffuseRoughnessMap,et=vt&&!!g.iridescenceMap,ut=vt&&!!g.iridescenceThicknessMap,xt=Ve&&!!g.sheenColorMap,J=Ve&&!!g.sheenRoughnessMap,K=!!g.specularMap,dt=!!g.specularColorMap,O=!!g.specularIntensityMap,tt=kt&&!!g.transmissionMap,$=kt&&!!g.thicknessMap,pt=!!g.gradientMap,ct=!!g.alphaMap,ft=g.alphaTest>0,Dt=!!g.alphaHash,jt=!!g.extensions,at=mi;g.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(at=i.toneMapping);let Ut=Kt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Jt={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:Tt,fragmentShader:Y,defines:g.defines,customVertexShaderID:Q,customFragmentShaderID:st,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:_e,batchingColor:_e&&T._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&T.instanceColor!==null,instancingMorph:Gt&&T.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:zt,matcap:se,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Ut.length-1:null,envMapSize:Kt?Ut[0].width:null,aoMap:tn,lightMap:He,bumpMap:wn,normalMap:we,displacementMap:hi,emissiveMap:Ze,normalMapObjectSpace:we&&g.normalMapType===ad,normalMapTangentSpace:we&&g.normalMapType===Wl,packedNormalMap:we&&g.normalMapType===Wl&&Kv(g.normalMap.format),metalnessMap:Fn,roughnessMap:On,anisotropy:Bn,anisotropyMap:qt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:X,diffuseRoughness:zn,diffuseRoughnessMap:rt,dispersion:ve,retroreflection:ye,iridescence:vt,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Ve,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:K,specularColorMap:dt,specularIntensityMap:O,transmission:kt,transmissionMap:tt,thicknessMap:$,gradientMap:pt,opaque:g.transparent===!1&&g.blending===br&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:Dt,combine:g.combine,mapUv:zt&&d(g.map.channel),aoMapUv:tn&&d(g.aoMap.channel),lightMapUv:He&&d(g.lightMap.channel),bumpMapUv:wn&&d(g.bumpMap.channel),normalMapUv:we&&d(g.normalMap.channel),displacementMapUv:hi&&d(g.displacementMap.channel),emissiveMapUv:Ze&&d(g.emissiveMap.channel),metalnessMapUv:Fn&&d(g.metalnessMap.channel),roughnessMapUv:On&&d(g.roughnessMap.channel),anisotropyMapUv:qt&&d(g.anisotropyMap.channel),clearcoatMapUv:D&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:K&&d(g.specularMap.channel),specularColorMapUv:dt&&d(g.specularColorMap.channel),specularIntensityMapUv:O&&d(g.specularIntensityMap.channel),transmissionMapUv:tt&&d(g.transmissionMap.channel),thicknessMapUv:$&&d(g.thicknessMap.channel),alphaMapUv:ct&&d(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(we||Bn),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(zt||ct),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&we===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:zt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===ae,decodeVideoTextureEmissive:Ze&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===me,flipSided:g.side===sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&g.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)b.push(E),b.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=f[g.type],E;if(b){let A=xi[b];E=bd.clone(A.uniforms)}else E=g.uniforms;return E}function M(g,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new jv(i,b,g,s),c.push(E),u.set(b,E)),E}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function ey(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,x,_,m,p){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:x,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=x,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,d,x,_,m,p,v){v.reversedDepth===!0&&(m=-m);let M=a(f,d,x,_,m,p);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function c(f,d,x,_,m,p){let v=a(f,d,x,_,m,p);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||ny),n.length>1&&n.sort(d||Vd),s.length>1&&s.sort(d||Vd)}function h(){for(let f=t,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function iy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gd,i.set(n,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new yt};break;case"SpotLight":e={position:new U,direction:new U,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var oy=0;function ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ly(i){let t=new sy,e=ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Wt,o=new Wt;function a(c){let u=0,h=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,v=0,M=0,y=0,S=0,w=0,g=0,b=0,E=0,A=0;c.sort(ay);for(let C=0,L=c.length;C<L;C++){let I=c[C],N=I.color,F=I.intensity,B=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ls?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*F,h+=N.g*F,f+=N.b*F;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],F);A++}else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=V;let lt=G.getViewportCount();for(let Tt=0;Tt<lt;Tt++)n.sunShadowMatrix[_+Tt]=G.getMatrix(Tt),n.sunShadowCascade[_+Tt]=G._cascadeData[Tt];_+=lt,x++}n.sun[d]=H,d++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=H,m++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(F),H.distance=B,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[v]=H;let G=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,G.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=G.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=V,g++}v++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=H,M++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let G=I.shadow,j=e.get(I);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(F),H.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[y]=H,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==x||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==g||T.numSpotMaps!==b||T.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,T.sunLength=d,T.directionalLength=m,T.pointLength=p,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=x,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=g,T.numSpotMaps=b,T.numLightProbes=A,n.version=oy++)}function l(c,u){let h=0,f=0,d=0,x=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),h++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(y.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Wd(i){let t=new ly(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(i),t.set(s,[a])):r>=o.length?(a=new Wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`,fy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],dy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xd=new Wt,Po=new U,Xh=new U;function py(i,t,e){let n=new Qi,s=new Et,r=new Et,o=new Me,a=new Va,l=new Ga,c={},u=e.maxTextureSize,h={[as]:sn,[sn]:as,[me]:me},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new ce;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let p=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Bf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=w.length;I<N;I++){let F=w[I],B=F.shadow;if(B===void 0){Nt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let V=B.getFrameExtents();s.multiply(V),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Mr){if(F.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Qe(s.x,s.y,{format:ls,type:on,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new ii(s.x,s.y,En),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=Li,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae}else F.isPointLight?(B.map=new Ns(s.x),B.map.depthTexture=new lo(s.x,Dn)):(B.map=new Qe(s.x,s.y),B.map.depthTexture=new ii(s.x,s.y,Dn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=Li,this.type===Rs?(B.map.depthTexture.compareFunction=H?Ah:Th,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,b);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let lt=0;lt<G;lt++){let Tt=B.getCamera(lt);if(F.isPointLight){let Y=B.camera,Q=B.matrix,st=F.distance||Y.far;st!==Y.far&&(Y.far=st,Y.updateProjectionMatrix()),Po.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Po),Xh.copy(Y.position),Xh.add(fy[lt]),Y.up.copy(dy[lt]),Y.lookAt(Xh),Y.updateMatrixWorld(),Q.makeTranslation(-Po.x,-Po.y,-Po.z),Xd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xd,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(lt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),C.viewport(o)}n=B.getFrustum(lt),y(g,b,Tt,F,j,this.type)}B.isPointLightShadow!==!0&&this.type===Mr&&v(B,b),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,T)};function v(w,g){let b=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qe(s.x,s.y,{format:ls,type:on}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,b,d,_,null)}function M(w,g,b,E){let A=null,T=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)A=T;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=A.uuid,L=g.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let N=I[L];N===void 0&&(N=A.clone(),I[L]=N,g.addEventListener("dispose",S)),A=N}if(A.visible=g.visible,A.wireframe=g.wireframe,E===Mr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:h[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=i.properties.get(A);C.light=b}return A}function y(w,g,b,E,A,T){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),N=w.material;if(Array.isArray(N)){let F=I.groups;for(let B=0,V=F.length;B<V;B++){let H=F[B],G=N[H.materialIndex];if(G&&G.visible){let j=M(w,G,E,T);w.onBeforeShadow(i,w,g,b,I,j,H),i.renderBufferDirect(b,null,I,j,w,H),w.onAfterShadow(i,w,g,b,I,j,H)}}}else if(N.visible){let F=M(w,N,E,T);w.onBeforeShadow(i,w,g,b,I,F,null),i.renderBufferDirect(b,null,I,F,w,null),w.onAfterShadow(i,w,g,b,I,F,null)}}let L=w.children;for(let I=0,N=L.length;I<N;I++)y(L[I],g,b,E,A,T)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let E=c[b],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function my(i,t){function e(){let O=!1,tt=new Me,$=null,pt=new Me(0,0,0,0);return{setMask:function(ct){$!==ct&&!O&&(i.colorMask(ct,ct,ct,ct),$=ct)},setLocked:function(ct){O=ct},setClear:function(ct,ft,Dt,jt,at){at===!0&&(ct*=jt,ft*=jt,Dt*=jt),tt.set(ct,ft,Dt,jt),pt.equals(tt)===!1&&(i.clearColor(ct,ft,Dt,jt),pt.copy(tt))},reset:function(){O=!1,$=null,pt.set(-1,0,0,0)}}}function n(){let O=!1,tt=!1,$=null,pt=null,ct=null;return{setReversed:function(ft){if(tt!==ft){let Dt=t.get("EXT_clip_control");ft?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let jt=ct;ct=null,this.setClear(jt)}},getReversed:function(){return tt},setTest:function(ft){ft?ot(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ft){$!==ft&&!O&&(i.depthMask(ft),$=ft)},setFunc:function(ft){if(tt&&(ft=_d[ft]),pt!==ft){switch(ft){case Sa:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ft}},setLocked:function(ft){O=ft},setClear:function(ft){ct!==ft&&(ct=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){O=!1,$=null,pt=null,ct=null,tt=!1}}}function s(){let O=!1,tt=null,$=null,pt=null,ct=null,ft=null,Dt=null,jt=null,at=null;return{setTest:function(Ut){O||(Ut?ot(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!O&&(i.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,Jt,Mt){($!==Ut||pt!==Jt||ct!==Mt)&&(i.stencilFunc(Ut,Jt,Mt),$=Ut,pt=Jt,ct=Mt)},setOp:function(Ut,Jt,Mt){(ft!==Ut||Dt!==Jt||jt!==Mt)&&(i.stencilOp(Ut,Jt,Mt),ft=Ut,Dt=Jt,jt=Mt)},setLocked:function(Ut){O=Ut},setClear:function(Ut){at!==Ut&&(i.clearStencil(Ut),at=Ut)},reset:function(){O=!1,tt=null,$=null,pt=null,ct=null,ft=null,Dt=null,jt=null,at=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,x=[],_=null,m=!1,p=null,v=null,M=null,y=null,S=null,w=null,g=null,b=new yt(0,0,0),E=0,A=!1,T=null,C=null,L=null,I=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=V>=2);let G=null,j={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Y=new Me().fromArray(lt),Q=new Me().fromArray(Tt);function st(O,tt,$,pt){let ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(O,ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<$;Dt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(tt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}let ht={};ht[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(hr),wn(!1),we(ah),ot(i.CULL_FACE),tn(Cs);function ot(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Gt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function _e(O,tt){return f[O]!==tt?(i.bindFramebuffer(O,tt),f[O]=tt,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function zt(O,tt){let $=x,pt=!1;if(O){$=d.get(tt),$===void 0&&($=[],d.set(tt,$));let ct=O.textures;if($.length!==ct.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Dt=ct.length;ft<Dt;ft++)$[ft]=i.COLOR_ATTACHMENT0+ft;$.length=ct.length,pt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,pt=!0);pt&&i.drawBuffers($)}function se(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let ue={[Ps]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};ue[Vf]=i.MIN,ue[Gf]=i.MAX;let Kt={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[uh]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function tn(O,tt,$,pt,ct,ft,Dt,jt,at,Ut){if(O===Cs){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),O!==zf){if(O!==p||Ut!==A){if((v!==Ps||S!==Ps)&&(i.blendEquation(i.FUNC_ADD),v=Ps,S=Ps),Ut)switch(O){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",O);break}else switch(O){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",O);break}M=null,y=null,w=null,g=null,b.set(0,0,0),E=0,p=O,A=Ut}return}ct=ct||tt,ft=ft||$,Dt=Dt||pt,(tt!==v||ct!==S)&&(i.blendEquationSeparate(ue[tt],ue[ct]),v=tt,S=ct),($!==M||pt!==y||ft!==w||Dt!==g)&&(i.blendFuncSeparate(Kt[$],Kt[pt],Kt[ft],Kt[Dt]),M=$,y=pt,w=ft,g=Dt),(jt.equals(b)===!1||at!==E)&&(i.blendColor(jt.r,jt.g,jt.b,at),b.copy(jt),E=at),p=O,A=!1}function He(O,tt){O.side===me?Gt(i.CULL_FACE):ot(i.CULL_FACE);let $=O.side===sn;tt&&($=!$),wn($),O.blending===br&&O.transparent===!1?tn(Cs):tn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let pt=O.stencilWrite;a.setTest(pt),pt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ze(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wn(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function we(O){O!==Ff?(ot(i.CULL_FACE),O!==C&&(O===ah?i.cullFace(i.BACK):O===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),C=O}function hi(O){O!==L&&(B&&i.lineWidth(O),L=O)}function Ze(O,tt,$){O?(ot(i.POLYGON_OFFSET_FILL),(I!==tt||N!==$)&&(I=tt,N=$,o.getReversed()&&(tt=-tt,$=-$),i.polygonOffset(tt,$))):Gt(i.POLYGON_OFFSET_FILL)}function Fn(O){O?ot(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function On(O){O===void 0&&(O=i.TEXTURE0+F-1),G!==O&&(i.activeTexture(O),G=O)}function Bn(O,tt,$){$===void 0&&(G===null?$=i.TEXTURE0+F-1:$=G);let pt=j[$];pt===void 0&&(pt={type:void 0,texture:void 0},j[$]=pt),(pt.type!==O||pt.texture!==tt)&&(G!==$&&(i.activeTexture($),G=$),i.bindTexture(O,tt||ht[O]),pt.type=O,pt.texture=tt)}function k(){let O=j[G];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function zn(){try{i.compressedTexImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function ye(){try{i.texSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function vt(){try{i.texSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function qt(){try{i.texStorage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function D(){try{i.texStorage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function R(){try{i.texImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function X(){try{i.texImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function rt(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function et(O,tt){h[O]!==tt&&(i.pixelStorei(O,tt),h[O]=tt)}function ut(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function xt(O){Q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function J(O,tt){let $=c.get(tt);$===void 0&&($=new WeakMap,c.set(tt,$));let pt=$.get(O);pt===void 0&&(pt=i.getUniformBlockIndex(tt,O.name),i.uniformBlockBinding(tt,pt,pt),$.set(O,pt))}function K(O,tt,$){let ct=c.get(tt).get(O);l[ct]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,$),l[ct]=$)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,j={},f={},l={},d=new WeakMap,x=[],_=null,m=!1,p=null,v=null,M=null,y=null,S=null,w=null,g=null,b=new yt(0,0,0),E=0,A=!1,T=null,C=null,L=null,I=null,N=null,Y.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Gt,bindFramebuffer:_e,drawBuffers:zt,useProgram:se,setBlending:tn,setMaterial:He,setFlipSided:wn,setCullFace:we,setLineWidth:hi,setPolygonOffset:Ze,setScissorTest:Fn,activeTexture:On,bindTexture:Bn,unbindTexture:k,compressedTexImage2D:zn,compressedTexImage3D:ve,texImage2D:R,texImage3D:X,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:qt,texStorage3D:D,texSubImage2D:ye,texSubImage3D:vt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:kt,scissor:ut,viewport:xt,reset:dt}}function gy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap,h=new Set,f,d=new WeakMap,x=new Set,_=new FinalizationRegistry(D=>x.delete(D)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,R){return m?new OffscreenCanvas(D,R):io("canvas")}function v(D,R,X){let rt=1,et=qt(D);if((et.width>X||et.height>X)&&(rt=X/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let ut=Math.floor(rt*et.width),xt=Math.floor(rt*et.height);f===void 0&&(f=p(ut,xt));let J=R?p(ut,xt):f;return J.width=ut,J.height=xt,J.getContext("2d").drawImage(D,0,0,ut,xt),Nt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+xt+")."),J}else return"data"in D&&Nt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,R,X,rt,et,ut=!1){if(D!==null){if(i[D]!==void 0)return i[D];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=R;if(R===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),X===i.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),R===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),X===i.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),R===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),R===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),R===i.RGB&&(X===i.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),X===i.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),R===i.RGBA){let K=ut?no:ne.getTransfer(et);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=K===ae?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),X===i.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(D,R){let X;return D?R===null||R===Dn||R===Ls?X=i.DEPTH24_STENCIL8:R===En?X=i.DEPTH32F_STENCIL8:R===wr&&(X=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Dn||R===Ls?X=i.DEPTH_COMPONENT24:R===En?X=i.DEPTH_COMPONENT32F:R===wr&&(X=i.DEPTH_COMPONENT16),X}function b(D,R){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ae&&D.minFilter!==Pe?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=new WeakRef(D);n.get(D).__ref=R,x.add(R),_.register(D,R,R)}function A(D){let R=n.get(D).__ref;R!==void 0&&(x.delete(R),_.unregister(R))}function T(D){L(D.target)}function C(D){I(D.target)}function L(D){D.removeEventListener("dispose",T),A(D),F(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function I(D){D.removeEventListener("dispose",C),A(D),V(D)}function N(){for(let D of x){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):L(R))}x.clear(),h.clear()}function F(D){let R=n.get(D);if(R.__webglInit===void 0)return;let X=D.source,rt=d.get(X);if(rt){let et=rt[R.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(D),Object.keys(rt).length===0&&d.delete(X)}n.remove(D)}function B(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let X=D.source,rt=d.get(X);delete rt[R.__cacheKey],o.memory.textures--}function V(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&L(X),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let ut=0;ut<R.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(R.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)i.deleteFramebuffer(R.__webglFramebuffer[et]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let rt=D.textures;for(let et=0,ut=rt.length;et<ut;et++){let xt=n.get(rt[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(rt[et])}n.remove(D)}let H=0;function G(){H=0}function j(){return H}function lt(D){H=D}function Tt(){let D=H;return D>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function Y(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function Q(D,R){let X=n.get(D);if(D.isVideoTexture&&Ve(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let rt=D.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(X,D,R);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+R)}function st(D,R){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){He(X,D,R);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+R)}function ht(D,R){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){He(X,D,R);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+R)}function ot(D,R){let X=n.get(D);if(D.version>0&&X.__version!==D.version){wn(X,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+R)}let Gt={[Kn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},_e={[Ae]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},zt={[cd]:i.NEVER,[Rh]:i.ALWAYS,[hd]:i.LESS,[Th]:i.LEQUAL,[ud]:i.EQUAL,[Ah]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function se(D,R){if(R.type===En&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Pe||R.magFilter===ol||R.magFilter===So||R.magFilter===Gn||R.minFilter===Pe||R.minFilter===ol||R.minFilter===So||R.minFilter===Gn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Gt[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Gt[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Gt[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,_e[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,_e[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,zt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ae||R.minFilter!==So&&R.minFilter!==Gn||R.type===En&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ue(D,R){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",T),E(R));let rt=R.source,et=d.get(rt);et===void 0&&(et={},d.set(rt,et));let ut=Y(R);if(ut!==D.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[ut].usedTimes++;let xt=et[D.__cacheKey];xt!==void 0&&(et[D.__cacheKey].usedTimes--,xt.usedTimes===0&&B(R)),D.__cacheKey=ut,D.__webglTexture=et[ut].texture}return X}function Kt(D,R,X){return Math.floor(Math.floor(D/X)/R)}function tn(D,R,X,rt){let ut=D.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,X,rt,R.data);else{ut.sort((O,tt)=>O.start-tt.start);let xt=0;for(let O=1;O<ut.length;O++){let tt=ut[xt],$=ut[O],pt=tt.start+tt.count,ct=Kt($.start,R.width,4),ft=Kt(tt.start,R.width,4);$.start<=pt+1&&ct===ft&&Kt($.start+$.count-1,R.width,4)===ct?tt.count=Math.max(tt.count,$.start+$.count-tt.start):(++xt,ut[xt]=$)}ut.length=xt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let O=0,tt=ut.length;O<tt;O++){let $=ut[O],pt=Math.floor($.start/4),ct=Math.ceil($.count/4),ft=pt%R.width,Dt=Math.floor(pt/R.width),jt=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Dt,jt,at,X,rt,R.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function He(D,R,X){let rt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(rt=i.TEXTURE_3D);let et=ue(D,R),ut=R.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+X);let xt=n.get(ut);if(ut.version!==xt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&R.image instanceof ImageBitmap)===!1){let at=ne.getPrimaries(ne.workingColorSpace),Ut=R.colorSpace===si?null:ne.getPrimaries(R.colorSpace),Jt=R.colorSpace===si||at===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let K=v(R.image,!1,s.maxTextureSize);K=kt(R,K);let dt=r.convert(R.format,R.colorSpace),O=r.convert(R.type),tt=w(R.internalFormat,dt,O,R.normalized,R.colorSpace,R.isVideoTexture);se(rt,R);let $,pt=R.mipmaps,ct=R.isVideoTexture!==!0,ft=xt.__version===void 0||et===!0,Dt=ut.dataReady,jt=b(R,K);if(R.isDepthTexture)tt=g(R.format===Fi,R.type),ft&&(ct?e.texStorage2D(i.TEXTURE_2D,1,tt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,tt,K.width,K.height,0,dt,O,null));else if(R.isDataTexture)if(pt.length>0){ct&&ft&&e.texStorage2D(i.TEXTURE_2D,jt,tt,pt[0].width,pt[0].height);for(let at=0,Ut=pt.length;at<Ut;at++)$=pt[at],ct?Dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,O,$.data):e.texImage2D(i.TEXTURE_2D,at,tt,$.width,$.height,0,dt,O,$.data);R.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(i.TEXTURE_2D,jt,tt,K.width,K.height),Dt&&tn(R,K,dt,O)):e.texImage2D(i.TEXTURE_2D,0,tt,K.width,K.height,0,dt,O,K.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,tt,pt[0].width,pt[0].height,K.depth);for(let at=0,Ut=pt.length;at<Ut;at++)if($=pt[at],R.format!==Tn)if(dt!==null)if(ct){if(Dt)if(R.layerUpdates.size>0){let Jt=Bh($.width,$.height,R.format,R.type);for(let Mt of R.layerUpdates){let le=$.data.subarray(Mt*Jt/$.data.BYTES_PER_ELEMENT,(Mt+1)*Jt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Mt,$.width,$.height,1,dt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,K.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,tt,$.width,$.height,K.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,K.depth,dt,O,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,tt,$.width,$.height,K.depth,0,dt,O,$.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(i.TEXTURE_2D,jt,tt,pt[0].width,pt[0].height);for(let at=0,Ut=pt.length;at<Ut;at++)$=pt[at],R.format!==Tn?dt!==null?ct?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,at,tt,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,$.width,$.height,dt,O,$.data):e.texImage2D(i.TEXTURE_2D,at,tt,$.width,$.height,0,dt,O,$.data)}else if(R.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,tt,K.width,K.height,K.depth),Dt)if(R.layerUpdates.size>0){let at=Bh(K.width,K.height,R.format,R.type);for(let Ut of R.layerUpdates){let Jt=K.data.subarray(Ut*at/K.data.BYTES_PER_ELEMENT,(Ut+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,K.width,K.height,1,dt,O,Jt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,O,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,K.width,K.height,K.depth,0,dt,O,K.data);else if(R.isData3DTexture)ct?(ft&&e.texStorage3D(i.TEXTURE_3D,jt,tt,K.width,K.height,K.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,O,K.data)):e.texImage3D(i.TEXTURE_3D,0,tt,K.width,K.height,K.depth,0,dt,O,K.data);else if(R.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(i.TEXTURE_2D,jt,tt,K.width,K.height);else{let at=K.width,Ut=K.height;for(let Jt=0;Jt<jt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,tt,at,Ut,0,dt,O,null),at>>=1,Ut>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),K.parentNode!==at){at.appendChild(K),h.add(R),at.onpaint=Ut=>{let Jt=Ut.changedElements;for(let Mt of h)Jt.includes(Mt.image)&&(Mt.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Jt=i.RGBA,Mt=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,Mt,le,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&ft){let at=qt(pt[0]);e.texStorage2D(i.TEXTURE_2D,jt,tt,at.width,at.height)}for(let at=0,Ut=pt.length;at<Ut;at++)$=pt[at],ct?Dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt,O,$):e.texImage2D(i.TEXTURE_2D,at,tt,dt,O,$);R.generateMipmaps=!1}else if(ct){if(ft){let at=qt(K);e.texStorage2D(i.TEXTURE_2D,jt,tt,at.width,at.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,O,K)}else e.texImage2D(i.TEXTURE_2D,0,tt,dt,O,K);M(R)&&R.mipmapsAutoUpdate===!0&&y(rt),xt.__version=ut.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function wn(D,R,X){if(R.image.length!==6)return;let rt=ue(D,R),et=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let ut=n.get(et);if(et.version!==ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+X);let xt=ne.getPrimaries(ne.workingColorSpace),J=R.colorSpace===si?null:ne.getPrimaries(R.colorSpace),K=R.colorSpace===si||xt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=R.isCompressedTexture||R.image[0].isCompressedTexture,O=R.image[0]&&R.image[0].isDataTexture,tt=[];for(let Mt=0;Mt<6;Mt++)!dt&&!O?tt[Mt]=v(R.image[Mt],!0,s.maxCubemapSize):tt[Mt]=O?R.image[Mt].image:R.image[Mt],tt[Mt]=kt(R,tt[Mt]);let $=tt[0],pt=r.convert(R.format,R.colorSpace),ct=r.convert(R.type),ft=w(R.internalFormat,pt,ct,R.normalized,R.colorSpace),Dt=R.isVideoTexture!==!0,jt=ut.__version===void 0||rt===!0,at=et.dataReady,Ut=b(R,$);se(i.TEXTURE_CUBE_MAP,R);let Jt;if(R.isDepthTexture){if(ft=g(R.format===Fi,R.type),jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,$.width,$.height,0,pt,ct,null)}else if(dt){Dt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ft,$.width,$.height);for(let Mt=0;Mt<6;Mt++){Jt=tt[Mt].mipmaps;for(let le=0;le<Jt.length;le++){let $e=Jt[le];R.format!==Tn?pt!==null?Dt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,$e.width,$e.height,pt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,ft,$e.width,$e.height,0,$e.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,0,0,$e.width,$e.height,pt,ct,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le,ft,$e.width,$e.height,0,pt,ct,$e.data)}}}else{if(Jt=R.mipmaps,Dt&&jt){Jt.length>0&&Ut++;let Mt=qt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ft,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(O){Dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,tt[Mt].width,tt[Mt].height,pt,ct,tt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,tt[Mt].width,tt[Mt].height,0,pt,ct,tt[Mt].data);for(let le=0;le<Jt.length;le++){let Gi=Jt[le].image[Mt].image;Dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,Gi.width,Gi.height,pt,ct,Gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,ft,Gi.width,Gi.height,0,pt,ct,Gi.data)}}else{Dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,pt,ct,tt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,pt,ct,tt[Mt]);for(let le=0;le<Jt.length;le++){let $e=Jt[le];Dt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,0,0,pt,ct,$e.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,le+1,ft,pt,ct,$e.image[Mt])}}}M(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ut.__version=et.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function we(D,R,X,rt,et,ut){let xt=r.convert(X.format,X.colorSpace),J=r.convert(X.type),K=w(X.internalFormat,xt,J,X.normalized,X.colorSpace),dt=n.get(R),O=n.get(X);if(O.__renderTarget=R,!dt.__hasExternalTextures){let tt=Math.max(1,R.width>>ut),$=Math.max(1,R.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,K,tt,$,R.depth,0,xt,J,null):e.texImage2D(et,ut,K,tt,$,0,xt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),vt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,O.__webglTexture,0,ye(R)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,O.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hi(D,R,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let rt=R.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ut=g(R.stencilBuffer,et),xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),ut,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),ut,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,D)}else{let rt=R.textures;for(let et=0;et<rt.length;et++){let ut=rt[et],xt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),K=w(ut.internalFormat,xt,J,ut.normalized,ut.colorSpace);vt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),K,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),K,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,K,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(D,R,X){let rt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(R.depthTexture);et.__renderTarget=R;let ut=rt?R.depthTexture.image[0]:R.depthTexture.image;(!et.__webglTexture||ut.width!==R.width||ut.height!==R.height)&&(ut.width=R.width,ut.height=R.height,R.depthTexture.needsUpdate=!0),rt?ot(R.depthTexture,0):Q(R.depthTexture,0);let xt=et.__webglTexture,J=ye(R),K=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,dt=R.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Li)vt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,xt,0);else if(R.depthTexture.format===Fi)vt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(D){let R=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),rt){let et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),R.__depthDisposeCallback=et}R.__boundDepthTexture=rt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(X)for(let rt=0;rt<6;rt++)Ze(R.__webglFramebuffer[rt],D,rt);else D.texture.mipmaps.length>0?Ze(R.__webglFramebuffer[0],D,0):Ze(R.__webglFramebuffer,D,0);else if(X){R.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[rt]),R.__webglDepthbuffer[rt]===void 0)R.__webglDepthbuffer[rt]=i.createRenderbuffer(),hi(R.__webglDepthbuffer[rt],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=R.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),hi(R.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function On(D,R,X){let rt=n.get(D);R!==void 0&&we(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Fn(D)}function Bn(D){let R=D.texture,X=n.get(D),rt=n.get(R);D.addEventListener("dispose",C),E(D);let et=D.textures,ut=D.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=R.version,o.memory.textures++),ut){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(R.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let K=0;K<R.mipmaps.length;K++)X.__webglFramebuffer[J][K]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(R.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<R.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(xt)for(let J=0,K=et.length;J<K;J++){let dt=n.get(et[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&vt(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let K=et[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let dt=r.convert(K.format,K.colorSpace),O=r.convert(K.type),tt=w(K.internalFormat,dt,O,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),$=ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,tt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),hi(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),se(i.TEXTURE_CUBE_MAP,R);for(let J=0;J<6;J++)if(R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)we(X.__webglFramebuffer[J][K],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else we(X.__webglFramebuffer[J],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,K=et.length;J<K;J++){let dt=et[J],O=n.get(dt),tt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,O.__webglTexture),se(tt,dt),we(X.__webglFramebuffer,D,dt,i.COLOR_ATTACHMENT0+J,tt,0),M(dt)&&y(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),se(J,R),R.mipmaps.length>0)for(let K=0;K<R.mipmaps.length;K++)we(X.__webglFramebuffer[K],D,R,i.COLOR_ATTACHMENT0,J,K);else we(X.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,J,0);M(R)?y(J):R.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Fn(D)}function k(D){let R=D.textures;for(let X=0,rt=R.length;X<rt;X++){let et=R[X];if(M(et)&&et.mipmapsAutoUpdate===!0){let ut=S(D),xt=n.get(et).__webglTexture;e.bindTexture(ut,xt),y(ut),e.unbindTexture()}}}let zn=[];function ve(D){if(D.samples>0){if(vt(D)===!1){let R=D.textures,X=D.width,rt=D.height,et=i.COLOR_BUFFER_BIT,ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(D),J=R.length>1;if(J)for(let dt=0;dt<R.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<R.length;dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let O=n.get(R[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,X,rt,0,0,X,rt,et,i.NEAREST),l===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+dt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<R.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let O=n.get(R[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ye(D){return Math.min(s.maxSamples,D.samples)}function vt(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ve(D){let R=o.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function kt(D,R){let X=D.colorSpace,rt=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==eo&&X!==si&&(ne.getTransfer(X)===ae?(rt!==Tn||et!==rn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",X)),R}function qt(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=G,this.getTextureUnits=j,this.setTextureUnits=lt,this.setTexture2D=Q,this.setTexture2DArray=st,this.setTexture3D=ht,this.setTextureCube=ot,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=we,this.useMultisampledRTT=vt,this.dispose=N}function xy(i,t){function e(n,s=si){let r,o=ne.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===wo||n===Eo||n===To||n===Ao)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===bl||n===Ro||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Vl||n===Co||n===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:_y,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,_=typeof XRWebGLBinding!="undefined",m=new Qh,p={},v=e.getContextAttributes(),M=null,y=null,S=[],w=[],g=new Et,b=null,E=null,A=new vn;A.viewport=new Me;let T=new vn;T.viewport=new Me;let C=[A,T],L=new nl,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new gr,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new gr,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new gr,S[Y]=Q),Q.getHandSpace()};function F(Y){let Q=w.indexOf(Y.inputSource);if(Q===-1)return;let st=S[Q];st!==void 0&&(st.update(Y.inputSource,Y.frame,c||o),st.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let Q=w[Y];Q!==null&&(w[Y]=null,S[Y].disconnect(Q))}I=null,N=null,m.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ht=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=v.stencil?Fi:Li,ht=v.stencil?Ls:Dn);let Gt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Qe(f.textureWidth,f.textureHeight,{format:Tn,type:rn,depthTexture:new ii(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qe(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let Q=0;Q<Y.removed.length;Q++){let st=Y.removed[Q],ht=w.indexOf(st);ht>=0&&(w[ht]=null,S[ht].disconnect(st))}for(let Q=0;Q<Y.added.length;Q++){let st=Y.added[Q],ht=w.indexOf(st);if(ht===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=w.length){w.push(st),ht=Gt;break}else if(w[Gt]===null){w[Gt]=st,ht=Gt;break}if(ht===-1)break}let ot=S[ht];ot&&ot.connect(st)}}function H(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,st=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(st=m.depthFar)),L.near=T.near=A.near=Q,L.far=T.far=A.far=st,(I!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=Y.layers.mask|6,A.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let ht=Y.parent,ot=L.cameras;H(L,ht);for(let Gt=0;Gt<ot.length;Gt++)H(ot[Gt],ht);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),G(Y,L,ht)};function G(Y,Q,st){st===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(st.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let j=null;function lt(Y,Q){if(u=Q.getViewerPose(c||o),x=Q,u!==null){let st=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ht=!1;st.length!==L.cameras.length&&(L.cameras.length=0,ht=!0);for(let zt=0;zt<st.length;zt++){let se=st[zt],ue=null;if(d!==null)ue=d.getViewport(se);else{let tn=h.getViewSubImage(f,se);ue=tn.viewport,zt===0&&(t.setRenderTargetTextures(y,tn.colorTexture,tn.depthStencilTexture),t.setRenderTarget(y))}let Kt=C[zt];Kt===void 0&&(Kt=new vn,Kt.layers.enable(zt),Kt.viewport=new Me,C[zt]=Kt),Kt.matrix.fromArray(se.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(se.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ue.x,ue.y,ue.width,ue.height),zt===0&&(L.matrix.copy(Kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ht===!0&&L.cameras.push(Kt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let zt=h.getDepthInformation(st[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let zt=0;zt<st.length;zt++){let se=st[zt].camera;if(se){let ue=p[se];ue||(ue=new co,p[se]=ue);let Kt=h.getCameraImage(se);ue.sourceTexture=Kt}}}}for(let st=0;st<S.length;st++){let ht=w[st],ot=S[st];ht!==null&&ot!==void 0&&ot.update(ht,Q,c||o)}j&&j(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let Tt=new qd;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},yy=new Wt,np=new Vt;np.set(-1,0,0,0,1,0,0,0,1);function My(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,t,e,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(x(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(v,S);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=i.createBuffer(),y=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,g=y.length;w<g;w++){let b=y[w];if(Array.isArray(b))for(let E=0,A=b.length;E<A;E++)u(b[E],w,E,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,y,S){if(f(v,M,y,S)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let E=0;E<g.length;E++){let A=g[E],T=_(A,!0);h(A,v.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,S){let w=v.value,g=M+"_"+y;if(Array.isArray(w)){S[g]===void 0&&(S[g]=[]);let b=S[g],E=!1;for(let A=0;A<w.length;A++)d(w[A],b,A)===!0&&(E=!0);return E}return d(w,S,g)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let S=M[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function x(v){let M=v.uniforms,y=0,S=16;for(let g=0,b=M.length;g<b;g++){let E=Array.isArray(M[g])?M[g]:[M[g]];for(let A=0,T=E.length;A<T;A++){let C=E[A],L=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(M[g])||Array.isArray(C.value),N=y;for(let B=0,V=L.length;B<V;B++){let H=L[B],G=_(H,I),j=y%S,lt=j%G.boundary,Tt=j+lt;y+=lt,Tt!==0&&S-Tt<G.storage&&(y+=S-Tt),B===0&&(N=y),y+=G.storage}let F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((y-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let w=y%S;return w>0&&(y+=S-w),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function wy(){return gi===null&&(gi=new pi(Sy,16,16,ls,on),gi.name="DFG_LUT",gi.minFilter=Pe,gi.magFilter=Pe,gi.wrapS=fi,gi.wrapT=fi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Yl=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=rn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=d,m=new Set([dl,fl,ul]),p=new Set([rn,Dn,wr,Ls,ll,cl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,w=null,g=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,T=!1,C=null,L=null,I=null,N=null;this._outputColorSpace=Te;let F=0,B=0,V=null,H=-1,G=null,j=new Me,lt=new Me,Tt=null,Y=new yt(0),Q=0,st=e.width,ht=e.height,ot=1,Gt=null,_e=null,zt=new Me(0,0,st,ht),se=new Me(0,0,st,ht),ue=!1,Kt=new Qi,tn=new Ua,He=!1,wn=!1,we=new Wt,hi=new U,Ze=new Me,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return V===null?ot:1}let k=n;function zn(P,z){return e.getContext(P,z)}let ve,ye,vt,Ve,kt,qt,D,R,X,rt,et,ut,xt,J,K,dt,O,tt,$,pt,ct,ft,Dt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){let z="webgl2";if(k=zn(z,P),k===null)throw zn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(P){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+P.message),P}function jt(){ve=new U_(k),ve.init(),ct=new xy(k,ve),ye=new w_(k,ve,t,ct),vt=new my(k,ve),ye.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),I=k.createFramebuffer(),N=k.createFramebuffer(),Ve=new B_(k),kt=new ey,qt=new gy(k,ve,vt,kt,ye,ct,Ve),D=new N_(A),R=new km(k),ft=new b_(k,R),X=new F_(k,R,Ve,ft),rt=new k_(k,X,R,ft,Ve),tt=new z_(k,ye,qt),K=new E_(kt),et=new ty(A,D,ve,ye,ft,K),ut=new My(A,kt),xt=new iy,J=new cy(ve),O=new M_(A,D,vt,rt,x,l),dt=new py(A,rt,ye),Dt=new by(k,Ve,ye,vt),$=new S_(k,ve,Ve),pt=new O_(k,ve,Ve),Ve.programs=et.programs,A.capabilities=ye,A.extensions=ve,A.properties=kt,A.renderLists=xt,A.shadowMap=dt,A.state=vt,A.info=Ve}_!==rn&&(E=new V_(_,e.width,e.height,a,s,r));let at=new Kh(A,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(P){P!==void 0&&(ot=P,this.setSize(st,ht,!1))},this.getSize=function(P){return P.set(st,ht)},this.setSize=function(P,z,Z=!0){if(at.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=P,ht=z,e.width=Math.floor(P*ot),e.height=Math.floor(z*ot),Z===!0&&(e.style.width=P+"px",e.style.height=z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(st*ot,ht*ot).floor()},this.setDrawingBufferSize=function(P,z,Z){st=P,ht=z,ot=Z,e.width=Math.floor(P*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,P,z)},this.setEffects=function(P){if(_===rn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let z=0;z<P.length;z++)if(P[z].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(j)},this.getViewport=function(P){return P.copy(zt)},this.setViewport=function(P,z,Z,W){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,z,Z,W),vt.viewport(j.copy(zt).multiplyScalar(Bn()).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,z,Z,W){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,z,Z,W),vt.scissor(lt.copy(se).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(P){vt.setScissorTest(ue=P)},this.setOpaqueSort=function(P){Gt=P},this.setTransparentSort=function(P){_e=P},this.getClearColor=function(P){return P.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(P=!0,z=!0,Z=!0){let W=0;if(P){let q=!1;if(V!==null){let _t=V.texture.format;q=m.has(_t)}if(q){let _t=V.texture.type,Rt=p.has(_t),mt=O.getClearColor(),St=O.getClearAlpha(),Lt=mt.r,Zt=mt.g,te=mt.b;Rt?(v[0]=Lt,v[1]=Zt,v[2]=te,v[3]=St,k.clearBufferuiv(k.COLOR,0,v)):(M[0]=Lt,M[1]=Zt,M[2]=te,M[3]=St,k.clearBufferiv(k.COLOR,0,M))}else W|=k.COLOR_BUFFER_BIT}z&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),O.dispose(),xt.dispose(),J.dispose(),qt.dispose(),kt.dispose(),D.dispose(),rt.dispose(),X.dispose(),ft.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Xu),at.removeEventListener("sessionend",qu),gs.stop()};function Ut(P){P.preventDefault(),Ph("WebGLRenderer: Context Lost."),T=!0}function Jt(){Ph("WebGLRenderer: Context Restored."),T=!1;let P=Ve.autoReset,z=dt.enabled,Z=dt.autoUpdate,W=dt.needsUpdate,q=dt.type;jt(),Ve.autoReset=P,dt.enabled=z,dt.autoUpdate=Z,dt.needsUpdate=W,dt.type=q}function Mt(P){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){let z=P.target;z.removeEventListener("dispose",le),$e(z)}function $e(P){Gi(P),kt.remove(P)}function Gi(P){let z=kt.get(P).programs;z!==void 0&&(z.forEach(function(Z){et.releaseProgram(Z)}),P.isShaderMaterial&&et.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,Z,W,q,_t){z===null&&(z=Fn);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,mt=O0(P,z,Z,W,q);vt.setMaterial(W,Rt);let St=Z.index,Lt=1;if(W.wireframe===!0){if(St=X.getWireframeAttribute(Z),St===void 0)return;Lt=2}let Zt=Z.drawRange,te=Z.attributes.position,Pt=Zt.start*Lt,ee=(Zt.start+Zt.count)*Lt;_t!==null&&(Pt=Math.max(Pt,_t.start*Lt),ee=Math.min(ee,(_t.start+_t.count)*Lt)),St!==null?(Pt=Math.max(Pt,0),ee=Math.min(ee,St.count)):te!=null&&(Pt=Math.max(Pt,0),ee=Math.min(ee,te.count));let Ue=ee-Pt;if(Ue<0||Ue===1/0)return;ft.setup(q,W,mt,Z,St);let pe,fe=$;if(St!==null&&(pe=R.get(St),fe=pt,fe.setIndex(pe)),q.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Bn()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(q.isLine){let an=W.linewidth;an===void 0&&(an=1),vt.setLineWidth(an*Bn()),q.isLineSegments?fe.setMode(k.LINES):q.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else q.isPoints?fe.setMode(k.POINTS):q.isSprite&&fe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let an=q._multiDrawStarts,It=q._multiDrawCounts,_n=q._multiDrawCount,re=St?R.get(St).bytesPerElement:1,xs=kt.get(W).currentProgram.getUniforms();for(let ln=0;ln<_n;ln++)xs.setValue(k,"_gl_DrawID",ln),fe.render(an[ln]/re,It[ln])}else if(q.isInstancedMesh)fe.renderInstances(Pt,Ue,q.count);else if(Z.isInstancedBufferGeometry){let an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,an);fe.renderInstances(Pt,Ue,It)}else fe.render(Pt,Ue)};function Wu(P,z,Z,W){C!==null&&P.isNodeMaterial&&C.setObject(W,P),He===!0&&K.setState(P,Z,!1),P.transparent===!0&&P.side===me&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,Wr(P,z,W),P.side=as,P.needsUpdate=!0,Wr(P,z,W),P.side=me):Wr(P,z,W)}this.compile=function(P,z,Z=null){Z===null&&(Z=P),C!==null&&C.renderStart(P,z,Z),w=J.get(Z),w.init(z),b.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),P!==Z&&P.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),wn=this.localClippingEnabled,He=K.init(this.clippingPlanes,wn),He===!0&&K.setGlobalState(this.clippingPlanes,z),C!==null&&dt.render(w.state.shadowsArray,Z,z);let W=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let mt=_t[Rt];Wu(mt,Z,z,q),W.add(mt)}else Wu(_t,Z,z,q),W.add(_t)}),w=b.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(P,z,Z=null){let W=this.compile(P,z,Z);return new Promise(q=>{function _t(){if(W.forEach(function(Rt){let St=kt.get(Rt).currentProgram;(St===void 0||St.isReady())&&W.delete(Rt)}),W.size===0){q(P);return}setTimeout(_t,10)}ve.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ac=null;function U0(P){Ac&&Ac(P)}function Xu(){gs.stop()}function qu(){gs.start()}let gs=new qd;gs.setAnimationLoop(U0),typeof self!="undefined"&&gs.setContext(self),this.setAnimationLoop=function(P){Ac=P,at.setAnimationLoop(P),P===null?gs.stop():gs.start()},at.addEventListener("sessionstart",Xu),at.addEventListener("sessionend",qu),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(P,z);let Z=at.enabled===!0&&at.isPresenting===!0,W=E!==null&&(V===null||Z)&&E.begin(A,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,z,V),w=J.get(P,b.length),w.init(z),w.state.textureUnits=qt.getTextureUnits(),b.push(w),we.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?tn.setFromArrayCamera(z):Kt.setFromProjectionMatrix(we,Hn,z.reversedDepth),wn=this.localClippingEnabled,He=K.init(this.clippingPlanes,wn),S=xt.get(P,g.length),S.init(),g.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&Rc(Rt,z,-1/0,A.sortObjects)}Rc(P,z,0,A.sortObjects),S.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Gt,_e),On=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,On&&O.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),He===!0&&K.beginShadows();let q=w.state.shadowsArray;if(dt.render(q,P,z),He===!0&&K.endShadows(),(W&&E.hasRenderPass())===!1){let Rt=S.opaque,mt=S.transmissive;if(w.setupLights(),z.isArrayCamera){let St=z.cameras;if(mt.length>0)for(let Lt=0,Zt=St.length;Lt<Zt;Lt++){let te=St[Lt];Zu(Rt,mt,P,te)}On&&O.render(P);for(let Lt=0,Zt=St.length;Lt<Zt;Lt++){let te=St[Lt];Yu(S,P,te,te.viewport)}}else mt.length>0&&Zu(Rt,mt,P,z),On&&O.render(P),Yu(S,P,z)}V!==null&&B===0&&(qt.updateMultisampleRenderTarget(V),qt.updateRenderTargetMipmap(V)),W&&E.end(A),P.isScene===!0&&P.onAfterRender(A,P,z),ft.resetDefaultState(),H=-1,G=null,b.pop(),b.length>0?(w=b[b.length-1],qt.setTextureUnits(w.state.textureUnits),He===!0&&K.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,C!==null&&C.renderEnd()};function Rc(P,z,Z,W){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let Rt=z.isArrayCamera?tn:Kt;if(!P.frustumCulled||P.intersectsFrustum(Rt)){W&&Ze.setFromMatrixPosition(P.matrixWorld).applyMatrix4(we);let mt=rt.update(P),St=P.material;St.visible&&S.push(P,mt,St,Z,Ze.z,null,z)}}else if(P.isMesh||P.isLine||P.isPoints){let Rt=z.isArrayCamera?tn:Kt;if(!P.frustumCulled||P.intersectsFrustum(Rt)){let mt=rt.update(P),St=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ze.copy(P.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ze.copy(mt.boundingSphere.center)),Ze.applyMatrix4(P.matrixWorld).applyMatrix4(we)),Array.isArray(St)){let Lt=mt.groups;for(let Zt=0,te=Lt.length;Zt<te;Zt++){let Pt=Lt[Zt],ee=St[Pt.materialIndex];ee&&ee.visible&&S.push(P,mt,ee,Z,Ze.z,Pt,z)}}else St.visible&&S.push(P,mt,St,Z,Ze.z,null,z)}}}let _t=P.children;for(let Rt=0,mt=_t.length;Rt<mt;Rt++)Rc(_t[Rt],z,Z,W)}function Yu(P,z,Z,W){let{opaque:q,transmissive:_t,transparent:Rt}=P;w.setupLightsView(Z),He===!0&&K.setGlobalState(A.clippingPlanes,Z),W&&vt.viewport(j.copy(W)),q.length>0&&Jo(q,z,Z),_t.length>0&&Jo(_t,z,Z),Rt.length>0&&Jo(Rt,z,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Zu(P,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Pt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Qe(1,1,{generateMipmaps:!0,type:Pt?on:rn,minFilter:Gn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let _t=w.state.transmissionRenderTarget[W.id],Rt=W.viewport||j;_t.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),St=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(Y),Q=A.getClearAlpha(),Q<1&&A.setClearColor(16777215,.5),A.clear(),On&&O.render(Z);let Zt=A.toneMapping;A.toneMapping=mi;let te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),He===!0&&K.setGlobalState(A.clippingPlanes,W),Jo(P,Z,W),qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ee=0,Ue=z.length;ee<Ue;ee++){let pe=z[ee],{object:fe,geometry:an,material:It,group:_n}=pe;if(It.side===me&&fe.layers.test(W.layers)){let re=It.side;It.side=sn,It.needsUpdate=!0,$u(fe,Z,W,an,It,_n),It.side=re,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t))}A.setRenderTarget(mt,St,Lt),A.setClearColor(Y,Q),te!==void 0&&(W.viewport=te),A.toneMapping=Zt}function Jo(P,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let q=0,_t=P.length;q<_t;q++){let Rt=P[q],{object:mt,geometry:St,group:Lt}=Rt,Zt=Rt.material;Zt.allowOverride===!0&&W!==null&&(Zt=W),mt.layers.test(Z.layers)&&$u(mt,z,Z,St,Zt,Lt)}}function $u(P,z,Z,W,q,_t){C!==null&&q.isNodeMaterial&&C.setObject(P,q),P.onBeforeRender(A,z,Z,W,q,_t),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(A,z,Z,W,P,_t),q.transparent===!0&&q.side===me&&q.forceSinglePass===!1?(q.side=sn,q.needsUpdate=!0,A.renderBufferDirect(Z,z,W,q,P,_t),q.side=as,q.needsUpdate=!0,A.renderBufferDirect(Z,z,W,q,P,_t),q.side=me):A.renderBufferDirect(Z,z,W,q,P,_t),P.onAfterRender(A,z,Z,W,q,_t)}function Ju(P){let z=0;for(let Z of P)Z.texture!==null&&z++;return z}function Wr(P,z,Z){z.isScene!==!0&&(z=Fn);let W=kt.get(P),q=w.state.lights,_t=w.state.shadowsArray,Rt=q.state.version,mt=et.getParameters(P,q.state,_t,z,Z,w.state.lightProbeGridArray),St=et.getProgramCacheKey(mt),Lt=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Zt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=D.get(P.envMap||W.environment,Zt),W.envMapRotation=W.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,Lt===void 0&&(P.addEventListener("dispose",le),Lt=new Map,W.programs=Lt,W.programVariants=new Map);let te=Lt.get(St);if(te!==void 0){if(W.currentProgram===te&&W.lightsStateVersion===Rt)return Qu(P,mt),te}else mt.uniforms=et.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,Z,mt),P.onBeforeCompile(mt,A),te=et.acquireProgram(mt,St),Lt.set(St,te),W.uniforms=mt.uniforms;let Pt=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pt.clippingPlanes=K.uniform),Qu(P,mt),W.needsLights=z0(P),W.lightsStateVersion=Rt,W.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.lightProbe.value=q.state.probe,Pt.sunLights.value=q.state.sun,Pt.sunLightShadows.value=q.state.sunShadow,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.sunShadowMatrix.value=q.state.sunShadowMatrix,Pt.sunShadowCascade.value=q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Ju(w.state.lightProbeGridArray),W.currentProgram=te,W.uniformsList=null,te}function F0(P,z,Z,W,q){let _t=kt.get(P),Rt=_t.currentProgram.id+","+W+","+q,mt=_t.programVariants.get(Rt);return mt===void 0?(mt=Wr(P,z,Z),_t.programVariants.set(Rt,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=q),mt}function ju(P){if(P.uniformsList===null){let z=P.currentProgram.getUniforms();P.uniformsList=Tr.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Qu(P,z){let Z=kt.get(P);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function O0(P,z,Z,W,q){z.isScene!==!0&&(z=Fn),qt.resetTextureUnits();let _t=z.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,mt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ne.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Lt=D.get(W.envMap||Rt,St),Zt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,Ue=!!Z.morphAttributes.color,pe=mi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(pe=A.toneMapping);let fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=fe!==void 0?fe.length:0,It=kt.get(W),_n=w.state.lights;if(He===!0&&(wn===!0||P!==G)){let Ee=P===G&&W.id===H;K.setState(W,P,Ee)}let re=!1,xs=!1;W.version===It.__version?It.needsLights&&It.lightsStateVersion!==_n.state.version||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==Lt||W.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==K.numPlanes||It.numIntersection!==K.numIntersection)||It.vertexAlphas!==Zt||It.vertexTangents!==te||It.morphTargets!==Pt||It.morphNormals!==ee||It.morphColors!==Ue||It.morphTargetsCount!==an||It.numLightProbeGrids!==Ju(w.state.lightProbeGridArray)?re=!0:(It.outputColorSpace!==mt||It.toneMapping!==pe)&&(xs=!0):(re=!0,It.__version=W.version);let ln=It.currentProgram;(re===!0||xs===!0)&&(ln=xs===!0?F0(W,z,q,mt,pe):Wr(W,z,q),C&&W.isNodeMaterial&&C.onUpdateProgram(W,ln,It));let jo=!1,Wi=!1,_s=!1,ie=ln.getUniforms(),en=It.uniforms;if(vt.useProgram(ln.program)&&(jo=!0,Wi=!0,_s=!0),W.id!==H&&(H=W.id,Wi=!0),jo||G!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ie.setValue(k,"projectionMatrix",P.projectionMatrix),ie.setValue(k,"viewMatrix",P.matrixWorldInverse);let Je=ie.map.cameraPosition;Je!==void 0&&Je.setValue(k,hi.setFromMatrixPosition(P.matrixWorld)),ye.logarithmicDepthBuffer&&ie.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ie.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),G!==P&&(G=P,Wi=!0,_s=!0)}if(It.needsLights&&(_n.state.sunShadowMap.length>0&&ie.setValue(k,"sunShadowMap",_n.state.sunShadowMap,qt),_n.state.directionalShadowMap.length>0&&ie.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,qt),_n.state.spotShadowMap.length>0&&ie.setValue(k,"spotShadowMap",_n.state.spotShadowMap,qt),_n.state.pointShadowMap.length>0&&ie.setValue(k,"pointShadowMap",_n.state.pointShadowMap,qt)),q.isSkinnedMesh){ie.setOptional(k,q,"bindMatrix"),ie.setOptional(k,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ie.setValue(k,"boneTexture",Ee.boneTexture,qt))}q.isBatchedMesh&&(ie.setOptional(k,q,"batchingTexture"),ie.setValue(k,"batchingTexture",q._matricesTexture,qt),ie.setOptional(k,q,"batchingIdTexture"),ie.setValue(k,"batchingIdTexture",q._indirectTexture,qt),ie.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&ie.setValue(k,"batchingColorTexture",q._colorsTexture,qt));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&tt.update(q,Z,ln),(Wi||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,ie.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=wy()),Wi){if(ie.setValue(k,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&B0(en,_s),_t&&W.fog===!0&&ut.refreshFogUniforms(en,_t),ut.refreshMaterialUniforms(en,W,ot,ht,w.state.transmissionRenderTarget[P.id]),It.needsLights&&It.numLightProbeGrids>0){let Ee=y,Je=0;for(let wi of w.state.lightProbeGridArray)wi.texture!==null&&(Ee.textures[Je]=wi.texture,Ee.min[Je]=wi.boundingBox.min,Ee.max[Je]=wi.boundingBox.max,Ee.resolution[Je]=wi.resolution,Je++);for(let wi in Ee)Ee[wi].length=Je;en.probesSH.value=Ee.textures,en.probesMin.value=Ee.min,en.probesMax.value=Ee.max,en.probesResolution.value=Ee.resolution}Tr.upload(k,ju(It),en,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Tr.upload(k,ju(It),en,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ie.setValue(k,"center",q.center),ie.setValue(k,"modelViewMatrix",q.modelViewMatrix),ie.setValue(k,"normalMatrix",q.normalMatrix),ie.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ee=W.uniformsGroups;for(let Je=0,wi=Ee.length;Je<wi;Je++){let tf=Ee[Je];Dt.update(tf,ln),Dt.bind(tf,ln)}}return ln}function B0(P,z){P.ambientLightColor.needsUpdate=z,P.lightProbe.needsUpdate=z,P.sunLights.needsUpdate=z,P.sunLightShadows.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function z0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,z,Z){let W=kt.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(P.texture).__webglTexture=z,kt.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,z){let Z=kt.get(P);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(P,z=0,Z=0){V=P,F=z,B=Z;let W=null,q=!1,_t=!1;if(P){let mt=kt.get(P);if(mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,mt.__webglFramebuffer),j.copy(P.viewport),lt.copy(P.scissor),Tt=P.scissorTest,vt.viewport(j),vt.scissor(lt),vt.setScissorTest(Tt),H=-1;return}else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(P);else if(mt.__hasExternalTextures)qt.rebindTextures(P,kt.get(P.texture).__webglTexture,kt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Zt=P.depthTexture;if(mt.__boundDepthTexture!==Zt){if(Zt!==null&&kt.has(Zt)&&(P.width!==Zt.image.width||P.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(P)}}let St=P.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Lt=kt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Lt[z])?W=Lt[z][Z]:W=Lt[z],q=!0):P.samples>0&&qt.useMultisampledRTT(P)===!1?W=kt.get(P).__webglMultisampledFramebuffer:Array.isArray(Lt)?W=Lt[Z]:W=Lt,j.copy(P.viewport),lt.copy(P.scissor),Tt=P.scissorTest}else j.copy(zt).multiplyScalar(ot).floor(),lt.copy(se).multiplyScalar(ot).floor(),Tt=ue;if(Z!==0&&(W=L),vt.bindFramebuffer(k.FRAMEBUFFER,W)&&vt.drawBuffers(P,W),vt.viewport(j),vt.scissor(lt),vt.setScissorTest(Tt),q){let mt=kt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,Z)}else if(_t){let mt=z;for(let St=0;St<P.textures.length;St++){let Lt=kt.get(P.textures[St]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+St,Lt.__webglTexture,Z,mt)}}else if(P!==null&&Z!==0){let mt=kt.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,Z)}H=-1};function Ku(P){let z=kt.get(P);return(z.__readFormat!==P.format||z.__readType!==P.type)&&(z.__readFormat=P.format,z.__readType=P.type,z.__formatReadable=ye.textureFormatReadable(P.format),z.__typeReadable=ye.textureTypeReadable(P.type)),z}this.readRenderTargetPixels=function(P,z,Z,W,q,_t,Rt,mt=0){if(!(P&&P.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St){vt.bindFramebuffer(k.FRAMEBUFFER,St);try{let Lt=P.textures[mt],Zt=Lt.format,te=Lt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Pt=Ku(Lt);if(Pt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-W&&Z>=0&&Z<=P.height-q&&k.readPixels(z,Z,W,q,ct.convert(Zt),ct.convert(te),_t)}finally{let Lt=V!==null?kt.get(V).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(P,z,Z,W,q,_t,Rt,mt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=kt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St)if(z>=0&&z<=P.width-W&&Z>=0&&Z<=P.height-q){vt.bindFramebuffer(k.FRAMEBUFFER,St);let Lt=P.textures[mt],Zt=Lt.format,te=Lt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Pt=Ku(Lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(z,Z,W,q,ct.convert(Zt),ct.convert(te),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ue=V!==null?kt.get(V).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Ue);let pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xd(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ee),k.deleteSync(pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,z=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(P.image.width*W),_t=Math.floor(P.image.height*W),Rt=z!==null?z.x:0,mt=z!==null?z.y:0;qt.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Rt,mt,q,_t),vt.unbindTexture()},this.copyTextureToTexture=function(P,z,Z=null,W=null,q=0,_t=0){let Rt,mt,St,Lt,Zt,te,Pt,ee,Ue,pe=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(Z!==null)Rt=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Lt=Z.min.x,Zt=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let ie=Math.pow(2,-q);Rt=Math.floor(pe.width*ie),mt=Math.floor(pe.height*ie),P.isDataArrayTexture?St=pe.depth:P.isData3DTexture?St=Math.floor(pe.depth*ie):St=1,Lt=0,Zt=0,te=0}W!==null?(Pt=W.x,ee=W.y,Ue=W.z):(Pt=0,ee=0,Ue=0);let fe=ct.convert(z.format),an=ct.convert(z.type),It;z.isData3DTexture?(qt.setTexture3D(z,0),It=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qt.setTexture2DArray(z,0),It=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(z,0),It=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let _n=vt.getParameter(k.UNPACK_ROW_LENGTH),re=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),xs=vt.getParameter(k.UNPACK_SKIP_PIXELS),ln=vt.getParameter(k.UNPACK_SKIP_ROWS),jo=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Wi=P.isDataArrayTexture||P.isData3DTexture,_s=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){let ie=kt.get(P),en=kt.get(z),$n=kt.get(ie.__renderTarget),Ee=kt.get(en.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,$n.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Je=0;Je<St;Je++)Wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(P).__webglTexture,q,te+Je),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(z).__webglTexture,_t,Ue+Je)),k.blitFramebuffer(Lt,Zt,Lt+Rt,Zt+mt,Pt,ee,Pt+Rt,ee+mt,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||kt.has(P)){let ie=kt.get(P),en=kt.get(z);vt.bindFramebuffer(k.READ_FRAMEBUFFER,I),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let $n=0;$n<St;$n++)Wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.__webglTexture,q,te+$n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ie.__webglTexture,q),_s?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,en.__webglTexture,_t,Ue+$n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,en.__webglTexture,_t),q!==0?k.blitFramebuffer(Lt,Zt,Lt+Rt,Zt+mt,Pt,ee,Pt+Rt,ee+mt,k.COLOR_BUFFER_BIT,k.NEAREST):_s?k.copyTexSubImage3D(It,_t,Pt,ee,Ue+$n,Lt,Zt,Rt,mt):k.copyTexSubImage2D(It,_t,Pt,ee,Lt,Zt,Rt,mt);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _s?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(It,_t,Pt,ee,Ue,Rt,mt,St,fe,an,pe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(It,_t,Pt,ee,Ue,Rt,mt,St,fe,pe.data):k.texSubImage3D(It,_t,Pt,ee,Ue,Rt,mt,St,fe,an,pe):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Pt,ee,Rt,mt,fe,an,pe.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Pt,ee,pe.width,pe.height,fe,pe.data):k.texSubImage2D(k.TEXTURE_2D,_t,Pt,ee,Rt,mt,fe,an,pe);vt.pixelStorei(k.UNPACK_ROW_LENGTH,_n),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,xs),vt.pixelStorei(k.UNPACK_SKIP_ROWS,ln),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,jo),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(It),vt.unbindTexture()},this.initRenderTarget=function(P){kt.get(P).__webglFramebuffer===void 0&&qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qt.setTextureCube(P,0):P.isData3DTexture?qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qt.setTexture2DArray(P,0):qt.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){F=0,B=0,V=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ip={type:"change"},eu={type:"start"},rp={type:"end"},Jl=new ji,sp=new Pn,Ey=Math.cos(70*Oi.DEG2RAD),Xe=new U,An=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tu=1e-6,jl=class extends yo{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ie,this._lastTargetPosition=new U,this._quat=new Ie().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new U,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new U,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ay.bind(this),this._onPointerDown=Ty.bind(this),this._onPointerUp=Ry.bind(this),this._onContextMenu=Uy.bind(this),this._onMouseWheel=Iy.bind(this),this._onKeyDown=Ly.bind(this),this._onTouchStart=Dy.bind(this),this._onTouchMove=Ny.bind(this),this._onMouseDown=Cy.bind(this),this._onMouseMove=Py.bind(this),this._interceptControlDown=Fy.bind(this),this._interceptControlUp=Oy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ip),this.update(),this.state=oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=An:n>Math.PI&&(n-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<Ey?this.object.lookAt(this.target):(sp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(sp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>tu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tu||this._lastTargetPosition.distanceToSquared(this.target)>tu?(this.dispatchEvent(ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ty(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ay(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ry(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rp),this.state=oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(eu)}function Py(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Iy(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(eu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rp))}function Ly(i){this.enabled!==!1&&this._handleKeyDown(i)}function Dy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=oe.NONE;break}this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=oe.NONE;break}this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(eu)}function Ny(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function Uy(i){this.enabled!==!1&&i.preventDefault()}function Fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Oy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var By=`precision highp float; varying vec2 vUv; uniform int mode; uniform vec3 base, base2; uniform vec2 texel; uniform float bump;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 7.7)); }
// value noise that repeats every P cells, so the picture has no seam
float vn(vec2 p, vec2 P){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = mod(i, P), b = mod(i + 1.0, P);
  return mix(mix(h1(a), h1(vec2(b.x, a.y)), f.x), mix(h1(vec2(a.x, b.y)), h1(b), f.x), f.y); }
float fbm(vec2 p, vec2 P){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * vn(p, P); p *= 2.0; P *= 2.0; a *= 0.5; } return s; }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
`,zy=`
void main(){
  vec3 c; float h, r; surf(vUv, c, h, r);
  if (mode == 0) { gl_FragColor = vec4(lin(clamp(c, 0.0, 1.0)), 1.0); return; }
  if (mode == 2) { gl_FragColor = vec4(0.0, clamp(r, 0.03, 1.0), 0.0, 1.0); return; }
  vec3 c2; float hx, hy, r2; surf(vUv + vec2(texel.x, 0.0), c2, hx, r2); surf(vUv + vec2(0.0, texel.y), c2, hy, r2);
  vec3 n = normalize(vec3((h - hx) * bump, (h - hy) * bump, 1.0));
  gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
}`,ky={wall:`void surf(vec2 p, out vec3 c, out float h, out float r){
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
    float t = h1(floor(g) + 0.4), w = fbm(p * 6.0, vec2(6.0)); h = l * (0.8 + 0.3 * t); c = mix(base2, base, clamp(0.25 + 0.6 * l, 0.0, 1.0)) * (0.84 + 0.2 * t + 0.14 * w); r = 1.0; }`},Ql=new Qt(new Mn(2,2));Ql.frustumCulled=!1;var nu=new di;nu.add(Ql);var ap=new As(-1,1,1,-1,0,1),iu=[];function lp(i){for(let t of iu)t(i)}function cp(i,t,{base:e,base2:n=e,ft:s,size:r=512,bump:o=1,opt:a=[0,0,0],maps:l=7}){let c=()=>new nn({uniforms:{mode:{value:0},base:{value:op(e)},base2:{value:op(n)},texel:{value:new Et(1/r,1/r)},bump:{value:o*(r/100)},opt:{value:new U(...a)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:By+ky[t]+zy,depthTest:!1,depthWrite:!1,toneMapped:!1}),u={},h=[],f=(x,_,m)=>{let p=new Qe(_,_,{depthBuffer:!1,generateMipmaps:!0,minFilter:Gn,magFilter:Pe,wrapS:Kn,wrapT:Kn,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy()),colorSpace:m?Te:si});return p.texture.repeat.set(1/s,1/s),h.push([x,p]),p.texture};l&1&&(u.map=f(0,r,!0)),l&2&&(u.normalMap=f(1,r,!1)),l&4&&(u.roughnessMap=f(2,r>>1,!1));let d=x=>{let _=c(),m=x.getRenderTarget();Ql.material=_;for(let[p,v]of h)_.uniforms.mode.value=p,x.setRenderTarget(v),x.render(nu,ap);x.setRenderTarget(m),_.dispose()};return d(i),iu.push(d),u}function op(i){let t=new yt(i);return t.convertLinearToSRGB(),new U(t.r,t.g,t.b)}function hp(i,t,e,n){let s=()=>new nn({uniforms:{t:{value:t},texel:{value:new Et(1/e,1/e)},bump:{value:n*(e/100)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 texel; uniform float bump; float H(vec2 p){ float s = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += dot(texture2D(t, p + vec2(float(x), float(y)) * texel).rgb, vec3(0.33)); return s / 9.0; } void main(){ float h = H(vUv); vec3 n = normalize(vec3((h - H(vUv + vec2(texel.x * 1.5, 0.0))) * bump, (h - H(vUv + vec2(0.0, texel.y * 1.5))) * bump, 1.0)); gl_FragColor = vec4(n * 0.5 + 0.5, 1.0); }",depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new Qe(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Gn,wrapS:Kn,wrapT:Kn,anisotropy:4});r.texture.repeat.copy(t.repeat);let o=a=>{let l=s(),c=a.getRenderTarget();Ql.material=l,a.setRenderTarget(r),a.render(nu,ap),a.setRenderTarget(c),l.dispose()};return o(i),iu.push(o),r.texture}var mn=[{id:"ivory",name:"Ivory & terracotta",wall:"#EFE5D3",trim:"#B4532A",plinth:"#6F5F52"},{id:"sage",name:"Sage & teak",wall:"#D9E1CF",trim:"#6E5135",plinth:"#5D6359"},{id:"monsoon",name:"Monsoon grey",wall:"#D6DADD",trim:"#3E5568",plinth:"#4E5862"},{id:"sandstone",name:"Sandstone",wall:"#E6C9A0",trim:"#7E4B2B",plinth:"#6B5848"},{id:"coastal",name:"Coastal blue",wall:"#D3E3EC",trim:"#245A7A",plinth:"#51606B"},{id:"marigold",name:"Marigold",wall:"#F1D79B",trim:"#9C3D22",plinth:"#6C5A45"}];function Fs(i,t,e){let n=document.createElement("canvas");n.width=n.height=i,t(n.getContext("2d"),i);let s=new Ui(n);return s.wrapS=s.wrapT=Kn,s.colorSpace=Te,s.anisotropy=4,s.repeat.set(1/e,1/e),s}var su=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=Math.random()>.5?255:0;i.fillStyle=`rgba(${r},${r},${r},${n*Math.random()})`,i.fillRect(Math.random()*t,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}},Hy=()=>Fs(512,(i,t)=>{let s=t/8,r=t/8;i.fillStyle="#4a4a4a",i.fillRect(0,0,t,t);for(let o=0;o<8;o++)for(let a=0;a<8;a++){let l=a*r+(o%2?r/2:0),c=o*s,u=i.createLinearGradient(l,0,l+r,0),h=.92+Math.random()*.16;u.addColorStop(0,"rgb(120,120,120)"),u.addColorStop(.5,`rgb(${Math.round(250*h)},${Math.round(250*h)},${Math.round(250*h)})`),u.addColorStop(1,"rgb(120,120,120)"),i.fillStyle=u,i.fillRect(l-t,c,r-3,s-4),i.fillRect(l,c,r-3,s-4),i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(l,c+s-5,r-3,4)}su(i,t,3e3,.05)},3),Vy=()=>Fs(512,(i,t)=>{i.fillStyle="#4a4540",i.fillRect(0,0,t,t);let e=0;for(;e<t;){let n=28+Math.random()*34,s=-Math.random()*60;for(;s<t;){let r=50+Math.random()*90,o=new yt("#A39A8E").offsetHSL((Math.random()-.5)*.04,(Math.random()-.5)*.1,(Math.random()-.5)*.22);i.fillStyle=`#${o.getHexString()}`,i.fillRect(s+2,e+2,r-4,n-4),i.fillStyle="rgba(255,255,255,0.06)",i.fillRect(s+2,e+2,r-4,3),s+=r}e+=n}su(i,t,9e3,.08)},4),Gy=(i="#A44A2C",t="#D8CDBF")=>Fs(512,(e,n)=>{e.fillStyle=t,e.fillRect(0,0,n,n);let s=16,r=n/s,o=r*3;for(let a=0;a<s;a++)for(let l=a%2?-o/2:0;l<n;l+=o){let c=new yt(i).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.14);e.fillStyle=`#${c.getHexString()}`,e.fillRect(l+2,a*r+2,o-4,r-4)}su(e,n,6e3,.06)},4),Wy=()=>Fs(512,(i,t)=>{i.fillStyle="#6e2a15",i.fillRect(0,0,t,t);let e=6,n=t/e,s=n*2.2;for(let r=0;r<e;r++)for(let o=r%2?-s/2:0;o<t;o+=s){let a=new yt("#A8492A").offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.12);i.fillStyle=`#${a.getHexString()}`,i.fillRect(o+3,r*n+3,s-6,n-6)}for(let r=0;r<2600;r++)i.fillStyle=`rgba(50,15,5,${.25+Math.random()*.4})`,i.beginPath(),i.arc(Math.random()*t,Math.random()*t,1+Math.random()*2.5,0,6.3),i.fill()},4),Xy=i=>Fs(512,(t,e)=>{let s=e/10;for(let r=0;r<10;r++){let o=new yt(i).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.1);t.fillStyle=`#${o.getHexString()}`,t.fillRect(r*s,0,s-3,e),t.strokeStyle="rgba(40,22,10,0.12)";for(let a=0;a<6;a++){t.beginPath();let l=r*s+4+Math.random()*(s-8);t.moveTo(l,0),t.bezierCurveTo(l+3,e/3,l-3,2*e/3,l,e),t.stroke()}}},4),qy=()=>Fs(256,(t,e)=>{t.fillStyle="#ffffff",t.fillRect(0,0,e,e),t.globalCompositeOperation="destination-out";let n=4,s=e/n;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*s+s/2,l=o*s+s/2;t.beginPath();for(let c=0;c<4;c++){let u=c*Math.PI/2;t.ellipse(a+Math.cos(u)*s*.2,l+Math.sin(u)*s*.2,s*.17,s*.09,u,0,Math.PI*2)}t.fill()}},1.5),Yy=()=>Fs(256,(i,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,t,t);let e=16,n=t/e;for(let s=0;s<e;s++)i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(0,s*n+n*.7,t,n*.3)},1.2),Zy=()=>{let i=document.createElement("canvas");i.width=1024,i.height=320;let t=i.getContext("2d"),e=(s,r,o)=>{t.save(),t.beginPath(),t.rect(s,0,r,320),t.clip(),o(s,r),t.restore()};e(0,512,(s,r)=>{t.fillStyle="#dccdb4",t.fillRect(s,0,r,320),t.fillStyle="#c98a2c",t.beginPath(),t.arc(s+350,105,52,0,7),t.fill(),[["#c9a878",150,24],["#a9683a",190,30],["#6f4a30",225,26],["#4c5238",262,20],["#2c2f27",292,14]].forEach(([o,a,l],c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(s,320);for(let u=0;u<=r;u+=4)t.lineTo(s+u,a+l*Math.sin(u*.011*(1+c*.35)+c*2)+5*Math.sin(u*.09+c)+3*Math.sin(u*.31));t.lineTo(s+r,320),t.fill()})}),e(512,512,(s,r)=>{t.fillStyle="#e6dccb",t.fillRect(s,0,r,320);for(let[o,a,l,c,u]of[[60,40,170,230,"#b9744a"],[190,90,150,190,"#54604c"],[310,50,130,170,"#d3b07a"],[260,190,190,90,"#3b3430"]])t.globalAlpha=.9,t.fillStyle=u,t.beginPath(),t.roundRect?t.roundRect(s+o,a,l,c,60):t.rect(s+o,a,l,c),t.fill();t.globalAlpha=1});for(let s=0;s<26e3;s++){let r=Math.random()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.07*Math.random()})`,t.fillRect(Math.random()*1024,Math.random()*320,1+Math.random()*7,1)}let n=new Ui(i);return n.colorSpace=Te,n.anisotropy=4,n};function up(i,{quick:t=!1}={}){let e=t?512:1024,n=t?256:512,s=M=>new dn({roughness:.85,metalness:0,...M}),r=(M,y)=>cp(i,M,{size:n,...y}),o=M=>new Et(M,M),a=r("wall",{base:"#ffffff",ft:5,bump:1.6,maps:3}),l=r("render",{base:"#ffffff",ft:6,bump:3,maps:3}),c={map:a.map,normalMap:a.normalMap,normalScale:o(.5)},u={map:l.map,normalMap:l.normalMap,normalScale:o(.14)},h=(M,y,S={})=>s({map:M,normalMap:hp(i,M,n,y),...S}),f=(M,y,S={})=>s({...r(M,{size:e,...y}),roughness:1,normalScale:o(.6),...S}),d=r("timber",{base:"#ffffff",base2:"#a8917c",ft:2.2,bump:.7,size:e}),x=r("weave",{base:"#ffffff",base2:"#cfc6ba",ft:.8,bump:1.3,opt:[t?40:56,1,0],maps:3}),_={base:"#e9dfcf",base2:"#b79f80",ft:8,bump:1.6},m={ext:s({color:mn[0].wall,...u,roughness:.93}),int:s({color:"#efe6d8",...c,roughness:.9}),ceil:s({color:"#f7f3ea",...c,roughness:.95}),skirt:s({color:"#d9cbb4",roughness:.4}),rail:s({color:"#eee5d7",...c}),coping:s({color:mn[0].trim,...u,roughness:.7}),band:s({color:mn[0].wall,...u,roughness:.9}),shade:s({color:"#E9E4DA",...u}),slab:s({color:"#E7E2D9",...u,roughness:.95}),plinth:s({color:mn[0].plinth,...u,roughness:.9}),frame:s({color:"#2f2a26",roughness:.42,metalness:.35}),teak:s({color:"#7a4726",...d,roughness:.9}),glass:new vr({color:"#c9dbe0",roughness:.03,metalness:0,transparent:!0,opacity:.2,emissive:"#FFC56E",emissiveIntensity:0,specularIntensity:1,envMapIntensity:1.6,depthWrite:!1}),tread:s({...r("granite",{base:"#262426",base2:"#77736f",ft:2,maps:5}),roughness:1}),steel:s({color:"#23211f",roughness:.42,metalness:.6}),handrail:s({color:"#7a4d2e",...d,roughness:.75}),lining:s({color:"#7a5236",...d,roughness:.85}),"floor:tile":f("marble",{..._,opt:[4,.8,.14]}),"floor:kitchen":f("marble",{base:"#dfd3c0",base2:"#a48c70",ft:8,bump:1.6,opt:[4,.4,.26]}),"floor:wood":f("planks",{base:"#a8744a",base2:"#5f3a22",ft:8,bump:2}),"floor:wet":f("marble",{base:"#c9c4b8",base2:"#8b8375",ft:8,bump:2.2,opt:[8,.7,.3],size:n}),"floor:terrace":f("paving",{base:"#b9694a",base2:"#9a5236",ft:8,bump:2.4,opt:[8,0,.7],size:n}),"floor:paver":f("paving",{base:"#a39c90",base2:"#8a8378",ft:6,bump:3,opt:[8,1,.85],size:n}),"floor:granite":f("granite",{base:"#6e655c",base2:"#a79c8f",ft:3,size:n,maps:5}),"floor:marble":f("marble",{base:"#f2ece2",base2:"#b9b0a4",ft:8,bump:1.2,opt:[4,1,.1]}),grass:s({...r("lawn",{base:"#8d9c60",base2:"#4d5a38",ft:7,bump:3.4,size:e,maps:3}),roughness:1}),road:s({...r("asphalt",{base:"#6a696a",ft:5,bump:2.2,maps:3}),roughness:.95,normalScale:o(.35)}),paver:s({...r("paving",{base:"#c9beac",base2:"#a99d8a",ft:6,bump:2.6,opt:[4,0,.8]}),roughness:1}),compound:s({color:"#E8E1D4",...u}),trunk:s({color:"#6B4A2F"}),leaf:s({color:"#5E8C4A",roughness:.9,flatShading:!0}),gatepier:s({color:mn[0].trim,...u,roughness:.75}),slat:s({color:"#8a5a36",...d,roughness:.6}),lamp:s({color:"#fff3dd",emissive:"#ffc98a",emissiveIntensity:.3,roughness:.5}),concrete:s({...r("render",{base:"#a9a49c",ft:8,bump:1.6,size:n}),roughness:.88,normalScale:o(.2)}),furniture:s({vertexColors:!0,roughness:.75}),trim:s({color:mn[0].trim,...u,roughness:.8}),accent:s({color:mn[0].trim,...u,roughness:.75}),accentSoft:s({color:"#EADFCF",roughness:.9,side:me}),column:s({color:"#F6F1E7",...u,roughness:.7}),roofTile:h(Hy(),5,{color:"#B4532A",roughness:.78,side:me}),roofRidge:s({color:"#7A2E17",roughness:.7}),fascia:s({color:"#4E3020",roughness:.6,side:me}),stone:h(Vy(),5,{roughness:.92}),brick:h(Gy(),4,{roughness:.9}),laterite:h(Wy(),5,{roughness:.95}),wood:h(Xy("#8A5A35"),4,{roughness:.55}),acp:s({color:"#3A3F46",roughness:.35,metalness:.45}),jaali:s({color:"#C46A43",alphaMap:qy(),transparent:!1,alphaTest:.5,side:me,roughness:.85}),shutter:s({color:"#2F5B45",map:Yy(),roughness:.6}),glassrail:new vr({color:"#BFDCE3",roughness:.03,transparent:!0,opacity:.2,side:me,depthWrite:!1,envMapIntensity:1.5}),capExt:s({color:mn[0].wall,roughness:.92}),capInt:s({color:"#F6F2EA",roughness:.95})};for(let M of[m.wood,m.stone])M.emissive.set("#ffb676"),M.emissiveMap=M.map,M.emissiveIntensity=0;let p=M=>s({vertexColors:!0,...M}),v={side:me};return m.f={wood:p({...d,roughness:.95,normalScale:o(.5),...v}),fabric:p({...x,roughness:.96,normalScale:o(.8),...v}),cloth:p({...x,roughness:.92,normalScale:o(.25),...v}),leather:p({...r("leather",{base:"#ffffff",base2:"#8a6a58",ft:1.6,bump:1.8}),roughness:1,normalScale:o(.6)}),rug:p({...r("rug",{base:"#ffffff",base2:"#94836d",ft:2.6,bump:4,maps:3}),roughness:1}),metal:p({roughness:.28,metalness:.92}),steel:p({roughness:.36,metalness:.75}),dark:p({roughness:.5}),ceramic:p({roughness:.12,...v}),stone:p({...r("marble",{base:"#ffffff",base2:"#cdbda6",ft:5,bump:0,opt:[1,.8,.2],maps:5,size:n}),roughness:1}),granite:p({map:null,...r("granite",{base:"#2b2a2c",base2:"#8b8782",ft:2,maps:5}),roughness:1}),tile:p({...r("paving",{base:"#f1eadd",base2:"#ddd2bf",ft:2,bump:1.6,opt:[8,1,.16]}),roughness:1}),gloss:p({roughness:.32}),matt:p({roughness:.9}),clay:p({roughness:.82,...v}),paint:p({roughness:.25,metalness:.15,envMapIntensity:1.4,...v}),leaf:p({roughness:.5,...v}),screen:p({roughness:.08}),mirror:p({roughness:.03,metalness:1}),glass:new dn({color:"#eef6f6",roughness:.04,transparent:!0,opacity:.22,depthWrite:!1,...v}),pane:new dn({color:"#dff0ee",roughness:.04,transparent:!0,opacity:.16,depthWrite:!1,...v}),art:p({map:Zy(),roughness:.8}),drape:Object.assign(p({...x,roughness:.96,normalScale:o(.6),...v}),{userData:{sway:.022}}),sheer:Object.assign(new dn({color:"#fffaf0",map:x.map,roughness:1,transparent:!0,opacity:.5,depthWrite:!1,...v}),{userData:{sway:.05}}),cove:new In({vertexColors:!0,blending:Mo,transparent:!0,depthWrite:!1,fog:!1,...v}),shade:p({roughness:.9,emissive:"#ffc98a",emissiveIntensity:.25,...v}),glow:p({roughness:.6,emissive:"#ffd7a0",emissiveIntensity:1.2,...v})},m}function fp(i,t){i.ext.color.set(t.wall);let e=n=>{let s=.3*n.r+.6*n.g+.1*n.b;return n.lerp(new yt(s,s,s),.2).multiplyScalar(.92)};e(i.coping.color.set(t.trim)),i.plinth.color.set(t.plinth),e(i.trim.color.set(t.trim)),e(i.accent.color.set(t.accent||t.trim)),i.gatepier.color.copy(i.accent.color),i.acp.color.set(t.accent||"#3A3F46"),i.accentSoft.color.set(t.wall).offsetHSL(0,0,-.06),t.roofColor&&(i.roofTile.color.set(t.roofColor),i.roofRidge.color.set(t.roofColor).offsetHSL(0,0,-.12)),i.capExt.userData.dark||i.capExt.color.set(t.wall),i.band.color.set(t.wall).offsetHSL(0,.02,-.12)}var ou=document.currentScript&&(document.currentScript.src.match(/[?&]v=([a-f0-9]+)/)||[])[1],$y={int:[.8,.76,.69],ceil:[.86,.84,.79],rail:[.78,.74,.68],slab:[.76,.73,.68],riser:[.76,.72,.66],tread:[.05,.05,.05],frame:[.05,.06,.07],teak:[.16,.08,.04],steel:[.04,.04,.05],handrail:[.08,.05,.03],grass:[.09,.16,.04],road:[.09,.09,.1],paver:[.4,.36,.3],plinth:[.22,.18,.15],shade:[.75,.71,.64],compound:[.7,.66,.57],"floor:tile":[.62,.55,.45],"floor:marble":[.68,.63,.55],"floor:kitchen":[.55,.49,.4],"floor:wood":[.3,.16,.08],"floor:wet":[.42,.41,.38],"floor:terrace":[.4,.17,.09],"floor:paver":[.35,.32,.28],"floor:granite":[.12,.11,.1],stone:[.32,.29,.25],brick:[.33,.1,.05],laterite:[.35,.09,.04],wood:[.24,.12,.06],acp:[.06,.07,.08]},Jy=new Set(["glass","glassrail","jaali","contact"]),dp=1,ru=1.9,jy=2.6,Be={uniforms:{lmDay:{value:null},lmLamp:{value:null},lmSize:{value:new Et(1,1)},uDay:{value:new yt(1,1,1)},uLamp:{value:new yt(0,0,0)},uBaked:{value:0},uSkyE:{value:1},uTime:{value:0},uProbe:{value:0},uRoomE:{value:1},pMin:{value:new U},pMax:{value:new U},pAt:{value:new U}}},tc=new pi(new Float32Array([1,1,1,1]),1,1,Tn,En);tc.needsUpdate=!0;Be.uniforms.lmDay.value=Be.uniforms.lmLamp.value=tc;var Qy={map:{v:"attribute vec2 aLm; centroid varying vec2 vLm;",vs:"vLm = aLm;",f:"centroid varying vec2 vLm; uniform sampler2D lmDay, lmLamp; uniform vec2 lmSize;",fs:"vec3 bakedDay = texture2D(lmDay, vLm / lmSize).rgb, bakedLamp = texture2D(lmLamp, vLm / lmSize).rgb;"},point:{v:"attribute vec3 aDay, aLamp; centroid varying vec3 vDay, vLamp;",vs:"vDay = aDay; vLamp = aLamp;",f:"centroid varying vec3 vDay, vLamp;",fs:"vec3 bakedDay = max(vDay, vec3(0.0)), bakedLamp = max(vLamp, vec3(0.0));"}},Ky=Yt.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
  if (uProbe > 0.0) {
    vec3 wp = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
    if (all(greaterThan(wp, pMin - 0.5)) && all(lessThan(wp, pMax + 0.5))) {
      vec3 a = (pMax - wp) / reflectVec, b = (pMin - wp) / reflectVec, m = max(a, b); float far = max(0.0, min(min(m.x, m.y), m.z));
      reflectVec = normalize(wp + reflectVec * far - pAt);
    }
  }`),No=[],au=new WeakMap,gp=(i,t)=>(au.get(i)||{})["baked_"+t];function Rr(i,t){let e="baked_"+t,n=au.get(i)||{};if(n[e])return n[e];let s=i.clone();s.color=i.color,i.emissive&&(s.emissive=i.emissive);let r=Qy[t],o=i.userData.sway||0;return No.push(s),s.onBeforeCompile=a=>{Object.assign(a.uniforms,Be.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${r.v}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.vs}`),o&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace(r.vs,`${r.vs}
 float sw = sin(uTime * 0.9 + position.x * 0.7 + position.z * 0.9) * 0.6 + sin(uTime * 1.7 + position.y * 0.8 + position.x * 2.1 + position.z * 1.7) * 0.4; transformed += vec3(normal.x, 0.0, normal.z) * sw * ${o.toFixed(3)};`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${r.f}
uniform vec3 uDay, uLamp; uniform float uBaked, uSkyE, uProbe, uRoomE; uniform vec3 pMin, pMax, pAt;`).replace("#include <envmap_physical_pars_fragment>",Ky).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        ${r.fs}
        vec3 bakedE = bakedDay * uDay + bakedLamp * uLamp;
        irradiance = mix(irradiance, bakedE, uBaked);
        iblIrradiance *= 1.0 - uBaked;
        // what this spot can see of the sky, it can also reflect; indoors that is the lit room
        vec3 openTo = min(bakedE / max(uSkyE, 0.02), vec3(1.15)), lit = 0.35 + 0.65 * min(bakedE / max(uRoomE, 0.02), vec3(1.2));
        radiance *= mix(vec3(1.0), mix(openTo, lit, uProbe), uBaked);`)},s.customProgramCacheKey=()=>e+o,n[e]=s,au.set(i,n),s}function xp(i){let t=[],e=(g,b)=>{for(let E of g)Jy.has(E[6])||t.push({b:E,dens:typeof b=="function"?b(E[6]):b})};e(i.site.boxes,jy);let n=g=>g==="int"||g==="rail"||g.startsWith("floor:")||g==="ceil"?dp:g.startsWith("f:")?1.5:ru;for(let g of i.floors){e(g.slab,ru),e(g.ceil||[],dp),e(g.floors,n),e(g.walls.inside,n),e(g.detail,n),e(g.stairs,n),e(g.furniture,n);for(let b of["front","back","left","right"])e(g.walls[b],n)}e(i.roof.boxes,ru);let s=t.length,r=new Float32Array(s*9),o=new yt;t.forEach(({b:g},b)=>{r.set([g[0],g[1],-g[5],g[3],g[4],-g[2]],b*9);let E=g[6].startsWith("f:")?(o.set(g[6].slice(2)),[o.r,o.g,o.b]):$y[g[6]]||[.6,.55,.48];r.set(E,b*9+6)});let a=4,l=new Map,c=(g,b)=>g*4096+b;for(let g=0;g<s;g++){let b=g*9;if(!(r[b+3]-r[b]>60))for(let E=Math.floor(r[b]/a);E<=Math.floor(r[b+3]/a);E++)for(let A=Math.floor(r[b+2]/a);A<=Math.floor(r[b+5]/a);A++){let T=c(E+2e3,A+2e3),C=l.get(T);C||l.set(T,C=[]),C.push(g)}}let u=(g,b,E,A)=>{let T=l.get(c(Math.floor(g/a)+2e3,Math.floor(E/a)+2e3));if(T)for(let C of T){let L=C*9;if(C!==A&&g>r[L]&&g<r[L+3]&&b>r[L+1]&&b<r[L+4]&&E>r[L+2]&&E<r[L+5])return!0}return!1},h=[[0,1,2,1],[0,-1,2,1],[1,1,0,2],[1,-1,0,2],[2,1,0,1],[2,-1,0,1]],f=[],d=new Map;for(let g=0;g<s;g++){let b=g*9,E=t[g].dens,A=new Array(6).fill(null);for(let T=0;T<6;T++){let[C,L,I,N]=h[T],F=r[b+3+I]-r[b+I],B=r[b+3+N]-r[b+N];if(F<.02||B<.02)continue;let V=!1,H=[0,0,0];H[C]=(L>0?r[b+3+C]:r[b+C])+L*.02;for(let Y=0;Y<25&&!V;Y++)H[I]=r[b+I]+F*(.03+.235*(Y%5)),H[N]=r[b+N]+B*(.03+.235*Math.floor(Y/5)),V=!u(H[0],H[1],H[2],g);if(!V)continue;let G=Y=>Y<.6?1:Math.max(2,Math.min(96,Math.ceil(Y/E)+1)),j=G(F),lt=G(B),Tt={nu:j,nv:lt,box:g,face:T,x:0,y:0};f.push(Tt),A[T]=Tt}d.set(t[g].b,A)}let x=512,_=2,m=0,p=2;for(let g of[...f].sort((b,E)=>E.nv-b.nv))_+g.nu>x&&(_=0,m+=p,p=0),g.x=_,g.y=m,_+=g.nu,p=Math.max(p,g.nv);let v=m+p,M=new Int32Array(f.length*7);f.forEach((g,b)=>M.set([g.x,g.y,g.nu,g.nv,g.box,g.face,0],b*7));let y=new Map,S=[],w=g=>{let b=g.box*9,[E,A,T,C]=h[g.face];return{at:A>0?r[b+3+E]:r[b+E],u0:r[b+T],u1:r[b+3+T],v0:r[b+C],v1:r[b+3+C]}};for(let g of f){g.w=w(g);let b=g.face+":"+Math.round(g.w.at*20),E=y.get(b);E||y.set(b,E=[]),E.push(g)}for(let g of y.values())for(let b of g)for(let E of g)if(!(b===E||b.w.u0>E.w.u1+.06||E.w.u0>b.w.u1+.06||b.w.v0>E.w.v1+.06||E.w.v0>b.w.v1+.06))for(let A=0;A<b.nv;A++)for(let T=0;T<b.nu;T++){let C=T===0||T===b.nu-1,L=A===0||A===b.nv-1;if(!C&&!L)continue;let I=b.w.u0+(b.w.u1-b.w.u0)*(b.nu>1?T/(b.nu-1):.5),N=b.w.v0+(b.w.v1-b.w.v0)*(b.nv>1?A/(b.nv-1):.5);if(I<E.w.u0-.06||I>E.w.u1+.06||N<E.w.v0-.06||N>E.w.v1+.06)continue;let F=E.nu>1?Math.max(0,Math.min(1,(I-E.w.u0)/(E.w.u1-E.w.u0)))*(E.nu-1):0,B=E.nv>1?Math.max(0,Math.min(1,(N-E.w.v0)/(E.w.v1-E.w.v0)))*(E.nv-1):0,V=Math.min(Math.floor(F),Math.max(0,E.nu-2)),H=Math.min(Math.floor(B),Math.max(0,E.nv-2));S.push((b.y+A)*x+b.x+T,(E.y+H)*x+E.x+V,E.nu>1?1:0,E.nv>1?x:0,F-V,B-H)}return{seams:S,boxes:r,charts:M,place:d,W:x,H:v,patches:f.reduce((g,b)=>g+b.nu*b.nv,0)}}var cs=[.3,2.2,5,8.9],ec=class{constructor(t){this.rooms=[];let e=0,n=[];for(let s of t.floors)for(let r of s.rooms){let a=r.x+.5,l=r.z+.5,c=Math.max(.1,r.w-2*.5),u=Math.max(.1,r.d-2*.5),h=Math.max(2,Math.min(9,Math.round(c/2.6)+1)),f=Math.max(2,Math.min(9,Math.round(u/2.6)+1)),d={F:s,r,x0:a,z0:l,w:c,d:u,nx:h,nz:f,at:e,base:s.base};for(let x=0;x<f;x++)for(let _=0;_<cs.length;_++)for(let m=0;m<h;m++)for(let p=0;p<6;p++)n.push(a+c*m/(h-1),s.base+cs[_],-(l+u*x/(f-1)),p===0?1:p===1?-1:0,p===2?1:p===3?-1:0,p===4?1:p===5?-1:0),e++;d.n=e-d.at,this.rooms.push(d)}this.data=new Float32Array(n),this.meshes=[],this.day=this.lamp=null}add(t,e){this.meshes.push({mesh:t,ranges:e})}room(t,e){let n=this.rooms.findIndex(s=>s.F===t);return this.rooms[n+e]}meter(t){if(!this.day)return null;let e=0,n=0;for(let s=t.at*3;s<(t.at+t.n)*3;s+=3)e+=.21*this.day[s]+.72*this.day[s+1]+.07*this.day[s+2],n+=.21*this.lamp[s]+.72*this.lamp[s+1]+.07*this.lamp[s+2];return[e/t.n,n/t.n]}spread(){for(let t of this.pouring());}spreadSlowly(t){let e=this.pouring();this.job=n=>{let s=performance.now();do if(e.next().done){this.job=null,t&&t();return}while(performance.now()-s<n)}}*pouring(){if(!this.day)return;let t=[],e=0;for(let{mesh:n,ranges:s}of this.meshes){let r=n.geometry.attributes.position,o=n.geometry.attributes.normal,a=n.geometry.attributes.aDay,l=n.geometry.attributes.aLamp,c=new Float32Array(a.array.length),u=new Float32Array(l.array.length);t.push([a,c],[l,u]);for(let h of s){let f=h.room,[d,x,_]=h.off||[0,0,0];for(let m=h.start;m<h.start+h.count;m++){++e&511||(yield);let p=r.getX(m)+d,v=r.getY(m)+x-f.base,M=-(r.getZ(m)+_),y=(p-f.x0)/f.w*(f.nx-1),S=(M-f.z0)/f.d*(f.nz-1);y=Math.max(0,Math.min(f.nx-1.001,y)),S=Math.max(0,Math.min(f.nz-1.001,S));let w=0;for(;w<cs.length-2&&v>cs[w+1];)w++;let g=Math.max(0,Math.min(1,(v-cs[w])/(cs[w+1]-cs[w]))),b=Math.floor(y),E=Math.floor(S),A=y-b,T=S-E,C=o.getX(m),L=o.getY(m),I=o.getZ(m),N=[C>0?0:1,L>0?2:3,I>0?4:5],F=[C*C,L*L,I*I],B=0,V=0,H=0,G=0,j=0,lt=0;for(let Tt=0;Tt<8;Tt++){let Y=(Tt&1?A:1-A)*(Tt&2?g:1-g)*(Tt&4?T:1-T);if(Y<1e-4)continue;let Q=f.at+(((E+(Tt>>2))*cs.length+w+(Tt>>1&1))*f.nx+b+(Tt&1))*6;for(let st=0;st<3;st++){let ht=Y*F[st],ot=(Q+N[st])*3;ht<1e-4||(B+=ht*this.day[ot],V+=ht*this.day[ot+1],H+=ht*this.day[ot+2],G+=ht*this.lamp[ot],j+=ht*this.lamp[ot+1],lt+=ht*this.lamp[ot+2])}}c[m*3]=B,c[m*3+1]=V,c[m*3+2]=H,u[m*3]=G,u[m*3+1]=j,u[m*3+2]=lt}}}for(let[n,s]of t)n.array.set(s),n.needsUpdate=!0,yield}},Do=[],Kl=0,pp=(i,t,e)=>{let n=new pi(i instanceof Uint16Array?i:lu(i),t,e,Tn,on);return n.minFilter=n.magFilter=Pe,n.needsUpdate=!0,n};function _p(i,t,e,n){Be.report=null;let s=++Kl,r=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),o=[],a=performance.now();for(let d of Do)d.terminate();Do=[];let l=0,c=d=>{let x=o.filter(Boolean),_=v=>{let M=new Float32Array(x[0][v].length),y=0;for(let S of x){let w=S.pass*S.pass;y+=w;let g=S[v];for(let b=0;b<M.length;b++)M[b]+=g[b]*w}for(let S=0;S<M.length;S++)M[S]/=y;return M},m=Be.uniforms,p=v=>{let M=i.seams,y=v.slice(),S=new Uint8Array(v.length/4).fill(1);for(let w=0;w<M.length;w+=6){let[g,b,E,A,T,C]=[M[w],M[w+1],M[w+2],M[w+3],M[w+4],M[w+5]];S[g]++;for(let L=0;L<3;L++){let I=N=>v[N*4+L];y[g*4+L]+=(I(b)*(1-T)+I(b+E)*T)*(1-C)+(I(b+A)*(1-T)+I(b+E+A)*T)*C}}for(let w=0;w<S.length;w++)if(S[w]>1)for(let g=0;g<3;g++)y[w*4+g]/=S[w];return y};for(let[v,M]of[[m.lmDay,"day"],[m.lmLamp,"lamps"]]){let y=v.value;v.value=pp(p(_(M)),i.W,i.H),y!==tc&&y.dispose()}m.lmSize.value.set(i.W,i.H),t.day=_("probeDay"),t.lamp=_("probeLamps"),d&&i1(h,i,m,t),u(d)},u=(d,x=!1)=>{let _=++l;t.spreadSlowly(()=>{s===Kl&&_===l&&n(d)}),Be.report={ms:Math.round(performance.now()-a),workers:r,patches:i.patches,done:d,kept:x}},h=e1(i,t,e),f=()=>{try{for(let d=0;d<r;d++){let x=new Worker(`baker.js${ou?`?v=${ou}`:""}`);Do.push(x),x.onmessage=_=>{let m=_.data;if(m.id!==Kl||m.ms)return;o[d]=m;let p=o.filter(Boolean);if(p.length===r&&p.every(v=>v.done)){c(!0);for(let v of Do)v.terminate();Do=[]}else p.length===r&&Math.min(...p.map(v=>v.pass))>(o.shown||1)&&(o.shown=Math.min(...p.map(v=>v.pass)),c(!1))},x.postMessage({id:s,part:d,boxes:i.boxes,charts:i.charts,atlasW:i.W,atlasH:i.H,probes:t.data,...e,rays:Math.round(e.rays/r)})}}catch{}};n1(h).then(d=>{if(s!==Kl)return;if(!d||d.W!==i.W||d.H!==i.H||d.probeDay.length!==t.data.length/2)return f();let x=Be.uniforms,_=(m,p)=>{let v=m.value;m.value=pp(p,i.W,i.H),v!==tc&&v.dispose()};_(x.lmDay,d.day),_(x.lmLamp,d.lamp),x.lmSize.value.set(i.W,i.H),t.day=d.probeDay,t.lamp=d.probeLamp,u(!0,!0)})}var t1=6;function e1(i,t,e){let n=2166136261,s=5381,r=o=>{let a=new Uint32Array(o.buffer,o.byteOffset,o.byteLength>>2);for(let l=0;l<a.length;l++)n=Math.imul(n^a[l],16777619),s=Math.imul(s,33)+a[l]|0};return r(i.boxes),r(i.charts),r(t.data),r(e.lamps),r(new Float32Array([...e.sun.dir,e.sun.e,...e.sky.top,...e.sky.horizon,e.rays,e.passes])),`${ou||"dev"}:${(n>>>0).toString(36)}${(s>>>0).toString(36)}`}var vp=()=>new Promise((i,t)=>{try{let e=indexedDB.open("bricks3d-light",1);e.onupgradeneeded=()=>e.result.createObjectStore("light",{keyPath:"name"}),e.onsuccess=()=>i(e.result),e.onerror=e.onblocked=()=>t(new Error("shut"))}catch(e){t(e)}}),lu=i=>{let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=xr.toHalfFloat(Math.min(i[e],6e4));return t},mp=i=>{let t=new Float32Array(i.length);for(let e=0;e<i.length;e++)t[e]=xr.fromHalfFloat(i[e]);return t};async function n1(i){try{let t=await Promise.race([vp(),new Promise((n,s)=>setTimeout(()=>s(new Error("slow")),1200))]),e=await new Promise((n,s)=>{let r=t.transaction("light").objectStore("light").get(i);r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});return t.close(),e?{W:e.W,H:e.H,day:e.day,lamp:e.lamp,probeDay:mp(e.probeDay),probeLamp:mp(e.probeLamp)}:null}catch{return null}}async function i1(i,t,e,n){try{let s={name:i,at:Date.now(),W:t.W,H:t.H,day:e.lmDay.value.image.data.slice(),lamp:e.lmLamp.value.image.data.slice(),probeDay:lu(n.day),probeLamp:lu(n.lamp)},r=await vp(),o=r.transaction("light","readwrite").objectStore("light");o.put(s),o.getAll().onsuccess=a=>{for(let l of a.target.result.sort((c,u)=>u.at-c.at).slice(t1))o.delete(l.name)},o.transaction.oncomplete=()=>r.close()}catch{}}var yp=i=>new Float32Array(i.floors.flatMap(t=>(t.ceil||[]).filter(e=>!e[7]).flatMap(e=>[e[0],t.base-.1,-e[5],e[3],e[4]+.05,-e[2]])));var Os=new yt;function nt(i,t,e,n=.03,s=1,r=0){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let o=u=>{let h=u/2,f=[];for(let d=0;d<=s;d++)f.push(-h+n*d/s);for(let d=1;d<=r;d++)f.push(-h+n+(u-2*n)*d/(r+1));for(let d=s;d>=0;d--)f.push(h-n*d/s);return f},a=[i,t,e],l=a.map(o),c={pos:[],nor:[],uv:[],idx:[]};for(let u=0;u<6;u++){let h=u>>1,f=u&1?-1:1,d=h===0?2:0,x=h===1?2:1,_=l[d],m=l[x],p=c.pos.length/3,v=a[d]>a[x];for(let S of m)for(let w of _){let g=[0,0,0];g[h]=f*a[h]/2,g[d]=w,g[x]=S;let b=g.map((T,C)=>Math.max(-a[C]/2+n,Math.min(a[C]/2-n,T))),E=g.map((T,C)=>T-b[C]),A=Math.hypot(...E)||1;for(let T=0;T<3;T++)c.pos.push(b[T]+E[T]/A*n),c.nor.push(E[T]/A);v?c.uv.push(S,w):c.uv.push(w,S)}let M=(h===0||h===1?-1:1)*f<0,y=_.length;for(let S=0;S<m.length-1;S++)for(let w=0;w<y-1;w++){let g=p+S*y+w,b=g+1,E=g+y,A=E+1;M?c.idx.push(g,E,b,b,E,A):c.idx.push(g,b,E,b,A,E)}}return c}function gn(i,t){for(let e=0;e<i.pos.length;e+=3){let n=t(i.pos[e],i.pos[e+1],i.pos[e+2]);i.pos[e]=n[0],i.pos[e+1]=n[1],i.pos[e+2]=n[2]}return cu(i)}function cu(i){let t=new Map,e=s=>`${Math.round(i.pos[s*3]*400)},${Math.round(i.pos[s*3+1]*400)},${Math.round(i.pos[s*3+2]*400)}`,n=[];for(let s=0;s<i.pos.length/3;s++)n.push(e(s)),t.has(n[s])||t.set(n[s],[0,0,0]);for(let s=0;s<i.idx.length;s+=3){let[r,o,a]=[i.idx[s],i.idx[s+1],i.idx[s+2]],l=(m,p)=>i.pos[m*3+p],c=l(o,0)-l(r,0),u=l(o,1)-l(r,1),h=l(o,2)-l(r,2),f=l(a,0)-l(r,0),d=l(a,1)-l(r,1),x=l(a,2)-l(r,2),_=[u*x-h*d,h*f-c*x,c*d-u*f];for(let m of[r,o,a]){let p=t.get(n[m]);p[0]+=_[0],p[1]+=_[1],p[2]+=_[2]}}for(let s=0;s<n.length;s++){let r=t.get(n[s]),o=Math.hypot(...r)||1;i.nor[s*3]=r[0]/o,i.nor[s*3+1]=r[1]/o,i.nor[s*3+2]=r[2]/o}return i}function hs(i,t,e,{r:n=.16,puff:s=.12,seed:r=1}={}){let o=i/2,a=e/2;return gn(nt(i,t,e,n,2,3),(l,c,u)=>{let h=(1-(l/o)**2)*(1-(u/a)**2),f=Math.sin(l*2.3+r*5.1)*Math.cos(u*2.9+r*3.7);return[l*(1+.012*f),c+Math.sign(c)*s*Math.max(0,h)+.02*f*(c>0?1:0),u]})}function Bi(i,t,e,n=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o of[1,-1]){let a=r.pos.length/3;for(let l=0;l<9;l++)for(let c=0;c<9;c++){let u=c/8*2-1,h=l/8*2-1,f=Math.pow(Math.max(0,(1-u**4)*(1-h**4)),.55),d=1-.09*(1-Math.abs(u*h)),x=.05*Math.sin(u*7+n*9)*Math.cos(h*5+n)*f;r.pos.push(u*i/2*(Math.abs(h)>.99?d:1-.09*(1-Math.abs(h))*(Math.abs(u)>.99?1:0)),h*t/2*(Math.abs(u)>.99?1:d+.09*(1-Math.abs(h))),o*(e/2)*(f+x)),r.nor.push(0,0,o),r.uv.push(u*i/2,h*t/2)}for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=a+l*9+c,h=u+1,f=u+9,d=f+1;o>0?r.idx.push(u,h,f,h,d,f):r.idx.push(u,f,h,h,f,d)}}return cu(r)}function Ot(i,t=20,e=1,n=1){let s={pos:[],nor:[],uv:[],idx:[]},r=[];for(let a=0;a<i.length-1;a++){let l=i[a+1][0]-i[a][0],c=i[a+1][1]-i[a][1],u=Math.hypot(l,c)||1;r.push([c/u,-l/u])}let o=0;for(let a=0;a<i.length-1;a++){let l=s.pos.length/3,c=(h,f)=>h&&f&&h[0]*f[0]+h[1]*f[1]>.72?[h[0]+f[0],h[1]+f[1]]:f||h,u=Math.hypot(i[a+1][0]-i[a][0],i[a+1][1]-i[a][1]);for(let h of[0,1]){let[f,d]=i[a+h],x=c(h?r[a+1]:r[a-1],r[a]),_=h&&r[a+1]&&r[a][0]*r[a+1][0]+r[a][1]*r[a+1][1]<=.72?r[a]:x;for(let m=0;m<=t;m++){let p=m/t*Math.PI*2,v=Math.cos(p),M=Math.sin(p);s.pos.push(f*v*e,d,f*M*n);let y=Math.hypot(_[0]*v/e,_[1],_[0]*M/n)||1;s.nor.push(_[0]*v/e/y,_[1]/y,_[0]*M/n/y),s.uv.push(m/t*Math.max(.6,f*6.28),o+h*u)}}o+=u;for(let h=0;h<t;h++){let f=l+h,d=f+1,x=f+t+1,_=x+1;s.idx.push(f,x,d,d,x,_)}}return s}function ge(i,t,e,n=e,s=10){let r=new U(...i),o=new U(...t),a=r.distanceTo(o),l=Ot([[0,0],[e,0],[n,a],[0,a]],s),c=new Ie().setFromUnitVectors(new U(0,1,0),o.clone().sub(r).normalize()),u=new U;for(let h=0;h<l.pos.length;h+=3)u.fromArray(l.pos,h).applyQuaternion(c).add(r).toArray(l.pos,h),u.fromArray(l.nor,h).applyQuaternion(c).toArray(l.nor,h);return l}function vi(i,t,e,n=1,s=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)r.pos.push(...i(a/t,o/e)),r.nor.push(0,1,0),r.uv.push(a/t*n,o/e*s);for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*(t+1)+a,c=l+1,u=l+t+1,h=u+1;r.idx.push(l,c,u,c,h,u)}return cu(r)}var ri=class{constructor(){this.slots=new Map,this.m=new Wt,this.room=null}at(t,e,n,s=0,r=!1){return this.m.makeRotationY(s*Math.PI/180).setPosition(t,e,n),r&&this.m.multiply(new Wt().makeScale(-1,1,1)),this.flip=r,this}in(t){return this.room=t,this}add(t,e,n,s=0,r=0,o=0,a=0,l=0,c=0){let u=this.slots.get(t);u||this.slots.set(t,u={pos:[],nor:[],uv:[],col:[],idx:[],ranges:[]});let h=Math.PI/180,f=new Wt().makeRotationFromEuler(new un(a*h,l*h,c*h,"YXZ")).setPosition(s,r,o).premultiply(this.m),d=new Vt().setFromMatrix4(f),x=u.pos.length/3,_=n.pos.length/3,m=new U;Os.set(e);let p=n.raw?0:x*.37%7,v=n.raw?0:x*.73%5;for(let y=0;y<_;y++)m.fromArray(n.pos,y*3).applyMatrix4(f),u.pos.push(m.x,m.y,m.z),m.fromArray(n.nor,y*3).applyMatrix3(d).normalize(),u.nor.push(m.x,m.y,m.z),u.uv.push(n.uv[y*2]+p,n.uv[y*2+1]+v),n.col?u.col.push(Os.r*n.col[y],Os.g*n.col[y],Os.b*n.col[y]):u.col.push(Os.r,Os.g,Os.b);for(let y=0;y<n.idx.length;y+=3)this.flip?u.idx.push(x+n.idx[y],x+n.idx[y+2],x+n.idx[y+1]):u.idx.push(x+n.idx[y],x+n.idx[y+1],x+n.idx[y+2]);let M=u.ranges[u.ranges.length-1];return M&&M.room===this.room?M.count+=_:u.ranges.push({start:x,count:_,room:this.room}),this}meshes(t=!0,e=!1){let n=[];for(let[s,r]of this.slots){let o=null;if(e){let u=new Map,h=f=>{let d=0,x=r.ranges.length-1;for(;d<x;){let _=d+x+1>>1;r.ranges[_].start<=f?d=_:x=_-1}return r.ranges[d].room};for(let f=0;f<r.idx.length;f+=3){let d=h(r.idx[f]),x=u.get(d);x||u.set(d,x=[]),x.push(r.idx[f],r.idx[f+1],r.idx[f+2])}r.idx=[],o=[];for(let[f,d]of u){o.push({room:f,start:r.idx.length,count:d.length});for(let x of d)r.idx.push(x)}}let a=new ce,l=r.pos.length/3;a.setAttribute("position",new Ft(r.pos,3)),a.setAttribute("normal",new Ft(r.nor,3)),a.setAttribute("uv",new Ft(r.uv,2)),a.setAttribute("color",new Ft(r.col,3)),t&&(a.setAttribute("aDay",new Ft(new Float32Array(l*3).fill(.5),3)),a.setAttribute("aLamp",new Ft(new Float32Array(l*3),3))),a.setIndex(l>65535?new Es(r.idx,1):new ws(r.idx,1)),a.computeBoundingSphere();let c=o&&o.map(({room:u,start:h,count:f})=>{let d=new ce,x=new Vn,_=new U;for(let m in a.attributes)d.setAttribute(m,a.attributes[m]);d.setIndex(a.index),d.setDrawRange(h,f);for(let m=h;m<h+f;m++)x.expandByPoint(_.fromArray(r.pos,r.idx[m]*3));return d.boundingBox=x,d.boundingSphere=x.getBoundingSphere(new ei),{room:u,geometry:d}});n.push({slot:s,geometry:a,ranges:r.ranges,rooms:c})}return n}};ri.prototype.at2=function(i,t,e,n){let s=this.m.clone();this.m.multiply(new Wt().makeTranslation(i,t,e)),n(),this.m.copy(s)};ri.prototype.addRaw=function(i,t,e){return e.raw=!0,this.add(i,t,e)};var be="#8a5a38",ze="#b98a5c",nc="#4a2f20",Uo="#d9d0c1",hu="#ece5d8",Mp="#a5532c",Wn="#b08a4c",Bs="#1d1c1b",s1="#c2a684",uu="#bb8a68",ic="#b0683f",bp="#7d7a52",zs="#f4f2ec",fu=(i,t,e,n,s=.075,r=.12,o=be)=>i.add("wood",o,ge([t+Math.sign(t)*r,0,e+Math.sign(e)*r],[t,n,e],s*.62,s,8)),Sp=(i,t,e,n)=>vi((s,r)=>{let o=r*i,a=t*Math.sin(Math.PI*Math.min(1,r*.94+.06))**.75*(s-.5);return[a,e*r-n*r*r+Math.abs(a)*.32,o*(1-.18*r)]},2,6);function rc(i,t,e,n,s=1,r=0){for(let o=0;o<n;o++){let a=(o+.5)/n,l=o*137.5+s*40,c=1-a*.75,u=e*(.75+.45*((o*7+s)%5)/5),h=r+(t-r)*(.45+.4*c),f=["#5f7d45","#4e6f3c","#6d8a4e","#587a48"][o%4],d=l*Math.PI/180,x=.1+.1*a;i.add("wood","#5b6b3a",ge([0,r,0],[Math.sin(d)*x,h*.72,Math.cos(d)*x],.03,.018,5)),i.add("leaf",f,Sp(u,u*.34,(t-h)*1.5+.5,.35+a*1.3),Math.sin(d)*x,h*.72,Math.cos(d)*x,-26*c,l,0)}}function du(i,t,e,n,s,r=.5,o=0,a=0){for(let l=0;l<n;l++){let c=l*2.4+s,u=.4+.6*((l*5+s)%7)/7,h=Math.cos(c)*r*u,f=Math.sin(c)*r*u;i.add("wood","#6b5436",ge([o,t,a],[o+h,t+e*(.7+.3*u),a+f],.016,.008,4));for(let d=0;d<5;d++){let x=.45+d*.13;i.add("leaf",["#7f8f55","#94a062","#6c7f47"][d%3],Sp(.24,.1,.08,.1),o+h*x,t+e*(.7+.3*u)*x,a+f*x,-20,c*57+d*97,0)}}}var r1=(i,t)=>Ot([[0,0],[i*.72,0],[i*.9,t*.3],[i,t*.82],[i*.98,t],[i*.86,t],[i*.82,t*.88],[0,t*.88]],24),Cr=(i,t)=>Ot([[0,0],[i*.6,0],[i,t*.35],[i*.85,t*.62],[i*.34,t*.82],[i*.42,t],[i*.3,t],[i*.26,t*.8]],22);function sc(i,t,e,n,s=1){i.add("clay","#8d8172",Ot([[0,0],[.24*s,0],[.33*s,.22*s],[.3*s,.6*s],[.1*s,.86*s],[.05*s,1*s]],20),t,e,n),i.add("shade","#fff1d8",Ot([[.5*s,.95*s],[.38*s,1.75*s]],24),t,e,n)}var pu=(i,t,e,n,s,r=0)=>{let o=e;for(let a=0;a<s;a++){let l=.09+.03*((a+r)%3);i.add("matt",["#e6ddcd","#5a4436","#a3603a","#6f7862"][(a+r)%4],nt(.85-a*.06,l,.62-a*.04,.015),t,o+l/2,n,0,a*9-6,0),o+=l}};function zi(i,t,e,n,s,r,o,a="wood",l=!0){let c=t/r;for(let u=0;u<r;u++){let h=-t/2+c*(u+.5);if(i.add(a,o,nt(c-.025,e-.03,.07,.012),h,s+e/2,n),l){let f=r===1?1:u%2?-1:1;e>t/r?i.add("metal",Wn,nt(.035,Math.min(1,e*.35),.05,.012),h+f*(c/2-.13),s+e*.52,n+.07):i.add("metal",Wn,nt(Math.min(.7,c*.4),.035,.05,.012),h,s+e-.16,n+.07)}}}var wp={bed(i,t){let{w:e,d:n}=t,s=-n/2;i.add("wood",be,nt(e+.1,.55,n-.25,.05),0,.62,.1);for(let h of[-1,1])for(let f of[-1,1])i.add("wood",nc,nt(.2,.36,.2,.02),h*(e/2-.3),.18,f*(n/2-.5));let r=Math.round(e/.72),o=(e+.3)/r;for(let h=0;h<r;h++)i.add("fabric","#b9a88f",hs(o,3,.24,{r:.09,puff:.03,seed:h}),-(e+.3)/2+o*(h+.5),2.15,s+.16);i.add("cloth",zs,nt(e-.06,.72,n-.45,.17,3),0,1.24,.18);let a=n*.64,l=n/2-a/2+.03;i.add("cloth",hu,gn(nt(e+.22,.62,a,.15,2,9),(h,f,d)=>{let x=Math.abs(h)/(e/2+.11);return[h+.02*Math.sin(d*5+h),f+(f>0?.035*Math.sin(h*3.1+d*1.7)*Math.cos(d*2.6-h)+.04*(1-x*x):-.05*Math.sin(d*4+1)),d+.02*Math.sin(h*4)]}),0,1.37,l),i.add("cloth",zs,gn(nt(e+.24,.16,.85,.07,2,6),(h,f,d)=>[h,f+.02*Math.sin(h*4+d*3),d]),0,1.71,l-a/2+.36),i.add("fabric","#b08d6b",gn(nt(e+.3,.68,1.5,.1,2,7),(h,f,d)=>[h,f+(f>0?.03*Math.sin(h*5+d*2):0),d+.05*Math.sin(h*2.2)]),0,1.47,n/2-1.15);let c=Math.min(2.4,e/2-.15),u=e>4.2?[-1,1]:[0];for(let h of u)i.add("cloth",zs,Bi(c,1.5,.62,h+2),h*(e/4),2.18,s+.7,-28),i.add("cloth","#e3d6c2",Bi(c*.86,1.25,.55,h+4),h*(e/4),2.08,s+1.12,-40);i.add("fabric",ic,Bi(1.35,.95,.42,9),.1,1.98,s+1.55,-48,4)},sofa(i,t){let{w:e,d:n}=t,s=e>5.6?3:2,r=.55,o=e-2*r,a=o/s;for(let u of[-1,1])for(let h of[-1,1])fu(i,u*(e/2-.35),h*(n/2-.35),.42,.08,.04,ze);i.add("fabric",Uo,nt(e-.06,.5,n-.14,.07,2),0,.66,0);for(let u of[-1,1])i.add("fabric",Uo,gn(nt(r,1.62,n-.02,.16,3,3),(h,f,d)=>[h+(f>0?.03*Math.cos(d*1.6)*Math.sign(h):0),f,d]),u*(e/2-r/2),1.25,0);i.add("fabric",Uo,nt(o+.1,1.95,.5,.16,3),0,1.42,-n/2+.27);for(let u=0;u<s;u++){let h=-o/2+a*(u+.5);i.add("fabric",Uo,hs(a-.02,.52,n-.72,{r:.13,puff:.09,seed:u+1}),h,1.15,.3),i.add("fabric",Uo,hs(a-.04,.58,1.45,{r:.17,puff:.13,seed:u+5}),h,2.02,-n/2+.83,78)}i.add("fabric",bp,Bi(1.45,1.4,.5,3),-o/2+.72,2.02,-n/2+1.3,-20,14),i.add("fabric",s1,Bi(1.25,1.2,.45,5),-o/2+1.5,1.92,-n/2+1.52,-26,-8,6),i.add("fabric",ic,Bi(1.4,1.35,.5,7),o/2-.72,2,-n/2+1.32,-20,-14);let l=-(e/2-r/2),c=1.25;i.add("fabric",ic,vi((u,h)=>{let f=h*3.1-1.05,d=r/2+.06,x=f<0?2.1+f:f<2*d?2.1+.03:2.1-(f-2*d),_=f<0?d:f<2*d?d-f:-d-.02;return[l+_+.02*Math.sin(u*14),x+.01*Math.sin(u*9+h*4),(u-.5)*c+.55+.05*Math.sin(h*5)]},10,14,c,3))},armchair(i,t){let{w:e,d:n}=t,s=e/2-.12,r=n/2-.2,o=-n/2+.25;for(let a of[-1,1])i.add("wood",ze,ge([a*s,0,r+.12],[a*s,1.95,r-.12],.055,.08,8)),i.add("wood",ze,ge([a*s,0,o-.2],[a*s,1.86,o+.25],.055,.08,8)),i.add("wood",ze,gn(nt(.24,.11,n-.25,.05,2,4),(l,c,u)=>[l*(1+.18*u),c+.06*u,u]),a*s,1.95,0),i.add("wood",ze,nt(.1,.2,n-.7,.03),a*s,1,0,6);for(let a of[r-.05,o+.12])i.add("wood",ze,nt(2*s,.17,.1,.03),0,1.02+(a>0?.06:-.06),a);i.add("leather",Mp,hs(2*s-.2,.42,n-.6,{r:.14,puff:.07}),0,1.3,.1,5),i.add("leather",Mp,hs(2*s-.2,.42,1.75,{r:.15,puff:.09,seed:3}),0,2.15,o+.1,72)},chair(i,t){let{w:e,d:n}=t,s=e/2-.12,r=n/2-.14;for(let o of[-1,1])i.add("wood",be,ge([o*s,0,r],[o*(s-.06),1.4,r-.05],.045,.065,8)),i.add("wood",be,ge([o*s,0,-r-.05],[o*(s-.02),2.85,-r-.12],.045,.05,8));i.add("wood",be,nt(e-.24,.14,n-.28,.04),0,1.36,0),i.add("fabric","#cdbfa8",hs(e-.14,.24,n-.2,{r:.09,puff:.05}),0,1.5,.02),i.add("wood",be,vi((o,a)=>[(o-.5)*(e-.16),2.25+a*.62,-r-.1-.12*Math.sin(o*Math.PI)],8,2,e,.6)),i.add("wood",be,vi((o,a)=>[(.5-o)*(e-.16),2.25+a*.62,-r-.16-.12*Math.sin(o*Math.PI)],8,2,e,.6)),i.add("wood",be,gn(nt(e-.12,.07,.1,.03,1,6),(o,a,l)=>[o,a,l-.12*Math.cos(o/(e-.12)*Math.PI)]),0,2.88,-r-.13)},table(i,t){let{w:e,d:n,h:s}=t;i.add("wood",be,gn(nt(e,.14,n,.06,2,6),(a,l,c)=>[a*(1-.035*(2*c/n)**2),l,c*(1-.05*(2*a/e)**2)]),0,s-.07,0);for(let a of[-1,1])i.add("wood",nc,Ot([[0,0],[.62,0],[.58,.1],[.3,.55],[.26,s-.6],[.5,s-.14]],22,.55,1.15),a*e*.29,0,0);i.add("fabric",hu,gn(nt(e*.82,.014,.95,.006,1,6),(a,l,c)=>[a,l+.004*Math.sin(a*9),c]),0,s+.01,0),i.add("clay","#d9cdbb",Cr(.26,.85),.05,s+.02,0),du(i,s+.7,1.1,7,2,.6);let r=e>5?3:2,o=e>5?1.75:.92;for(let a=0;a<r;a++)for(let l of[-1,1]){let c=r===3?(a-1)*o:a?o:-o,u=l*(n/2-.48);i.add("ceramic",zs,Ot([[0,0],[.24,0],[.4,.05],[.41,.065],[.24,.025],[0,.02]],22),c,s+.01,u),i.add("ceramic","#c9a98a",Ot([[0,.02],[.13,.02],[.24,.12],[.23,.13],[.1,.05],[0,.045]],18),c,s+.01,u),i.add("glass","#ffffff",Ot([[.08,0],[.105,.36]],12),c+.5,s+.01,u-l*.2)}},coffee(i,t){let{w:e,d:n,h:s}=t;i.add("wood",be,Ot([[0,s-.17],[.92,s-.17],[.99,s-.12],[1,s-.05],[.97,s],[0,s]],40,e/2,n/2));for(let r of[-1,1])i.add("wood",nc,Ot([[0,0],[.5,0],[.5,s-.16]],24,1,.9),r*e*.24,0,r*.05);i.add("clay","#d8c4aa",Cr(.3,.72),e*.14,s,-.1),du(i,s+.6,.95,8,4,.55,e*.14,-.1),pu(i,-e*.2,s,.1,3),i.add("clay",ze,Ot([[0,0],[.12,0],[.26,.14],[.24,.15],[.1,.03],[0,.03]],18),-e*.2,s+.34,.1)},side(i,t){let e=Math.min(t.w,t.d)/2,n=t.h;i.add("stone","#d9cbb6",Ot([[0,n-.12],[e,n-.12],[e,n-.02],[e-.02,n],[0,n]],30)),i.add("wood",nc,Ot([[0,0],[e*.6,0],[e*.6,n-.12]],26)),sc(i,0,n,0,.95)},tvunit(i,t){let{w:e,d:n,h:s}=t,r=-n/2;if(i.add("wood",be,nt(e,s-.55,n-.1,.04),0,.5+(s-.55)/2,0),zi(i,e-.06,s-.68,n/2-.02,.56,Math.max(2,Math.round(e/1.7)),be,"wood",!1),i.add("dark",Bs,nt(e-.7,.5,n-.5,.02),0,.25,-.1),i.add("stone","#cbbba4",nt(e+.08,.08,n+.02,.02),0,s,0),e>4.6&&!t.bare)for(let a of[-1,1])for(let l=0;l<7;l++)i.add("wood",be,nt(.12,7.9-s,.13,.02),a*(e/2+.05-l*.2),s+(7.9-s)/2,r+.06);let o=Math.min(4.4,e-(e>4.6?2.9:.6))||3;i.add("dark","#0c0d0f",nt(Math.max(2.8,o),Math.max(2.8,o)*.565,.12,.03),0,s+2.05,r+.14),i.add("screen","#0a0d12",nt(Math.max(2.8,o)-.08,Math.max(2.8,o)*.565-.08,.02,.005),0,s+2.05,r+.205),pu(i,-e*.33,s+.04,.1,2,1),i.add("clay","#6d655b",Cr(.2,.62),e*.36,s+.04,.05),i.add("clay",uu,Cr(.15,.4),e*.29,s+.04,.16)},nightstand(i,t){let{w:e,d:n,h:s}=t;i.add("wood",be,nt(e,s-.45,n,.04),0,.45+(s-.45)/2,0),zi(i,e-.08,s-.6,n/2,.52,1,be);for(let r of[-1,1])for(let o of[-1,1])fu(i,r*(e/2-.15),o*(n/2-.15),.46,.05,.02);sc(i,0,s,-.12,.82),i.add("matt","#e6ddcd",nt(.5,.08,.36,.012),.3,s+.04,.38,0,14)},wardrobe(i,t){let{w:e,d:n,h:s}=t,r=Math.max(2,Math.round(e/1.6));i.add("dark","#2a211b",nt(e-.1,.25,n-.2,.02),0,.125,-.05),i.add("wood",be,nt(e,s-.25,n-.06,.03),0,.25+(s-.25)/2,-.03);let o=s>6.8?1.4:0;zi(i,e-.06,s-.35-o,n/2-.01,.3,r,"#c9b99f","gloss"),o&&zi(i,e-.06,o-.02,n/2-.01,s-o-.03,r,"#c9b99f","gloss",!1)},dresser(i,t){wp.nightstand(i,t)},rug(i,t){let{w:e,d:n}=t;i.add("rug","#8d6a4a",nt(e,.05,n,.02),0,.03,0),i.add("rug","#d6c4a8",nt(e-.5,.05,n-.5,.02),0,.036,0),i.add("rug","#8d6a4a",nt(e-.78,.05,n-.78,.02),0,.04,0),i.add("rug","#c4ab89",nt(e-.92,.055,n-.92,.02),0,.043,0);let s=Math.round(n*5);for(let r of[-1,1])for(let o=0;o<s;o++)i.add("rug","#d6c4a8",nt(.24,.02,.05,.008),r*(e/2+.1),.02,-n/2+n*(o+.5)/s,0,o*37%13-6)},plant(i,t){i.add("clay",["#c3a489","#8b7b6a","#b98b68"][Math.abs(Math.round(t.x*3))%3],r1(.62,1.25)),i.add("matt","#3b2a1e",Ot([[0,1.1],[.52,1.12]],18)),rc(i,t.h,1.35,12,Math.round(t.x+t.z),1.05)},planter(i,t){i.add("clay",uu,nt(t.w,1.2,t.d,.06),0,.6,0),rc(i,2.6,.9,10,3,1.1)},counter(i,t){let{w:e,d:n,h:s,role:r}=t;if(i.add("dark","#26221e",nt(e-.04,.32,n-.35,.02),0,.16,-.12),i.add("gloss","#cbbfa9",nt(e,s-.46,n-.12,.02),0,.32+(s-.46)/2,-.06),zi(i,e-.02,.62,n/2-.08,s-.8,Math.max(1,Math.round(e/2)),"#d8ccb7","gloss"),zi(i,e-.02,s-1.16,n/2-.08,.34,Math.max(2,Math.round(e/1.5)),be),i.add("granite","#ffffff",nt(e+.02,.13,n+.06,.03,2),0,s-.065,.03),i.add("tile","#ffffff",nt(e,1.95,.05,.01),0,s+.98,-n/2+.03),r==="hob"){i.add("dark","#101113",nt(2.3,.06,1.35,.03),0,s+.03,.02);for(let o of[-.62,.62]){i.add("metal","#55585c",Ot([[0,.05],[.22,.05],[.24,.1],[0,.11]],18),o,s,.02);for(let a of[0,60,120])i.add("dark",Bs,nt(.85,.035,.05,.01),o,s+.14,.02,0,a)}if(i.add("metal","#c9ccd0",Ot([[0,.16],[.4,.16],[.42,.62],[.44,.63],[.42,.66],[.06,.74],[.05,.82],[0,.83]],26),-.62,s,.02),i.add("dark",Bs,nt(.7,.07,.1,.03),-1.32,s+.52,.02),e>5){i.add("wood",ze,nt(.95,1.3,.07,.03),e/2-.75,s+.62,-n/2+.2,-9);for(let o=0;o<3;o++)i.add("ceramic",["#efe9dd","#b98b68","#8a8f78"][o],Ot([[0,0],[.17,0],[.18,.4],[.15,.46],[.15,.5],[0,.52]],18),-e/2+.4+o*.44,s,-n/2+.4)}}else if(i.add("metal","#b9bcbf",nt(1.9,.05,1.25,.02),0,s+.012,.02),i.add("dark","#5d6165",nt(1.66,.02,1.02,.008),0,s+.036,.02),i.add("metal","#cfd2d4",ge([0,s,-.72],[0,s+.95,-.72],.045)),i.add("metal","#cfd2d4",ge([0,s+.95,-.74],[0,s+.86,-.1],.042,.036)),e>4){i.add("clay",ze,Ot([[0,0],[.2,0],[.55,.28],[.52,.3],[.2,.06],[0,.05]],22),e/2-.9,s,0);for(let o=0;o<5;o++)i.add("matt",["#d98a2b","#c4502b","#d9a53b"][o%3],Ot([[0,0],[.13,.06],[.16,.16],[.1,.28],[0,.3]],12),e/2-.9+.22*Math.cos(o*1.3),s+.12,.2*Math.sin(o*1.3))}},uppers(i,t){let{w:e,d:n}=t,s=e>5.4?2.4:0,r=(e-s)/2;for(let o of s?[-1,1]:[0]){let a=s?r:e,l=o*(s/2+r/2);i.at2(l,0,0,()=>{i.add("gloss","#d8ccb7",nt(a-.02,2.2,n-.08,.02),0,6,-.04),zi(i,a-.04,2.2,n/2-.03,4.9,Math.max(1,Math.round(a/1.4)),"#d8ccb7","gloss",!1),i.add("glow","#ffe2b5",nt(a-.4,.02,.1,.005),0,4.89,n/2-.35)})}s&&(i.add("metal","#8f9498",gn(nt(2.3,.5,n+.35,.03,1,1),(o,a,l)=>a>0?[o*.45,a,(l+(n+.35)/2)*.55-(n+.35)/2]:[o,a,l]),0,5.2,.17),i.add("metal","#8f9498",nt(.95,3.9,.75,.02),0,7.4,-n/2+.38))},fridge(i,t){let{w:e,d:n,h:s}=t;i.add("steel","#a9adb1",nt(e,s-.12,n-.14,.05,2),0,s/2+.06,-.07),i.add("steel","#b9bdc1",nt(e-.02,s*.62,.13,.05,2),0,s*.35,n/2-.08),i.add("steel","#b9bdc1",nt(e-.02,s*.31,.13,.05,2),0,s*.825,n/2-.08);for(let[r,o]of[[s*.5,1.5],[s*.76,.8]])i.add("metal","#5f6468",ge([-e/2+.2,r-o/2,n/2+.08],[-e/2+.2,r+o/2,n/2+.08],.035))},wc(i,t){let e=-t.d/2;i.add("ceramic",zs,gn(Ot([[0,.45],[.3,.42],[.46,.75],[.58,1.1],[.6,1.28],[0,1.28]],30,1,1.42),(n,s,r)=>[n*(r<-.4?1+(.4+r)*-.25:1),s,Math.max(r,-.82)]),0,0,e+.95),i.add("ceramic","#ffffff",gn(Ot([[0,1.29],[.6,1.29],[.62,1.34],[.6,1.39],[0,1.41]],30,1,1.42),(n,s,r)=>[n,s,Math.max(r,-.78)]),0,0,e+.95),i.add("ceramic",zs,nt(1.2,.95,.16,.04),0,.85,e+.08),i.add("metal","#c7cacc",nt(.72,.46,.05,.03),0,3.1,e+.04),i.add("metal","#c7cacc",ge([.95,1.2,e+.1],[.95,1.9,e+.1],.035))},basin(i,t){let{w:e,d:n,h:s}=t,r=-n/2;i.add("wood",be,nt(e,1,n-.06,.03),0,s-.72,0),zi(i,e-.04,.94,n/2-.02,s-1.2,2,be),i.add("stone","#e4dccd",nt(e+.06,.12,n+.04,.03),0,s-.16,0),i.add("ceramic",zs,Ot([[0,-.1],[.3,-.1],[.62,.32],[.64,.35],[.61,.36],[.3,0],[0,-.02]],30,1,.8),0,s,.06),i.add("metal",Wn,ge([0,s-.1,r+.22],[0,s+.72,r+.22],.04)),i.add("metal",Wn,ge([0,s+.7,r+.22],[0,s+.64,r+.72],.035));let o=Math.min(e-.1,1.9);i.add("dark",Bs,Ot([[0,0],[o/2+.05,0],[o/2+.05,.07],[0,.07]],40),0,s+2.35,r+.02,90),i.add("mirror","#ffffff",Ot([[o/2,0],[0,.001]],40),0,s+2.35,r+.1,90),i.add("glow","#ffe9c8",nt(.12,.75,.12,.05,2),o/2+.35,s+2.35,r+.16)},shower(i,t){let{w:e,d:n}=t;i.add("pane","#e8f3f1",nt(.035,6.4,n-.3,.008),-e/2,3.35,0),i.add("dark",Bs,nt(.06,.06,n-.3,.01),-e/2,6.58,0),i.add("metal",Wn,Ot([[0,0],[.42,0],[.42,.05],[0,.09]],26),0,7,0),i.add("metal",Wn,ge([0,7.05,0],[0,7.1,-n/2+.05],.035)),i.add("metal",Wn,ge([0,3.6,-n/2+.08],[0,7.1,-n/2+.08],.032)),i.add("metal",Wn,Ot([[0,0],[.18,0],[.18,.06],[0,.06]],18),0,3.6,-n/2+.02,90)},mandir(i,t){let{w:e,d:n,h:s}=t;i.add("wood",ze,nt(e,1.9,n,.04),0,.95,0),zi(i,e-.1,1.6,n/2,.15,2,ze),i.add("stone","#efe8dc",nt(e+.1,.1,n+.08,.03),0,1.95,0);for(let r of[-1,1])for(let o of[-1,1])i.add("wood",ze,Ot([[.12,0],[.12,.12],[.06,.2],[.09,.8],[.06,1.5],[.12,1.62],[.12,1.75]],14),r*(e/2-.2),2,o*(n/2-.2));i.add("wood",ze,nt(e*.96,1.75,.08,.02),0,2.88,-n/2+.08),[[1.06,.14],[.84,.2],[.58,.22],[.32,.24]].reduce((r,[o,a])=>(i.add("wood",ze,nt(e*o,a,n*o,.04),0,r+a/2,0),r+a),3.75),i.add("metal",Wn,Ot([[0,0],[.09,0],[.11,.12],[.03,.22],[.04,.28],[0,.42]],14),0,4.55,0);for(let r of[-1,1])i.add("metal",Wn,Ot([[0,0],[.16,0],[.05,.1],[.04,.5],[.17,.62],[.15,.64],[0,.58]],16),r*e*.24,2,.2),i.add("glow","#ffb347",Ot([[0,0],[.035,.05],[0,.16]],8),r*e*.24,2.6,.2);i.add("metal",Wn,Ot([[0,0],[.22,0],[.26,.08],[.12,.2],[0,.24]],18),0,2,-.1);for(let r=0;r<9;r++)i.add("matt",r%2?"#e08a1e":"#d9531f",Ot([[0,0],[.07,.03],[.07,.09],[0,.12]],9),-.45+r*.11,2.02,.48)},desk(i,t){let{w:e,d:n,h:s}=t;i.add("wood",ze,nt(e,.12,n,.04),0,s-.06,0);for(let r of[-1,1])for(let o of[-1,1])fu(i,r*(e/2-.2),o*(n/2-.2),s-.1,.08,.05,ze);i.add("dark",Bs,nt(1.9,1.12,.06,.02),0,s+.85,-n/2+.5),i.add("screen","#131a22",nt(1.82,1.04,.02,.005),0,s+.85,-n/2+.54),i.add("metal","#8a8d90",nt(.12,.5,.05,.01),0,s+.25,-n/2+.46),i.add("metal","#8a8d90",nt(.7,.03,.5,.012),0,s+.015,-n/2+.5),i.add("matt","#d9dadb",nt(1.35,.05,.42,.015),0,s+.025,.3),sc(i,-e/2+.5,s,-n/2+.45,.72),pu(i,e/2-.6,s,.1,3,2)},shelf(i,t){let{w:e,d:n,h:s}=t,r=Math.max(2,Math.round(e/1.8)),o=5;for(let a=0;a<=r;a++)i.add("wood",be,nt(.08,s,n,.015),-e/2+e*a/r,s/2,0);i.add("wood",be,nt(e,s,.05,.01),0,s/2,-n/2+.03);for(let a=0;a<=o;a++)i.add("wood",be,nt(e,.08,n,.015),0,.12+(s-.16)*a/o,0);for(let a=0;a<o;a++)for(let l=0;l<r;l++){let c=.16+(s-.16)*a/o,u=-e/2+e*l/r+.1,h=(a*3+l*5)%4;if(h===3){i.add("clay",uu,Cr(.22,.7),u+.7,c,0);continue}let f=u;for(let d=0;d<5+h;d++){let x=.09+.05*((d*7+a)%3),_=.72+.09*((d*5+l)%4);i.add("matt",["#7d3f2a","#d9cfbc","#39464f","#8a7a52","#a9927a","#5b2f28"][(d+a*2+l)%6],nt(x-.01,_,.62,.012),f+x/2,c+_/2,.02),f+=x}}},console(i,t){let{w:e,d:n,h:s}=t;i.add("wood",be,nt(e,.12,n,.04),0,s-.06,0),i.add("wood",be,nt(e-.3,.55,n-.15,.03),0,s-.42,0);for(let r of[-1,1])for(let o of[-1,1])i.add("metal",Bs,ge([r*(e/2-.15),0,o*(n/2-.12)],[r*(e/2-.15),s-.6,o*(n/2-.12)],.035));sc(i,-e/2+.5,s,0,.85),i.add("clay","#d8c4aa",Cr(.22,.6),e/2-.5,s,0),du(i,s+.5,.8,5,3,.4)},washer(i,t){let{w:e,d:n,h:s}=t;i.add("ceramic","#eceeee",nt(e,s,n,.06,2),0,s/2,0),i.add("metal","#b7bbbf",Ot([[.5,0],[.62,.02],[.6,.1],[.5,.1]],32),0,s*.45,n/2,90),i.add("screen","#20262c",Ot([[.51,.06],[.3,.12],[0,.14]],32),0,s*.45,n/2,90),i.add("dark","#30353a",nt(e-.5,.22,.03,.01),.1,s-.3,n/2+.01)},swing(i,t){let{w:e,d:n}=t,s=9.3;i.add("wood",ze,nt(e,.16,n,.05),0,1.35,0),i.add("wood",ze,nt(e,.14,.1,.03),0,2.9,-n/2+.05);for(let r=0;r<9;r++)i.add("wood",ze,Ot([[.05,0],[.035,.5],[.05,1],[.035,1.4]],8),-e/2+.3+r*(e-.6)/8,1.43,-n/2+.05);for(let r of[-1,1]){i.add("wood",ze,nt(.12,.12,n-.1,.03),r*(e/2-.08),2.25,0);for(let o of[-1,1])i.add("metal",Wn,ge([r*(e/2-.06),1.3,o*(n/2-.12)],[r*(e/2-.06),s,o*.3],.03,.03,6))}i.add("fabric",hu,hs(e-.3,.32,n-.3,{r:.1,puff:.05}),0,1.58,.04),i.add("fabric",ic,Bi(1.3,1.2,.45,2),-e/2+.85,2.25,-n/2+.42,-14),i.add("fabric",bp,Bi(1.3,1.2,.45,4),e/2-.85,2.25,-n/2+.42,-14)},car(i,t){let{w:e,d:n}=t,s=n,r=e/2,o=[[-1,1,1.9,.8],[-.97,.75,2.35,.9],[-.86,.62,2.72,.96],[-.5,.6,2.98,1],[0,.6,3.05,1],[.45,.6,2.98,1],[.8,.62,2.62,.96],[.95,.75,2.3,.9],[1,1,1.9,.8]],a=h=>{let f=0;for(;f<o.length-2&&h>o[f+1][0];)f++;let d=Math.max(0,Math.min(1,(h-o[f][0])/(o[f+1][0]-o[f][0]))),x=d*d*(3-2*d);return o[f].map((_,m)=>_+(o[f+1][m]-_)*x)};i.add("paint","#8f2f1d",vi((h,f)=>{let d=f*2-1,[,x,_,m]=a(d),p=h*Math.PI,v=Math.cos(p),M=Math.sin(p),y=Math.sign(v)*Math.abs(v)**.28,S=M**.42;return[-y*r*m,x+(_-x)*S,d*s/2]},22,30));let l=[[-.86,2.75,.84],[-.62,4.35,.74],[-.2,4.86,.72],[.12,4.8,.72],[.52,3,.85]],c=h=>{let f=0;for(;f<l.length-2&&h>l[f+1][0];)f++;let d=(h-l[f][0])/(l[f+1][0]-l[f][0]),x=f===1||f===2?d*d*(3-2*d):d;return l[f].map((_,m)=>_+(l[f+1][m]-_)*x)},u=(h,f,d,x,_,m,p)=>i.add(f,d,vi((v,M)=>{let y=x+(_-x)*M,[,S,w]=c(y),g=(m+(p-m)*v)*Math.PI,b=Math.cos(g),E=Math.sin(g),A=Math.sign(b)*Math.abs(b)**.42;return[-A*r*(w+(1-E)*.12)+-A*h,2.6+(S-2.6)*E**.6+h*E,y*s/2]},18,14));u(0,"screen","#1b2126",-.86,.52,0,1),u(.025,"paint","#8f2f1d",-.6,.1,.3,.7);for(let h of[-1,1])for(let f of[-.62,.62])i.add("dark","#17181a",Ot([[.62,-.32],[.98,-.32],[1.06,-.2],[1.06,.2],[.98,.32],[.62,.32]],28),h*(r-.3),1.06,f*s/2,0,0,90),i.add("metal","#a8acb0",Ot([[0,.2],[.18,.24],[.62,.2],[.66,.28]],28),h*(r-.3),1.06,f*s/2,0,0,h*-90),i.add("dark","#0e0e0f",Ot([[0,0],[1.2,0]],24),h*(r-.02)*.995,1.12,f*s/2,0,0,h*-90);for(let h of[-1,1])i.add("ceramic","#f1f4f6",nt(.95,.34,.3,.12,2),h*(r-.85),2.2,s/2-.22,-20,h*22),i.add("matt","#8d1713",nt(.6,.55,.25,.1,2),h*(r-.75),2.35,-s/2+.2,0,h*-20);i.add("dark","#121314",nt(2.6,.55,.12,.05,2),0,1.35,s/2-.04)}};function Ep(i,t,e){var s;let n=new Map;for(let r of t.items){let o=wp[r.k];if(!o)continue;let a={...r};if(r.k==="counter"){let l=n.get(r.room)||0;n.set(r.room,l+1),a.role=l?"sink":t.rooms[r.room].type==="kitchen"?"hob":"sink"}i.in(e(r.room)).at(r.x,(s=r.y)!=null?s:t.base+.03,-r.z,r.r,!!r.m),o(i,a)}}var Ke=.375,Pr=new Set(["living","dining","bedroom","master_bedroom","kitchen","passage","study","pooja","store","dress","bathroom","toilet","utility"]),o1=new Set(["living","dining","bedroom","master_bedroom","study"]),ks=(i,t,e=.3)=>Math.abs(i-t)<e,a1=new Set(["living","dining","bedroom","master_bedroom","study"]),Fo=1.35,Ap=.4,Rp=i=>a1.has(i.type)&&Math.min(i.w,i.d)>=8;function Cp(i){let t=i.heights.wall;for(let e of i.floors){e.ceil=[];let n=e.base+t;if(e.rooms.forEach(a=>{(Pr.has(a.type)||a.type==="parking"||a.type==="sitout")&&e.ceil.push([a.x,n-.03,a.z,a.x+a.w,n-.005,a.z+a.d,"ceil",Pr.has(a.type)?"":"open"])}),e.rooms.forEach(a=>{if(!Rp(a))return;let l=a.x+Ke,c=a.x+a.w-Ke,u=a.z+Ke,h=a.z+a.d-Ke,f=n-Ap,d=n-.03,x=Fo;for(let _ of[[l,u,c,u+x],[l,h-x,c,h],[l,u+x,l+x,h-x],[c-x,u+x,c,h-x]])e.ceil.push([_[0],f,_[1],_[2],d,_[3],"ceil","tray"])}),e.runs=l1(e),e.skirt)continue;e.skirt=!0;let s=e.rooms.find(a=>a.type==="stairs"),r=e.index<i.floors.length-1?i.floors[e.index+1].base:i.roof.boxes.length?e.base+i.heights.floor:0;if(s&&r){let a=Ke-.012,l=n-.1,c=r+.1,u=s.x,h=s.x+s.w,f=s.z,d=s.z+s.d,x=(_,m,p)=>[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].some(v=>v[4]>n-.1&&v[1]<n-1&&(_==="h"?v[2]<m+.02&&v[5]>m-.02&&v[0]<p&&v[3]>p:v[0]<m+.02&&v[3]>m-.02&&v[2]<p&&v[5]>p));for(let _ of[f,d])x("h",_,(u+h)/2)&&e.detail.push([u-a,l,_-a,h+a,c,_+a,"int"]);for(let _ of[u,h])x("v",_,(f+d)/2)&&e.detail.push([_-a,l,f-a,_+a,c,d+a,"int"])}let o=[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].filter(a=>(a[6]==="int"||a[6]==="rail")&&a[1]<e.base+.1);for(let a of e.rooms){if(!Pr.has(a.type)||a.type==="bathroom"||a.type==="toilet")continue;let l=.045,c=.32,u=Ke;for(let[h,f,d]of[["h",a.z,1],["h",a.z+a.d,-1],["v",a.x,1],["v",a.x+a.w,-1]]){let x=(h==="h"?a.x:a.z)+u,_=(h==="h"?a.x+a.w:a.z+a.d)-u,m=f+d*u;for(let p of o){if(!(h==="h"?d>0?ks(p[5],m,.02):ks(p[2],m,.02):d>0?ks(p[3],m,.02):ks(p[0],m,.02)))continue;let M=Math.max(x,h==="h"?p[0]:p[2]),y=Math.min(_,h==="h"?p[3]:p[5]);if(y-M<.2)continue;let[S,w]=d>0?[m,m+l]:[m-l,m];e.detail.push(h==="h"?[M,e.base+.03,S,y,e.base+.03+c,w,"skirt"]:[S,e.base+.03,M,w,e.base+.03+c,y,"skirt"])}}}}}function l1(i){let t=[],e=[...i.walls.inside,...i.walls.front,...i.walls.back,...i.walls.left,...i.walls.right].filter(n=>n[1]<i.base+.2&&n[4]>i.base+8);return i.rooms.forEach((n,s)=>{if(Pr.has(n.type))for(let[r,o,a]of[["h",n.z,1],["h",n.z+n.d,-1],["v",n.x,1],["v",n.x+n.w,-1]]){let l=o+a*Ke,c=(r==="h"?n.x:n.z)+Ke,u=(r==="h"?n.x+n.w:n.z+n.d)-Ke,h=[];for(let d of e){if(!ks(r==="h"?a>0?d[5]:d[2]:a>0?d[3]:d[0],l,.02))continue;let _=Math.max(c,r==="h"?d[0]:d[2]),m=Math.min(u,r==="h"?d[3]:d[5]);m-_>.1&&h.push([_,m])}h.sort((d,x)=>d[0]-x[0]);let f=null;for(let d of h)f&&d[0]<=f.b+.03?f.b=Math.max(f.b,d[1]):t.push(f={room:s,o:r,at:l,sg:a,a:d[0],b:d[1]})}}),t.flatMap(n=>{let s=[[n.a,n.b]];for(let r of i.openings||[])r.o===n.o&&Math.abs(r.at-n.at)<.8&&(s=s.flatMap(([o,a])=>r.b<=o||r.a>=a?[[o,a]]:[[o,r.a],[r.b,a]].filter(([l,c])=>c-l>.3)));return s.map(([r,o])=>({...n,a:r,b:o}))})}function Pp(i){let t=[];for(let o of i.floors)for(let a of o.rooms){if(a.type==="terrace"||a.type==="parking")continue;let l=a.w*a.d>150,c=a.w>a.d,u=a.type==="bathroom"||a.type==="toilet",h=a.type==="balcony"||a.type==="sitout",f=l?[-.23,.23].map(x=>c?[.5+x,.5]:[.5,.5+x]):[[.5,.5]],d=Math.max(35,Math.min(170,a.w*a.d))*(h?.2:u?.5:.42)/f.length;for(let[x,_]of f)t.push(a.x+a.w*x,o.base+(a.type==="stairs"?7.4:9),-(a.z+a.d*_),d*1,d*.74,d*.46,20)}let e=i.floors[0],n=(e.openings||[]).find(o=>o.main&&o.o==="h"),s=e.rooms.find(o=>o.type==="parking"),r=(o,a,l,c)=>t.push(o,a,l,c,c*.7,c*.38,20);return n&&r((n.a+n.b)/2,i.heights.plinth+7.7,1.5-n.at,26),s&&r(s.x+s.w/2,7.9,-(s.z+s.d*.4),34),new Float32Array(t)}function Tp(i,t,e,n,s){let[r,o]=t==="h"?[n,e+s*.6]:[e+s*.6,n];return i.rooms.findIndex(a=>r>a.x&&r<a.x+a.w&&o>a.z&&o<a.z+a.d)}function mu(i,t,e,n,s,r=1,o="#ffb56b"){let a={pos:[],nor:[],uv:[],idx:[],col:[],raw:!0},l=5;for(let c=0;c<=l;c++)for(let[u,h]of[[t,s],[e,n]]){let f=c/l;a.pos.push(u[0]+(h[0]-u[0])*f,u[1]+(h[1]-u[1])*f,u[2]+(h[2]-u[2])*f),a.nor.push(0,1,0),a.uv.push(0,0),a.col.push(r*(1-f)**2.2)}for(let c=0;c<l;c++){let u=c*2;a.idx.push(u,u+1,u+2,u+1,u+3,u+2)}i.add("cove",o,a)}function Ip(i,t,e,n){var a;e.leaves=[],e.fans=[];let s=e.base+.03,r=e.base+t.heights.wall-.03,o=l=>{let c=l.r%180===0;return[l.x-(c?l.w:l.d)/2,l.z-(c?l.d:l.w)/2,l.x+(c?l.w:l.d)/2,l.z+(c?l.d:l.w)/2]};for(let l of e.openings||[]){let c=(l.a+l.b)/2,u=l.b-l.a;for(let h of[-1,1]){let f=Tp(e,l.o,l.at,c,h),d=e.rooms[f];if(!d)continue;let x=l.o==="h"?h>0?180:0:h>0?90:270,_=()=>i.in(n(f)).at(l.o==="h"?c:l.at+h*Ke,0,-(l.o==="h"?l.at+h*Ke:c),x);if(l.kind==="window"){if(!Pr.has(d.type)||(_(),i.add("stone","#e6ddcf",nt(u+.5,.1,.42,.025),0,e.base+((a=l.sill)!=null?a:3)+.02,.05),!o1.has(d.type)))continue;let m=l.o==="h"?[l.a,Math.min(l.at,l.at+h*1.7),l.b,Math.max(l.at,l.at+h*1.7)]:[Math.min(l.at,l.at+h*1.7),l.a,Math.max(l.at,l.at+h*1.7),l.b],p=e.items.some(C=>C.room===f&&C.k!=="rug"&&(()=>{let L=o(C);return L[0]<m[2]-.1&&L[2]>m[0]+.1&&L[1]<m[3]-.1&&L[3]>m[1]+.1})()),v=p&&e.items.some(C=>C.room===f&&C.k==="bed"&&(()=>{let L=o(C);return L[0]<m[2]&&L[2]>m[0]&&L[1]<m[3]&&L[3]>m[1]})()),M=v?e.base+3.72:p?e.base+2.55:s+.04,y=r-.35,S=l.o==="h"?[l.a-d.x,d.x+d.w-l.b]:[l.a-d.z,d.z+d.d-l.b],w=Math.min(.9,Math.max(.05,Math.min(...S)-Ke-.08)),g=u+2*w;i.add("metal","#6a553a",ge([-g/2-.08,y+.06,.56],[g/2+.08,y+.06,.56],.045));let b=(C,L,I,N,F,B,V,H)=>i.add(B,V,vi((G,j)=>{let lt=y+((B==="drape"&&v?e.base+2.75:M)-y)*j,Tt=.75+.35*j,Y=G*I*Math.PI*2;return[C+(L-C)*(G+.012*Math.sin(Y*.5+H))+.05*j*Math.sin(H+G*3),lt+.015*Math.cos(Y)*j,F+N*Tt*(Math.sin(Y)+.28*Math.sin(Y*.47+H+j*1.1))]},I*7,7,(L-C)*2.2,y-M)),E=Math.min(1.15,g*.2);b(-g/2,-g/2+E,5,.1,.56,"drape","#b79f80",1+c),b(g/2-E,g/2,5,.1,.56,"drape","#b79f80",4+c);let A=["living","bedroom","master_bedroom"].includes(d.type),T=(g-2*E)*(A?.41:.26);b(-g/2+E*.8,-g/2+E+T,A?9:6,.045,.41,"sheer","#fffaf0",2+c),b(g/2-E-T,g/2-E*.8,A?9:6,.045,.41,"sheer","#fffaf0",7+c)}else if(l.kind==="door"&&!l.main&&u<4.6){let m=Tp(e,l.o,l.at,c,-h),p=e.rooms[m],v=!p||(d.type==="passage"?0:d.w*d.d<34?1:2)>(p.type==="passage"?0:p.w*p.d<34?1:2)||d.type!=="passage"&&p.type!=="passage"&&h>0;_();for(let E of[-1,1])i.add("wood","#8a6244",nt(.3,7.25,.09,.025),E*(u/2+.12),e.base+3.62,.03);i.add("wood","#8a6244",nt(u+.54,.3,.09,.025),0,e.base+7.15,.03);let M=E=>E&&["bedroom","master_bedroom","bathroom","toilet","store","study","pooja","dress","utility"].includes(E.type);if(!(M(d)||M(p))||(M(d)!==M(p)?!M(d):!v)||d.w*d.d<42)continue;let[y,S]=l.o==="h"?[l.a-d.x,d.x+d.w-l.b]:[l.a-d.z,d.z+d.d-l.b],w=l.o==="h"?h<=0:!(h>0),g=y<S===w?-1:1,b=u-.1;{let E=x*Math.PI/180,A=l.o==="h"?c:l.at+h*Ke,T=-(l.o==="h"?l.at+h*Ke:c),C=g*(u/2-.06),L=(I,N)=>[A+I*Math.cos(E)+N*Math.sin(E),-(T-I*Math.sin(E)+N*Math.cos(E))];(e.leaves=e.leaves||[]).push([...L(C,0),...L(C,b)])}i.at2(g*(u/2-.06),e.base,.02,()=>{i.add("wood","#8f6446",nt(.13,6.86,b,.02),0,3.48,b/2);for(let E of[-1,1]){for(let[A,T]of[[1.7,2.4],[5,3]])i.add("wood","#83593c",nt(.02,T,b-.9,.008),E*.068,A,b/2);i.add("metal","#b08a4c",ge([E*.12,3.35,b-.22],[E*.12,3.35,b-.62],.03)),i.add("metal","#b08a4c",Ot([[0,0],[.09,0],[.09,.04],[0,.04]],16),E*.07,3.35,b-.22,0,0,E*-90)}})}}}e.rooms.forEach((l,c)=>{if(!Pr.has(l.type))return;let u=l.x+l.w/2,h=l.z+l.d/2,f=e.items.filter(_=>_.room===c);if(i.in(n(c)).at(u,0,-h),Rp(l)){let _=r-Ap+.03,m=l.w/2-Ke,p=l.d/2-Ke,v=m-Fo/2,M=p-Fo/2,y=Math.max(2,Math.round(2*v/3.6)+1),S=Math.max(2,Math.round(2*M/3.6)+1),w=[];for(let T=0;T<y;T++)w.push([-v+2*v*T/(y-1),-M],[-v+2*v*T/(y-1),M]);for(let T=1;T<S-1;T++)w.push([-v,-M+2*M*T/(S-1)],[v,-M+2*M*T/(S-1)]);for(let[T,C]of w)i.add("dark","#2b2622",Ot([[.11,.03],[.17,.03],[.17,0],[.145,-.012],[.11,.015]],16),T,_-.02,C),i.add("glow","#ffe3b8",Ot([[.115,0],[0,5e-4]],14),T,_-.014,C,180);let g=m-Fo,b=p-Fo,E=r-.012,A=Math.min(2.6,Math.min(g,b)*.8);for(let T of[-1,1])mu(i,[-g,E,T*b],[g,E,T*b],[g-A,E,T*(b-A)],[-g+A,E,T*(b-A)],1),mu(i,[T*g,E,-b],[T*g,E,b],[T*(g-A),E,b-A],[T*(g-A),E,-b+A],1),i.add("glow","#ffcf94",nt(2*g,.05,.05,.01),0,r-.09,T*(b+.01)),i.add("glow","#ffcf94",nt(.05,.05,2*b,.01),T*(g+.01),r-.09,0)}else{let _=l.w>11?3:l.w>5.4?2:1,m=l.d>11?3:l.d>5.4?2:1;for(let p=0;p<_;p++)for(let v=0;v<m;v++){if(_===3&&m===3&&p===1&&v===1)continue;let M=((p+.5)/_-.5)*l.w*.92,y=((v+.5)/m-.5)*l.d*.92;i.add("dark","#2b2622",Ot([[.13,.03],[.2,.03],[.2,0],[.17,-.015],[.13,.02]],20),M,r-.02,y),i.add("glow","#ffe3b8",Ot([[.135,0],[0,5e-4]],16),M,r-.012,y,180)}}if(["living","bedroom","master_bedroom","study"].includes(l.type)&&Math.min(l.w,l.d)>7){let _=r;i.add("dark","#2a2421",Ot([[0,-.3],[.2,-.26],[.26,-.06],[.26,0]],22),0,_,0),i.add("dark","#2a2421",ge([0,_,0],[0,_-1.05,0],.04)),i.add("dark","#2a2421",Ot([[0,-1.42],[.26,-1.38],[.38,-1.22],[.34,-1.04],[.12,-.94],[0,-.92]],26),0,_,0),e.fans.push({room:c,x:u,y:_-1.2,z:-h})}let x=f.find(_=>_.k==="table");if(x){let _=x.w>5?3:1,m=x.r%180===0;i.at(x.x,0,-x.z);for(let p=0;p<_;p++){let v=(p-(_-1)/2)*1.6,M=m?v:0,y=m?0:v,S=e.base+5.5;i.add("dark","#211d1a",ge([M,S+.5,y],[M,r,y],.012,.012,5)),i.add("metal","#a47c42",Ot([[.5,0],[.42,.24],[.2,.44],[.05,.56],[0,.57]],28),M,S,y),i.add("shade","#fff0d2",Ot([[0,.1],[.1,.12],[.14,.22],[.08,.34]],16),M,S-.05,y)}}c1(i,e,l,c,f,r,o);for(let _ of f){if(_.k!=="sofa"&&_.k!=="bed"&&_.k!=="console")continue;let m=o(_),p={0:["h",l.z+l.d],180:["h",l.z],90:["v",l.x],270:["v",l.x+l.w]}[_.r],v=p[0]==="h"?_.x:_.z,M=_.w/2,y=(e.openings||[]).some(T=>T.o===p[0]&&ks(T.at,p[1])&&T.b>v-M&&T.a<v+M),S=p[0]==="h"?Math.min(Math.abs(m[1]-p[1]),Math.abs(m[3]-p[1])):Math.min(Math.abs(m[0]-p[1]),Math.abs(m[2]-p[1]));if(y||S>1)continue;let w=Math.min(4.2,_.w*.66),g=_.k==="console"?2.4:w*.6,b=_.r===0||_.r===270?-1:1,E=e.base+(_.k==="bed"?5.6:5.35);i.at(p[0]==="h"?_.x:p[1]+b*Ke,E,-(p[0]==="h"?p[1]+b*Ke:_.z),_.r);let A=vi((T,C)=>[(T-.5)*(w-.16),(C-.5)*(g-.16),.125],1,1);A.uv=[0,0,1,0,0,1,1,1].map((T,C)=>C%2?T:T*.5+c%2*.5),i.add("dark","#5a3c26",nt(w,g,.1,.015),0,0,.05),i.addRaw("art","#ffffff",A)}})}function Lp(i){for(let t=0;t<4;t++){let e=t*Math.PI/2;i.add("wood","#4d3021",gn(nt(1.85,.03,.44,.012,1,4),(n,s,r)=>[n,s-.12*(r/.22)*.5+.05*(n/.92)**2,r*(.8+.25*(n/.92))+.03*(n/.92)**2]),Math.cos(e)*1.24,0,-Math.sin(e)*1.24,0,e*57.2958)}}function c1(i,t,e,n,s,r,o){let a=(t.runs||[]).filter(_=>_.room===n),l=t.base+.03,c=(_,m)=>{let p=_.o==="h"?_.sg>0?180:0:_.sg>0?90:270;i.at(_.o==="h"?m:_.at,0,-(_.o==="h"?_.at:m),p)},u=_=>{let m=_.r%180===0?"h":"v",p=_.r===180||_.r===90?1:-1,v=m==="h"?_.x:_.z;return a.find(M=>M.o===m&&M.sg===p&&M.a<v&&M.b>v&&Math.abs((m==="h"?p>0?o(_)[1]:o(_)[3]:p>0?o(_)[0]:o(_)[2])-M.at)<.9)},h=new Set,f=s.find(_=>_.k==="bed"),d=s.find(_=>_.k==="tvunit"),x=s.find(_=>_.k==="sofa");if(d){let _=u(d);_&&h.add(_)}if(f){let _=u(f);if(_){h.add(_);let m=f.r%180===0?f.x:f.z,p=Math.min(f.w/2+2.2,m-_.a-.02,_.b-m-.02),v=p*2,M=4.45;if(p>f.w/2-.2){c(_,m);let y=Math.max(3,Math.round(v/1.35)),S=v/y;for(let g=0;g<y;g++)i.add("wood",["#86603f","#805a3b","#8a6443"][g%3],nt(S-.035,M,.06,.012),-v/2+S*(g+.5),l+M/2,.035);for(let g=1;g<y;g++)i.add("metal","#b9935a",nt(.022,M,.03,.005),-v/2+S*g,l+M/2,.025);i.add("wood","#6f4d33",nt(v+.04,.07,.13,.015),0,l+M+.03,.065);let w=l+M+.07;mu(i,[-v/2,w,.012],[v/2,w,.012],[v/2+.25,w+2.5,.012],[-v/2-.25,w+2.5,.012],.85)}}}if(e.type==="living"||e.type==="dining")for(let _ of a){if(h.has(_)||_.b-_.a<2.6||s.some(M=>M.h>5&&u(M)===_))continue;let m=_.b-_.a-.7,p=Math.max(1,Math.round(m/3.4)),v=(m-(p-1)*.42)/p;c(_,(_.a+_.b)/2);for(let M=0;M<p;M++)for(let[y,S]of[[.62,2.5],[2.92,8.35]]){let w=-m/2+v/2+M*(v+.42),g="#f3ede1",b=.085;for(let E of[-1,1])i.add("matt",g,nt(b,S-y,.05,.02),w+E*(v/2-b/2),l+(y+S)/2,.02),i.add("matt",g,nt(v-b,b,.05,.02),w,l+(E<0?y+b/2:S-b/2),.02)}}if(["living","bedroom","master_bedroom","study"].includes(e.type)){let _=a.filter(m=>!h.has(m)&&m.b-m.a>3.6&&!(x&&u(x)===m)).sort((m,p)=>p.b-p.a-(m.b-m.a))[0];if(_){c(_,(_.a+_.b)/2);let m=l+7.95;i.add("gloss","#f3f2ee",gn(nt(3.05,.92,.72,.12,3,2),(p,v,M)=>[p,v,M+(v<0&&M>0?v*.35:0)]),0,m,.38),i.add("dark","#3b3c3d",nt(2.7,.03,.3,.01),0,m-.42,.42,14),i.add("metal","#c9ccce",nt(.34,.05,.02,.004),1.15,m-.02,.745)}}for(let _ of t.openings||[]){if(_.kind!=="door")continue;let m=a.find(v=>v.o===_.o&&Math.abs(v.at-_.at)<.8&&(v.a>_.b-.3&&v.a<_.b+.4&&v.b-v.a>1.2||v.b<_.a+.3&&v.b>_.a-.4&&v.b-v.a>1.2));if(!m)continue;let p=m.a>_.b-.3?Math.max(m.a,_.b)+.72:Math.min(m.b,_.a)-.72;if(!(p<m.a+.2||p>m.b-.2)){c(m,p),i.add("gloss","#f7f6f2",nt(.52,.3,.04,.02,2),0,l+4.1,.02);for(let v of[-.15,0,.15])i.add("gloss","#ffffff",nt(.1,.17,.03,.01),v,l+4.1,.045,-7)}}}function Dp(i,{originY:t=0,colors:e=!1,caps:n=!1,place:s=null}={}){let r=i.length,o=new Float32Array(r*24*3),a=new Float32Array(r*24*3),l=new Float32Array(r*24*2),c=e?new Float32Array(r*24*3):null,u=new Uint32Array(r*36),h=n?[]:null,f=new yt,d=s?new Float32Array(r*24*2).fill(.5):null,x=0,_=0;for(let p of i){let v=p[0],M=p[3],y=p[1]-t,S=p[4]-t,w=-p[5],g=-p[2];e&&f.set(String(p[6]).slice(2)).convertSRGBToLinear();let b=[[[1,0,0],[[M,y,g],[M,y,w],[M,S,w],[M,S,g]],"zy"],[[-1,0,0],[[v,y,w],[v,y,g],[v,S,g],[v,S,w]],"zy"],[[0,1,0],[[v,S,g],[M,S,g],[M,S,w],[v,S,w]],"xz"],[[0,-1,0],[[v,y,w],[M,y,w],[M,y,g],[v,y,g]],"xz"],[[0,0,1],[[v,y,g],[M,y,g],[M,S,g],[v,S,g]],"xy"],[[0,0,-1],[[M,y,w],[v,y,w],[v,S,w],[M,S,w]],"xy"]],E=s?s.get(p):null;b.forEach(([A,T,C],L)=>{let I=E&&E[L];for(let F of T){o.set(F,x*3),a.set(A,x*3);let B=C==="zy"?F[2]:F[0],V=C==="xz"?F[2]:F[1]+t;if(l[x*2]=B,l[x*2+1]=V,e&&c.set([f.r,f.g,f.b],x*3),I){let H=C==="zy"?(F[2]-w)/(g-w):(F[0]-v)/(M-v),G=C==="xz"?(F[2]-w)/(g-w):(F[1]-y)/(S-y);d[x*2]=I.x+.5+H*(I.nu-1),d[x*2+1]=I.y+.5+G*(I.nv-1)}x++}let N=x-4;h&&A[1]===1?h.push(N,N+1,N+2,N,N+2,N+3):(u.set([N,N+1,N+2,N,N+2,N+3],_),_+=6)})}let m=new ce;return m.setAttribute("position",new Oe(o,3)),m.setAttribute("normal",new Oe(a,3)),m.setAttribute("uv",new Oe(l,2)),e&&m.setAttribute("color",new Oe(c,3)),d&&m.setAttribute("aLm",new Oe(d,2)),h&&(u.set(h,_),m.addGroup(0,_,0),m.addGroup(_,h.length,1)),m.setIndex(new Oe(u,1)),m.computeBoundingSphere(),m}var h1=new In({colorWrite:!1,depthWrite:!1,shadowSide:me});function u1(i,t,{originY:e=0,shadows:n=!0,name:s="",place:r=null}={}){let o=new Ce;o.name=s,o.position.y=e;let a=new Map;for(let l of i){let c=String(l[6]).startsWith("f:")?"furniture":l[6];a.has(c)||a.set(c,[]),a.get(c).push(l)}for(let[l,c]of a){let u=r&&r.get(c[0]),h=t[l]||t.int,f=u?Rr(h,"map"):h,d=l==="ext"?t.capExt:l==="int"||l==="rail"?t.capInt:null,x=new Qt(Dp(c,{originY:e,colors:l==="furniture",caps:!!d,place:u?r:null}),d?[f,d]:f),_=l==="glass"||l==="glassrail"||l==="skirt";if(x.castShadow=n&&!_,x.receiveShadow=n&&!l.startsWith("glass"),x.userData.material=l,o.add(x),l==="slab"&&n){let m=c.filter(p=>p[4]-p[1]>.4).map(p=>[p[0],p[4]-.32,p[2],p[3],p[4]-.3,p[5],"slab"]);if(m.length){let p=new Qt(Dp(m,{originY:e}),h1);p.castShadow=!0,p.userData.material="sheet",o.add(p)}}}return o}function f1(i){let t=i.map(([l,c,u])=>new U(l,c,-u)),e=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],n=[],s=[],r=[],o=t.reduce((l,c)=>l.add(c),new U).multiplyScalar(1/8);for(let l of e){let[c,u,h,f]=l.map(x=>t[x]),d=new U().subVectors(u,c).cross(new U().subVectors(f,c)).normalize();d.dot(new U().subVectors(c,o))<0&&([u,f]=[f,u],d.negate());for(let x of[c,u,h,c,h,f])n.push(x.x,x.y,x.z),s.push(d.x,d.y,d.z),r.push(x.x+x.z,x.y)}let a=new ce;return a.setAttribute("position",new Ft(n,3)),a.setAttribute("normal",new Ft(s,3)),a.setAttribute("uv",new Ft(r,2)),a}function d1(i,t){let e=new Map;for(let u of i)e.has(u.m)||e.set(u.m,[]),e.get(u.m).push(u);let n=[],s=new U,r=new U,o=new U,a=new U,l=new U,c=new U;for(let[u,h]of e){let f=[],d=[],x=[];for(let p of h){let v=p.p.map(([M,y,S])=>new U(M,y,-S));for(let M=0;M+2<v.length;M+=3)if(s.copy(v[M]),r.copy(v[M+1]),o.copy(v[M+2]),a.subVectors(r,s).cross(l.subVectors(o,s)),!(a.lengthSq()<1e-10)){a.normalize(),p.u?l.set(p.u[0],p.u[1],-p.u[2]):l.subVectors(r,s),l.addScaledVector(a,-l.dot(a)).normalize(),c.crossVectors(a,l);for(let y of[s,r,o])f.push(y.x,y.y,y.z),d.push(a.x,a.y,a.z),x.push(y.dot(l),y.dot(c))}}if(!f.length)continue;let _=new ce;_.setAttribute("position",new Ft(f,3)),_.setAttribute("normal",new Ft(d,3)),_.setAttribute("uv",new Ft(x,2)),_.computeBoundingSphere();let m=new Qt(_,t[u+":2"]||t[u]||t.int);m.castShadow=m.receiveShadow=!0,m.userData.material=u,n.push(m)}return n}function oc(i,t){let e=new Ce;for(let n of d1(i.filter(s=>s.t==="tri"),t))e.add(n);for(let n of i){let s;n.t==="dome"?(s=new Qt(new ts(n.r,20,10,0,Math.PI*2,0,Math.PI/2),t[n.m]||t.int),s.position.set(n.x,n.y,-n.z)):n.t==="hex"?s=new Qt(f1(n.p),t[n.m]||t.int):n.t==="cyl"?(s=new Qt(new uo(n.r,n.r,n.y1-n.y0,20),t[n.m]),s.position.set(n.x,(n.y0+n.y1)/2,-n.z)):n.t==="sph"&&(s=new Qt(new po(n.r,1),t[n.m]),s.position.set(n.x,n.y,-n.z),s.scale.y=.85),s&&(s.castShadow=s.receiveShadow=!0,e.add(s))}return e}function Np(i,t,{place:e=null,points:n=null}={}){let s=(h,f)=>u1(h,t,{...f,place:e}),r=new Ce,o=new Ce,a=s(i.site.boxes,{name:"site"});for(let h of a.children)h.userData.material==="road"&&(h.material=t.road);o.add(a),o.add(oc(i.site.shapes.filter(h=>h.m!=="trunk"&&h.m!=="leaf"),t)),r.add(o);let l=i.floors.map(h=>{let f=new Ce;f.name=`floor-${h.index}`;let d=new Ce;f.add(d),h.slab.length&&d.add(s(h.slab,{name:"slab"})),d.add(s(h.floors,{name:"floors",shadows:!0}));let x=s([...h.walls.inside,...h.detail,...h.stairs],{name:"interior"}),_={coping:t.handrail,frame:t.lining};for(let y of x.children){let S=_[y.userData.material];S&&(y.material=e?Rr(S,"map"):S)}let m=s(h.ceil||[],{name:"ceilings"});d.add(m),d.add(x);let p;if(h.items&&n){p=new Ce,p.name="furniture";let y=g=>n.room(h,g),S=new ri,w=new ri;Ep(S,h,y),Ip(w,i,h,y);for(let[g,b]of[[S,!1],[w,!0]])for(let{slot:E,geometry:A,ranges:T,rooms:C}of g.meshes(!0,!0)){let L=E==="cove"?t.f.cove:Rr(t.f[E]||t.f.matt,"point"),I=(F,B)=>{let V=new Qt(F,L);return V.name=E,V.castShadow=!["glass","pane","glow","shade","sheer","cove"].includes(E),V.receiveShadow=!["glow","screen","mirror","cove"].includes(E),V.userData.hang=b,V.userData.room=B,E==="cove"&&(V.renderOrder=2),p.add(V),V},N=I(A,null);E!=="cove"&&n.add(N,T);for(let F of C)I(F.geometry,h.rooms.indexOf(F.room.r)).visible=!1}h.fans.forEach((g,b)=>{let E=new ri;E.in(y(g.room)).at(0,0,0),Lp(E);let{geometry:A,ranges:T}=E.meshes()[0],C=new Qt(A,Rr(t.f.wood,"point"));C.position.set(g.x,g.y,g.z),C.rotation.y=b*1.3,C.receiveShadow=!0,Object.assign(C.userData,{hang:!0,fan:!0,room:g.room}),n.add(C,T.map(L=>({...L,off:[g.x,g.y,g.z]}))),p.add(C)})}else p=s(h.furniture,{name:"furniture"});if(d.add(p),h.shapes&&h.shapes.length){let y=oc(h.shapes,t);if(n)for(let S of y.children){if(!S.isMesh||S.position.lengthSq()>1e-6)continue;let w=S.geometry;w.computeBoundingBox();let g=w.boundingBox.getCenter(new U),b=h.rooms.findIndex(A=>g.x>A.x&&g.x<A.x+A.w&&-g.z>A.z&&-g.z<A.z+A.d);if(b<0)continue;let E=w.attributes.position.count;w.setAttribute("aDay",new Ft(new Float32Array(E*3).fill(.5),3)),w.setAttribute("aLamp",new Ft(new Float32Array(E*3),3)),S.material=Rr(S.material,"point"),n.add(S,[{start:0,count:E,room:n.room(h,b)}])}d.add(y)}let v={};for(let y of["front","back","left","right"]){v[y]=s(h.walls[y],{originY:h.base,name:`facade-${y}`});let S=h.facadeShapes&&h.facadeShapes[y];if(S&&S.length){let w=oc(S,t);w.position.y=-h.base,v[y].add(w)}d.add(v[y])}let M=h.rooms.map(y=>{let S=new Qt(new Mn(y.w,y.d),new In({visible:!1}));return S.rotation.x=-Math.PI/2,S.position.set(y.x+y.w/2,h.base+.05,-(y.z+y.d/2)),S.userData.room={...y,floor:h.index},d.add(S),S});return r.add(f),{F:h,group:f,content:d,facades:v,interior:x,furniture:p,ceil:m,pick:M}}),c=new Ce,u=h=>(h[6]==="slab"||h[6]==="sheet")&&h[1]<i.roof.base+1;return c.add(s(i.roof.boxes.filter(u),{name:"deck"}),s(i.roof.boxes.filter(h=>!u(h)),{name:"roof"})),c.add(oc(i.roof.shapes,t)),r.add(c),{root:r,site:o,floors:l,roof:c}}var Up={front:new U(0,0,1),back:new U(0,0,-1),left:new U(-1,0,0),right:new U(1,0,0)};function ac(i,t,e){let n=i.frame,s=n.alongZ?t-n.x0:e-n.z0,r=n.alongZ?e-n.z0:t-n.x0;return{u:n.flipU?n.A-s:s,v:n.flipV?n.L-r:r}}function xu(i,t,e){let n=i.frame,s=n.flipU?n.A-t:t,r=n.flipV?n.L-e:e;return n.alongZ?[n.x0+s,n.z0+r]:[n.x0+r,n.z0+s]}var Fp=(i,t)=>t>=0&&t<=i.w,gu=(i,t)=>t>=i.w+i.gap&&t<=i.frame.A;function lc(i,t,e){let n=i.frame.L,s=i.frame.A,r=n-i.Ld;return t<-.01||t>s+.01||e>n+.01?null:e>=r?"LND":Fp(i,t)&&e>=i.arr0?"F1":gu(i,t)&&e>=i.va?"F2":null}function Oo(i,t,e){let n=i.base+i.n1*i.r,s=i.frame.L-i.Ld;return t==="LND"?n:t==="F1"?i.base+Math.min(1,Math.max(0,(e-i.arr0)/(s-i.arr0)))*(n-i.base):t==="F2"?n+Math.min(1,Math.max(0,(s-e)/(s-i.va)))*(i.base+i.H-n):i.base}function cc(i,t,e,n){let s=ac(i,e[0],e[1]),r=ac(i,n[0],n[1]),o=t==="stair"?lc(i,s.u,s.v):null,a=lc(i,r.u,r.v);return t==="below"?a==="F1"&&s.v<i.arr0+.3&&s.u<=i.w+i.gap?{level:"stair",y:Oo(i,"F1",r.v)}:null:t==="above"?a==="F2"&&s.v<i.va+.3&&gu(i,s.u)?{level:"stair",y:Oo(i,"F2",r.v)}:null:a&&(a===o||a==="LND"||o==="LND")?{level:"stair",y:Oo(i,a,r.v)}:o==="F1"&&Fp(i,r.u)&&r.v<i.arr0?{level:"below",y:i.base}:o==="F2"&&gu(i,r.u)&&r.v<i.va?{level:"above",y:i.base+i.H}:{blocked:!0}}function Op(i,t=!0){let e=i.frame.A,n=i.frame.L,s=n-i.Ld,r=i.w/2,o=(i.w+i.gap+e)/2,a=[[r,Math.max(.2,i.arr0*.4)],[r,i.arr0+.05],[r,s-.1],[r,s+i.Ld*.45],[(r+o)/2,s+i.Ld*.6],[o,s+i.Ld*.45],[o,s-.1],[o,i.va-.05],[o,Math.max(.2,i.va*.45)]];return i.exit==="side"?a.push([e+1.6,Math.max(.2,i.va*.45)]):i.exit==="front"&&a.push([o,-1.6]),t?a:a.slice().reverse()}function uc(i,t,e,n,s=1/0){let r=2/Math.max(1e-4,e),o=r*n,a=1/(1+o+.48*o*o+.235*o*o*o),l=s*e,c=Math.max(-l,Math.min(l,i.at-t)),u=i.at-c,h=(i.v+r*c)*n;i.v=(i.v-r*h)*a;let f=u+(c+h)*a;return t-i.at>0==f>t&&(f=t,i.v=0),i.at=f,f}var _u=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},p1=.2,Xn=(i,t,e)=>t<0||e<0||t>=i.nx||e>=i.nz||i.rows[e][t]!=="0";function Bo(i,t,e){return!!i&&!Xn(i,Math.floor(t/i.cell),Math.floor(e/i.cell))}var Bp=new WeakMap;function zo(i,t,e){let n=Bp.get(i);if(!n){n=new Int32Array(i.nx*i.nz);let o=0,a=0,l=0;for(let c=0;c<n.length;c++){if(n[c]||Xn(i,c%i.nx,Math.floor(c/i.nx)))continue;let u=[c];n[c]=++o;for(let h=0;h<u.length;h++){let f=u[h]%i.nx,d=Math.floor(u[h]/i.nx);for(let[x,_]of[[1,0],[-1,0],[0,1],[0,-1]])if(!Xn(i,f+x,d+_)){let m=(d+_)*i.nx+f+x;n[m]||(n[m]=o,u.push(m))}}u.length>l&&(l=u.length,a=o)}n.main=a,Bp.set(i,n)}let s=Math.floor(t/i.cell),r=Math.floor(e/i.cell);return!Xn(i,s,r)&&n[r*i.nx+s]===n.main}function m1(i,t,e,n){let s=i.cell;for(let r=0;r<4;r++){let o=1e-4,a=0,l=0,c=Math.floor((t-n)/s),u=Math.floor((t+n)/s),h=Math.floor((e-n)/s),f=Math.floor((e+n)/s);for(let d=h;d<=f;d++)for(let x=c;x<=u;x++){if(!Xn(i,x,d))continue;let _=Math.max(x*s,Math.min((x+1)*s,t)),m=Math.max(d*s,Math.min((d+1)*s,e)),p=t-_,v=e-m,M=Math.hypot(p,v);if(!(M>=n))if(M>1e-6)n-M>o&&(o=n-M,a=p/M*o,l=v/M*o);else return null}if(o<=1e-4)return[t,e];t+=a,e+=l}return Bo(i,t,e)?[t,e]:null}function Vp(i,t,e,n,s){let r=Math.hypot(n,s);if(r<1e-7)return[t,e];if(!Bo(i,t,e)){let d=null;for(let x=.05;x<2.5&&!d;x+=.05)for(let _=0;_<16&&!d;_++){let m=[t+Math.cos(_*.3927)*x,e+Math.sin(_*.3927)*x];Bo(i,m[0],m[1])&&(d=m)}if(!d)return[t,e];[t,e]=d}let o=(d,x,_,m,p)=>{let v=Math.max(1,Math.ceil(p/.12)),M=p/v,y=[d,x];for(let S=0;S<v;S++){let w=m1(i,y[0]+_*M,y[1]+m*M,p1);if(!w)break;y=w}return y},a=n/r,l=s/r,c=o(t,e,a,l,r),u=(c[0]-t)*a+(c[1]-e)*l;if(u>r*.4)return c;let h=c,f=Math.max(0,u);for(let d of[.35,-.35,.75,-.75,1.15,-1.15]){let x=Math.cos(d),_=Math.sin(d),m=a*x-l*_,p=a*_+l*x,v=o(t,e,m,p,1.1),M=o(v[0],v[1],a,l,.9);if((M[0]-t)*a+(M[1]-e)*l<.95)continue;let S=o(t,e,m,p,r*.75),w=(S[0]-t)*a+(S[1]-e)*l;w>f+r*.05&&(h=S,f=w)}return h}var zp=new WeakMap;function g1(i){let t=zp.get(i);if(t)return t;t=new Float32Array(i.nx*i.nz).fill(0);let e=i.cell,n=Math.ceil(3/e);for(let s=0;s<i.nz;s++)for(let r=0;r<i.nx;r++){if(Xn(i,r,s))continue;let o=3;for(let a=-n;a<=n;a++)for(let l=-n;l<=n;l++)if(Xn(i,r+l,s+a)){let c=Math.max(0,Math.abs(l)-.5)*e,u=Math.max(0,Math.abs(a)-.5)*e,h=Math.hypot(c,u);h<o&&(o=h)}t[s*i.nx+r]=o}return zp.set(i,t),t}function fc(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.03));for(let r=1;r<s;r++){let o=r/s;if(!Bo(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return!1}return!0}function Gp(i,t,e){if(!i)return null;let n=i.cell,s=i.nx,r=i.nz,o=E=>[Math.floor(E[0]/n),Math.floor(E[1]/n)],[a,l]=o(t),[c,u]=o(e);if(Xn(i,a,l)||Xn(i,c,u))return null;let h=g1(i),f=s*r,d=new Float32Array(f).fill(1/0),x=new Int32Array(f).fill(-1),_=l*s+a,m=u*s+c,p=[],v=[],M=(E,A)=>{let T=p.length;for(p.push(E),v.push(A);T;){let C=T-1>>1;if(v[C]<=A)break;p[T]=p[C],v[T]=v[C],T=C}p[T]=E,v[T]=A},y=()=>{let E=p[0],A=p.pop(),T=v.pop();if(p.length){let C=0;for(;;){let L=2*C+1;if(L>=p.length||(L+1<p.length&&v[L+1]<v[L]&&L++,v[L]>=T))break;p[C]=p[L],v[C]=v[L],C=L}p[C]=A,v[C]=T}return E};d[_]=0,M(_,0);let S=new Uint8Array(f);for(;p.length;){let E=y();if(S[E])continue;if(S[E]=1,E===m)break;let A=E%s,T=(E-A)/s;for(let C=-1;C<=1;C++)for(let L=-1;L<=1;L++){if(!L&&!C||Xn(i,A+L,T+C)||L&&C&&(Xn(i,A+L,T)||Xn(i,A,T+C)))continue;let I=(T+C)*s+A+L,N=d[E]+(L&&C?1.4142:1)*(1+.55*Math.max(0,1.1-h[I]));N<d[I]-1e-5&&(d[I]=N,x[I]=E,M(I,N+Math.hypot(A+L-c,T+C-u)))}}if(!S[m])return null;let w=[];for(let E=m;E!==-1;E=x[E])w.push([(E%s+.5)*n,(Math.floor(E/s)+.5)*n]);w.reverse(),w[0]=t.slice(),w[w.length-1]=e.slice(),w.length===1&&w.push(e.slice());let g=(E,A)=>{let T=Math.hypot(A[0]-E[0],A[1]-E[1]),C=Math.ceil(T/.4),L=3;for(let I=1;I<C;I++){let N=I/C;L=Math.min(L,h[Math.floor((E[1]+(A[1]-E[1])*N)/n)*s+Math.floor((E[0]+(A[0]-E[0])*N)/n)])}return L},b=[w[0]];for(let E=0;E<w.length-1;){let A=w.length-1;for(;A>E+1&&!fc(i,w[E],w[A]);)A--;if(A>E+3&&A<w.length-1&&g(w[E],w[A])<.3){let T=A-1;for(;T>E+1&&g(w[E],w[T])<.3;)T--;T>E+1&&(A=T)}b.push(w[A]),E=A}return b}function vu(i,t,e=1.8){if(!t||t.length<3)return t;let n=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],l=Math.hypot(r[0]-o[0],r[1]-o[1]),c=Math.hypot(a[0]-o[0],a[1]-o[1]),u=Math.min(e,l*.48,c*.48),h=!1;for(;u>.2&&!h;u*=.55){let f=[o[0]+(r[0]-o[0])/l*u,o[1]+(r[1]-o[1])/l*u],d=[o[0]+(a[0]-o[0])/c*u,o[1]+(a[1]-o[1])/c*u],x=[];for(let _=0;_<=8;_++){let m=_/8,p=1-m;x.push([p*p*f[0]+2*p*m*o[0]+m*m*d[0],p*p*f[1]+2*p*m*o[1]+m*m*d[1]])}(!i||x.every(([_,m])=>Bo(i,_,m))&&x.every((_,m)=>!m||fc(i,x[m-1],_)))&&(n.push(...x),h=!0)}h||n.push(o)}return n.push(t[t.length-1]),n}var kp=new WeakMap;function Wp(i){let t=kp.get(i);if(t)return t;let e=.25,n=1,s=Math.max(...i.rooms.map(f=>f.x+f.w))+2*n,r=Math.max(...i.rooms.map(f=>f.z+f.d))+2*n,o=Math.ceil(s/e),a=Math.ceil(r/e),l=new Uint8Array(o*a),c=i.base+3.6,u=i.base+6.4,h=i.walls||{};for(let f of[...h.inside||[],...h.front||[],...h.back||[],...h.left||[],...h.right||[],...i.detail||[]])if(!(String(f[6]).startsWith("glass")||f[1]>c||f[4]<u))for(let d=Math.max(0,Math.ceil((f[2]+n)/e-.5));d<=Math.min(a-1,Math.floor((f[5]+n)/e-.5));d++)for(let x=Math.max(0,Math.ceil((f[0]+n)/e-.5));x<=Math.min(o-1,Math.floor((f[3]+n)/e-.5));x++)l[d*o+x]=1;return t={c:e,pad:n,nx:o,nz:a,a:l},kp.set(i,t),t}var Xp=(i,t,e)=>{let n=Math.floor((t+i.pad)/i.c),s=Math.floor((e+i.pad)/i.c);return n>=0&&s>=0&&n<i.nx&&s<i.nz&&i.a[s*i.nx+n]===1},Hp=(i,t,e)=>i.rooms.findIndex(n=>t>n.x&&t<n.x+n.w&&e>n.z&&e<n.z+n.d);function yu(i,t,e,n=240){let s=Wp(i),r=new Set,o=Hp(i,t,e);o>=0&&r.add(o);let a=Math.hypot(s.nx,s.nz)*s.c;for(let l=0;l<n;l++){let c=l/n*Math.PI*2,u=Math.cos(c),h=Math.sin(c),f=o;for(let d=.2;d<a;d+=.2){let x=t+u*d,_=e+h*d;if(x<-1||_<-1||x>s.nx*s.c||_>s.nz*s.c||Xp(s,x,_))break;let m=i.rooms[f];m&&x>m.x&&x<m.x+m.w&&_>m.z&&_<m.z+m.d||(f=Hp(i,x,_),f>=0&&r.add(f))}}return r}function qp(i,t,e,n,s,r,o,a=70){let l=Wp(i),c=i.walk,u=e-i.base,h=t,f=n;for(let d=.1;d<a;d+=.1){let x=t+s*d,_=n+o*d,m=u+r*d;if(m<=.02)return{x,z:_,floor:!0};let p=Math.floor(x/c.cell),v=Math.floor(_/c.cell);if(p<0||v<0||p>=c.nx||v>=c.nz||Xp(l,x,_)||m>10)return{x:h,z:f,floor:!1};if(c.rows[v][p]==="2"&&m<2.4)return{x:h,z:f,floor:!1};c.rows[v][p]==="0"&&(h=x,f=_)}return{x:h,z:f,floor:!1}}var hc=class{constructor(t,e=0){this.levels=t,this.level=e,this.t=0,this.n=0,this.good=0,this.ban={},this.clock=0,this.trail=[],this.capped=!1,this.skip=0}frame(t){if(this.clock+=t,t>.25)return this.t=this.n=0,null;if(this.skip>0)return this.skip--,null;if(this.t+=t,this.n++,this.t<.7)return null;let e=this.n/this.t;this.t=this.n=0;let n=this.level;if(e<46&&!this.capped){this.good=0;let s=this.trail[this.trail.length-2];s&&e<s.fps*1.12&&e>24?(this.capped=!0,this.level=s.level,this.trail=[]):n<this.levels-1&&(this.trail.push({level:n,fps:e}),this.ban[n]=this.clock+45,this.level=Math.min(this.levels-1,n+(e<24?2:1)))}else e<24&&n<this.levels-1?(this.good=0,this.capped=!1,this.level++):e>56&&(this.trail=[],++this.good>=7&&n>0&&!(this.ban[n-1]>this.clock)&&(this.level--,this.good=0));return this.level===n?null:(this.skip=3,this.level)}};var Yp=.9,Zp=i=>Math.max(-Yp,Math.min(Yp,i)),$p,x1=typeof window!="undefined"&&(($p=window.matchMedia)==null?void 0:$p.call(window,"(prefers-reduced-motion: reduce)").matches),dc=class{constructor(t){this.pts=t,this.at=[0];for(let e=1;e<t.length;e++)this.at.push(this.at[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.length=this.at[this.at.length-1]}point(t){let{pts:e,at:n}=this,s=e.length;if(t>=this.length){let a=e[s-2],l=e[s-1],c=Math.hypot(l[0]-a[0],l[1]-a[1])||1,u=t-this.length;return[l[0]+(l[0]-a[0])/c*u,l[1]+(l[1]-a[1])/c*u]}let r=1;for(;r<s-1&&n[r]<t;)r++;let o=Math.max(0,Math.min(1,(t-n[r-1])/(n[r]-n[r-1]||1e-6)));return[e[r-1][0]+(e[r][0]-e[r-1][0])*o,e[r-1][1]+(e[r][1]-e[r-1][1])*o]}},pc=class{constructor(t,e,n,s){this.camera=t,this.dom=e,this.levels=s,this.active=!1,this.look={yaw:{at:0,v:0},pitch:{at:-.05,v:0},toYaw:0,toPitch:-.05,spin:0,nod:0,held:!1},this.floor=null,this.onStair=null,this.y=0,this.rise={at:0,v:0},this.move={x:0,y:0},this.vel={x:0,z:0},this.stride=0,this.sway=0,this.speed=4.6,this.guide=null,this.auto=null,this.turn=null,this._look(e),this._stick(n)}get yaw(){return this.look.yaw.at}set yaw(t){this.look.yaw.at=this.look.toYaw=t,this.look.yaw.v=this.look.spin=0}get pitch(){return this.look.pitch.at}set pitch(t){this.look.pitch.at=this.look.toPitch=t,this.look.pitch.v=this.look.nod=0}get busy(){let t=this.look;return!!(this.auto||this.guide||this.turn!=null||t.held||Math.abs(t.spin)+Math.abs(t.nod)>.01||Math.abs(t.yaw.v)+Math.abs(t.pitch.v)>.003||Math.hypot(this.vel.x,this.vel.z)>.02||Math.abs(this.move.x)+Math.abs(this.move.y)>.02||Math.abs(this.rise.at-this.y)>.004)}free(t,e,n){let s=t.walk;if(!s)return!1;let r=Math.floor(e/s.cell),o=Math.floor(n/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]==="0"}nearestFree(t,e,n){if(!t.walk)return[e,n];if(zo(t.walk,e,n))return[e,n];for(let s=.5;s<12;s+=.5)for(let r=0;r<Math.PI*2;r+=Math.PI/12){let o=e+Math.cos(r)*s,a=n+Math.sin(r)*s;if(zo(t.walk,o,a))return[o,a]}return[e,n]}clearance(t,e,n){let s=3;for(let r=0;r<8;r++){let o=r/8*Math.PI*2,a=Math.cos(o),l=Math.sin(o),c=.25;for(;c<s&&this.free(t,e+a*c,n+l*c);)c+=.25;s=Math.min(s,c)}return s}roomySpot(t,e,n){let[s,r]=this.nearestFree(t,e,n),o={x:s,pz:r,s:this.clearance(t,s,r)*2};if(o.s>=4)return[s,r];for(let a=.5;a<=3;a+=.5)for(let l=0;l<Math.PI*2;l+=Math.PI/8){let c=s+Math.cos(l)*a,u=r+Math.sin(l)*a;if(!this.free(t,c,u))continue;let h=this.clearance(t,c,u)*2-a*.6;h>o.s&&(o={x:c,pz:u,s:h})}return[o.x,o.pz]}enter(t,e,n){this.floor=t,this.eye=n,this.onStair=null,this.guide=null,this.auto=null,this.turn=null,this.vel={x:0,z:0};let s=e.w*e.d>2?this.bestSpot(t.F,e):null,[r,o]=s?[s.x,s.pz]:this.nearestFree(t.F,e.x+e.w/2,e.z+e.d/2);this.y=t.F.base,this.rise={at:this.y,v:0},this.camera.position.set(r,this.y+n,-o),this.yaw=s?s.yaw:this.bestView(t.F,r,o),this.pitch=this.tiltFor(e),this.active=!0,this._apply()}tiltFor(t){return(t&&t.w*t.d<60?-.26:-.07)-(this.camera.aspect<.8?.09:0)}seeThrough(t,e,n){let s=t.walk,r=Math.floor(e/s.cell),o=Math.floor(n/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]!=="1"}sight(t,e,n,s,r=40){let o=-Math.sin(s),a=Math.cos(s),l=0;for(;l<r&&this.seeThrough(t,e+o*l,n+a*l);)l+=.25;return l}bestSpot(t,e){if(e.type==="stairs"&&t.stair){let v=t.stair,M=xu(v,v.w/2,v.frame.L*.55),y=v.foot,S=null;for(let w=2;w<=8;w+=.5)for(let g=0;g<6.28;g+=.26){let b=y[0]+Math.cos(g)*w,E=y[1]+Math.sin(g)*w;if(!zo(t.walk,b,E)||this.sight(t,b,E,Math.atan2(-(y[0]-b),y[1]-E),w)<w-1.2)continue;let A=[M[0]-y[0],M[1]-y[1]],T=[y[0]-b,y[1]-E],C=(A[0]*T[0]+A[1]*T[1])/(Math.hypot(...A)*w||1),L=Math.atan2(-(M[0]-b),M[1]-E),I=[-.55,-.3,.3,.55].reduce((F,B)=>F+Math.min(1,this.sight(t,b,E,L+B,w)/w),0),N=C*5-Math.abs(w-5.5)+Math.min(1.5,this.clearance(t,b,E))+I*2;(!S||N>S.s)&&(S={x:b,pz:E,s:N})}if(S)return{x:S.x,pz:S.pz,yaw:Math.atan2(-(M[0]-S.x),M[1]-S.pz)}}let n=null,s=Math.max(1,Math.min(e.w,e.d)/7),r=[],o={bed:16,sofa:12,table:10,counter:9,tvunit:5,basin:9,desk:7,mandir:12,armchair:3,coffee:3,wardrobe:1,wc:5,plant:1,shelf:3,swing:9,fridge:2},a=t.items?t.items.filter(v=>t.rooms[v.room]&&t.rooms[v.room].x===e.x&&t.rooms[v.room].z===e.z):[],l=v=>{let M=v.r%360;return M===180?[0,-1]:M===0?[0,1]:M===90?[-1,0]:[1,0]};for(let v of a)if(o[v.k]){let M=l(v),y=v.k==="bed"?v.d/2-1.5:0;r.push({x:v.x+M[0]*y,z:v.z+M[1]*y,w:o[v.k],face:v.k==="bed"||v.k==="sofa"?M:null})}let c=(v,M,y)=>Math.abs(v-M)<.5||Math.abs(v-y)<.5;for(let v of t.openings||[]){let M=(v.a+v.b)/2,y=v.o==="h";(y?M>e.x&&M<e.x+e.w&&c(v.at,e.z,e.z+e.d):M>e.z&&M<e.z+e.d&&c(v.at,e.x,e.x+e.w))&&r.push({x:y?M:v.at,z:y?v.at:M,w:v.kind==="window"?e.w*e.d<60?2:5:-14})}r.some(v=>v.w>0)||(r.length=0);let u=v=>{let M=v.r%180!==0,y=(M?v.d:v.w)/2,S=(M?v.w:v.d)/2;return[v.x-y,v.z-S,v.x+y,v.z+S]},h=a.filter(v=>v.h>5).map(u),f=a.filter(v=>v.h>1&&v.h<=5).map(u),d=([v,M,y,S],w,g,b,E,A)=>{let T=0,C=A;for(let[L,I,N,F]of[[w,b,v,y],[g,E,M,S]]){if(Math.abs(I)<1e-6){if(L<N||L>F)return 1/0;continue}let B=(N-L)/I,V=(F-L)/I;T=Math.max(T,Math.min(B,V)),C=Math.min(C,Math.max(B,V))}return T<C?T:1/0},x=Math.atan(Math.tan((this.camera.aspect<.8?77:60)*Math.PI/360)*this.camera.aspect),_=Math.cos(Math.min(1.1,x*1.15)),m=Math.max(e.w,e.d),p=Math.min(13,m);for(let v=e.x+.9;v<=e.x+e.w-.9;v+=s)for(let M=e.z+.9;M<=e.z+e.d-.9;M+=s)if(!(!t.walk||!zo(t.walk,v,M)))for(let y=0;y<24;y++){let S=y/24*Math.PI*2,w=-Math.sin(S),g=Math.cos(S),b=0;for(let E of[-.35,0,.35]){let A=-Math.sin(S+E),T=Math.cos(S+E),C=Math.min(A>0?(e.x+e.w-v)/A:A<0?(e.x-v)/A:99,T>0?(e.z+e.d-M)/T:T<0?(e.z-M)/T:99),L=this.sight(t,v,M,S+E,30);b+=r.length?.8*Math.min(p,L,C)+.1*Math.min(6,Math.max(0,L-C)):E?Math.min(7,L):2.4*Math.min(24,L)}r.length||(b+=5*Math.min(4,this.sight(t,v,M,S+.5,4),this.sight(t,v,M,S-.5,4)));for(let E of[-.5,-.25,0,.25,.5]){let A=this.toLeaf(t,v,M,S+E);A<7&&(b-=7-A)}for(let E of f){let A=d(E,v,M,w,g,4);A<2.2&&(b-=(2.2-A)*3)}for(let E of h)for(let A of[-.25,0,.25]){let T=d(E,v,M,-Math.sin(S+A),Math.cos(S+A),6);T<5&&(b-=(5-T)*2)}for(let E of r){let A=E.x-v,T=E.z-M,C=Math.hypot(A,T)||.001,L=(w*A+g*T)/C;if(L<_||E.w>0&&h.some(N=>d(N,v,M,A/C,T/C,C-1.6)<1/0))continue;let I=Math.min(1,.45+.55*(L-_)/(1-_)*1.6);b+=E.w*(E.w<0?1:Math.min(1,Math.max(0,C-1)/Math.min(7,m*.62))*(E.face?.35+.65*Math.max(-1,(E.face[0]*A+E.face[1]*T)/C):1))*I}(!n||b>n.s)&&(n={s:b,x:v,pz:M,yaw:S})}return n}toLeaf(t,e,n,s){let r=-Math.sin(s),o=Math.cos(s),a=1/0;for(let[l,c,u,h]of t.leaves||[]){let f=u-l,d=h-c,x=r*d-o*f;if(Math.abs(x)<1e-6)continue;let _=((l-e)*d-(c-n)*f)/x,m=((l-e)*o-(c-n)*r)/x;_>0&&m>-.05&&m<1.05&&(a=Math.min(a,_))}return a}bestView(t,e,n){let s=0,r=-1;for(let o=0;o<36;o++){let a=o/36*Math.PI*2,l=0;for(let c of[-.45,-.22,0,.22,.45])l+=Math.min(18,this.sight(t,e,n,a+c));l>r+.5&&(r=l,s=a)}return s}route(t,e,n){return t.walk?Gp(t.walk,this.nearestFree(t,e[0],e[1]),this.nearestFree(t,n[0],n[1])):null}goTo(t,e=null){if(!t||t.length<2)return e&&e(),!1;let n=new dc(vu(this.floor.F.walk,t));return n.length<.4?(e&&e(),!1):(this.auto={trail:n,s:0,v:Math.hypot(this.vel.x,this.vel.z),then:e,end:t[t.length-1],look:!1},this.turn=null,!0)}get walking(){return!!this.auto}get destination(){return this.auto?this.auto.end:null}stopAuto(){this.auto=null,this.turn=null}_along(t,e,n,s){let r=t.trail.length-t.s,o=t.trail.point(t.s+s),a=t.trail.point(t.s),l=Math.hypot(o[0]-a[0],o[1]-a[1])>.2?_u(this.yaw,Math.atan2(-(o[0]-a[0]),o[1]-a[1])):0,c=t.look?1:Math.max(.12,Math.min(1,1.35-Math.abs(l)/1.5)),u=Math.min(n*c,Math.sqrt(10*Math.max(0,r))+.12);return t.v+=(u-t.v)*(1-Math.exp(-e*(u>t.v?3.2:9))),t.s=Math.min(t.trail.length,t.s+t.v*e),t.look||(this.look.toYaw=this.yaw+l),t.trail.length-t.s<.03}_auto(t){let e=this.auto,n=this._along(e,t,5.2,3.6),[s,r]=e.trail.point(e.s),o=this.camera.position;this.vel={x:(s-o.x)/Math.max(t,.001),z:(r+o.z)/Math.max(t,.001)},this.y=this.floor.F.base,this._place(s,r),e.look||(this.look.toPitch=this.tiltFor(null)),n&&(this.auto=null,this.vel={x:0,z:0},e.then&&e.then(),e.look&&(this.turn=null))}stairUp(t=this.floor){return(t==null?void 0:t.F.stair)||null}stairDown(t=this.floor){let e=this.levels().indexOf(t);return e>0?this.levels()[e-1].F.stair:null}levelAt(t){return this.levels()[t]||null}roomHere(){if(this.onStair)return{name:"Staircase",type:"stairs"};if(!this.floor)return null;let t=this.camera.position.x,e=-this.camera.position.z;return this.floor.F.rooms.find(n=>t>=n.x&&t<=n.x+n.w&&e>=n.z&&e<=n.z+n.d)||null}update(t){if(!this.active||!this.floor)return;let e=[this.camera.position.x,this.camera.position.z];for(let n=Math.min(t,.12);n>1e-5;n-=1/60)this._step(Math.min(n,1/60));this._see(t,Math.hypot(this.camera.position.x-e[0],this.camera.position.z-e[1]))}_step(t){if(this.guide)return this._guided(t);let{x:e,y:n}=this.move,s=Math.min(1.8,Math.hypot(e,n));if(this.auto&&s>.05&&(this.auto=null,this.turn=null),this.auto)return this._auto(t);s>.05&&(this.turn=null);let r=s>.05?this.speed*(s<=1?s**1.35:s):0,o=s>.05?1/s:0,a=-Math.sin(this.yaw),l=Math.cos(this.yaw),c=Math.cos(this.yaw),u=Math.sin(this.yaw),h=(a*-n+c*e)*o*r,f=(l*-n+u*e)*o*r,d=1-Math.exp(-t*(r?7:10));if(this.vel.x+=(h-this.vel.x)*d,this.vel.z+=(f-this.vel.z)*d,!r&&Math.hypot(this.vel.x,this.vel.z)<.03){this.vel.x=this.vel.z=0;return}let x=this.camera.position,_=x.x,m=-x.z,p=this.vel.x*t,v=this.vel.z*t,M=this._stairs(_,m,_+p,m+v);if(!M&&!this.onStair){let g=this.floor.F.walk?Vp(this.floor.F.walk,_,m,p,v):[_,m];M=Math.hypot(g[0]-_,g[1]-m)>Math.hypot(p,v)*.25,M&&(this.y=this.floor.F.base,this._place(g[0],g[1]))}if(!M){for(let[g,b]of[[p,0],[0,v]])if(this._stairs(_,m,_+g,m+b)){M=!0;break}}let y=1-Math.exp(-t*14),S=(x.x-_)/t,w=(-x.z-m)/t;this.vel.x+=(S-this.vel.x)*y,this.vel.z+=(w-this.vel.z)*y}_see(t,e){let n=this.look,s=.075;if(this.turn!=null)n.toYaw=this.yaw+_u(this.yaw,this.turn),s=.62,Math.abs(n.toYaw-this.yaw)<.004&&(this.turn=null);else if(this.auto&&!this.auto.look||this.guide&&!this.guide.look)s=.42;else if(!n.held&&(n.spin||n.nod)){n.toYaw+=n.spin*t,n.toPitch=Zp(n.toPitch+n.nod*t);let o=Math.exp(-t*4.4);n.spin*=o,n.nod*=o,Math.abs(n.spin)+Math.abs(n.nod)<.02&&(n.spin=n.nod=0)}uc(n.yaw,n.toYaw,s,t,s>.3?2.5:1/0),uc(n.pitch,n.toPitch,Math.max(s,this.auto||this.guide?.6:0),t),uc(this.rise,this.y,.14,t);let r=t>0?e/t:0;this.sway+=(Math.min(1,r/4)-this.sway)*(1-Math.exp(-t*5)),this.stride+=e*2.35,this.camera.position.y=this.rise.at+this.eye+(x1?0:.022*this.sway*Math.sin(this.stride)),this._apply()}_stairs(t,e,n,s){let r=[t,e],o=[n,s];if(this.onStair){let u=this.onStair.S,h=cc(u,"stair",r,o);return!h||h.blocked?!1:(h.level==="below"?(this.floor=this.onStair.from,this.onStair=null):h.level==="above"&&(this.floor=this.onStair.to,this.onStair=null),this.y=h.y,this._place(n,s),!0)}let a=this.stairUp(),l=this.stairDown(),c=this.levels().indexOf(this.floor);if(a){let u=cc(a,"below",r,o);if(u&&!u.blocked)return this.onStair={S:a,from:this.floor,to:this.levelAt(c+1)},this.y=u.y,this._place(n,s),!0}if(l){let u=cc(l,"above",r,o);if(u&&!u.blocked)return this.onStair={S:l,from:this.levelAt(c-1),to:this.floor},this.floor=this.levelAt(c-1),this.y=u.y,this._place(n,s),!0}return!1}_place(t,e){this.camera.position.x=t,this.camera.position.z=-e}climb(t){let e=this.floor,n=this.levels().indexOf(e),s=t?this.stairUp():this.stairDown();if(!s)return!1;let r=Op(s,t).map(([h,f])=>xu(s,h,f)),o=[this.camera.position.x,-this.camera.position.z],a=[o,...r],l=Math.hypot(r[0][0]-o[0],r[0][1]-o[1]),c=t?e:this.levelAt(n-1),u=t?this.levelAt(n+1):e;return this.guide={S:s,up:t,trail:new dc(vu(null,a,1.1)),s:0,v:0,first:l,start:t?c:u,end:t?u:c,reached:!1,look:!1},this.auto=null,this.turn=null,this.vel={x:0,z:0},this.onStair=null,!0}_guided(t){let e=this.guide,n=this._along(e,t,3.1,3),[s,r]=e.trail.point(e.s),{u:o,v:a}=ac(e.S,s,r),l=e.s>=e.first-.3?lc(e.S,o,a):null;l?(e.reached=!0,this.y=Oo(e.S,l,a)):this.y=(e.reached?e.end:e.start).F.base,this._place(s,r),e.look||(this.look.toPitch=l==="F1"||l==="F2"?e.up?.14:-.34:-.06),n&&(this.floor=e.end,this.y=e.end.F.base,this.guide=null,this.onStair=null)}get guiding(){return!!this.guide}_apply(){let t=new un(this.pitch,this.yaw,0,"YXZ");this.camera.quaternion.setFromEuler(t)}_look(t){let e=null;t.addEventListener("pointerdown",s=>{if(!(!this.active||e)){e={id:s.pointerId,x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t:performance.now(),vx:0,vy:0,drag:!1},this.look.spin=this.look.nod=0;try{t.setPointerCapture(s.pointerId)}catch{}}}),t.addEventListener("pointermove",s=>{if(!this.active||!e||s.pointerId!==e.id)return;if(!e.drag){if(Math.hypot(s.clientX-e.x0,s.clientY-e.y0)<6)return;e.drag=!0,e.x=s.clientX,e.y=s.clientY,e.t=performance.now(),this.look.held=!0,this.turn=null,this.look.toYaw=this.yaw,this.auto&&(this.auto.look=!0),this.guide&&(this.guide.look=!0);return}let r=Math.max(320,Math.min(900,t.clientWidth||360)),o=2.7/r,a=(s.clientX-e.x)*o,l=(s.clientY-e.y)*o*.8,c=performance.now(),u=Math.max(1,c-e.t)/1e3;this.look.toYaw+=a,this.look.toPitch=Zp(this.look.toPitch+l);let h=Math.min(1,u*22);e.vx+=(a/u-e.vx)*h,e.vy+=(l/u-e.vy)*h,e.x=s.clientX,e.y=s.clientY,e.t=c});let n=s=>{if(!(!e||s&&s.pointerId!==e.id)){if(e.drag&&performance.now()-e.t<60){let r=(o,a)=>Math.max(-a,Math.min(a,o));this.look.spin=r(e.vx,7),this.look.nod=r(e.vy,2.5)}e=null,this.look.held=!1}};for(let s of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(s,n);window.addEventListener("blur",()=>n())}_stick(t){if(!t)return;let e=t.querySelector(".knob"),n=null,s=null,r=l=>{let c=t.getBoundingClientRect();s=s||[c.left+c.width/2,c.top+c.height/2];let u=l.clientX-s[0],h=l.clientY-s[1],f=c.width/2-14,d=Math.hypot(u,h);d>f&&(u*=f/d,h*=f/d),e.style.transform=`translate(${u}px, ${h}px)`;let x=Math.hypot(u,h)/f;this.move=x<.12?{x:0,y:0}:{x:u/f,y:h/f}};t.addEventListener("pointerdown",l=>{n=l.pointerId,s=null;try{t.setPointerCapture(n)}catch{}this.stopAuto(),this.look.toYaw=this.yaw,r(l),l.stopPropagation()}),t.addEventListener("pointermove",l=>{l.pointerId===n&&r(l)});let o=()=>{n=null,e.style.transform="",this.move={x:0,y:0}},a=l=>{l.pointerId===n&&o()};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a),window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()})}};var gc=new Qt(new ce);gc.geometry.setAttribute("position",new Oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));gc.frustumCulled=!1;var Jp=new di;Jp.add(gc);var _1=new Ts,v1="varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ir=(i,t)=>new nn({uniforms:Object.fromEntries(Object.entries(i).map(([e,n])=>[e,{value:n}])),vertexShader:v1,fragmentShader:`precision highp float; varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Mu=`uniform sampler2D tDepth; uniform vec2 clip, tanHalf;
float zOf(vec2 uv){ float d = texture2D(tDepth, uv).r; return clip.x * clip.y / (clip.y - d * (clip.y - clip.x)); }
`,y1=Mu+`uniform vec2 px; uniform float radius, turn;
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
}`,M1=Mu+`uniform sampler2D tMap; uniform vec2 dir;
void main(){ float z = zOf(vUv), w = 1.0, s = texture2D(tMap, vUv).r;
  for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 uv = vUv + dir * float(i); float k = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(zOf(uv) - z) * 7.0 / (0.35 + 0.05 * z)); s += texture2D(tMap, uv).r * k; w += k; }
  gl_FragColor = vec4(s / w); }`,b1=`uniform sampler2D tMap; uniform vec2 px; uniform float exposure;
void main(){ vec3 c = vec3(0.0); float w = 0.0;
  for (int j = -1; j <= 1; j += 2) for (int i = -1; i <= 1; i += 2) { vec3 q = min(texture2D(tMap, vUv + px * vec2(float(i), float(j))).rgb * exposure, vec3(24.0)); float k = 1.0 / (1.0 + max(q.r, max(q.g, q.b))); c += q * k; w += k; }
  c /= w; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.85, 2.6, l), 1.0); }`,S1="uniform sampler2D tMap; uniform vec2 px; void main(){ vec3 c = texture2D(tMap, vUv).rgb * 4.0; c += texture2D(tMap, vUv + px).rgb + texture2D(tMap, vUv - px).rgb + texture2D(tMap, vUv + vec2(px.x, -px.y)).rgb + texture2D(tMap, vUv - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }",w1=`uniform sampler2D tMap, tOwn; uniform vec2 px; uniform float mixIn; void main(){ vec2 o = px; vec3 c = texture2D(tMap, vUv + vec2(-o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(0.0, o.y * 2.0)).rgb + texture2D(tMap, vUv - vec2(0.0, o.y * 2.0)).rgb
  + 2.0 * (texture2D(tMap, vUv + o).rgb + texture2D(tMap, vUv - o).rgb + texture2D(tMap, vUv + vec2(o.x, -o.y)).rgb + texture2D(tMap, vUv - vec2(o.x, -o.y)).rgb); gl_FragColor = vec4(texture2D(tOwn, vUv).rgb + mixIn * c / 12.0, 1.0); }`,E1=Mu+`uniform sampler2D tMap, tShade, tGlow; uniform vec2 px, spx; uniform float exposure, shade, glow, sharp, vig, seed;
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
}`,mc=class{constructor(t,{phone:e=!1}={}){this.r=t,this.w=this.h=1,this.scale=1,this.shade=!0,this.glow=!0;let n=(o={})=>new Qe(1,1,{type:on,depthBuffer:!1,minFilter:Pe,magFilter:Pe,...o});this.main=n({depthBuffer:!0,samples:4,depthTexture:new ii(1,1,Dn)}),this.ao=[n({type:rn,minFilter:Ae,magFilter:Ae}),n({type:rn,minFilter:Ae,magFilter:Ae})],this.down=[0,1,2,3].map(()=>n()),this.up=[0,1,2].map(()=>n());let s=()=>new Et,r={tDepth:null,clip:s(),tanHalf:s()};this.p={shade:Ir({...r,px:s(),radius:1.35,turn:0},y1.replace(/SAMPLES/g,e?"9":"14")),soften:Ir({...r,tMap:null,dir:s()},M1),bright:Ir({tMap:null,px:s(),exposure:1},b1),down:Ir({tMap:null,px:s()},S1),up:Ir({tMap:null,tOwn:null,px:s(),mixIn:1},w1),print:Ir({...r,tMap:null,tShade:null,tGlow:null,px:s(),spx:s(),exposure:1,shade:0,glow:0,sharp:0,vig:0,seed:0},E1)};for(let o of Object.values(this.p))o.uniforms.clip&&(o.uniforms.clip.value=this.p.shade.uniforms.clip.value,o.uniforms.tanHalf.value=this.p.shade.uniforms.tanHalf.value);this.black=new pi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,n=this.scale){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e));let s=Math.max(1,Math.round(t*n)),r=Math.max(1,Math.round(e*n));if(this.w=t,this.h=e,this.scale=n,!(this.main.width===s&&this.main.height===r)){this.main.setSize(s,r);for(let o of this.ao)o.setSize(Math.max(1,s>>1),Math.max(1,r>>1));this.down.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2))),this.up.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2)))}}_go(t,e){gc.material=t,this.r.setRenderTarget(e),this.r.render(Jp,_1)}render(t,e,{exposure:n=1,shade:s=.7,glow:r=.05,vig:o=.16}={}){let a=this.r,l=this.p,c=this.main,u=a.shadowMap.needsUpdate;a.setRenderTarget(c),a.render(t,e),a.shadowMap.needsUpdate=!1;let h=l.shade.uniforms,f=c.depthTexture,d=this.shade&&s>0,x=this.glow&&r>0;h.clip.value.set(e.near,e.far);let _=Math.tan(Oi.degToRad(e.fov)/2)/e.zoom;if(h.tanHalf.value.set(_*e.aspect,_),d){let[p,v]=this.ao;h.tDepth.value=f,h.px.value.set(1/c.width,1/c.height),this._go(l.shade,p);let M=l.soften.uniforms;M.tDepth.value=f,M.tMap.value=p.texture,M.dir.value.set(1/p.width,0),this._go(l.soften,v),M.tMap.value=v.texture,M.dir.value.set(0,1/p.height),this._go(l.soften,p)}if(x){let p=this.down,v=this.up,M=l.bright.uniforms,y=l.down.uniforms,S=l.up.uniforms;M.tMap.value=c.texture,M.px.value.set(1/c.width,1/c.height),M.exposure.value=n,this._go(l.bright,p[0]);for(let g=1;g<p.length;g++)y.tMap.value=p[g-1].texture,y.px.value.set(1/p[g-1].width,1/p[g-1].height),this._go(l.down,p[g]);let w=p[3];for(let g=2;g>=0;g--)S.tMap.value=w.texture,S.tOwn.value=p[g].texture,S.px.value.set(.5/w.width,.5/w.height),this._go(l.up,v[g]),w=v[g]}let m=l.print.uniforms;m.tMap.value=c.texture,m.tDepth.value=f,m.tShade.value=this.ao[0].texture,m.tGlow.value=x?this.up[0].texture:this.black,m.px.value.set(1/c.width,1/c.height),m.spx.value.set(1/this.ao[0].width,1/this.ao[0].height),m.exposure.value=n,m.shade.value=d?s:0,m.glow.value=x?r:0,m.vig.value=o,m.sharp.value=.35+.9*Math.max(0,1-this.scale),m.seed.value=(m.seed.value+5.588238)%64,this._go(l.print,null),a.shadowMap.needsUpdate=u}dispose(){for(let t of[this.main,...this.ao,...this.down,...this.up])t.dispose();for(let t of Object.values(this.p))t.dispose()}};var Kp=i=>()=>((i=i*16807%2147483647)-1)/2147483646,t0={value:0},e0=i=>{t0.value=i},us=new yt,ko=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}quad(t,e,n,s,r,o,a=0,l=0){let c=this.p.length/3;us.set(o);for(let u of[t,e,n,s])this.p.push(...u),this.n.push(...r),this.c.push(us.r,us.g,us.b),this.k.push(a,l);return this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,n,s,r,o,a,l=0,c=!1){return this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],[0,0,1],a,l),this.quad([s,e,n],[t,e,n],[t,r,n],[s,r,n],[0,0,-1],a,l),this.quad([s,e,o],[s,e,n],[s,r,n],[s,r,o],[1,0,0],a,l),this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[-1,0,0],a,l),this.quad([t,r,o],[s,r,o],[s,r,n],[t,r,n],[0,1,0],a,l),c&&this.quad([t,e,n],[s,e,n],[s,e,o],[t,e,o],[0,-1,0],a,l),this}drum(t,e,n,s,r,o,a=12){for(let l=0;l<a;l++){let c=l/a*6.2832,u=(l+1)/a*6.2832,h=(d,x)=>[t+Math.cos(d)*s,x,n+Math.sin(d)*s],f=(c+u)/2;this.quad(h(u,e),h(c,e),h(c,e+r),h(u,e+r),[Math.cos(f),0,Math.sin(f)],o),this.quad([t,e+r,n],h(u,e+r),h(c,e+r),[t,e+r,n],[0,1,0],o)}return this}window(t,e,n,s,r,o,a,l){let c=(_,m,p)=>t===0?[e+_,m,o+p]:t===1?[e-_,m,o-p]:t===2?[o+p,m,e-_]:[o-p,m,e+_],u=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]][t],h=s/2,f=(_,m,p,v,M,y,S)=>this.quad(c(_,p,M),c(m,p,M),c(m,v,M),c(_,v,M),u,y,0,S);if(f(-h,h,n,n+r,.04,"#cfc8ba",0),l?(f(-h+.15,-.07,n+.15,n+r-.15,.07,"#2b363d",a),f(.07,h-.15,n+.15,n+r-.15,.07,"#303c44",a*.8)):f(-h+.15,h-.15,n+.15,n+r-.15,.08,"#2d383f",a),!l)return this;let d=c(-h-.5,n+r+.25,0),x=c(h+.5,n+r+.55,1.6);return this.box(Math.min(d[0],x[0]),d[1],Math.min(d[2],x[2]),Math.max(d[0],x[0]),x[1],Math.max(d[2],x[2]),"#d9d3c6",0,!0)}geometry(){let t=new ce;return t.setAttribute("position",new Ft(this.p,3)),t.setAttribute("normal",new Ft(this.n,3)),t.setAttribute("color",new Ft(this.c,3)),t.setAttribute("aKind",new Ft(this.k,2)),t.setIndex(this.i),t}};function T1(i,t,e,n){let s="#d8d0c0",a=t/2-.05;i.box(-a,0,-.4,n-5,4.6,0,s,.6).box(n+5,0,-.4,a,4.6,0,s,.6).box(-a,0,-e,-a+.4,4.6,0,s,.6).box(a-.4,0,-e,a,4.6,0,s,.6),i.box(n-5.7,0,-.6,n-4.7,5.6,.15,"#b9ae9c").box(n+4.7,0,-.6,n+5.7,5.6,.15,"#b9ae9c"),i.box(n-4.7,.35,-.3,n+4.7,.6,-.15,"#2f3336").box(n-4.7,4.5,-.3,n+4.7,4.72,-.15,"#2f3336");for(let l=0;l<=14;l++){let c=n-4.65+l*9.3/14;i.box(c-.05,.5,-.26,c+.05,4.6,-.18,"#34383b")}i.box(n-4.6,-.05,-10,n+4.6,.08,.6,"#a59c8d")}function jp({w:i,d:t,floors:e,seed:n,near:s,tiled:r=!1,stilt:o=!1,balcony:a=1}){let l=new ko,c=Kp(n),u=3+c()*1.4,h=i/2-u,f=-9.5,d=-t+4,x=10,_=o?9:1.6,m="#ffffff",p=_+e*x,v=c()<.5?-i/2+8:i/2-8,M=Math.sign(-v)||1;if(s?T1(l,i,t,v):l.box(-i/2+.1,0,-t,-i/2+.5,4.6,0,"#d8d0c0",.6).box(-i/2,0,-.4,i/2,4.6,0,"#d8d0c0",.6),o){for(let T of[-h+.5,0,h-.5])for(let C of[f-.5,(d+f)/2,d+.5])l.box(T-.5,0,C-.5,T+.5,_,C+.5,"#b8b0a3");l.box(-h,_-.6,d,h,_,f,"#c9c2b6",0,!0)}else l.box(-h-.2,0,d-.2,h+.2,_,f+.2,"#8d8478");l.box(-h,_,d,h,p,f,m,1);for(let T=1;T<=e;T++)l.box(-h-.12,_+T*x-.55,d-.12,h+.12,_+T*x,f+.12,"#efe9dd",.35);for(let T=0;T<e;T++){let C=_+T*x,L=()=>c()<.55?.6+.4*c():0,I=a&&T>0&&h>7;if(l.window(0,M*h*.48,C+3,Math.min(5.5,h*.7),4.2,f,L(),s),T===0&&!o&&(l.quad([v*.6-1.8,C,f+.05],[v*.6+1.8,C,f+.05],[v*.6+1.8,C+7,f+.05],[v*.6-1.8,C+7,f+.05],[0,0,1],"#5b3420"),s&&l.box(v*.6-3,C+7.6,f,v*.6+3,C+8,f+3.4,"#ded7ca",0,!0).box(v*.6-2.6,0,f,v*.6+2.6,_*.66,f+1.6,"#9a9083")),I){let F=M>0?-h:h*.12,B=M>0?-h*.12:h;if(l.box(F,C-.5,f,B,C,f+3.6,"#e6dfd2",.4,!0),s){l.box(F,C+3,f+3.45,B,C+3.15,f+3.6,"#3a3f43");for(let V=F+.1;V<B;V+=.62)l.box(V,C,f+3.49,V+.07,C+3,f+3.56,"#454a4e")}else l.box(F,C,f+3.4,B,C+3,f+3.6,"#efe9dd",.5);l.quad([(F+B)/2-1.6,C,f+.05],[(F+B)/2+1.6,C,f+.05],[(F+B)/2+1.6,C+7,f+.05],[(F+B)/2-1.6,C+7,f+.05],[0,0,1],"#38444b",0,L())}let N=f-d;for(let F of[2,3])for(let B of s?[.24,.55,.82]:[.3,.72]){let V=B>.8;l.window(F,f-N*B,C+(V?5:3),V?2:4,V?2:4.2,h*(F===2?1:-1),L(),s)}for(let F of[-.45,.45])l.window(1,F*h,C+3,4,4.2,d,L(),s)}if(r){let C=-h-2,L=h+2,I=d-2,N=f+2,F=Math.min(h,(f-d)/2)*.62,B=(I+N)/2,V=Math.max(0,(N-I)/2-(L-C)/2),H="#8d5038",G=p,j=.85,lt=.52;return l.quad([C,G,N],[L,G,N],[0,G+F,B+V],[0,G+F,B+V],[0,j,lt],H).quad([L,G,I],[C,G,I],[0,G+F,B-V],[0,G+F,B-V],[0,j,-lt],H),l.quad([L,G,N],[L,G,I],[0,G+F,B-V],[0,G+F,B+V],[lt,j,0],H).quad([C,G,I],[C,G,N],[0,G+F,B+V],[0,G+F,B-V],[-lt,j,0],H),l.quad([C,G,I],[L,G,I],[L,G,N],[C,G,N],[0,-1,0],"#5d3a28"),l}let y=3,S=.4;l.box(-h,p,f-S,h,p+y,f,m,1).box(-h,p,d,h,p+y,d+S,m,1).box(-h,p,d,-h+S,p+y,f,m,1).box(h-S,p,d,h,p+y,f,m,1),l.quad([-h,p+.05,f],[h,p+.05,f],[h,p+.05,d],[-h,p+.05,d],[0,1,0],"#b7ada0");let w=M*h*.42,g=d+7;if(l.box(w-4,p,g-6,w+4,p+8.2,g+4,m,1).box(w-4.5,p+8.2,g-6.5,w+4.5,p+8.7,g+4.5,"#e3dccf",.3,!0),!s)return l;l.box(-h-.05,_,d-.05,h+.05,_+3,f+.05,"#cdbfa9",.8);for(let[T,C]of[[h+.12,f-1.4],[-h-.36,d+2]])l.box(T,.4,C,T+.24,p,C+.24,"#cfcac0");for(let T=0;T<e;T++)if(c()<.7){let C=f-(f-d)*.4,L=_+T*x+6.2;l.box(h,L,C-1.4,h+1.1,L+2,C+1.4,"#e4e3de",0,!0).quad([h+1.12,L+.25,C+.9],[h+1.12,L+.25,C-.7],[h+1.12,L+1.75,C-.7],[h+1.12,L+1.75,C+.9],[1,0,0],"#6d7274")}for(let T of[-h+.5,h-.5])for(let C of[-.25,.25])l.box(T+C-.03,p+y,f-.5+C,T+C+.03,p+y+2+c(),f-.44+C,"#6b4a38");let b=p+5.6,E=(f+g+4)/2;l.box(-h+1.4,p,E-.08,-h+1.56,b+.2,E+.08,"#8b8f92").box(h-1.56,p,E-.08,h-1.4,b+.2,E+.08,"#8b8f92").box(-h+1.5,b,E-.02,h-1.5,b+.04,E+.02,"#3a3d3f");let A=["#c9c4bb","#7d8fa6","#a8695c","#d8cfae","#6f7f6a","#b9a7b4"];for(let T=-h+2.4;T<h-4;T+=2.1+c()*1.6){let C=1.4+c()*1.3,L=2+c()*2;l.quad([T,b-L,E+.25],[T+C,b-L,E-.1],[T+C,b,E],[T,b,E],[0,0,1],A[Math.floor(c()*A.length)])}return l}function A1(i,t){let e=new ko,n=i/2-4,s=-9,r=-t+5,o="#a8a297",a=1.4;e.box(-n-.3,0,r-.3,n+.3,a,s+.3,"#8b857b");for(let[f,d]of[[0,1],[1,1]]){let x=a+f*10;for(let _ of[-n+.5,0,n-.5])for(let m of[s-.5,(r+s)/2,r+.5])e.box(_-.45,x,m-.45,_+.45,x+9.5,m+.45,o);d&&f===0&&e.box(-n-1,x+9.5,r-1,n+1,x+10,s+1,"#b3ada2",0,!0)}e.box(-n,a,r+1,-n+.5,a+7,s-1,"#b98a6c").box(-n+1,a,r,n-1,a+4,r+.5,"#b07f61");for(let f of[-n+.5,0,n-.5])for(let d of[s-.5,(r+s)/2,r+.5])for(let[x,_]of[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]])e.box(f+x-.04,a+19.5,d+_-.04,f+x+.04,a+22.4,d+_+.04,"#6b4a38");for(let f=0;f<12;f++){let d=-n+2+f%4*((2*n-4)/3),x=s-4-Math.floor(f/4)*7;e.box(d-.12,a,x-.12,d+.12,a+9.5,x+.12,"#8c6b45")}e.box(n-6,0,-6,n-1,3,-3.4,"#a55a3b");let l=14,c=5,u=2.7,h=[-n+5,-4.6];for(let f=0;f<l;f++){let d=f/l*6.2832,x=(f+1)/l*6.2832,_=.86+.2*Math.sin(f*2.3),m=.86+.2*Math.sin((f+1)*2.3);e.quad([h[0]+Math.cos(x)*c*m,0,h[1]+Math.sin(x)*3*m],[h[0]+Math.cos(d)*c*_,0,h[1]+Math.sin(d)*3*_],[h[0],u,h[1]],[h[0],u,h[1]],[Math.cos(d)*.45,.88,Math.sin(d)*.45],"#c4a878")}return e}var Hs=27,Lr=96;function R1(){let i=new ko;i.box(-.38,0,-.3,.38,Hs,.3,"#a9a59c").box(-.18,Hs-2,-2.6,.18,Hs-1.6,2.6,"#6f7274",0,!0).box(-.18,Hs-4.5,-1.6,.18,Hs-4.2,1.6,"#6f7274",0,!0);for(let t of[-2.4,0,2.4])i.drum(0,Hs-1.6,t,.16,.6,"#5a3b30",6);return i.box(-.1,19.5,0,.1,19.8,5,"#7c8082",0,!0).box(-.35,19.2,4.4,.35,19.55,6.4,"#8f9496"),i.quad([-.3,19.18,4.5],[.3,19.18,4.5],[.3,19.18,6.3],[-.3,19.18,6.3],[0,-1,0],"#e8e4d8",0,1.6),i}var Dr=null;function C1(){return Dr||(Dr=new dn({vertexColors:!0,roughness:.92,side:me}),Dr.onBeforeCompile=i=>{Ho(i),Object.assign(i.uniforms,fs,{uNight:t0}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      }`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <common>",`#include <common>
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
 totalEmissiveRadiance += vec3(1.0, 0.55, 0.22) * vGlow * uNight * 0.34;`)},Dr.customProgramCacheKey=()=>"street",Dr)}function n0(i){return i.onBeforeCompile=t=>{Ho(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vG = (modelMatrix * vec4(position, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vG;
      float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
      { float a = gN(vG * 0.03) * 0.34 + gN(vG * 0.11 + 7.0) * 0.26 + gN(vG * 0.42) * 0.2 + gN(vG * 1.9) * 0.2, l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 soil = mix(vec3(0.3, 0.22, 0.15), vec3(0.42, 0.33, 0.235), gN(vG * 0.3) * 0.6 + gN(vG * 2.3) * 0.4) * (0.72 + 1.3 * l);
        diffuseColor.rgb = mix(soil, mix(diffuseColor.rgb, vec3(l) * vec3(1.12, 1.0, 0.68), 0.35), 0.88 * smoothstep(0.3, 0.62, a)); }`)},i.customProgramCacheKey=()=>"earth",i}var Qp=["#f3ead8","#f1e3c4","#ead9c0","#f4efe6","#dfe6dd","#e9cdb0","#f0d9a8","#d8dfe3","#e7bfa4","#f6f2ea","#cfdccb","#e4e0d8"];function i0(i,t,e,n){let s=new Ce,r=Kp(2711),[o,,a,l]=i,c=C1();s.name="street";let u=34,h=Math.max(44,Math.min(62,l)),f=t[1]-t[0],d=(o+a)/2,x=e?430:520,_=[],m=[{floors:2,seed:11},{floors:1,seed:29},{floors:3,seed:47,stilt:!0},{floors:2,seed:83,tiled:!0,balcony:0},{floors:2,seed:101},{floors:3,seed:131}].map(L=>({...L,tall:(L.stilt?9:2)+L.floors*10+10,near:[],far:[]})),p=[],v=[],M=h*2+f+3;for(let L=-3;L<=3;L++){let I=L*M;v.push([I,1,L]),v.push([I-f-1,-1,L])}let y=[a+u*3+14,o-u*4-14,a+u*10+42,o-u*11-42],S=[];for(let L=0;L<16;L++){let I=a+u*(L+.5)+(L>=3?28:0)+(L>=10?28:0),N=o-u*(L+.5)-(L>=4?28:0)-(L>=11?28:0);S.push([I,L+1],[N,-L-1])}for(let[L,I,N]of v){let F=N===0&&I===1?S:[[d,0],...S];for(let[B,V]of F){let H=L+I*h*.5,G=Math.hypot(B-d,H-l/2),j=r(),lt=r(),Tt=r();if(G>x)continue;let Y=N===0&&I===1,Q=N===0&&I===-1;if(N===-1&&I===1&&Math.abs(V)<=2){_.push([B+(Tt-.5)*20,L+12+lt*24,.7+.4*Tt]);continue}if(Y&&V===-1||Q&&Math.abs(V)<=2){Y?_.push([B-9,L+h-8,.9]):V&&_.push([B+6,L-h+10,.8],[B-10,L-12-8*Tt,.6]);continue}let st=new Wt().makeRotationY(I>0?0:Math.PI).setPosition(B,-.12,-L);if(Q&&V===-3){p.push([st,"#ffffff",34]);continue}if(j<.13&&!(Y&&V===1)){lt<.6&&_.push([B+(Tt-.5)*16,L+I*(12+lt*30),.8+.5*Tt]);continue}let ht=m[Y&&V===1?0:Y&&V===2?3:Math.floor(lt*m.length)];st.multiply(new Wt().makeScale((r()<.5?-1:1)*(.93+.07*r()),.94+.12*r(),.9+.1*r())),(G<(e?108:140)?ht.near:ht.far).push([st,Qp[Math.floor(Tt*Qp.length)],ht.tall]),r()<.3&&_.push([B+(r()-.5)*12,L+I*(h-3.5),.75+.5*r()]),r()<.55&&_.push([B+(r()<.5?-1:1)*(u/2-3.5),L+I*(r()<.45?4:h-4),.6+.45*r()])}}let w=(L,I,N,F)=>{if(!I.length)return;let B=new ni(L,c,I.length),V=new Float32Array(I.length*4);I.forEach(([H,G,j],lt)=>{B.setMatrixAt(lt,H),us.set(G),V.set([us.r,us.g,us.b,j],lt*4)}),L.setAttribute("aWall",new Ni(V,4)),B.name=N,B.castShadow=F,B.receiveShadow=F,B.frustumCulled=!1,B.userData.far=!0,s.add(B)};for(let L of m){let I={w:u,d:h,...L};w(jp({...I,near:!0}).geometry(),L.near,"homes",!0),w(jp({...I,near:!1}).geometry(),L.far,"homes-far",!1)}w(A1(u,h).geometry(),p,"going-up",!0);let g=(L,I,N,F,B)=>{let V=new Mn(I-L,F-N);V.rotateX(-Math.PI/2),V.translate((L+I)/2,B,-(N+F)/2);let H=V.attributes.position,G=V.attributes.uv;for(let lt=0;lt<H.count;lt++)G.setXY(lt,H.getX(lt),H.getZ(lt));let j=new Qt(V,n);j.receiveShadow=!0,j.userData.far=!0,j.name="road",s.add(j)};for(let L=-3;L<=3;L++)L&&g(d-700,d+700,L*M-f-1,L*M-1,-.03);y.forEach(L=>g(L-10,L+10,-3.4*M,3.4*M,-.04));let b=t[0]-1.2,E=[],A=[];for(let[L,I,N]of[[b,d-4*Lr+40,0],[b+M,d-3.5*Lr+12,0],[b-M,d-3.5*Lr-8,0]])for(let F=0;F<8;F++){let B=I+F*Lr;if((L!==b||Math.abs(B-d)>45)&&E.push([new Wt().makeRotationY(N+Math.PI).setPosition(B,0,-L),"#ffffff",0]),F<7){for(let V of[-2.4,0,2.4])for(let H=0;H<12;H++)if(L!==b||Math.abs(B+H/12*Lr-d)>70)for(let G of[H/12,(H+1)/12])A.push(B+G*Lr,Hs-.95-2.6*4*G*(1-G),-L+V)}}w(R1().geometry(),E,"poles",!0);let T=new ce;T.setAttribute("position",new Ft(A,3));let C=new oo(T,new _r({color:"#26292b",transparent:!0,opacity:.4}));C.userData.far=!0,C.name="wires",s.add(C);for(let L=-5;L<=5;L++){let I=d+L*47+20;Math.abs(I-d)>44&&_.push([I,t[0]-3.5,.75+.3*r()])}return{group:s,trees:_,edge:x}}var bu=i=>()=>((i=i*16807%2147483647)-1)/2147483646,fs={uHouse:{value:new U},uClear:{value:-1},uOut:{value:1}},Ho=i=>{i.uniforms.uOut=fs.uOut,i.fragmentShader=`uniform float uOut;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= uOut;
#include <opaque_fragment>`)},s0=i=>{Vs&&Vs.far.color.copy(i)},Le={top:{value:new yt("#3f78b8")},horizon:{value:new yt("#d9e4ea")},bottom:{value:new yt("#a9a58f")},sunDir:{value:new U(.4,.8,.5)},sunC:{value:new yt("#fff0d6")},cloud:{value:.55},cloudLit:{value:new yt("#ffffff")},cloudShade:{value:new yt("#93a5ba")},disc:{value:1},gain:{value:1}},Su=()=>new nn({uniforms:Le,side:sn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; uniform vec3 top, horizon, bottom, sunDir, sunC, cloudLit, cloudShade; uniform float cloud, disc, gain;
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
    }`});function P1(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=bu(17);e.fillStyle="rgba(70,84,46,0)",e.fillRect(0,0,512,512);for(let r=0;r<30;r++){let o=n()*6.283,a=Math.sqrt(n())*150,l=512/2+Math.cos(o)*a*.7,c=512/2+Math.sin(o)*a*.7,u=o+(n()-.5)*1.6;for(let h=0;h<17;h++){let f=l+Math.cos(u)*8.5,d=c+Math.sin(u)*8.5;if(Math.hypot(f-512/2,d-512/2)>236)break;e.strokeStyle="rgb(96,84,60)",e.lineWidth=1.6,e.beginPath(),e.moveTo(l,c),e.lineTo(f,d),e.stroke();for(let x of[-1,1]){let _=19+n()*13,m=(.5+.5*Math.min(1,Math.hypot(f-512/2,d-512/2)/200))*(.72+.28*n()),p=n()<.06;e.save(),e.translate(f,d),e.rotate(u+x*(.75+n()*.5)),e.fillStyle=`rgb(${Math.round((p?250:214)*m)},${Math.round(236*m)},${Math.round((p?120:178)*m)})`,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(_*.5,-_*.26,_,0),e.quadraticCurveTo(_*.5,_*.26,0,0),e.fill(),e.restore()}l=f,c=d,u+=(n()-.5)*.5}}let s=new Ui(t);return s.colorSpace=Te,s.anisotropy=4,s}function I1(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=bu(91);t.scale(2,2);for(let s of[0,256]){t.fillStyle="#4b3e2f",t.beginPath(),t.moveTo(s+122,256),t.lineTo(s+125,150),t.lineTo(s+132,150),t.lineTo(s+136,256),t.fill();let r=[];for(let o=0;o<30;o++){let a=e()*6.283,l=Math.sqrt(e());r.push([s+128+Math.cos(a)*l*(s?62:80),(s?112:134)+Math.sin(a)*l*(s?84:66),11+e()*23])}r.sort((o,a)=>o[1]-a[1]),r.reverse();for(let[o,a,l]of r)for(let c=0;c<l*22;c++){let u=e()*6.283,h=Math.pow(e(),.42)*l*(.8+.34*e()),f=o+Math.cos(u)*h,d=a+Math.sin(u)*h*.85,x=(a-d)/l,_=Math.max(.42,.74+.34*x+.16*(e()-.5)-.12*((f-s-128)/100));t.fillStyle=`rgb(${Math.round(118*_)},${Math.round(130*_)},${Math.round(80*_)})`,t.beginPath(),t.ellipse(f,d,1.5+e()*1.3,.9+e()*.8,e()*3.1,0,7),t.fill()}}let n=new Ui(i);return n.colorSpace=Te,n.anisotropy=4,n}var Vs=null;function L1(){if(Vs)return Vs;let i=n=>{let s=new dn({side:me,roughness:.62,...n});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * (iblIrradiance * vec3(0.07, 0.09, 0.025) + 0.002);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 #ifdef DOUBLE_SIDED
 normal *= faceDirection; 
 #endif`)},s},t=i({map:P1(),alphaTest:.3,color:"#ffffff",roughness:.78}),e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n),Ho(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aOut; varying float vDeep;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal = normalize(normalMatrix * aOut.xyz); vDeep = aOut.w;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vDeep;`).replace(/#include <normal_fragment_begin>[\s\S]*?#endif/,"float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb *= vDeep;`)},t.customProgramCacheKey=()=>"crown",Vs={crown:t,far:new In({map:I1(),alphaTest:.45,side:me}),leaf:i({vertexColors:!0}),bark:new dn({vertexColors:!0,roughness:.95}),blade:i({color:"#ffffff",roughness:.9})},Vs.far.onBeforeCompile=n=>{Ho(n),Object.assign(n.uniforms,fs),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uHouse; uniform float uClear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001); float along = dot(ip.xz - cameraPosition.xz, to / d); transformed *= uClear < 0.0 ? 1.0 : smoothstep(d + uClear - 14.0, d + uClear, along);
#endif`)},Vs}var D1=()=>new Mn(1,1);function xc(i,t,e,n,s,r,o){let a=[],l=new yt,c=(f,d,x,_,m)=>{let p=[f[0]+d[0]*x,f[1]+d[1]*x,f[2]+d[2]*x];if(i.add("bark",["#6d5a44","#7a664d","#5f4d3a"][m%3],ge(f,p,_,_*.66,m?6:9)),m>=3){for(let S=0;S<9;S++){let w=r()*6.28,g=r()*1.2-.35,b=s*(.06+.22*r());a.push([p[0]+Math.cos(w)*b,p[1]+g*b+.2,p[2]+Math.sin(w)*b,s*(.2+.13*r()),l.set(o).offsetHSL((r()-.5)*.035,0,(r()-.5)*.07).clone()])}return}let v=m===0?4:3,M=r()*6.28;for(let y=0;y<v;y++){let S=M+y/v*6.283+(r()-.5)*.7,w=.5+.35*r(),g=[d[0]*.5+Math.cos(S)*w,d[1]*.62+.35+.2*r(),d[2]*.5+Math.sin(S)*w],b=Math.hypot(...g);c(p,g.map(E=>E/b),x*(.6+.16*r()),_*.6,m+1)}};c([t,0,e],[(r()-.5)*.18,1,(r()-.5)*.18],n*.34,.032*n,0);let u=[0,0,0];for(let f of a)for(let d=0;d<3;d++)u[d]+=f[d]/a.length;let h=.1;for(let f of a)h=Math.max(h,Math.hypot(f[0]-u[0],f[1]-u[1],f[2]-u[2]));for(let f of a){let d=[f[0]-u[0],f[1]-u[1]+h*.25,f[2]-u[2]],x=Math.hypot(...d)||1,_=Math.hypot(f[0]-u[0],f[1]-u[1],f[2]-u[2])/h;f.push([d[0]/x,d[1]/x,d[2]/x,.42+.58*Math.min(1,_*.75+.35*(f[1]-u[1])/h+.18)])}return a}function N1(i,t,e,n,s){let r=(s()-.5)*.22,o=s()*6.28,a=[t,0,e];for(let l=0;l<9;l++){let c=(l+1)/9,u=[t+Math.cos(o)*r*n*c*c,n*c,e+Math.sin(o)*r*n*c*c];i.add("bark",l%2?"#8a7760":"#7b6852",ge(a,u,.42-.2*(l/9),.4-.2*c,9)),a=u}for(let l=0;l<17;l++){let c=l*2.4+s(),u=.75-l/17*1.15,h=6.2+s()*1.6,f=["#56683a","#66743f","#485a32"][l%3],d=v=>{let M=h*v,y=u*M-.115*M*M*(.8+.4*(l/17));return[a[0]+Math.cos(c)*M*.92,a[1]+y,a[2]+Math.sin(c)*M*.92]},x={pos:[],nor:[],uv:[],idx:[]},_=20,m=-Math.sin(c),p=Math.cos(c);for(let v=1;v<_;v++)for(let M of[-1,1]){let y=v/_,S=d(y),w=d(Math.min(1,y+.045)),g=1.5*Math.sin(Math.PI*(.16+.8*y))+.2,b=x.pos.length/3,E=Math.cos(c)*g*.42,A=Math.sin(c)*g*.42;x.pos.push(...S,...w,S[0]+M*m*g+E,S[1]-.42*g,S[2]+M*p*g+A);for(let T=0;T<3;T++)x.nor.push(M*m*.35,.9,M*p*.35),x.uv.push(0,0);x.idx.push(b,b+1,b+2)}i.add("leaf",f,x)}for(let l=0;l<6;l++)i.add("bark","#7d8a3c",Ot([[0,-.42],[.26,-.25],[.3,0],[0,.3]],10),a[0]+Math.cos(l)*.42,a[1]-.35,a[2]+Math.sin(l)*.42)}function r0(i,t,e){let n=new Ce,s=L1(),r=bu(4711),o=new ri,a=new ri,l=[];n.name="garden";let c=i.site.boxes.find(g=>g[6]==="grass"),u=i.footprint.width,h=i.footprint.depth,f=[];for(let g of i.site.boxes){if(g[6]!=="road"&&!(g[6]==="paver"&&g[3]-g[0]>u&&g[5]<0))continue;let b=900,E=g[5]-g[2];for(let[A,T]of[[g[0]-b,g[0]],[g[3],g[3]+b]]){let C=new Mn(b,E);C.rotateX(-Math.PI/2),C.translate((A+T)/2,g[4]-.002,-(g[2]+g[5])/2);let L=C.attributes.position,I=C.attributes.uv;for(let F=0;F<L.count;F++)I.setXY(F,L.getX(F),L.getZ(F));let N=new Qt(C,e[g[6]]);N.receiveShadow=!0,N.userData.far=!0,N.name="road",n.add(N)}}if(c){let[g,,b,E,,A]=c,T=i.site.boxes.filter(Q=>Q[6]==="paver"||Q[6]==="plinth").concat(i.floors[0].walls.front.filter(Q=>Q[1]<1)),C=(Q,st,ht=.35)=>Q>-1-ht&&Q<u+1+ht&&st>-1-ht&&st<h+1+ht&&Q>-.4-ht&&Q<u+.4+ht&&st>-.4-ht&&st<h+.4+ht||T.some(ot=>Q>ot[0]-ht&&Q<ot[3]+ht&&st>ot[2]-ht&&st<ot[5]+ht);for(let Q of i.site.shapes.filter(st=>st.m==="trunk"))f.push(...Q.y1<4?xc(o,Q.x,-Q.z,7+r(),3.6,r,"#86975c"):xc(o,Q.x,-Q.z,11+r()*3,8,r,"#8fa067"));let L=t?2.5:1.9,I=[];for(let Q=g+1.3;Q<E-1;Q+=L)I.push([Q,b+1.25],[Q,A-1.25]);for(let Q=b+3;Q<A-2;Q+=L)I.push([g+1.2,Q],[E-1.2,Q]);if(b<-5)for(let Q=.8;Q<u;Q+=L)I.push([Q,-1.15]);for(let[Q,st]of I){if(C(Q,st,.55)||r()<.12)continue;let ht=r()<.55;o.at(Q+(r()-.5)*.7,0,-st-(r()-.5)*.4,r()*360),rc(o,ht?2.6+r():1.3+r()*.5,ht?1.5:.8,ht?10:8,Math.floor(r()*90),0)}o.at(0,0,0);let N=[],F=t?2600:6500,B=0;for(;N.length<F&&B++<F*6;){let Q=g+.6+r()*(E-g-1.2),st=b+.6+r()*(A-b-1.2);C(Q,st,.12)||N.push([Q,st])}let V={pos:[],nor:[],uv:[],idx:[]};for(let Q=0;Q<6;Q++){let st=Q*1.05+.3,ht=V.pos.length/3,ot=.09+.05*(Q%3),Gt=Math.cos(st*2.1)*.07,_e=Math.sin(st*1.7)*.07,zt=.17+.05*(Q%2);V.pos.push(Gt-Math.sin(st)*.014,0,_e+Math.cos(st)*.014,Gt+Math.sin(st)*.014,0,_e-Math.cos(st)*.014,Gt+Math.cos(st)*ot,zt,_e+Math.sin(st)*ot);for(let se=0;se<3;se++)V.nor.push(0,1,0);V.uv.push(0,0,0,0,0,1),V.idx.push(ht,ht+1,ht+2)}let H=new ce;H.setAttribute("position",new Ft(V.pos,3)),H.setAttribute("normal",new Ft(V.nor,3)),H.setIndex(V.idx);let G=new ni(H,s.blade,N.length),j=new Wt,lt=new Ie,Tt=new U(0,1,0),Y=new yt;N.forEach(([Q,st],ht)=>{let ot=.8+r()*.7;G.setMatrixAt(ht,j.compose(new U(Q,0,-st),lt.setFromAxisAngle(Tt,r()*6.28),new U(ot,ot,ot))),G.setColorAt(ht,Y.set("#6d7f45").offsetHSL((r()-.5)*.05,0,(r()-.5)*.12))}),G.receiveShadow=!0,G.name="blades",n.add(G),N1(a,E+6,-(A+9),23+r()*3,r),l.push(...xc(a,g-20,-(A-7),17,13,r,"#7d8f58"))}let d=i.site.boxes.find(g=>g[6]==="paver"&&g[5]<=.01&&g[5]>-.5&&g[3]-g[0]<12),x=i.heights.plinth+i.floors.length*i.heights.floor+6;for(let g=f.length-1;g>=0;g--){let[b,E,A,T]=f[g],C=T*.8+.6;b>-C&&b<u+C&&-A>-C&&-A<h+C&&E<x&&f.splice(g,1)}if(d)for(let g=f.length-1;g>=0;g--){let b=f[g];b[0]>d[0]-b[3]&&b[0]<d[3]+b[3]&&b[2]>-1&&b[1]-b[3]<11&&f.splice(g,1)}let _=i.site.boxes.find(g=>g[6]==="road"),m=c?[c[0],c[2],c[3],c[5]]:[-6,-10,u+6,h+6],p=i0(m,_?[_[2],_[5]]:[m[1]-17,m[1]-1],t,e.road);for(let g of[...p.group.children])n.add(g);let v=(m[0]+m[2])/2,M=-m[3]/2,y=p.trees.filter(([g,b])=>b>14&&Math.hypot(g-v,-b-M)<125&&(g<m[0]-6||g>m[2]+2||b>m[3]+3)).sort((g,b)=>Math.hypot(g[0]-v,-g[1]-M)-Math.hypot(b[0]-v,-b[1]-M)).slice(0,t?5:8),S=p.trees.filter(g=>!y.includes(g)).map(([g,b,E])=>[g,-b,21*E,r()*6.28]);y.forEach(([g,b,E],A)=>l.push(...xc(a,g,-b,15*E+2,10*E+2,r,["#84955c","#73854f","#8c9a62"][A%3])));let w=t?150:240;for(let g=0;g<w;g++){let b=g*2.39996,E=p.edge+40+r()*260;S.push([v+Math.cos(b)*E,M+Math.sin(b)*E,24+r()*14,b])}for(let g of[0,1]){let b=S.filter((F,B)=>B%2===g),E=new Mn(1,1);E.translate(0,.47,0);let A=E.attributes.uv;for(let F=0;F<4;F++)A.setX(F,A.getX(F)*.5+g*.5);let T=new ni(E,s.far,b.length),C=new Wt,L=new Ie,I=new un,N=new yt;b.forEach(([F,B,V,H],G)=>{L.setFromEuler(I.set(0,-H-Math.PI/2+(r()-.5)*.5,0)),T.setMatrixAt(G,C.compose(new U(F,-.3,B),L,new U(V*(r()<.5?1:-1),V*(.7+.5*r()),V))),T.setColorAt(G,N.setRGB(.92+.16*r(),.95,.84).multiplyScalar(.8+.45*r()))}),T.name="belt",T.userData.far=!0,n.add(T)}for(let[g,b]of[[o,!1],[a,!0]])for(let{slot:E,geometry:A}of g.meshes(!1)){let T=new Qt(A,E==="leaf"?s.leaf:s.bark);T.castShadow=!0,T.receiveShadow=!0,T.name=`garden-${E}`,T.userData.far=b,n.add(T)}for(let[g,b]of[[f,!1],[l,!0]])if(g.length){let E=new ni(D1(),s.crown,g.length),A=new Wt,T=new Ie,C=new un;g.forEach(([L,I,N,F,B],V)=>{T.setFromEuler(C.set((r()-.5)*2.2,r()*6.28,(r()-.5)*1.4)),E.setMatrixAt(V,A.compose(new U(L,I,N),T,new U(F*1.5,F*1.5,F*1.5))),E.setColorAt(V,B)}),E.castShadow=E.receiveShadow=!0,E.name="crowns",E.userData.far=b,E.geometry.setAttribute("aOut",new Ni(new Float32Array(g.flatMap(L=>L[5])),4)),n.add(E)}return n}var Bt=i=>document.getElementById(i),Nn=i=>{var t;try{(t=window.BricksBridge)==null||t.postMessage(JSON.stringify(i))}catch{}},m0,Uu=(m0=window.matchMedia)==null?void 0:m0.call(window,"(prefers-reduced-motion: reduce)").matches,Fu=/[?&]shared(&|=|$)/.test(location.search);Fu&&document.body.classList.add("shared");var ci=new Set,Ec={out:i=>1-Math.pow(1-i,3),inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,back:i=>1+(1.45+1)*Math.pow(i-1,3)+1.45*Math.pow(i-1,2)};function Vr(i,t,{e=Ec.inOut,delay:n=0,done:s,cast:r=!1}={}){let o={t:-n,dur:Uu?.001:i,fn:t,e,done:s,cast:r};return ci.add(o),o}function U1(i){var t;for(let e of[...ci]){if(e.t+=i,e.t<0)continue;e.cast&&(Ct.shadowMap.needsUpdate=!0);let n=Math.min(1,e.t/e.dur);e.fn(e.e(n)),n>=1&&(ci.delete(e),(t=e.done)==null||t.call(e))}}var qe=(i,t,e)=>i+(t-i)*e,qs=Bt("stage"),Ct=new Yl({antialias:!1,powerPreference:"high-performance"}),ps=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||Math.min(screen.width,screen.height)<600,g0=window.devicePixelRatio||1,Tu=Math.min(g0,2),yc=[{scale:1},{scale:.86},{scale:.74},{scale:.64,shade:!1},{scale:.52,shade:!1,glow:!1}],ds=new hc(yc.length,ps?1:0);Ct.setPixelRatio(Tu);Ct.info.autoReset=!1;Ct.shadowMap.enabled=!0;Ct.shadowMap.autoUpdate=!1;Ct.shadowMap.type=Rs;Yt.tonemapping_pars_fragment=Yt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0.0, 1.0);
  c = pow(c, vec3(1.32)) * 1.16;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return clamp(mix(vec3(l), c, 1.2), 0.0, 1.0);
}`);Ct.toneMapping=bo;Ct.toneMappingExposure=1;Ct.outputColorSpace=Te;qs.appendChild(Ct.domElement);var Re=new di,At=new vn(40,1,.3,4e3),de=new jl(At,Ct.domElement);de.enableDamping=!0;de.dampingFactor=.08;de.minPolarAngle=.12;de.maxPolarAngle=1.42;de.enablePan=!0;de.screenSpacePanning=!0;var Ye=null;if(!/[?&]plain(&|$)/.test(location.search))try{Ye=new mc(Ct,{phone:ps})}catch{Ye=null}function Tc(){if(!Ye)return;let i=yc[ds.level];Ye.shade=i.shade!==!1&&!/[?&]noao(&|$)/.test(location.search),Ye.glow=i.glow!==!1,Ye.size(qs.clientWidth*Ct.getPixelRatio(),qs.clientHeight*Ct.getPixelRatio(),i.scale)}function Wo(i=At){Ct.info.reset();let t=Ct.shadowMap.needsUpdate&&bi;if(t&&Ys(null),Ye)try{let e=Xt==="walk";Ye.render(Re,i,{exposure:Ct.toneMappingExposure,shade:e?.75:.6,glow:e?.055:.035,vig:e?.2:.06})}catch{Ye=null,Ct.setRenderTarget(null)}Ye||Ct.render(Re,i),t&&Ys(bi)}Le.gain.value=1.9;var Ou=new Qt(new ts(1500,48,24),Su());Ou.renderOrder=-1;Re.add(Ou);Re.fog=new ro("#EDE6DA",260,900);var Si=new Qt(new ho(1,64),new dn({color:"#8f9c63",roughness:1}));Si.rotation.x=-Math.PI/2;Si.position.y=-.2;Si.receiveShadow=!0;Re.add(Si);var Ws={day:null,dusk:null};function o0(i){let t=new Us(Ct),e=new di,n=new ts(40,32,16),s={};for(let c of["top","horizon","bottom","cloudLit","cloudShade"])s[c]=Le[c].value.clone(),Le[c].value.set(i[c]);let r=Le.disc.value;Le.disc.value=.25;let o=Le.gain.value;Le.gain.value=1;let a=new Qt(n,Su());e.add(a);let l=t.fromScene(e,.01,1,100);for(let c in s)Le[c].value.copy(s[c]);return Le.disc.value=r,Le.gain.value=o,n.dispose(),a.material.dispose(),t.dispose(),l.texture}var Ne=new xo("#FFF4E2",3.2);Ne.castShadow=!0;Ne.shadow.mapSize.set(ps?2048:4096,ps?2048:4096);Ne.shadow.bias=-8e-5;Ne.shadow.normalBias=.05;Ne.shadow.radius=2;Re.add(Ne,Ne.target);var he=up(Ct,{quick:ps}),x0=Si.material,Yo=he.grass.clone();x0.color.set("#c3bda6");Yo.color.set("#b9b493");Yo.normalScale.setScalar(.35);n0(Yo);Si.material=Yo;var ai=new Qt(new mo(.42,.56,48),new In({color:"#ffd48a",transparent:!0,opacity:.85,depthWrite:!1,side:me}));ai.rotation.x=-Math.PI/2;ai.renderOrder=10;ai.visible=!1;Re.add(ai);var Hi=[],it=new pc(At,Ct.domElement,Bt("stick"),()=>Hi),gt=null,wt=null,Xt="outside",ke=-1,Se=!1,Sn=!1,Au=new Map,F1=3/9.5;function Bu(){let i=qs.clientWidth,t=qs.clientHeight;Ct.setSize(i,t,!1),At.aspect=i/t,Xt==="walk"&&it.active&&(At.fov=Cu()),At.updateProjectionMatrix(),Tc(),ms()}window.addEventListener("resize",Bu);function O1(i,t={}){var e;try{if(!i||!Array.isArray(i.floors)||!i.floors.length)throw new Error("no floors");let n=!!(t.keep&&wt&&gt);Zs(),b0(),bi=null,vc="",wt&&(Re.remove(wt.root),V1(wt.root)),gt=i,Cp(gt);let s=xp(gt),r=new ec(gt);wt=Np(gt,he,{place:s.place,points:r}),wt.points=r,wt.garden=r0(gt,ps,he),wt.site.add(wt.garden),Re.add(wt.root),Hi=[...wt.floors],gt.roof.walk&&Hi.push({F:{index:gt.floors.length,label:"Terrace",base:gt.roof.base,walk:gt.roof.walk,rooms:gt.roof.rooms,stairRoom:gt.roof.stairRoom,stair:null},group:wt.roof}),G1(),B1(s,r),Z1(),Bt("name").textContent=t.title||gt.name||"Your house",Bt("sub").textContent=`${gt.floors.length===1?"1 floor":`${gt.floors.length} floors`} \xB7 ${Math.round(gt.footprint.width)}' \xD7 ${Math.round(gt.footprint.depth)}'${gt.elevation?` \xB7 ${gt.elevation.name}`:""}`;let o=ku(),a=t.palette||localStorage.getItem(`bricks3d.palette.${((e=gt.elevation)==null?void 0:e.id)||""}`),l=mn.find(h=>h.id===a);Hu(l?l.id:o?"style":mn[0].id,!1),L0(),Bt("front").hidden=Fu||!gt.elevation,Bu(),Ct.shadowMap.needsUpdate=!0,qo=performance.now()+2500,Bt("restyle").hidden=!0,clearTimeout(Lu);let c=!1,u=()=>{c||gt!==i||(c=!0,qo=performance.now()+1500,ms(3e3),n?(Bt("loading").classList.add("gone"),Go(!1),li(Xt==="walk"?"outside":Xt,{fly:!1}),gt.elevation&&Un(`${gt.elevation.name}${gt.elevation.note?" \u2014 "+gt.elevation.note:""}`),setTimeout(()=>Nn({type:"settled"}),900)):S0(!!t.film))};if(bn&&(bn=null,Sn=!1),n)u();else{Br=!!t.film,Sn=!0,zu(),Se&&$o(!1);let h=null;try{Ct.setRenderTarget(Ye?Ye.main:null),h=Ct.compileAsync(Re,At)}catch{}Ct.setRenderTarget(null),h?(h.then(u,u),setTimeout(u,5e3)):u()}return Nn({type:"ready",floors:gt.floors.length}),{ok:!0}}catch(n){return Nn({type:"error",error:String(n&&n.message||n)}),{ok:!1,error:String(n&&n.message||n)}}}var Or=0;function B1(i,t){Or=0,Ru();let e=r=>{let o=new yt(r);return[o.r,o.g,o.b].map(a=>a*Math.PI*De.env)},n=Ne.position.clone().sub(Ne.target.position).normalize(),s=new yt(De.sunC);Be.uniforms.uSkyE.value=.72*Math.PI*De.env*.62,_p(i,t,{tris:new Float32Array(0),lamps:Pp(gt),rooms:yp(gt),open:5,sun:{dir:[n.x,n.y,n.z],e:De.sun,colour:[s.r,s.g,s.b]},sky:{top:e(De.top),horizon:e(De.horizon),ground:e(De.bottom)},passes:5,rays:ps?69:111},()=>{Ru(),Or||Vr(.9,r=>{Or=r})})}var ki=new Map,Xs=null,Yn=null,wu=null,oi=null;function Ru(){for(let i of ki.values())i.rt.dispose();ki.clear(),Xs=Yn=null,Be.uniforms.uProbe.value=0;for(let i of No)i.envMap=null}function z1(i,t,e){let n=i.F.rooms[t],s=`${i.F.index}:${t}:${Se}`,r=Be.uniforms;if(Xs===s){r.uProbe.value=Math.min(1,r.uProbe.value+e*3);return}let o=ki.get(s);if(o){if(r.uProbe.value-=e*7,Xs&&r.uProbe.value>0)return;r.uProbe.value=0,Xs=s,Yn=null,ki.delete(s),ki.set(s,o);for(let l of No)l.envMap=o.rt.texture,l.envMapIntensity=1;r.uRoomE.value=o.E,r.pAt.value.copy(o.at),r.pMin.value.set(n.x+.37,i.F.base,-(n.z+n.d)+.37),r.pMax.value.set(n.x+n.w-.37,i.F.base+9.5,-n.z-.37);return}if(oi||(oi=new ss(.2,2e3,new Ns(256,{type:on}))),(!Yn||Yn.key!==s)&&(Yn={key:s,side:0,rooms:_0(i.F,n.x+n.w/2,n.z+n.d/2)},oi.position.set(n.x+n.w/2,i.F.base+4.6,-(n.z+n.d/2)),oi.coordinateSystem!==Ct.coordinateSystem&&(oi.coordinateSystem=Ct.coordinateSystem,oi.updateCoordinateSystem()),oi.updateMatrixWorld(!0)),Yn.side<6){let l=r.uProbe.value,c=ai.visible;r.uProbe.value=0,ai.visible=!1,Ys(Yn.rooms),Ct.setRenderTarget(oi.renderTarget,Yn.side++),Ct.render(Re,oi.children[Yn.side-1]),Ct.setRenderTarget(null),r.uProbe.value=l,ai.visible=c,Ys(bi);return}wu||(wu=new Us(Ct));let a=wt.points.meter(wt.points.room(i.F,t));if(ki.set(s,{rt:wu.fromCubemap(oi.renderTarget.texture),at:oi.position.clone(),E:a?a[0]*Mc(r.uDay.value)+a[1]*Mc(r.uLamp.value):1}),ki.size>5){for(let[l,c]of ki)if(l!==Xs&&l!==s){c.rt.dispose(),ki.delete(l);break}}}var bi=null,vc="";function _0(i,t,e){let n=new Map,s=yu(i,t,e),r=i.rooms.findIndex(o=>o.type==="stairs");if(n.set(i.index,s),r>=0&&s.has(r)||it.onStair||it.guiding||i.index>=gt.floors.length)for(let o of[i.index-1,i.index+1]){let a=wt.floors[o]&&wt.floors[o].F,l=a&&a.rooms.find(c=>c.type==="stairs");l&&n.set(o,yu(a,l.x+l.w/2,l.z+l.d/2))}return n}var k1=new Set(["rug","metal","matt","gloss"]);function Ys(i){let t=Xt==="walk"||Xt==="outside";for(let e of wt.floors){let n=i&&i.get(e.F.index),s=e.F.items&&wt.points;for(let r of e.furniture.children){let o=r.userData;s?i?r.visible=o.room!=null&&!!n&&n.has(o.room):r.visible=o.fan?t:o.room==null&&(t||!o.hang)&&!(Xt==="outside"&&k1.has(r.name)):r.visible=!i||!!n}e.interior.visible=!i||!!n,e.ceil&&(e.ceil.visible=t&&(!i||!!n))}}function v0(){if(Xt==="walk"&&it.active&&it.floor){let i=At.position,t=it.floor.F,e=`${t.index}:${Math.floor(i.x*2)}:${Math.floor(i.z*2)}:${it.onStair||it.guiding?1:0}`;if(e===vc)return;vc=e,bi=_0(t,i.x,-i.z),Ys(bi)}else bi&&(bi=null,vc="",Ys(null))}var yi=1,Mc=i=>.2126*i.r+.7152*i.g+.0722*i.b;function H1(i){let t=Be.uniforms,e=Xt==="walk"&&it.active,n=Xt==="dollhouse"?.45:1;t.uBaked.value+=(Or*n-t.uBaked.value)*Math.min(1,i*5);let s=gt.camera.radius,r=Math.hypot(At.position.x-gt.footprint.width/2,At.position.z+gt.footprint.depth/2);Re.fog.near=r+s*.9,Re.fog.far=r+s*10.5,Re.fog.color.copy(Le.horizon.value).multiplyScalar(Le.gain.value*.96),fs.uHouse.value.set(gt.footprint.width/2,0,-gt.footprint.depth/2),fs.uClear.value=Xt==="walk"&&it.active?-1:s*.45;let o=(Se?kr.exp:De.exp)*(Xt==="dollhouse"?1.2:1);if(Xt==="walk"&&Or){let a=At.position,l=wt.floors.find(h=>a.y>h.F.base&&a.y<h.F.base+9.6),c=l?l.F.rooms.findIndex(h=>a.x>h.x&&a.x<h.x+h.w&&-a.z>h.z&&-a.z<h.z+h.d):-1;!e&&c<0&&l===wt.floors[0]&&(o*=1+1.4*Math.max(0,Math.min(1,(7-a.z)/6)));let u=c>=0?wt.points.meter(wt.points.room(l.F,c)):null;u&&e&&!ci.size&&!it.guiding&&!wt.points.job&&z1(l,c,i),u&&(o=Math.max(o*.9,Math.min(o*7,sM/Math.max(.05,u[0]*Mc(t.uDay.value)+u[1]*Mc(t.uLamp.value)))))}if(!e&&(Xs||Yn)){Xs=Yn=null,t.uProbe.value=0;for(let a of No)a.envMap=null}yi+=(o-yi)*Math.min(1,i*(o<yi?2.6:1.7)),Ct.toneMappingExposure=yi,fs.uOut.value=Math.min(1,Math.pow((Se?kr.exp:De.exp)/yi,.7))}function V1(i){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function G1(){let i=gt.footprint.width,t=gt.footprint.depth,e=Math.max(i,t)*1.4+20,n=gt.camera.radius;{let r=n*12,o=Si.geometry,a=o.attributes.uv,l=o.attributes.position;Si.scale.setScalar(r);for(let c=0;c<l.count;c++)a.setXY(c,l.getX(c)*r*.6,l.getY(c)*r*.6);a.needsUpdate=!0}Si.position.set(i/2,-.2,-t/2),Re.fog.near=n*1.8,Re.fog.far=n*9,Ne.position.set(i/2-e*1.55,e*2.5*(Se?kr.sunH:De.sunH),-t/2+e*2.15),Le.sunDir.value.copy(Ne.position).sub(new U(i/2,0,-t/2)).normalize(),Ne.target.position.set(i/2,0,-t/2);let s=Ne.shadow.camera;s.left=s.bottom=-e,s.right=s.top=e,s.near=e*.8,s.far=e*7,s.updateProjectionMatrix()}function y0(i,{lift:t=0,open:e=!1}={}){let n=gt.footprint.width,s=gt.footprint.depth,r=gt.heights.plinth+gt.floors.length*gt.heights.floor+(e?-5:3)+t,o=[];for(let y of[-1,n+1])for(let S of[0,r])for(let w of[1,-s-1])o.push(new U(y,S,w));let a=Math.max(1,qs.clientHeight),l=a<500,c=1-2*(l?70:100)/a,u=-1+2*(l?96:146)/a,h=-.9,f=Math.max(1,qs.clientWidth),d=e&&gt.floors.length>1?1-152/f:.9,x=At.clone();x.fov=40,x.aspect=At.aspect,x.updateProjectionMatrix();let _=i.clone().normalize(),m=new U(n/2,r*.42,-s/2),p=y=>{x.position.copy(m).addScaledVector(_,y),x.lookAt(m),x.updateMatrixWorld();let S=1/0,w=-1/0,g=1/0,b=-1/0;for(let E of o){let A=E.clone().project(x);S=Math.min(S,A.x),w=Math.max(w,A.x),g=Math.min(g,A.y),b=Math.max(b,A.y)}return{x0:S,x1:w,y0:g,y1:b}},v=y=>y.x0>=h&&y.x1<=d&&y.y0>=u&&y.y1<=c,M=10;for(let y=0;y<2;y++){let S=5,w=3e3;for(let I=0;I<40;I++){let N=(S+w)/2;v(p(N))?w=N:S=N}M=w;let g=p(M),b=(g.x0+g.x1)/2-(h+d)/2,E=(g.y0+g.y1)/2-(c+u)/2,A=new U().setFromMatrixColumn(x.matrixWorld,0),T=new U().setFromMatrixColumn(x.matrixWorld,1),C=Math.tan(Oi.degToRad(x.fov)/2)*M,L=C*x.aspect;m=m.clone().addScaledVector(A,b*L).addScaledVector(T,E*C)}return{pos:m.clone().addScaledVector(_,M),target:m}}var M0=()=>y0(new U(.52,.17,.84)),xn=null;function Zs(){if(!xn)return;let i=xn;xn=null,ci.delete(i.tw),i.undo&&i.undo()}function bc(i,t,{e,done:n,undo:s}={}){Zs();let r=()=>{xn=null,n&&n()},o=xn={tw:Vr(i,t,{e,done:r}),undo:s,skip:()=>{xn===o&&(ci.delete(o.tw),t(1),r())}}}function a0(i,t,e=1.1,n){let s=At.position.clone(),r=de.target.clone(),o=At.fov;bc(e,a=>{At.position.lerpVectors(s,i,a),de.target.lerpVectors(r,t,a),At.lookAt(de.target),At.fov!==40&&(At.fov=qe(o,40,a),At.updateProjectionMatrix())},{done:n})}de.addEventListener("start",()=>{!Sn&&Xt!=="walk"&&Zs()});var Vo=new Map;function l0(i,t,e){let n=Vo.get(i),s=i.position.y;n&&ci.delete(n),i.visible=!0,Vo.set(i,Vr(.7,r=>{i.position.y=qe(s,t,r)},{cast:!0,done:()=>{Vo.delete(i),e&&e()}}))}function b0(){for(let i of Vo.values())ci.delete(i);Vo.clear()}var bn=null,W1=new Set(["ext","int"]);function zu(){bn&&bn.rig&&bn.end();let i=new Ce,t=[],e=[],n=[],s=gt.floors.length;gt.floors.forEach((M,y)=>{let S=[],w=gt.footprint.width,g=gt.footprint.depth,b=[];for(let I of M.rooms)for(let N of[I.x,I.x+I.w])for(let F of[I.z,I.z+I.d])b.push([N,F,(N<.2||N>w-.2?1:0)+(F<.2||F>g-.2?1:0)]);b.sort((I,N)=>N[2]-I[2]);let E=M.rooms.filter(I=>I.type==="balcony"&&/terrace/i.test(I.name));for(let[I,N]of b)S.every(F=>Math.hypot(F[0]-I,F[1]-N)>7.5)&&!E.some(F=>I>F.x-.1&&I<F.x+F.w+.1&&N<F.z+F.d-.1&&N>F.z-.1)&&S.push([I,N]);let A=new ni(new Ki(.7,1,.7).translate(0,.5,0),he.concrete,S.length),T=new Wt,C=y?M.base:0,L=M.base+gt.heights.floor-C;S.forEach(([I,N],F)=>A.setMatrixAt(F,T.makeScale(1,L,1).setPosition(I,0,-N))),A.position.y=C,A.castShadow=A.receiveShadow=!0,A.frustumCulled=!1,i.add(A),t.push(A)});let r=new Map,o=(M,y)=>{if(r.has(M))return;let S=new Qt(y,M);S.scale.setScalar(1e-5),S.receiveShadow=!0,r.set(M,S),i.add(S)};wt.root.add(i);let a=(M,y,S,w=Ec.out)=>{e.push({t:M,d:y,f:S,e:w,x:-1}),S(0)},l=(M,y)=>a(y,.01,S=>{for(let w of M)w.visible=S>.5}),c=(M,y,S)=>a(y,S,w=>{M.visible=w>0,M.scale.y=Math.max(.001,w)}),u=M=>{let y=[];return M.traverse(S=>{S.isMesh&&y.push(S)}),y},h=.5,[f,...d]=wt.roof.children,x=M=>M.content.children.filter(y=>y.name==="slab"||y.name==="floors"),_=wt.floors.map(M=>{let y=x(M).flatMap(u),S=y.map(g=>g.material);y.forEach(g=>{o(g.material,g.geometry),o(he.concrete,g.geometry),g.material=he.concrete});let w=()=>y.forEach((g,b)=>{g.material=S[b]});return n.push(w),w});wt.floors.forEach((M,y)=>{c(t[y],h,.6),y&&l(x(M),h-.12),h+=.72}),l([f],h-.12);let m=h+.15;h=m;let p=[];wt.floors.forEach((M,y)=>{let S=M.content.children.filter(E=>!x(M).includes(E)),w=[M.interior,...Object.values(M.facades)];for(let E of w){let A=u(E).filter(N=>W1.has(N.userData.material)),T=u(E).filter(N=>!A.includes(N));A.forEach(N=>{o(he.brick,N.geometry);for(let F of[N.material].flat())o(F,N.geometry)});let C=A.map(N=>N.material),L=T.map(N=>N.visible);A.forEach(N=>{N.material=Array.isArray(N.material)?[he.brick,he.brick]:he.brick});let I=()=>{A.forEach((N,F)=>{N.material=C[F]}),T.forEach((N,F)=>{N.visible=L[F]}),E.scale.y=1,E.visible=!0};T.forEach(N=>{N.visible=!1}),c(E,h,.75),n.push(I),p.push({i:y,g:E,done:I})}let g=S.filter(E=>!w.includes(E)&&!E.userData.room),b=g.map(E=>E.visible);g.forEach(E=>{E.visible=!1}),n.push(()=>g.forEach((E,A)=>{E.visible=b[A]})),p.push({i:y,g:null,done:()=>g.forEach((E,A)=>{E.visible=b[A]})}),h+=.62});let v=h+.35;h=v,l(d,h);for(let M=s-1;M>=0;M--)for(let y of["back","left","right","front",null]){let S=wt.floors[M],w=p.filter(g=>g.i===M&&(y?g.g===S.facades[y]:g.g===S.interior||!g.g));w.length&&(a(h,.01,g=>{g>.5&&(w.forEach(b=>b.done()),y||_[M]())}),h+=.17)}return l([],h),a(h,.01,M=>{i.visible=M<.5}),bn={rig:i,steps:e,len:h+.5,marks:[["frame",0],["walls",m],["finish",v]],at:"",set(M){for(let y of this.steps){let S=Math.max(0,Math.min(1,(M-y.t)/y.d));S!==y.x&&(y.x=S,y.f(y.e(S)))}for(let[y,S]of this.marks)M>=S&&this.marks.findIndex(w=>w[0]===y)>this.marks.findIndex(w=>w[0]===this.at)&&(this.at=y,Nn({type:"film",at:y}))},end(){this.set(1e6),n.forEach(M=>M()),wt.root.remove(i),t.forEach(M=>{M.geometry.dispose(),M.dispose()}),this.rig=null}},Ct.shadowMap.needsUpdate=!0,bn}function S0(i=!1){Sn=!0;let t=bn&&bn.rig?bn:zu();de.enabled=!1,Go(!0),setTimeout(()=>Bt("loading").classList.add("gone"),150);let e=M0(),n=e.pos.distanceTo(e.target),s=Math.atan2(e.pos.x-e.target.x,e.pos.z-e.target.z),r=(e.pos.y-e.target.y)/n,o=s-(i?1.75:.7),a=t.len*(i?1.35:.62);bc(a,c=>{t.set(c*t.len);let u=Ec.inOut(c),h=qe(o,s,u),f=qe(r+.2,r,u),d=n*qe(1.06,1,u),x=Math.sqrt(Math.max(0,1-f*f));At.position.set(e.target.x+Math.sin(h)*x*d,e.target.y+f*d,e.target.z+Math.cos(h)*x*d),de.target.copy(e.target),At.lookAt(e.target)},{e:c=>c,done:()=>{if(t.end(),bn=null,Sn=!1,de.enabled=!0,At.position.copy(e.pos),de.target.copy(e.target),At.lookAt(e.target),Ct.shadowMap.needsUpdate=!0,qo=performance.now()+1500,ms(3e3),Br||(Go(!1),Un(gt.floors.length>1?"Tap Rooms to see inside every floor":"Tap Rooms to see inside")),li("outside",{fly:!1}),Br&&Go(!0),Nn({type:"settled"}),i){let c=performance.now(),u=gt,h=()=>{if(!(gt!==u||!Br||bn||performance.now()-c>4e4)){if(!Or)return setTimeout(h,200);Se||$o(!0)}};h(),Nn({type:"film",at:"done"})}}}),xn.tw.cast=!0}function X1(){!wt||Sn||(Xt!=="outside"&&li("outside",{fly:!1}),Se&&$o(!1),Zs(),zu(),S0(!0))}var Br=!1;function q1(i){Br=!!i,wt&&!Sn&&Go(Br)}var w0=["outside","dollhouse","walk"];function E0(i){let t=document.querySelector(".modes");t.style.setProperty("--at",String(Math.max(0,w0.indexOf(i))));for(let e of t.querySelectorAll("button"))e.classList.toggle("on",e.dataset.mode===i),e.setAttribute("aria-selected",String(e.dataset.mode===i));document.body.dataset.mode=i,Gr()}function li(i,{fly:t=!0}={}){if(w0.includes(i)||(i="dollhouse"),!(i==="walk"&&Xt==="walk"&&(it.active||xn))){if(Zs(),ms(1500),Xt=i,E0(i),C0(i==="dollhouse"),i==="walk")return Zo();if(K1(!t),v0(),T0(),de.enabled=!0,A0(),t){let n=M0();if(i==="dollhouse"){let s=ke>=0?wt.floors[ke].F:null,r=y0(s?new U(.12,1.5,.62):new U(.34,.95,.86),{lift:s?0:(wt.floors.length-1)*12,open:!0});if(s){let o=s.base+2-r.target.y;r.target.y+=o,r.pos.y+=o}a0(r.pos,r.target)}else a0(n.pos,n.target)}}}function T0(){let i=Xt==="walk"||Xt==="outside";Ys(bi),Si.material=i?Yo:x0;for(let t of wt.garden.children)t.userData.far&&(t.visible=i)}function A0(){let i=wt.floors.length,t=Xt==="dollhouse"&&i>1&&ke<0?12:0;wt.floors.forEach((n,s)=>{let r=ke>=0&&s>ke&&Xt!=="walk";l0(n.group,r?70+s*10:s*t,()=>{n.group.visible=!r})});let e=Xt==="dollhouse"||ke>=0;l0(wt.roof,e?80:i*t,()=>{wt.roof.visible=!e})}var Y1=(i,t)=>t===0?"G":String(t);function Z1(){let i=Bt("floors");if(i.innerHTML="",gt.floors.length<2){i.hidden=!0;return}i.hidden=Xt==="walk";let t=document.createElement("span");t.className="lift-slider";let e=document.createElement("span");e.className="lift-name",i.append(t,e);let n=(s,r,o)=>{let a=document.createElement("button");a.innerHTML=s,a.dataset.i=r,a.dataset.label=o,a.setAttribute("aria-label",o),a.onclick=()=>R0(r),i.appendChild(a)};n('<svg viewBox="0 0 24 24"><path d="M12 3.5 20 7.5 12 11.5 4 7.5z"/><path d="M4 12 12 16 20 12"/><path d="M4 16.5 12 20.5 20 16.5"/></svg>',-1,"All floors");for(let s=gt.floors.length-1;s>=0;s--)n(Y1(gt.floors[s].label,s),s,String(gt.floors[s].label).split(" \u2014 ")[0]);zr(!1)}function zr(i=!0){let t=Bt("floors"),e=[...t.querySelectorAll("button")];if(!e.length)return;let n=e.findIndex(r=>Number(r.dataset.i)===ke);e.forEach((r,o)=>r.classList.toggle("on",o===n)),t.style.setProperty("--at",String(Math.max(0,n)));let s=t.querySelector(".lift-name");s&&n>=0&&(s.textContent=e[n].dataset.label,s.classList.remove("flash"),i&&(s.offsetWidth,s.classList.add("flash")))}function R0(i){if(ke=gt.floors.length===1?-1:i,zr(),Xt==="walk"){let t=wt.floors[Math.max(0,i)],e=P0(t.F);it.enter(t,e,gt.heights.eye);return}li(Xt==="outside"&&i>=0?"dollhouse":Xt)}var c0=!1;function C0(i){if(i===c0)return;c0=i,he.capExt.userData.dark=i;let t=new yt("#3A3531"),e=he.capExt.color.clone(),n=he.capInt.color.clone(),s=i?t:he.ext.color.clone(),r=i?t:new yt("#F6F2EA");Vr(.45,o=>{he.capExt.color.lerpColors(e,s,o),he.capInt.color.lerpColors(n,r,o)})}function $1(i){let t=Bt("here");t.textContent!==i&&(t.textContent=i,t.classList.remove("roll"),t.offsetWidth,t.classList.add("roll"))}function P0(i){let t=["living","dining","passage","master_bedroom","bedroom","kitchen"];for(let e of t){let n=i.rooms.find(s=>s.type===e);if(n)return n}return i.rooms[0]}var Zn=null;function Cu(){let i=Math.max(.3,At.aspect),t=Oi.radToDeg(2*Math.atan(Math.tan(Oi.degToRad(60)/2)/i));return Math.max(56,Math.min(77,t))}function J1(i){let t=(i.F.openings||[]).find(s=>s.main&&s.kind==="door"&&s.o==="h"&&Math.abs(s.at)<.6);if(!t)return null;let e=i.facades.front.children.find(s=>s.userData.material==="teak"),n=-t.at;return{x:(t.a+t.b)/2,swing:(s,r)=>{if(!e)return;let o=s*(r?-1.65:1.65),a=r?t.b:t.a;e.rotation.y=o,e.position.set(a-(a*Math.cos(o)+n*Math.sin(o)),e.position.y,n-(-a*Math.sin(o)+n*Math.cos(o)))}}}function Zo(i=null,t=null,e=!1,n=null){Zs(),b0(),C0(!1),Xt="walk",T0(),E0("walk");let s=t!=null?t:Math.max(0,ke);wt.floors.forEach(p=>{p.group.visible=!0,p.group.position.y=0}),wt.roof.visible=!0,wt.roof.position.y=0;for(let p of wt.floors)for(let v of Object.values(p.facades))v.scale.y=1,Au.set(v,1);Zn={pos:At.position.clone(),target:de.target.clone()},de.enabled=!1;let r=wt.floors[s],o=i||P0(r.F),a=r.F.base+gt.heights.eye,l=it.bestSpot(r.F,o)||{x:o.x+o.w/2,pz:o.z+o.d/2,yaw:0},c=()=>{it.enter(r,o,gt.heights.eye),Ct.shadowMap.needsUpdate=!0,j1(),n&&n()},u=At.fov,h=s===0&&(e||!i)&&J1(r);Ct.shadowMap.needsUpdate=!0;let f=h&&it.route(r.F,it.nearestFree(r.F,h.x,2.2),[l.x,l.pz]),d=-1,x=p=>{Math.abs(p-d)<.02&&p!==0||(d=p,h.swing(p,l.x<h.x),Ct.shadowMap.needsUpdate=!0)},_=(p,v,M)=>new U(p,v,M),m=_(l.x-Math.sin(l.yaw)*6,a+6*Math.tan(it.tiltFor(o)),-l.pz-Math.cos(l.yaw)*6);if(f){let p=[Zn.pos,_(h.x+1,a+3,19),_(h.x,a+.4,7),_(h.x,a,1.4),...f.map(([T,C])=>_(T,a,-C)),_(l.x,a,-l.pz)].filter((T,C,L)=>!C||T.distanceTo(L[C-1])>.6),v=new fo(p,!1,"centripetal"),M=Zn.target.clone(),y=_(h.x,a-.3,0),S=new U,w=_(l.x,a-.5,-l.pz),g=(T,C,L)=>{let I=Math.max(0,Math.min(1,(L-T)/(C-T)));return I*I*(3-2*I)},b=v.getLength(),E=(b-Zn.pos.distanceTo(p[1]))/b,A=T=>T<.32?(1-E)*g(0,.36,T)/g(0,.36,.32):1-E+E*(1-Math.pow(1-(T-.32)/.68,1.5));bc(5.2,T=>{let C=A(T);v.getPointAt(Math.min(1,C),At.position);let L=At.position.z,I=g(16,3,L);S.lerpVectors(M,y,g(0,.3,T)),S.lerp(w,g(8,-1,L)),S.lerp(m,g(.72,1,T)),S.distanceTo(At.position)<1.5&&S.copy(m),At.lookAt(S),x(L>-3.5?I:1-g(.8,.98,T)),At.fov=qe(u,Cu(),g(0,.6,T)),At.updateProjectionMatrix()},{e:T=>T,done:()=>{x(0),c()},undo:()=>x(0)}),Un("Tap to step straight in")}else{let p=_(l.x,a,-l.pz),v=At.quaternion.clone(),M=new Wt().lookAt(p,m,D0),y=new Ie().setFromRotationMatrix(M);bc(1.1,S=>{At.position.lerpVectors(Zn.pos,p,S),At.quaternion.slerpQuaternions(v,y,S),At.fov=qe(u,Cu(),S),At.updateProjectionMatrix()},{done:c})}Bt("labels").innerHTML=""}function j1(){document.body.classList.add("walking"),Bt("walkui").hidden=!1,I0(),Un("Tap a room, or tap the floor, to walk there")}var Pu=null;function I0(){let i=Bt("goto");i.innerHTML="";let t=it.floor;if(Pu=t,!t)return;let e=it.roomHere(),n=(o,a,l="")=>{let c=document.createElement("button");c.textContent=o,l&&(c.className=l),c.style.setProperty("--i",String(i.children.length)),c.onclick=a,i.appendChild(c)},s=t.F.rooms.filter(o=>o.type!=="stairs"&&o.w*o.d>=12).sort((o,a)=>(o.type==="living"?-1:0)-(a.type==="living"?-1:0)||o.name.localeCompare(a.name));for(let o of s)n(o.name,()=>Q1(o),e&&e.name===o.name?"on":"");let r=Hi.indexOf(t);it.stairUp(t)&&Hi[r+1]&&n(`\u2191 ${String(Hi[r+1].F.label).split(" \u2014 ")[0]}`,()=>Iu(!0),"floor"),it.stairDown(t)&&Hi[r-1]&&n(`\u2193 ${String(Hi[r-1].F.label).split(" \u2014 ")[0]}`,()=>Iu(!1),"floor")}function Q1(i){let t=it.floor.F,e=it.camera.position,n=it.bestSpot(t,i),s=n?[n.x,n.pz]:it.nearestFree(t,i.x+i.w/2,i.z+i.d/2),r=it.route(t,[e.x,-e.z],s);if(!r)return Un(`No way through to the ${i.name.toLowerCase()} from here`);let o=()=>{n&&(it.turn=n.yaw,it.look.toPitch=it.tiltFor(i))};it.goTo(r,o)?Un(`Walking to the ${i.name.toLowerCase()}`):o()}function Iu(i){let t=i?it.stairUp():it.stairDown();if(!t)return;let e=it.floor.F,n=it.camera.position,s=i?t.foot:t.head,r=it.route(e,[n.x,-n.z],s),o=()=>{it.climb(i)&&Un(i?`Climbing \u2014 ${t.report?t.report.risers:""} steps, turning on the landing`:"Going down")};if(!r||Math.hypot(s[0]-n.x,s[1]+n.z)<5&&fc(e.walk,[n.x,-n.z],s))return o();it.goTo(r,o),Un("Walking to the stair")}function K1(i=!0){let t=()=>{At.fov!==40&&(At.fov=40,At.updateProjectionMatrix()),Zn&&(At.position.copy(Zn.pos),de.target.copy(Zn.target),Zn=null),de.update()};if(!it.active){Zn&&(i?t():(de.target.copy(At.getWorldDirection(new U)).multiplyScalar(10).add(At.position),Zn=null));return}it.active=!1,it.stopAuto(),it.guide=null,it.move={x:0,y:0},document.body.classList.remove("walking"),Bt("walkui").hidden=!0,At.up.set(0,1,0),ai.visible=!1,i?t():(de.target.copy(At.getWorldDirection(new U)).multiplyScalar(10).add(At.position),Zn=null)}var Sc=new _o,Fr=null;Ct.domElement.addEventListener("pointerdown",i=>{Fr=i.isPrimary?[i.clientX,i.clientY,performance.now()]:null});Ct.domElement.addEventListener("pointerup",i=>{if(!Fr||Sn&&!bn)return;let t=Math.hypot(i.clientX-Fr[0],i.clientY-Fr[1]),e=Fr[2];if(Fr=null,t>8||performance.now()-e>450)return;if(Sn&&bn&&xn||Xt==="walk"&&xn&&!it.active)return xn.skip();let n=Ct.domElement.getBoundingClientRect();if(Xt==="walk")return tM((i.clientX-n.left)/n.width,(i.clientY-n.top)/n.height);Sc.setFromCamera(new Et((i.clientX-n.left)/n.width*2-1,-((i.clientY-n.top)/n.height)*2+1),At);let s=wt.floors.filter(o=>o.group.visible).flatMap(o=>o.pick),r=Sc.intersectObjects(s,!1)[0];if(r&&Xt==="dollhouse"){let o=r.object.userData.room;Zo(o,o.floor)}else r&&Xt==="outside"&&Un("Tap Rooms to step into one")});function tM(i,t){if(!it.active||it.guiding||!it.floor)return;Sc.setFromCamera(new Et(i*2-1,-t*2+1),At);let e=it.floor.F,n=At.position,s=Sc.ray.direction,r=qp(e,n.x,n.y,-n.z,s.x,s.y,-s.z);if(!r)return;let o=r.x,a=r.z,l=it.roomySpot(e,o,a),c=it.route(e,[n.x,-n.z],l);if(!c)return Un("Can't get there from here");let u=()=>{let h=At.position;it.sight(e,h.x,-h.z,it.yaw)<6&&(it.turn=it.bestView(e,h.x,-h.z))};it.goTo(c,u)||u()}var Nr=new Map,_c=new U;function eM(){let i=Bt("labels");if(Xt!=="dollhouse"||Sn){Nr.size&&(i.innerHTML="",Nr.clear());return}let t=Ct.domElement.clientWidth,e=Ct.domElement.clientHeight,n=[],s=ke<0&&wt.floors.length>1;for(let a of wt.floors)if(a.group.visible){if(s){n.push({key:`floor|${a.F.index}`,text:`${String(a.F.label).split(" \u2014 ")[0]} \u203A`,sub:"",tap:()=>R0(a.F.index),cls:"label floor",at:[-1.5,a.group.position.y+a.F.base+4.5,1.5],prio:0});continue}if(!(ke>=0&&a.F.index!==ke)){if(a.F.stair&&a.F.stairRoom){let l=a.F.stair,c=a.F.stairRoom;n.push({key:`stair|${a.F.index}`,text:"Stairs",sub:l.report?`${l.report.risers} steps`:"",tap:()=>nM(a.F.index),cls:"label stair",at:[c.x+c.w/2,a.group.position.y+a.F.base+6.5,-(c.z+c.d/2)],prio:-1e6})}for(let l of a.F.rooms)l.type==="stairs"||l.area<30||n.push({key:`d${a.F.index}|${l.name}|${l.x}|${l.z}`,text:l.name,sub:`${wc(l.w)} \xD7 ${wc(l.d)}`,tap:()=>{ke=a.F.index,Zo(l,a.F.index)},cls:"label",at:[l.x+l.w/2,a.group.position.y+a.F.base+1.2,-(l.z+l.d/2)],prio:-l.area*(/bath|toilet|dress|passage|store|utility|balcony|sitout/.test(l.type)?.2:1)})}}n.sort((a,l)=>a.prio-l.prio);let r=[],o=new Set;for(let a of n){o.add(a.key);let l=Nr.get(a.key);l||(l=document.createElement("button"),l.className=a.cls,l.innerHTML=a.sub?`${a.text}<small>${a.sub}</small>`:a.text,l.onclick=a.tap,i.appendChild(l),Nr.set(a.key,l),l._w=l.offsetWidth||90,l._h=l.offsetHeight||26),_c.set(a.at[0],a.at[1],a.at[2]).project(At);let c=l._w,u=l._h,h=(1-_c.y)/2*e,f=(_c.x+1)/2*t;a.prio===0&&f>-c&&f<t+c&&(f=Math.max(c/2+10,Math.min(t-c/2-10,f)));let d=_c.z<1&&f>0&&f<t&&h>74&&h<e-150,x=!1,_=0;if(d)for(_ of[l._dy||0,0,-u*.55,u*.55]){let m=[f-c/2-3,h+_-u/2-2,f+c/2+3,h+_+u/2+2];if(!r.some(p=>m[0]<p[2]&&m[2]>p[0]&&m[1]<p[3]&&m[3]>p[1])){r.push(m),l._dy=_,x=!0;break}}l._on!==x&&(l._on=x,l.style.opacity=x?"1":"0",l.style.pointerEvents=x?"auto":"none"),x&&(l.style.translate=`${f.toFixed(1)}px ${(h+_).toFixed(1)}px`)}for(let[a,l]of Nr)o.has(a)||(l.remove(),Nr.delete(a))}function wc(i){let t=Math.floor(i+1e-6),e=Math.round((i-t)*12);return e===12&&(t++,e=0),`${t}'${e?e+'"':""}`}function nM(i){let[t,e]=wt.floors[i].F.stair.foot;ke=i,Zo({name:"Staircase",type:"stairs",x:t-.5,z:e-.5,w:1,d:1},i,!1,()=>it.climb(!0))}var h0=new U;function iM(i){var t;h0.copy(At.position).sub(de.target).setY(0).normalize();for(let e of wt.floors)for(let[n,s]of Object.entries(e.facades)){let r=Up[n].dot(h0)>.18,o=Xt==="dollhouse"&&r?F1:1,a=(t=Au.get(s))!=null?t:1,l=a+(o-a)*Math.min(1,i*7);Math.abs(l-a)>.001&&(Ct.shadowMap.needsUpdate=!0),Au.set(s,l),Math.abs(l-a)>.002&&(Ct.shadowMap.needsUpdate=!0,ms(200)),s.scale.y=l;let c=l>.92;for(let u of s.children)(u.userData.material==="shade"||u.userData.material==="glass"||u.userData.material==="frame")&&(u.visible=c)}}function ku(){let i=gt&&gt.elevation;return i&&i.palette?{id:"style",name:"As designed",...i.palette}:null}function L0(){let i=Bt("palette-list");i.innerHTML="";let t=ku();for(let e of t?[t,...mn]:mn){let n=document.createElement("button");n.dataset.id=e.id,n.innerHTML=`<i style="background:${e.wall};--trim:${e.trim}"></i>${e.name}`,n.onclick=()=>Hu(e.id),i.appendChild(n)}}function Hu(i,t=!0){var s;let e=ku(),n=i==="style"&&e||mn.find(r=>r.id===i)||e||mn[0];fp(he,e&&n!==e?{...e,...n,accent:e.accent,roofColor:e.roofColor}:n);for(let r of Bt("palette-list").children)r.classList.toggle("on",r.dataset.id===n.id);try{localStorage.setItem(`bricks3d.palette.${((s=gt==null?void 0:gt.elevation)==null?void 0:s.id)||""}`,n.id)}catch{}t&&Nn({type:"palette",id:n.id})}var De={top:"#3f78b8",horizon:"#d5e2ea",bottom:"#a7aa98",cloudLit:"#ffffff",cloudShade:"#bccad8",env:1,sun:7.4,sunC:"#FFE7C4",exp:.74,sunH:.92,uDay:"#ffffff",dayK:1,lampC:"#c9dfff",lampK:.5,glassOp:.2,glow:.35,shade:.35,cove:1.1},kr={top:"#1c356f",horizon:"#b7958c",bottom:"#33353c",cloudLit:"#d99a8c",cloudShade:"#465482",env:.3,sun:.16,sunC:"#ffb48a",exp:1.8,sunH:.24,uDay:"#e6c9a8",dayK:.24,lampC:"#dfe9ff",lampK:2.4,glassOp:.24,glow:7,shade:2.6,cove:1.5},sM=2.5;{let i=()=>{Ws.day=o0(De),Ws.dusk=o0({...kr,top:"#4a4b5c",horizon:"#7d8094",cloudLit:"#8d8fae"})};i(),Ct.domElement.addEventListener("webglcontextrestored",()=>setTimeout(()=>{lp(Ct),i(),Re.environment=Se?Ws.dusk:Ws.day,Ru(),Ct.shadowMap.needsUpdate=!0},0)),Re.environment=Ws.day,Re.environmentIntensity=De.env;for(let t of["top","horizon","bottom","cloudLit","cloudShade"])Le[t].value.set(De[t]);he.f.cove.color.setScalar(De.cove),Be.uniforms.uLamp.value.set(De.lampC).multiplyScalar(De.lampK),Le.sunC.value.set(De.sunC),Ne.color.set(De.sunC),Ne.intensity=De.sun,yi=De.exp}function $o(i){if(i===Se&&!ci.size)return;Se=i,Bt("time").classList.toggle("on",Se),Bt("time-label").textContent=Se?"Daytime":"Evening";let t=Se?De:kr,e=Se?kr:De,n=Be.uniforms,s={},r={};for(let l of["top","horizon","bottom","cloudLit","cloudShade","sunC","uDay","lampC"])s[l]=new yt(t[l]),r[l]=new yt(e[l]);let o=Ne.position.y,a=o/t.sunH*e.sunH;Vr(1.8,l=>{for(let u of["top","horizon","bottom","cloudLit","cloudShade"])Le[u].value.lerpColors(s[u],r[u],l);Le.sunC.value.lerpColors(s.sunC,r.sunC,l),Le.disc.value=qe(Se?1:.5,Se?.5:1,l),Le.gain.value=qe(Se?1.9:.95,Se?.95:1.9,l),l>.5&&(Re.environment=Se?Ws.dusk:Ws.day),Re.environmentIntensity=qe(t.env,e.env,l),Ne.intensity=qe(t.sun,e.sun,l),Ne.color.lerpColors(s.sunC,r.sunC,l),Ne.position.y=qe(o,a,l),he.f.cove.color.setScalar(qe(t.cove,e.cove,l)),Le.sunDir.value.copy(Ne.position).sub(Ne.target.position).normalize(),n.uDay.value.lerpColors(s.uDay,r.uDay,l).multiplyScalar(qe(t.dayK,e.dayK,l)),n.uLamp.value.lerpColors(s.lampC,r.lampC,l).multiplyScalar(qe(t.lampK,e.lampK,l)),he.glass.opacity=qe(t.glassOp,e.glassOp,l),he.f.glow.emissiveIntensity=qe(t.glow,e.glow,l),he.f.shade.emissiveIntensity=qe(t.shade,e.shade,l),he.lamp.emissiveIntensity=qe(t.glow,e.glow,l)*.6;let c=Se?l:1-l;he.wood.emissiveIntensity=c*.55,he.stone.emissiveIntensity=c*.16;for(let u of[he.f.glow,he.f.shade]){let h=gp(u,"point");h&&(h.emissiveIntensity=u.emissiveIntensity)}e0(Se?l:1-l),s0(new yt("#ffffff").lerp(new yt("#2e3350"),Se?l:1-l))},{cast:!0}),Nn({type:"time",dusk:Se})}for(let i of document.querySelectorAll(".modes button"))i.onclick=()=>li(i.dataset.mode);Bt("time").onclick=()=>$o(!Se);function rM(){let i=gt&&gt.elevation;if(!i||Fu)return;let t=Bt("style-list");t.innerHTML="";for(let e of i.styles||[]){let n=document.createElement("button");n.className=`style-card${e.id===i.id?" on":""}`,n.innerHTML=`<span class="sw">${e.colors.map(s=>`<i style="background:${s}"></i>`).join("")}</span><b>${e.name}</b><small>${e.region}</small>`,n.title=e.blurb,n.onclick=()=>Vu({style:e.id},e.name),t.appendChild(n)}Bt("styles").hidden=!1,Bt("sheet-body").scrollTop=0}function Gr(){Bt("styles").hidden=!0}var Lu=null;function Vu(i,t){Gr(),Bt("restyle").hidden=!1,clearTimeout(Lu),Lu=setTimeout(()=>{Bt("restyle").hidden||(Bt("restyle").hidden=!0,Un("Couldn't change the front \u2014 update the app, or try again on a better connection."))},i.photo?12e4:45e3),Bt("restyle-text").textContent=t?`Building the ${t} front\u2026`:"Reading your idea\u2026",Nn({type:"elevation",...i}),!window.BricksBridge&&typeof window.__bricks3dRestyle=="function"&&window.__bricks3dRestyle(i)}Bt("front").onclick=()=>Bt("styles").hidden?rM():Gr();Bt("styles-close").onclick=Gr;Bt("style-describe").onsubmit=i=>{i.preventDefault();let t=Bt("style-words").value.trim();t.length<3||Vu({prompt:t.slice(0,300)})};Bt("style-photo").onclick=()=>Vu({photo:!0});Ct.domElement.addEventListener("pointerdown",Gr);L0();function Go(i){Bt("top").hidden=i,Bt("tour").hidden=i,Bt("dock").hidden=i,Bt("tools").hidden=i,Bt("floors").hidden=i||!gt||gt.floors.length<2}var u0=null;function Un(i){if(Vi)return;let t=Bt("hint");t.textContent=i,t.hidden=!1,clearTimeout(u0),u0=setTimeout(()=>{t.hidden=!0},3800)}var Vi=null,D0=new U(0,1,0);function Gs(i,t,e){let n=Bt("tourcap");n.hidden=!1;let s=n.querySelector(".tc-text");Bt("tc-title").textContent=i,Bt("tc-sub").textContent=t||"",s.classList.remove("roll"),s.offsetWidth,s.classList.add("roll"),e!=null&&Bt("tc-fill").style.setProperty("--p",`${Math.round(e*100)}%`)}function Hr(i=!1){if(!Vi)return;let t=Vi;t.stop=!0,Vi=null;for(let e of t.tw)ci.delete(e);it.active||(Xt==="walk"&&xn?xn.skip():Zs()),it.active&&!it.guide&&(it.stopAuto(),it.move={x:0,y:0}),document.body.classList.remove("touring"),Bt("tourcap").hidden=!0,(Xt==="outside"||Xt==="dollhouse")&&(de.enabled=!0),i||Un("Tour stopped \u2014 you're in control"),Nn({type:"tour",playing:!1}),ke>=0&&(ke=-1,zr(!1),Xt!=="walk"&&A0())}var f0=i=>`${Math.round(i).toLocaleString("en-IN")} sq ft`;function Eu(i,t=3){return i.rooms.filter(e=>e.type!=="stairs"&&e.area>=70).sort((e,n)=>(n.type==="living")-(e.type==="living")||n.area-e.area).slice(0,t)}async function Gu(){if(!wt||Sn)return;if(Vi)return Hr();let i=Vi={stop:!1,tw:[]},t=()=>Vi===i,e=x=>new Promise(_=>setTimeout(_,Uu?Math.min(x,500):x)),n=(x,_,m=Ec.inOut)=>new Promise(p=>{i.tw.push(Vr(x,_,{e:m,done:p}))}),s=(x,_)=>{let m=de.target.clone(),p=At.position.clone().sub(m);return n(x,v=>{t()&&At.position.copy(m).add(p.clone().applyAxisAngle(D0,_*v))})},r=async(x,_=.5)=>{it.turn=null;let m=it.yaw,p=x-_-m;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;let v=m+p;await n(1,M=>{t()&&it.active&&(it.yaw=m+p*M)}),t()&&await n(3.4,M=>{t()&&it.active&&(it.yaw=v+_*2*M)})},o=x=>new Promise(_=>{let m=it.floor.F,p=At.position,v=it.bestSpot(m,x),M=v?[v.x,v.pz]:it.nearestFree(m,x.x+x.w/2,x.z+x.d/2),y=it.route(m,[p.x,-p.z],M),S=!1,w=()=>{S||(S=!0,_(v?v.yaw:it.bestView(m,At.position.x,-At.position.z)))};(!y||!it.goTo(y,w))&&w(),setTimeout(w,16e3)}),a=(x,_)=>new Promise(m=>{let p=performance.now();(function v(){if(!t()||x()||performance.now()-p>_)return m();setTimeout(v,150)})()});document.body.classList.add("touring"),Gr(),Nn({type:"tour",playing:!0});let l=wt.floors.slice(0,2).filter(x=>Eu(x.F).length),c=1+wt.floors.length+l.reduce((x,_)=>x+Eu(_.F,_.F.index?2:3).length,0)+1,u=0,h=()=>++u/c,f=gt.elevation?`${gt.elevation.name} front`:"",d=gt.floors.length===1?"1 floor":`${gt.floors.length} floors`;if(ke=-1,zr(!1),li("outside"),Gs(gt.name||Bt("name").textContent,[d,`${Math.round(gt.footprint.width)}' \xD7 ${Math.round(gt.footprint.depth)}'`,f].filter(Boolean).join(" \xB7 "),h()),await e(1300),!!t()&&(await s(10,Math.PI*2),!!t())){for(let x of wt.floors){let _=x.F.rooms.filter(p=>p.type!=="stairs"),m=_.reduce((p,v)=>p+(v.area||0),0);if(ke=wt.floors.length>1?x.F.index:-1,zr(),li("dollhouse"),Gs(String(x.F.label).split(" \u2014 ")[0],`${_.length} rooms \xB7 ${f0(m)}`,h()),await e(1400),!t()||(await s(5.5,Math.PI/2.2),!t()))return}for(let x=0;x<l.length;x++){let _=l[x],m=Eu(_.F,_.F.index?2:3);if(x===0){if(ke=_.F.index,Gs("Come in","Through the front door"),Zo(m[0],_.F.index,!0),await a(()=>it.active,9e3),!t())return}else{let p=it.stairUp();if(!p)break;Gs("Up the stairs",p.report?`${p.report.risers} steps \xB7 ${p.report.riser_mm} mm risers`:String(_.F.label).split(" \u2014 ")[0]);let v=it.floor;if(Iu(!0),await a(()=>it.floor!==v&&!it.guide,3e4),!t()||(await e(500),!t()))return}for(let p=0;p<m.length;p++){let v=m[p],M=it.yaw;if(!(x===0&&p===0)&&(Gs(v.name,"Walking there\u2026"),M=await o(v),!t())||(Gs(v.name,`${wc(v.w)} \xD7 ${wc(v.d)} \xB7 ${f0(v.area)}${l.length>1?" \xB7 "+String(_.F.label).split(" \u2014 ")[0]:""}`,h()),await r(M),!t())||(await e(300),!t()))return}}ke=-1,zr(!1),li("outside"),Gs("That's the house","Turn it, open a floor, or walk in yourself",1),await e(3600),t()&&Hr(!0)}}Bt("tour").onclick=()=>Gu();Bt("tour-stop").onclick=i=>{i.stopPropagation(),Hr()};document.addEventListener("pointerdown",i=>{Vi&&!i.target.closest("#tourcap")&&Hr()},!0);var Xo=new Set,Ur=!1;window.addEventListener("keydown",i=>{if(i.target&&i.target.closest&&i.target.closest("input, textarea"))return;let t=i.key.toLowerCase();if(Vi&&t!=="t"&&Hr(!0),["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&(Xo.add(t),Xt==="walk"&&i.preventDefault()),i.repeat||i.ctrlKey||i.metaKey||i.altKey)return;let e={1:"outside",2:"dollhouse",3:"walk"}[t];e&&wt&&!Sn?li(e):t==="t"?Gu():t==="escape"&&Xt==="walk"&&li("dollhouse")});window.addEventListener("keyup",i=>Xo.delete(i.key.toLowerCase()));window.addEventListener("blur",()=>Xo.clear());function oM(i){if(!(Xt==="walk"&&it.active)||it.guide){Ur&&(it.move={x:0,y:0},Ur=!1);return}let t=(...r)=>r.some(o=>Xo.has(o)),e=(t("w","arrowup")?1:0)-(t("s","arrowdown")?1:0),n=(t("d")?1:0)-(t("a")?1:0),s=(t("e","arrowright")?1:0)-(t("q","arrowleft")?1:0);if(s&&(it.look.toYaw-=s*2*i,it.turn=null,it.auto&&(it.auto.look=!0)),e||n){Ur||it.stopAuto();let r=Xo.has("shift")?1.7:1;it.move={x:n*r,y:-e*r},Ur=!0}else Ur&&(it.move={x:0,y:0},Ur=!1)}var qo=0,Du=0;function ms(i=600){Du=Math.max(Du,performance.now()+i)}for(let i of["pointerdown","pointerup","wheel","keydown","input"])window.addEventListener(i,()=>ms(),{capture:!0,passive:!0});var qn={p:new U,q:new Ie,zoom:0,eye:0,baked:0,t:0};function aM(){let i=Be.uniforms,t=At,e=t.fov,n=qn.p.distanceToSquared(t.position)<1e-7&&1-Math.abs(qn.q.dot(t.quaternion))<1e-9&&qn.zoom===e&&Math.abs(qn.eye-yi)<.0015*yi&&Math.abs(qn.baked-i.uBaked.value)<.002;return n||(qn.p.copy(t.position),qn.q.copy(t.quaternion),qn.zoom=e,qn.eye=yi,qn.baked=i.uBaked.value),!n}var lM=new vo,Mi={frames:0,cpuMs:0,worstMs:0},d0=NaN;function Nu(i){if(performance.now()<qo&&Sn&&(Ct.shadowMap.needsUpdate=!0),U1(i),oM(i),wt){if(Xt==="walk"&&it.active){it.update(i);let e=it.destination;ai.visible=!!e,e&&(ai.position.set(e[0],it.floor.F.base+.06,-e[1]),ai.scale.setScalar(1+.1*Math.sin(performance.now()/260)));let n=it.roomHere();if($1(it.guiding?"Staircase":n?n.name:""),Bt("stick").style.opacity=it.guiding?"0.35":"",it.floor!==Pu&&!it.guiding){if(Pu){let r=At.position;it.turn=it.bestView(it.floor.F,r.x,-r.z)}I0()}let s=n?n.name:"";for(let r of Bt("goto").children)r.classList.toggle("on",r.textContent===s)}else Xt!=="walk"&&!xn&&de.update(),iM(i);v0();let t=wt.roof.visible?Math.round(wt.roof.position.y*8):-1;for(let e of wt.floors)t=t*31+(e.group.visible?Math.round(e.group.position.y*8)+7:0);if(t!==d0&&(d0=t,Ct.shadowMap.needsUpdate=!0,ms(200)),wt.points&&wt.points.job&&wt.points.job(ps?3:5),Xt==="walk"&&(Be.uniforms.uTime.value=(Be.uniforms.uTime.value+i)%3600,!Uu))for(let e of wt.floors)for(let n of e.furniture.children)n.userData.fan&&n.visible&&(n.rotation.y=(n.rotation.y+i*2.6)%6.28318);eM(),H1(i)}Ou.position.copy(At.position)}var cM=0,p0=0;function N0(){requestAnimationFrame(N0);let i=performance.now(),t=lM.getDelta();Nu(Math.min(t,.12));let e=Xt==="walk"&&it.active,n=Sn||ci.size>0||i<Du||!!Yn||(e?it.busy:!1)||!!(wt&&wt.points&&wt.points.job),s=aM();if(!n&&!s){if(p0=0,e?++cM%2:i-qn.t<1500)return}else++p0>2&&!Sn&&i>qo&&Be.report&&Be.report.done&&!(wt&&wt.points&&wt.points.job)&&ds.frame(t)!=null&&(Tc(),Nn({type:"quality",level:ds.level}));qn.t=i,Wo();let r=performance.now()-i;Mi.frames++,Mi.cpuMs+=r,Mi.worstMs=Math.max(Mi.worstMs,r)}Bu();requestAnimationFrame(N0);window.bricks3d={load:O1,setPalette:i=>Hu(i),setTime:i=>$o(i==="dusk"),mode:i=>li(i),film:()=>X1(),bare:i=>q1(i),tour:()=>Gu(),stopTour:()=>Hr(!0),snapshot:(i=1200,t=630)=>{if(!wt)return null;let e=Ct.getSize(new Et),n=Ct.getPixelRatio(),s=At.clone();s.aspect=i/t,s.fov=40,s.updateProjectionMatrix();let r=Xt==="outside"||Xt==="dollhouse"?At.position.clone().sub(de.target).normalize():new U(.42,.36,.86).normalize(),o=gt.footprint.width,a=gt.footprint.depth,l=gt.heights.plinth+gt.floors.length*gt.heights.floor+3,c=[];for(let _ of[-4,o+4])for(let m of[0,l])for(let p of[4,-a-4])c.push(new U(_,m,p));let u=new U(o/2,l*.42,-a/2),h=_=>(s.position.copy(u).addScaledVector(r,_),s.lookAt(u),s.updateMatrixWorld(),c.every(m=>{let p=m.clone().project(s);return Math.abs(p.x)<.86&&Math.abs(p.y)<.86})),f=5,d=3e3;for(let _=0;_<40;_++){let m=(f+d)/2;h(m)?d=m:f=m}h(d),Ct.setPixelRatio(1),Ct.setSize(i,t,!1),Ye&&(Ye.shade=Ye.glow=!0,Ye.size(i,t,1)),Wo(s);let x=Ct.domElement.toDataURL("image/jpeg",.86);return Ct.setPixelRatio(n),Ct.setSize(e.x,e.y,!1),Tc(),Wo(),ms(),x},styleFailed:i=>{Bt("restyle").hidden=!0,i&&Un(String(i))},palettes:mn.map(({id:i,name:t})=>({id:i,name:t})),quality:()=>({level:ds.level,scale:yc[ds.level].scale,dpr:+(Tu*yc[ds.level].scale).toFixed(2),max:Tu,device:g0,fov:+At.fov.toFixed(1),ao:!!(Ye&&Ye.shade),capped:ds.capped}),stats:()=>({calls:Ct.info.render.calls,triangles:Ct.info.render.triangles,frames:Mi.frames,avgMs:Mi.frames?+(Mi.cpuMs/Mi.frames).toFixed(2):0,worstMs:+Mi.worstMs.toFixed(2)})};/[?&]dev(&|$)/.test(location.search)&&(window.bricks3d._dev={pace:ds,get film(){return bn},get lens(){return Ye},get seen(){return bi},get flight(){return xn},draw:Wo,tick:Nu,sizeLens:Tc,renderer:Ct,scene:Re,camera:At,perf:Mi,M:he,sun:Ne,controls:de,walker:it,LIGHT:Be,scene3:Re,get built(){return wt},get eye(){return yi},step(i){for(let t=0;t<i;t+=.05)Nu(.05);return Ct.shadowMap.needsUpdate=!0,Wo(),Ct.domElement.toDataURL("image/jpeg",.92)},get levels(){return Hi}});Nn({type:"boot"});})();
/*! For license information please see viewer3d.js.LEGAL.txt */
