(()=>{var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,hh=1,Wd=2;var Is=1,Xd=2,Er=3,us=0,an=1,ue=2,Ls=0,Tr=1,wo=2,uh=3,dh=4,qd=5;var Ds=100,Yd=101,$d=102,Zd=103,Jd=104,jd=200,Qd=201,Kd=202,tf=203,fh=204,ph=205,ef=206,nf=207,sf=208,rf=209,of=210,af=211,lf=212,cf=213,hf=214,Ea=0,Ta=1,Aa=2,fr=3,Ra=4,Ca=5,Pa=6,Ia=7,mh=0,uf=1,df=2,mi=0,gh=1,xh=2,_h=3,vh=4,Eo=5,yh=6,Mh=7;var bh=300,Ns=301,Ar=302,ol=303,al=304,ti=1e3,di=1001,La=1002,Ce=1003,ff=1004;var To=1005;var Ie=1006,ll=1007;var Wn=1008;var ln=1009,Sh=1010,wh=1011,Rr=1012,cl=1013,Nn=1014,An=1015,cn=1016,hl=1017,ul=1018,Us=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Rn=1023,Ui=1026,Hi=1027,dl=1028,fl=1029,ds=1030,pl=1031;var ml=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,Io=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Hl=36494,Vl=36495,Gl=36283,Wl=36284,Lo=36285,Xl=36286;var io=2300,Da=2301,Sa=2302,nh=2303,ih=2400,sh=2401,rh=2402;var pf=3200;var ql=0,mf=1,si="",Re="srgb",so="srgb-linear",ro="linear",ae="srgb";var wa=7680;var gf=519,xf=512,_f=513,vf=514,Ch=515,yf=516,Mf=517,Ph=518,Ih=519,bf=35044;var Lh="300 es",Vn=2e3,pr=2001;function em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=oo("canvas");return i.style.display="block",i}var cd={},mr=null;function Dh(...i){let t="THREE."+i.shift();mr?mr("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=wf(i);let t="THREE."+i.shift();if(mr)mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=wf(i);let t="THREE."+i.shift();if(mr)mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in cd||(cd[t]=!0,Ot(...i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[Ea]:Ea,[Aa]:Pa,[Ra]:Ra,[fr]:Ca,[Ta]:Ta,[Pa]:Aa,[Ia]:Ia,[Ca]:fr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,eo=Math.PI/180,gr=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Nh(i,t){return(i%t+t)%t}function im(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sm(i,t,e){return i!==t?(e-i)/(t-i):0}function no(i,t,e){return(1-e)*i+e*t}function rm(i,t,e,n){return no(i,t,1-Math.exp(-e*n))}function om(i,t=1){return t-Math.abs(Nh(i,t*2)-t)}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hm(i,t){return i+Math.random()*(t-i)}function um(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(hd=i);let t=hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(i){return i*eo}function pm(i){return i*gr}function mm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,t){if(t.constructor===Float32Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gi={DEG2RAD:eo,RAD2DEG:gr,generateUUID:Cr,clamp:Zt,euclideanModulo:Nh,mapLinear:im,inverseLerp:sm,lerp:no,damp:rm,pingpong:om,smoothstep:am,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:Uh,setQuaternionFromProperEuler:xm,normalize:Rf,denormalize:Af},Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var At=Vh,ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*v;m<0&&(u=-u,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,a=Math.sin(a*x)/y,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+v*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var N=Gh,Lc=new N,ud=new ve,Wh=class Wh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],b=s[7],S=s[2],w=s[5],_=s[8];return r[0]=o*v+a*x+l*S,r[3]=o*m+a*y+l*w,r[6]=o*p+a*b+l*_,r[1]=c*v+h*x+d*S,r[4]=c*m+h*y+d*w,r[7]=c*p+h*b+d*_,r[2]=u*v+f*x+g*S,r[5]=u*m+f*y+g*w,r[8]=u*p+f*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var Gt=Wh,Dc=new Gt,dd=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var ne=_m();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=oo("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var ym=0,Uc=new N,Sn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Ie,o=Wn,a=Rn,l=ln,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Cr(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=bh;Sn.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,b=(f+1)/2,S=(p+1)/2,w=(h+u)/4,_=(d+v)/4,M=(g+m)/4;return y>b&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=_/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var Se=Xh,Ua=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ji.crossVectors(n,In),Ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ji.crossVectors(n,In)),Ji.normalize(),ta.crossVectors(In,Ji),s[0]=Ji.x,s[4]=ta.x,s[8]=In.x,s[1]=Ji.y,s[5]=ta.y,s[9]=In.y,s[2]=Ji.z,s[6]=ta.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],b=n[11],S=n[15],w=s[0],_=s[4],M=s[8],E=s[12],T=s[1],C=s[5],L=s[9],P=s[13],I=s[2],O=s[6],z=s[10],F=s[14],W=s[3],H=s[7],$=s[11],Z=s[15];return r[0]=o*w+a*T+l*I+c*W,r[4]=o*_+a*C+l*O+c*H,r[8]=o*M+a*L+l*z+c*$,r[12]=o*E+a*P+l*F+c*Z,r[1]=h*w+d*T+u*I+f*W,r[5]=h*_+d*C+u*O+f*H,r[9]=h*M+d*L+u*z+f*$,r[13]=h*E+d*P+u*F+f*Z,r[2]=g*w+v*T+m*I+p*W,r[6]=g*_+v*C+m*O+p*H,r[10]=g*M+v*L+m*z+p*$,r[14]=g*E+v*P+m*F+p*Z,r[3]=x*w+y*T+b*I+S*W,r[7]=x*_+y*C+b*O+S*H,r[11]=x*M+y*L+b*z+S*$,r[15]=x*E+y*P+b*F+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15],x=l*f-c*u,y=a*f-c*d,b=a*u-l*d,S=o*f-c*h,w=o*u-l*h,_=o*d-a*h;return e*(v*x-m*y+p*b)-n*(g*x-m*S+p*w)+s*(g*y-v*S+p*_)-r*(g*b-v*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=e*a-n*o,y=e*l-s*o,b=e*c-r*o,S=n*l-s*a,w=n*c-r*a,_=s*c-r*l,M=h*v-d*g,E=h*m-u*g,T=h*p-f*g,C=d*m-u*v,L=d*p-f*v,P=u*p-f*m,I=x*P-y*L+b*C+S*T-w*E+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(a*P-l*L+c*C)*O,t[1]=(s*L-n*P-r*C)*O,t[2]=(v*_-m*w+p*S)*O,t[3]=(u*w-d*_-f*S)*O,t[4]=(l*T-o*P-c*E)*O,t[5]=(e*P-s*T+r*E)*O,t[6]=(m*b-g*_-p*y)*O,t[7]=(h*_-u*b+f*y)*O,t[8]=(o*L-a*T+c*M)*O,t[9]=(n*T-e*L-r*M)*O,t[10]=(g*w-v*b+p*x)*O,t[11]=(d*b-h*w-f*x)*O,t[12]=(a*E-o*C-l*M)*O,t[13]=(e*C-n*E+s*M)*O,t[14]=(v*y-g*S-m*x)*O,t[15]=(h*S-d*y+u*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,x=l*c,y=l*h,b=l*d,S=n.x,w=n.y,_=n.z;return s[0]=(1-(v+p))*S,s[1]=(f+b)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+y)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var qt=rl,Ks=new N,jn=new qt,Mm=new N(0,0,0),bm=new N(1,1,1),Ji=new N,ta=new N,In=new N,pd=new qt,md=new ve,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,gd=new N,tr=new ve,Ri=new qt,ea=new N,$r=new N,wm=new N,Em=new ve,xd=new N(1,0,0),_d=new N(0,1,0),vd=new N(0,0,1),yd={type:"added"},Tm={type:"removed"},er={type:"childadded",child:null},Fc={type:"childremoved",child:null},mn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new en,n=new ve,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Gt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt($r,ea,this.up):Ri.lookAt(ea,$r,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ri),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),er.child=t,this.dispatchEvent(er),er.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new N(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ue=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},na={h:0,s:0,l:0};function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Nh(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ne.workingToColorSpace(pn.copy(this),t),Math.round(Zt(pn.r*255,0,255))*65536+Math.round(Zt(pn.g*255,0,255))*256+Math.round(Zt(pn.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Re){ne.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(na);let n=no(ji.h,na.h,e),s=no(ji.s,na.s,e),r=no(ji.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new bt;bt.NAMES=Cf;var lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fi=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new N,Ci=new N,Bc=new N,Pi=new N,nr=new N,ir=new N,Md=new N,zc=new N,kc=new N,Hc=new N,Vc=new Se,Gc=new Se,Wc=new Se,es=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ci.subVectors(n,e),Bc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ci),l=Qn.dot(Bc),c=Ci.dot(Ci),h=Ci.dot(Bc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ci.subVectors(t,e),Qn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Qn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),zc.subVectors(t,n);let l=nr.dot(zc),c=ir.dot(zc);if(l<=0&&c<=0)return e.copy(n);kc.subVectors(t,s);let h=nr.dot(kc),d=ir.dot(kc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(nr,o);Hc.subVectors(t,r);let f=nr.dot(Hc),g=ir.dot(Hc);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ir,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Md.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Md,a);let p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),sa.subVectors(this.max,Zr),sr.subVectors(t.a,Zr),rr.subVectors(t.b,Zr),or.subVectors(t.c,Zr),Qi.subVectors(rr,sr),Ki.subVectors(or,rr),Ss.subVectors(sr,or);let e=[0,-Qi.z,Qi.y,0,-Ki.z,Ki.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,Ki.z,0,-Ki.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-Ki.y,Ki.x,0,-Ss.y,Ss.x,0];return!Xc(e,sr,rr,or,sa)||(e=[1,0,0,0,1,0,0,0,1],!Xc(e,sr,rr,or,sa))?!1:(ra.crossVectors(Qi,Ki),e=[ra.x,ra.y,ra.z],Xc(e,sr,rr,or,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new N,new N,new N,new N,new N,new N,new N,new N],Kn=new N,ia=new Gn,sr=new N,rr=new N,or=new N,Qi=new N,Ki=new N,Ss=new N,Zr=new N,sa=new N,ra=new N,ws=new N;function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Di=Rm();function Rm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Cm(i){Math.abs(i)>65504&&Ot("DataUtils.toHalfFloat(): Value out of range."),i=Zt(i,-65504,65504),Di.floatView[0]=i;let t=Di.uint32View[0],e=t>>23&511;return Di.baseTable[e]+((t&8388607)>>Di.shiftTable[e])}function Pm(i){let t=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[t]+(i&1023)]+Di.exponentTable[t],Di.floatView[0]}var yr=class{static toHalfFloat(t){return Cm(t)}static fromHalfFloat(t){return Pm(t)}},Oe=new N,oa=new At,Im=0,Be=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var Rs=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lm=new Gn,Jr=new N,qc=new N,ni=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(qc)),this.expandByPoint(Jr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dm=0,Hn=new qt,Yc=new mn,ar=new N,Ln=new Gn,jr=new Gn,Ke=new N,le=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(em(t)?Cs:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Ln.min,jr.min),Ln.expandByPoint(Ke),Ke.addVectors(Ln.max,jr.max),Ln.expandByPoint(Ke)):(Ln.expandByPoint(jr.min),Ln.expandByPoint(jr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(t,c),Ke.add(ar)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new N,l[E]=new N;let h=new N,d=new N,u=new N,f=new At,g=new At,v=new At,m=new N,p=new N;function x(E,T,C){c[E]=c[T]=c[C]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,C),d.sub(h),u.sub(h),g.sub(f),v.sub(f);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(L),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(L),a[E].add(m),a[T].add(m),a[C].add(m),l[E].add(p),l[T].add(p),l[C].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let C=y[E],L=C.start,P=C.count;for(let I=L,O=L+P;I<O;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new N,S=new N,w=new N,_=new N;function M(E){w.fromBufferAttribute(s,E),_.copy(w);let T=a[E];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),S.crossVectors(_,T);let L=S.dot(l[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,L)}for(let E=0,T=n.count;E<T;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Be(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new N,Nm=new N,Um=new Gt,Mn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$c.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),s=this.coplanarPoint($c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,Fi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Tr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new N,Zc=new N,aa=new N,la=new N,ns=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zc).addScaledVector(aa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,p=n.x-o.x,x=n.y-o.y,y=n.z-o.z,b=Math.abs(l),S=Math.abs(c),w=Math.abs(h),_,M,E,T,C,L,P,I,O,z,F,W;if(b>=S&&b>=w?(E=l,L=d,O=g,W=p,l>=0?(_=c,M=h,T=u,C=f,P=v,I=m,z=x,F=y):(_=h,M=c,T=f,C=u,P=m,I=v,z=y,F=x)):S>=w?(E=c,L=u,O=v,W=x,c>=0?(_=h,M=l,T=f,C=d,P=m,I=g,z=y,F=p):(_=l,M=h,T=d,C=f,P=g,I=m,z=p,F=y)):(E=h,L=f,O=m,W=y,h>=0?(_=l,M=c,T=d,C=u,P=g,I=v,z=p,F=x):(_=c,M=l,T=u,C=d,P=v,I=g,z=x,F=p)),E===0)return null;let H=_/E,$=M/E,Z=1/E,lt=T-H*L,et=C-$*L,V=P-H*O,st=I-$*O,ht=z-H*W,Rt=F-$*W,ut=ht*st-Rt*V,Wt=lt*Rt-et*ht,Ee=V*et-st*lt;if(s){if(ut<0||Wt<0||Ee<0)return null}else if((ut<0||Wt<0||Ee<0)&&(ut>0||Wt>0||Ee>0))return null;let Ht=ut+Wt+Ee;if(Ht===0)return null;let ce=Z*(ut*L+Wt*O+Ee*W);return(Ht>0?ce<0:ce>0)?null:this.at(ce/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bd=new qt,Es=new ns,ca=new ni,Sd=new N,ha=new N,ua=new N,da=new N,Jc=new N,fa=new N,wd=new N,pa=new N,Qt=class extends mn{constructor(t=new le,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Jc.fromBufferAttribute(d,t),o?fa.addScaledVector(Jc,h):fa.addScaledVector(Jc.sub(e),h))}e.add(fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(ca.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ca,Sd)===null||Es.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(bd),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,S=y;b<S;b+=3){let w=a.getX(b),_=a.getX(b+1),M=a.getX(b+2);s=ma(this,p,t,n,c,h,d,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=ma(this,o,t,n,c,h,d,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,S=y;b<S;b+=3){let w=b,_=b+1,M=b+2;s=ma(this,p,t,n,c,h,d,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,b=m+2;s=ma(this,o,t,n,c,h,d,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Om(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===us,a),l===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ha),i.getVertexPosition(l,ua),i.getVertexPosition(c,da);let h=Om(i,t,e,n,ha,ua,da,wd);if(h){let d=new N;es.getBarycoord(wd,ha,ua,da,d),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,d,new At)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,d,new At)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};es.getNormal(ha,ua,da,u.normal),h.face=u,h.barycoord=d}return h}var pi=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ce,h=Ce,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new qt,Ed=new qt,ga=[],Td=new Gn,Bm=new qt,Qr=new Qt,Kr=new ni,Bi=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Td.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Kr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Ed.multiplyMatrices(n,lr),Qr.matrixWorld=Ed,Qr.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,dl,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new ni,zm=new At(.5,.5),xa=new N,is=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],y=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,p-g,S-x).normalize(),s[1].setComponents(c+o,f+h,p+g,S+x).normalize(),s[2].setComponents(c+a,f+d,p+v,S+y).normalize(),s[3].setComponents(c-a,f-d,p-v,S-y).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,f-u,p-m,S-b).normalize();else if(s[4].setComponents(c-l,f-u,p-m,S-b).normalize(),e===Vn)s[5].setComponents(c+l,f+u,p+m,S+b).normalize();else if(e===pr)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=zm.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new qt,Oa=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mr=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new N,za=new N,Rd=new qt,to=new ns,_a=new ni,jc=new N,Cd=new N,ka=class extends mn{constructor(t=new le,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new Ft(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Rd.copy(s).invert(),to.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=h.getX(v),x=h.getX(v+1),y=va(this,t,to,l,p,x,v);y&&e.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),p=va(this,t,to,l,v,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let p=va(this,t,to,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=va(this,t,to,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function va(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,za,jc,Cd)>n)return;jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jc);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new N,Id=new N,co=class extends ka{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pd.fromBufferAttribute(e,s),Id.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Id);t.setAttribute("lineDistance",new Ft(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ho=class extends Sn{constructor(t=[],e=Ns,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Sn{constructor(t,e,n=Nn,s,r,o,a=Ce,l=Ce,c,h=Ui,d=1){if(h!==Ui&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends ii{constructor(t,e=Nn,n=Ns,s,r,o=Ce,a=Ce,l,c=Ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},br=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function g(v,m,p,x,y,b,S,w,_,M,E){let T=b/_,C=S/M,L=b/2,P=S/2,I=w/2,O=_+1,z=M+1,F=0,W=0,H=new N;for(let $=0;$<z;$++){let Z=$*C-P;for(let lt=0;lt<O;lt++){let et=lt*T-L;H[v]=et*x,H[m]=Z*y,H[p]=I,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=w>0?1:-1,h.push(H.x,H.y,H.z),d.push(lt/_),d.push(1-$/M),F+=1}}for(let $=0;$<M;$++)for(let Z=0;Z<_;Z++){let lt=u+Z+O*$,et=u+Z+O*($+1),V=u+(Z+1)+O*($+1),st=u+(Z+1)+O*$;l.push(lt,et,st),l.push(et,V,st),W+=6}a.addGroup(f,W,E),f+=W,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var po=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mo=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],m=n/2,p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function x(){let b=new N,S=new N,w=0,_=(e-t)/n;for(let M=0;M<=r;M++){let E=[],T=M/r,C=T*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,I=P*l+a,O=Math.sin(I),z=Math.cos(I);S.x=C*O,S.y=-T*n+m,S.z=C*z,d.push(S.x,S.y,S.z),b.set(O,_,z).normalize(),u.push(b.x,b.y,b.z),f.push(P,1-T),E.push(g++)}v.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let T=v[E][M],C=v[E+1][M],L=v[E+1][M+1],P=v[E][M+1];(t>0||E!==0)&&(h.push(T,C,P),w+=3),(e>0||E!==r-1)&&(h.push(C,L,P),w+=3)}c.addGroup(p,w,0),p+=w}function y(b){let S=g,w=new At,_=new N,M=0,E=b===!0?t:e,T=b===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let I=L/s*l+a,O=Math.cos(I),z=Math.sin(I);_.x=E*z,_.y=m*T,_.z=E*O,d.push(_.x,_.y,_.z),u.push(0,T,0),w.x=O*.5+.5,w.y=z*.5*T+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){let P=S+L,I=C+L;b===!0?h.push(I,I+1,P):h.push(I+1,I,P),M+=3}c.addGroup(p,M,b===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new N,b=new N,S=new N;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],b),f(e[w+2],S),l(y,b,S,x)}function l(x,y,b,S){let w=S+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let E=x.clone().lerp(b,M/w),T=y.clone().lerp(b,M/w),C=w-M;for(let L=0;L<=C;L++)L===0&&M===w?_[M][L]=E:_[M][L]=E.clone().lerp(T,L/C)}for(let M=0;M<w;M++)for(let E=0;E<2*(w-M)-1;E++){let T=Math.floor(E/2);E%2===0?(u(_[M][T+1]),u(_[M+1][T]),u(_[M][T])):(u(_[M][T+1]),u(_[M+1][T+1]),u(_[M+1][T]))}}function c(x){let y=new N;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(x),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let x=new N;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let b=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(b,1-S)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let y=o[x+0],b=o[x+2],S=o[x+4],w=Math.max(y,b,S),_=Math.min(y,b,S);w>.9&&_<.1&&(y<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){let b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){let x=new N,y=new N,b=new N,S=new N,w=new At,_=new At,M=new At;for(let E=0,T=0;E<r.length;E+=9,T+=6){x.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),S.copy(x).add(y).add(b).divideScalar(3);let C=m(S);v(w,T+0,x,C),v(_,T+2,y,C),v(M,T+4,b,C)}}function v(x,y,b,S){S<0&&x.x===1&&(o[y]=x.x-1),b.x===0&&b.z===0&&(o[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Va=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new qt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ld=new N,Dd=new N,Qc=new Oh,Kc=new Oh,th=new Oh,go=class extends Va{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Dd.subVectors(s[0],s[1]).add(s[0]),c=Dd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Qc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Kc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),th.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),th.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Qc.calc(l),Kc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var xo=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var wn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*u-o;for(let y=0;y<c;y++){let b=y*d-r;g.push(b,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let y=x+c*p,b=x+c*(p+1),S=x+1+c*(p+1),w=x+1+c*p;f.push(y,b,w),f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new N,g=new At;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let x=p+m,y=x,b=x+n+1,S=x+n+2,w=x+1;a.push(y,b,w),a.push(b,S,w)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ss=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,u=new N,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],y=p/n,b=o+y*a,S=t*Math.cos(b),w=Math.sqrt(t*t-S*S),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let E=M/e,T=s+E*r;d.x=-w*Math.cos(T),d.y=S,d.z=w*Math.sin(T),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=h[p][x+1],b=h[p][x],S=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&f.push(y,b,w),(p!==n-1||l<Math.PI)&&f.push(b,S,w)}this.setIndex(f),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nd(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Pf={clone:Fs,merge:_n},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ga=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sr=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){As('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wa=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+x*o[c+S]+y*o[l+S]+b*o[d+S];return r}},Ya=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},$a=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let u=a*2,f=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],p=f*u+g*2,x=d[p],y=d[p+1],b=t*u+g*2,S=h[b],w=h[b+1],_=Wm(n,e,x,S,s);r[g]=If(_,v,y,w,m)}return r}};function If(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=If(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Gm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[u+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Da;var os=class extends Dn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var ja=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Dn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=io;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var eh=new qt,Od=new N,Bd=new N,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ma=new N,ba=new ve,ui=new N,Ps=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,ba,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ma,ba,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new N,zd=new At,kd=new At,bn=class extends Ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,zd,kd),e.subVectors(kd,zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ki=class extends Ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends il{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var hr=-90,ur=1,ls=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new bn(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new bn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new bn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new bn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new bn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",Xm=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",qm="[^"+zh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",kh),$m=/(WCOD+)?/.source.replace("WCOD",qm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),jm=new RegExp("^"+Ym+$m+Zm+Jm+"$"),Qm=["material","materials","bones","map"],ah=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ah;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Hd=new qt,Mo=class{constructor(t,e,n=0,s=1/0){this.ray=new ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(t,e=!0,n=[]){return lh(t,this,n,e),n.sort(Vd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lh(t[s],this,n,e);return n.sort(Vd),n}};function Vd(i,t){return i.distance-t.distance}function lh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],t,e,!0)}}var bo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},wr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qh=class qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qh.prototype.isMatrix2=!0;var ch=qh;var So=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Hh(i,t,e,n){let s=Km(n);switch(e){case Ah:return i*t;case dl:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Io:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lo:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case ln:case Sh:return{byteLength:1,components:1};case Rr:case wh:case cn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Nn:case cl:case An:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,_x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,E_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:vg,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:Sg,color_vertex:wg,common:Eg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:kg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:$g,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:Kg,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:ax,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:fx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:_x,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:Sx,normalmap_pars_fragment:wx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:Nx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:zx,shadowmask_pars_fragment:kx,skinbase_vertex:Hx,skinning_pars_vertex:Vx,skinning_vertex:Gx,skinnormal_vertex:Wx,specularmap_fragment:Xx,specularmap_pars_fragment:qx,tonemapping_fragment:Yx,tonemapping_pars_fragment:$x,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:Kx,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:o_,depth_vert:a_,depth_frag:l_,distance_vert:c_,distance_frag:h_,equirect_vert:u_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:__,meshmatcap_vert:v_,meshmatcap_frag:y_,meshnormal_vert:M_,meshnormal_frag:b_,meshphong_vert:S_,meshphong_frag:w_,meshphysical_vert:E_,meshphysical_frag:T_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:L_,sprite_vert:D_,sprite_frag:N_},wt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},_i={basic:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:_n([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:_n([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:_n([wt.points,wt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:_n([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:_n([wt.common,wt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:_n([wt.sprite,wt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:_n([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:_n([wt.lights,wt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Yl={r:0,b:0,g:0},U_=new qt,ep=new Gt;ep.set(-1,0,0,0,1,0,0,0,1);function F_(i,t,e,n,s,r){let o=new bt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let b=x.backgroundBlurriness>0;y=t.get(y,b)}return y}function g(x){let y=!1,b=f(x);b===null?m(o,a):b&&b.isColor&&(m(b,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){let b=f(y);b&&b.isCubeTexture?(c===void 0&&(c=new Qt(new br(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Fs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ep),c.material.toneMapped=ne.getTransfer(b.colorSpace)!==ae,(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qt(new wn(2,2),new on({name:"BackgroundMaterial",uniforms:Fs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Yl,Bh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:v,dispose:p}}function O_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,L,P,I,O){let z=!1,F=d(C,I,P,L);r!==F&&(r=F,c(r.object)),z=f(C,I,P,O),z&&g(C,I,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(C,L,P,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,P,I){let O=I.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let F=C.isInstancedMesh===!0?C.id:0,W=z[F];W===void 0&&(W={},z[F]=W);let H=W[P.id];H===void 0&&(H={},W[P.id]=H);let $=H[O];return $===void 0&&($=u(l()),H[O]=$),$}function u(C){let L=[],P=[],I=[];for(let O=0;O<e;O++)L[O]=0,P[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:I,object:C,attributes:{},index:null}}function f(C,L,P,I){let O=r.attributes,z=L.attributes,F=0,W=P.getAttributes();for(let H in W)if(W[H].location>=0){let Z=O[H],lt=z[H];if(lt===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),Z===void 0||Z.attribute!==lt||lt&&Z.data!==lt.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(C,L,P,I){let O={},z=L.attributes,F=0,W=P.getAttributes();for(let H in W)if(W[H].location>=0){let Z=z[H];Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let lt={};lt.attribute=Z,Z&&Z.data&&(lt.data=Z.data),O[H]=lt,F++}r.attributes=O,r.attributesNum=F,r.index=I}function v(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){p(C,0)}function p(C,L){let P=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;P[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),O[C]!==L&&(i.vertexAttribDivisor(C,L),O[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,I=L.length;P<I;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function y(C,L,P,I,O,z,F){F===!0?i.vertexAttribIPointer(C,L,P,O,z):i.vertexAttribPointer(C,L,P,I,O,z)}function b(C,L,P,I){v();let O=I.attributes,z=P.getAttributes(),F=L.defaultAttributeValues;for(let W in z){let H=z[W];if(H.location>=0){let $=O[W];if($===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let Z=$.normalized,lt=$.itemSize,et=t.get($);if(et===void 0)continue;let V=et.buffer,st=et.type,ht=et.bytesPerElement,Rt=st===i.INT||st===i.UNSIGNED_INT||$.gpuType===cl;if($.isInterleavedBufferAttribute){let ut=$.data,Wt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ee=$.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ht=0;Ht<H.locationSize;Ht++)p(H.location+Ht,ut.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ht=0;Ht<H.locationSize;Ht++)m(H.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Ht=0;Ht<H.locationSize;Ht++)y(H.location+Ht,lt/H.locationSize,st,Z,Wt*ht,(Ee+lt/H.locationSize*Ht)*ht,Rt)}else{if($.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut,$.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<H.locationSize;ut++)m(H.location+ut);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ut=0;ut<H.locationSize;ut++)y(H.location+ut,lt/H.locationSize,st,Z,lt*ht,lt/H.locationSize*ut*ht,Rt)}}else if(F!==void 0){let Z=F[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(H.location,Z);break;case 3:i.vertexAttrib3fv(H.location,Z);break;case 4:i.vertexAttrib4fv(H.location,Z);break;default:i.vertexAttrib1fv(H.location,Z)}}}}x()}function S(){E();for(let C in n){let L=n[C];for(let P in L){let I=L[P];for(let O in I){let z=I[O];for(let F in z)h(z[F].object),delete z[F];delete I[O]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let I=L[P];for(let O in I){let z=I[O];for(let F in z)h(z[F].object),delete z[F];delete I[O]}}delete n[C.id]}function _(C){for(let L in n){let P=n[L];for(let I in P){let O=P[I];if(O[C.id]===void 0)continue;let z=O[C.id];for(let F in z)h(z[F].object),delete z[F];delete O[C.id]}}}function M(C){for(let L in n){let P=n[L],I=C.isInstancedMesh===!0?C.id:0,O=P[I];if(O!==void 0){for(let z in O){let F=O[z];for(let W in F)h(F[W].object),delete F[W];delete O[z]}delete P[I],Object.keys(P).length===0&&delete n[L]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function B_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Rn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ln&&_!==An&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,maxSamples:S,samples:w}}function k_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,y=x*4,b=p.clippingState||null;l.value=b,b=h(g,u,y,f);for(let S=0;S!==y;++S)b[S]=e[S];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Os=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new br(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ls});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ie),new ls(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Df=256,H_=3,V_=20,np=256,ip=16,G_=3,W_=new N,X_=new bt,Bs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new Qt(new br(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=W_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(X_));let m=new ls(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,Uh(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===Ar?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nf(t,!1,!1),n=Math.log2(t)-H_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ns||t.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=Y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-G_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Nf(i,t,e){return new Os(i,{minFilter:Wn,generateMipmaps:t,type:cn,colorSpace:so,depthBuffer:e})}function Uo(i,t,e){return new on({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:an,blending:Ls,depthTest:!1,depthWrite:!1})}function q_(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function Y_(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function $_(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function Uf(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ol||f===al)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Os(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ol||f===al,v=f===Ns||f===Ar;if(g||v){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Bs(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Bs(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===ol?u.mapping=Ns:f===al&&(u.mapping=Ar),u}function l(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function J_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("WebGLRenderer: "+n+" extension not supported."),s}}}function j_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Cs:Rs,b=new y(Math.ceil(x/3)*6,1),S=b.array;if(v!==null){let _=v.array;p=v.version;for(let M=0,E=0;M<x;M+=3){let T=_[M+0],C=_[M+1],L=_[M+2];S[E++]=T,S[E++]=C,S[E++]=C,S[E++]=L,S[E++]=L,S[E++]=T}}else{p=m.version;for(let _=0,M=0;_<x;_+=3){let E=_+0,T=_+1,C=_+2;S[M++]=E,S[M++]=T,S[M++]=T,S[M++]=C,S[M++]=C,S[M++]=E}}b.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,b)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Q_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tv(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let E=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*S*4*d),_=new ao(w,b,S,d);_.type=An,_.needsUpdate=!0;let M=y*4;for(let T=0;T<d;T++){let C=m[T],L=p[T],P=x[T],I=b*S*4*T;for(let O=0;O<C.count;O++){let z=O*M;f===!0&&(s.fromBufferAttribute(C,O),w[I+z+0]=s.x,w[I+z+1]=s.y,w[I+z+2]=s.z,w[I+z+3]=0),g===!0&&(s.fromBufferAttribute(L,O),w[I+z+4]=s.x,w[I+z+5]=s.y,w[I+z+6]=s.z,w[I+z+7]=0),v===!0&&(s.fromBufferAttribute(P,O),w[I+z+8]=s.x,w[I+z+9]=s.y,w[I+z+10]=s.z,w[I+z+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new At(b,S)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ev(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var nv={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function iv(i,t,e,n,s,r){let o=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new le;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let d=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(h,d),f=new ki(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,y=[],b=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let _=0;_<y.length;_++){let M=y[_];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let w=o.width,_=o.height;y.length>0&&a===null&&(a=new tn(w,_,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(w,_,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ii(w,_),r===!0&&(c.format=Hi,c.type=Us)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<y.length;E++){let T=y[E];T.setSize&&T.setSize(w,_),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,w){if(m||S.toneMapping===mi&&y.length===0)return!1;if(x=w,w!==null){let _=w.width,M=w.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return b===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=p,m=!0;let _=o,M=a;for(let E=0;E<y.length;E++){let T=y[E];T.enabled!==!1&&(T.render(S,M,_,w),T.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,d.defines={},ne.getTransfer(g)===ae&&(d.defines.SRGB_TRANSFER="");let E=nv[v];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var sp=new Sn,rp=new ii(1,1),op=new uo(1),ap=new ao,lp=new Fa,cp=new ho,Of=[],Bf=[],zf=new Float32Array(16),kf=new Float32Array(9),Hf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jl(i,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),qe(e,n)}}function cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),qe(e,n)}}function hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),qe(e,n)}}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(rp):r=sp,e.setTexture2D(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lp,s)}function Mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(op):r=cp,e.setTextureCube(t||r,s)}function bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ap,s)}function Sv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(i,t){i.uniform1fv(this.addr,t)}function Ev(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Tv(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Av(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Rv(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cv(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pv(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Iv(i,t){i.uniform1iv(this.addr,t)}function Lv(i,t){i.uniform2iv(this.addr,t)}function Dv(i,t){i.uniform3iv(this.addr,t)}function Nv(i,t){i.uniform4iv(this.addr,t)}function Uv(i,t){i.uniform1uiv(this.addr,t)}function Fv(i,t){i.uniform2uiv(this.addr,t)}function Ov(i,t){i.uniform3uiv(this.addr,t)}function Bv(i,t){i.uniform4uiv(this.addr,t)}function zv(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(rp):o=sp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function kv(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lp,r[o])}function Hv(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(op):o=cp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Vv(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ap,r[o])}function Gv(i){switch(i){case 5126:return wv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sv(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gv(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Vf(i,t){i.seq.push(t),i.map[t.id]=t}function Wv(i,t,e){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),o=Yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vf(e,c===void 0?new Zh(a,i,t):new Jh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new jh(a),Vf(e,d)),e=d}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xv=37297,qv=0;function Yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wf=new Gt;function $v(i){ne._getMatrix(Wf,ne.workingColorSpace,i);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yv(i.getShaderSource(t),a)}else return r}function Zv(i,t){let e=$v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[yh]:"AgX",[Mh]:"Neutral",[Eo]:"Custom"};function jv(i,t){let e=Jv[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new N;function Qv(){ne.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function ty(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ey(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function No(i){return i!==""}function qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(ny,iy)}function iy(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qh(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(sy,ry)}function ry(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var oy={[Is]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function ay(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Ar]:"ENVMAP_MODE_REFRACTION"};function cy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[mh]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hy[i.combine]||"ENVMAP_BLENDING_NONE"}function dy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cy(e),d=uy(e),u=Kv(e),f=ty(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),m.length>0&&(m+=`
`)):(v=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==mi?jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Zv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=Qh(o),o=qf(o,e),o=Yf(o,e),a=Qh(a),a=qf(a,e),a=Yf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+o,y=p+m+a,b=Gf(s,s.VERTEX_SHADER,x),S=Gf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,b),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",I=C.trim(),O=L.trim(),z=P.trim(),F=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,S);else{let H=Xf(s,b,"vertex"),$=Xf(s,S,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+H+`
`+$)}else I!==""?Ot("WebGLProgram: Program Info Log:",I):(O===""||z==="")&&(W=!1);W&&(T.diagnostics={runnable:F,programLog:I,vertexShader:{log:O,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(S),_=new Pr(s,g),M=ey(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Xv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var fy=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function py(i){return i===ds||i===Io||i===Lo}function my(i,t,e,n,s,r){let o=new _r,a=new Kh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,E,T,C,L){let P=T.fog,I=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||O,z),W=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=$!==void 0?$.length:0,lt=0;I.morphAttributes.position!==void 0&&(lt=1),I.morphAttributes.normal!==void 0&&(lt=2),I.morphAttributes.color!==void 0&&(lt=3);let et,V,st,ht;if(W){let St=_i[W];et=St.vertexShader,V=St.fragmentShader}else{et=_.vertexShader,V=_.fragmentShader;let St=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,St,he),st=St.id,ht=he.id}let Rt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Wt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Ht=!!_.map,ce=!!_.matcap,de=!!F,Kt=de&&F.isPMREMTexture===!0,sn=!!_.aoMap,Ge=!!_.lightMap,Tn=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,hi=!!_.displacementMap,Je=!!_.emissiveMap,On=!!_.metalnessMap,Bn=!!_.roughnessMap,zn=_.anisotropy>0,k=_.clearcoat>0,kn=_.diffuseRoughness>0,Me=_.dispersion>0,be=_.retroreflectivity>0,Mt=_.iridescence>0,We=_.sheen>0,kt=_.transmission>0,Xt=zn&&!!_.anisotropyMap,D=k&&!!_.clearcoatMap,A=k&&!!_.clearcoatNormalMap,X=k&&!!_.clearcoatRoughnessMap,rt=kn&&!!_.diffuseRoughnessMap,tt=Mt&&!!_.iridescenceMap,dt=Mt&&!!_.iridescenceThicknessMap,_t=We&&!!_.sheenColorMap,j=We&&!!_.sheenRoughnessMap,Q=!!_.specularMap,pt=!!_.specularColorMap,U=!!_.specularIntensityMap,K=kt&&!!_.transmissionMap,J=kt&&!!_.thicknessMap,mt=!!_.gradientMap,ct=!!_.alphaMap,ft=_.alphaTest>0,Ut=!!_.alphaHash,jt=!!_.extensions,at=mi;_.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Bt=Kt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Jt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:V,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&C.instanceColor!==null,instancingMorph:Wt&&C.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ht,matcap:ce,envMap:de,envMapMode:de&&F.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Bt.length-1:null,envMapSize:Kt?Bt[0].width:null,aoMap:sn,lightMap:Ge,bumpMap:Tn,normalMap:Te,displacementMap:hi,emissiveMap:Je,normalMapObjectSpace:Te&&_.normalMapType===mf,normalMapTangentSpace:Te&&_.normalMapType===ql,packedNormalMap:Te&&_.normalMapType===ql&&py(_.normalMap.format),metalnessMap:On,roughnessMap:Bn,anisotropy:zn,anisotropyMap:Xt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:kn,diffuseRoughnessMap:rt,dispersion:Me,retroreflection:be,iridescence:Mt,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:We,sheenColorMap:_t,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pt,specularIntensityMap:U,transmission:kt,transmissionMap:K,thicknessMap:J,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Tr&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:Ut,combine:_.combine,mapUv:Ht&&f(_.map.channel),aoMapUv:sn&&f(_.aoMap.channel),lightMapUv:Ge&&f(_.lightMap.channel),bumpMapUv:Tn&&f(_.bumpMap.channel),normalMapUv:Te&&f(_.normalMap.channel),displacementMapUv:hi&&f(_.displacementMap.channel),emissiveMapUv:Je&&f(_.emissiveMap.channel),metalnessMapUv:On&&f(_.metalnessMap.channel),roughnessMapUv:Bn&&f(_.roughnessMap.channel),anisotropyMapUv:Xt&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:pt&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||zn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ht||ct),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ht&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ue,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)M.push(E),M.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(M,_),p(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let M=u[_.type],E;if(M){let T=_i[M];E=Pf.clone(T.uniforms)}else E=_.uniforms;return E}function y(_,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new dy(i,M,_,s),c.push(E),h.set(M,E)),E}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:w}}function gy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,m,p){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=p),t++,x}function l(u,f,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let y=a(u,f,g,v,m,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(u,f,g,v,m,p){let x=a(u,f,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||xy),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function _y(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new bt};break;case"SpotLight":e={position:new N,direction:new N,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var My=0;function by(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sy(i){let t=new vy,e=yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new qt,o=new qt;function a(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,b=0,S=0,w=0,_=0,M=0,E=0,T=0;c.sort(by);for(let L=0,P=c.length;L<P;L++){let I=c[L],O=I.color,z=I.intensity,F=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],z);T++}else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,Z=e.get(I);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=W;let lt=$.getViewportCount();for(let et=0;et<lt;et++)n.sunShadowMatrix[v+et]=$.getMatrix(et),n.sunShadowCascade[v+et]=$._cascadeData[et];v+=lt,g++}n.sun[f]=H,f++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,Z=e.get(I);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=I.shadow.matrix,S++}n.directional[m]=H,m++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(O).multiplyScalar(z),H.distance=F,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let $=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,$.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=W,_++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(O).multiplyScalar(z),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=H,y++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let $=I.shadow,Z=e.get(I);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=H,p++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(z),H.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[b]=H,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=T,n.version=My++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let b=c[x];if(b.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(b.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Qf(i){let t=new Sy(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qf(i),t.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
}`,Ay=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ry=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kf=new qt,Do=new N,$h=new N;function Cy(i,t,e){let n=new is,s=new At,r=new At,o=new Se,a=new Wa,l=new Xa,c={},h=e.maxTextureSize,d={[us]:an,[an]:us,[ue]:ue},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(w,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Xd&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==this.type;P&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=w.length;I<O;I++){let z=w[I],F=z.shadow;if(F===void 0){Ot("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();s.multiply(W),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Er){if(z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new tn(s.x,s.y,{format:ds,type:cn,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new ii(s.x,s.y,An),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=Ui,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ce,F.map.depthTexture.magFilter=Ce}else z.isPointLight?(F.map=new Os(s.x),F.map.depthTexture=new uo(s.x,Nn)):(F.map=new tn(s.x,s.y),F.map.depthTexture=new ii(s.x,s.y,Nn)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=Ui,this.type===Is?(F.map.depthTexture.compareFunction=H?Ph:Ch,F.map.depthTexture.minFilter=Ie,F.map.depthTexture.magFilter=Ie):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ce,F.map.depthTexture.magFilter=Ce);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,M);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let lt=0;lt<$;lt++){let et=F.getCamera(lt);if(z.isPointLight){let V=F.camera,st=F.matrix,ht=z.distance||V.far;ht!==V.far&&(V.far=ht,V.updateProjectionMatrix()),Do.setFromMatrixPosition(z.matrixWorld),V.position.copy(Do),$h.copy(V.position),$h.add(Ay[lt]),V.up.copy(Ry[lt]),V.lookAt($h),V.updateMatrixWorld(),st.makeTranslation(-Do.x,-Do.y,-Do.z),Kf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Kf,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(F.map),i.clear());let V=F.getViewport(lt);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),L.viewport(o)}n=F.getFrustum(lt),b(_,M,et,z,Z,this.type)}F.isPointLightShadow!==!0&&this.type===Er&&x(F,M),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,T,C)};function x(w,_){let M=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:ds,type:cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,M,f,v,null)}function y(w,_,M,E){let T=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,P=_.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let O=I[P];O===void 0&&(O=T.clone(),I[P]=O,_.addEventListener("dispose",S)),T=O}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Er?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=M}return T}function b(w,_,M,E,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),O=w.material;if(Array.isArray(O)){let z=I.groups;for(let F=0,W=z.length;F<W;F++){let H=z[F],$=O[H.materialIndex];if($&&$.visible){let Z=y(w,$,E,C);w.onBeforeShadow(i,w,_,M,I,Z,H),i.renderBufferDirect(M,null,I,Z,w,H),w.onAfterShadow(i,w,_,M,I,Z,H)}}}else if(O.visible){let z=y(w,O,E,C);w.onBeforeShadow(i,w,_,M,I,z,null),i.renderBufferDirect(M,null,I,z,w,null),w.onAfterShadow(i,w,_,M,I,z,null)}}let P=w.children;for(let I=0,O=P.length;I<O;I++)b(P[I],_,M,E,T,C)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let E=c[M],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Py(i,t){function e(){let U=!1,K=new Se,J=null,mt=new Se(0,0,0,0);return{setMask:function(ct){J!==ct&&!U&&(i.colorMask(ct,ct,ct,ct),J=ct)},setLocked:function(ct){U=ct},setClear:function(ct,ft,Ut,jt,at){at===!0&&(ct*=jt,ft*=jt,Ut*=jt),K.set(ct,ft,Ut,jt),mt.equals(K)===!1&&(i.clearColor(ct,ft,Ut,jt),mt.copy(K))},reset:function(){U=!1,J=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,J=null,mt=null,ct=null;return{setReversed:function(ft){if(K!==ft){let Ut=t.get("EXT_clip_control");ft?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=ft;let jt=ct;ct=null,this.setClear(jt)}},getReversed:function(){return K},setTest:function(ft){ft?ut(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(ft){J!==ft&&!U&&(i.depthMask(ft),J=ft)},setFunc:function(ft){if(K&&(ft=Tf[ft]),mt!==ft){switch(ft){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=ft}},setLocked:function(ft){U=ft},setClear:function(ft){ct!==ft&&(ct=ft,K&&(ft=1-ft),i.clearDepth(ft))},reset:function(){U=!1,J=null,mt=null,ct=null,K=!1}}}function s(){let U=!1,K=null,J=null,mt=null,ct=null,ft=null,Ut=null,jt=null,at=null;return{setTest:function(Bt){U||(Bt?ut(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Bt){K!==Bt&&!U&&(i.stencilMask(Bt),K=Bt)},setFunc:function(Bt,Jt,St){(J!==Bt||mt!==Jt||ct!==St)&&(i.stencilFunc(Bt,Jt,St),J=Bt,mt=Jt,ct=St)},setOp:function(Bt,Jt,St){(ft!==Bt||Ut!==Jt||jt!==St)&&(i.stencilOp(Bt,Jt,St),ft=Bt,Ut=Jt,jt=St)},setLocked:function(Bt){U=Bt},setClear:function(Bt){at!==Bt&&(i.clearStencil(Bt),at=Bt)},reset:function(){U=!1,K=null,J=null,mt=null,ct=null,ft=null,Ut=null,jt=null,at=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,b=null,S=null,w=null,_=null,M=new bt(0,0,0),E=0,T=!1,C=null,L=null,P=null,I=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=W>=2);let $=null,Z={},lt=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),V=new Se().fromArray(lt),st=new Se().fromArray(et);function ht(U,K,J,mt){let ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(U,ft),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<J;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(K+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}let Rt={};Rt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(fr),Tn(!1),Te(hh),ut(i.CULL_FACE),sn(Ls);function ut(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Wt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,K){return u[U]!==K?(i.bindFramebuffer(U,K),u[U]=K,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ht(U,K){let J=g,mt=!1;if(U){J=f.get(K),J===void 0&&(J=[],f.set(K,J));let ct=U.textures;if(J.length!==ct.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ut=ct.length;ft<Ut;ft++)J[ft]=i.COLOR_ATTACHMENT0+ft;J.length=ct.length,mt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,mt=!0);mt&&i.drawBuffers(J)}function ce(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let de={[Ds]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};de[Zd]=i.MIN,de[Jd]=i.MAX;let Kt={[jd]:i.ZERO,[Qd]:i.ONE,[Kd]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function sn(U,K,J,mt,ct,ft,Ut,jt,at,Bt){if(U===Ls){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(ut(i.BLEND),m=!0),U!==qd){if(U!==p||Bt!==T){if((x!==Ds||S!==Ds)&&(i.blendEquation(i.FUNC_ADD),x=Ds,S=Ds),Bt)switch(U){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",U);break}else switch(U){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",U);break}y=null,b=null,w=null,_=null,M.set(0,0,0),E=0,p=U,T=Bt}return}ct=ct||K,ft=ft||J,Ut=Ut||mt,(K!==x||ct!==S)&&(i.blendEquationSeparate(de[K],de[ct]),x=K,S=ct),(J!==y||mt!==b||ft!==w||Ut!==_)&&(i.blendFuncSeparate(Kt[J],Kt[mt],Kt[ft],Kt[Ut]),y=J,b=mt,w=ft,_=Ut),(jt.equals(M)===!1||at!==E)&&(i.blendColor(jt.r,jt.g,jt.b,at),M.copy(jt),E=at),p=U,T=!1}function Ge(U,K){U.side===ue?Wt(i.CULL_FACE):ut(i.CULL_FACE);let J=U.side===an;K&&(J=!J),Tn(J),U.blending===Tr&&U.transparent===!1?sn(Ls):sn(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;a.setTest(mt),mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Je(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tn(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function Te(U){U!==Gd?(ut(i.CULL_FACE),U!==L&&(U===hh?i.cullFace(i.BACK):U===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),L=U}function hi(U){U!==P&&(F&&i.lineWidth(U),P=U)}function Je(U,K,J){U?(ut(i.POLYGON_OFFSET_FILL),(I!==K||O!==J)&&(I=K,O=J,o.getReversed()&&(K=-K,J=-J),i.polygonOffset(K,J))):Wt(i.POLYGON_OFFSET_FILL)}function On(U){U?ut(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Bn(U){U===void 0&&(U=i.TEXTURE0+z-1),$!==U&&(i.activeTexture(U),$=U)}function zn(U,K,J){J===void 0&&($===null?J=i.TEXTURE0+z-1:J=$);let mt=Z[J];mt===void 0&&(mt={type:void 0,texture:void 0},Z[J]=mt),(mt.type!==U||mt.texture!==K)&&($!==J&&(i.activeTexture(J),$=J),i.bindTexture(U,K||Rt[U]),mt.type=U,mt.texture=K)}function k(){let U=Z[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function kn(){try{i.compressedTexImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function be(){try{i.texSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Xt(){try{i.texStorage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function A(){try{i.texImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function rt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function tt(U,K){d[U]!==K&&(i.pixelStorei(U,K),d[U]=K)}function dt(U){V.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function _t(U){st.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function j(U,K){let J=c.get(K);J===void 0&&(J=new WeakMap,c.set(K,J));let mt=J.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,mt,mt),J.set(U,mt))}function Q(U,K,J){let ct=c.get(K).get(U);l[ct]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,J),l[ct]=J)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,Z={},u={},l={},f=new WeakMap,g=[],v=null,m=!1,p=null,x=null,y=null,b=null,S=null,w=null,_=null,M=new bt(0,0,0),E=0,T=!1,C=null,L=null,P=null,I=null,O=null,V.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Wt,bindFramebuffer:Ee,drawBuffers:Ht,useProgram:ce,setBlending:sn,setMaterial:Ge,setFlipSided:Tn,setCullFace:Te,setLineWidth:hi,setPolygonOffset:Je,setScissorTest:On,activeTexture:Bn,bindTexture:zn,unbindTexture:k,compressedTexImage2D:kn,compressedTexImage3D:Me,texImage2D:A,texImage3D:X,pixelStorei:tt,getParameter:rt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:D,texSubImage2D:be,texSubImage3D:Mt,compressedTexSubImage2D:We,compressedTexSubImage3D:kt,scissor:dt,viewport:_t,reset:pt}}function Iy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return m?new OffscreenCanvas(D,A):oo("canvas")}function x(D,A,X){let rt=1,tt=Xt(D);if((tt.width>X||tt.height>X)&&(rt=X/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let dt=Math.floor(rt*tt.width),_t=Math.floor(rt*tt.height);u===void 0&&(u=p(dt,_t));let j=A?p(dt,_t):u;return j.width=dt,j.height=_t,j.getContext("2d").drawImage(D,0,0,dt,_t),Ot("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+_t+")."),j}else return"data"in D&&Ot("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function y(D){return D.generateMipmaps}function b(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,A,X,rt,tt,dt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t;rt&&(_t=t.get("EXT_texture_norm16"),_t||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&_t&&(j=_t.R16_EXT),X===i.SHORT&&_t&&(j=_t.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),A===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&_t&&(j=_t.RG16_EXT),X===i.SHORT&&_t&&(j=_t.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&_t&&(j=_t.RGB16_EXT),X===i.SHORT&&_t&&(j=_t.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),A===i.RGBA){let Q=dt?ro:ne.getTransfer(tt);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=Q===ae?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_t&&(j=_t.RGBA16_EXT),X===i.SHORT&&_t&&(j=_t.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(D,A){let X;return D?A===null||A===Nn||A===Us?X=i.DEPTH24_STENCIL8:A===An?X=i.DEPTH32F_STENCIL8:A===Rr&&(X=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Nn||A===Us?X=i.DEPTH_COMPONENT24:A===An?X=i.DEPTH_COMPONENT32F:A===Rr&&(X=i.DEPTH_COMPONENT16),X}function M(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ce&&D.minFilter!==Ie?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){let A=new WeakRef(D);n.get(D).__ref=A,g.add(A),v.register(D,A,A)}function T(D){let A=n.get(D).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function C(D){P(D.target)}function L(D){I(D.target)}function P(D){D.removeEventListener("dispose",C),T(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function I(D){D.removeEventListener("dispose",L),T(D),W(D)}function O(){for(let D of g){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):P(A))}g.clear(),d.clear()}function z(D){let A=n.get(D);if(A.__webglInit===void 0)return;let X=D.source,rt=f.get(X);if(rt){let tt=rt[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(D),Object.keys(rt).length===0&&f.delete(X)}n.remove(D)}function F(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let X=D.source,rt=f.get(X);delete rt[A.__cacheKey],o.memory.textures--}function W(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&P(X),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let dt=0;dt<A.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(A.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let rt=D.textures;for(let tt=0,dt=rt.length;tt<dt;tt++){let _t=n.get(rt[tt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(rt[tt])}n.remove(D)}let H=0;function $(){H=0}function Z(){return H}function lt(D){H=D}function et(){let D=H;return D>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function V(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function st(D,A){let X=n.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let rt=D.image;if(rt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(X,D,A);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function ht(D,A){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Ge(X,D,A);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Rt(D,A){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Ge(X,D,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function ut(D,A){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Tn(X,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let Wt={[ti]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Ee={[Ce]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},Ht={[xf]:i.NEVER,[Ih]:i.ALWAYS,[_f]:i.LESS,[Ch]:i.LEQUAL,[vf]:i.EQUAL,[Ph]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function ce(D,A){if(A.type===An&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ie||A.magFilter===ll||A.magFilter===To||A.magFilter===Wn||A.minFilter===Ie||A.minFilter===ll||A.minFilter===To||A.minFilter===Wn)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Wt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Wt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Wt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ee[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ee[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ce||A.minFilter!==To&&A.minFilter!==Wn||A.type===An&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),E(A));let rt=A.source,tt=f.get(rt);tt===void 0&&(tt={},f.set(rt,tt));let dt=V(A);if(dt!==D.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),tt[dt].usedTimes++;let _t=tt[D.__cacheKey];_t!==void 0&&(tt[D.__cacheKey].usedTimes--,_t.usedTimes===0&&F(A)),D.__cacheKey=dt,D.__webglTexture=tt[dt].texture}return X}function Kt(D,A,X){return Math.floor(Math.floor(D/X)/A)}function sn(D,A,X,rt){let dt=D.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,rt,A.data);else{dt.sort((U,K)=>U.start-K.start);let _t=0;for(let U=1;U<dt.length;U++){let K=dt[_t],J=dt[U],mt=K.start+K.count,ct=Kt(J.start,A.width,4),ft=Kt(K.start,A.width,4);J.start<=mt+1&&ct===ft&&Kt(J.start+J.count-1,A.width,4)===ct?K.count=Math.max(K.count,J.start+J.count-K.start):(++_t,dt[_t]=J)}dt.length=_t+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,K=dt.length;U<K;U++){let J=dt[U],mt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),ft=mt%A.width,Ut=Math.floor(mt/A.width),jt=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,ft,Ut,jt,at,X,rt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Ge(D,A,X){let rt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=i.TEXTURE_3D);let tt=de(D,A),dt=A.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+X);let _t=n.get(dt);if(dt.version!==_t.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let at=ne.getPrimaries(ne.workingColorSpace),Bt=A.colorSpace===si?null:ne.getPrimaries(A.colorSpace),Jt=A.colorSpace===si||at===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=x(A.image,!1,s.maxTextureSize);Q=kt(A,Q);let pt=r.convert(A.format,A.colorSpace),U=r.convert(A.type),K=w(A.internalFormat,pt,U,A.normalized,A.colorSpace,A.isVideoTexture);ce(rt,A);let J,mt=A.mipmaps,ct=A.isVideoTexture!==!0,ft=_t.__version===void 0||tt===!0,Ut=dt.dataReady,jt=M(A,Q);if(A.isDepthTexture)K=_(A.format===Hi,A.type),ft&&(ct?e.texStorage2D(i.TEXTURE_2D,1,K,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,K,Q.width,Q.height,0,pt,U,null));else if(A.isDataTexture)if(mt.length>0){ct&&ft&&e.texStorage2D(i.TEXTURE_2D,jt,K,mt[0].width,mt[0].height);for(let at=0,Bt=mt.length;at<Bt;at++)J=mt[at],ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,U,J.data):e.texImage2D(i.TEXTURE_2D,at,K,J.width,J.height,0,pt,U,J.data);A.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(i.TEXTURE_2D,jt,K,Q.width,Q.height),Ut&&sn(A,Q,pt,U)):e.texImage2D(i.TEXTURE_2D,0,K,Q.width,Q.height,0,pt,U,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,K,mt[0].width,mt[0].height,Q.depth);for(let at=0,Bt=mt.length;at<Bt;at++)if(J=mt[at],A.format!==Rn)if(pt!==null)if(ct){if(Ut)if(A.layerUpdates.size>0){let Jt=Hh(J.width,J.height,A.format,A.type);for(let St of A.layerUpdates){let he=J.data.subarray(St*Jt/J.data.BYTES_PER_ELEMENT,(St+1)*Jt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,J.width,J.height,1,pt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,K,J.width,J.height,Q.depth,0,J.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,pt,U,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,K,J.width,J.height,Q.depth,0,pt,U,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(i.TEXTURE_2D,jt,K,mt[0].width,mt[0].height);for(let at=0,Bt=mt.length;at<Bt;at++)J=mt[at],A.format!==Rn?pt!==null?ct?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,at,K,J.width,J.height,0,J.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,pt,U,J.data):e.texImage2D(i.TEXTURE_2D,at,K,J.width,J.height,0,pt,U,J.data)}else if(A.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,K,Q.width,Q.height,Q.depth),Ut)if(A.layerUpdates.size>0){let at=Hh(Q.width,Q.height,A.format,A.type);for(let Bt of A.layerUpdates){let Jt=Q.data.subarray(Bt*at/Q.data.BYTES_PER_ELEMENT,(Bt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,Q.width,Q.height,1,pt,U,Jt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,U,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,Q.width,Q.height,Q.depth,0,pt,U,Q.data);else if(A.isData3DTexture)ct?(ft&&e.texStorage3D(i.TEXTURE_3D,jt,K,Q.width,Q.height,Q.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,U,Q.data)):e.texImage3D(i.TEXTURE_3D,0,K,Q.width,Q.height,Q.depth,0,pt,U,Q.data);else if(A.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(i.TEXTURE_2D,jt,K,Q.width,Q.height);else{let at=Q.width,Bt=Q.height;for(let Jt=0;Jt<jt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,K,at,Bt,0,pt,U,null),at>>=1,Bt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),d.add(A),at.onpaint=Bt=>{let Jt=Bt.changedElements;for(let St of d)Jt.includes(St.image)&&(St.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Jt=i.RGBA,St=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Jt,St,he,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ct&&ft){let at=Xt(mt[0]);e.texStorage2D(i.TEXTURE_2D,jt,K,at.width,at.height)}for(let at=0,Bt=mt.length;at<Bt;at++)J=mt[at],ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt,U,J):e.texImage2D(i.TEXTURE_2D,at,K,pt,U,J);A.generateMipmaps=!1}else if(ct){if(ft){let at=Xt(Q);e.texStorage2D(i.TEXTURE_2D,jt,K,at.width,at.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,U,Q)}else e.texImage2D(i.TEXTURE_2D,0,K,pt,U,Q);y(A)&&A.mipmapsAutoUpdate===!0&&b(rt),_t.__version=dt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Tn(D,A,X){if(A.image.length!==6)return;let rt=de(D,A),tt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let dt=n.get(tt);if(tt.version!==dt.__version||rt===!0){e.activeTexture(i.TEXTURE0+X);let _t=ne.getPrimaries(ne.workingColorSpace),j=A.colorSpace===si?null:ne.getPrimaries(A.colorSpace),Q=A.colorSpace===si||_t===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pt=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,K=[];for(let St=0;St<6;St++)!pt&&!U?K[St]=x(A.image[St],!0,s.maxCubemapSize):K[St]=U?A.image[St].image:A.image[St],K[St]=kt(A,K[St]);let J=K[0],mt=r.convert(A.format,A.colorSpace),ct=r.convert(A.type),ft=w(A.internalFormat,mt,ct,A.normalized,A.colorSpace),Ut=A.isVideoTexture!==!0,jt=dt.__version===void 0||rt===!0,at=tt.dataReady,Bt=M(A,J);ce(i.TEXTURE_CUBE_MAP,A);let Jt;if(A.isDepthTexture){if(ft=_(A.format===Hi,A.type),jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,J.width,J.height,0,mt,ct,null)}else if(pt){Ut&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ft,J.width,J.height);for(let St=0;St<6;St++){Jt=K[St].mipmaps;for(let he=0;he<Jt.length;he++){let je=Jt[he];A.format!==Rn?mt!==null?Ut?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,je.width,je.height,mt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,ft,je.width,je.height,0,je.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,0,0,je.width,je.height,mt,ct,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he,ft,je.width,je.height,0,mt,ct,je.data)}}}else{if(Jt=A.mipmaps,Ut&&jt){Jt.length>0&&Bt++;let St=Xt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ft,St.width,St.height)}for(let St=0;St<6;St++)if(U){Ut?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,K[St].width,K[St].height,mt,ct,K[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,K[St].width,K[St].height,0,mt,ct,K[St].data);for(let he=0;he<Jt.length;he++){let $i=Jt[he].image[St].image;Ut?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,$i.width,$i.height,mt,ct,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,ft,$i.width,$i.height,0,mt,ct,$i.data)}}else{Ut?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,mt,ct,K[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,mt,ct,K[St]);for(let he=0;he<Jt.length;he++){let je=Jt[he];Ut?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,0,0,mt,ct,je.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,he+1,ft,mt,ct,je.image[St])}}}y(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),dt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Te(D,A,X,rt,tt,dt){let _t=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=w(X.internalFormat,_t,j,X.normalized,X.colorSpace),pt=n.get(A),U=n.get(X);if(U.__renderTarget=A,!pt.__hasExternalTextures){let K=Math.max(1,A.width>>dt),J=Math.max(1,A.height>>dt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,Q,K,J,A.depth,0,_t,j,null):e.texImage2D(tt,dt,Q,K,J,0,_t,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Mt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,tt,U.__webglTexture,0,be(A)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,tt,U.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function hi(D,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let rt=A.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,dt=_(A.stencilBuffer,tt),_t=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),dt,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,dt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,D)}else{let rt=A.textures;for(let tt=0;tt<rt.length;tt++){let dt=rt[tt],_t=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=w(dt.internalFormat,_t,j,dt.normalized,dt.colorSpace);Mt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),Q,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(D,A,X){let rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(A.depthTexture);tt.__renderTarget=A;let dt=rt?A.depthTexture.image[0]:A.depthTexture.image;(!tt.__webglTexture||dt.width!==A.width||dt.height!==A.height)&&(dt.width=A.width,dt.height=A.height,A.depthTexture.needsUpdate=!0),rt?ut(A.depthTexture,0):st(A.depthTexture,0);let _t=tt.__webglTexture,j=be(A),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pt=A.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ui)Mt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,_t,0);else if(A.depthTexture.format===Hi)Mt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Q,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Q,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(D){let A=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=rt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let rt=0;rt<6;rt++)Je(A.__webglFramebuffer[rt],D,rt);else D.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],D,0):Je(A.__webglFramebuffer,D,0);else if(X){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=i.createRenderbuffer(),hi(A.__webglDepthbuffer[rt],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),hi(A.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bn(D,A,X){let rt=n.get(D);A!==void 0&&Te(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&On(D)}function zn(D){let A=D.texture,X=n.get(D),rt=n.get(A);D.addEventListener("dispose",L),E(D);let tt=D.textures,dt=D.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=A.version,o.memory.textures++),dt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_t)for(let j=0,Q=tt.length;j<Q;j++){let pt=n.get(tt[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Mt(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let pt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),K=w(Q.internalFormat,pt,U,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),J=be(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,K,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),hi(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Te(X.__webglFramebuffer[j][Q],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Te(X.__webglFramebuffer[j],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let j=0,Q=tt.length;j<Q;j++){let pt=tt[j],U=n.get(pt),K=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,U.__webglTexture),ce(K,pt),Te(X.__webglFramebuffer,D,pt,i.COLOR_ATTACHMENT0+j,K,0),y(pt)&&b(K)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),ce(j,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Te(X.__webglFramebuffer[Q],D,A,i.COLOR_ATTACHMENT0,j,Q);else Te(X.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,j,0);y(A)?b(j):A.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&On(D)}function k(D){let A=D.textures;for(let X=0,rt=A.length;X<rt;X++){let tt=A[X];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let dt=S(D),_t=n.get(tt).__webglTexture;e.bindTexture(dt,_t),b(dt),e.unbindTexture()}}}let kn=[];function Me(D){if(D.samples>0){if(Mt(D)===!1){let A=D.textures,X=D.width,rt=D.height,tt=i.COLOR_BUFFER_BIT,dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(D),j=A.length>1;if(j)for(let pt=0;pt<A.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<A.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let U=n.get(A[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,rt,0,0,X,rt,tt,i.NEAREST),l===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&kn.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<A.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let U=n.get(A[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function be(D){return Math.min(s.maxSamples,D.samples)}function Mt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function We(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function kt(D,A){let X=D.colorSpace,rt=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==so&&X!==si&&(ne.getTransfer(X)===ae?(rt!==Rn||tt!==ln)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",X)),A}function Xt(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=$,this.getTextureUnits=Z,this.setTextureUnits=lt,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=Rt,this.setTextureCube=ut,this.rebindTextures=Bn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Mt,this.dispose=O}function Ly(i,t){function e(n,s=si){let r,o=ne.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Po)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Io||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Lo||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Dy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding!="undefined",m=new eu,p={},x=e.getContextAttributes(),y=null,b=null,S=[],w=[],_=new At,M=null,E=null,T=new bn;T.viewport=new Se;let C=new bn;C.viewport=new Se;let L=[T,C],P=new sl,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=S[V];return st===void 0&&(st=new vr,S[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=S[V];return st===void 0&&(st=new vr,S[V]=st),st.getGripSpace()},this.getHand=function(V){let st=S[V];return st===void 0&&(st=new vr,S[V]=st),st.getHandSpace()};function z(V){let st=w.indexOf(V.inputSource);if(st===-1)return;let ht=S[st];ht!==void 0&&(ht.update(V.inputSource,V.frame,c||o),ht.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let V=0;V<S.length;V++){let st=w[V];st!==null&&(w[V]=null,S[V].disconnect(st))}I=null,O=null,m.reset();for(let V in p)delete p[V];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,b=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Rt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Hi:Ui,Rt=x.stencil?Us:Nn);let Wt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new tn(u.textureWidth,u.textureHeight,{format:Rn,type:ln,depthTexture:new ii(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new tn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(V){for(let st=0;st<V.removed.length;st++){let ht=V.removed[st],Rt=w.indexOf(ht);Rt>=0&&(w[Rt]=null,S[Rt].disconnect(ht))}for(let st=0;st<V.added.length;st++){let ht=V.added[st],Rt=w.indexOf(ht);if(Rt===-1){for(let Wt=0;Wt<S.length;Wt++)if(Wt>=w.length){w.push(ht),Rt=Wt;break}else if(w[Wt]===null){w[Wt]=ht,Rt=Wt;break}if(Rt===-1)break}let ut=S[Rt];ut&&ut.connect(ht)}}function H(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let st=V.near,ht=V.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),P.near=C.near=T.near=st,P.far=C.far=T.far=ht,(I!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,O=P.far),P.layers.mask=V.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Rt=V.parent,ut=P.cameras;H(P,Rt);for(let Wt=0;Wt<ut.length;Wt++)H(ut[Wt],Rt);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),$(V,P,Rt)};function $(V,st,ht){ht===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ht.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=gr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(V){return p[V]};let Z=null;function lt(V,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Rt=!1;ht.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let Ht=0;Ht<ht.length;Ht++){let ce=ht[Ht],de=null;if(f!==null)de=f.getViewport(ce);else{let sn=d.getViewSubImage(u,ce);de=sn.viewport,Ht===0&&(t.setRenderTargetTextures(b,sn.colorTexture,sn.depthStencilTexture),t.setRenderTarget(b))}let Kt=L[Ht];Kt===void 0&&(Kt=new bn,Kt.layers.enable(Ht),Kt.viewport=new Se,L[Ht]=Kt),Kt.matrix.fromArray(ce.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ce.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(de.x,de.y,de.width,de.height),Ht===0&&(P.matrix.copy(Kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(Kt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ht=d.getDepthInformation(ht[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,s.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ht=0;Ht<ht.length;Ht++){let ce=ht[Ht].camera;if(ce){let de=p[ce];de||(de=new fo,p[ce]=de);let Kt=d.getCameraImage(ce);de.sourceTexture=Kt}}}}for(let ht=0;ht<S.length;ht++){let Rt=w[ht],ut=S[ht];Rt!==null&&ut!==void 0&&ut.update(Rt,st,c||o)}Z&&Z(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let et=new tp;et.setAnimationLoop(lt),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},Uy=new qt,hp=new Gt;hp.set(-1,0,0,0,1,0,0,0,1);function Fy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,b=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Oy(i,t,e,n){let s={},r={};function o(x,y){let b=y.program;n.uniformBlockBinding(x,b,s[x.id])}function a(x,y){let b=s[x.id];b===void 0&&(g(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(x,S);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let y=i.createBuffer(),b=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],b=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,_=b.length;w<_;w++){let M=b[w];if(Array.isArray(M))for(let E=0,T=M.length;E<T;E++)h(M[E],w,E,S);else h(M,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,b,S){if(u(x,y,b,S)===!0){let w=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let E=0;E<_.length;E++){let T=_[E],C=v(T,!0);d(T,x.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,b){typeof x=="number"||typeof x=="boolean"?y[b]=x:x.isMatrix3?(y[b]=x.elements[0],y[b+1]=x.elements[1],y[b+2]=x.elements[2],y[b+3]=0,y[b+4]=x.elements[3],y[b+5]=x.elements[4],y[b+6]=x.elements[5],y[b+7]=0,y[b+8]=x.elements[6],y[b+9]=x.elements[7],y[b+10]=x.elements[8],y[b+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-b),b):x.toArray(y,b)}function u(x,y,b,S){let w=x.value,_=y+"_"+b;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let M=S[_],E=!1;for(let T=0;T<w.length;T++)f(w[T],M,T)===!0&&(E=!0);return E}return f(w,S,_)}function f(x,y,b){if(y[b]===void 0)return typeof x=="number"||typeof x=="boolean"?y[b]=x:ArrayBuffer.isView(x)?y[b]=x.slice():y[b]=x.clone(),!0;{let S=y[b];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let y=x.uniforms,b=0,S=16;for(let _=0,M=y.length;_<M;_++){let E=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,C=E.length;T<C;T++){let L=E[T],P=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(y[_])||Array.isArray(L.value),O=b;for(let F=0,W=P.length;F<W;F++){let H=P[F],$=v(H,I),Z=b%S,lt=Z%$.boundary,et=Z+lt;b+=lt,et!==0&&S-et<$.storage&&(b+=S-et),F===0&&(O=b),b+=$.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((b-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let w=b%S;return w>0&&(b+=S-w),x.__size=b,x.__cache={},this}function v(x,y){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function zy(){return xi===null&&(xi=new pi(By,16,16,ds,cn),xi.name="DFG_LUT",xi.minFilter=Ie,xi.magFilter=Ie,xi.wrapS=di,xi.wrapT=di,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Zl=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,m=new Set([ml,pl,fl]),p=new Set([ln,Nn,Rr,Us,hl,ul]),x=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,P=null,I=null,O=null;this._outputColorSpace=Re;let z=0,F=0,W=null,H=-1,$=null,Z=new Se,lt=new Se,et=null,V=new bt(0),st=0,ht=e.width,Rt=e.height,ut=1,Wt=null,Ee=null,Ht=new Se(0,0,ht,Rt),ce=new Se(0,0,ht,Rt),de=!1,Kt=new is,sn=new Oa,Ge=!1,Tn=!1,Te=new qt,hi=new N,Je=new Se,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function zn(){return W===null?ut:1}let k=n;function kn(R,B){return e.getContext(R,B)}let Me,be,Mt,We,kt,Xt,D,A,X,rt,tt,dt,_t,j,Q,pt,U,K,J,mt,ct,ft,Ut;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let B="webgl2";if(k=kn(B,R),k===null)throw kn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Vt("WebGLRenderer: "+R.message),R}function jt(){Me=new J_(k),Me.init(),ct=new Ly(k,Me),be=new z_(k,Me,t,ct),Mt=new Py(k,Me),be.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),P=k.createFramebuffer(),I=k.createFramebuffer(),O=k.createFramebuffer(),We=new K_(k),kt=new gy,Xt=new Iy(k,Me,Mt,kt,be,ct,We),D=new Z_(T),A=new eg(k),ft=new O_(k,A),X=new j_(k,A,We,ft),rt=new ev(k,X,A,ft,We),K=new tv(k,be,Xt),Q=new k_(kt),tt=new my(T,D,Me,be,ft,Q),dt=new Fy(T,kt),_t=new _y,j=new wy(Me),U=new F_(T,D,Mt,rt,g,l),pt=new Cy(T,rt,be),Ut=new Oy(k,We,be,Mt),J=new B_(k,Me,We),mt=new Q_(k,Me,We),We.programs=tt.programs,T.capabilities=be,T.extensions=Me,T.properties=kt,T.renderLists=_t,T.shadowMap=pt,T.state=Mt,T.info=We}v!==ln&&(E=new iv(v,e.width,e.height,a,s,r));let at=new nu(T,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(R){R!==void 0&&(ut=R,this.setSize(ht,Rt,!1))},this.getSize=function(R){return R.set(ht,Rt)},this.setSize=function(R,B,Y=!0){if(at.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=R,Rt=B,e.width=Math.floor(R*ut),e.height=Math.floor(B*ut),Y===!0&&(e.style.width=R+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(ht*ut,Rt*ut).floor()},this.setDrawingBufferSize=function(R,B,Y){ht=R,Rt=B,ut=Y,e.width=Math.floor(R*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(v===ln){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(Ht)},this.setViewport=function(R,B,Y,G){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,B,Y,G),Mt.viewport(Z.copy(Ht).multiplyScalar(zn()).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,B,Y,G){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,B,Y,G),Mt.scissor(lt.copy(ce).multiplyScalar(zn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Mt.setScissorTest(de=R)},this.setOpaqueSort=function(R){Wt=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Y=!0){let G=0;if(R){let q=!1;if(W!==null){let vt=W.texture.format;q=m.has(vt)}if(q){let vt=W.texture.type,Ct=p.has(vt),xt=U.getClearColor(),Et=U.getClearAlpha(),Nt=xt.r,$t=xt.g,te=xt.b;Ct?(x[0]=Nt,x[1]=$t,x[2]=te,x[3]=Et,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=Nt,y[1]=$t,y[2]=te,y[3]=Et,k.clearBufferiv(k.COLOR,0,y))}else G|=k.COLOR_BUFFER_BIT}B&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),U.dispose(),_t.dispose(),j.dispose(),Xt.dispose(),kt.dispose(),D.dispose(),rt.dispose(),X.dispose(),ft.dispose(),Ut.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ku),at.removeEventListener("sessionend",td),ys.stop()};function Bt(R){R.preventDefault(),Dh("WebGLRenderer: Context Lost."),C=!0}function Jt(){Dh("WebGLRenderer: Context Restored."),C=!1;let R=We.autoReset,B=pt.enabled,Y=pt.autoUpdate,G=pt.needsUpdate,q=pt.type;jt(),We.autoReset=R,pt.enabled=B,pt.autoUpdate=Y,pt.needsUpdate=G,pt.type=q}function St(R){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let B=R.target;B.removeEventListener("dispose",he),je(B)}function je(R){$i(R),kt.remove(R)}function $i(R){let B=kt.get(R).programs;B!==void 0&&(B.forEach(function(Y){tt.releaseProgram(Y)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,G,q,vt){B===null&&(B=On);let Ct=q.isMesh&&q.matrixWorld.determinantAffine()<0,xt=Q0(R,B,Y,G,q);Mt.setMaterial(G,Ct);let Et=Y.index,Nt=1;if(G.wireframe===!0){if(Et=X.getWireframeAttribute(Y),Et===void 0)return;Nt=2}let $t=Y.drawRange,te=Y.attributes.position,Pt=$t.start*Nt,ee=($t.start+$t.count)*Nt;vt!==null&&(Pt=Math.max(Pt,vt.start*Nt),ee=Math.min(ee,(vt.start+vt.count)*Nt)),Et!==null?(Pt=Math.max(Pt,0),ee=Math.min(ee,Et.count)):te!=null&&(Pt=Math.max(Pt,0),ee=Math.min(ee,te.count));let Fe=ee-Pt;if(Fe<0||Fe===1/0)return;ft.setup(q,G,xt,Y,Et);let ge,fe=J;if(Et!==null&&(ge=A.get(Et),fe=mt,fe.setIndex(ge)),q.isMesh)G.wireframe===!0?(Mt.setLineWidth(G.wireframeLinewidth*zn()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(q.isLine){let un=G.linewidth;un===void 0&&(un=1),Mt.setLineWidth(un*zn()),q.isLineSegments?fe.setMode(k.LINES):q.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else q.isPoints?fe.setMode(k.POINTS):q.isSprite&&fe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))fe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let un=q._multiDrawStarts,It=q._multiDrawCounts,yn=q._multiDrawCount,re=Et?A.get(Et).bytesPerElement:1,Ms=kt.get(G).currentProgram.getUniforms();for(let dn=0;dn<yn;dn++)Ms.setValue(k,"_gl_DrawID",dn),fe.render(un[dn]/re,It[dn])}else if(q.isInstancedMesh)fe.renderInstances(Pt,Fe,q.count);else if(Y.isInstancedBufferGeometry){let un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,un);fe.renderInstances(Pt,Fe,It)}else fe.render(Pt,Fe)};function Qu(R,B,Y,G){L!==null&&R.isNodeMaterial&&L.setObject(G,R),Ge===!0&&Q.setState(R,Y,!1),R.transparent===!0&&R.side===ue&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Yr(R,B,G),R.side=us,R.needsUpdate=!0,Yr(R,B,G),R.side=ue):Yr(R,B,G)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),L!==null&&L.renderStart(R,B,Y),w=j.get(Y),w.init(B),M.push(w),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Tn=this.localClippingEnabled,Ge=Q.init(this.clippingPlanes,Tn),Ge===!0&&Q.setGlobalState(this.clippingPlanes,B),L!==null&&pt.render(w.state.shadowsArray,Y,B);let G=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let xt=vt[Ct];Qu(xt,Y,B,q),G.add(xt)}else Qu(vt,Y,B,q),G.add(vt)}),w=M.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(R,B,Y=null){let G=this.compile(R,B,Y);return new Promise(q=>{function vt(){if(G.forEach(function(Ct){let Et=kt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Ct)}),G.size===0){q(R);return}setTimeout(vt,10)}Me.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Pc=null;function J0(R){Pc&&Pc(R)}function Ku(){ys.stop()}function td(){ys.start()}let ys=new tp;ys.setAnimationLoop(J0),typeof self!="undefined"&&ys.setContext(self),this.setAnimationLoop=function(R){Pc=R,at.setAnimationLoop(R),R===null?ys.stop():ys.start()},at.addEventListener("sessionstart",Ku),at.addEventListener("sessionend",td),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,B);let Y=at.enabled===!0&&at.isPresenting===!0,G=E!==null&&(W===null||Y)&&E.begin(T,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,W),w=j.get(R,M.length),w.init(B),w.state.textureUnits=Xt.getTextureUnits(),M.push(w),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?sn.setFromArrayCamera(B):Kt.setFromProjectionMatrix(Te,Vn,B.reversedDepth),Tn=this.localClippingEnabled,Ge=Q.init(this.clippingPlanes,Tn),S=_t.get(R,_.length),S.init(),_.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=T.xr.getDepthSensingMesh();Ct!==null&&Ic(Ct,B,-1/0,T.sortObjects)}Ic(R,B,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),T.sortObjects===!0&&S.sort(Wt,Ee),Bn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Bn&&U.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&Q.beginShadows();let q=w.state.shadowsArray;if(pt.render(q,R,B),Ge===!0&&Q.endShadows(),(G&&E.hasRenderPass())===!1){let Ct=S.opaque,xt=S.transmissive;if(w.setupLights(),B.isArrayCamera){let Et=B.cameras;if(xt.length>0)for(let Nt=0,$t=Et.length;Nt<$t;Nt++){let te=Et[Nt];nd(Ct,xt,R,te)}Bn&&U.render(R);for(let Nt=0,$t=Et.length;Nt<$t;Nt++){let te=Et[Nt];ed(S,R,te,te.viewport)}}else xt.length>0&&nd(Ct,xt,R,B),Bn&&U.render(R),ed(S,R,B)}W!==null&&F===0&&(Xt.updateMultisampleRenderTarget(W),Xt.updateRenderTargetMipmap(W)),G&&E.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),ft.resetDefaultState(),H=-1,$=null,M.pop(),M.length>0?(w=M[M.length-1],Xt.setTextureUnits(w.state.textureUnits),Ge===!0&&Q.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function Ic(R,B,Y,G){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Ct=B.isArrayCamera?sn:Kt;if(!R.frustumCulled||R.intersectsFrustum(Ct)){G&&Je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let xt=rt.update(R),Et=R.material;Et.visible&&S.push(R,xt,Et,Y,Je.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Ct=B.isArrayCamera?sn:Kt;if(!R.frustumCulled||R.intersectsFrustum(Ct)){let xt=rt.update(R),Et=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Je.copy(R.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Je.copy(xt.boundingSphere.center)),Je.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(Et)){let Nt=xt.groups;for(let $t=0,te=Nt.length;$t<te;$t++){let Pt=Nt[$t],ee=Et[Pt.materialIndex];ee&&ee.visible&&S.push(R,xt,ee,Y,Je.z,Pt,B)}}else Et.visible&&S.push(R,xt,Et,Y,Je.z,null,B)}}}let vt=R.children;for(let Ct=0,xt=vt.length;Ct<xt;Ct++)Ic(vt[Ct],B,Y,G)}function ed(R,B,Y,G){let{opaque:q,transmissive:vt,transparent:Ct}=R;w.setupLightsView(Y),Ge===!0&&Q.setGlobalState(T.clippingPlanes,Y),G&&Mt.viewport(Z.copy(G)),q.length>0&&Qo(q,B,Y),vt.length>0&&Qo(vt,B,Y),Ct.length>0&&Qo(Ct,B,Y),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function nd(R,B,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Pt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new tn(1,1,{generateMipmaps:!0,type:Pt?cn:ln,minFilter:Wn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let vt=w.state.transmissionRenderTarget[G.id],Ct=G.viewport||Z;vt.setSize(Ct.z*T.transmissionResolutionScale,Ct.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),Et=T.getActiveCubeFace(),Nt=T.getActiveMipmapLevel();T.setRenderTarget(vt),T.getClearColor(V),st=T.getClearAlpha(),st<1&&T.setClearColor(16777215,.5),T.clear(),Bn&&U.render(Y);let $t=T.toneMapping;T.toneMapping=mi;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Ge===!0&&Q.setGlobalState(T.clippingPlanes,G),Qo(R,Y,G),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ee=0,Fe=B.length;ee<Fe;ee++){let ge=B[ee],{object:fe,geometry:un,material:It,group:yn}=ge;if(It.side===ue&&fe.layers.test(G.layers)){let re=It.side;It.side=an,It.needsUpdate=!0,id(fe,Y,G,un,It,yn),It.side=re,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}T.setRenderTarget(xt,Et,Nt),T.setClearColor(V,st),te!==void 0&&(G.viewport=te),T.toneMapping=$t}function Qo(R,B,Y){let G=B.isScene===!0?B.overrideMaterial:null;for(let q=0,vt=R.length;q<vt;q++){let Ct=R[q],{object:xt,geometry:Et,group:Nt}=Ct,$t=Ct.material;$t.allowOverride===!0&&G!==null&&($t=G),xt.layers.test(Y.layers)&&id(xt,B,Y,Et,$t,Nt)}}function id(R,B,Y,G,q,vt){L!==null&&q.isNodeMaterial&&L.setObject(R,q),R.onBeforeRender(T,B,Y,G,q,vt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(T,B,Y,G,R,vt),q.transparent===!0&&q.side===ue&&q.forceSinglePass===!1?(q.side=an,q.needsUpdate=!0,T.renderBufferDirect(Y,B,G,q,R,vt),q.side=us,q.needsUpdate=!0,T.renderBufferDirect(Y,B,G,q,R,vt),q.side=ue):T.renderBufferDirect(Y,B,G,q,R,vt),R.onAfterRender(T,B,Y,G,q,vt)}function sd(R){let B=0;for(let Y of R)Y.texture!==null&&B++;return B}function Yr(R,B,Y){B.isScene!==!0&&(B=On);let G=kt.get(R),q=w.state.lights,vt=w.state.shadowsArray,Ct=q.state.version,xt=tt.getParameters(R,q.state,vt,B,Y,w.state.lightProbeGridArray),Et=tt.getProgramCacheKey(xt),Nt=G.programs;G.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;G.envMap=D.get(R.envMap||G.environment,$t),G.envMapRotation=G.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Nt===void 0&&(R.addEventListener("dispose",he),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let te=Nt.get(Et);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===Ct)return od(R,xt),te}else xt.uniforms=tt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,Y,xt),R.onBeforeCompile(xt,T),te=tt.acquireProgram(xt,Et),Nt.set(Et,te),G.uniforms=xt.uniforms;let Pt=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=Q.uniform),od(R,xt),G.needsLights=tm(R),G.lightsStateVersion=Ct,G.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.lightProbe.value=q.state.probe,Pt.sunLights.value=q.state.sun,Pt.sunLightShadows.value=q.state.sunShadow,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.sunShadowMatrix.value=q.state.sunShadowMatrix,Pt.sunShadowCascade.value=q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=sd(w.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function j0(R,B,Y,G,q){let vt=kt.get(R),Ct=vt.currentProgram.id+","+G+","+q,xt=vt.programVariants.get(Ct);return xt===void 0?(xt=Yr(R,B,Y),vt.programVariants.set(Ct,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=q),xt}function rd(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Pr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function od(R,B){let Y=kt.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Q0(R,B,Y,G,q){B.isScene!==!0&&(B=On),Xt.resetTextureUnits();let vt=B.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,xt=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ne.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=D.get(G.envMap||Ct,Et),$t=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,te=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!Y.morphAttributes.position,ee=!!Y.morphAttributes.normal,Fe=!!Y.morphAttributes.color,ge=mi;G.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ge=T.toneMapping);let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,un=fe!==void 0?fe.length:0,It=kt.get(G),yn=w.state.lights;if(Ge===!0&&(Tn===!0||R!==$)){let Ae=R===$&&G.id===H;Q.setState(G,R,Ae)}let re=!1,Ms=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==yn.state.version||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==Nt||G.fog===!0&&It.fog!==vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==te||It.morphTargets!==Pt||It.morphNormals!==ee||It.morphColors!==Fe||It.morphTargetsCount!==un||It.numLightProbeGrids!==sd(w.state.lightProbeGridArray)?re=!0:(It.outputColorSpace!==xt||It.toneMapping!==ge)&&(Ms=!0):(re=!0,It.__version=G.version);let dn=It.currentProgram;(re===!0||Ms===!0)&&(dn=Ms===!0?j0(G,B,q,xt,ge):Yr(G,B,q),L&&G.isNodeMaterial&&L.onUpdateProgram(G,dn,It));let Ko=!1,Zi=!1,bs=!1,se=dn.getUniforms(),rn=It.uniforms;if(Mt.useProgram(dn.program)&&(Ko=!0,Zi=!0,bs=!0),G.id!==H&&(H=G.id,Zi=!0),Ko||$!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),se.setValue(k,"projectionMatrix",R.projectionMatrix),se.setValue(k,"viewMatrix",R.matrixWorldInverse);let Qe=se.map.cameraPosition;Qe!==void 0&&Qe.setValue(k,hi.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&se.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&se.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Zi=!0,bs=!0)}if(It.needsLights&&(yn.state.sunShadowMap.length>0&&se.setValue(k,"sunShadowMap",yn.state.sunShadowMap,Xt),yn.state.directionalShadowMap.length>0&&se.setValue(k,"directionalShadowMap",yn.state.directionalShadowMap,Xt),yn.state.spotShadowMap.length>0&&se.setValue(k,"spotShadowMap",yn.state.spotShadowMap,Xt),yn.state.pointShadowMap.length>0&&se.setValue(k,"pointShadowMap",yn.state.pointShadowMap,Xt)),q.isSkinnedMesh){se.setOptional(k,q,"bindMatrix"),se.setOptional(k,q,"bindMatrixInverse");let Ae=q.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),se.setValue(k,"boneTexture",Ae.boneTexture,Xt))}q.isBatchedMesh&&(se.setOptional(k,q,"batchingTexture"),se.setValue(k,"batchingTexture",q._matricesTexture,Xt),se.setOptional(k,q,"batchingIdTexture"),se.setValue(k,"batchingIdTexture",q._indirectTexture,Xt),se.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&se.setValue(k,"batchingColorTexture",q._colorsTexture,Xt));let Jn=Y.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&K.update(q,Y,dn),(Zi||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,se.setValue(k,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zy()),Zi){if(se.setValue(k,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&K0(rn,bs),vt&&G.fog===!0&&dt.refreshFogUniforms(rn,vt),dt.refreshMaterialUniforms(rn,G,ut,Rt,w.state.transmissionRenderTarget[R.id]),It.needsLights&&It.numLightProbeGrids>0){let Ae=b,Qe=0;for(let Ai of w.state.lightProbeGridArray)Ai.texture!==null&&(Ae.textures[Qe]=Ai.texture,Ae.min[Qe]=Ai.boundingBox.min,Ae.max[Qe]=Ai.boundingBox.max,Ae.resolution[Qe]=Ai.resolution,Qe++);for(let Ai in Ae)Ae[Ai].length=Qe;rn.probesSH.value=Ae.textures,rn.probesMin.value=Ae.min,rn.probesMax.value=Ae.max,rn.probesResolution.value=Ae.resolution}Pr.upload(k,rd(It),rn,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Pr.upload(k,rd(It),rn,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&se.setValue(k,"center",q.center),se.setValue(k,"modelViewMatrix",q.modelViewMatrix),se.setValue(k,"normalMatrix",q.normalMatrix),se.setValue(k,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Ae=G.uniformsGroups;for(let Qe=0,Ai=Ae.length;Qe<Ai;Qe++){let ld=Ae[Qe];Ut.update(ld,dn),Ut.bind(ld,dn)}}return dn}function K0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function tm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,B,Y){let G=kt.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(R.texture).__webglTexture=B,kt.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Y=kt.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){W=R,z=B,F=Y;let G=null,q=!1,vt=!1;if(R){let xt=kt.get(R);if(xt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(k.FRAMEBUFFER,xt.__webglFramebuffer),Z.copy(R.viewport),lt.copy(R.scissor),et=R.scissorTest,Mt.viewport(Z),Mt.scissor(lt),Mt.setScissorTest(et),H=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(R);else if(xt.__hasExternalTextures)Xt.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(xt.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(R)}}let Et=R.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Nt=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Nt[B])?G=Nt[B][Y]:G=Nt[B],q=!0):R.samples>0&&Xt.useMultisampledRTT(R)===!1?G=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[Y]:G=Nt,Z.copy(R.viewport),lt.copy(R.scissor),et=R.scissorTest}else Z.copy(Ht).multiplyScalar(ut).floor(),lt.copy(ce).multiplyScalar(ut).floor(),et=de;if(Y!==0&&(G=P),Mt.bindFramebuffer(k.FRAMEBUFFER,G)&&Mt.drawBuffers(R,G),Mt.viewport(Z),Mt.scissor(lt),Mt.setScissorTest(et),q){let xt=kt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,Y)}else if(vt){let xt=B;for(let Et=0;Et<R.textures.length;Et++){let Nt=kt.get(R.textures[Et]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,Y,xt)}}else if(R!==null&&Y!==0){let xt=kt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,Y)}H=-1};function ad(R){let B=kt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=be.textureFormatReadable(R.format),B.__typeReadable=be.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Y,G,q,vt,Ct,xt=0){if(!(R&&R.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et){Mt.bindFramebuffer(k.FRAMEBUFFER,Et);try{let Nt=R.textures[xt],$t=Nt.format,te=Nt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let Pt=ad(Nt);if(Pt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-G&&Y>=0&&Y<=R.height-q&&k.readPixels(B,Y,G,q,ct.convert($t),ct.convert(te),vt)}finally{let Nt=W!==null?kt.get(W).__webglFramebuffer:null;Mt.bindFramebuffer(k.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,G,q,vt,Ct,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct],Array.isArray(Et)&&(Et=Et[0])),Et)if(B>=0&&B<=R.width-G&&Y>=0&&Y<=R.height-q){Mt.bindFramebuffer(k.FRAMEBUFFER,Et);let Nt=R.textures[xt],$t=Nt.format,te=Nt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let Pt=ad(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(B,Y,G,q,ct.convert($t),ct.convert(te),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Fe=W!==null?kt.get(W).__webglFramebuffer:null;Mt.bindFramebuffer(k.FRAMEBUFFER,Fe);let ge=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ef(k,ge,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ee),k.deleteSync(ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Y=0){let G=Math.pow(2,-Y),q=Math.floor(R.image.width*G),vt=Math.floor(R.image.height*G),Ct=B!==null?B.x:0,xt=B!==null?B.y:0;Xt.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ct,xt,q,vt),Mt.unbindTexture()},this.copyTextureToTexture=function(R,B,Y=null,G=null,q=0,vt=0){let Ct,xt,Et,Nt,$t,te,Pt,ee,Fe,ge=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(Y!==null)Ct=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Nt=Y.min.x,$t=Y.min.y,te=Y.isBox3?Y.min.z:0;else{let se=Math.pow(2,-q);Ct=Math.floor(ge.width*se),xt=Math.floor(ge.height*se),R.isDataArrayTexture?Et=ge.depth:R.isData3DTexture?Et=Math.floor(ge.depth*se):Et=1,Nt=0,$t=0,te=0}G!==null?(Pt=G.x,ee=G.y,Fe=G.z):(Pt=0,ee=0,Fe=0);let fe=ct.convert(B.format),un=ct.convert(B.type),It;B.isData3DTexture?(Xt.setTexture3D(B,0),It=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xt.setTexture2DArray(B,0),It=k.TEXTURE_2D_ARRAY):(Xt.setTexture2D(B,0),It=k.TEXTURE_2D),Mt.activeTexture(k.TEXTURE0),Mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),Mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Mt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let yn=Mt.getParameter(k.UNPACK_ROW_LENGTH),re=Mt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ms=Mt.getParameter(k.UNPACK_SKIP_PIXELS),dn=Mt.getParameter(k.UNPACK_SKIP_ROWS),Ko=Mt.getParameter(k.UNPACK_SKIP_IMAGES);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,ge.width),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ge.height),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Nt),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,$t),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,te);let Zi=R.isDataArrayTexture||R.isData3DTexture,bs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let se=kt.get(R),rn=kt.get(B),Jn=kt.get(se.__renderTarget),Ae=kt.get(rn.__renderTarget);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Qe=0;Qe<Et;Qe++)Zi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(R).__webglTexture,q,te+Qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,vt,Fe+Qe)),k.blitFramebuffer(Nt,$t,Nt+Ct,$t+xt,Pt,ee,Pt+Ct,ee+xt,k.DEPTH_BUFFER_BIT,k.NEAREST);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||kt.has(R)){let se=kt.get(R),rn=kt.get(B);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,I),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Jn=0;Jn<Et;Jn++)Zi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,se.__webglTexture,q,te+Jn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,se.__webglTexture,q),bs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,vt,Fe+Jn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,vt),q!==0?k.blitFramebuffer(Nt,$t,Nt+Ct,$t+xt,Pt,ee,Pt+Ct,ee+xt,k.COLOR_BUFFER_BIT,k.NEAREST):bs?k.copyTexSubImage3D(It,vt,Pt,ee,Fe+Jn,Nt,$t,Ct,xt):k.copyTexSubImage2D(It,vt,Pt,ee,Nt,$t,Ct,xt);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else bs?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(It,vt,Pt,ee,Fe,Ct,xt,Et,fe,un,ge.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(It,vt,Pt,ee,Fe,Ct,xt,Et,fe,ge.data):k.texSubImage3D(It,vt,Pt,ee,Fe,Ct,xt,Et,fe,un,ge):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Pt,ee,Ct,xt,fe,un,ge.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Pt,ee,ge.width,ge.height,fe,ge.data):k.texSubImage2D(k.TEXTURE_2D,vt,Pt,ee,Ct,xt,fe,un,ge);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,yn),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ms),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,dn),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ko),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(It),Mt.unbindTexture()},this.initRenderTarget=function(R){kt.get(R).__webglFramebuffer===void 0&&Xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xt.setTextureCube(R,0):R.isData3DTexture?Xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xt.setTexture2DArray(R,0):Xt.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){z=0,F=0,W=null,Mt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var up={type:"change"},su={type:"start"},fp={type:"end"},Ql=new ns,dp=new Mn,ky=Math.cos(70*gi.DEG2RAD),Ye=new N,Cn=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},iu=1e-6,Kl=class extends So{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new ve,this._lastTargetPosition=new N,this._quat=new ve().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new N,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new N,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vy.bind(this),this._onPointerDown=Hy.bind(this),this._onPointerUp=Gy.bind(this),this._onContextMenu=Jy.bind(this),this._onMouseWheel=qy.bind(this),this._onKeyDown=Yy.bind(this),this._onTouchStart=$y.bind(this),this._onTouchMove=Zy.bind(this),this._onMouseDown=Wy.bind(this),this._onMouseMove=Xy.bind(this),this._interceptControlDown=jy.bind(this),this._interceptControlUp=Qy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(up),this.update(),this.state=oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ye.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<ky?this.object.lookAt(this.target):(dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>iu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>iu||this._lastTargetPosition.distanceToSquared(this.target)>iu?(this.dispatchEvent(up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Hy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Gy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fp),this.state=oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(su)}function Xy(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qy(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(su),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fp))}function Yy(i){this.enabled!==!1&&this._handleKeyDown(i)}function $y(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=oe.NONE;break}this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=oe.NONE;break}this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(su)}function Zy(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function Jy(i){this.enabled!==!1&&i.preventDefault()}function jy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ky=`precision highp float; varying vec2 vUv; uniform int mode; uniform vec3 base, base2; uniform vec2 texel; uniform float bump;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h2(vec2 p){ float n = h1(p); return vec2(n, h1(p + n + 7.7)); }
// value noise that repeats every P cells, so the picture has no seam
float vn(vec2 p, vec2 P){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec2 a = mod(i, P), b = mod(i + 1.0, P);
  return mix(mix(h1(a), h1(vec2(b.x, a.y)), f.x), mix(h1(vec2(a.x, b.y)), h1(b), f.x), f.y); }
float fbm(vec2 p, vec2 P){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * vn(p, P); p *= 2.0; P *= 2.0; a *= 0.5; } return s; }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
`,t1=`
void main(){
  vec3 c; float h, r; surf(vUv, c, h, r);
  if (mode == 0) { gl_FragColor = vec4(lin(clamp(c, 0.0, 1.0)), 1.0); return; }
  if (mode == 2) { gl_FragColor = vec4(0.0, clamp(r, 0.03, 1.0), 0.0, 1.0); return; }
  vec3 c2; float hx, hy, r2; surf(vUv + vec2(texel.x, 0.0), c2, hx, r2); surf(vUv + vec2(0.0, texel.y), c2, hy, r2);
  vec3 n = normalize(vec3((h - hx) * bump, (h - hy) * bump, 1.0));
  gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
}`,e1={wall:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 4.0, vec2(4.0)), stip = fbm(p * 90.0, vec2(90.0));
    h = wave * 0.9 + stip * 0.16; c = base * (0.975 + 0.05 * wave); r = 0.86 + 0.1 * stip; }`,render:`void surf(vec2 p, out vec3 c, out float h, out float r){
    float wave = fbm(p * 5.0, vec2(5.0)), grit = fbm(p * 120.0, vec2(120.0)), stain = fbm(p * vec2(9.0, 2.0) + 3.1, vec2(9.0, 2.0));
    h = wave * 0.5 + grit * 0.5; c = base * (0.93 + 0.08 * wave + 0.04 * grit - 0.05 * smoothstep(0.55, 0.8, stain)); r = 0.93; }`,marble:`uniform vec3 opt; void surf(vec2 p, out vec3 c, out float h, out float r){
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
    float t = h1(floor(g) + 0.4), w = fbm(p * 6.0, vec2(6.0)); h = l * (0.8 + 0.3 * t); c = mix(base2, base, clamp(0.25 + 0.6 * l, 0.0, 1.0)) * (0.84 + 0.2 * t + 0.14 * w); r = 1.0; }`},tc=new Qt(new wn(2,2));tc.frustumCulled=!1;var ru=new fi;ru.add(tc);var mp=new ki(-1,1,1,-1,0,1),ou=[];function gp(i){for(let t of ou)t(i)}function xp(i,t,{base:e,base2:n=e,ft:s,size:r=512,bump:o=1,opt:a=[0,0,0],maps:l=7}){let c=()=>new on({uniforms:{mode:{value:0},base:{value:pp(e)},base2:{value:pp(n)},texel:{value:new At(1/r,1/r)},bump:{value:o*(r/100)},opt:{value:new N(...a)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Ky+e1[t]+t1,depthTest:!1,depthWrite:!1,toneMapped:!1}),h={},d=[],u=(g,v,m)=>{let p=new tn(v,v,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wn,magFilter:Ie,wrapS:ti,wrapT:ti,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy()),colorSpace:m?Re:si});return p.texture.repeat.set(1/s,1/s),d.push([g,p]),p.texture};l&1&&(h.map=u(0,r,!0)),l&2&&(h.normalMap=u(1,r,!1)),l&4&&(h.roughnessMap=u(2,r>>1,!1));let f=g=>{let v=c(),m=g.getRenderTarget();tc.material=v;for(let[p,x]of d)v.uniforms.mode.value=p,g.setRenderTarget(x),g.render(ru,mp);g.setRenderTarget(m),v.dispose()};return f(i),ou.push(f),h}function pp(i){let t=new bt(i);return t.convertLinearToSRGB(),new N(t.r,t.g,t.b)}function _p(i,t,e,n){let s=()=>new on({uniforms:{t:{value:t},texel:{value:new At(1/e,1/e)},bump:{value:n*(e/100)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 texel; uniform float bump; float H(vec2 p){ float s = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += dot(texture2D(t, p + vec2(float(x), float(y)) * texel).rgb, vec3(0.33)); return s / 9.0; } void main(){ float h = H(vUv); vec3 n = normalize(vec3((h - H(vUv + vec2(texel.x * 1.5, 0.0))) * bump, (h - H(vUv + vec2(0.0, texel.y * 1.5))) * bump, 1.0)); gl_FragColor = vec4(n * 0.5 + 0.5, 1.0); }",depthTest:!1,depthWrite:!1,toneMapped:!1}),r=new tn(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wn,wrapS:ti,wrapT:ti,anisotropy:4});r.texture.repeat.copy(t.repeat);let o=a=>{let l=s(),c=a.getRenderTarget();tc.material=l,a.setRenderTarget(r),a.render(ru,mp),a.setRenderTarget(c),l.dispose()};return o(i),ou.push(o),r.texture}var En=[{id:"ivory",name:"Ivory & terracotta",wall:"#EFE5D3",trim:"#B4532A",plinth:"#6F5F52"},{id:"sage",name:"Sage & teak",wall:"#D9E1CF",trim:"#6E5135",plinth:"#5D6359"},{id:"monsoon",name:"Monsoon grey",wall:"#D6DADD",trim:"#3E5568",plinth:"#4E5862"},{id:"sandstone",name:"Sandstone",wall:"#E6C9A0",trim:"#7E4B2B",plinth:"#6B5848"},{id:"coastal",name:"Coastal blue",wall:"#D3E3EC",trim:"#245A7A",plinth:"#51606B"},{id:"marigold",name:"Marigold",wall:"#F1D79B",trim:"#9C3D22",plinth:"#6C5A45"}];function zs(i,t,e){let n=document.createElement("canvas");n.width=n.height=i,t(n.getContext("2d"),i);let s=new zi(n);return s.wrapS=s.wrapT=ti,s.colorSpace=Re,s.anisotropy=4,s.repeat.set(1/e,1/e),s}var au=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=Math.random()>.5?255:0;i.fillStyle=`rgba(${r},${r},${r},${n*Math.random()})`,i.fillRect(Math.random()*t,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}},n1=()=>zs(512,(i,t)=>{let s=t/8,r=t/8;i.fillStyle="#4a4a4a",i.fillRect(0,0,t,t);for(let o=0;o<8;o++)for(let a=0;a<8;a++){let l=a*r+(o%2?r/2:0),c=o*s,h=i.createLinearGradient(l,0,l+r,0),d=.92+Math.random()*.16;h.addColorStop(0,"rgb(120,120,120)"),h.addColorStop(.5,`rgb(${Math.round(250*d)},${Math.round(250*d)},${Math.round(250*d)})`),h.addColorStop(1,"rgb(120,120,120)"),i.fillStyle=h,i.fillRect(l-t,c,r-3,s-4),i.fillRect(l,c,r-3,s-4),i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(l,c+s-5,r-3,4)}au(i,t,3e3,.05)},3),i1=()=>zs(512,(i,t)=>{i.fillStyle="#4a4540",i.fillRect(0,0,t,t);let e=0;for(;e<t;){let n=28+Math.random()*34,s=-Math.random()*60;for(;s<t;){let r=50+Math.random()*90,o=new bt("#A39A8E").offsetHSL((Math.random()-.5)*.04,(Math.random()-.5)*.1,(Math.random()-.5)*.22);i.fillStyle=`#${o.getHexString()}`,i.fillRect(s+2,e+2,r-4,n-4),i.fillStyle="rgba(255,255,255,0.06)",i.fillRect(s+2,e+2,r-4,3),s+=r}e+=n}au(i,t,9e3,.08)},4),s1=(i="#A44A2C",t="#D8CDBF")=>zs(512,(e,n)=>{e.fillStyle=t,e.fillRect(0,0,n,n);let s=16,r=n/s,o=r*3;for(let a=0;a<s;a++)for(let l=a%2?-o/2:0;l<n;l+=o){let c=new bt(i).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.14);e.fillStyle=`#${c.getHexString()}`,e.fillRect(l+2,a*r+2,o-4,r-4)}au(e,n,6e3,.06)},4),r1=()=>zs(512,(i,t)=>{i.fillStyle="#6e2a15",i.fillRect(0,0,t,t);let e=6,n=t/e,s=n*2.2;for(let r=0;r<e;r++)for(let o=r%2?-s/2:0;o<t;o+=s){let a=new bt("#A8492A").offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.12);i.fillStyle=`#${a.getHexString()}`,i.fillRect(o+3,r*n+3,s-6,n-6)}for(let r=0;r<2600;r++)i.fillStyle=`rgba(50,15,5,${.25+Math.random()*.4})`,i.beginPath(),i.arc(Math.random()*t,Math.random()*t,1+Math.random()*2.5,0,6.3),i.fill()},4),o1=i=>zs(512,(t,e)=>{let s=e/10;for(let r=0;r<10;r++){let o=new bt(i).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.1);t.fillStyle=`#${o.getHexString()}`,t.fillRect(r*s,0,s-3,e),t.strokeStyle="rgba(40,22,10,0.12)";for(let a=0;a<6;a++){t.beginPath();let l=r*s+4+Math.random()*(s-8);t.moveTo(l,0),t.bezierCurveTo(l+3,e/3,l-3,2*e/3,l,e),t.stroke()}}},4),a1=()=>zs(256,(t,e)=>{t.fillStyle="#ffffff",t.fillRect(0,0,e,e),t.globalCompositeOperation="destination-out";let n=4,s=e/n;for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*s+s/2,l=o*s+s/2;t.beginPath();for(let c=0;c<4;c++){let h=c*Math.PI/2;t.ellipse(a+Math.cos(h)*s*.2,l+Math.sin(h)*s*.2,s*.17,s*.09,h,0,Math.PI*2)}t.fill()}},1.5),l1=()=>zs(256,(i,t)=>{i.fillStyle="#ffffff",i.fillRect(0,0,t,t);let e=16,n=t/e;for(let s=0;s<e;s++)i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(0,s*n+n*.7,t,n*.3)},1.2),c1=()=>{let i=document.createElement("canvas");i.width=1024,i.height=320;let t=i.getContext("2d"),e=(s,r,o)=>{t.save(),t.beginPath(),t.rect(s,0,r,320),t.clip(),o(s,r),t.restore()};e(0,512,(s,r)=>{t.fillStyle="#dccdb4",t.fillRect(s,0,r,320),t.fillStyle="#c98a2c",t.beginPath(),t.arc(s+350,105,52,0,7),t.fill(),[["#c9a878",150,24],["#a9683a",190,30],["#6f4a30",225,26],["#4c5238",262,20],["#2c2f27",292,14]].forEach(([o,a,l],c)=>{t.fillStyle=o,t.beginPath(),t.moveTo(s,320);for(let h=0;h<=r;h+=4)t.lineTo(s+h,a+l*Math.sin(h*.011*(1+c*.35)+c*2)+5*Math.sin(h*.09+c)+3*Math.sin(h*.31));t.lineTo(s+r,320),t.fill()})}),e(512,512,(s,r)=>{t.fillStyle="#e6dccb",t.fillRect(s,0,r,320);for(let[o,a,l,c,h]of[[60,40,170,230,"#b9744a"],[190,90,150,190,"#54604c"],[310,50,130,170,"#d3b07a"],[260,190,190,90,"#3b3430"]])t.globalAlpha=.9,t.fillStyle=h,t.beginPath(),t.roundRect?t.roundRect(s+o,a,l,c,60):t.rect(s+o,a,l,c),t.fill();t.globalAlpha=1});for(let s=0;s<26e3;s++){let r=Math.random()>.5?255:0;t.fillStyle=`rgba(${r},${r},${r},${.07*Math.random()})`,t.fillRect(Math.random()*1024,Math.random()*320,1+Math.random()*7,1)}let n=new zi(i);return n.colorSpace=Re,n.anisotropy=4,n};function vp(i,{quick:t=!1}={}){let e=t?512:1024,n=t?256:512,s=y=>new xn({roughness:.85,metalness:0,...y}),r=(y,b)=>xp(i,y,{size:n,...b}),o=y=>new At(y,y),a=r("wall",{base:"#ffffff",ft:5,bump:1.6,maps:3}),l=r("render",{base:"#ffffff",ft:6,bump:3,maps:3}),c={map:a.map,normalMap:a.normalMap,normalScale:o(.5)},h={map:l.map,normalMap:l.normalMap,normalScale:o(.14)},d=(y,b,S={})=>s({map:y,normalMap:_p(i,y,n,b),...S}),u=(y,b,S={})=>s({...r(y,{size:e,...b}),roughness:1,normalScale:o(.6),...S}),f=r("timber",{base:"#ffffff",base2:"#a8917c",ft:2.2,bump:.7,size:e}),g=r("weave",{base:"#ffffff",base2:"#cfc6ba",ft:.8,bump:1.3,opt:[t?40:56,1,0],maps:3}),v={base:"#e9dfcf",base2:"#b79f80",ft:8,bump:1.6},m={ext:s({color:En[0].wall,...h,roughness:.93}),int:s({color:"#efe6d8",...c,roughness:.9}),ceil:s({color:"#f7f3ea",...c,roughness:.95}),skirt:s({color:"#d9cbb4",roughness:.4}),rail:s({color:"#eee5d7",...c}),coping:s({color:En[0].trim,...h,roughness:.7}),band:s({color:En[0].wall,...h,roughness:.9}),shade:s({color:"#E9E4DA",...h}),slab:s({color:"#E7E2D9",...h,roughness:.95}),plinth:s({color:En[0].plinth,...h,roughness:.9}),frame:s({color:"#2f2a26",roughness:.42,metalness:.35}),teak:s({color:"#7a4726",...f,roughness:.9}),glass:new Sr({color:"#c9dbe0",roughness:.03,metalness:0,transparent:!0,opacity:.2,emissive:"#FFC56E",emissiveIntensity:0,specularIntensity:1,envMapIntensity:1.6,depthWrite:!1}),tread:s({...r("granite",{base:"#262426",base2:"#77736f",ft:2,maps:5}),roughness:1}),riser:s({color:"#e9dfcf",...c,roughness:.6}),waist:s({color:"#ECE6DC",...c,roughness:.95}),steel:s({color:"#23211f",roughness:.42,metalness:.6}),handrail:s({color:"#7a4d2e",...f,roughness:.75}),lining:s({color:"#7a5236",...f,roughness:.85}),"floor:tile":u("marble",{...v,opt:[4,.8,.14]}),"floor:kitchen":u("marble",{base:"#dfd3c0",base2:"#a48c70",ft:8,bump:1.6,opt:[4,.4,.26]}),"floor:wood":u("planks",{base:"#a8744a",base2:"#5f3a22",ft:8,bump:2}),"floor:wet":u("marble",{base:"#c9c4b8",base2:"#8b8375",ft:8,bump:2.2,opt:[8,.7,.3],size:n}),"floor:terrace":u("paving",{base:"#b9694a",base2:"#9a5236",ft:8,bump:2.4,opt:[8,0,.7],size:n}),"floor:paver":u("paving",{base:"#a39c90",base2:"#8a8378",ft:6,bump:3,opt:[8,1,.85],size:n}),"floor:granite":u("granite",{base:"#6e655c",base2:"#a79c8f",ft:3,size:n,maps:5}),"floor:marble":u("marble",{base:"#f2ece2",base2:"#b9b0a4",ft:8,bump:1.2,opt:[4,1,.1]}),grass:s({...r("lawn",{base:"#8d9c60",base2:"#4d5a38",ft:7,bump:3.4,size:e,maps:3}),roughness:1}),road:s({...r("asphalt",{base:"#6a696a",ft:5,bump:2.2,maps:3}),roughness:.95,normalScale:o(.35)}),paver:s({...r("paving",{base:"#c9beac",base2:"#a99d8a",ft:6,bump:2.6,opt:[4,0,.8]}),roughness:1}),compound:s({color:"#E8E1D4",...h}),trunk:s({color:"#6B4A2F"}),leaf:s({color:"#5E8C4A",roughness:.9,flatShading:!0}),tank:s({color:"#25282C",roughness:.6}),furniture:s({vertexColors:!0,roughness:.75}),trim:s({color:En[0].trim,...h,roughness:.8}),accent:s({color:En[0].trim,...h,roughness:.75}),accentSoft:s({color:"#EADFCF",roughness:.9,side:ue}),column:s({color:"#F6F1E7",...h,roughness:.7}),roofTile:d(n1(),5,{color:"#B4532A",roughness:.78,side:ue}),roofRidge:s({color:"#7A2E17",roughness:.7}),fascia:s({color:"#4E3020",roughness:.6,side:ue}),stone:d(i1(),5,{roughness:.92}),brick:d(s1(),4,{roughness:.9}),laterite:d(r1(),5,{roughness:.95}),wood:d(o1("#8A5A35"),4,{roughness:.55}),acp:s({color:"#3A3F46",roughness:.35,metalness:.45}),jaali:s({color:"#C46A43",alphaMap:a1(),transparent:!1,alphaTest:.5,side:ue,roughness:.85}),shutter:s({color:"#2F5B45",map:l1(),roughness:.6}),glassrail:new Sr({color:"#BFDCE3",roughness:.03,transparent:!0,opacity:.2,side:ue,depthWrite:!1,envMapIntensity:1.5}),capExt:s({color:En[0].wall,roughness:.92}),capInt:s({color:"#F6F2EA",roughness:.95}),poche:new gn({color:"#2A2623",side:ue}),planGlass:new gn({color:"#4FA3D1",side:ue}),planLine:new gn({color:"#5C544C",side:ue})},p=y=>s({vertexColors:!0,...y}),x={side:ue};return m.f={wood:p({...f,roughness:.95,normalScale:o(.5),...x}),fabric:p({...g,roughness:.96,normalScale:o(.8),...x}),cloth:p({...g,roughness:.92,normalScale:o(.25),...x}),leather:p({...r("leather",{base:"#ffffff",base2:"#8a6a58",ft:1.6,bump:1.8}),roughness:1,normalScale:o(.6)}),rug:p({...r("rug",{base:"#ffffff",base2:"#94836d",ft:2.6,bump:4,maps:3}),roughness:1}),metal:p({roughness:.28,metalness:.92}),steel:p({roughness:.36,metalness:.75}),dark:p({roughness:.5}),ceramic:p({roughness:.12,...x}),stone:p({...r("marble",{base:"#ffffff",base2:"#cdbda6",ft:5,bump:0,opt:[1,.8,.2],maps:5,size:n}),roughness:1}),granite:p({map:null,...r("granite",{base:"#2b2a2c",base2:"#8b8782",ft:2,maps:5}),roughness:1}),tile:p({...r("paving",{base:"#f1eadd",base2:"#ddd2bf",ft:2,bump:1.6,opt:[8,1,.16]}),roughness:1}),gloss:p({roughness:.32}),matt:p({roughness:.9}),clay:p({roughness:.82,...x}),paint:p({roughness:.25,metalness:.15,envMapIntensity:1.4,...x}),leaf:p({roughness:.5,...x}),screen:p({roughness:.08}),mirror:p({roughness:.03,metalness:1}),glass:new xn({color:"#eef6f6",roughness:.04,transparent:!0,opacity:.22,depthWrite:!1,...x}),pane:new xn({color:"#dff0ee",roughness:.04,transparent:!0,opacity:.16,depthWrite:!1,...x}),art:p({map:c1(),roughness:.8}),drape:Object.assign(p({...g,roughness:.96,normalScale:o(.6),...x}),{userData:{sway:.022}}),sheer:Object.assign(new xn({color:"#fffaf0",map:g.map,roughness:1,transparent:!0,opacity:.5,depthWrite:!1,...x}),{userData:{sway:.05}}),cove:new gn({vertexColors:!0,blending:wo,transparent:!0,depthWrite:!1,fog:!1,...x}),shade:p({roughness:.9,emissive:"#ffc98a",emissiveIntensity:.25,...x}),glow:p({roughness:.6,emissive:"#ffd7a0",emissiveIntensity:1.2,...x})},m}function yp(i,t){i.ext.color.set(t.wall);let e=n=>{let s=.3*n.r+.6*n.g+.1*n.b;return n.lerp(new bt(s,s,s),.2).multiplyScalar(.92)};e(i.coping.color.set(t.trim)),i.plinth.color.set(t.plinth),e(i.trim.color.set(t.trim)),e(i.accent.color.set(t.accent||t.trim)),i.acp.color.set(t.accent||"#3A3F46"),i.accentSoft.color.set(t.wall).offsetHSL(0,0,-.06),t.roofColor&&(i.roofTile.color.set(t.roofColor),i.roofRidge.color.set(t.roofColor).offsetHSL(0,0,-.12)),i.capExt.userData.dark||i.capExt.color.set(t.wall),i.band.color.set(t.wall).offsetHSL(0,.02,-.12)}var cu=document.currentScript&&(document.currentScript.src.match(/[?&]v=([a-f0-9]+)/)||[])[1],h1={int:[.8,.76,.69],ceil:[.86,.84,.79],rail:[.78,.74,.68],slab:[.76,.73,.68],riser:[.76,.72,.66],tread:[.05,.05,.05],frame:[.05,.06,.07],teak:[.16,.08,.04],steel:[.04,.04,.05],handrail:[.08,.05,.03],grass:[.09,.16,.04],road:[.09,.09,.1],paver:[.4,.36,.3],plinth:[.22,.18,.15],shade:[.75,.71,.64],compound:[.7,.66,.57],"floor:tile":[.62,.55,.45],"floor:marble":[.68,.63,.55],"floor:kitchen":[.55,.49,.4],"floor:wood":[.3,.16,.08],"floor:wet":[.42,.41,.38],"floor:terrace":[.4,.17,.09],"floor:paver":[.35,.32,.28],"floor:granite":[.12,.11,.1],stone:[.32,.29,.25],brick:[.33,.1,.05],laterite:[.35,.09,.04],wood:[.24,.12,.06],acp:[.06,.07,.08]},u1=new Set(["glass","glassrail","jaali","contact"]),Mp=1,lu=1.9,d1=2.6,ze={uniforms:{lmDay:{value:null},lmLamp:{value:null},lmSize:{value:new At(1,1)},uDay:{value:new bt(1,1,1)},uLamp:{value:new bt(0,0,0)},uBaked:{value:0},uSkyE:{value:1},uTime:{value:0},uProbe:{value:0},uRoomE:{value:1},pMin:{value:new N},pMax:{value:new N},pAt:{value:new N}}},nc=new pi(new Float32Array([1,1,1,1]),1,1,Rn,An);nc.needsUpdate=!0;ze.uniforms.lmDay.value=ze.uniforms.lmLamp.value=nc;var f1={map:{v:"attribute vec2 aLm; centroid varying vec2 vLm;",vs:"vLm = aLm;",f:"centroid varying vec2 vLm; uniform sampler2D lmDay, lmLamp; uniform vec2 lmSize;",fs:"vec3 bakedDay = texture2D(lmDay, vLm / lmSize).rgb, bakedLamp = texture2D(lmLamp, vLm / lmSize).rgb;"},point:{v:"attribute vec3 aDay, aLamp; centroid varying vec3 vDay, vLamp;",vs:"vDay = aDay; vLamp = aLamp;",f:"centroid varying vec3 vDay, vLamp;",fs:"vec3 bakedDay = max(vDay, vec3(0.0)), bakedLamp = max(vLamp, vec3(0.0));"}},p1=Yt.envmap_physical_pars_fragment.replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
  if (uProbe > 0.0) {
    vec3 wp = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
    if (all(greaterThan(wp, pMin - 0.5)) && all(lessThan(wp, pMax + 0.5))) {
      vec3 a = (pMax - wp) / reflectVec, b = (pMin - wp) / reflectVec, m = max(a, b); float far = max(0.0, min(min(m.x, m.y), m.z));
      reflectVec = normalize(wp + reflectVec * far - pAt);
    }
  }`),Oo=[],hu=new WeakMap,wp=(i,t)=>(hu.get(i)||{})["baked_"+t];function Lr(i,t){let e="baked_"+t,n=hu.get(i)||{};if(n[e])return n[e];let s=i.clone();s.color=i.color,i.emissive&&(s.emissive=i.emissive);let r=f1[t],o=i.userData.sway||0;return Oo.push(s),s.onBeforeCompile=a=>{Object.assign(a.uniforms,ze.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${r.v}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.vs}`),o&&(a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace(r.vs,`${r.vs}
 float sw = sin(uTime * 0.9 + position.x * 0.7 + position.z * 0.9) * 0.6 + sin(uTime * 1.7 + position.y * 0.8 + position.x * 2.1 + position.z * 1.7) * 0.4; transformed += vec3(normal.x, 0.0, normal.z) * sw * ${o.toFixed(3)};`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${r.f}
uniform vec3 uDay, uLamp; uniform float uBaked, uSkyE, uProbe, uRoomE; uniform vec3 pMin, pMax, pAt;`).replace("#include <envmap_physical_pars_fragment>",p1).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        ${r.fs}
        vec3 bakedE = bakedDay * uDay + bakedLamp * uLamp;
        irradiance = mix(irradiance, bakedE, uBaked);
        iblIrradiance *= 1.0 - uBaked;
        // what this spot can see of the sky, it can also reflect; indoors that is the lit room
        vec3 openTo = min(bakedE / max(uSkyE, 0.02), vec3(1.15)), lit = 0.35 + 0.65 * min(bakedE / max(uRoomE, 0.02), vec3(1.2));
        radiance *= mix(vec3(1.0), mix(openTo, lit, uProbe), uBaked);`)},s.customProgramCacheKey=()=>e+o,n[e]=s,hu.set(i,n),s}function Ep(i){let t=[],e=(_,M)=>{for(let E of _)u1.has(E[6])||t.push({b:E,dens:typeof M=="function"?M(E[6]):M})};e(i.site.boxes,d1);let n=_=>_==="int"||_==="rail"||_.startsWith("floor:")||_==="ceil"?Mp:_.startsWith("f:")?1.5:lu;for(let _ of i.floors){e(_.slab,lu),e(_.ceil||[],Mp),e(_.floors,n),e(_.walls.inside,n),e(_.detail,n),e(_.stairs,n),e(_.furniture,n);for(let M of["front","back","left","right"])e(_.walls[M],n)}e(i.roof.boxes,lu);let s=t.length,r=new Float32Array(s*9),o=new bt;t.forEach(({b:_},M)=>{r.set([_[0],_[1],-_[5],_[3],_[4],-_[2]],M*9);let E=_[6].startsWith("f:")?(o.set(_[6].slice(2)),[o.r,o.g,o.b]):h1[_[6]]||[.6,.55,.48];r.set(E,M*9+6)});let a=4,l=new Map,c=(_,M)=>_*4096+M;for(let _=0;_<s;_++){let M=_*9;if(!(r[M+3]-r[M]>60))for(let E=Math.floor(r[M]/a);E<=Math.floor(r[M+3]/a);E++)for(let T=Math.floor(r[M+2]/a);T<=Math.floor(r[M+5]/a);T++){let C=c(E+2e3,T+2e3),L=l.get(C);L||l.set(C,L=[]),L.push(_)}}let h=(_,M,E,T)=>{let C=l.get(c(Math.floor(_/a)+2e3,Math.floor(E/a)+2e3));if(C)for(let L of C){let P=L*9;if(L!==T&&_>r[P]&&_<r[P+3]&&M>r[P+1]&&M<r[P+4]&&E>r[P+2]&&E<r[P+5])return!0}return!1},d=[[0,1,2,1],[0,-1,2,1],[1,1,0,2],[1,-1,0,2],[2,1,0,1],[2,-1,0,1]],u=[],f=new Map;for(let _=0;_<s;_++){let M=_*9,E=t[_].dens,T=new Array(6).fill(null);for(let C=0;C<6;C++){let[L,P,I,O]=d[C],z=r[M+3+I]-r[M+I],F=r[M+3+O]-r[M+O];if(z<.02||F<.02)continue;let W=!1,H=[0,0,0];H[L]=(P>0?r[M+3+L]:r[M+L])+P*.02;for(let V=0;V<25&&!W;V++)H[I]=r[M+I]+z*(.03+.235*(V%5)),H[O]=r[M+O]+F*(.03+.235*Math.floor(V/5)),W=!h(H[0],H[1],H[2],_);if(!W)continue;let $=V=>V<.6?1:Math.max(2,Math.min(96,Math.ceil(V/E)+1)),Z=$(z),lt=$(F),et={nu:Z,nv:lt,box:_,face:C,x:0,y:0};u.push(et),T[C]=et}f.set(t[_].b,T)}let g=512,v=2,m=0,p=2;for(let _ of[...u].sort((M,E)=>E.nv-M.nv))v+_.nu>g&&(v=0,m+=p,p=0),_.x=v,_.y=m,v+=_.nu,p=Math.max(p,_.nv);let x=m+p,y=new Int32Array(u.length*7);u.forEach((_,M)=>y.set([_.x,_.y,_.nu,_.nv,_.box,_.face,0],M*7));let b=new Map,S=[],w=_=>{let M=_.box*9,[E,T,C,L]=d[_.face];return{at:T>0?r[M+3+E]:r[M+E],u0:r[M+C],u1:r[M+3+C],v0:r[M+L],v1:r[M+3+L]}};for(let _ of u){_.w=w(_);let M=_.face+":"+Math.round(_.w.at*20),E=b.get(M);E||b.set(M,E=[]),E.push(_)}for(let _ of b.values())for(let M of _)for(let E of _)if(!(M===E||M.w.u0>E.w.u1+.06||E.w.u0>M.w.u1+.06||M.w.v0>E.w.v1+.06||E.w.v0>M.w.v1+.06))for(let T=0;T<M.nv;T++)for(let C=0;C<M.nu;C++){let L=C===0||C===M.nu-1,P=T===0||T===M.nv-1;if(!L&&!P)continue;let I=M.w.u0+(M.w.u1-M.w.u0)*(M.nu>1?C/(M.nu-1):.5),O=M.w.v0+(M.w.v1-M.w.v0)*(M.nv>1?T/(M.nv-1):.5);if(I<E.w.u0-.06||I>E.w.u1+.06||O<E.w.v0-.06||O>E.w.v1+.06)continue;let z=E.nu>1?Math.max(0,Math.min(1,(I-E.w.u0)/(E.w.u1-E.w.u0)))*(E.nu-1):0,F=E.nv>1?Math.max(0,Math.min(1,(O-E.w.v0)/(E.w.v1-E.w.v0)))*(E.nv-1):0,W=Math.min(Math.floor(z),Math.max(0,E.nu-2)),H=Math.min(Math.floor(F),Math.max(0,E.nv-2));S.push((M.y+T)*g+M.x+C,(E.y+H)*g+E.x+W,E.nu>1?1:0,E.nv>1?g:0,z-W,F-H)}return{seams:S,boxes:r,charts:y,place:f,W:g,H:x,patches:u.reduce((_,M)=>_+M.nu*M.nv,0)}}var fs=[.3,2.2,5,8.9],ic=class{constructor(t){this.rooms=[];let e=0,n=[];for(let s of t.floors)for(let r of s.rooms){let a=r.x+.5,l=r.z+.5,c=Math.max(.1,r.w-2*.5),h=Math.max(.1,r.d-2*.5),d=Math.max(2,Math.min(9,Math.round(c/2.6)+1)),u=Math.max(2,Math.min(9,Math.round(h/2.6)+1)),f={F:s,r,x0:a,z0:l,w:c,d:h,nx:d,nz:u,at:e,base:s.base};for(let g=0;g<u;g++)for(let v=0;v<fs.length;v++)for(let m=0;m<d;m++)for(let p=0;p<6;p++)n.push(a+c*m/(d-1),s.base+fs[v],-(l+h*g/(u-1)),p===0?1:p===1?-1:0,p===2?1:p===3?-1:0,p===4?1:p===5?-1:0),e++;f.n=e-f.at,this.rooms.push(f)}this.data=new Float32Array(n),this.meshes=[],this.day=this.lamp=null}add(t,e){this.meshes.push({mesh:t,ranges:e})}room(t,e){let n=this.rooms.findIndex(s=>s.F===t);return this.rooms[n+e]}meter(t){if(!this.day)return null;let e=0,n=0;for(let s=t.at*3;s<(t.at+t.n)*3;s+=3)e+=.21*this.day[s]+.72*this.day[s+1]+.07*this.day[s+2],n+=.21*this.lamp[s]+.72*this.lamp[s+1]+.07*this.lamp[s+2];return[e/t.n,n/t.n]}spread(){for(let t of this.pouring());}spreadSlowly(t){let e=this.pouring();this.job=n=>{let s=performance.now();do if(e.next().done){this.job=null,t&&t();return}while(performance.now()-s<n)}}*pouring(){if(!this.day)return;let t=[],e=0;for(let{mesh:n,ranges:s}of this.meshes){let r=n.geometry.attributes.position,o=n.geometry.attributes.normal,a=n.geometry.attributes.aDay,l=n.geometry.attributes.aLamp,c=new Float32Array(a.array.length),h=new Float32Array(l.array.length);t.push([a,c],[l,h]);for(let d of s){let u=d.room,[f,g,v]=d.off||[0,0,0];for(let m=d.start;m<d.start+d.count;m++){++e&511||(yield);let p=r.getX(m)+f,x=r.getY(m)+g-u.base,y=-(r.getZ(m)+v),b=(p-u.x0)/u.w*(u.nx-1),S=(y-u.z0)/u.d*(u.nz-1);b=Math.max(0,Math.min(u.nx-1.001,b)),S=Math.max(0,Math.min(u.nz-1.001,S));let w=0;for(;w<fs.length-2&&x>fs[w+1];)w++;let _=Math.max(0,Math.min(1,(x-fs[w])/(fs[w+1]-fs[w]))),M=Math.floor(b),E=Math.floor(S),T=b-M,C=S-E,L=o.getX(m),P=o.getY(m),I=o.getZ(m),O=[L>0?0:1,P>0?2:3,I>0?4:5],z=[L*L,P*P,I*I],F=0,W=0,H=0,$=0,Z=0,lt=0;for(let et=0;et<8;et++){let V=(et&1?T:1-T)*(et&2?_:1-_)*(et&4?C:1-C);if(V<1e-4)continue;let st=u.at+(((E+(et>>2))*fs.length+w+(et>>1&1))*u.nx+M+(et&1))*6;for(let ht=0;ht<3;ht++){let Rt=V*z[ht],ut=(st+O[ht])*3;Rt<1e-4||(F+=Rt*this.day[ut],W+=Rt*this.day[ut+1],H+=Rt*this.day[ut+2],$+=Rt*this.lamp[ut],Z+=Rt*this.lamp[ut+1],lt+=Rt*this.lamp[ut+2])}}c[m*3]=F,c[m*3+1]=W,c[m*3+2]=H,h[m*3]=$,h[m*3+1]=Z,h[m*3+2]=lt}}}for(let[n,s]of t)n.array.set(s),n.needsUpdate=!0,yield}},Fo=[],ec=0,bp=(i,t,e)=>{let n=new pi(i instanceof Uint16Array?i:uu(i),t,e,Rn,cn);return n.minFilter=n.magFilter=Ie,n.needsUpdate=!0,n};function Tp(i,t,e,n){ze.report=null;let s=++ec,r=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1)),o=[],a=performance.now();for(let f of Fo)f.terminate();Fo=[];let l=0,c=f=>{let g=o.filter(Boolean),v=x=>{let y=new Float32Array(g[0][x].length),b=0;for(let S of g){let w=S.pass*S.pass;b+=w;let _=S[x];for(let M=0;M<y.length;M++)y[M]+=_[M]*w}for(let S=0;S<y.length;S++)y[S]/=b;return y},m=ze.uniforms,p=x=>{let y=i.seams,b=x.slice(),S=new Uint8Array(x.length/4).fill(1);for(let w=0;w<y.length;w+=6){let[_,M,E,T,C,L]=[y[w],y[w+1],y[w+2],y[w+3],y[w+4],y[w+5]];S[_]++;for(let P=0;P<3;P++){let I=O=>x[O*4+P];b[_*4+P]+=(I(M)*(1-C)+I(M+E)*C)*(1-L)+(I(M+T)*(1-C)+I(M+E+T)*C)*L}}for(let w=0;w<S.length;w++)if(S[w]>1)for(let _=0;_<3;_++)b[w*4+_]/=S[w];return b};for(let[x,y]of[[m.lmDay,"day"],[m.lmLamp,"lamps"]]){let b=x.value;x.value=bp(p(v(y)),i.W,i.H),b!==nc&&b.dispose()}m.lmSize.value.set(i.W,i.H),t.day=v("probeDay"),t.lamp=v("probeLamps"),f&&_1(d,i,m,t),h(f)},h=(f,g=!1)=>{let v=++l;t.spreadSlowly(()=>{s===ec&&v===l&&n(f)}),ze.report={ms:Math.round(performance.now()-a),workers:r,patches:i.patches,done:f,kept:g}},d=g1(i,t,e),u=()=>{try{for(let f=0;f<r;f++){let g=new Worker(`baker.js${cu?`?v=${cu}`:""}`);Fo.push(g),g.onmessage=v=>{let m=v.data;if(m.id!==ec||m.ms)return;o[f]=m;let p=o.filter(Boolean);if(p.length===r&&p.every(x=>x.done)){c(!0);for(let x of Fo)x.terminate();Fo=[]}else p.length===r&&Math.min(...p.map(x=>x.pass))>(o.shown||1)&&(o.shown=Math.min(...p.map(x=>x.pass)),c(!1))},g.postMessage({id:s,part:f,boxes:i.boxes,charts:i.charts,atlasW:i.W,atlasH:i.H,probes:t.data,...e,rays:Math.round(e.rays/r)})}}catch{}};x1(d).then(f=>{if(s!==ec)return;if(!f||f.W!==i.W||f.H!==i.H||f.probeDay.length!==t.data.length/2)return u();let g=ze.uniforms,v=(m,p)=>{let x=m.value;m.value=bp(p,i.W,i.H),x!==nc&&x.dispose()};v(g.lmDay,f.day),v(g.lmLamp,f.lamp),g.lmSize.value.set(i.W,i.H),t.day=f.probeDay,t.lamp=f.probeLamp,h(!0,!0)})}var m1=6;function g1(i,t,e){let n=2166136261,s=5381,r=o=>{let a=new Uint32Array(o.buffer,o.byteOffset,o.byteLength>>2);for(let l=0;l<a.length;l++)n=Math.imul(n^a[l],16777619),s=Math.imul(s,33)+a[l]|0};return r(i.boxes),r(i.charts),r(t.data),r(e.lamps),r(new Float32Array([...e.sun.dir,e.sun.e,...e.sky.top,...e.sky.horizon,e.rays,e.passes])),`${cu||"dev"}:${(n>>>0).toString(36)}${(s>>>0).toString(36)}`}var Ap=()=>new Promise((i,t)=>{try{let e=indexedDB.open("bricks3d-light",1);e.onupgradeneeded=()=>e.result.createObjectStore("light",{keyPath:"name"}),e.onsuccess=()=>i(e.result),e.onerror=e.onblocked=()=>t(new Error("shut"))}catch(e){t(e)}}),uu=i=>{let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=yr.toHalfFloat(Math.min(i[e],6e4));return t},Sp=i=>{let t=new Float32Array(i.length);for(let e=0;e<i.length;e++)t[e]=yr.fromHalfFloat(i[e]);return t};async function x1(i){try{let t=await Promise.race([Ap(),new Promise((n,s)=>setTimeout(()=>s(new Error("slow")),1200))]),e=await new Promise((n,s)=>{let r=t.transaction("light").objectStore("light").get(i);r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)});return t.close(),e?{W:e.W,H:e.H,day:e.day,lamp:e.lamp,probeDay:Sp(e.probeDay),probeLamp:Sp(e.probeLamp)}:null}catch{return null}}async function _1(i,t,e,n){try{let s={name:i,at:Date.now(),W:t.W,H:t.H,day:e.lmDay.value.image.data.slice(),lamp:e.lmLamp.value.image.data.slice(),probeDay:uu(n.day),probeLamp:uu(n.lamp)},r=await Ap(),o=r.transaction("light","readwrite").objectStore("light");o.put(s),o.getAll().onsuccess=a=>{for(let l of a.target.result.sort((c,h)=>h.at-c.at).slice(m1))o.delete(l.name)},o.transaction.oncomplete=()=>r.close()}catch{}}var Rp=i=>new Float32Array(i.floors.flatMap(t=>(t.ceil||[]).filter(e=>!e[7]).flatMap(e=>[e[0],t.base-.1,-e[5],e[3],e[4]+.05,-e[2]])));var ks=new bt;function it(i,t,e,n=.03,s=1,r=0){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let o=h=>{let d=h/2,u=[];for(let f=0;f<=s;f++)u.push(-d+n*f/s);for(let f=1;f<=r;f++)u.push(-d+n+(h-2*n)*f/(r+1));for(let f=s;f>=0;f--)u.push(d-n*f/s);return u},a=[i,t,e],l=a.map(o),c={pos:[],nor:[],uv:[],idx:[]};for(let h=0;h<6;h++){let d=h>>1,u=h&1?-1:1,f=d===0?2:0,g=d===1?2:1,v=l[f],m=l[g],p=c.pos.length/3,x=a[f]>a[g];for(let S of m)for(let w of v){let _=[0,0,0];_[d]=u*a[d]/2,_[f]=w,_[g]=S;let M=_.map((C,L)=>Math.max(-a[L]/2+n,Math.min(a[L]/2-n,C))),E=_.map((C,L)=>C-M[L]),T=Math.hypot(...E)||1;for(let C=0;C<3;C++)c.pos.push(M[C]+E[C]/T*n),c.nor.push(E[C]/T);x?c.uv.push(S,w):c.uv.push(w,S)}let y=(d===0||d===1?-1:1)*u<0,b=v.length;for(let S=0;S<m.length-1;S++)for(let w=0;w<b-1;w++){let _=p+S*b+w,M=_+1,E=_+b,T=E+1;y?c.idx.push(_,E,M,M,E,T):c.idx.push(_,M,E,M,T,E)}}return c}function vn(i,t){for(let e=0;e<i.pos.length;e+=3){let n=t(i.pos[e],i.pos[e+1],i.pos[e+2]);i.pos[e]=n[0],i.pos[e+1]=n[1],i.pos[e+2]=n[2]}return du(i)}function du(i){let t=new Map,e=s=>`${Math.round(i.pos[s*3]*400)},${Math.round(i.pos[s*3+1]*400)},${Math.round(i.pos[s*3+2]*400)}`,n=[];for(let s=0;s<i.pos.length/3;s++)n.push(e(s)),t.has(n[s])||t.set(n[s],[0,0,0]);for(let s=0;s<i.idx.length;s+=3){let[r,o,a]=[i.idx[s],i.idx[s+1],i.idx[s+2]],l=(m,p)=>i.pos[m*3+p],c=l(o,0)-l(r,0),h=l(o,1)-l(r,1),d=l(o,2)-l(r,2),u=l(a,0)-l(r,0),f=l(a,1)-l(r,1),g=l(a,2)-l(r,2),v=[h*g-d*f,d*u-c*g,c*f-h*u];for(let m of[r,o,a]){let p=t.get(n[m]);p[0]+=v[0],p[1]+=v[1],p[2]+=v[2]}}for(let s=0;s<n.length;s++){let r=t.get(n[s]),o=Math.hypot(...r)||1;i.nor[s*3]=r[0]/o,i.nor[s*3+1]=r[1]/o,i.nor[s*3+2]=r[2]/o}return i}function ps(i,t,e,{r:n=.16,puff:s=.12,seed:r=1}={}){let o=i/2,a=e/2;return vn(it(i,t,e,n,2,3),(l,c,h)=>{let d=(1-(l/o)**2)*(1-(h/a)**2),u=Math.sin(l*2.3+r*5.1)*Math.cos(h*2.9+r*3.7);return[l*(1+.012*u),c+Math.sign(c)*s*Math.max(0,d)+.02*u*(c>0?1:0),h]})}function Vi(i,t,e,n=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o of[1,-1]){let a=r.pos.length/3;for(let l=0;l<9;l++)for(let c=0;c<9;c++){let h=c/8*2-1,d=l/8*2-1,u=Math.pow(Math.max(0,(1-h**4)*(1-d**4)),.55),f=1-.09*(1-Math.abs(h*d)),g=.05*Math.sin(h*7+n*9)*Math.cos(d*5+n)*u;r.pos.push(h*i/2*(Math.abs(d)>.99?f:1-.09*(1-Math.abs(d))*(Math.abs(h)>.99?1:0)),d*t/2*(Math.abs(h)>.99?1:f+.09*(1-Math.abs(d))),o*(e/2)*(u+g)),r.nor.push(0,0,o),r.uv.push(h*i/2,d*t/2)}for(let l=0;l<8;l++)for(let c=0;c<8;c++){let h=a+l*9+c,d=h+1,u=h+9,f=u+1;o>0?r.idx.push(h,d,u,d,f,u):r.idx.push(h,u,d,d,u,f)}}return du(r)}function zt(i,t=20,e=1,n=1){let s={pos:[],nor:[],uv:[],idx:[]},r=[];for(let a=0;a<i.length-1;a++){let l=i[a+1][0]-i[a][0],c=i[a+1][1]-i[a][1],h=Math.hypot(l,c)||1;r.push([c/h,-l/h])}let o=0;for(let a=0;a<i.length-1;a++){let l=s.pos.length/3,c=(d,u)=>d&&u&&d[0]*u[0]+d[1]*u[1]>.72?[d[0]+u[0],d[1]+u[1]]:u||d,h=Math.hypot(i[a+1][0]-i[a][0],i[a+1][1]-i[a][1]);for(let d of[0,1]){let[u,f]=i[a+d],g=c(d?r[a+1]:r[a-1],r[a]),v=d&&r[a+1]&&r[a][0]*r[a+1][0]+r[a][1]*r[a+1][1]<=.72?r[a]:g;for(let m=0;m<=t;m++){let p=m/t*Math.PI*2,x=Math.cos(p),y=Math.sin(p);s.pos.push(u*x*e,f,u*y*n);let b=Math.hypot(v[0]*x/e,v[1],v[0]*y/n)||1;s.nor.push(v[0]*x/e/b,v[1]/b,v[0]*y/n/b),s.uv.push(m/t*Math.max(.6,u*6.28),o+d*h)}}o+=h;for(let d=0;d<t;d++){let u=l+d,f=u+1,g=u+t+1,v=g+1;s.idx.push(u,g,f,f,g,v)}}return s}function xe(i,t,e,n=e,s=10){let r=new N(...i),o=new N(...t),a=r.distanceTo(o),l=zt([[0,0],[e,0],[n,a],[0,a]],s),c=new ve().setFromUnitVectors(new N(0,1,0),o.clone().sub(r).normalize()),h=new N;for(let d=0;d<l.pos.length;d+=3)h.fromArray(l.pos,d).applyQuaternion(c).add(r).toArray(l.pos,d),h.fromArray(l.nor,d).applyQuaternion(c).toArray(l.nor,d);return l}function Mi(i,t,e,n=1,s=1){let r={pos:[],nor:[],uv:[],idx:[]};for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)r.pos.push(...i(a/t,o/e)),r.nor.push(0,1,0),r.uv.push(a/t*n,o/e*s);for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*(t+1)+a,c=l+1,h=l+t+1,d=h+1;r.idx.push(l,c,h,c,d,h)}return du(r)}var yi=class{constructor(){this.slots=new Map,this.m=new qt,this.room=null}at(t,e,n,s=0,r=!1){return this.m.makeRotationY(s*Math.PI/180).setPosition(t,e,n),r&&this.m.multiply(new qt().makeScale(-1,1,1)),this.flip=r,this}in(t){return this.room=t,this}add(t,e,n,s=0,r=0,o=0,a=0,l=0,c=0){let h=this.slots.get(t);h||this.slots.set(t,h={pos:[],nor:[],uv:[],col:[],idx:[],ranges:[]});let d=Math.PI/180,u=new qt().makeRotationFromEuler(new en(a*d,l*d,c*d,"YXZ")).setPosition(s,r,o).premultiply(this.m),f=new Gt().setFromMatrix4(u),g=h.pos.length/3,v=n.pos.length/3,m=new N;ks.set(e);let p=n.raw?0:g*.37%7,x=n.raw?0:g*.73%5;for(let b=0;b<v;b++)m.fromArray(n.pos,b*3).applyMatrix4(u),h.pos.push(m.x,m.y,m.z),m.fromArray(n.nor,b*3).applyMatrix3(f).normalize(),h.nor.push(m.x,m.y,m.z),h.uv.push(n.uv[b*2]+p,n.uv[b*2+1]+x),n.col?h.col.push(ks.r*n.col[b],ks.g*n.col[b],ks.b*n.col[b]):h.col.push(ks.r,ks.g,ks.b);for(let b=0;b<n.idx.length;b+=3)this.flip?h.idx.push(g+n.idx[b],g+n.idx[b+2],g+n.idx[b+1]):h.idx.push(g+n.idx[b],g+n.idx[b+1],g+n.idx[b+2]);let y=h.ranges[h.ranges.length-1];return y&&y.room===this.room?y.count+=v:h.ranges.push({start:g,count:v,room:this.room}),this}meshes(t=!0,e=!1){let n=[];for(let[s,r]of this.slots){let o=null;if(e){let h=new Map,d=u=>{let f=0,g=r.ranges.length-1;for(;f<g;){let v=f+g+1>>1;r.ranges[v].start<=u?f=v:g=v-1}return r.ranges[f].room};for(let u=0;u<r.idx.length;u+=3){let f=d(r.idx[u]),g=h.get(f);g||h.set(f,g=[]),g.push(r.idx[u],r.idx[u+1],r.idx[u+2])}r.idx=[],o=[];for(let[u,f]of h){o.push({room:u,start:r.idx.length,count:f.length});for(let g of f)r.idx.push(g)}}let a=new le,l=r.pos.length/3;a.setAttribute("position",new Ft(r.pos,3)),a.setAttribute("normal",new Ft(r.nor,3)),a.setAttribute("uv",new Ft(r.uv,2)),a.setAttribute("color",new Ft(r.col,3)),t&&(a.setAttribute("aDay",new Ft(new Float32Array(l*3).fill(.5),3)),a.setAttribute("aLamp",new Ft(new Float32Array(l*3),3))),a.setIndex(l>65535?new Cs(r.idx,1):new Rs(r.idx,1)),a.computeBoundingSphere();let c=o&&o.map(({room:h,start:d,count:u})=>{let f=new le,g=new Gn,v=new N;for(let m in a.attributes)f.setAttribute(m,a.attributes[m]);f.setIndex(a.index),f.setDrawRange(d,u);for(let m=d;m<d+u;m++)g.expandByPoint(v.fromArray(r.pos,r.idx[m]*3));return f.boundingBox=g,f.boundingSphere=g.getBoundingSphere(new ni),{room:h,geometry:f}});n.push({slot:s,geometry:a,ranges:r.ranges,rooms:c})}return n}};yi.prototype.at2=function(i,t,e,n){let s=this.m.clone();this.m.multiply(new qt().makeTranslation(i,t,e)),n(),this.m.copy(s)};yi.prototype.addRaw=function(i,t,e){return e.raw=!0,this.add(i,t,e)};var we="#8a5a38",ke="#b98a5c",sc="#4a2f20",Bo="#d9d0c1",fu="#ece5d8",Cp="#a5532c",Xn="#b08a4c",Hs="#1d1c1b",v1="#c2a684",pu="#bb8a68",rc="#b0683f",Pp="#7d7a52",Vs="#f4f2ec",mu=(i,t,e,n,s=.075,r=.12,o=we)=>i.add("wood",o,xe([t+Math.sign(t)*r,0,e+Math.sign(e)*r],[t,n,e],s*.62,s,8)),Ip=(i,t,e,n)=>Mi((s,r)=>{let o=r*i,a=t*Math.sin(Math.PI*Math.min(1,r*.94+.06))**.75*(s-.5);return[a,e*r-n*r*r+Math.abs(a)*.32,o*(1-.18*r)]},2,6);function ac(i,t,e,n,s=1,r=0){for(let o=0;o<n;o++){let a=(o+.5)/n,l=o*137.5+s*40,c=1-a*.75,h=e*(.75+.45*((o*7+s)%5)/5),d=r+(t-r)*(.45+.4*c),u=["#5f7d45","#4e6f3c","#6d8a4e","#587a48"][o%4],f=l*Math.PI/180,g=.1+.1*a;i.add("wood","#5b6b3a",xe([0,r,0],[Math.sin(f)*g,d*.72,Math.cos(f)*g],.03,.018,5)),i.add("leaf",u,Ip(h,h*.34,(t-d)*1.5+.5,.35+a*1.3),Math.sin(f)*g,d*.72,Math.cos(f)*g,-26*c,l,0)}}function gu(i,t,e,n,s,r=.5,o=0,a=0){for(let l=0;l<n;l++){let c=l*2.4+s,h=.4+.6*((l*5+s)%7)/7,d=Math.cos(c)*r*h,u=Math.sin(c)*r*h;i.add("wood","#6b5436",xe([o,t,a],[o+d,t+e*(.7+.3*h),a+u],.016,.008,4));for(let f=0;f<5;f++){let g=.45+f*.13;i.add("leaf",["#7f8f55","#94a062","#6c7f47"][f%3],Ip(.24,.1,.08,.1),o+d*g,t+e*(.7+.3*h)*g,a+u*g,-20,c*57+f*97,0)}}}var y1=(i,t)=>zt([[0,0],[i*.72,0],[i*.9,t*.3],[i,t*.82],[i*.98,t],[i*.86,t],[i*.82,t*.88],[0,t*.88]],24),Dr=(i,t)=>zt([[0,0],[i*.6,0],[i,t*.35],[i*.85,t*.62],[i*.34,t*.82],[i*.42,t],[i*.3,t],[i*.26,t*.8]],22);function oc(i,t,e,n,s=1){i.add("clay","#8d8172",zt([[0,0],[.24*s,0],[.33*s,.22*s],[.3*s,.6*s],[.1*s,.86*s],[.05*s,1*s]],20),t,e,n),i.add("shade","#fff1d8",zt([[.5*s,.95*s],[.38*s,1.75*s]],24),t,e,n)}var xu=(i,t,e,n,s,r=0)=>{let o=e;for(let a=0;a<s;a++){let l=.09+.03*((a+r)%3);i.add("matt",["#e6ddcd","#5a4436","#a3603a","#6f7862"][(a+r)%4],it(.85-a*.06,l,.62-a*.04,.015),t,o+l/2,n,0,a*9-6,0),o+=l}};function Gi(i,t,e,n,s,r,o,a="wood",l=!0){let c=t/r;for(let h=0;h<r;h++){let d=-t/2+c*(h+.5);if(i.add(a,o,it(c-.025,e-.03,.07,.012),d,s+e/2,n),l){let u=r===1?1:h%2?-1:1;e>t/r?i.add("metal",Xn,it(.035,Math.min(1,e*.35),.05,.012),d+u*(c/2-.13),s+e*.52,n+.07):i.add("metal",Xn,it(Math.min(.7,c*.4),.035,.05,.012),d,s+e-.16,n+.07)}}}var Lp={bed(i,t){let{w:e,d:n}=t,s=-n/2;i.add("wood",we,it(e+.1,.55,n-.25,.05),0,.62,.1);for(let d of[-1,1])for(let u of[-1,1])i.add("wood",sc,it(.2,.36,.2,.02),d*(e/2-.3),.18,u*(n/2-.5));let r=Math.round(e/.72),o=(e+.3)/r;for(let d=0;d<r;d++)i.add("fabric","#b9a88f",ps(o,3,.24,{r:.09,puff:.03,seed:d}),-(e+.3)/2+o*(d+.5),2.15,s+.16);i.add("cloth",Vs,it(e-.06,.72,n-.45,.17,3),0,1.24,.18);let a=n*.64,l=n/2-a/2+.03;i.add("cloth",fu,vn(it(e+.22,.62,a,.15,2,9),(d,u,f)=>{let g=Math.abs(d)/(e/2+.11);return[d+.02*Math.sin(f*5+d),u+(u>0?.035*Math.sin(d*3.1+f*1.7)*Math.cos(f*2.6-d)+.04*(1-g*g):-.05*Math.sin(f*4+1)),f+.02*Math.sin(d*4)]}),0,1.37,l),i.add("cloth",Vs,vn(it(e+.24,.16,.85,.07,2,6),(d,u,f)=>[d,u+.02*Math.sin(d*4+f*3),f]),0,1.71,l-a/2+.36),i.add("fabric","#b08d6b",vn(it(e+.3,.68,1.5,.1,2,7),(d,u,f)=>[d,u+(u>0?.03*Math.sin(d*5+f*2):0),f+.05*Math.sin(d*2.2)]),0,1.47,n/2-1.15);let c=Math.min(2.4,e/2-.15),h=e>4.2?[-1,1]:[0];for(let d of h)i.add("cloth",Vs,Vi(c,1.5,.62,d+2),d*(e/4),2.18,s+.7,-28),i.add("cloth","#e3d6c2",Vi(c*.86,1.25,.55,d+4),d*(e/4),2.08,s+1.12,-40);i.add("fabric",rc,Vi(1.35,.95,.42,9),.1,1.98,s+1.55,-48,4)},sofa(i,t){let{w:e,d:n}=t,s=e>5.6?3:2,r=.55,o=e-2*r,a=o/s;for(let h of[-1,1])for(let d of[-1,1])mu(i,h*(e/2-.35),d*(n/2-.35),.42,.08,.04,ke);i.add("fabric",Bo,it(e-.06,.5,n-.14,.07,2),0,.66,0);for(let h of[-1,1])i.add("fabric",Bo,vn(it(r,1.62,n-.02,.16,3,3),(d,u,f)=>[d+(u>0?.03*Math.cos(f*1.6)*Math.sign(d):0),u,f]),h*(e/2-r/2),1.25,0);i.add("fabric",Bo,it(o+.1,1.95,.5,.16,3),0,1.42,-n/2+.27);for(let h=0;h<s;h++){let d=-o/2+a*(h+.5);i.add("fabric",Bo,ps(a-.02,.52,n-.72,{r:.13,puff:.09,seed:h+1}),d,1.15,.3),i.add("fabric",Bo,ps(a-.04,.58,1.45,{r:.17,puff:.13,seed:h+5}),d,2.02,-n/2+.83,78)}i.add("fabric",Pp,Vi(1.45,1.4,.5,3),-o/2+.72,2.02,-n/2+1.3,-20,14),i.add("fabric",v1,Vi(1.25,1.2,.45,5),-o/2+1.5,1.92,-n/2+1.52,-26,-8,6),i.add("fabric",rc,Vi(1.4,1.35,.5,7),o/2-.72,2,-n/2+1.32,-20,-14);let l=-(e/2-r/2),c=1.25;i.add("fabric",rc,Mi((h,d)=>{let u=d*3.1-1.05,f=r/2+.06,g=u<0?2.1+u:u<2*f?2.1+.03:2.1-(u-2*f),v=u<0?f:u<2*f?f-u:-f-.02;return[l+v+.02*Math.sin(h*14),g+.01*Math.sin(h*9+d*4),(h-.5)*c+.55+.05*Math.sin(d*5)]},10,14,c,3))},armchair(i,t){let{w:e,d:n}=t,s=e/2-.12,r=n/2-.2,o=-n/2+.25;for(let a of[-1,1])i.add("wood",ke,xe([a*s,0,r+.12],[a*s,1.95,r-.12],.055,.08,8)),i.add("wood",ke,xe([a*s,0,o-.2],[a*s,1.86,o+.25],.055,.08,8)),i.add("wood",ke,vn(it(.24,.11,n-.25,.05,2,4),(l,c,h)=>[l*(1+.18*h),c+.06*h,h]),a*s,1.95,0),i.add("wood",ke,it(.1,.2,n-.7,.03),a*s,1,0,6);for(let a of[r-.05,o+.12])i.add("wood",ke,it(2*s,.17,.1,.03),0,1.02+(a>0?.06:-.06),a);i.add("leather",Cp,ps(2*s-.2,.42,n-.6,{r:.14,puff:.07}),0,1.3,.1,5),i.add("leather",Cp,ps(2*s-.2,.42,1.75,{r:.15,puff:.09,seed:3}),0,2.15,o+.1,72)},chair(i,t){let{w:e,d:n}=t,s=e/2-.12,r=n/2-.14;for(let o of[-1,1])i.add("wood",we,xe([o*s,0,r],[o*(s-.06),1.4,r-.05],.045,.065,8)),i.add("wood",we,xe([o*s,0,-r-.05],[o*(s-.02),2.85,-r-.12],.045,.05,8));i.add("wood",we,it(e-.24,.14,n-.28,.04),0,1.36,0),i.add("fabric","#cdbfa8",ps(e-.14,.24,n-.2,{r:.09,puff:.05}),0,1.5,.02),i.add("wood",we,Mi((o,a)=>[(o-.5)*(e-.16),2.25+a*.62,-r-.1-.12*Math.sin(o*Math.PI)],8,2,e,.6)),i.add("wood",we,Mi((o,a)=>[(.5-o)*(e-.16),2.25+a*.62,-r-.16-.12*Math.sin(o*Math.PI)],8,2,e,.6)),i.add("wood",we,vn(it(e-.12,.07,.1,.03,1,6),(o,a,l)=>[o,a,l-.12*Math.cos(o/(e-.12)*Math.PI)]),0,2.88,-r-.13)},table(i,t){let{w:e,d:n,h:s}=t;i.add("wood",we,vn(it(e,.14,n,.06,2,6),(a,l,c)=>[a*(1-.035*(2*c/n)**2),l,c*(1-.05*(2*a/e)**2)]),0,s-.07,0);for(let a of[-1,1])i.add("wood",sc,zt([[0,0],[.62,0],[.58,.1],[.3,.55],[.26,s-.6],[.5,s-.14]],22,.55,1.15),a*e*.29,0,0);i.add("fabric",fu,vn(it(e*.82,.014,.95,.006,1,6),(a,l,c)=>[a,l+.004*Math.sin(a*9),c]),0,s+.01,0),i.add("clay","#d9cdbb",Dr(.26,.85),.05,s+.02,0),gu(i,s+.7,1.1,7,2,.6);let r=e>5?3:2,o=e>5?1.75:.92;for(let a=0;a<r;a++)for(let l of[-1,1]){let c=r===3?(a-1)*o:a?o:-o,h=l*(n/2-.48);i.add("ceramic",Vs,zt([[0,0],[.24,0],[.4,.05],[.41,.065],[.24,.025],[0,.02]],22),c,s+.01,h),i.add("ceramic","#c9a98a",zt([[0,.02],[.13,.02],[.24,.12],[.23,.13],[.1,.05],[0,.045]],18),c,s+.01,h),i.add("glass","#ffffff",zt([[.08,0],[.105,.36]],12),c+.5,s+.01,h-l*.2)}},coffee(i,t){let{w:e,d:n,h:s}=t;i.add("wood",we,zt([[0,s-.17],[.92,s-.17],[.99,s-.12],[1,s-.05],[.97,s],[0,s]],40,e/2,n/2));for(let r of[-1,1])i.add("wood",sc,zt([[0,0],[.5,0],[.5,s-.16]],24,1,.9),r*e*.24,0,r*.05);i.add("clay","#d8c4aa",Dr(.3,.72),e*.14,s,-.1),gu(i,s+.6,.95,8,4,.55,e*.14,-.1),xu(i,-e*.2,s,.1,3),i.add("clay",ke,zt([[0,0],[.12,0],[.26,.14],[.24,.15],[.1,.03],[0,.03]],18),-e*.2,s+.34,.1)},side(i,t){let e=Math.min(t.w,t.d)/2,n=t.h;i.add("stone","#d9cbb6",zt([[0,n-.12],[e,n-.12],[e,n-.02],[e-.02,n],[0,n]],30)),i.add("wood",sc,zt([[0,0],[e*.6,0],[e*.6,n-.12]],26)),oc(i,0,n,0,.95)},tvunit(i,t){let{w:e,d:n,h:s}=t,r=-n/2;if(i.add("wood",we,it(e,s-.55,n-.1,.04),0,.5+(s-.55)/2,0),Gi(i,e-.06,s-.68,n/2-.02,.56,Math.max(2,Math.round(e/1.7)),we,"wood",!1),i.add("dark",Hs,it(e-.7,.5,n-.5,.02),0,.25,-.1),i.add("stone","#cbbba4",it(e+.08,.08,n+.02,.02),0,s,0),e>4.6&&!t.bare)for(let a of[-1,1])for(let l=0;l<7;l++)i.add("wood",we,it(.12,7.9-s,.13,.02),a*(e/2+.05-l*.2),s+(7.9-s)/2,r+.06);let o=Math.min(4.4,e-(e>4.6?2.9:.6))||3;i.add("dark","#0c0d0f",it(Math.max(2.8,o),Math.max(2.8,o)*.565,.12,.03),0,s+2.05,r+.14),i.add("screen","#0a0d12",it(Math.max(2.8,o)-.08,Math.max(2.8,o)*.565-.08,.02,.005),0,s+2.05,r+.205),xu(i,-e*.33,s+.04,.1,2,1),i.add("clay","#6d655b",Dr(.2,.62),e*.36,s+.04,.05),i.add("clay",pu,Dr(.15,.4),e*.29,s+.04,.16)},nightstand(i,t){let{w:e,d:n,h:s}=t;i.add("wood",we,it(e,s-.45,n,.04),0,.45+(s-.45)/2,0),Gi(i,e-.08,s-.6,n/2,.52,1,we);for(let r of[-1,1])for(let o of[-1,1])mu(i,r*(e/2-.15),o*(n/2-.15),.46,.05,.02);oc(i,0,s,-.12,.82),i.add("matt","#e6ddcd",it(.5,.08,.36,.012),.3,s+.04,.38,0,14)},wardrobe(i,t){let{w:e,d:n,h:s}=t,r=Math.max(2,Math.round(e/1.6));i.add("dark","#2a211b",it(e-.1,.25,n-.2,.02),0,.125,-.05),i.add("wood",we,it(e,s-.25,n-.06,.03),0,.25+(s-.25)/2,-.03);let o=s>6.8?1.4:0;Gi(i,e-.06,s-.35-o,n/2-.01,.3,r,"#c9b99f","gloss"),o&&Gi(i,e-.06,o-.02,n/2-.01,s-o-.03,r,"#c9b99f","gloss",!1)},dresser(i,t){Lp.nightstand(i,t)},rug(i,t){let{w:e,d:n}=t;i.add("rug","#8d6a4a",it(e,.05,n,.02),0,.03,0),i.add("rug","#d6c4a8",it(e-.5,.05,n-.5,.02),0,.036,0),i.add("rug","#8d6a4a",it(e-.78,.05,n-.78,.02),0,.04,0),i.add("rug","#c4ab89",it(e-.92,.055,n-.92,.02),0,.043,0);let s=Math.round(n*5);for(let r of[-1,1])for(let o=0;o<s;o++)i.add("rug","#d6c4a8",it(.24,.02,.05,.008),r*(e/2+.1),.02,-n/2+n*(o+.5)/s,0,o*37%13-6)},plant(i,t){i.add("clay",["#c3a489","#8b7b6a","#b98b68"][Math.abs(Math.round(t.x*3))%3],y1(.62,1.25)),i.add("matt","#3b2a1e",zt([[0,1.1],[.52,1.12]],18)),ac(i,t.h,1.35,12,Math.round(t.x+t.z),1.05)},planter(i,t){i.add("clay",pu,it(t.w,1.2,t.d,.06),0,.6,0),ac(i,2.6,.9,10,3,1.1)},counter(i,t){let{w:e,d:n,h:s,role:r}=t;if(i.add("dark","#26221e",it(e-.04,.32,n-.35,.02),0,.16,-.12),i.add("gloss","#cbbfa9",it(e,s-.46,n-.12,.02),0,.32+(s-.46)/2,-.06),Gi(i,e-.02,.62,n/2-.08,s-.8,Math.max(1,Math.round(e/2)),"#d8ccb7","gloss"),Gi(i,e-.02,s-1.16,n/2-.08,.34,Math.max(2,Math.round(e/1.5)),we),i.add("granite","#ffffff",it(e+.02,.13,n+.06,.03,2),0,s-.065,.03),i.add("tile","#ffffff",it(e,1.95,.05,.01),0,s+.98,-n/2+.03),r==="hob"){i.add("dark","#101113",it(2.3,.06,1.35,.03),0,s+.03,.02);for(let o of[-.62,.62]){i.add("metal","#55585c",zt([[0,.05],[.22,.05],[.24,.1],[0,.11]],18),o,s,.02);for(let a of[0,60,120])i.add("dark",Hs,it(.85,.035,.05,.01),o,s+.14,.02,0,a)}if(i.add("metal","#c9ccd0",zt([[0,.16],[.4,.16],[.42,.62],[.44,.63],[.42,.66],[.06,.74],[.05,.82],[0,.83]],26),-.62,s,.02),i.add("dark",Hs,it(.7,.07,.1,.03),-1.32,s+.52,.02),e>5){i.add("wood",ke,it(.95,1.3,.07,.03),e/2-.75,s+.62,-n/2+.2,-9);for(let o=0;o<3;o++)i.add("ceramic",["#efe9dd","#b98b68","#8a8f78"][o],zt([[0,0],[.17,0],[.18,.4],[.15,.46],[.15,.5],[0,.52]],18),-e/2+.4+o*.44,s,-n/2+.4)}}else if(i.add("metal","#b9bcbf",it(1.9,.05,1.25,.02),0,s+.012,.02),i.add("dark","#5d6165",it(1.66,.02,1.02,.008),0,s+.036,.02),i.add("metal","#cfd2d4",xe([0,s,-.72],[0,s+.95,-.72],.045)),i.add("metal","#cfd2d4",xe([0,s+.95,-.74],[0,s+.86,-.1],.042,.036)),e>4){i.add("clay",ke,zt([[0,0],[.2,0],[.55,.28],[.52,.3],[.2,.06],[0,.05]],22),e/2-.9,s,0);for(let o=0;o<5;o++)i.add("matt",["#d98a2b","#c4502b","#d9a53b"][o%3],zt([[0,0],[.13,.06],[.16,.16],[.1,.28],[0,.3]],12),e/2-.9+.22*Math.cos(o*1.3),s+.12,.2*Math.sin(o*1.3))}},uppers(i,t){let{w:e,d:n}=t,s=e>5.4?2.4:0,r=(e-s)/2;for(let o of s?[-1,1]:[0]){let a=s?r:e,l=o*(s/2+r/2);i.at2(l,0,0,()=>{i.add("gloss","#d8ccb7",it(a-.02,2.2,n-.08,.02),0,6,-.04),Gi(i,a-.04,2.2,n/2-.03,4.9,Math.max(1,Math.round(a/1.4)),"#d8ccb7","gloss",!1),i.add("glow","#ffe2b5",it(a-.4,.02,.1,.005),0,4.89,n/2-.35)})}s&&(i.add("metal","#8f9498",vn(it(2.3,.5,n+.35,.03,1,1),(o,a,l)=>a>0?[o*.45,a,(l+(n+.35)/2)*.55-(n+.35)/2]:[o,a,l]),0,5.2,.17),i.add("metal","#8f9498",it(.95,3.9,.75,.02),0,7.4,-n/2+.38))},fridge(i,t){let{w:e,d:n,h:s}=t;i.add("steel","#a9adb1",it(e,s-.12,n-.14,.05,2),0,s/2+.06,-.07),i.add("steel","#b9bdc1",it(e-.02,s*.62,.13,.05,2),0,s*.35,n/2-.08),i.add("steel","#b9bdc1",it(e-.02,s*.31,.13,.05,2),0,s*.825,n/2-.08);for(let[r,o]of[[s*.5,1.5],[s*.76,.8]])i.add("metal","#5f6468",xe([-e/2+.2,r-o/2,n/2+.08],[-e/2+.2,r+o/2,n/2+.08],.035))},wc(i,t){let e=-t.d/2;i.add("ceramic",Vs,vn(zt([[0,.45],[.3,.42],[.46,.75],[.58,1.1],[.6,1.28],[0,1.28]],30,1,1.42),(n,s,r)=>[n*(r<-.4?1+(.4+r)*-.25:1),s,Math.max(r,-.82)]),0,0,e+.95),i.add("ceramic","#ffffff",vn(zt([[0,1.29],[.6,1.29],[.62,1.34],[.6,1.39],[0,1.41]],30,1,1.42),(n,s,r)=>[n,s,Math.max(r,-.78)]),0,0,e+.95),i.add("ceramic",Vs,it(1.2,.95,.16,.04),0,.85,e+.08),i.add("metal","#c7cacc",it(.72,.46,.05,.03),0,3.1,e+.04),i.add("metal","#c7cacc",xe([.95,1.2,e+.1],[.95,1.9,e+.1],.035))},basin(i,t){let{w:e,d:n,h:s}=t,r=-n/2;i.add("wood",we,it(e,1,n-.06,.03),0,s-.72,0),Gi(i,e-.04,.94,n/2-.02,s-1.2,2,we),i.add("stone","#e4dccd",it(e+.06,.12,n+.04,.03),0,s-.16,0),i.add("ceramic",Vs,zt([[0,-.1],[.3,-.1],[.62,.32],[.64,.35],[.61,.36],[.3,0],[0,-.02]],30,1,.8),0,s,.06),i.add("metal",Xn,xe([0,s-.1,r+.22],[0,s+.72,r+.22],.04)),i.add("metal",Xn,xe([0,s+.7,r+.22],[0,s+.64,r+.72],.035));let o=Math.min(e-.1,1.9);i.add("dark",Hs,zt([[0,0],[o/2+.05,0],[o/2+.05,.07],[0,.07]],40),0,s+2.35,r+.02,90),i.add("mirror","#ffffff",zt([[o/2,0],[0,.001]],40),0,s+2.35,r+.1,90),i.add("glow","#ffe9c8",it(.12,.75,.12,.05,2),o/2+.35,s+2.35,r+.16)},shower(i,t){let{w:e,d:n}=t;i.add("pane","#e8f3f1",it(.035,6.4,n-.3,.008),-e/2,3.35,0),i.add("dark",Hs,it(.06,.06,n-.3,.01),-e/2,6.58,0),i.add("metal",Xn,zt([[0,0],[.42,0],[.42,.05],[0,.09]],26),0,7,0),i.add("metal",Xn,xe([0,7.05,0],[0,7.1,-n/2+.05],.035)),i.add("metal",Xn,xe([0,3.6,-n/2+.08],[0,7.1,-n/2+.08],.032)),i.add("metal",Xn,zt([[0,0],[.18,0],[.18,.06],[0,.06]],18),0,3.6,-n/2+.02,90)},mandir(i,t){let{w:e,d:n,h:s}=t;i.add("wood",ke,it(e,1.9,n,.04),0,.95,0),Gi(i,e-.1,1.6,n/2,.15,2,ke),i.add("stone","#efe8dc",it(e+.1,.1,n+.08,.03),0,1.95,0);for(let r of[-1,1])for(let o of[-1,1])i.add("wood",ke,zt([[.12,0],[.12,.12],[.06,.2],[.09,.8],[.06,1.5],[.12,1.62],[.12,1.75]],14),r*(e/2-.2),2,o*(n/2-.2));i.add("wood",ke,it(e*.96,1.75,.08,.02),0,2.88,-n/2+.08),[[1.06,.14],[.84,.2],[.58,.22],[.32,.24]].reduce((r,[o,a])=>(i.add("wood",ke,it(e*o,a,n*o,.04),0,r+a/2,0),r+a),3.75),i.add("metal",Xn,zt([[0,0],[.09,0],[.11,.12],[.03,.22],[.04,.28],[0,.42]],14),0,4.55,0);for(let r of[-1,1])i.add("metal",Xn,zt([[0,0],[.16,0],[.05,.1],[.04,.5],[.17,.62],[.15,.64],[0,.58]],16),r*e*.24,2,.2),i.add("glow","#ffb347",zt([[0,0],[.035,.05],[0,.16]],8),r*e*.24,2.6,.2);i.add("metal",Xn,zt([[0,0],[.22,0],[.26,.08],[.12,.2],[0,.24]],18),0,2,-.1);for(let r=0;r<9;r++)i.add("matt",r%2?"#e08a1e":"#d9531f",zt([[0,0],[.07,.03],[.07,.09],[0,.12]],9),-.45+r*.11,2.02,.48)},desk(i,t){let{w:e,d:n,h:s}=t;i.add("wood",ke,it(e,.12,n,.04),0,s-.06,0);for(let r of[-1,1])for(let o of[-1,1])mu(i,r*(e/2-.2),o*(n/2-.2),s-.1,.08,.05,ke);i.add("dark",Hs,it(1.9,1.12,.06,.02),0,s+.85,-n/2+.5),i.add("screen","#131a22",it(1.82,1.04,.02,.005),0,s+.85,-n/2+.54),i.add("metal","#8a8d90",it(.12,.5,.05,.01),0,s+.25,-n/2+.46),i.add("metal","#8a8d90",it(.7,.03,.5,.012),0,s+.015,-n/2+.5),i.add("matt","#d9dadb",it(1.35,.05,.42,.015),0,s+.025,.3),oc(i,-e/2+.5,s,-n/2+.45,.72),xu(i,e/2-.6,s,.1,3,2)},shelf(i,t){let{w:e,d:n,h:s}=t,r=Math.max(2,Math.round(e/1.8)),o=5;for(let a=0;a<=r;a++)i.add("wood",we,it(.08,s,n,.015),-e/2+e*a/r,s/2,0);i.add("wood",we,it(e,s,.05,.01),0,s/2,-n/2+.03);for(let a=0;a<=o;a++)i.add("wood",we,it(e,.08,n,.015),0,.12+(s-.16)*a/o,0);for(let a=0;a<o;a++)for(let l=0;l<r;l++){let c=.16+(s-.16)*a/o,h=-e/2+e*l/r+.1,d=(a*3+l*5)%4;if(d===3){i.add("clay",pu,Dr(.22,.7),h+.7,c,0);continue}let u=h;for(let f=0;f<5+d;f++){let g=.09+.05*((f*7+a)%3),v=.72+.09*((f*5+l)%4);i.add("matt",["#7d3f2a","#d9cfbc","#39464f","#8a7a52","#a9927a","#5b2f28"][(f+a*2+l)%6],it(g-.01,v,.62,.012),u+g/2,c+v/2,.02),u+=g}}},console(i,t){let{w:e,d:n,h:s}=t;i.add("wood",we,it(e,.12,n,.04),0,s-.06,0),i.add("wood",we,it(e-.3,.55,n-.15,.03),0,s-.42,0);for(let r of[-1,1])for(let o of[-1,1])i.add("metal",Hs,xe([r*(e/2-.15),0,o*(n/2-.12)],[r*(e/2-.15),s-.6,o*(n/2-.12)],.035));oc(i,-e/2+.5,s,0,.85),i.add("clay","#d8c4aa",Dr(.22,.6),e/2-.5,s,0),gu(i,s+.5,.8,5,3,.4)},washer(i,t){let{w:e,d:n,h:s}=t;i.add("ceramic","#eceeee",it(e,s,n,.06,2),0,s/2,0),i.add("metal","#b7bbbf",zt([[.5,0],[.62,.02],[.6,.1],[.5,.1]],32),0,s*.45,n/2,90),i.add("screen","#20262c",zt([[.51,.06],[.3,.12],[0,.14]],32),0,s*.45,n/2,90),i.add("dark","#30353a",it(e-.5,.22,.03,.01),.1,s-.3,n/2+.01)},swing(i,t){let{w:e,d:n}=t,s=9.3;i.add("wood",ke,it(e,.16,n,.05),0,1.35,0),i.add("wood",ke,it(e,.14,.1,.03),0,2.9,-n/2+.05);for(let r=0;r<9;r++)i.add("wood",ke,zt([[.05,0],[.035,.5],[.05,1],[.035,1.4]],8),-e/2+.3+r*(e-.6)/8,1.43,-n/2+.05);for(let r of[-1,1]){i.add("wood",ke,it(.12,.12,n-.1,.03),r*(e/2-.08),2.25,0);for(let o of[-1,1])i.add("metal",Xn,xe([r*(e/2-.06),1.3,o*(n/2-.12)],[r*(e/2-.06),s,o*.3],.03,.03,6))}i.add("fabric",fu,ps(e-.3,.32,n-.3,{r:.1,puff:.05}),0,1.58,.04),i.add("fabric",rc,Vi(1.3,1.2,.45,2),-e/2+.85,2.25,-n/2+.42,-14),i.add("fabric",Pp,Vi(1.3,1.2,.45,4),e/2-.85,2.25,-n/2+.42,-14)},car(i,t){let{w:e,d:n}=t,s=n,r=e/2,o=[[-1,1,1.9,.8],[-.97,.75,2.35,.9],[-.86,.62,2.72,.96],[-.5,.6,2.98,1],[0,.6,3.05,1],[.45,.6,2.98,1],[.8,.62,2.62,.96],[.95,.75,2.3,.9],[1,1,1.9,.8]],a=d=>{let u=0;for(;u<o.length-2&&d>o[u+1][0];)u++;let f=Math.max(0,Math.min(1,(d-o[u][0])/(o[u+1][0]-o[u][0]))),g=f*f*(3-2*f);return o[u].map((v,m)=>v+(o[u+1][m]-v)*g)};i.add("paint","#8f2f1d",Mi((d,u)=>{let f=u*2-1,[,g,v,m]=a(f),p=d*Math.PI,x=Math.cos(p),y=Math.sin(p),b=Math.sign(x)*Math.abs(x)**.28,S=y**.42;return[-b*r*m,g+(v-g)*S,f*s/2]},22,30));let l=[[-.86,2.75,.84],[-.62,4.35,.74],[-.2,4.86,.72],[.12,4.8,.72],[.52,3,.85]],c=d=>{let u=0;for(;u<l.length-2&&d>l[u+1][0];)u++;let f=(d-l[u][0])/(l[u+1][0]-l[u][0]),g=u===1||u===2?f*f*(3-2*f):f;return l[u].map((v,m)=>v+(l[u+1][m]-v)*g)},h=(d,u,f,g,v,m,p)=>i.add(u,f,Mi((x,y)=>{let b=g+(v-g)*y,[,S,w]=c(b),_=(m+(p-m)*x)*Math.PI,M=Math.cos(_),E=Math.sin(_),T=Math.sign(M)*Math.abs(M)**.42;return[-T*r*(w+(1-E)*.12)+-T*d,2.6+(S-2.6)*E**.6+d*E,b*s/2]},18,14));h(0,"screen","#1b2126",-.86,.52,0,1),h(.025,"paint","#8f2f1d",-.6,.1,.3,.7);for(let d of[-1,1])for(let u of[-.62,.62])i.add("dark","#17181a",zt([[.62,-.32],[.98,-.32],[1.06,-.2],[1.06,.2],[.98,.32],[.62,.32]],28),d*(r-.3),1.06,u*s/2,0,0,90),i.add("metal","#a8acb0",zt([[0,.2],[.18,.24],[.62,.2],[.66,.28]],28),d*(r-.3),1.06,u*s/2,0,0,d*-90),i.add("dark","#0e0e0f",zt([[0,0],[1.2,0]],24),d*(r-.02)*.995,1.12,u*s/2,0,0,d*-90);for(let d of[-1,1])i.add("ceramic","#f1f4f6",it(.95,.34,.3,.12,2),d*(r-.85),2.2,s/2-.22,-20,d*22),i.add("matt","#8d1713",it(.6,.55,.25,.1,2),d*(r-.75),2.35,-s/2+.2,0,d*-20);i.add("dark","#121314",it(2.6,.55,.12,.05,2),0,1.35,s/2-.04)}};function Dp(i,t,e){let n=new Map;for(let s of t.items){let r=Lp[s.k];if(!r)continue;let o={...s};if(s.k==="counter"){let a=n.get(s.room)||0;n.set(s.room,a+1),o.role=a?"sink":t.rooms[s.room].type==="kitchen"?"hob":"sink"}i.in(e(s.room)).at(s.x,t.base+.03,-s.z,s.r,!!s.m),r(i,o)}}var nn=.375,Nr=new Set(["living","dining","bedroom","master_bedroom","kitchen","passage","study","pooja","store","dress","bathroom","toilet","utility"]),M1=new Set(["living","dining","bedroom","master_bedroom","study"]),Gs=(i,t,e=.3)=>Math.abs(i-t)<e,b1=new Set(["living","dining","bedroom","master_bedroom","study"]),zo=1.35,Up=.4,Fp=i=>b1.has(i.type)&&Math.min(i.w,i.d)>=8;function Op(i){let t=i.heights.wall;for(let e of i.floors){e.ceil=[];let n=e.base+t;if(e.rooms.forEach(a=>{(Nr.has(a.type)||a.type==="parking"||a.type==="sitout")&&e.ceil.push([a.x,n-.03,a.z,a.x+a.w,n-.005,a.z+a.d,"ceil",Nr.has(a.type)?"":"open"])}),e.rooms.forEach(a=>{if(!Fp(a))return;let l=a.x+nn,c=a.x+a.w-nn,h=a.z+nn,d=a.z+a.d-nn,u=n-Up,f=n-.03,g=zo;for(let v of[[l,h,c,h+g],[l,d-g,c,d],[l,h+g,l+g,d-g],[c-g,h+g,c,d-g]])e.ceil.push([v[0],u,v[1],v[2],f,v[3],"ceil","tray"])}),e.runs=S1(e),e.skirt)continue;e.skirt=!0;let s=e.rooms.find(a=>a.type==="stairs"),r=e.index<i.floors.length-1?i.floors[e.index+1].base:i.roof.boxes.length?e.base+i.heights.floor:0;if(s&&r){let a=nn-.012,l=n-.1,c=r+.1,h=s.x,d=s.x+s.w,u=s.z,f=s.z+s.d,g=(v,m,p)=>[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].some(x=>x[4]>n-.1&&x[1]<n-1&&(v==="h"?x[2]<m+.02&&x[5]>m-.02&&x[0]<p&&x[3]>p:x[0]<m+.02&&x[3]>m-.02&&x[2]<p&&x[5]>p));for(let v of[u,f])g("h",v,(h+d)/2)&&e.detail.push([h-a,l,v-a,d+a,c,v+a,"int"]);for(let v of[h,d])g("v",v,(u+f)/2)&&e.detail.push([v-a,l,u-a,v+a,c,f+a,"int"])}let o=[...e.walls.inside,...e.walls.front,...e.walls.back,...e.walls.left,...e.walls.right].filter(a=>(a[6]==="int"||a[6]==="rail")&&a[1]<e.base+.1);for(let a of e.rooms){if(!Nr.has(a.type)||a.type==="bathroom"||a.type==="toilet")continue;let l=.045,c=.32,h=nn;for(let[d,u,f]of[["h",a.z,1],["h",a.z+a.d,-1],["v",a.x,1],["v",a.x+a.w,-1]]){let g=(d==="h"?a.x:a.z)+h,v=(d==="h"?a.x+a.w:a.z+a.d)-h,m=u+f*h;for(let p of o){if(!(d==="h"?f>0?Gs(p[5],m,.02):Gs(p[2],m,.02):f>0?Gs(p[3],m,.02):Gs(p[0],m,.02)))continue;let y=Math.max(g,d==="h"?p[0]:p[2]),b=Math.min(v,d==="h"?p[3]:p[5]);if(b-y<.2)continue;let[S,w]=f>0?[m,m+l]:[m-l,m];e.detail.push(d==="h"?[y,e.base+.03,S,b,e.base+.03+c,w,"skirt"]:[S,e.base+.03,y,w,e.base+.03+c,b,"skirt"])}}}}}function S1(i){let t=[],e=[...i.walls.inside,...i.walls.front,...i.walls.back,...i.walls.left,...i.walls.right].filter(n=>n[1]<i.base+.2&&n[4]>i.base+8);return i.rooms.forEach((n,s)=>{if(Nr.has(n.type))for(let[r,o,a]of[["h",n.z,1],["h",n.z+n.d,-1],["v",n.x,1],["v",n.x+n.w,-1]]){let l=o+a*nn,c=(r==="h"?n.x:n.z)+nn,h=(r==="h"?n.x+n.w:n.z+n.d)-nn,d=[];for(let f of e){if(!Gs(r==="h"?a>0?f[5]:f[2]:a>0?f[3]:f[0],l,.02))continue;let v=Math.max(c,r==="h"?f[0]:f[2]),m=Math.min(h,r==="h"?f[3]:f[5]);m-v>.1&&d.push([v,m])}d.sort((f,g)=>f[0]-g[0]);let u=null;for(let f of d)u&&f[0]<=u.b+.03?u.b=Math.max(u.b,f[1]):t.push(u={room:s,o:r,at:l,sg:a,a:f[0],b:f[1]})}}),t.flatMap(n=>{let s=[[n.a,n.b]];for(let r of i.openings||[])r.o===n.o&&Math.abs(r.at-n.at)<.8&&(s=s.flatMap(([o,a])=>r.b<=o||r.a>=a?[[o,a]]:[[o,r.a],[r.b,a]].filter(([l,c])=>c-l>.3)));return s.map(([r,o])=>({...n,a:r,b:o}))})}function Bp(i){let t=[];for(let e of i.floors)for(let n of e.rooms){if(n.type==="terrace"||n.type==="parking")continue;let s=n.w*n.d>150,r=n.w>n.d,o=n.type==="bathroom"||n.type==="toilet",a=n.type==="balcony"||n.type==="sitout",l=s?[-.23,.23].map(h=>r?[.5+h,.5]:[.5,.5+h]):[[.5,.5]],c=Math.max(35,Math.min(170,n.w*n.d))*(a?.2:o?.5:.42)/l.length;for(let[h,d]of l)t.push(n.x+n.w*h,e.base+(n.type==="stairs"?7.4:9),-(n.z+n.d*d),c*1,c*.74,c*.46,20)}return new Float32Array(t)}function Np(i,t,e,n,s){let[r,o]=t==="h"?[n,e+s*.6]:[e+s*.6,n];return i.rooms.findIndex(a=>r>a.x&&r<a.x+a.w&&o>a.z&&o<a.z+a.d)}function _u(i,t,e,n,s,r=1,o="#ffb56b"){let a={pos:[],nor:[],uv:[],idx:[],col:[],raw:!0},l=5;for(let c=0;c<=l;c++)for(let[h,d]of[[t,s],[e,n]]){let u=c/l;a.pos.push(h[0]+(d[0]-h[0])*u,h[1]+(d[1]-h[1])*u,h[2]+(d[2]-h[2])*u),a.nor.push(0,1,0),a.uv.push(0,0),a.col.push(r*(1-u)**2.2)}for(let c=0;c<l;c++){let h=c*2;a.idx.push(h,h+1,h+2,h+1,h+3,h+2)}i.add("cove",o,a)}function zp(i,t,e,n){e.leaves=[],e.fans=[];let s=e.base+.03,r=e.base+t.heights.wall-.03,o=a=>{let l=a.r%180===0;return[a.x-(l?a.w:a.d)/2,a.z-(l?a.d:a.w)/2,a.x+(l?a.w:a.d)/2,a.z+(l?a.d:a.w)/2]};for(let a of e.openings||[]){let l=(a.a+a.b)/2,c=a.b-a.a;for(let h of[-1,1]){let d=Np(e,a.o,a.at,l,h),u=e.rooms[d];if(!u)continue;let f=a.o==="h"?h>0?180:0:h>0?90:270,g=()=>i.in(n(d)).at(a.o==="h"?l:a.at+h*nn,0,-(a.o==="h"?a.at+h*nn:l),f);if(a.kind==="window"){if(!Nr.has(u.type)||(g(),i.add("stone","#e6ddcf",it(c+.5,.1,.42,.025),0,e.base+3+(u.type==="bathroom"||u.type==="toilet"?2:0)+.02,.05),!M1.has(u.type)))continue;let v=a.o==="h"?[a.a,Math.min(a.at,a.at+h*1.7),a.b,Math.max(a.at,a.at+h*1.7)]:[Math.min(a.at,a.at+h*1.7),a.a,Math.max(a.at,a.at+h*1.7),a.b],m=e.items.some(C=>C.room===d&&C.k!=="rug"&&(()=>{let L=o(C);return L[0]<v[2]-.1&&L[2]>v[0]+.1&&L[1]<v[3]-.1&&L[3]>v[1]+.1})()),p=m&&e.items.some(C=>C.room===d&&C.k==="bed"&&(()=>{let L=o(C);return L[0]<v[2]&&L[2]>v[0]&&L[1]<v[3]&&L[3]>v[1]})()),x=p?e.base+3.72:m?e.base+2.55:s+.04,y=r-.35,b=a.o==="h"?[a.a-u.x,u.x+u.w-a.b]:[a.a-u.z,u.z+u.d-a.b],S=Math.min(.9,Math.max(.05,Math.min(...b)-nn-.08)),w=c+2*S;i.add("metal","#6a553a",xe([-w/2-.08,y+.06,.56],[w/2+.08,y+.06,.56],.045));let _=(C,L,P,I,O,z,F,W)=>i.add(z,F,Mi((H,$)=>{let Z=y+((z==="drape"&&p?e.base+2.75:x)-y)*$,lt=.75+.35*$,et=H*P*Math.PI*2;return[C+(L-C)*(H+.012*Math.sin(et*.5+W))+.05*$*Math.sin(W+H*3),Z+.015*Math.cos(et)*$,O+I*lt*(Math.sin(et)+.28*Math.sin(et*.47+W+$*1.1))]},P*7,7,(L-C)*2.2,y-x)),M=Math.min(1.15,w*.2);_(-w/2,-w/2+M,5,.1,.56,"drape","#b79f80",1+l),_(w/2-M,w/2,5,.1,.56,"drape","#b79f80",4+l);let E=["living","bedroom","master_bedroom"].includes(u.type),T=(w-2*M)*(E?.41:.26);_(-w/2+M*.8,-w/2+M+T,E?9:6,.045,.41,"sheer","#fffaf0",2+l),_(w/2-M-T,w/2-M*.8,E?9:6,.045,.41,"sheer","#fffaf0",7+l)}else if(a.kind==="door"&&!a.main&&c<4.6){let v=Np(e,a.o,a.at,l,-h),m=e.rooms[v],p=!m||(u.type==="passage"?0:u.w*u.d<34?1:2)>(m.type==="passage"?0:m.w*m.d<34?1:2)||u.type!=="passage"&&m.type!=="passage"&&h>0;g();for(let M of[-1,1])i.add("wood","#8a6244",it(.3,7.25,.09,.025),M*(c/2+.12),e.base+3.62,.03);i.add("wood","#8a6244",it(c+.54,.3,.09,.025),0,e.base+7.15,.03);let x=M=>M&&["bedroom","master_bedroom","bathroom","toilet","store","study","pooja","dress","utility"].includes(M.type);if(!(x(u)||x(m))||(x(u)!==x(m)?!x(u):!p)||u.w*u.d<42)continue;let[y,b]=a.o==="h"?[a.a-u.x,u.x+u.w-a.b]:[a.a-u.z,u.z+u.d-a.b],S=a.o==="h"?h<=0:!(h>0),w=y<b===S?-1:1,_=c-.1;{let M=f*Math.PI/180,E=a.o==="h"?l:a.at+h*nn,T=-(a.o==="h"?a.at+h*nn:l),C=w*(c/2-.06),L=(P,I)=>[E+P*Math.cos(M)+I*Math.sin(M),-(T-P*Math.sin(M)+I*Math.cos(M))];(e.leaves=e.leaves||[]).push([...L(C,0),...L(C,_)])}i.at2(w*(c/2-.06),e.base,.02,()=>{i.add("wood","#8f6446",it(.13,6.86,_,.02),0,3.48,_/2);for(let M of[-1,1]){for(let[E,T]of[[1.7,2.4],[5,3]])i.add("wood","#83593c",it(.02,T,_-.9,.008),M*.068,E,_/2);i.add("metal","#b08a4c",xe([M*.12,3.35,_-.22],[M*.12,3.35,_-.62],.03)),i.add("metal","#b08a4c",zt([[0,0],[.09,0],[.09,.04],[0,.04]],16),M*.07,3.35,_-.22,0,0,M*-90)}})}}}e.rooms.forEach((a,l)=>{if(!Nr.has(a.type))return;let c=a.x+a.w/2,h=a.z+a.d/2,d=e.items.filter(g=>g.room===l);if(i.in(n(l)).at(c,0,-h),Fp(a)){let g=r-Up+.03,v=a.w/2-nn,m=a.d/2-nn,p=v-zo/2,x=m-zo/2,y=Math.max(2,Math.round(2*p/3.6)+1),b=Math.max(2,Math.round(2*x/3.6)+1),S=[];for(let T=0;T<y;T++)S.push([-p+2*p*T/(y-1),-x],[-p+2*p*T/(y-1),x]);for(let T=1;T<b-1;T++)S.push([-p,-x+2*x*T/(b-1)],[p,-x+2*x*T/(b-1)]);for(let[T,C]of S)i.add("dark","#2b2622",zt([[.11,.03],[.17,.03],[.17,0],[.145,-.012],[.11,.015]],16),T,g-.02,C),i.add("glow","#ffe3b8",zt([[.115,0],[0,5e-4]],14),T,g-.014,C,180);let w=v-zo,_=m-zo,M=r-.012,E=Math.min(2.6,Math.min(w,_)*.8);for(let T of[-1,1])_u(i,[-w,M,T*_],[w,M,T*_],[w-E,M,T*(_-E)],[-w+E,M,T*(_-E)],1),_u(i,[T*w,M,-_],[T*w,M,_],[T*(w-E),M,_-E],[T*(w-E),M,-_+E],1),i.add("glow","#ffcf94",it(2*w,.05,.05,.01),0,r-.09,T*(_+.01)),i.add("glow","#ffcf94",it(.05,.05,2*_,.01),T*(w+.01),r-.09,0)}else{let g=a.w>11?3:a.w>5.4?2:1,v=a.d>11?3:a.d>5.4?2:1;for(let m=0;m<g;m++)for(let p=0;p<v;p++){if(g===3&&v===3&&m===1&&p===1)continue;let x=((m+.5)/g-.5)*a.w*.92,y=((p+.5)/v-.5)*a.d*.92;i.add("dark","#2b2622",zt([[.13,.03],[.2,.03],[.2,0],[.17,-.015],[.13,.02]],20),x,r-.02,y),i.add("glow","#ffe3b8",zt([[.135,0],[0,5e-4]],16),x,r-.012,y,180)}}if(["living","bedroom","master_bedroom","study"].includes(a.type)&&Math.min(a.w,a.d)>7){let g=r;i.add("dark","#2a2421",zt([[0,-.3],[.2,-.26],[.26,-.06],[.26,0]],22),0,g,0),i.add("dark","#2a2421",xe([0,g,0],[0,g-1.05,0],.04)),i.add("dark","#2a2421",zt([[0,-1.42],[.26,-1.38],[.38,-1.22],[.34,-1.04],[.12,-.94],[0,-.92]],26),0,g,0),e.fans.push({room:l,x:c,y:g-1.2,z:-h})}let f=d.find(g=>g.k==="table");if(f){let g=f.w>5?3:1,v=f.r%180===0;i.at(f.x,0,-f.z);for(let m=0;m<g;m++){let p=(m-(g-1)/2)*1.6,x=v?p:0,y=v?0:p,b=e.base+5.5;i.add("dark","#211d1a",xe([x,b+.5,y],[x,r,y],.012,.012,5)),i.add("metal","#a47c42",zt([[.5,0],[.42,.24],[.2,.44],[.05,.56],[0,.57]],28),x,b,y),i.add("shade","#fff0d2",zt([[0,.1],[.1,.12],[.14,.22],[.08,.34]],16),x,b-.05,y)}}w1(i,e,a,l,d,r,o);for(let g of d){if(g.k!=="sofa"&&g.k!=="bed"&&g.k!=="console")continue;let v=o(g),m={0:["h",a.z+a.d],180:["h",a.z],90:["v",a.x],270:["v",a.x+a.w]}[g.r],p=m[0]==="h"?g.x:g.z,x=g.w/2,y=(e.openings||[]).some(T=>T.o===m[0]&&Gs(T.at,m[1])&&T.b>p-x&&T.a<p+x),b=m[0]==="h"?Math.min(Math.abs(v[1]-m[1]),Math.abs(v[3]-m[1])):Math.min(Math.abs(v[0]-m[1]),Math.abs(v[2]-m[1]));if(y||b>1)continue;let S=Math.min(4.2,g.w*.66),w=g.k==="console"?2.4:S*.6,_=g.r===0||g.r===270?-1:1,M=e.base+(g.k==="bed"?5.6:5.35);i.at(m[0]==="h"?g.x:m[1]+_*nn,M,-(m[0]==="h"?m[1]+_*nn:g.z),g.r);let E=Mi((T,C)=>[(T-.5)*(S-.16),(C-.5)*(w-.16),.125],1,1);E.uv=[0,0,1,0,0,1,1,1].map((T,C)=>C%2?T:T*.5+l%2*.5),i.add("dark","#5a3c26",it(S,w,.1,.015),0,0,.05),i.addRaw("art","#ffffff",E)}})}function kp(i){for(let t=0;t<4;t++){let e=t*Math.PI/2;i.add("wood","#4d3021",vn(it(1.85,.03,.44,.012,1,4),(n,s,r)=>[n,s-.12*(r/.22)*.5+.05*(n/.92)**2,r*(.8+.25*(n/.92))+.03*(n/.92)**2]),Math.cos(e)*1.24,0,-Math.sin(e)*1.24,0,e*57.2958)}}function w1(i,t,e,n,s,r,o){let a=(t.runs||[]).filter(v=>v.room===n),l=t.base+.03,c=(v,m)=>{let p=v.o==="h"?v.sg>0?180:0:v.sg>0?90:270;i.at(v.o==="h"?m:v.at,0,-(v.o==="h"?v.at:m),p)},h=v=>{let m=v.r%180===0?"h":"v",p=v.r===180||v.r===90?1:-1,x=m==="h"?v.x:v.z;return a.find(y=>y.o===m&&y.sg===p&&y.a<x&&y.b>x&&Math.abs((m==="h"?p>0?o(v)[1]:o(v)[3]:p>0?o(v)[0]:o(v)[2])-y.at)<.9)},d=new Set,u=s.find(v=>v.k==="bed"),f=s.find(v=>v.k==="tvunit"),g=s.find(v=>v.k==="sofa");if(f){let v=h(f);v&&d.add(v)}if(u){let v=h(u);if(v){d.add(v);let m=u.r%180===0?u.x:u.z,p=Math.min(u.w/2+2.2,m-v.a-.02,v.b-m-.02),x=p*2,y=4.45;if(p>u.w/2-.2){c(v,m);let b=Math.max(3,Math.round(x/1.35)),S=x/b;for(let _=0;_<b;_++)i.add("wood",["#86603f","#805a3b","#8a6443"][_%3],it(S-.035,y,.06,.012),-x/2+S*(_+.5),l+y/2,.035);for(let _=1;_<b;_++)i.add("metal","#b9935a",it(.022,y,.03,.005),-x/2+S*_,l+y/2,.025);i.add("wood","#6f4d33",it(x+.04,.07,.13,.015),0,l+y+.03,.065);let w=l+y+.07;_u(i,[-x/2,w,.012],[x/2,w,.012],[x/2+.25,w+2.5,.012],[-x/2-.25,w+2.5,.012],.85)}}}if(e.type==="living"||e.type==="dining")for(let v of a){if(d.has(v)||v.b-v.a<2.6||s.some(y=>y.h>5&&h(y)===v))continue;let m=v.b-v.a-.7,p=Math.max(1,Math.round(m/3.4)),x=(m-(p-1)*.42)/p;c(v,(v.a+v.b)/2);for(let y=0;y<p;y++)for(let[b,S]of[[.62,2.5],[2.92,8.35]]){let w=-m/2+x/2+y*(x+.42),_="#f3ede1",M=.085;for(let E of[-1,1])i.add("matt",_,it(M,S-b,.05,.02),w+E*(x/2-M/2),l+(b+S)/2,.02),i.add("matt",_,it(x-M,M,.05,.02),w,l+(E<0?b+M/2:S-M/2),.02)}}if(["living","bedroom","master_bedroom","study"].includes(e.type)){let v=a.filter(m=>!d.has(m)&&m.b-m.a>3.6&&!(g&&h(g)===m)).sort((m,p)=>p.b-p.a-(m.b-m.a))[0];if(v){c(v,(v.a+v.b)/2);let m=l+7.95;i.add("gloss","#f3f2ee",vn(it(3.05,.92,.72,.12,3,2),(p,x,y)=>[p,x,y+(x<0&&y>0?x*.35:0)]),0,m,.38),i.add("dark","#3b3c3d",it(2.7,.03,.3,.01),0,m-.42,.42,14),i.add("metal","#c9ccce",it(.34,.05,.02,.004),1.15,m-.02,.745)}}for(let v of t.openings||[]){if(v.kind!=="door")continue;let m=a.find(x=>x.o===v.o&&Math.abs(x.at-v.at)<.8&&(x.a>v.b-.3&&x.a<v.b+.4&&x.b-x.a>1.2||x.b<v.a+.3&&x.b>v.a-.4&&x.b-x.a>1.2));if(!m)continue;let p=m.a>v.b-.3?Math.max(m.a,v.b)+.72:Math.min(m.b,v.a)-.72;if(!(p<m.a+.2||p>m.b-.2)){c(m,p),i.add("gloss","#f7f6f2",it(.52,.3,.04,.02,2),0,l+4.1,.02);for(let x of[-.15,0,.15])i.add("gloss","#ffffff",it(.1,.17,.03,.01),x,l+4.1,.045,-7)}}}function Hp(i,{originY:t=0,colors:e=!1,caps:n=!1,place:s=null}={}){let r=i.length,o=new Float32Array(r*24*3),a=new Float32Array(r*24*3),l=new Float32Array(r*24*2),c=e?new Float32Array(r*24*3):null,h=new Uint32Array(r*36),d=n?[]:null,u=new bt,f=s?new Float32Array(r*24*2).fill(.5):null,g=0,v=0;for(let p of i){let x=p[0],y=p[3],b=p[1]-t,S=p[4]-t,w=-p[5],_=-p[2];e&&u.set(String(p[6]).slice(2)).convertSRGBToLinear();let M=[[[1,0,0],[[y,b,_],[y,b,w],[y,S,w],[y,S,_]],"zy"],[[-1,0,0],[[x,b,w],[x,b,_],[x,S,_],[x,S,w]],"zy"],[[0,1,0],[[x,S,_],[y,S,_],[y,S,w],[x,S,w]],"xz"],[[0,-1,0],[[x,b,w],[y,b,w],[y,b,_],[x,b,_]],"xz"],[[0,0,1],[[x,b,_],[y,b,_],[y,S,_],[x,S,_]],"xy"],[[0,0,-1],[[y,b,w],[x,b,w],[x,S,w],[y,S,w]],"xy"]],E=s?s.get(p):null;M.forEach(([T,C,L],P)=>{let I=E&&E[P];for(let z of C){o.set(z,g*3),a.set(T,g*3);let F=L==="zy"?z[2]:z[0],W=L==="xz"?z[2]:z[1]+t;if(l[g*2]=F,l[g*2+1]=W,e&&c.set([u.r,u.g,u.b],g*3),I){let H=L==="zy"?(z[2]-w)/(_-w):(z[0]-x)/(y-x),$=L==="xz"?(z[2]-w)/(_-w):(z[1]-b)/(S-b);f[g*2]=I.x+.5+H*(I.nu-1),f[g*2+1]=I.y+.5+$*(I.nv-1)}g++}let O=g-4;d&&T[1]===1?d.push(O,O+1,O+2,O,O+2,O+3):(h.set([O,O+1,O+2,O,O+2,O+3],v),v+=6)})}let m=new le;return m.setAttribute("position",new Be(o,3)),m.setAttribute("normal",new Be(a,3)),m.setAttribute("uv",new Be(l,2)),e&&m.setAttribute("color",new Be(c,3)),f&&m.setAttribute("aLm",new Be(f,2)),d&&(h.set(d,v),m.addGroup(0,v,0),m.addGroup(v,d.length,1)),m.setIndex(new Be(h,1)),m.computeBoundingSphere(),m}var E1=new gn({colorWrite:!1,depthWrite:!1,shadowSide:ue});function T1(i,t,{originY:e=0,shadows:n=!0,name:s="",place:r=null}={}){let o=new Ue;o.name=s,o.position.y=e;let a=new Map;for(let l of i){let c=String(l[6]).startsWith("f:")?"furniture":l[6];a.has(c)||a.set(c,[]),a.get(c).push(l)}for(let[l,c]of a){let h=r&&r.get(c[0]),d=t[l]||t.int,u=h?Lr(d,"map"):d,f=l==="ext"?t.capExt:l==="int"||l==="rail"?t.capInt:null,g=new Qt(Hp(c,{originY:e,colors:l==="furniture",caps:!!f,place:h?r:null}),f?[u,f]:u),v=l==="glass"||l==="glassrail"||l==="skirt";if(g.castShadow=n&&!v,g.receiveShadow=n&&!l.startsWith("glass"),g.userData.material=l,o.add(g),l==="slab"&&n){let m=c.filter(p=>p[4]-p[1]>.4).map(p=>[p[0],p[4]-.32,p[2],p[3],p[4]-.3,p[5],"slab"]);if(m.length){let p=new Qt(Hp(m,{originY:e}),E1);p.castShadow=!0,p.userData.material="sheet",o.add(p)}}}return o}function A1(i){let t=i.map(([l,c,h])=>new N(l,c,-h)),e=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],n=[],s=[],r=[],o=t.reduce((l,c)=>l.add(c),new N).multiplyScalar(1/8);for(let l of e){let[c,h,d,u]=l.map(g=>t[g]),f=new N().subVectors(h,c).cross(new N().subVectors(u,c)).normalize();f.dot(new N().subVectors(c,o))<0&&([h,u]=[u,h],f.negate());for(let g of[c,h,d,c,d,u])n.push(g.x,g.y,g.z),s.push(f.x,f.y,f.z),r.push(g.x+g.z,g.y)}let a=new le;return a.setAttribute("position",new Ft(n,3)),a.setAttribute("normal",new Ft(s,3)),a.setAttribute("uv",new Ft(r,2)),a}function R1(i,t){let e=new Map;for(let h of i)e.has(h.m)||e.set(h.m,[]),e.get(h.m).push(h);let n=[],s=new N,r=new N,o=new N,a=new N,l=new N,c=new N;for(let[h,d]of e){let u=[],f=[],g=[];for(let p of d){let x=p.p.map(([y,b,S])=>new N(y,b,-S));for(let y=0;y+2<x.length;y+=3)if(s.copy(x[y]),r.copy(x[y+1]),o.copy(x[y+2]),a.subVectors(r,s).cross(l.subVectors(o,s)),!(a.lengthSq()<1e-10)){a.normalize(),p.u?l.set(p.u[0],p.u[1],-p.u[2]):l.subVectors(r,s),l.addScaledVector(a,-l.dot(a)).normalize(),c.crossVectors(a,l);for(let b of[s,r,o])u.push(b.x,b.y,b.z),f.push(a.x,a.y,a.z),g.push(b.dot(l),b.dot(c))}}if(!u.length)continue;let v=new le;v.setAttribute("position",new Ft(u,3)),v.setAttribute("normal",new Ft(f,3)),v.setAttribute("uv",new Ft(g,2)),v.computeBoundingSphere();let m=new Qt(v,t[h+":2"]||t[h]||t.int);m.castShadow=m.receiveShadow=!0,m.userData.material=h,n.push(m)}return n}function lc(i,t){let e=new Ue;for(let n of R1(i.filter(s=>s.t==="tri"),t))e.add(n);for(let n of i){let s;n.t==="dome"?(s=new Qt(new ss(n.r,20,10,0,Math.PI*2,0,Math.PI/2),t[n.m]||t.int),s.position.set(n.x,n.y,-n.z)):n.t==="hex"?s=new Qt(A1(n.p),t[n.m]||t.int):n.t==="cyl"?(s=new Qt(new mo(n.r,n.r,n.y1-n.y0,20),t[n.m]),s.position.set(n.x,(n.y0+n.y1)/2,-n.z)):n.t==="sph"&&(s=new Qt(new xo(n.r,1),t[n.m]),s.position.set(n.x,n.y,-n.z),s.scale.y=.85),s&&(s.castShadow=s.receiveShadow=!0,e.add(s))}return e}function Vp(i,t,{place:e=null,points:n=null}={}){let s=(h,d)=>T1(h,t,{...d,place:e}),r=new Ue,o=new Ue,a=s(i.site.boxes,{name:"site"});for(let h of a.children)h.userData.material==="road"&&(h.material=t.road);o.add(a),o.add(lc(i.site.shapes.filter(h=>h.m!=="trunk"&&h.m!=="leaf"),t)),r.add(o);let l=i.floors.map(h=>{let d=new Ue;d.name=`floor-${h.index}`;let u=new Ue;d.add(u),h.slab.length&&u.add(s(h.slab,{name:"slab"})),u.add(s(h.floors,{name:"floors",shadows:!0}));let f=s([...h.walls.inside,...h.detail,...h.stairs],{name:"interior"}),g={coping:t.handrail,frame:t.lining};for(let y of f.children){let b=g[y.userData.material];b&&(y.material=e?Lr(b,"map"):b)}let v=s(h.ceil||[],{name:"ceilings"});u.add(v),u.add(f);let m;if(h.items&&n){m=new Ue,m.name="furniture";let y=w=>n.room(h,w),b=new yi,S=new yi;Dp(b,h,y),zp(S,i,h,y);for(let[w,_]of[[b,!1],[S,!0]])for(let{slot:M,geometry:E,ranges:T,rooms:C}of w.meshes(!0,!0)){let L=M==="cove"?t.f.cove:Lr(t.f[M]||t.f.matt,"point"),P=(O,z)=>{let F=new Qt(O,L);return F.name=M,F.castShadow=!["glass","pane","glow","shade","sheer","cove"].includes(M),F.receiveShadow=!["glow","screen","mirror","cove"].includes(M),F.userData.hang=_,F.userData.room=z,M==="cove"&&(F.renderOrder=2),m.add(F),F},I=P(E,null);M!=="cove"&&n.add(I,T);for(let O of C)P(O.geometry,h.rooms.indexOf(O.room.r)).visible=!1}h.fans.forEach((w,_)=>{let M=new yi;M.in(y(w.room)).at(0,0,0),kp(M);let{geometry:E,ranges:T}=M.meshes()[0],C=new Qt(E,Lr(t.f.wood,"point"));C.position.set(w.x,w.y,w.z),C.rotation.y=_*1.3,C.receiveShadow=!0,Object.assign(C.userData,{hang:!0,fan:!0,room:w.room}),n.add(C,T.map(L=>({...L,off:[w.x,w.y,w.z]}))),m.add(C)})}else m=s(h.furniture,{name:"furniture"});if(u.add(m),h.shapes&&h.shapes.length){let y=lc(h.shapes,t);if(n)for(let b of y.children){if(!b.isMesh||b.position.lengthSq()>1e-6)continue;let S=b.geometry;S.computeBoundingBox();let w=S.boundingBox.getCenter(new N),_=h.rooms.findIndex(E=>w.x>E.x&&w.x<E.x+E.w&&-w.z>E.z&&-w.z<E.z+E.d);if(_<0)continue;let M=S.attributes.position.count;S.setAttribute("aDay",new Ft(new Float32Array(M*3).fill(.5),3)),S.setAttribute("aLamp",new Ft(new Float32Array(M*3),3)),b.material=Lr(b.material,"point"),n.add(b,[{start:0,count:M,room:n.room(h,_)}])}u.add(y)}let p={};for(let y of["front","back","left","right"]){p[y]=s(h.walls[y],{originY:h.base,name:`facade-${y}`});let b=h.facadeShapes&&h.facadeShapes[y];if(b&&b.length){let S=lc(b,t);S.position.y=-h.base,p[y].add(S)}u.add(p[y])}let x=h.rooms.map(y=>{let b=new Qt(new wn(y.w,y.d),new gn({visible:!1}));return b.rotation.x=-Math.PI/2,b.position.set(y.x+y.w/2,h.base+.05,-(y.z+y.d/2)),b.userData.room={...y,floor:h.index},u.add(b),b});return r.add(d),{F:h,group:d,content:u,facades:p,interior:f,furniture:m,ceil:v,pick:x}}),c=new Ue;return c.add(s(i.roof.boxes,{name:"roof"})),c.add(lc(i.roof.shapes,t)),r.add(c),{root:r,site:o,floors:l,roof:c}}function Gp(i,t,e=4){let n=new Ue;n.name=`plan-${i.index}`;let s=i.base+e-.02,r=[...i.walls.inside,...i.detail,...i.walls.front,...i.walls.back,...i.walls.left,...i.walls.right],o=x=>x[1]<=i.base+e&&x[4]>i.base+e,a=x=>{let y=[],b=[];for(let w of x){let _=y.length/3;y.push(w[0],s,-w[2],w[3],s,-w[2],w[3],s,-w[5],w[0],s,-w[5]),b.push(_,_+2,_+1,_,_+3,_+2)}let S=new le;return S.setAttribute("position",new Ft(y,3)),S.setIndex(b),S},l=new Set(["ext","int","rail","frame","stone","brick","wood","laterite","acp","accent","trim","column","coping"]);n.add(new Qt(a(r.filter(x=>o(x)&&l.has(x[6]))),t.poche));let c=new Qt(a(r.filter(x=>o(x)&&x[6]==="glass").map(x=>x[3]-x[0]>x[5]-x[2]?[x[0],x[1],x[2]-.08,x[3],x[4],x[5]+.08]:[x[0]-.08,x[1],x[2],x[3]+.08,x[4],x[5]])),t.planGlass);c.position.y=.005,n.add(c);let h=[],d=[],u=i.base+.07,f=.045,g=x=>{for(let y=0;y+1<x.length;y++){let[b,S]=x[y],[w,_]=x[y+1],M=w-b,E=_-S,T=Math.hypot(M,E)||1,C=-E/T*f,L=M/T*f,P=h.length/3;h.push(b+C,u,-(S+L),w+C,u,-(_+L),w-C,u,-(_-L),b-C,u,-(S-L)),d.push(P,P+1,P+2,P,P+2,P+3)}},v=Math.max(...i.rooms.map(x=>x.x+x.w)),m=Math.max(...i.rooms.map(x=>x.z+x.d));for(let x of i.openings||[]){if(x.kind!=="door")continue;let y=x.b-x.a;if(y<1.5||y>4.5)continue;let b=x.o==="h"?x.at>m-.5?-1:1:x.at>v-.5?-1:1,S=(_,M)=>x.o==="h"?[_,M]:[M,_];g([S(x.a,x.at),S(x.a,x.at+b*y)]);let w=[];for(let _=0;_<=14;_++){let M=_/14*(Math.PI/2);w.push(S(x.a+Math.cos(M)*y,x.at+b*Math.sin(M)*y))}g(w)}let p=new le;return p.setAttribute("position",new Ft(h,3)),p.setIndex(d),n.add(new Qt(p,t.planLine)),n.traverse(x=>{x.isMesh&&(x.renderOrder=3)}),n}var Wp={front:new N(0,0,1),back:new N(0,0,-1),left:new N(-1,0,0),right:new N(1,0,0)};function cc(i,t,e){let n=i.frame,s=n.alongZ?t-n.x0:e-n.z0,r=n.alongZ?e-n.z0:t-n.x0;return{u:n.flipU?n.A-s:s,v:n.flipV?n.L-r:r}}function Xp(i,t,e){let n=i.frame,s=n.flipU?n.A-t:t,r=n.flipV?n.L-e:e;return n.alongZ?[n.x0+s,n.z0+r]:[n.x0+r,n.z0+s]}var qp=(i,t)=>t>=0&&t<=i.w,vu=(i,t)=>t>=i.w+i.gap&&t<=i.frame.A;function hc(i,t,e){let n=i.frame.L,s=i.frame.A,r=n-i.Ld;return t<-.01||t>s+.01||e>n+.01?null:e>=r?"LND":qp(i,t)&&e>=i.arr0?"F1":vu(i,t)&&e>=i.va?"F2":null}function ko(i,t,e){let n=i.base+i.n1*i.r,s=i.frame.L-i.Ld;return t==="LND"?n:t==="F1"?i.base+Math.min(1,Math.max(0,(e-i.arr0)/(s-i.arr0)))*(n-i.base):t==="F2"?n+Math.min(1,Math.max(0,(s-e)/(s-i.va)))*(i.base+i.H-n):i.base}function uc(i,t,e,n){let s=cc(i,e[0],e[1]),r=cc(i,n[0],n[1]),o=t==="stair"?hc(i,s.u,s.v):null,a=hc(i,r.u,r.v);return t==="below"?a==="F1"&&s.v<i.arr0+.3&&s.u<=i.w+i.gap?{level:"stair",y:ko(i,"F1",r.v)}:null:t==="above"?a==="F2"&&s.v<i.va+.3&&vu(i,s.u)?{level:"stair",y:ko(i,"F2",r.v)}:null:a&&(a===o||a==="LND"||o==="LND")?{level:"stair",y:ko(i,a,r.v)}:o==="F1"&&qp(i,r.u)&&r.v<i.arr0?{level:"below",y:i.base}:o==="F2"&&vu(i,r.u)&&r.v<i.va?{level:"above",y:i.base+i.H}:{blocked:!0}}function Yp(i,t=!0){let e=i.frame.A,n=i.frame.L,s=n-i.Ld,r=i.w/2,o=(i.w+i.gap+e)/2,a=[[r,Math.max(.2,i.arr0*.4)],[r,i.arr0+.05],[r,s-.1],[r,s+i.Ld*.45],[(r+o)/2,s+i.Ld*.6],[o,s+i.Ld*.45],[o,s-.1],[o,i.va-.05],[o,Math.max(.2,i.va*.45)]];return i.exit==="side"?a.push([e+1.6,Math.max(.2,i.va*.45)]):i.exit==="front"&&a.push([o,-1.6]),t?a:a.slice().reverse()}function fc(i,t,e,n,s=1/0){let r=2/Math.max(1e-4,e),o=r*n,a=1/(1+o+.48*o*o+.235*o*o*o),l=s*e,c=Math.max(-l,Math.min(l,i.at-t)),h=i.at-c,d=(i.v+r*c)*n;i.v=(i.v-r*d)*a;let u=h+(c+d)*a;return t-i.at>0==u>t&&(u=t,i.v=0),i.at=u,u}var yu=(i,t)=>{let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},C1=.2,qn=(i,t,e)=>t<0||e<0||t>=i.nx||e>=i.nz||i.rows[e][t]!=="0";function Ho(i,t,e){return!!i&&!qn(i,Math.floor(t/i.cell),Math.floor(e/i.cell))}var $p=new WeakMap;function pc(i,t,e){let n=$p.get(i);if(!n){n=new Int32Array(i.nx*i.nz);let o=0,a=0,l=0;for(let c=0;c<n.length;c++){if(n[c]||qn(i,c%i.nx,Math.floor(c/i.nx)))continue;let h=[c];n[c]=++o;for(let d=0;d<h.length;d++){let u=h[d]%i.nx,f=Math.floor(h[d]/i.nx);for(let[g,v]of[[1,0],[-1,0],[0,1],[0,-1]])if(!qn(i,u+g,f+v)){let m=(f+v)*i.nx+u+g;n[m]||(n[m]=o,h.push(m))}}h.length>l&&(l=h.length,a=o)}n.main=a,$p.set(i,n)}let s=Math.floor(t/i.cell),r=Math.floor(e/i.cell);return!qn(i,s,r)&&n[r*i.nx+s]===n.main}function P1(i,t,e,n){let s=i.cell;for(let r=0;r<4;r++){let o=1e-4,a=0,l=0,c=Math.floor((t-n)/s),h=Math.floor((t+n)/s),d=Math.floor((e-n)/s),u=Math.floor((e+n)/s);for(let f=d;f<=u;f++)for(let g=c;g<=h;g++){if(!qn(i,g,f))continue;let v=Math.max(g*s,Math.min((g+1)*s,t)),m=Math.max(f*s,Math.min((f+1)*s,e)),p=t-v,x=e-m,y=Math.hypot(p,x);if(!(y>=n))if(y>1e-6)n-y>o&&(o=n-y,a=p/y*o,l=x/y*o);else return null}if(o<=1e-4)return[t,e];t+=a,e+=l}return Ho(i,t,e)?[t,e]:null}function Qp(i,t,e,n,s){let r=Math.hypot(n,s);if(r<1e-7)return[t,e];if(!Ho(i,t,e)){let f=null;for(let g=.05;g<2.5&&!f;g+=.05)for(let v=0;v<16&&!f;v++){let m=[t+Math.cos(v*.3927)*g,e+Math.sin(v*.3927)*g];Ho(i,m[0],m[1])&&(f=m)}if(!f)return[t,e];[t,e]=f}let o=(f,g,v,m,p)=>{let x=Math.max(1,Math.ceil(p/.12)),y=p/x,b=[f,g];for(let S=0;S<x;S++){let w=P1(i,b[0]+v*y,b[1]+m*y,C1);if(!w)break;b=w}return b},a=n/r,l=s/r,c=o(t,e,a,l,r),h=(c[0]-t)*a+(c[1]-e)*l;if(h>r*.4)return c;let d=c,u=Math.max(0,h);for(let f of[.35,-.35,.75,-.75,1.15,-1.15]){let g=Math.cos(f),v=Math.sin(f),m=a*g-l*v,p=a*v+l*g,x=o(t,e,m,p,1.1),y=o(x[0],x[1],a,l,.9);if((y[0]-t)*a+(y[1]-e)*l<.95)continue;let S=o(t,e,m,p,r*.75),w=(S[0]-t)*a+(S[1]-e)*l;w>u+r*.05&&(d=S,u=w)}return d}var Zp=new WeakMap;function I1(i){let t=Zp.get(i);if(t)return t;t=new Float32Array(i.nx*i.nz).fill(0);let e=i.cell,n=Math.ceil(3/e);for(let s=0;s<i.nz;s++)for(let r=0;r<i.nx;r++){if(qn(i,r,s))continue;let o=3;for(let a=-n;a<=n;a++)for(let l=-n;l<=n;l++)if(qn(i,r+l,s+a)){let c=Math.max(0,Math.abs(l)-.5)*e,h=Math.max(0,Math.abs(a)-.5)*e,d=Math.hypot(c,h);d<o&&(o=d)}t[s*i.nx+r]=o}return Zp.set(i,t),t}function mc(i,t,e){let n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.max(1,Math.ceil(n/.03));for(let r=1;r<s;r++){let o=r/s;if(!Ho(i,t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o))return!1}return!0}function Kp(i,t,e){if(!i)return null;let n=i.cell,s=i.nx,r=i.nz,o=E=>[Math.floor(E[0]/n),Math.floor(E[1]/n)],[a,l]=o(t),[c,h]=o(e);if(qn(i,a,l)||qn(i,c,h))return null;let d=I1(i),u=s*r,f=new Float32Array(u).fill(1/0),g=new Int32Array(u).fill(-1),v=l*s+a,m=h*s+c,p=[],x=[],y=(E,T)=>{let C=p.length;for(p.push(E),x.push(T);C;){let L=C-1>>1;if(x[L]<=T)break;p[C]=p[L],x[C]=x[L],C=L}p[C]=E,x[C]=T},b=()=>{let E=p[0],T=p.pop(),C=x.pop();if(p.length){let L=0;for(;;){let P=2*L+1;if(P>=p.length||(P+1<p.length&&x[P+1]<x[P]&&P++,x[P]>=C))break;p[L]=p[P],x[L]=x[P],L=P}p[L]=T,x[L]=C}return E};f[v]=0,y(v,0);let S=new Uint8Array(u);for(;p.length;){let E=b();if(S[E])continue;if(S[E]=1,E===m)break;let T=E%s,C=(E-T)/s;for(let L=-1;L<=1;L++)for(let P=-1;P<=1;P++){if(!P&&!L||qn(i,T+P,C+L)||P&&L&&(qn(i,T+P,C)||qn(i,T,C+L)))continue;let I=(C+L)*s+T+P,O=f[E]+(P&&L?1.4142:1)*(1+.55*Math.max(0,1.1-d[I]));O<f[I]-1e-5&&(f[I]=O,g[I]=E,y(I,O+Math.hypot(T+P-c,C+L-h)))}}if(!S[m])return null;let w=[];for(let E=m;E!==-1;E=g[E])w.push([(E%s+.5)*n,(Math.floor(E/s)+.5)*n]);w.reverse(),w[0]=t.slice(),w[w.length-1]=e.slice(),w.length===1&&w.push(e.slice());let _=(E,T)=>{let C=Math.hypot(T[0]-E[0],T[1]-E[1]),L=Math.ceil(C/.4),P=3;for(let I=1;I<L;I++){let O=I/L;P=Math.min(P,d[Math.floor((E[1]+(T[1]-E[1])*O)/n)*s+Math.floor((E[0]+(T[0]-E[0])*O)/n)])}return P},M=[w[0]];for(let E=0;E<w.length-1;){let T=w.length-1;for(;T>E+1&&!mc(i,w[E],w[T]);)T--;if(T>E+3&&T<w.length-1&&_(w[E],w[T])<.3){let C=T-1;for(;C>E+1&&_(w[E],w[C])<.3;)C--;C>E+1&&(T=C)}M.push(w[T]),E=T}return M}function Mu(i,t,e=1.8){if(!t||t.length<3)return t;let n=[t[0]];for(let s=1;s<t.length-1;s++){let r=t[s-1],o=t[s],a=t[s+1],l=Math.hypot(r[0]-o[0],r[1]-o[1]),c=Math.hypot(a[0]-o[0],a[1]-o[1]),h=Math.min(e,l*.48,c*.48),d=!1;for(;h>.2&&!d;h*=.55){let u=[o[0]+(r[0]-o[0])/l*h,o[1]+(r[1]-o[1])/l*h],f=[o[0]+(a[0]-o[0])/c*h,o[1]+(a[1]-o[1])/c*h],g=[];for(let v=0;v<=8;v++){let m=v/8,p=1-m;g.push([p*p*u[0]+2*p*m*o[0]+m*m*f[0],p*p*u[1]+2*p*m*o[1]+m*m*f[1]])}(!i||g.every(([v,m])=>Ho(i,v,m))&&g.every((v,m)=>!m||mc(i,g[m-1],v)))&&(n.push(...g),d=!0)}d||n.push(o)}return n.push(t[t.length-1]),n}var Jp=new WeakMap;function t0(i){let t=Jp.get(i);if(t)return t;let e=.25,n=1,s=Math.max(...i.rooms.map(u=>u.x+u.w))+2*n,r=Math.max(...i.rooms.map(u=>u.z+u.d))+2*n,o=Math.ceil(s/e),a=Math.ceil(r/e),l=new Uint8Array(o*a),c=i.base+3.6,h=i.base+6.4,d=i.walls||{};for(let u of[...d.inside||[],...d.front||[],...d.back||[],...d.left||[],...d.right||[],...i.detail||[]])if(!(String(u[6]).startsWith("glass")||u[1]>c||u[4]<h))for(let f=Math.max(0,Math.ceil((u[2]+n)/e-.5));f<=Math.min(a-1,Math.floor((u[5]+n)/e-.5));f++)for(let g=Math.max(0,Math.ceil((u[0]+n)/e-.5));g<=Math.min(o-1,Math.floor((u[3]+n)/e-.5));g++)l[f*o+g]=1;return t={c:e,pad:n,nx:o,nz:a,a:l},Jp.set(i,t),t}var e0=(i,t,e)=>{let n=Math.floor((t+i.pad)/i.c),s=Math.floor((e+i.pad)/i.c);return n>=0&&s>=0&&n<i.nx&&s<i.nz&&i.a[s*i.nx+n]===1},jp=(i,t,e)=>i.rooms.findIndex(n=>t>n.x&&t<n.x+n.w&&e>n.z&&e<n.z+n.d);function bu(i,t,e,n=240){let s=t0(i),r=new Set,o=jp(i,t,e);o>=0&&r.add(o);let a=Math.hypot(s.nx,s.nz)*s.c;for(let l=0;l<n;l++){let c=l/n*Math.PI*2,h=Math.cos(c),d=Math.sin(c),u=o;for(let f=.2;f<a;f+=.2){let g=t+h*f,v=e+d*f;if(g<-1||v<-1||g>s.nx*s.c||v>s.nz*s.c||e0(s,g,v))break;let m=i.rooms[u];m&&g>m.x&&g<m.x+m.w&&v>m.z&&v<m.z+m.d||(u=jp(i,g,v),u>=0&&r.add(u))}}return r}function n0(i,t,e,n,s,r,o,a=70){let l=t0(i),c=i.walk,h=e-i.base,d=t,u=n;for(let f=.1;f<a;f+=.1){let g=t+s*f,v=n+o*f,m=h+r*f;if(m<=.02)return{x:g,z:v,floor:!0};let p=Math.floor(g/c.cell),x=Math.floor(v/c.cell);if(p<0||x<0||p>=c.nx||x>=c.nz||e0(l,g,v)||m>10)return{x:d,z:u,floor:!1};if(c.rows[x][p]==="2"&&m<2.4)return{x:d,z:u,floor:!1};c.rows[x][p]==="0"&&(d=g,u=v)}return{x:d,z:u,floor:!1}}var dc=class{constructor(t,e=0){this.levels=t,this.level=e,this.t=0,this.n=0,this.good=0,this.ban={},this.clock=0,this.trail=[],this.capped=!1,this.skip=0}frame(t){if(this.clock+=t,t>.25)return this.t=this.n=0,null;if(this.skip>0)return this.skip--,null;if(this.t+=t,this.n++,this.t<.7)return null;let e=this.n/this.t;this.t=this.n=0;let n=this.level;if(e<46&&!this.capped){this.good=0;let s=this.trail[this.trail.length-2];s&&e<s.fps*1.12&&e>24?(this.capped=!0,this.level=s.level,this.trail=[]):n<this.levels-1&&(this.trail.push({level:n,fps:e}),this.ban[n]=this.clock+45,this.level=Math.min(this.levels-1,n+(e<24?2:1)))}else e<24&&n<this.levels-1?(this.good=0,this.capped=!1,this.level++):e>56&&(this.trail=[],++this.good>=7&&n>0&&!(this.ban[n-1]>this.clock)&&(this.level--,this.good=0));return this.level===n?null:(this.skip=3,this.level)}};var i0=.9,s0=i=>Math.max(-i0,Math.min(i0,i)),r0,L1=typeof window!="undefined"&&((r0=window.matchMedia)==null?void 0:r0.call(window,"(prefers-reduced-motion: reduce)").matches),gc=class{constructor(t){this.pts=t,this.at=[0];for(let e=1;e<t.length;e++)this.at.push(this.at[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.length=this.at[this.at.length-1]}point(t){let{pts:e,at:n}=this,s=e.length;if(t>=this.length){let a=e[s-2],l=e[s-1],c=Math.hypot(l[0]-a[0],l[1]-a[1])||1,h=t-this.length;return[l[0]+(l[0]-a[0])/c*h,l[1]+(l[1]-a[1])/c*h]}let r=1;for(;r<s-1&&n[r]<t;)r++;let o=Math.max(0,Math.min(1,(t-n[r-1])/(n[r]-n[r-1]||1e-6)));return[e[r-1][0]+(e[r][0]-e[r-1][0])*o,e[r-1][1]+(e[r][1]-e[r-1][1])*o]}},xc=class{constructor(t,e,n,s){this.camera=t,this.dom=e,this.levels=s,this.active=!1,this.look={yaw:{at:0,v:0},pitch:{at:-.05,v:0},toYaw:0,toPitch:-.05,spin:0,nod:0,held:!1},this.floor=null,this.onStair=null,this.y=0,this.rise={at:0,v:0},this.move={x:0,y:0},this.vel={x:0,z:0},this.stride=0,this.sway=0,this.speed=4.6,this.guide=null,this.auto=null,this.turn=null,this._look(e),this._stick(n)}get yaw(){return this.look.yaw.at}set yaw(t){this.look.yaw.at=this.look.toYaw=t,this.look.yaw.v=this.look.spin=0}get pitch(){return this.look.pitch.at}set pitch(t){this.look.pitch.at=this.look.toPitch=t,this.look.pitch.v=this.look.nod=0}get busy(){let t=this.look;return!!(this.auto||this.guide||this.turn!=null||t.held||Math.abs(t.spin)+Math.abs(t.nod)>.01||Math.abs(t.yaw.v)+Math.abs(t.pitch.v)>.003||Math.hypot(this.vel.x,this.vel.z)>.02||Math.abs(this.move.x)+Math.abs(this.move.y)>.02||Math.abs(this.rise.at-this.y)>.004)}free(t,e,n){let s=t.walk;if(!s)return!1;let r=Math.floor(e/s.cell),o=Math.floor(n/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]==="0"}nearestFree(t,e,n){if(!t.walk)return[e,n];if(pc(t.walk,e,n))return[e,n];for(let s=.5;s<12;s+=.5)for(let r=0;r<Math.PI*2;r+=Math.PI/12){let o=e+Math.cos(r)*s,a=n+Math.sin(r)*s;if(pc(t.walk,o,a))return[o,a]}return[e,n]}clearance(t,e,n){let s=3;for(let r=0;r<8;r++){let o=r/8*Math.PI*2,a=Math.cos(o),l=Math.sin(o),c=.25;for(;c<s&&this.free(t,e+a*c,n+l*c);)c+=.25;s=Math.min(s,c)}return s}roomySpot(t,e,n){let[s,r]=this.nearestFree(t,e,n),o={x:s,pz:r,s:this.clearance(t,s,r)*2};if(o.s>=4)return[s,r];for(let a=.5;a<=3;a+=.5)for(let l=0;l<Math.PI*2;l+=Math.PI/8){let c=s+Math.cos(l)*a,h=r+Math.sin(l)*a;if(!this.free(t,c,h))continue;let d=this.clearance(t,c,h)*2-a*.6;d>o.s&&(o={x:c,pz:h,s:d})}return[o.x,o.pz]}enter(t,e,n){this.floor=t,this.eye=n,this.onStair=null,this.guide=null,this.auto=null,this.turn=null,this.vel={x:0,z:0};let s=e.w*e.d>2?this.bestSpot(t.F,e):null,[r,o]=s?[s.x,s.pz]:this.nearestFree(t.F,e.x+e.w/2,e.z+e.d/2);this.y=t.F.base,this.rise={at:this.y,v:0},this.camera.position.set(r,this.y+n,-o),this.yaw=s?s.yaw:this.bestView(t.F,r,o),this.pitch=this.tiltFor(e),this.active=!0,this._apply()}tiltFor(t){return(t&&t.w*t.d<60?-.26:-.07)-(this.camera.aspect<.8?.09:0)}seeThrough(t,e,n){let s=t.walk,r=Math.floor(e/s.cell),o=Math.floor(n/s.cell);return r<0||o<0||r>=s.nx||o>=s.nz?!1:s.rows[o][r]!=="1"}sight(t,e,n,s,r=40){let o=-Math.sin(s),a=Math.cos(s),l=0;for(;l<r&&this.seeThrough(t,e+o*l,n+a*l);)l+=.25;return l}bestSpot(t,e){let n=null,s=Math.max(1,Math.min(e.w,e.d)/7),r=[],o={bed:16,sofa:12,table:10,counter:9,tvunit:5,basin:9,desk:7,mandir:12,armchair:3,coffee:3,wardrobe:1,wc:5,plant:1,shelf:3,swing:9,fridge:2},a=t.items?t.items.filter(x=>t.rooms[x.room]&&t.rooms[x.room].x===e.x&&t.rooms[x.room].z===e.z):[],l=x=>{let y=x.r%360;return y===180?[0,-1]:y===0?[0,1]:y===90?[-1,0]:[1,0]};for(let x of a)if(o[x.k]){let y=l(x),b=x.k==="bed"?x.d/2-1.5:0;r.push({x:x.x+y[0]*b,z:x.z+y[1]*b,w:o[x.k],face:x.k==="bed"||x.k==="sofa"?y:null})}let c=(x,y,b)=>Math.abs(x-y)<.5||Math.abs(x-b)<.5;for(let x of t.openings||[]){let y=(x.a+x.b)/2,b=x.o==="h";(b?y>e.x&&y<e.x+e.w&&c(x.at,e.z,e.z+e.d):y>e.z&&y<e.z+e.d&&c(x.at,e.x,e.x+e.w))&&r.push({x:b?y:x.at,z:b?x.at:y,w:x.kind==="window"?e.w*e.d<60?2:5:-14})}r.some(x=>x.w>0)||(r.length=0);let h=x=>{let y=x.r%180!==0,b=(y?x.d:x.w)/2,S=(y?x.w:x.d)/2;return[x.x-b,x.z-S,x.x+b,x.z+S]},d=a.filter(x=>x.h>5).map(h),u=a.filter(x=>x.h>1&&x.h<=5).map(h),f=([x,y,b,S],w,_,M,E,T)=>{let C=0,L=T;for(let[P,I,O,z]of[[w,M,x,b],[_,E,y,S]]){if(Math.abs(I)<1e-6){if(P<O||P>z)return 1/0;continue}let F=(O-P)/I,W=(z-P)/I;C=Math.max(C,Math.min(F,W)),L=Math.min(L,Math.max(F,W))}return C<L?C:1/0},g=Math.atan(Math.tan((this.camera.aspect<.8?77:60)*Math.PI/360)*this.camera.aspect),v=Math.cos(Math.min(1.1,g*1.15)),m=Math.max(e.w,e.d),p=Math.min(13,m);for(let x=e.x+.9;x<=e.x+e.w-.9;x+=s)for(let y=e.z+.9;y<=e.z+e.d-.9;y+=s)if(!(!t.walk||!pc(t.walk,x,y)))for(let b=0;b<24;b++){let S=b/24*Math.PI*2,w=-Math.sin(S),_=Math.cos(S),M=0;for(let E of[-.35,0,.35]){let T=-Math.sin(S+E),C=Math.cos(S+E),L=Math.min(T>0?(e.x+e.w-x)/T:T<0?(e.x-x)/T:99,C>0?(e.z+e.d-y)/C:C<0?(e.z-y)/C:99),P=this.sight(t,x,y,S+E,30);M+=r.length?.8*Math.min(p,P,L)+.1*Math.min(6,Math.max(0,P-L)):E?Math.min(7,P):2.4*Math.min(24,P)}r.length||(M+=5*Math.min(4,this.sight(t,x,y,S+.5,4),this.sight(t,x,y,S-.5,4)));for(let E of[-.5,-.25,0,.25,.5]){let T=this.toLeaf(t,x,y,S+E);T<7&&(M-=7-T)}for(let E of u){let T=f(E,x,y,w,_,4);T<2.2&&(M-=(2.2-T)*3)}for(let E of d)for(let T of[-.25,0,.25]){let C=f(E,x,y,-Math.sin(S+T),Math.cos(S+T),6);C<5&&(M-=(5-C)*2)}for(let E of r){let T=E.x-x,C=E.z-y,L=Math.hypot(T,C)||.001,P=(w*T+_*C)/L;if(P<v||E.w>0&&d.some(O=>f(O,x,y,T/L,C/L,L-1.6)<1/0))continue;let I=Math.min(1,.45+.55*(P-v)/(1-v)*1.6);M+=E.w*(E.w<0?1:Math.min(1,Math.max(0,L-1)/Math.min(7,m*.62))*(E.face?.35+.65*Math.max(-1,(E.face[0]*T+E.face[1]*C)/L):1))*I}(!n||M>n.s)&&(n={s:M,x,pz:y,yaw:S})}return n}toLeaf(t,e,n,s){let r=-Math.sin(s),o=Math.cos(s),a=1/0;for(let[l,c,h,d]of t.leaves||[]){let u=h-l,f=d-c,g=r*f-o*u;if(Math.abs(g)<1e-6)continue;let v=((l-e)*f-(c-n)*u)/g,m=((l-e)*o-(c-n)*r)/g;v>0&&m>-.05&&m<1.05&&(a=Math.min(a,v))}return a}bestView(t,e,n){let s=0,r=-1;for(let o=0;o<36;o++){let a=o/36*Math.PI*2,l=0;for(let c of[-.45,-.22,0,.22,.45])l+=Math.min(18,this.sight(t,e,n,a+c));l>r+.5&&(r=l,s=a)}return s}route(t,e,n){return t.walk?Kp(t.walk,this.nearestFree(t,e[0],e[1]),this.nearestFree(t,n[0],n[1])):null}goTo(t,e=null){if(!t||t.length<2)return e&&e(),!1;let n=new gc(Mu(this.floor.F.walk,t));return n.length<.4?(e&&e(),!1):(this.auto={trail:n,s:0,v:Math.hypot(this.vel.x,this.vel.z),then:e,end:t[t.length-1],look:!1},this.turn=null,!0)}get walking(){return!!this.auto}get destination(){return this.auto?this.auto.end:null}stopAuto(){this.auto=null,this.turn=null}_along(t,e,n,s){let r=t.trail.length-t.s,o=t.trail.point(t.s+s),a=t.trail.point(t.s),l=Math.hypot(o[0]-a[0],o[1]-a[1])>.2?yu(this.yaw,Math.atan2(-(o[0]-a[0]),o[1]-a[1])):0,c=t.look?1:Math.max(.12,Math.min(1,1.35-Math.abs(l)/1.5)),h=Math.min(n*c,Math.sqrt(10*Math.max(0,r))+.12);return t.v+=(h-t.v)*(1-Math.exp(-e*(h>t.v?3.2:9))),t.s=Math.min(t.trail.length,t.s+t.v*e),t.look||(this.look.toYaw=this.yaw+l),t.trail.length-t.s<.03}_auto(t){let e=this.auto,n=this._along(e,t,5.2,3.6),[s,r]=e.trail.point(e.s),o=this.camera.position;this.vel={x:(s-o.x)/Math.max(t,.001),z:(r+o.z)/Math.max(t,.001)},this.y=this.floor.F.base,this._place(s,r),e.look||(this.look.toPitch=this.tiltFor(null)),n&&(this.auto=null,this.vel={x:0,z:0},e.then&&e.then(),e.look&&(this.turn=null))}stairUp(t=this.floor){return(t==null?void 0:t.F.stair)||null}stairDown(t=this.floor){let e=this.levels().indexOf(t);return e>0?this.levels()[e-1].F.stair:null}levelAt(t){return this.levels()[t]||null}roomHere(){if(this.onStair)return{name:"Staircase",type:"stairs"};if(!this.floor)return null;let t=this.camera.position.x,e=-this.camera.position.z;return this.floor.F.rooms.find(n=>t>=n.x&&t<=n.x+n.w&&e>=n.z&&e<=n.z+n.d)||null}nearStair(){if(!this.floor||this.guide)return{up:!1,down:!1};let t=this.camera.position.x,e=-this.camera.position.z,n=(s,r)=>{if(!s)return!1;let o=r==="foot"?s.foot:s.head;return Math.hypot(t-o[0],e-o[1])<9};return this.onStair?{up:!0,down:!0}:{up:n(this.stairUp(),"foot"),down:n(this.stairDown(),"head")}}update(t){if(!this.active||!this.floor)return;let e=[this.camera.position.x,this.camera.position.z];for(let n=Math.min(t,.12);n>1e-5;n-=1/60)this._step(Math.min(n,1/60));this._see(t,Math.hypot(this.camera.position.x-e[0],this.camera.position.z-e[1]))}_step(t){if(this.guide)return this._guided(t);let{x:e,y:n}=this.move,s=Math.min(1.8,Math.hypot(e,n));if(this.auto&&s>.05&&(this.auto=null,this.turn=null),this.auto)return this._auto(t);s>.05&&(this.turn=null);let r=s>.05?this.speed*(s<=1?s**1.35:s):0,o=s>.05?1/s:0,a=-Math.sin(this.yaw),l=Math.cos(this.yaw),c=Math.cos(this.yaw),h=Math.sin(this.yaw),d=(a*-n+c*e)*o*r,u=(l*-n+h*e)*o*r,f=1-Math.exp(-t*(r?7:10));if(this.vel.x+=(d-this.vel.x)*f,this.vel.z+=(u-this.vel.z)*f,!r&&Math.hypot(this.vel.x,this.vel.z)<.03){this.vel.x=this.vel.z=0;return}let g=this.camera.position,v=g.x,m=-g.z,p=this.vel.x*t,x=this.vel.z*t,y=this._stairs(v,m,v+p,m+x);if(!y&&!this.onStair){let _=this.floor.F.walk?Qp(this.floor.F.walk,v,m,p,x):[v,m];y=Math.hypot(_[0]-v,_[1]-m)>Math.hypot(p,x)*.25,y&&(this.y=this.floor.F.base,this._place(_[0],_[1]))}if(!y){for(let[_,M]of[[p,0],[0,x]])if(this._stairs(v,m,v+_,m+M)){y=!0;break}}let b=1-Math.exp(-t*14),S=(g.x-v)/t,w=(-g.z-m)/t;this.vel.x+=(S-this.vel.x)*b,this.vel.z+=(w-this.vel.z)*b}_see(t,e){let n=this.look,s=.075;if(this.turn!=null)n.toYaw=this.yaw+yu(this.yaw,this.turn),s=.62,Math.abs(n.toYaw-this.yaw)<.004&&(this.turn=null);else if(this.auto&&!this.auto.look||this.guide&&!this.guide.look)s=.42;else if(!n.held&&(n.spin||n.nod)){n.toYaw+=n.spin*t,n.toPitch=s0(n.toPitch+n.nod*t);let o=Math.exp(-t*4.4);n.spin*=o,n.nod*=o,Math.abs(n.spin)+Math.abs(n.nod)<.02&&(n.spin=n.nod=0)}fc(n.yaw,n.toYaw,s,t,s>.3?2.5:1/0),fc(n.pitch,n.toPitch,Math.max(s,this.auto||this.guide?.6:0),t),fc(this.rise,this.y,.14,t);let r=t>0?e/t:0;this.sway+=(Math.min(1,r/4)-this.sway)*(1-Math.exp(-t*5)),this.stride+=e*2.35,this.camera.position.y=this.rise.at+this.eye+(L1?0:.022*this.sway*Math.sin(this.stride)),this._apply()}_stairs(t,e,n,s){let r=[t,e],o=[n,s];if(this.onStair){let h=this.onStair.S,d=uc(h,"stair",r,o);return!d||d.blocked?!1:(d.level==="below"?(this.floor=this.onStair.from,this.onStair=null):d.level==="above"&&(this.floor=this.onStair.to,this.onStair=null),this.y=d.y,this._place(n,s),!0)}let a=this.stairUp(),l=this.stairDown(),c=this.levels().indexOf(this.floor);if(a){let h=uc(a,"below",r,o);if(h&&!h.blocked)return this.onStair={S:a,from:this.floor,to:this.levelAt(c+1)},this.y=h.y,this._place(n,s),!0}if(l){let h=uc(l,"above",r,o);if(h&&!h.blocked)return this.onStair={S:l,from:this.levelAt(c-1),to:this.floor},this.floor=this.levelAt(c-1),this.y=h.y,this._place(n,s),!0}return!1}_place(t,e){this.camera.position.x=t,this.camera.position.z=-e}climb(t){let e=this.floor,n=this.levels().indexOf(e),s=t?this.stairUp():this.stairDown();if(!s)return!1;let r=Yp(s,t).map(([d,u])=>Xp(s,d,u)),o=[this.camera.position.x,-this.camera.position.z],a=[o,...r],l=Math.hypot(r[0][0]-o[0],r[0][1]-o[1]),c=t?e:this.levelAt(n-1),h=t?this.levelAt(n+1):e;return this.guide={S:s,up:t,trail:new gc(Mu(null,a,1.1)),s:0,v:0,first:l,start:t?c:h,end:t?h:c,reached:!1,look:!1},this.auto=null,this.turn=null,this.vel={x:0,z:0},this.onStair=null,!0}_guided(t){let e=this.guide,n=this._along(e,t,3.1,3),[s,r]=e.trail.point(e.s),{u:o,v:a}=cc(e.S,s,r),l=e.s>=e.first-.3?hc(e.S,o,a):null;l?(e.reached=!0,this.y=ko(e.S,l,a)):this.y=(e.reached?e.end:e.start).F.base,this._place(s,r),e.look||(this.look.toPitch=l==="F1"||l==="F2"?e.up?.14:-.34:-.06),n&&(this.floor=e.end,this.y=e.end.F.base,this.guide=null,this.onStair=null)}get guiding(){return!!this.guide}_apply(){let t=new en(this.pitch,this.yaw,0,"YXZ");this.camera.quaternion.setFromEuler(t)}_look(t){let e=null;t.addEventListener("pointerdown",s=>{if(!(!this.active||e)){e={id:s.pointerId,x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t:performance.now(),vx:0,vy:0,drag:!1},this.look.spin=this.look.nod=0;try{t.setPointerCapture(s.pointerId)}catch{}}}),t.addEventListener("pointermove",s=>{if(!this.active||!e||s.pointerId!==e.id)return;if(!e.drag){if(Math.hypot(s.clientX-e.x0,s.clientY-e.y0)<6)return;e.drag=!0,e.x=s.clientX,e.y=s.clientY,e.t=performance.now(),this.look.held=!0,this.turn=null,this.look.toYaw=this.yaw,this.auto&&(this.auto.look=!0),this.guide&&(this.guide.look=!0);return}let r=Math.max(320,Math.min(900,t.clientWidth||360)),o=2.7/r,a=(s.clientX-e.x)*o,l=(s.clientY-e.y)*o*.8,c=performance.now(),h=Math.max(1,c-e.t)/1e3;this.look.toYaw+=a,this.look.toPitch=s0(this.look.toPitch+l);let d=Math.min(1,h*22);e.vx+=(a/h-e.vx)*d,e.vy+=(l/h-e.vy)*d,e.x=s.clientX,e.y=s.clientY,e.t=c});let n=s=>{if(!(!e||s&&s.pointerId!==e.id)){if(e.drag&&performance.now()-e.t<60){let r=(o,a)=>Math.max(-a,Math.min(a,o));this.look.spin=r(e.vx,7),this.look.nod=r(e.vy,2.5)}e=null,this.look.held=!1}};for(let s of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(s,n);window.addEventListener("blur",()=>n())}_stick(t){if(!t)return;let e=t.querySelector(".knob"),n=null,s=null,r=l=>{let c=t.getBoundingClientRect();s=s||[c.left+c.width/2,c.top+c.height/2];let h=l.clientX-s[0],d=l.clientY-s[1],u=c.width/2-14,f=Math.hypot(h,d);f>u&&(h*=u/f,d*=u/f),e.style.transform=`translate(${h}px, ${d}px)`;let g=Math.hypot(h,d)/u;this.move=g<.12?{x:0,y:0}:{x:h/u,y:d/u}};t.addEventListener("pointerdown",l=>{n=l.pointerId,s=null;try{t.setPointerCapture(n)}catch{}this.stopAuto(),this.look.toYaw=this.yaw,r(l),l.stopPropagation()}),t.addEventListener("pointermove",l=>{l.pointerId===n&&r(l)});let o=()=>{n=null,e.style.transform="",this.move={x:0,y:0}},a=l=>{l.pointerId===n&&o()};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a),window.addEventListener("blur",o),document.addEventListener("visibilitychange",()=>{document.hidden&&o()})}};var vc=new Qt(new le);vc.geometry.setAttribute("position",new Be(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));vc.frustumCulled=!1;var o0=new fi;o0.add(vc);var D1=new Ps,N1="varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ur=(i,t)=>new on({uniforms:Object.fromEntries(Object.entries(i).map(([e,n])=>[e,{value:n}])),vertexShader:N1,fragmentShader:`precision highp float; varying vec2 vUv;
`+t,depthTest:!1,depthWrite:!1,toneMapped:!1}),Su=`uniform sampler2D tDepth; uniform vec2 clip, tanHalf;
float zOf(vec2 uv){ float d = texture2D(tDepth, uv).r; return clip.x * clip.y / (clip.y - d * (clip.y - clip.x)); }
`,U1=Su+`uniform vec2 px; uniform float radius, turn;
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
}`,F1=Su+`uniform sampler2D tMap; uniform vec2 dir;
void main(){ float z = zOf(vUv), w = 1.0, s = texture2D(tMap, vUv).r;
  for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 uv = vUv + dir * float(i); float k = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(zOf(uv) - z) * 7.0 / (0.35 + 0.05 * z)); s += texture2D(tMap, uv).r * k; w += k; }
  gl_FragColor = vec4(s / w); }`,O1=`uniform sampler2D tMap; uniform vec2 px; uniform float exposure;
void main(){ vec3 c = vec3(0.0); float w = 0.0;
  for (int j = -1; j <= 1; j += 2) for (int i = -1; i <= 1; i += 2) { vec3 q = min(texture2D(tMap, vUv + px * vec2(float(i), float(j))).rgb * exposure, vec3(24.0)); float k = 1.0 / (1.0 + max(q.r, max(q.g, q.b))); c += q * k; w += k; }
  c /= w; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.85, 2.6, l), 1.0); }`,B1="uniform sampler2D tMap; uniform vec2 px; void main(){ vec3 c = texture2D(tMap, vUv).rgb * 4.0; c += texture2D(tMap, vUv + px).rgb + texture2D(tMap, vUv - px).rgb + texture2D(tMap, vUv + vec2(px.x, -px.y)).rgb + texture2D(tMap, vUv - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(c / 8.0, 1.0); }",z1=`uniform sampler2D tMap, tOwn; uniform vec2 px; uniform float mixIn; void main(){ vec2 o = px; vec3 c = texture2D(tMap, vUv + vec2(-o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(o.x * 2.0, 0.0)).rgb + texture2D(tMap, vUv + vec2(0.0, o.y * 2.0)).rgb + texture2D(tMap, vUv - vec2(0.0, o.y * 2.0)).rgb
  + 2.0 * (texture2D(tMap, vUv + o).rgb + texture2D(tMap, vUv - o).rgb + texture2D(tMap, vUv + vec2(o.x, -o.y)).rgb + texture2D(tMap, vUv - vec2(o.x, -o.y)).rgb); gl_FragColor = vec4(texture2D(tOwn, vUv).rgb + mixIn * c / 12.0, 1.0); }`,k1=Su+`uniform sampler2D tMap, tShade, tGlow; uniform vec2 px, spx; uniform float exposure, shade, glow, sharp, vig, seed;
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
}`,_c=class{constructor(t,{phone:e=!1}={}){this.r=t,this.w=this.h=1,this.scale=1,this.shade=!0,this.glow=!0;let n=(o={})=>new tn(1,1,{type:cn,depthBuffer:!1,minFilter:Ie,magFilter:Ie,...o});this.main=n({depthBuffer:!0,samples:4,depthTexture:new ii(1,1,Nn)}),this.ao=[n({type:ln,minFilter:Ce,magFilter:Ce}),n({type:ln,minFilter:Ce,magFilter:Ce})],this.down=[0,1,2,3].map(()=>n()),this.up=[0,1,2].map(()=>n());let s=()=>new At,r={tDepth:null,clip:s(),tanHalf:s()};this.p={shade:Ur({...r,px:s(),radius:1.35,turn:0},U1.replace(/SAMPLES/g,e?"9":"14")),soften:Ur({...r,tMap:null,dir:s()},F1),bright:Ur({tMap:null,px:s(),exposure:1},O1),down:Ur({tMap:null,px:s()},B1),up:Ur({tMap:null,tOwn:null,px:s(),mixIn:1},z1),print:Ur({...r,tMap:null,tShade:null,tGlow:null,px:s(),spx:s(),exposure:1,shade:0,glow:0,sharp:0,vig:0,seed:0},k1)};for(let o of Object.values(this.p))o.uniforms.clip&&(o.uniforms.clip.value=this.p.shade.uniforms.clip.value,o.uniforms.tanHalf.value=this.p.shade.uniforms.tanHalf.value);this.black=new pi(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0}size(t,e,n=this.scale){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e));let s=Math.max(1,Math.round(t*n)),r=Math.max(1,Math.round(e*n));if(this.w=t,this.h=e,this.scale=n,!(this.main.width===s&&this.main.height===r)){this.main.setSize(s,r);for(let o of this.ao)o.setSize(Math.max(1,s>>1),Math.max(1,r>>1));this.down.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2))),this.up.forEach((o,a)=>o.setSize(Math.max(1,s>>a+2),Math.max(1,r>>a+2)))}}_go(t,e){vc.material=t,this.r.setRenderTarget(e),this.r.render(o0,D1)}render(t,e,{exposure:n=1,shade:s=.7,glow:r=.05,vig:o=.16}={}){let a=this.r,l=this.p,c=this.main,h=!e.isPerspectiveCamera,d=a.shadowMap.enabled,u=a.clippingPlanes;a.setRenderTarget(c),a.render(t,e);let f=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.clippingPlanes=[];let g=l.shade.uniforms,v=c.depthTexture,m=this.shade&&!h&&s>0,p=this.glow&&!h&&r>0;if(!h){g.clip.value.set(e.near,e.far);let y=Math.tan(gi.degToRad(e.fov)/2)/e.zoom;g.tanHalf.value.set(y*e.aspect,y)}if(m){let[y,b]=this.ao;g.tDepth.value=v,g.px.value.set(1/c.width,1/c.height),this._go(l.shade,y);let S=l.soften.uniforms;S.tDepth.value=v,S.tMap.value=y.texture,S.dir.value.set(1/y.width,0),this._go(l.soften,b),S.tMap.value=b.texture,S.dir.value.set(0,1/y.height),this._go(l.soften,y)}if(p){let y=this.down,b=this.up,S=l.bright.uniforms,w=l.down.uniforms,_=l.up.uniforms;S.tMap.value=c.texture,S.px.value.set(1/c.width,1/c.height),S.exposure.value=n,this._go(l.bright,y[0]);for(let E=1;E<y.length;E++)w.tMap.value=y[E-1].texture,w.px.value.set(1/y[E-1].width,1/y[E-1].height),this._go(l.down,y[E]);let M=y[3];for(let E=2;E>=0;E--)_.tMap.value=M.texture,_.tOwn.value=y[E].texture,_.px.value.set(.5/M.width,.5/M.height),this._go(l.up,b[E]),M=b[E]}let x=l.print.uniforms;x.tMap.value=c.texture,x.tDepth.value=v,x.tShade.value=this.ao[0].texture,x.tGlow.value=p?this.up[0].texture:this.black,x.px.value.set(1/c.width,1/c.height),x.spx.value.set(1/this.ao[0].width,1/this.ao[0].height),x.exposure.value=n,x.shade.value=m?s:0,x.glow.value=p?r:0,x.vig.value=h?0:o,x.sharp.value=h?0:.35+.9*Math.max(0,1-this.scale),x.seed.value=(x.seed.value+5.588238)%64,this._go(l.print,null),a.shadowMap.needsUpdate=f,a.clippingPlanes=u}dispose(){for(let t of[this.main,...this.ao,...this.down,...this.up])t.dispose();for(let t of Object.values(this.p))t.dispose()}};var c0=i=>()=>((i=i*16807%2147483647)-1)/2147483646,h0={value:0},u0=i=>{h0.value=i},ms=new bt,Go=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}quad(t,e,n,s,r,o,a=0,l=0){let c=this.p.length/3;ms.set(o);for(let h of[t,e,n,s])this.p.push(...h),this.n.push(...r),this.c.push(ms.r,ms.g,ms.b),this.k.push(a,l);return this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,n,s,r,o,a,l=0,c=!1){return this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],[0,0,1],a,l),this.quad([s,e,n],[t,e,n],[t,r,n],[s,r,n],[0,0,-1],a,l),this.quad([s,e,o],[s,e,n],[s,r,n],[s,r,o],[1,0,0],a,l),this.quad([t,e,n],[t,e,o],[t,r,o],[t,r,n],[-1,0,0],a,l),this.quad([t,r,o],[s,r,o],[s,r,n],[t,r,n],[0,1,0],a,l),c&&this.quad([t,e,n],[s,e,n],[s,e,o],[t,e,o],[0,-1,0],a,l),this}drum(t,e,n,s,r,o,a=12){for(let l=0;l<a;l++){let c=l/a*6.2832,h=(l+1)/a*6.2832,d=(f,g)=>[t+Math.cos(f)*s,g,n+Math.sin(f)*s],u=(c+h)/2;this.quad(d(h,e),d(c,e),d(c,e+r),d(h,e+r),[Math.cos(u),0,Math.sin(u)],o),this.quad([t,e+r,n],d(h,e+r),d(c,e+r),[t,e+r,n],[0,1,0],o)}return this}window(t,e,n,s,r,o,a,l){let c=(v,m,p)=>t===0?[e+v,m,o+p]:t===1?[e-v,m,o-p]:t===2?[o+p,m,e-v]:[o-p,m,e+v],h=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]][t],d=s/2,u=(v,m,p,x,y,b,S)=>this.quad(c(v,p,y),c(m,p,y),c(m,x,y),c(v,x,y),h,b,0,S);if(u(-d,d,n,n+r,.04,"#cfc8ba",0),l?(u(-d+.15,-.07,n+.15,n+r-.15,.07,"#2b363d",a),u(.07,d-.15,n+.15,n+r-.15,.07,"#303c44",a*.8)):u(-d+.15,d-.15,n+.15,n+r-.15,.08,"#2d383f",a),!l)return this;let f=c(-d-.5,n+r+.25,0),g=c(d+.5,n+r+.55,1.6);return this.box(Math.min(f[0],g[0]),f[1],Math.min(f[2],g[2]),Math.max(f[0],g[0]),g[1],Math.max(f[2],g[2]),"#d9d3c6",0,!0)}geometry(){let t=new le;return t.setAttribute("position",new Ft(this.p,3)),t.setAttribute("normal",new Ft(this.n,3)),t.setAttribute("color",new Ft(this.c,3)),t.setAttribute("aKind",new Ft(this.k,2)),t.setIndex(this.i),t}};function H1(i,t,e,n){let s="#d8d0c0",a=t/2-.05;i.box(-a,0,-.4,n-5,4.6,0,s,.6).box(n+5,0,-.4,a,4.6,0,s,.6).box(-a,0,-e,-a+.4,4.6,0,s,.6).box(a-.4,0,-e,a,4.6,0,s,.6),i.box(n-5.7,0,-.6,n-4.7,5.6,.15,"#b9ae9c").box(n+4.7,0,-.6,n+5.7,5.6,.15,"#b9ae9c"),i.box(n-4.7,.35,-.3,n+4.7,.6,-.15,"#2f3336").box(n-4.7,4.5,-.3,n+4.7,4.72,-.15,"#2f3336");for(let l=0;l<=14;l++){let c=n-4.65+l*9.3/14;i.box(c-.05,.5,-.26,c+.05,4.6,-.18,"#34383b")}i.box(n-4.6,-.05,-10,n+4.6,.08,.6,"#a59c8d")}function a0({w:i,d:t,floors:e,seed:n,near:s,tiled:r=!1,stilt:o=!1,balcony:a=1}){let l=new Go,c=c0(n),h=3+c()*1.4,d=i/2-h,u=-9.5,f=-t+4,g=10,v=o?9:1.6,m="#ffffff",p=v+e*g,x=c()<.5?-i/2+8:i/2-8,y=Math.sign(-x)||1;if(s?H1(l,i,t,x):l.box(-i/2+.1,0,-t,-i/2+.5,4.6,0,"#d8d0c0",.6).box(-i/2,0,-.4,i/2,4.6,0,"#d8d0c0",.6),o){for(let L of[-d+.5,0,d-.5])for(let P of[u-.5,(f+u)/2,f+.5])l.box(L-.5,0,P-.5,L+.5,v,P+.5,"#b8b0a3");l.box(-d,v-.6,f,d,v,u,"#c9c2b6",0,!0)}else l.box(-d-.2,0,f-.2,d+.2,v,u+.2,"#8d8478");l.box(-d,v,f,d,p,u,m,1);for(let L=1;L<=e;L++)l.box(-d-.12,v+L*g-.55,f-.12,d+.12,v+L*g,u+.12,"#efe9dd",.35);for(let L=0;L<e;L++){let P=v+L*g,I=()=>c()<.55?.6+.4*c():0,O=a&&L>0&&d>7;if(l.window(0,y*d*.48,P+3,Math.min(5.5,d*.7),4.2,u,I(),s),L===0&&!o&&(l.quad([x*.6-1.8,P,u+.05],[x*.6+1.8,P,u+.05],[x*.6+1.8,P+7,u+.05],[x*.6-1.8,P+7,u+.05],[0,0,1],"#5b3420"),s&&l.box(x*.6-3,P+7.6,u,x*.6+3,P+8,u+3.4,"#ded7ca",0,!0).box(x*.6-2.6,0,u,x*.6+2.6,v*.66,u+1.6,"#9a9083")),O){let F=y>0?-d:d*.12,W=y>0?-d*.12:d;if(l.box(F,P-.5,u,W,P,u+3.6,"#e6dfd2",.4,!0),s){l.box(F,P+3,u+3.45,W,P+3.15,u+3.6,"#3a3f43");for(let H=F+.1;H<W;H+=.62)l.box(H,P,u+3.49,H+.07,P+3,u+3.56,"#454a4e")}else l.box(F,P,u+3.4,W,P+3,u+3.6,"#efe9dd",.5);l.quad([(F+W)/2-1.6,P,u+.05],[(F+W)/2+1.6,P,u+.05],[(F+W)/2+1.6,P+7,u+.05],[(F+W)/2-1.6,P+7,u+.05],[0,0,1],"#38444b",0,I())}let z=u-f;for(let F of[2,3])for(let W of s?[.24,.55,.82]:[.3,.72]){let H=W>.8;l.window(F,u-z*W,P+(H?5:3),H?2:4,H?2:4.2,d*(F===2?1:-1),I(),s)}for(let F of[-.45,.45])l.window(1,F*d,P+3,4,4.2,f,I(),s)}if(r){let P=-d-2,I=d+2,O=f-2,z=u+2,F=Math.min(d,(u-f)/2)*.62,W=(O+z)/2,H=Math.max(0,(z-O)/2-(I-P)/2),$="#8d5038",Z=p,lt=.85,et=.52;return l.quad([P,Z,z],[I,Z,z],[0,Z+F,W+H],[0,Z+F,W+H],[0,lt,et],$).quad([I,Z,O],[P,Z,O],[0,Z+F,W-H],[0,Z+F,W-H],[0,lt,-et],$),l.quad([I,Z,z],[I,Z,O],[0,Z+F,W-H],[0,Z+F,W+H],[et,lt,0],$).quad([P,Z,O],[P,Z,z],[0,Z+F,W+H],[0,Z+F,W-H],[-et,lt,0],$),l.quad([P,Z,O],[I,Z,O],[I,Z,z],[P,Z,z],[0,-1,0],"#5d3a28"),l}let b=3,S=.4;l.box(-d,p,u-S,d,p+b,u,m,1).box(-d,p,f,d,p+b,f+S,m,1).box(-d,p,f,-d+S,p+b,u,m,1).box(d-S,p,f,d,p+b,u,m,1),l.quad([-d,p+.05,u],[d,p+.05,u],[d,p+.05,f],[-d,p+.05,f],[0,1,0],"#b7ada0");let w=y*d*.42,_=f+7;l.box(w-4,p,_-6,w+4,p+8.2,_+4,m,1).box(w-4.5,p+8.2,_-6.5,w+4.5,p+8.7,_+4.5,"#e3dccf",.3,!0);let M=["#1d1f21","#1d1f21","#d9dad6","#2b4a6b"][Math.floor(c()*4)];if(l.drum(w+1.5,p+8.7,_-2.4,1.9,4,M,s?14:8),!s)return l;l.box(-d-.05,v,f-.05,d+.05,v+3,u+.05,"#cdbfa9",.8);for(let[L,P]of[[d+.12,u-1.4],[-d-.36,f+2]])l.box(L,.4,P,L+.24,p,P+.24,"#cfcac0");for(let L=0;L<e;L++)if(c()<.7){let P=u-(u-f)*.4,I=v+L*g+6.2;l.box(d,I,P-1.4,d+1.1,I+2,P+1.4,"#e4e3de",0,!0).quad([d+1.12,I+.25,P+.9],[d+1.12,I+.25,P-.7],[d+1.12,I+1.75,P-.7],[d+1.12,I+1.75,P+.9],[1,0,0],"#6d7274")}for(let L of[-d+.5,d-.5])for(let P of[-.25,.25])l.box(L+P-.03,p+b,u-.5+P,L+P+.03,p+b+2+c(),u-.44+P,"#6b4a38");let E=p+5.6,T=(u+_+4)/2;l.box(-d+1.4,p,T-.08,-d+1.56,E+.2,T+.08,"#8b8f92").box(d-1.56,p,T-.08,d-1.4,E+.2,T+.08,"#8b8f92").box(-d+1.5,E,T-.02,d-1.5,E+.04,T+.02,"#3a3d3f");let C=["#c9c4bb","#7d8fa6","#a8695c","#d8cfae","#6f7f6a","#b9a7b4"];for(let L=-d+2.4;L<d-4;L+=2.1+c()*1.6){let P=1.4+c()*1.3,I=2+c()*2;l.quad([L,E-I,T+.25],[L+P,E-I,T-.1],[L+P,E,T],[L,E,T],[0,0,1],C[Math.floor(c()*C.length)])}return l}function V1(i,t){let e=new Go,n=i/2-4,s=-9,r=-t+5,o="#a8a297",a=1.4;e.box(-n-.3,0,r-.3,n+.3,a,s+.3,"#8b857b");for(let[u,f]of[[0,1],[1,1]]){let g=a+u*10;for(let v of[-n+.5,0,n-.5])for(let m of[s-.5,(r+s)/2,r+.5])e.box(v-.45,g,m-.45,v+.45,g+9.5,m+.45,o);f&&u===0&&e.box(-n-1,g+9.5,r-1,n+1,g+10,s+1,"#b3ada2",0,!0)}e.box(-n,a,r+1,-n+.5,a+7,s-1,"#b98a6c").box(-n+1,a,r,n-1,a+4,r+.5,"#b07f61");for(let u of[-n+.5,0,n-.5])for(let f of[s-.5,(r+s)/2,r+.5])for(let[g,v]of[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]])e.box(u+g-.04,a+19.5,f+v-.04,u+g+.04,a+22.4,f+v+.04,"#6b4a38");for(let u=0;u<12;u++){let f=-n+2+u%4*((2*n-4)/3),g=s-4-Math.floor(u/4)*7;e.box(f-.12,a,g-.12,f+.12,a+9.5,g+.12,"#8c6b45")}e.box(n-6,0,-6,n-1,3,-3.4,"#a55a3b");let l=14,c=5,h=2.7,d=[-n+5,-4.6];for(let u=0;u<l;u++){let f=u/l*6.2832,g=(u+1)/l*6.2832,v=.86+.2*Math.sin(u*2.3),m=.86+.2*Math.sin((u+1)*2.3);e.quad([d[0]+Math.cos(g)*c*m,0,d[1]+Math.sin(g)*3*m],[d[0]+Math.cos(f)*c*v,0,d[1]+Math.sin(f)*3*v],[d[0],h,d[1]],[d[0],h,d[1]],[Math.cos(f)*.45,.88,Math.sin(f)*.45],"#c4a878")}return e}var Ws=27,Vo=96;function G1(){let i=new Go;i.box(-.38,0,-.3,.38,Ws,.3,"#a9a59c").box(-.18,Ws-2,-2.6,.18,Ws-1.6,2.6,"#6f7274",0,!0).box(-.18,Ws-4.5,-1.6,.18,Ws-4.2,1.6,"#6f7274",0,!0);for(let t of[-2.4,0,2.4])i.drum(0,Ws-1.6,t,.16,.6,"#5a3b30",6);return i.box(-.1,19.5,0,.1,19.8,5,"#7c8082",0,!0).box(-.35,19.2,4.4,.35,19.55,6.4,"#8f9496"),i.quad([-.3,19.18,4.5],[.3,19.18,4.5],[.3,19.18,6.3],[-.3,19.18,6.3],[0,-1,0],"#e8e4d8",0,1.6),i}var Fr=null;function W1(){return Fr||(Fr=new xn({vertexColors:!0,roughness:.92,side:ue}),Fr.onBeforeCompile=i=>{Wo(i),Object.assign(i.uniforms,gs,{uNight:h0}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= (0.86 + 0.16 * streak) * (0.9 + 0.14 * blot) * mix(0.8, 1.0, smoothstep(0.0, 5.0, vAt.y));
        // courses of tile up a sloping roof, while they are big enough to see
        if (up > 0.6 && up < 0.97) { float t = vAt.y * 2.1, w = fwidth(t); diffuseColor.rgb *= mix(0.94, 0.8 + 0.28 * smoothstep(0.0, 0.5, fract(t)) , 1.0 - smoothstep(0.2, 0.6, w)) * (0.86 + 0.28 * sN(vAt.xz * 0.9)); }
        // a step quieter than the house you came to see
        diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1))), diffuseColor.rgb, 0.8) * 0.9; }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(1.0, 0.55, 0.22) * vGlow * uNight * 0.34;`)},Fr.customProgramCacheKey=()=>"street",Fr)}function d0(i){return i.onBeforeCompile=t=>{Wo(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vG = (modelMatrix * vec4(position, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vG;
      float gN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1,0),vec2(12.9,78.2)),dot(i+vec2(0,1),vec2(12.9,78.2)),dot(i+vec2(1,1),vec2(12.9,78.2))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
      { float a = gN(vG * 0.03) * 0.34 + gN(vG * 0.11 + 7.0) * 0.26 + gN(vG * 0.42) * 0.2 + gN(vG * 1.9) * 0.2, l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        vec3 soil = mix(vec3(0.3, 0.22, 0.15), vec3(0.42, 0.33, 0.235), gN(vG * 0.3) * 0.6 + gN(vG * 2.3) * 0.4) * (0.72 + 1.3 * l);
        diffuseColor.rgb = mix(soil, mix(diffuseColor.rgb, vec3(l) * vec3(1.12, 1.0, 0.68), 0.35), 0.88 * smoothstep(0.3, 0.62, a)); }`)},i.customProgramCacheKey=()=>"earth",i}var l0=["#f3ead8","#f1e3c4","#ead9c0","#f4efe6","#dfe6dd","#e9cdb0","#f0d9a8","#d8dfe3","#e7bfa4","#f6f2ea","#cfdccb","#e4e0d8"];function f0(i,t,e,n){let s=new Ue,r=c0(2711),[o,,a,l]=i,c=W1();s.name="street";let h=34,d=Math.max(44,Math.min(62,l)),u=t[1]-t[0],f=(o+a)/2,g=e?430:520,v=[],m=[{floors:2,seed:11},{floors:1,seed:29},{floors:3,seed:47,stilt:!0},{floors:2,seed:83,tiled:!0,balcony:0},{floors:2,seed:101},{floors:3,seed:131}].map(P=>({...P,tall:(P.stilt?9:2)+P.floors*10+10,near:[],far:[]})),p=[],x=[],y=d*2+u+3;for(let P=-3;P<=3;P++){let I=P*y;x.push([I,1,P]),x.push([I-u-1,-1,P])}let b=[a+h*3+14,o-h*4-14,a+h*10+42,o-h*11-42],S=[];for(let P=0;P<16;P++){let I=a+h*(P+.5)+(P>=3?28:0)+(P>=10?28:0),O=o-h*(P+.5)-(P>=4?28:0)-(P>=11?28:0);S.push([I,P+1],[O,-P-1])}for(let[P,I,O]of x){let z=O===0&&I===1?S:[[f,0],...S];for(let[F,W]of z){let H=P+I*d*.5,$=Math.hypot(F-f,H-l/2),Z=r(),lt=r(),et=r();if($>g)continue;let V=O===0&&I===1,st=O===0&&I===-1;if(O===-1&&I===1&&Math.abs(W)<=2){v.push([F+(et-.5)*20,P+12+lt*24,.7+.4*et]);continue}if(V&&W===-1||st&&Math.abs(W)<=2){V?v.push([F-9,P+d-8,.9]):W&&v.push([F+6,P-d+10,.8],[F-10,P-12-8*et,.6]);continue}let ht=new qt().makeRotationY(I>0?0:Math.PI).setPosition(F,-.12,-P);if(st&&W===-3){p.push([ht,"#ffffff",34]);continue}if(Z<.13&&!(V&&W===1)){lt<.6&&v.push([F+(et-.5)*16,P+I*(12+lt*30),.8+.5*et]);continue}let Rt=m[V&&W===1?0:V&&W===2?3:Math.floor(lt*m.length)];ht.multiply(new qt().makeScale((r()<.5?-1:1)*(.93+.07*r()),.94+.12*r(),.9+.1*r())),($<(e?108:140)?Rt.near:Rt.far).push([ht,l0[Math.floor(et*l0.length)],Rt.tall]),r()<.3&&v.push([F+(r()-.5)*12,P+I*(d-3.5),.75+.5*r()]),r()<.55&&v.push([F+(r()<.5?-1:1)*(h/2-3.5),P+I*(r()<.45?4:d-4),.6+.45*r()])}}let w=(P,I,O,z)=>{if(!I.length)return;let F=new Bi(P,c,I.length),W=new Float32Array(I.length*4);I.forEach(([H,$,Z],lt)=>{F.setMatrixAt(lt,H),ms.set($),W.set([ms.r,ms.g,ms.b,Z],lt*4)}),P.setAttribute("aWall",new Oi(W,4)),F.name=O,F.castShadow=z,F.receiveShadow=z,F.frustumCulled=!1,F.userData.far=!0,s.add(F)};for(let P of m){let I={w:h,d,...P};w(a0({...I,near:!0}).geometry(),P.near,"homes",!0),w(a0({...I,near:!1}).geometry(),P.far,"homes-far",!1)}w(V1(h,d).geometry(),p,"going-up",!0);let _=(P,I,O,z,F)=>{let W=new wn(I-P,z-O);W.rotateX(-Math.PI/2),W.translate((P+I)/2,F,-(O+z)/2);let H=W.attributes.position,$=W.attributes.uv;for(let lt=0;lt<H.count;lt++)$.setXY(lt,H.getX(lt),H.getZ(lt));let Z=new Qt(W,n);Z.receiveShadow=!0,Z.userData.far=!0,Z.name="road",s.add(Z)};for(let P=-3;P<=3;P++)P&&_(f-700,f+700,P*y-u-1,P*y-1,-.03);b.forEach(P=>_(P-10,P+10,-3.4*y,3.4*y,-.04));let M=t[0]-1.2,E=[],T=[];for(let[P,I,O]of[[M,f-4*Vo+40,0],[M+y,f-3.5*Vo+12,0],[M-y,f-3.5*Vo-8,0]])for(let z=0;z<8;z++){let F=I+z*Vo;if(E.push([new qt().makeRotationY(O+Math.PI).setPosition(F,0,-P),"#ffffff",0]),z<7)for(let W of[-2.4,0,2.4])for(let H=0;H<12;H++)for(let $ of[H/12,(H+1)/12])T.push(F+$*Vo,Ws-.95-2.6*4*$*(1-$),-P+W)}w(G1().geometry(),E,"poles",!0);let C=new le;C.setAttribute("position",new Ft(T,3));let L=new co(C,new Mr({color:"#26292b",transparent:!0,opacity:.4}));L.userData.far=!0,L.name="wires",s.add(L);for(let P=-5;P<=5;P++){let I=f+P*47+20;Math.abs(I-f)>44&&v.push([I,t[0]-3.5,.75+.3*r()])}return{group:s,trees:v,edge:g}}var Eu=i=>()=>((i=i*16807%2147483647)-1)/2147483646,gs={uHouse:{value:new N},uClear:{value:-1},uOut:{value:1}},Wo=i=>{i.uniforms.uOut=gs.uOut,i.fragmentShader=`uniform float uOut;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight *= uOut;
#include <opaque_fragment>`)},p0=i=>{Xs&&Xs.far.color.copy(i)},Le={top:{value:new bt("#3f78b8")},horizon:{value:new bt("#d9e4ea")},bottom:{value:new bt("#a9a58f")},sunDir:{value:new N(.4,.8,.5)},sunC:{value:new bt("#fff0d6")},cloud:{value:.55},cloudLit:{value:new bt("#ffffff")},cloudShade:{value:new bt("#93a5ba")},disc:{value:1},gain:{value:1}},Tu=()=>new on({uniforms:Le,side:an,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; uniform vec3 top, horizon, bottom, sunDir, sunC, cloudLit, cloudShade; uniform float cloud, disc, gain;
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
    }`});function X1(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=Eu(17);e.fillStyle="rgba(70,84,46,0)",e.fillRect(0,0,512,512);for(let r=0;r<30;r++){let o=n()*6.283,a=Math.sqrt(n())*150,l=512/2+Math.cos(o)*a*.7,c=512/2+Math.sin(o)*a*.7,h=o+(n()-.5)*1.6;for(let d=0;d<17;d++){let u=l+Math.cos(h)*8.5,f=c+Math.sin(h)*8.5;if(Math.hypot(u-512/2,f-512/2)>236)break;e.strokeStyle="rgb(96,84,60)",e.lineWidth=1.6,e.beginPath(),e.moveTo(l,c),e.lineTo(u,f),e.stroke();for(let g of[-1,1]){let v=19+n()*13,m=(.5+.5*Math.min(1,Math.hypot(u-512/2,f-512/2)/200))*(.72+.28*n()),p=n()<.06;e.save(),e.translate(u,f),e.rotate(h+g*(.75+n()*.5)),e.fillStyle=`rgb(${Math.round((p?250:214)*m)},${Math.round(236*m)},${Math.round((p?120:178)*m)})`,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(v*.5,-v*.26,v,0),e.quadraticCurveTo(v*.5,v*.26,0,0),e.fill(),e.restore()}l=u,c=f,h+=(n()-.5)*.5}}let s=new zi(t);return s.colorSpace=Re,s.anisotropy=4,s}function q1(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=Eu(91);t.scale(2,2);for(let s of[0,256]){t.fillStyle="#4b3e2f",t.beginPath(),t.moveTo(s+122,256),t.lineTo(s+125,150),t.lineTo(s+132,150),t.lineTo(s+136,256),t.fill();let r=[];for(let o=0;o<30;o++){let a=e()*6.283,l=Math.sqrt(e());r.push([s+128+Math.cos(a)*l*(s?62:80),(s?112:134)+Math.sin(a)*l*(s?84:66),11+e()*23])}r.sort((o,a)=>o[1]-a[1]),r.reverse();for(let[o,a,l]of r)for(let c=0;c<l*22;c++){let h=e()*6.283,d=Math.pow(e(),.42)*l*(.8+.34*e()),u=o+Math.cos(h)*d,f=a+Math.sin(h)*d*.85,g=(a-f)/l,v=Math.max(.42,.74+.34*g+.16*(e()-.5)-.12*((u-s-128)/100));t.fillStyle=`rgb(${Math.round(118*v)},${Math.round(130*v)},${Math.round(80*v)})`,t.beginPath(),t.ellipse(u,f,1.5+e()*1.3,.9+e()*.8,e()*3.1,0,7),t.fill()}}let n=new zi(i);return n.colorSpace=Re,n.anisotropy=4,n}var Xs=null;function Y1(){if(Xs)return Xs;let i=n=>{let s=new xn({side:ue,roughness:.62,...n});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse += diffuseColor.rgb * (iblIrradiance * vec3(0.07, 0.09, 0.025) + 0.002);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 #ifdef DOUBLE_SIDED
 normal *= faceDirection; 
 #endif`)},s},t=i({map:X1(),alphaTest:.3,color:"#ffffff",roughness:.78}),e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n),Wo(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aOut; varying float vDeep;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal = normalize(normalMatrix * aOut.xyz); vDeep = aOut.w;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vDeep;`).replace(/#include <normal_fragment_begin>[\s\S]*?#endif/,"float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb *= vDeep;`)},t.customProgramCacheKey=()=>"crown",Xs={crown:t,far:new gn({map:q1(),alphaTest:.45,side:ue}),leaf:i({vertexColors:!0}),bark:new xn({vertexColors:!0,roughness:.95}),blade:i({color:"#ffffff",roughness:.9})},Xs.far.onBeforeCompile=n=>{Wo(n),Object.assign(n.uniforms,gs),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uHouse; uniform float uClear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 vec3 ip = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec2 to = uHouse.xz - cameraPosition.xz; float d = max(length(to), 0.001); float along = dot(ip.xz - cameraPosition.xz, to / d); transformed *= uClear < 0.0 ? 1.0 : smoothstep(d + uClear - 14.0, d + uClear, along);
#endif`)},Xs}var $1=()=>new wn(1,1);function wu(i,t,e,n,s,r,o){let a=[],l=new bt,c=(u,f,g,v,m)=>{let p=[u[0]+f[0]*g,u[1]+f[1]*g,u[2]+f[2]*g];if(i.add("bark",["#6d5a44","#7a664d","#5f4d3a"][m%3],xe(u,p,v,v*.66,m?6:9)),m>=3){for(let S=0;S<9;S++){let w=r()*6.28,_=r()*1.2-.35,M=s*(.06+.22*r());a.push([p[0]+Math.cos(w)*M,p[1]+_*M+.2,p[2]+Math.sin(w)*M,s*(.2+.13*r()),l.set(o).offsetHSL((r()-.5)*.035,0,(r()-.5)*.07).clone()])}return}let x=m===0?4:3,y=r()*6.28;for(let b=0;b<x;b++){let S=y+b/x*6.283+(r()-.5)*.7,w=.5+.35*r(),_=[f[0]*.5+Math.cos(S)*w,f[1]*.62+.35+.2*r(),f[2]*.5+Math.sin(S)*w],M=Math.hypot(..._);c(p,_.map(E=>E/M),g*(.6+.16*r()),v*.6,m+1)}};c([t,0,e],[(r()-.5)*.18,1,(r()-.5)*.18],n*.34,.032*n,0);let h=[0,0,0];for(let u of a)for(let f=0;f<3;f++)h[f]+=u[f]/a.length;let d=.1;for(let u of a)d=Math.max(d,Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2]));for(let u of a){let f=[u[0]-h[0],u[1]-h[1]+d*.25,u[2]-h[2]],g=Math.hypot(...f)||1,v=Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])/d;u.push([f[0]/g,f[1]/g,f[2]/g,.42+.58*Math.min(1,v*.75+.35*(u[1]-h[1])/d+.18)])}return a}function Z1(i,t,e,n,s){let r=(s()-.5)*.22,o=s()*6.28,a=[t,0,e];for(let l=0;l<9;l++){let c=(l+1)/9,h=[t+Math.cos(o)*r*n*c*c,n*c,e+Math.sin(o)*r*n*c*c];i.add("bark",l%2?"#8a7760":"#7b6852",xe(a,h,.42-.2*(l/9),.4-.2*c,9)),a=h}for(let l=0;l<17;l++){let c=l*2.4+s(),h=.75-l/17*1.15,d=6.2+s()*1.6,u=["#56683a","#66743f","#485a32"][l%3],f=x=>{let y=d*x,b=h*y-.115*y*y*(.8+.4*(l/17));return[a[0]+Math.cos(c)*y*.92,a[1]+b,a[2]+Math.sin(c)*y*.92]},g={pos:[],nor:[],uv:[],idx:[]},v=20,m=-Math.sin(c),p=Math.cos(c);for(let x=1;x<v;x++)for(let y of[-1,1]){let b=x/v,S=f(b),w=f(Math.min(1,b+.045)),_=1.5*Math.sin(Math.PI*(.16+.8*b))+.2,M=g.pos.length/3,E=Math.cos(c)*_*.42,T=Math.sin(c)*_*.42;g.pos.push(...S,...w,S[0]+y*m*_+E,S[1]-.42*_,S[2]+y*p*_+T);for(let C=0;C<3;C++)g.nor.push(y*m*.35,.9,y*p*.35),g.uv.push(0,0);g.idx.push(M,M+1,M+2)}i.add("leaf",u,g)}for(let l=0;l<6;l++)i.add("bark","#7d8a3c",zt([[0,-.42],[.26,-.25],[.3,0],[0,.3]],10),a[0]+Math.cos(l)*.42,a[1]-.35,a[2]+Math.sin(l)*.42)}function m0(i,t,e){let n=new Ue,s=Y1(),r=Eu(4711),o=new yi;n.name="garden";let a=i.site.boxes.find(S=>S[6]==="grass"),l=i.footprint.width,c=i.footprint.depth,h=[];for(let S of i.site.boxes){if(S[6]!=="road"&&!(S[6]==="paver"&&S[3]-S[0]>l&&S[5]<0))continue;let w=900,_=S[5]-S[2];for(let[M,E]of[[S[0]-w,S[0]],[S[3],S[3]+w]]){let T=new wn(w,_);T.rotateX(-Math.PI/2),T.translate((M+E)/2,S[4]-.002,-(S[2]+S[5])/2);let C=T.attributes.position,L=T.attributes.uv;for(let I=0;I<C.count;I++)L.setXY(I,C.getX(I),C.getZ(I));let P=new Qt(T,e[S[6]]);P.receiveShadow=!0,P.userData.far=!0,P.name="road",n.add(P)}}if(a){let[S,,w,_,,M]=a,E=i.site.boxes.filter(et=>et[6]==="paver"||et[6]==="plinth"),T=(et,V,st=.35)=>et>-1-st&&et<l+1+st&&V>-1-st&&V<c+1+st&&et>-.4-st&&et<l+.4+st&&V>-.4-st&&V<c+.4+st||E.some(ht=>et>ht[0]-st&&et<ht[3]+st&&V>ht[2]-st&&V<ht[5]+st);for(let et of i.site.shapes.filter(V=>V.m==="trunk"))h.push(...wu(o,et.x,-et.z,11+r()*3,8,r,"#8fa067"));let C=t?2.5:1.9,L=[];for(let et=S+1.3;et<_-1;et+=C)L.push([et,w+1.25],[et,M-1.25]);for(let et=w+3;et<M-2;et+=C)L.push([S+1.2,et],[_-1.2,et]);if(w<-5)for(let et=.8;et<l;et+=C)L.push([et,-1.15]);for(let[et,V]of L){if(T(et,V,.55)||r()<.12)continue;let st=r()<.55;o.at(et+(r()-.5)*.7,0,-V-(r()-.5)*.4,r()*360),ac(o,st?2.6+r():1.3+r()*.5,st?1.5:.8,st?10:8,Math.floor(r()*90),0)}o.at(0,0,0);let P=[],I=t?2600:6500,O=0;for(;P.length<I&&O++<I*6;){let et=S+.6+r()*(_-S-1.2),V=w+.6+r()*(M-w-1.2);T(et,V,.12)||P.push([et,V])}let z={pos:[],nor:[],uv:[],idx:[]};for(let et=0;et<6;et++){let V=et*1.05+.3,st=z.pos.length/3,ht=.09+.05*(et%3),Rt=Math.cos(V*2.1)*.07,ut=Math.sin(V*1.7)*.07,Wt=.17+.05*(et%2);z.pos.push(Rt-Math.sin(V)*.014,0,ut+Math.cos(V)*.014,Rt+Math.sin(V)*.014,0,ut-Math.cos(V)*.014,Rt+Math.cos(V)*ht,Wt,ut+Math.sin(V)*ht);for(let Ee=0;Ee<3;Ee++)z.nor.push(0,1,0);z.uv.push(0,0,0,0,0,1),z.idx.push(st,st+1,st+2)}let F=new le;F.setAttribute("position",new Ft(z.pos,3)),F.setAttribute("normal",new Ft(z.nor,3)),F.setIndex(z.idx);let W=new Bi(F,s.blade,P.length),H=new qt,$=new ve,Z=new N(0,1,0),lt=new bt;P.forEach(([et,V],st)=>{let ht=.8+r()*.7;W.setMatrixAt(st,H.compose(new N(et,0,-V),$.setFromAxisAngle(Z,r()*6.28),new N(ht,ht,ht))),W.setColorAt(st,lt.set("#6d7f45").offsetHSL((r()-.5)*.05,0,(r()-.5)*.12))}),W.receiveShadow=!0,W.name="blades",n.add(W),Z1(o,_+6,-(M+9),23+r()*3,r),h.push(...wu(o,S-20,-(M-7),17,13,r,"#7d8f58"))}let d=i.site.boxes.find(S=>S[6]==="paver"&&S[5]<=.01&&S[5]>-.5&&S[3]-S[0]<12),u=i.heights.plinth+i.floors.length*i.heights.floor+6;for(let S=h.length-1;S>=0;S--){let[w,_,M,E]=h[S],T=E*.8+.6;w>-T&&w<l+T&&-M>-T&&-M<c+T&&_<u&&h.splice(S,1)}if(d)for(let S=h.length-1;S>=0;S--){let w=h[S];w[0]>d[0]-w[3]&&w[0]<d[3]+w[3]&&w[2]>-1&&w[1]-w[3]<11&&h.splice(S,1)}let f=i.site.boxes.find(S=>S[6]==="road"),g=a?[a[0],a[2],a[3],a[5]]:[-6,-10,l+6,c+6],v=f0(g,f?[f[2],f[5]]:[g[1]-17,g[1]-1],t,e.road);for(let S of[...v.group.children])n.add(S);let m=(g[0]+g[2])/2,p=-g[3]/2,x=v.trees.filter(([S,w])=>w>14&&Math.hypot(S-m,-w-p)<125&&(S<g[0]-6||S>g[2]+2||w>g[3]+3)).sort((S,w)=>Math.hypot(S[0]-m,-S[1]-p)-Math.hypot(w[0]-m,-w[1]-p)).slice(0,t?5:8),y=v.trees.filter(S=>!x.includes(S)).map(([S,w,_])=>[S,-w,21*_,r()*6.28]);x.forEach(([S,w,_],M)=>h.push(...wu(o,S,-w,15*_+2,10*_+2,r,["#84955c","#73854f","#8c9a62"][M%3])));let b=t?150:240;for(let S=0;S<b;S++){let w=S*2.39996,_=v.edge+40+r()*260;y.push([m+Math.cos(w)*_,p+Math.sin(w)*_,24+r()*14,w])}for(let S of[0,1]){let w=y.filter((I,O)=>O%2===S),_=new wn(1,1);_.translate(0,.47,0);let M=_.attributes.uv;for(let I=0;I<4;I++)M.setX(I,M.getX(I)*.5+S*.5);let E=new Bi(_,s.far,w.length),T=new qt,C=new ve,L=new en,P=new bt;w.forEach(([I,O,z,F],W)=>{C.setFromEuler(L.set(0,-F-Math.PI/2+(r()-.5)*.5,0)),E.setMatrixAt(W,T.compose(new N(I,-.3,O),C,new N(z*(r()<.5?1:-1),z*(.7+.5*r()),z))),E.setColorAt(W,P.setRGB(.92+.16*r(),.95,.84).multiplyScalar(.8+.45*r()))}),E.name="belt",E.userData.far=!0,n.add(E)}for(let{slot:S,geometry:w}of o.meshes(!1)){let _=new Qt(w,S==="leaf"?s.leaf:s.bark);_.castShadow=!0,_.receiveShadow=!0,_.name=`garden-${S}`,n.add(_)}if(h.length){let S=new Bi($1(),s.crown,h.length),w=new qt,_=new ve,M=new en;h.forEach(([E,T,C,L,P],I)=>{_.setFromEuler(M.set((r()-.5)*2.2,r()*6.28,(r()-.5)*1.4)),S.setMatrixAt(I,w.compose(new N(E,T,C),_,new N(L*1.5,L*1.5,L*1.5))),S.setColorAt(I,P)}),S.castShadow=S.receiveShadow=!0,S.name="crowns",S.geometry.setAttribute("aOut",new Oi(new Float32Array(h.flatMap(E=>E[5])),4)),n.add(S)}return n}var ot=i=>document.getElementById(i),Un=i=>{var t;try{(t=window.BricksBridge)==null||t.postMessage(JSON.stringify(i))}catch{}},R0,zu=(R0=window.matchMedia)==null?void 0:R0.call(window,"(prefers-reduced-motion: reduce)").matches,P0=/[?&]shared(&|=|$)/.test(location.search);P0&&document.body.classList.add("shared");var ku=!window.BricksBridge;ku&&document.body.classList.add("browser");var li=new Set,Xo={out:i=>1-Math.pow(1-i,3),inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,back:i=>1+(1.45+1)*Math.pow(i-1,3)+1.45*Math.pow(i-1,2)};function wi(i,t,{e=Xo.inOut,delay:n=0,done:s,cast:r=!1}={}){let o={t:-n,dur:zu?.001:i,fn:t,e,done:s,cast:r};return li.add(o),o}function J1(i){var t;for(let e of[...li]){if(e.t+=i,e.t<0)continue;e.cast&&(Tt.shadowMap.needsUpdate=!0);let n=Math.min(1,e.t/e.dur);e.fn(e.e(n)),n>=1&&(li.delete(e),(t=e.done)==null||t.call(e))}}var hn=(i,t,e)=>i+(t-i)*e,Fn=ot("stage"),Tt=new Zl({antialias:!1,powerPreference:"high-performance"}),_s=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||Math.min(screen.width,screen.height)<600,Hu=window.devicePixelRatio||1,bc=Math.min(Hu,2),Sc=[{scale:1},{scale:.86},{scale:.74},{scale:.64,shade:!1},{scale:.52,shade:!1,glow:!1}],xs=new dc(Sc.length,_s?1:0);Tt.setPixelRatio(bc);Tt.info.autoReset=!1;Tt.shadowMap.enabled=!0;Tt.shadowMap.autoUpdate=!1;Tt.shadowMap.type=Is;Yt.tonemapping_pars_fragment=Yt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = clamp(AgXToneMapping(color), 0.0, 1.0);
  c = pow(c, vec3(1.32)) * 1.16;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return clamp(mix(vec3(l), c, 1.2), 0.0, 1.0);
}`);Tt.toneMapping=Eo;Tt.toneMappingExposure=1;Tt.outputColorSpace=Re;Fn.appendChild(Tt.domElement);var ye=new fi,Dt=new bn(40,1,.3,4e3),me=new Kl(Dt,Tt.domElement);me.enableDamping=!0;me.dampingFactor=.08;me.minPolarAngle=.12;me.maxPolarAngle=1.42;me.enablePan=!0;me.screenSpacePanning=!0;var Wi=new ki(-10,10,10,-10,.5,2e3),ie={center:new N,up:new N(0,0,-1),scale:.05,fit:.05,floor:0,groups:new Map},g0=4,x0=new Mn(new N(0,-1,0),0),Xr=Dt,Pe=null;if(!/[?&]plain(&|$)/.test(location.search))try{Pe=new _c(Tt,{phone:_s})}catch{Pe=null}function Hr(){if(!Pe)return;let i=Sc[xs.level];Pe.shade=i.shade!==!1&&!/[?&]noao(&|$)/.test(location.search),Pe.glow=i.glow!==!1,Pe.size(Fn.clientWidth*Tt.getPixelRatio(),Fn.clientHeight*Tt.getPixelRatio(),i.scale)}function Vr(i=Xr){Tt.info.reset();let t=Tt.shadowMap.needsUpdate&&Ei;if(t&&Js(null),Pe)try{let e=Lt==="walk";Pe.render(ye,i,{exposure:Tt.toneMappingExposure,shade:e?.75:.6,glow:e?.055:.035,vig:e?.2:.06})}catch{Pe=null,Tt.setRenderTarget(null)}Pe||Tt.render(ye,i),t&&Js(Ei)}Le.gain.value=1.9;var Vu=new Qt(new ss(1500,48,24),Tu());Vu.renderOrder=-1;ye.add(Vu);ye.fog=new lo("#EDE6DA",260,900);var Ti=new Qt(new po(1,64),new xn({color:"#8f9c63",roughness:1}));Ti.rotation.x=-Math.PI/2;Ti.position.y=-.2;Ti.receiveShadow=!0;ye.add(Ti);var Ys={day:null,dusk:null};function _0(i){let t=new Bs(Tt),e=new fi,n=new ss(40,32,16),s={};for(let c of["top","horizon","bottom","cloudLit","cloudShade"])s[c]=Le[c].value.clone(),Le[c].value.set(i[c]);let r=Le.disc.value;Le.disc.value=.25;let o=Le.gain.value;Le.gain.value=1;let a=new Qt(n,Tu());e.add(a);let l=t.fromScene(e,.01,1,100);for(let c in s)Le[c].value.copy(s[c]);return Le.disc.value=r,Le.gain.value=o,n.dispose(),a.material.dispose(),t.dispose(),l.texture}var Ne=new yo("#FFF4E2",3.2);Ne.castShadow=!0;Ne.shadow.mapSize.set(_s?2048:4096,_s?2048:4096);Ne.shadow.bias=-8e-5;Ne.shadow.normalBias=.05;Ne.shadow.radius=2;ye.add(Ne,Ne.target);var $e=vp(Tt,{quick:_s}),I0=Ti.material,Jo=$e.grass.clone();I0.color.set("#c3bda6");Jo.color.set("#b9b493");Jo.normalScale.setScalar(.35);d0(Jo);Ti.material=Jo;var oi=new Qt(new _o(.42,.56,48),new gn({color:"#ffd48a",transparent:!0,opacity:.85,depthWrite:!1,side:ue}));oi.rotation.x=-Math.PI/2;oi.renderOrder=10;oi.visible=!1;ye.add(oi);var qi=[],nt=new xc(Dt,Tt.domElement,ot("stick"),()=>qi),yt=null,gt=null,Lt="outside",Ve=-1,$s=!1,He=!1,ci=!1,wc=new Map,j1=3/9.5;function Gu(){let i=Fn.clientWidth,t=Fn.clientHeight;Tt.setSize(i,t,!1),Dt.aspect=i/t,Lt==="walk"&&nt.active&&(Dt.fov=Du()),Dt.updateProjectionMatrix(),Lt==="plan"&&yt&&k0(!0),Hr(),vs()}window.addEventListener("resize",Gu);function Q1(i,t={}){var e;try{if(!i||!Array.isArray(i.floors)||!i.floors.length)throw new Error("no floors");let n=!!(t.keep&&gt&&yt);qr(),Wu(),Ei=null,Mc="",gt&&(ye.remove(gt.root),v0(gt.root));for(let d of ie.groups.values())ye.remove(d),v0(d);ie.groups.clear(),yt=i,Op(yt);let s=Ep(yt),r=new ic(yt);gt=Vp(yt,$e,{place:s.place,points:r}),gt.points=r,gt.garden=m0(yt,_s,$e),gt.site.add(gt.garden),ye.add(gt.root),qi=[...gt.floors],yt.roof.walk&&qi.push({F:{index:yt.floors.length,label:"Terrace",base:yt.roof.base,walk:yt.roof.walk,rooms:yt.roof.rooms,stairRoom:yt.roof.stairRoom,stair:null},group:gt.roof}),iM(),K1(s,r),aM(),ot("name").textContent=t.title||yt.name||"Your house",ot("sub").textContent=`${yt.floors.length===1?"1 floor":`${yt.floors.length} floors`} \xB7 ${Math.round(yt.footprint.width)}' \xD7 ${Math.round(yt.footprint.depth)}'`;let o=Yu(),a=t.palette||localStorage.getItem(`bricks3d.palette.${((e=yt.elevation)==null?void 0:e.id)||""}`),l=En.find(d=>d.id===a);$u(l?l.id:o?"style":En[0].id,!1),W0(),_M(),Gu(),Tt.shadowMap.needsUpdate=!0,Rc=performance.now()+2500,ot("restyle").hidden=!0,clearTimeout(Uu);let c=!1,h=()=>{c||yt!==i||(c=!0,Rc=performance.now()+1500,vs(3e3),n?(ot("loading").classList.add("gone"),Fu(!1),Zn(Lt==="walk"?"outside":Lt,{fly:!1}),yt.elevation&&Ze(`${yt.elevation.name}${yt.elevation.note?" \u2014 "+yt.elevation.note:""}`),setTimeout(()=>Un({type:"settled"}),900)):sM())};if(n)h();else{let d=null;try{Tt.setRenderTarget(Pe?Pe.main:null),d=Tt.compileAsync(ye,Dt)}catch{}Tt.setRenderTarget(null),d?(d.then(h,h),setTimeout(h,5e3)):h()}return Un({type:"ready",floors:yt.floors.length}),{ok:!0}}catch(n){return Un({type:"error",error:String(n&&n.message||n)}),{ok:!1,error:String(n&&n.message||n)}}}var qo=0;function K1(i,t){qo=0,Cu();let e=r=>{let o=new bt(r);return[o.r,o.g,o.b].map(a=>a*Math.PI*De.env)},n=Ne.position.clone().sub(Ne.target.position).normalize(),s=new bt(De.sunC);ze.uniforms.uSkyE.value=.72*Math.PI*De.env*.62,Tp(i,t,{tris:new Float32Array(0),lamps:Bp(yt),rooms:Rp(yt),open:5,sun:{dir:[n.x,n.y,n.z],e:De.sun,colour:[s.r,s.g,s.b]},sky:{top:e(De.top),horizon:e(De.horizon),ground:e(De.bottom)},passes:5,rays:_s?69:111},()=>{Cu(),qo||wi(.9,r=>{qo=r})})}var Xi=new Map,Zs=null,Yn=null,Au=null,ri=null;function Cu(){for(let i of Xi.values())i.rt.dispose();Xi.clear(),Zs=Yn=null,ze.uniforms.uProbe.value=0;for(let i of Oo)i.envMap=null}function tM(i,t,e){let n=i.F.rooms[t],s=`${i.F.index}:${t}:${He}`,r=ze.uniforms;if(Zs===s){r.uProbe.value=Math.min(1,r.uProbe.value+e*3);return}let o=Xi.get(s);if(o){if(r.uProbe.value-=e*7,Zs&&r.uProbe.value>0)return;r.uProbe.value=0,Zs=s,Yn=null,Xi.delete(s),Xi.set(s,o);for(let l of Oo)l.envMap=o.rt.texture,l.envMapIntensity=1;r.uRoomE.value=o.E,r.pAt.value.copy(o.at),r.pMin.value.set(n.x+.37,i.F.base,-(n.z+n.d)+.37),r.pMax.value.set(n.x+n.w-.37,i.F.base+9.5,-n.z-.37);return}if(ri||(ri=new ls(.2,2e3,new Os(256,{type:cn}))),(!Yn||Yn.key!==s)&&(Yn={key:s,side:0,rooms:L0(i.F,n.x+n.w/2,n.z+n.d/2)},ri.position.set(n.x+n.w/2,i.F.base+4.6,-(n.z+n.d/2)),ri.coordinateSystem!==Tt.coordinateSystem&&(ri.coordinateSystem=Tt.coordinateSystem,ri.updateCoordinateSystem()),ri.updateMatrixWorld(!0)),Yn.side<6){let l=r.uProbe.value,c=oi.visible;r.uProbe.value=0,oi.visible=!1,Js(Yn.rooms),Tt.setRenderTarget(ri.renderTarget,Yn.side++),Tt.render(ye,ri.children[Yn.side-1]),Tt.setRenderTarget(null),r.uProbe.value=l,oi.visible=c,Js(Ei);return}Au||(Au=new Bs(Tt));let a=gt.points.meter(gt.points.room(i.F,t));if(Xi.set(s,{rt:Au.fromCubemap(ri.renderTarget.texture),at:ri.position.clone(),E:a?a[0]*Ec(r.uDay.value)+a[1]*Ec(r.uLamp.value):1}),Xi.size>5){for(let[l,c]of Xi)if(l!==Zs&&l!==s){c.rt.dispose(),Xi.delete(l);break}}}var Ei=null,Mc="";function L0(i,t,e){let n=new Map,s=bu(i,t,e),r=i.rooms.findIndex(o=>o.type==="stairs");if(n.set(i.index,s),r>=0&&s.has(r)||nt.onStair||nt.guiding||i.index>=yt.floors.length)for(let o of[i.index-1,i.index+1]){let a=gt.floors[o]&&gt.floors[o].F,l=a&&a.rooms.find(c=>c.type==="stairs");l&&n.set(o,bu(a,l.x+l.w/2,l.z+l.d/2))}return n}var eM=new Set(["rug","metal","matt","gloss"]);function Js(i){let t=Lt==="walk"||Lt==="outside";for(let e of gt.floors){let n=i&&i.get(e.F.index),s=e.F.items&&gt.points;for(let r of e.furniture.children){let o=r.userData;s?i?r.visible=o.room!=null&&!!n&&n.has(o.room):r.visible=o.fan?t:o.room==null&&(t||!o.hang)&&!(Lt==="outside"&&eM.has(r.name)):r.visible=!i||!!n}e.interior.visible=!i||!!n,e.ceil&&(e.ceil.visible=t&&(!i||!!n))}}function D0(){if(Lt==="walk"&&nt.active&&nt.floor){let i=Dt.position,t=nt.floor.F,e=`${t.index}:${Math.floor(i.x*2)}:${Math.floor(i.z*2)}:${nt.onStair||nt.guiding?1:0}`;if(e===Mc)return;Mc=e,Ei=L0(t,i.x,-i.z),Js(Ei)}else Ei&&(Ei=null,Mc="",Js(null))}var bi=1,Ec=i=>.2126*i.r+.7152*i.g+.0722*i.b;function nM(i){let t=ze.uniforms,e=Lt==="walk"&&nt.active,n=Lt==="plan"?0:Lt==="dollhouse"?.45:1;t.uBaked.value+=(qo*n-t.uBaked.value)*Math.min(1,i*5);let s=yt.camera.radius,r=Math.hypot(Dt.position.x-yt.footprint.width/2,Dt.position.z+yt.footprint.depth/2);ye.fog.near=Lt==="plan"?1e6:r+s*.9,ye.fog.far=Lt==="plan"?2e6:r+s*10.5,ye.fog.color.copy(Le.horizon.value).multiplyScalar(Le.gain.value*.96),gs.uHouse.value.set(yt.footprint.width/2,0,-yt.footprint.depth/2),gs.uClear.value=Lt==="walk"&&nt.active?-1:s*.45;let o=(He?Gr.exp:De.exp)*(Lt==="dollhouse"?1.2:1);if(Lt==="walk"&&qo){let a=Dt.position,l=gt.floors.find(d=>a.y>d.F.base&&a.y<d.F.base+9.6),c=l?l.F.rooms.findIndex(d=>a.x>d.x&&a.x<d.x+d.w&&-a.z>d.z&&-a.z<d.z+d.d):-1;!e&&c<0&&l===gt.floors[0]&&(o*=1+1.4*Math.max(0,Math.min(1,(7-a.z)/6)));let h=c>=0?gt.points.meter(gt.points.room(l.F,c)):null;h&&e&&!li.size&&!nt.guiding&&!gt.points.job&&tM(l,c,i),h&&(o=Math.max(o*.9,Math.min(o*7,xM/Math.max(.05,h[0]*Ec(t.uDay.value)+h[1]*Ec(t.uLamp.value)))))}if(!e&&(Zs||Yn)){Zs=Yn=null,t.uProbe.value=0;for(let a of Oo)a.envMap=null}bi+=(o-bi)*Math.min(1,i*(o<bi?2.6:1.7)),Tt.toneMappingExposure=bi,gs.uOut.value=Math.min(1,Math.pow((He?Gr.exp:De.exp)/bi,.7))}function v0(i){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function iM(){let i=yt.footprint.width,t=yt.footprint.depth,e=Math.max(i,t)*1.4+20,n=yt.camera.radius;{let r=n*12,o=Ti.geometry,a=o.attributes.uv,l=o.attributes.position;Ti.scale.setScalar(r);for(let c=0;c<l.count;c++)a.setXY(c,l.getX(c)*r*.6,l.getY(c)*r*.6);a.needsUpdate=!0}Ti.position.set(i/2,-.2,-t/2),ye.fog.near=n*1.8,ye.fog.far=n*9,Ne.position.set(i/2-e*1.55,e*2.5*(He?Gr.sunH:De.sunH),-t/2+e*2.15),Le.sunDir.value.copy(Ne.position).sub(new N(i/2,0,-t/2)).normalize(),Ne.target.position.set(i/2,0,-t/2);let s=Ne.shadow.camera;s.left=s.bottom=-e,s.right=s.top=e,s.near=e*.8,s.far=e*7,s.updateProjectionMatrix()}function N0(i,{lift:t=0,open:e=!1}={}){let n=yt.footprint.width,s=yt.footprint.depth,r=yt.heights.plinth+yt.floors.length*yt.heights.floor+(e?-5:3)+t,o=[];for(let b of[-1,n+1])for(let S of[0,r])for(let w of[1,-s-1])o.push(new N(b,S,w));let a=Math.max(1,Fn.clientHeight),l=document.body.classList.contains("mini"),c=1-2*(l?28:112)/a,h=-1+2*(l?28:96)/a,d=l?-.94:-.9,u=Math.max(1,Fn.clientWidth),f=l?.94:yt.floors.length>1?1-152/u:.9,g=Dt.clone();g.fov=40,g.aspect=Dt.aspect,g.updateProjectionMatrix();let v=i.clone().normalize(),m=new N(n/2,r*.42,-s/2),p=b=>{g.position.copy(m).addScaledVector(v,b),g.lookAt(m),g.updateMatrixWorld();let S=1/0,w=-1/0,_=1/0,M=-1/0;for(let E of o){let T=E.clone().project(g);S=Math.min(S,T.x),w=Math.max(w,T.x),_=Math.min(_,T.y),M=Math.max(M,T.y)}return{x0:S,x1:w,y0:_,y1:M}},x=b=>b.x0>=d&&b.x1<=f&&b.y0>=h&&b.y1<=c,y=10;for(let b=0;b<2;b++){let S=5,w=3e3;for(let I=0;I<40;I++){let O=(S+w)/2;x(p(O))?w=O:S=O}y=w;let _=p(y),M=(_.x0+_.x1)/2-(d+f)/2,E=(_.y0+_.y1)/2-(c+h)/2,T=new N().setFromMatrixColumn(g.matrixWorld,0),C=new N().setFromMatrixColumn(g.matrixWorld,1),L=Math.tan(gi.degToRad(g.fov)/2)*y,P=L*g.aspect;m=m.clone().addScaledVector(T,M*P).addScaledVector(C,E*L)}return{pos:m.clone().addScaledVector(v,y),target:m}}var U0=()=>N0(new N(.42,.36,.86)),ai=null;function qr(){if(!ai)return;let i=ai;ai=null,li.delete(i.tw),i.undo&&i.undo()}function Pu(i,t,{e,done:n,undo:s}={}){qr();let r=()=>{ai=null,n&&n()},o=ai={tw:wi(i,t,{e,done:r}),undo:s,skip:()=>{ai===o&&(li.delete(o.tw),t(1),r())}}}function Iu(i,t,e=1.1,n){let s=Dt.position.clone(),r=me.target.clone(),o=Dt.fov;Pu(e,a=>{Dt.position.lerpVectors(s,i,a),me.target.lerpVectors(r,t,a),Dt.lookAt(me.target),Dt.fov!==40&&(Dt.fov=hn(o,40,a),Dt.updateProjectionMatrix())},{done:n})}me.addEventListener("start",()=>{!ci&&Lt!=="walk"&&qr()});var Yo=new Map;function y0(i,t,e){let n=Yo.get(i),s=i.position.y;n&&li.delete(n),i.visible=!0,Yo.set(i,wi(.7,r=>{i.position.y=hn(s,t,r)},{cast:!0,done:()=>{Yo.delete(i),e&&e()}}))}function Wu(){for(let i of Yo.values())li.delete(i);Yo.clear()}function sM(){ci=!0;let i=yt.heights.floor;for(let s of gt.floors)s.group.position.y=60+s.F.index*14;gt.roof.position.y=90,gt.site.children[0].scale.set(1,1,1);let t=U0(),e=t.pos.clone().sub(t.target).multiplyScalar(1.9).add(t.target);e.y+=yt.camera.radius*.6,Dt.position.copy(e),me.target.copy(t.target),me.enabled=!1,Fu(!0),setTimeout(()=>ot("loading").classList.add("gone"),150);let n=.35;gt.floors.forEach((s,r)=>{let o=s.group.position.y;wi(.75,a=>{s.group.position.y=hn(o,0,a)},{cast:!0,e:Xo.back,delay:n+r*.32}),s.furniture.scale.set(1,.001,1),wi(.45,a=>s.furniture.scale.set(1,Math.max(.001,a),1),{cast:!0,e:Xo.back,delay:n+r*.32+.6})}),n+=gt.floors.length*.32+.25,wi(.8,s=>{gt.roof.position.y=hn(90,0,s)},{cast:!0,e:Xo.back,delay:n}),Iu(t.pos,t.target,2.6+gt.floors.length*.3),wi(.001,()=>{},{delay:n+.9,done:()=>{ci=!1,me.enabled=!0,Fu(!1),Zn("outside",{fly:!1}),Ze(yt.floors.length>1?"Tap Dollhouse to see inside every floor":"Tap Dollhouse to see inside"),Un({type:"settled"})}})}var rM=["outside","dollhouse","plan","walk"];function F0(i){let t=document.querySelector(".modes");t.style.setProperty("--at",String(Math.max(0,rM.indexOf(i))));for(let e of t.querySelectorAll("button"))e.classList.toggle("on",e.dataset.mode===i),e.setAttribute("aria-selected",String(e.dataset.mode===i));document.body.dataset.mode=i,js()}function Zn(i,{fly:t=!0}={}){let e=Lt;if(!(i==="walk"&&e==="walk"&&(nt.active||ai))){if(qr(),vs(1500),Lt=i,F0(i),ot("palettes").hidden=!0,ot("styles").hidden=!0,H0(i==="dollhouse"),e==="plan"&&i!=="plan"&&qu(),i==="walk")return jo();if(dM(i==="plan"||!t),D0(),O0(),i==="plan")return z0();if(me.enabled=!0,Xu(),t){let n=U0();if(i==="dollhouse"){let s=Ve>=0?gt.floors[Ve].F:null,r=N0(new N(.42,.95,.86),{lift:s?0:(gt.floors.length-1)*12,open:!0});if(s){let o=s.base+2-r.target.y;r.target.y+=o,r.pos.y+=o}Iu(r.pos,r.target)}else Iu(n.pos,n.target)}}}function O0(){let i=Lt==="walk"||Lt==="outside";Js(Ei),Ti.material=i?Jo:I0;for(let t of gt.garden.children)t.userData.far&&(t.visible=i)}function Xu(){let i=gt.floors.length,t=Lt==="dollhouse"&&i>1&&($s||Ve<0)?12:$s&&Lt==="outside"?9:0;gt.floors.forEach((n,s)=>{let r=Ve>=0&&s>Ve&&Lt!=="walk";y0(n.group,r?70+s*10:s*t,()=>{n.group.visible=!r})});let e=Lt==="dollhouse"||Ve>=0;y0(gt.roof,e?80:i*t,()=>{gt.roof.visible=!e}),ot("explode").classList.toggle("on",$s),ot("explode").querySelector("span").textContent=$s?"Floors together":"Lift floors"}var oM=(i,t)=>t===0?"G":String(t);function aM(){let i=ot("floors");if(i.innerHTML="",yt.floors.length<2){i.hidden=!0;return}i.hidden=Lt==="walk";let t=document.createElement("span");t.className="lift-slider";let e=document.createElement("span");e.className="lift-name",i.append(t,e);let n=(s,r,o)=>{let a=document.createElement("button");a.innerHTML=s,a.dataset.i=r,a.dataset.label=o,a.setAttribute("aria-label",o),a.onclick=()=>B0(r),i.appendChild(a)};n('<svg viewBox="0 0 24 24"><path d="M12 3.5 20 7.5 12 11.5 4 7.5z"/><path d="M4 12 12 16 20 12"/><path d="M4 16.5 12 20.5 20 16.5"/></svg>',-1,"All floors");for(let s=yt.floors.length-1;s>=0;s--)n(oM(yt.floors[s].label,s),s,String(yt.floors[s].label).split(" \u2014 ")[0]);kr(!1)}function kr(i=!0){let t=ot("floors"),e=[...t.querySelectorAll("button")];if(!e.length)return;let n=e.findIndex(r=>Number(r.dataset.i)===Ve);e.forEach((r,o)=>r.classList.toggle("on",o===n)),t.style.setProperty("--at",String(Math.max(0,n)));let s=t.querySelector(".lift-name");s&&n>=0&&(s.textContent=e[n].dataset.label,s.classList.remove("flash"),i&&(s.offsetWidth,s.classList.add("flash")))}function B0(i){if(Ve=yt.floors.length===1?-1:i,kr(),Lt==="walk"){let t=gt.floors[Math.max(0,i)],e=V0(t.F);nt.enter(t,e,yt.heights.eye);return}if(Lt==="plan")return z0();Zn(Lt==="outside"&&i>=0?"dollhouse":Lt)}function z0(){Wu(),me.enabled=!1;let i=Math.max(0,Math.min(gt.floors.length-1,Ve));ie.floor=i,gt.floors.forEach((e,n)=>{e.group.visible=n===i,e.group.position.y=0;for(let s of Object.values(e.facades))s.scale.y=1,wc.set(s,1)}),gt.roof.visible=!1,gt.garden&&(gt.garden.visible=!1);let t=gt.floors[i].F;x0.constant=t.base+g0,Tt.clippingPlanes=[x0];for(let[e,n]of ie.groups)n.visible=e===i;if(!ie.groups.has(i)){let e=Gp(t,$e,g0);ye.add(e),ie.groups.set(i,e)}k0(!1),Xr=Wi,ot("scalebar").hidden=!1,ie.told||(ie.told=!0,Ze("Drag to move \xB7 pinch to zoom \xB7 tap a room to walk in"))}function qu(){Tt.clippingPlanes=[];for(let i of ie.groups.values())i.visible=!1;gt.garden&&(gt.garden.visible=!0),Xr=Dt,ot("scalebar").hidden=!0}function k0(i){let t=gt.floors[ie.floor].F,e=yt.footprint.width,n=yt.footprint.depth,s=Math.max(1,Fn.clientWidth),r=Math.max(1,Fn.clientHeight),o=document.body.classList.contains("mini"),a={top:o?24:118,bot:o?24:104,left:18,right:!o&&yt.floors.length>1?74:18},l=s-a.left-a.right,c=r-a.top-a.bot,h=c>l!=n+2>e+2;ie.up.set(...h?[1,0,0]:[0,0,-1]);let d=(h?n:e)+3,u=(h?e:n)+3;if(ie.fit=Math.max(d/l,u/c),!i){ie.scale=ie.fit;let f=new N(e/2,t.base,-n/2),g=new N(0,-1,0).cross(ie.up),v=a.left+l/2-s/2,m=a.top+c/2-r/2;ie.center.copy(f).addScaledVector(g,-v*ie.scale).addScaledVector(ie.up,m*ie.scale)}Lu()}function Lu(){let i=Math.max(1,Fn.clientWidth),t=Math.max(1,Fn.clientHeight),e=ie.scale;Wi.left=-i/2*e,Wi.right=i/2*e,Wi.top=t/2*e,Wi.bottom=-t/2*e,Wi.up.copy(ie.up),Wi.position.set(ie.center.x,ie.center.y+400,ie.center.z),Wi.lookAt(ie.center),Wi.updateProjectionMatrix();let n=10/e,s=ot("scalebar");if(s){let r=n>160?5:n<46?20:10;s.style.setProperty("--w",`${(r/e).toFixed(0)}px`),s.querySelector("b").textContent=`${r} ft`}}{let i=new Map,t=0,e=Tt.domElement,n=()=>new N(0,-1,0).cross(ie.up),s=o=>{ie.scale=Math.min(ie.fit*1.6,Math.max(ie.fit/6,ie.scale*o)),Lu()};e.addEventListener("pointerdown",o=>{if(Lt==="plan"&&(i.set(o.pointerId,[o.clientX,o.clientY]),i.size===2)){let[a,l]=[...i.values()];t=Math.hypot(a[0]-l[0],a[1]-l[1])}}),e.addEventListener("pointermove",o=>{if(Lt!=="plan"||!i.has(o.pointerId))return;let a=i.get(o.pointerId);if(i.set(o.pointerId,[o.clientX,o.clientY]),i.size===1)ie.center.addScaledVector(n(),-(o.clientX-a[0])*ie.scale).addScaledVector(ie.up,(o.clientY-a[1])*ie.scale),Lu();else if(i.size===2){let[l,c]=[...i.values()],h=Math.hypot(l[0]-c[0],l[1]-c[1]);t>0&&s(t/h),t=h}});let r=o=>{i.delete(o.pointerId),i.size<2&&(t=0)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("wheel",o=>{Lt==="plan"&&(o.preventDefault(),s(o.deltaY>0?1.1:1/1.1))},{passive:!1})}var M0=!1;function H0(i){if(i===M0)return;M0=i,$e.capExt.userData.dark=i;let t=new bt("#3A3531"),e=$e.capExt.color.clone(),n=$e.capInt.color.clone(),s=i?t:$e.ext.color.clone(),r=i?t:new bt("#F6F2EA");wi(.45,o=>{$e.capExt.color.lerpColors(e,s,o),$e.capInt.color.lerpColors(n,r,o)})}function lM(i){let t=ot("here");t.textContent!==i&&(t.textContent=i,t.classList.remove("roll"),t.offsetWidth,t.classList.add("roll"))}function V0(i){let t=["living","dining","passage","master_bedroom","bedroom","kitchen"];for(let e of t){let n=i.rooms.find(s=>s.type===e);if(n)return n}return i.rooms[0]}var $n=null;function Du(){let i=Math.max(.3,Dt.aspect),t=gi.radToDeg(2*Math.atan(Math.tan(gi.degToRad(60)/2)/i));return Math.max(56,Math.min(77,t))}function cM(i){let t=(i.F.openings||[]).find(s=>s.main&&s.kind==="door"&&s.o==="h"&&Math.abs(s.at)<.6);if(!t)return null;let e=i.facades.front.children.find(s=>s.userData.material==="teak"),n=-t.at;return{x:(t.a+t.b)/2,swing:(s,r)=>{if(!e)return;let o=s*(r?-1.65:1.65),a=r?t.b:t.a;e.rotation.y=o,e.position.set(a-(a*Math.cos(o)+n*Math.sin(o)),e.position.y,n-(-a*Math.sin(o)+n*Math.cos(o)))}}}function jo(i=null,t=null,e=!1,n=null){Lt==="plan"&&qu(),qr(),Wu(),H0(!1),Lt="walk",O0(),F0("walk");let s=t!=null?t:Math.max(0,Ve);$s=!1,gt.floors.forEach(p=>{p.group.visible=!0,p.group.position.y=0}),gt.roof.visible=!0,gt.roof.position.y=0;for(let p of gt.floors)for(let x of Object.values(p.facades))x.scale.y=1,wc.set(x,1);$n={pos:Dt.position.clone(),target:me.target.clone()},me.enabled=!1;let r=gt.floors[s],o=i||V0(r.F),a=r.F.base+yt.heights.eye,l=nt.bestSpot(r.F,o)||{x:o.x+o.w/2,pz:o.z+o.d/2,yaw:0},c=()=>{nt.enter(r,o,yt.heights.eye),Tt.shadowMap.needsUpdate=!0,hM(),n&&n()},h=Dt.fov,d=s===0&&(e||!i)&&cM(r);Tt.shadowMap.needsUpdate=!0;let u=d&&nt.route(r.F,nt.nearestFree(r.F,d.x,2.2),[l.x,l.pz]),f=-1,g=p=>{Math.abs(p-f)<.02&&p!==0||(f=p,d.swing(p,l.x<d.x),Tt.shadowMap.needsUpdate=!0)},v=(p,x,y)=>new N(p,x,y),m=v(l.x-Math.sin(l.yaw)*6,a+6*Math.tan(nt.tiltFor(o)),-l.pz-Math.cos(l.yaw)*6);if(u){let p=[$n.pos,v(d.x+1,a+3,19),v(d.x,a+.4,7),v(d.x,a,1.4),...u.map(([C,L])=>v(C,a,-L)),v(l.x,a,-l.pz)].filter((C,L,P)=>!L||C.distanceTo(P[L-1])>.6),x=new go(p,!1,"centripetal"),y=$n.target.clone(),b=v(d.x,a-.3,0),S=new N,w=v(l.x,a-.5,-l.pz),_=(C,L,P)=>{let I=Math.max(0,Math.min(1,(P-C)/(L-C)));return I*I*(3-2*I)},M=x.getLength(),E=(M-$n.pos.distanceTo(p[1]))/M,T=C=>C<.32?(1-E)*_(0,.36,C)/_(0,.36,.32):1-E+E*(1-Math.pow(1-(C-.32)/.68,1.5));Pu(5.2,C=>{let L=T(C);x.getPointAt(Math.min(1,L),Dt.position);let P=Dt.position.z,I=_(16,3,P);S.lerpVectors(y,b,_(0,.3,C)),S.lerp(w,_(8,-1,P)),S.lerp(m,_(.72,1,C)),S.distanceTo(Dt.position)<1.5&&S.copy(m),Dt.lookAt(S),g(P>-3.5?I:1-_(.8,.98,C)),Dt.fov=hn(h,Du(),_(0,.6,C)),Dt.updateProjectionMatrix()},{e:C=>C,done:()=>{g(0),c()},undo:()=>g(0)}),Ze("Tap to step straight in")}else{let p=v(l.x,a,-l.pz),x=Dt.quaternion.clone(),y=new qt().lookAt(p,m,Y0),b=new ve().setFromRotationMatrix(y);Pu(1.1,S=>{Dt.position.lerpVectors($n.pos,p,S),Dt.quaternion.slerpQuaternions(x,b,S),Dt.fov=hn(h,Du(),S),Dt.updateProjectionMatrix()},{done:c})}ot("labels").innerHTML=""}function hM(){document.body.classList.add("walking"),ot("walkui").hidden=!1,ot("gyro").hidden=!yM,G0(),Ze("Tap a room, or tap the floor, to walk there")}var Nu=null;function G0(){let i=ot("goto");i.innerHTML="";let t=nt.floor;if(Nu=t,!t)return;let e=nt.roomHere(),n=(o,a,l="")=>{let c=document.createElement("button");c.textContent=o,l&&(c.className=l),c.style.setProperty("--i",String(i.children.length)),c.onclick=a,i.appendChild(c)},s=t.F.rooms.filter(o=>o.type!=="stairs"&&o.w*o.d>=12).sort((o,a)=>(o.type==="living"?-1:0)-(a.type==="living"?-1:0)||o.name.localeCompare(a.name));for(let o of s)n(o.name,()=>uM(o),e&&e.name===o.name?"on":"");let r=qi.indexOf(t);nt.stairUp(t)&&qi[r+1]&&n(`\u2191 ${String(qi[r+1].F.label).split(" \u2014 ")[0]}`,()=>$o(!0),"floor"),nt.stairDown(t)&&qi[r-1]&&n(`\u2193 ${String(qi[r-1].F.label).split(" \u2014 ")[0]}`,()=>$o(!1),"floor")}function uM(i){let t=nt.floor.F,e=nt.camera.position,n=nt.bestSpot(t,i),s=n?[n.x,n.pz]:nt.nearestFree(t,i.x+i.w/2,i.z+i.d/2),r=nt.route(t,[e.x,-e.z],s);if(!r)return Ze(`No way through to the ${i.name.toLowerCase()} from here`);let o=()=>{n&&(nt.turn=n.yaw,nt.look.toPitch=nt.tiltFor(i))};nt.goTo(r,o)?Ze(`Walking to the ${i.name.toLowerCase()}`):o()}function $o(i){let t=i?nt.stairUp():nt.stairDown();if(!t)return;let e=nt.floor.F,n=nt.camera.position,s=i?t.foot:t.head,r=nt.route(e,[n.x,-n.z],s),o=()=>{nt.climb(i)&&Ze(i?`Climbing \u2014 ${t.report?t.report.risers:""} steps, turning on the landing`:"Going down")};if(!r||Math.hypot(s[0]-n.x,s[1]+n.z)<5&&mc(e.walk,[n.x,-n.z],s))return o();nt.goTo(r,o),Ze("Walking to the stair")}function dM(i=!0){let t=()=>{Dt.fov!==40&&(Dt.fov=40,Dt.updateProjectionMatrix()),$n&&(Dt.position.copy($n.pos),me.target.copy($n.target),$n=null),me.update()};if(!nt.active){$n&&(i?t():(me.target.copy(Dt.getWorldDirection(new N)).multiplyScalar(10).add(Dt.position),$n=null));return}nt.active=!1,nt.stopAuto(),nt.guide=null,nt.move={x:0,y:0},pe.on&&ju(!1),document.body.classList.remove("walking"),ot("walkui").hidden=!0,Dt.up.set(0,1,0),oi.visible=!1,i?t():(me.target.copy(Dt.getWorldDirection(new N)).multiplyScalar(10).add(Dt.position),$n=null)}ot("exit").onclick=()=>Zn("dollhouse");ot("up").onclick=()=>$o(!0);ot("down").onclick=()=>$o(!1);var Tc=new Mo,zr=null;Tt.domElement.addEventListener("pointerdown",i=>{zr=i.isPrimary?[i.clientX,i.clientY,performance.now()]:null});Tt.domElement.addEventListener("pointerup",i=>{if(!zr||ci||Lt==="plan")return;let t=Math.hypot(i.clientX-zr[0],i.clientY-zr[1]),e=zr[2];if(zr=null,t>8||performance.now()-e>450)return;if(Lt==="walk"&&ai&&!nt.active)return ai.skip();let n=Tt.domElement.getBoundingClientRect();if(Lt==="walk")return fM((i.clientX-n.left)/n.width,(i.clientY-n.top)/n.height);Tc.setFromCamera(new At((i.clientX-n.left)/n.width*2-1,-((i.clientY-n.top)/n.height)*2+1),Dt);let s=gt.floors.filter(o=>o.group.visible).flatMap(o=>o.pick),r=Tc.intersectObjects(s,!1)[0];if(r&&Lt==="dollhouse"){let o=r.object.userData.room;jo(o,o.floor)}else r&&Lt==="outside"&&Ze("Switch to Dollhouse to step into a room")});function fM(i,t){if(!nt.active||nt.guiding||!nt.floor)return;Tc.setFromCamera(new At(i*2-1,-t*2+1),Dt);let e=nt.floor.F,n=Dt.position,s=Tc.ray.direction,r=n0(e,n.x,n.y,-n.z,s.x,s.y,-s.z);if(!r)return;let o=r.x,a=r.z,l=nt.roomySpot(e,o,a),c=nt.route(e,[n.x,-n.z],l);if(!c)return Ze("Can't get there from here");let h=()=>{let d=Dt.position;nt.sight(e,d.x,-d.z,nt.yaw)<6&&(nt.turn=nt.bestView(e,d.x,-d.z))};nt.goTo(c,h)||h()}var Or=new Map,yc=new N;function pM(){var l,c,h;let i=ot("labels");if(Lt!=="dollhouse"&&Lt!=="plan"||ci){Or.size&&(i.innerHTML="",Or.clear());return}let t=Tt.domElement.clientWidth,e=Tt.domElement.clientHeight,n=[],s=Lt==="dollhouse"&&Ve<0&&gt.floors.length>1,r=Lt==="plan";for(let d of gt.floors)if(d.group.visible){if(s){n.push({key:`floor|${d.F.index}`,text:`${String(d.F.label).split(" \u2014 ")[0]} \u203A`,sub:"",tap:()=>B0(d.F.index),cls:"label floor",at:[-1.5,d.group.position.y+d.F.base+4.5,1.5],prio:0});continue}if(!(r?d.F.index!==ie.floor:Ve>=0&&d.F.index!==Ve)){if(d.F.stair&&d.F.stairRoom){let u=d.F.stair,f=d.F.stairRoom,g=(l=u.report)==null?void 0:l.ok;n.push({key:`stair|${d.F.index}`,text:`Staircase ${g?"\u2713":"!"}`,sub:`${(c=u.report)==null?void 0:c.risers} \xD7 ${(h=u.report)==null?void 0:h.riser_mm} mm`,tap:()=>mM(d.F.index),cls:`label stair ${g?"ok":"warn"}`,at:[f.x+f.w/2,d.group.position.y+d.F.base+6.5,-(f.z+f.d/2)],prio:-1e6})}for(let u of d.F.rooms)u.type==="stairs"||u.area<30||n.push({key:`${r?"p":"d"}${d.F.index}|${u.name}|${u.x}|${u.z}`,text:u.name,sub:r?`${Ac(u.w)} \xD7 ${Ac(u.d)}`:`${u.area} sq ft`,tap:()=>{Lt==="plan"&&qu(),Ve=d.F.index,jo(u,d.F.index)},cls:r?"label plan":"label",at:[u.x+u.w/2,d.group.position.y+d.F.base+1.2,-(u.z+u.d/2)],prio:-u.area})}}n.sort((d,u)=>d.prio-u.prio);let o=[],a=new Set;for(let d of n){a.add(d.key);let u=Or.get(d.key);u||(u=document.createElement("button"),u.className=d.cls,u.innerHTML=d.sub?`${d.text}<small>${d.sub}</small>`:d.text,u.onclick=d.tap,i.appendChild(u),Or.set(d.key,u),u._w=u.offsetWidth||90,u._h=u.offsetHeight||26),yc.set(d.at[0],d.at[1],d.at[2]).project(Xr);let f=(yc.x+1)/2*t,g=(1-yc.y)/2*e,v=u._w,m=u._h,p=[f-v/2-4,g-m/2-3,f+v/2+4,g+m/2+3],x=yc.z<1&&f>0&&f<t&&g>70&&g<e-80,y=o.some(S=>p[0]<S[2]&&p[2]>S[0]&&p[1]<S[3]&&p[3]>S[1]),b=x&&!y;b&&o.push(p),u._on!==b&&(u._on=b,u.style.opacity=b?"1":"0",u.style.pointerEvents=b?"auto":"none"),b&&(u.style.translate=`${f.toFixed(1)}px ${g.toFixed(1)}px`)}for(let[d,u]of Or)a.has(d)||(u.remove(),Or.delete(d))}function Ac(i){let t=Math.floor(i+1e-6),e=Math.round((i-t)*12);return e===12&&(t++,e=0),`${t}'${e?e+'"':""}`}function mM(i){let t=gt.floors[i].F.stair,e=t.report,n=ot("stairsheet"),s=String(e.to||"").split(" \u2014 ")[0];n.innerHTML=`
    <p class="sheet-title">Staircase \xB7 ${String(gt.floors[i].F.label).split(" \u2014 ")[0]} \u2192 ${s}</p>
    <p class="stair-sum">RCC dog-leg \xB7 ${e.risers} risers of ${e.riser_mm} mm \xB7 treads ${e.tread_mm} mm \xB7 ${e.width_mm} mm wide \xB7 headroom ${(e.headroom_mm/1e3).toFixed(2)} m${e.arrives_into?` \xB7 arrives into ${e.arrives_into}`:""}</p>
    <div class="checks">${e.checks.map(r=>`<div class="chk ${r.ok?"ok":r.advice?"adv":"bad"}"><i>${r.ok?"\u2713":"!"}</i><span>${r.rule}</span><b>${r.value}${r.unit?" "+r.unit:""}</b><small>${r.limit}${r.unit&&!String(r.limit).includes("mm")&&r.unit==="mm"?" mm":""}</small></div>`).join("")}</div>
    ${e.advice?`<p class="stair-note">${e.advice}</p>`:""}${e.issue?`<p class="stair-note bad">${e.issue}</p>`:""}
    <p class="stair-src">Checked against NBC 2016 (Part 3/4) for residential stairs. Waist slab 150 mm, granite treads with 25 mm nosing, MS railing at 900 mm.</p>
    <div class="sheet-actions"><button id="stair-walk" class="primary">Walk up the stairs</button><button id="stair-close">Close</button></div>`,n.hidden=!1,ot("stair-close").onclick=()=>{n.hidden=!0},ot("stair-walk").onclick=()=>{n.hidden=!0;let r=gt.floors[i],[o,a]=r.F.stair.foot;jo({name:"Staircase",type:"stairs",x:o-.5,z:a-.5,w:1,d:1},i,!1,()=>nt.climb(!0))},Un({type:"stair",floor:i,ok:e.ok})}var b0=new N;function gM(i){var t;b0.copy(Dt.position).sub(me.target).setY(0).normalize();for(let e of gt.floors)for(let[n,s]of Object.entries(e.facades)){let r=Wp[n].dot(b0)>.18,o=Lt==="dollhouse"&&r?j1:1,a=(t=wc.get(s))!=null?t:1,l=a+(o-a)*Math.min(1,i*7);Math.abs(l-a)>.001&&(Tt.shadowMap.needsUpdate=!0),wc.set(s,l),Math.abs(l-a)>.002&&(Tt.shadowMap.needsUpdate=!0,vs(200)),s.scale.y=l;let c=l>.92;for(let h of s.children)(h.userData.material==="shade"||h.userData.material==="glass"||h.userData.material==="frame")&&(h.visible=c)}}function Yu(){let i=yt&&yt.elevation;return i&&i.palette?{id:"style",name:`${i.name} colours`,...i.palette}:null}function W0(){let i=ot("palette-list");i.innerHTML="";let t=Yu();for(let e of t?[t,...En]:En){let n=document.createElement("button");n.dataset.id=e.id,n.innerHTML=`<i style="background:${e.wall};--trim:${e.trim}"></i>${e.name}`,n.onclick=()=>$u(e.id),i.appendChild(n)}}function $u(i,t=!0){var s;let e=Yu(),n=i==="style"&&e||En.find(r=>r.id===i)||e||En[0];yp($e,e&&n!==e?{...e,...n,accent:e.accent,roofColor:e.roofColor}:n),ot("paint").querySelector(".swatch").style.background=n.wall;for(let r of ot("palette-list").children)r.classList.toggle("on",r.dataset.id===n.id);try{localStorage.setItem(`bricks3d.palette.${((s=yt==null?void 0:yt.elevation)==null?void 0:s.id)||""}`,n.id)}catch{}t&&Un({type:"palette",id:n.id})}var De={top:"#3f78b8",horizon:"#d5e2ea",bottom:"#a7aa98",cloudLit:"#ffffff",cloudShade:"#bccad8",env:1,sun:7.4,sunC:"#FFE7C4",exp:.74,sunH:.92,uDay:"#ffffff",dayK:1,lampC:"#c9dfff",lampK:.5,glassOp:.2,glow:.35,shade:.35,cove:1.1},Gr={top:"#1c356f",horizon:"#b7958c",bottom:"#33353c",cloudLit:"#d99a8c",cloudShade:"#465482",env:.3,sun:.16,sunC:"#ffb48a",exp:1.8,sunH:.24,uDay:"#e6c9a8",dayK:.24,lampC:"#dfe9ff",lampK:2.4,glassOp:.24,glow:7,shade:2.6,cove:1.5},xM=2.5;{let i=()=>{Ys.day=_0(De),Ys.dusk=_0({...Gr,top:"#4a4b5c",horizon:"#7d8094",cloudLit:"#8d8fae"})};i(),Tt.domElement.addEventListener("webglcontextrestored",()=>setTimeout(()=>{gp(Tt),i(),ye.environment=He?Ys.dusk:Ys.day,Cu(),Tt.shadowMap.needsUpdate=!0},0)),ye.environment=Ys.day,ye.environmentIntensity=De.env;for(let t of["top","horizon","bottom","cloudLit","cloudShade"])Le[t].value.set(De[t]);$e.f.cove.color.setScalar(De.cove),ze.uniforms.uLamp.value.set(De.lampC).multiplyScalar(De.lampK),Le.sunC.value.set(De.sunC),Ne.color.set(De.sunC),Ne.intensity=De.sun,bi=De.exp}function X0(i){if(i===He&&!li.size)return;He=i,ot("time").classList.toggle("on",He),ot("time-label").textContent=He?"Daytime":"Evening";let t=He?De:Gr,e=He?Gr:De,n=ze.uniforms,s={},r={};for(let l of["top","horizon","bottom","cloudLit","cloudShade","sunC","uDay","lampC"])s[l]=new bt(t[l]),r[l]=new bt(e[l]);let o=Ne.position.y,a=o/t.sunH*e.sunH;wi(1.8,l=>{for(let c of["top","horizon","bottom","cloudLit","cloudShade"])Le[c].value.lerpColors(s[c],r[c],l);Le.sunC.value.lerpColors(s.sunC,r.sunC,l),Le.disc.value=hn(He?1:.5,He?.5:1,l),Le.gain.value=hn(He?1.9:.95,He?.95:1.9,l),l>.5&&(ye.environment=He?Ys.dusk:Ys.day),ye.environmentIntensity=hn(t.env,e.env,l),Ne.intensity=hn(t.sun,e.sun,l),Ne.color.lerpColors(s.sunC,r.sunC,l),Ne.position.y=hn(o,a,l),$e.f.cove.color.setScalar(hn(t.cove,e.cove,l)),Le.sunDir.value.copy(Ne.position).sub(Ne.target.position).normalize(),n.uDay.value.lerpColors(s.uDay,r.uDay,l).multiplyScalar(hn(t.dayK,e.dayK,l)),n.uLamp.value.lerpColors(s.lampC,r.lampC,l).multiplyScalar(hn(t.lampK,e.lampK,l)),$e.glass.opacity=hn(t.glassOp,e.glassOp,l),$e.f.glow.emissiveIntensity=hn(t.glow,e.glow,l),$e.f.shade.emissiveIntensity=hn(t.shade,e.shade,l);for(let c of[$e.f.glow,$e.f.shade]){let h=wp(c,"point");h&&(h.emissiveIntensity=c.emissiveIntensity)}u0(He?l:1-l),p0(new bt("#ffffff").lerp(new bt("#2e3350"),He?l:1-l))},{cast:!0}),Un({type:"time",dusk:He})}for(let i of document.querySelectorAll(".modes button"))i.onclick=()=>Zn(i.dataset.mode);ot("explode").onclick=()=>{$s=!$s,Lt!=="walk"&&Xu()};ot("paint").onclick=()=>{ot("palettes").hidden=!ot("palettes").hidden,js()};ot("time").onclick=()=>X0(!He);function _M(){let i=yt&&yt.elevation;ot("style-line").hidden=!i,i&&(ot("style-name").textContent=i.name)}function q0(){let i=yt&&yt.elevation;if(!i||P0)return;let t=ot("style-list");t.innerHTML="";for(let e of i.styles||[]){let n=document.createElement("button");n.className=`style-card${e.id===i.id?" on":""}`,n.innerHTML=`<span class="sw">${e.colors.map(s=>`<i style="background:${s}"></i>`).join("")}</span><b>${e.name}</b><small>${e.region}</small>`,n.title=e.blurb,n.onclick=()=>Zu({style:e.id},e.name),t.appendChild(n)}ot("styles").hidden=!1,js()}var Uu=null;function Zu(i,t){ot("styles").hidden=!0,ot("restyle").hidden=!1,clearTimeout(Uu),Uu=setTimeout(()=>{ot("restyle").hidden||(ot("restyle").hidden=!0,Ze("Couldn't change the front \u2014 update the app, or try again on a better connection."))},i.photo?12e4:45e3),ot("restyle-text").textContent=t?`Building the ${t} front\u2026`:"Reading your idea\u2026",Un({type:"elevation",...i}),!window.BricksBridge&&typeof window.__bricks3dRestyle=="function"&&window.__bricks3dRestyle(i)}ot("style-line").onclick=q0;ot("styles-btn").onclick=q0;ot("styles-close").onclick=()=>{ot("styles").hidden=!0};ot("style-describe").onsubmit=i=>{i.preventDefault();let t=ot("style-words").value.trim();t.length<3||Zu({prompt:t.slice(0,300)})};ot("style-photo").onclick=()=>Zu({photo:!0});ot("fan-toggle").onclick=()=>{let i=!ot("fan").classList.contains("open");ot("fan").classList.toggle("open",i),ot("fan-toggle").setAttribute("aria-expanded",String(i)),document.body.classList.toggle("fan-open",i),i&&(ot("palettes").hidden=!0)};function Cc(i){var t,e,n,s,r,o,a;if(document.body.classList.toggle("mini",i),ku)try{i&&!document.fullscreenElement?(s=(n=(e=(t=document.documentElement).requestFullscreen)==null?void 0:e.call(t,{navigationUI:"hide"}))==null?void 0:n.catch)==null||s.call(n,()=>{}):!i&&document.fullscreenElement&&((a=(o=(r=document.exitFullscreen)==null?void 0:r.call(document))==null?void 0:o.catch)==null||a.call(o,()=>{}))}catch{}js(),ot("palettes").hidden=!0,ot("stairsheet").hidden=!0,Un({type:"chrome",mini:i}),i&&Ze("Tap the corner button to bring the controls back"),gt&&!ci&&Lt!=="walk"&&setTimeout(()=>Zn(Lt),380)}ot("mini").onclick=()=>Cc(!0);document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&document.body.classList.contains("mini")&&Cc(!1)});ot("restore").onclick=()=>Cc(!1);function js(){ot("fan").classList.remove("open"),document.body.classList.remove("fan-open"),ot("fan-toggle").setAttribute("aria-expanded","false")}Tt.domElement.addEventListener("pointerdown",()=>{js(),ot("palettes").hidden=!0,ot("styles").hidden=!0});W0();function Fu(i){ot("top").hidden=i,ot("tour").hidden=i,ot("dock").hidden=i,ot("fan").hidden=i,ot("floors").hidden=i||!yt||yt.floors.length<2}var S0=null;function Ze(i){if(Yi)return;let t=ot("hint");t.textContent=i,t.hidden=!1,clearTimeout(S0),S0=setTimeout(()=>{t.hidden=!0},3800)}var Yi=null,Y0=new N(0,1,0);function qs(i,t,e){let n=ot("tourcap");n.hidden=!1;let s=n.querySelector(".tc-text");ot("tc-title").textContent=i,ot("tc-sub").textContent=t||"",s.classList.remove("roll"),s.offsetWidth,s.classList.add("roll"),e!=null&&ot("tc-fill").style.setProperty("--p",`${Math.round(e*100)}%`)}function Wr(i=!1){if(!Yi)return;let t=Yi;t.stop=!0,Yi=null;for(let e of t.tw)li.delete(e);nt.active||qr(),nt.active&&!nt.guide&&(nt.stopAuto(),nt.move={x:0,y:0}),document.body.classList.remove("touring"),ot("tourcap").hidden=!0,(Lt==="outside"||Lt==="dollhouse")&&(me.enabled=!0),i||Ze("Tour stopped \u2014 you're in control"),Un({type:"tour",playing:!1}),Ve>=0&&Lt!=="plan"&&(Ve=-1,kr(!1),Lt!=="walk"&&Xu())}var w0=i=>`${Math.round(i).toLocaleString("en-IN")} sq ft`;function Ru(i,t=3){return i.rooms.filter(e=>e.type!=="stairs"&&e.area>=70).sort((e,n)=>(n.type==="living")-(e.type==="living")||n.area-e.area).slice(0,t)}async function Ju(){if(!gt||ci)return;if(Yi)return Wr();let i=Yi={stop:!1,tw:[]},t=()=>Yi===i,e=g=>new Promise(v=>setTimeout(v,zu?Math.min(g,500):g)),n=(g,v,m=Xo.inOut)=>new Promise(p=>{i.tw.push(wi(g,v,{e:m,done:p}))}),s=(g,v)=>{let m=me.target.clone(),p=Dt.position.clone().sub(m);return n(g,x=>{t()&&Dt.position.copy(m).add(p.clone().applyAxisAngle(Y0,v*x))})},r=async(g,v=.5)=>{nt.turn=null;let m=nt.yaw,p=g-v-m;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;let x=m+p;await n(1,y=>{t()&&nt.active&&(nt.yaw=m+p*y)}),t()&&await n(3.4,y=>{t()&&nt.active&&(nt.yaw=x+v*2*y)})},o=g=>new Promise(v=>{let m=nt.floor.F,p=Dt.position,x=nt.bestSpot(m,g),y=x?[x.x,x.pz]:nt.nearestFree(m,g.x+g.w/2,g.z+g.d/2),b=nt.route(m,[p.x,-p.z],y),S=!1,w=()=>{S||(S=!0,v(x?x.yaw:nt.bestView(m,Dt.position.x,-Dt.position.z)))};(!b||!nt.goTo(b,w))&&w(),setTimeout(w,16e3)}),a=(g,v)=>new Promise(m=>{let p=performance.now();(function x(){if(!t()||g()||performance.now()-p>v)return m();setTimeout(x,150)})()});document.body.classList.add("touring"),js(),ot("palettes").hidden=!0,ot("styles").hidden=!0,ot("stairsheet").hidden=!0,Un({type:"tour",playing:!0});let l=gt.floors.slice(0,2).filter(g=>Ru(g.F).length),c=1+gt.floors.length+l.reduce((g,v)=>g+Ru(v.F,v.F.index?2:3).length,0)+1,h=0,d=()=>++h/c,u=yt.elevation?`${yt.elevation.name} front`:"",f=yt.floors.length===1?"1 floor":`${yt.floors.length} floors`;if(Ve=-1,kr(!1),Zn("outside"),qs(yt.name||ot("name").textContent,[f,`${Math.round(yt.footprint.width)}' \xD7 ${Math.round(yt.footprint.depth)}'`,u].filter(Boolean).join(" \xB7 "),d()),await e(1300),!!t()&&(await s(10,Math.PI*2),!!t())){for(let g of gt.floors){let v=g.F.rooms.filter(p=>p.type!=="stairs"),m=v.reduce((p,x)=>p+(x.area||0),0);if(Ve=gt.floors.length>1?g.F.index:-1,kr(),Zn("dollhouse"),qs(String(g.F.label).split(" \u2014 ")[0],`${v.length} rooms \xB7 ${w0(m)}`,d()),await e(1400),!t()||(await s(5.5,Math.PI/2.2),!t()))return}for(let g=0;g<l.length;g++){let v=l[g],m=Ru(v.F,v.F.index?2:3);if(g===0){if(Ve=v.F.index,qs("Come in","Through the front door"),jo(m[0],v.F.index,!0),await a(()=>nt.active,9e3),!t())return}else{let p=nt.stairUp();if(!p)break;qs("Up the stairs",p.report?`${p.report.risers} steps \xB7 ${p.report.riser_mm} mm risers`:String(v.F.label).split(" \u2014 ")[0]);let x=nt.floor;if($o(!0),await a(()=>nt.floor!==x&&!nt.guide,3e4),!t()||(await e(500),!t()))return}for(let p=0;p<m.length;p++){let x=m[p],y=nt.yaw;if(!(g===0&&p===0)&&(qs(x.name,"Walking there\u2026"),y=await o(x),!t())||(qs(x.name,`${Ac(x.w)} \xD7 ${Ac(x.d)} \xB7 ${w0(x.area)}${l.length>1?" \xB7 "+String(v.F.label).split(" \u2014 ")[0]:""}`,d()),await r(y),!t())||(await e(300),!t()))return}}Ve=-1,kr(!1),Zn("outside"),qs("That's the house","Turn it, open a floor, or walk in yourself",1),await e(3600),t()&&Wr(!0)}}ot("tour").onclick=()=>Ju();ot("tour-stop").onclick=i=>{i.stopPropagation(),Wr()};document.addEventListener("pointerdown",i=>{Yi&&!i.target.closest("#tourcap")&&Wr()},!0);function $0(){if(!gt)return;let i=Math.max(1,Fn.clientWidth),t=Math.max(1,Fn.clientHeight),e=Math.max(1,Math.min(3,3840/Math.max(i,t),Math.max(2,Hu*1.5))),n="";try{Tt.setPixelRatio(e),Tt.setSize(i,t,!1),Pe&&(Hr(),Pe.shade=Pe.glow=!0,Pe.size(i*e,t*e,1)),Vr(),n=Tt.domElement.toDataURL("image/jpeg",.92)}finally{Tt.setPixelRatio(bc),Tt.setSize(i,t,!1),Hr(),vs()}let s=ot("flash");s.classList.remove("go"),s.offsetWidth,s.classList.add("go");let r=document.createElement("a");r.href=n,r.download=`${String(yt.name||"house").replace(/[^\w\- ]+/g,"").trim()||"house"} - 3D.jpg`,document.body.appendChild(r),r.click(),r.remove(),Ze("Picture saved"),js()}ot("photo").onclick=$0;var Zo=new Set,Br=!1;window.addEventListener("keydown",i=>{if(i.target&&i.target.closest&&i.target.closest("input, textarea"))return;let t=i.key.toLowerCase();if(Yi&&t!=="t"&&Wr(!0),["w","a","s","d","q","e","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(t)&&(Zo.add(t),Lt==="walk"&&i.preventDefault()),i.repeat||i.ctrlKey||i.metaKey||i.altKey)return;let e={1:"outside",2:"dollhouse",3:"plan",4:"walk"}[t];e&&gt&&!ci?Zn(e):t==="t"?Ju():t==="f"&&ku?Cc(!document.body.classList.contains("mini")):t==="escape"&&Lt==="walk"&&Zn("dollhouse")});window.addEventListener("keyup",i=>Zo.delete(i.key.toLowerCase()));window.addEventListener("blur",()=>Zo.clear());function vM(i){if(!(Lt==="walk"&&nt.active)||nt.guide){Br&&(nt.move={x:0,y:0},Br=!1);return}let t=(...r)=>r.some(o=>Zo.has(o)),e=(t("w","arrowup")?1:0)-(t("s","arrowdown")?1:0),n=(t("d")?1:0)-(t("a")?1:0),s=(t("e","arrowright")?1:0)-(t("q","arrowleft")?1:0);if(s&&(nt.look.toYaw-=s*2*i,nt.turn=null,nt.auto&&(nt.auto.look=!0)),e||n){Br||nt.stopAuto();let r=Zo.has("shift")?1.7:1;nt.move={x:n*r,y:-e*r},Br=!0}else Br&&(nt.move={x:0,y:0},Br=!1)}var pe={on:!1,off:0,last:null,got:!1,q:new ve,e:new en,q0:new ve,q1:new ve(-Math.sqrt(.5),0,0,Math.sqrt(.5)),z:new N(0,0,1)},C0,yM="DeviceOrientationEvent"in window&&((C0=window.matchMedia)==null?void 0:C0.call(window,"(pointer: coarse)").matches);function E0(i){if(!pe.on||i.alpha==null||i.beta==null)return;if(pe.got=!0,!nt.active||nt.guide){pe.last=null;return}let t=gi.degToRad,e=t(screen.orientation&&screen.orientation.angle||Number(window.orientation)||0);pe.e.set(t(i.beta),t(i.alpha),-t(i.gamma||0),"YXZ"),pe.q.setFromEuler(pe.e).multiply(pe.q1).multiply(pe.q0.setFromAxisAngle(pe.z,-e)),pe.e.setFromQuaternion(pe.q,"YXZ"),pe.last==null?pe.off=nt.look.toYaw-pe.e.y:pe.off+=nt.look.toYaw-pe.last,nt.look.toYaw=pe.off+pe.e.y,nt.look.toPitch=Math.max(-.9,Math.min(.9,pe.e.x)),pe.last=nt.look.toYaw}async function ju(i){if(i&&typeof DeviceOrientationEvent.requestPermission=="function")try{if(await DeviceOrientationEvent.requestPermission()!=="granted")return Ze("Motion was not allowed")}catch{return}pe.on=i,pe.last=null,pe.got=!1,ot("gyro").setAttribute("aria-pressed",String(i)),i?(window.addEventListener("deviceorientation",E0),Ze("Hold the phone up and turn \u2014 the room turns with you"),setTimeout(()=>{pe.on&&!pe.got&&(ju(!1),Ze("This phone doesn't share its motion \u2014 drag to look instead"))},1500)):window.removeEventListener("deviceorientation",E0)}ot("gyro").onclick=()=>ju(!pe.on);var Rc=0,Ou=0;function vs(i=600){Ou=Math.max(Ou,performance.now()+i)}for(let i of["pointerdown","pointerup","wheel","keydown","input"])window.addEventListener(i,()=>vs(),{capture:!0,passive:!0});var Pn={p:new N,q:new ve,v:null,zoom:0,eye:0,baked:0,t:0};function MM(){let i=ze.uniforms,t=Xr,e=t===Dt?Dt.fov:ie.scale,n=Pn.v===t&&Pn.p.distanceToSquared(t.position)<1e-7&&1-Math.abs(Pn.q.dot(t.quaternion))<1e-9&&Pn.zoom===e&&Math.abs(Pn.eye-bi)<.0015*bi&&Math.abs(Pn.baked-i.uBaked.value)<.002;return n||(Pn.v=t,Pn.p.copy(t.position),Pn.q.copy(t.quaternion),Pn.zoom=e,Pn.eye=bi,Pn.baked=i.uBaked.value),!n}var bM=new bo,Si={frames:0,cpuMs:0,worstMs:0},T0=NaN;function Bu(i){if(performance.now()<Rc&&ci&&(Tt.shadowMap.needsUpdate=!0),J1(i),vM(i),gt){if(Lt==="walk"&&nt.active){nt.update(i);let e=nt.destination;oi.visible=!!e,e&&(oi.position.set(e[0],nt.floor.F.base+.06,-e[1]),oi.scale.setScalar(1+.1*Math.sin(performance.now()/260)));let n=nt.roomHere();lM(nt.guiding?"Staircase":n?n.name:"");let s=nt.nearStair();if(ot("up").hidden=nt.guiding||!s.up,ot("down").hidden=nt.guiding||!s.down,ot("stick").style.opacity=nt.guiding?"0.35":"",nt.floor!==Nu&&!nt.guiding){if(Nu){let o=Dt.position;nt.turn=nt.bestView(nt.floor.F,o.x,-o.z)}G0()}let r=n?n.name:"";for(let o of ot("goto").children)o.classList.toggle("on",o.textContent===r)}else Lt!=="walk"&&!ai&&me.update(),gM(i);D0();let t=gt.roof.visible?Math.round(gt.roof.position.y*8):-1;for(let e of gt.floors)t=t*31+(e.group.visible?Math.round(e.group.position.y*8)+7:0);if(t!==T0&&(T0=t,Tt.shadowMap.needsUpdate=!0,vs(200)),gt.points&&gt.points.job&&gt.points.job(_s?3:5),Lt==="walk"&&(ze.uniforms.uTime.value=(ze.uniforms.uTime.value+i)%3600,!zu))for(let e of gt.floors)for(let n of e.furniture.children)n.userData.fan&&n.visible&&(n.rotation.y=(n.rotation.y+i*2.6)%6.28318);pM(),nM(i)}Vu.position.copy(Xr.position)}var SM=0,A0=0;function Z0(){requestAnimationFrame(Z0);let i=performance.now(),t=bM.getDelta();Bu(Math.min(t,.12));let e=Lt==="walk"&&nt.active,n=ci||li.size>0||i<Ou||!!Yn||(e?nt.busy:!1)||!!(gt&&gt.points&&gt.points.job),s=MM();if(!n&&!s){if(A0=0,e?++SM%2:i-Pn.t<1500)return}else++A0>2&&!ci&&i>Rc&&ze.report&&ze.report.done&&!(gt&&gt.points&&gt.points.job)&&xs.frame(t)!=null&&(Hr(),Un({type:"quality",level:xs.level}));Pn.t=i,Vr();let r=performance.now()-i;Si.frames++,Si.cpuMs+=r,Si.worstMs=Math.max(Si.worstMs,r)}Gu();requestAnimationFrame(Z0);window.bricks3d={load:Q1,setPalette:i=>$u(i),setTime:i=>X0(i==="dusk"),mode:i=>Zn(i),tour:()=>Ju(),stopTour:()=>Wr(!0),savePicture:()=>$0(),snapshot:(i=1200,t=630)=>{if(!gt)return null;let e=Tt.getSize(new At),n=Tt.getPixelRatio(),s=Dt.clone();s.aspect=i/t,s.fov=40,s.updateProjectionMatrix();let r=Lt==="outside"||Lt==="dollhouse"?Dt.position.clone().sub(me.target).normalize():new N(.42,.36,.86).normalize(),o=yt.footprint.width,a=yt.footprint.depth,l=yt.heights.plinth+yt.floors.length*yt.heights.floor+3,c=[];for(let m of[-4,o+4])for(let p of[0,l])for(let x of[4,-a-4])c.push(new N(m,p,x));let h=new N(o/2,l*.42,-a/2),d=m=>(s.position.copy(h).addScaledVector(r,m),s.lookAt(h),s.updateMatrixWorld(),c.every(p=>{let x=p.clone().project(s);return Math.abs(x.x)<.86&&Math.abs(x.y)<.86})),u=5,f=3e3;for(let m=0;m<40;m++){let p=(u+f)/2;d(p)?f=p:u=p}d(f);let g=Tt.clippingPlanes;Tt.clippingPlanes=[],Tt.setPixelRatio(1),Tt.setSize(i,t,!1),Pe&&(Pe.shade=Pe.glow=!0,Pe.size(i,t,1)),Vr(s);let v=Tt.domElement.toDataURL("image/jpeg",.86);return Tt.clippingPlanes=g,Tt.setPixelRatio(n),Tt.setSize(e.x,e.y,!1),Hr(),Vr(),vs(),v},styleFailed:i=>{ot("restyle").hidden=!0,i&&Ze(String(i))},palettes:En.map(({id:i,name:t})=>({id:i,name:t})),quality:()=>({level:xs.level,scale:Sc[xs.level].scale,dpr:+(bc*Sc[xs.level].scale).toFixed(2),max:bc,device:Hu,fov:+Dt.fov.toFixed(1),ao:!!(Pe&&Pe.shade),capped:xs.capped}),stats:()=>({calls:Tt.info.render.calls,triangles:Tt.info.render.triangles,frames:Si.frames,avgMs:Si.frames?+(Si.cpuMs/Si.frames).toFixed(2):0,worstMs:+Si.worstMs.toFixed(2)})};/[?&]dev(&|$)/.test(location.search)&&(window.bricks3d._dev={pace:xs,get lens(){return Pe},get seen(){return Ei},get flight(){return ai},draw:Vr,tick:Bu,sizeLens:Hr,renderer:Tt,scene:ye,camera:Dt,perf:Si,M:$e,sun:Ne,controls:me,walker:nt,LIGHT:ze,scene3:ye,get built(){return gt},get eye(){return bi},step(i){for(let t=0;t<i;t+=.05)Bu(.05);return Tt.shadowMap.needsUpdate=!0,Vr(),Tt.domElement.toDataURL("image/jpeg",.92)},get levels(){return qi}});Un({type:"boot"});})();
/*! For license information please see viewer3d.js.LEGAL.txt */
