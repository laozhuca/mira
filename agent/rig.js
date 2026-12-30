var oh=0,Za=1,ah=2;var Qa=1,co=2,bn=3,Wt=0,At=1,en=2,zn=0,mi=1,Ya=2,ja=3,$a=4,lh=5,ei=100,ch=101,hh=102,uh=103,fh=104,dh=200,ph=201,mh=202,gh=203,Ws=204,qs=205,Sh=206,vh=207,xh=208,yh=209,Mh=210,Th=211,bh=212,Eh=213,Ah=214,ho=0,uo=1,fo=2,gi=3,po=4,mo=5,go=6,So=7,el=0,Rh=1,_h=2,Gn=0,wh=1,Uh=2,Ch=3,Ih=4,Ph=5,Lh=6,Nh=7,Oa="attached",Fh="detached",tl=300,_i=301,wi=302,vo=303,xo=304,ss=306,Sn=1e3,mn=1001,ti=1002,bt=1003,yo=1004;var Ui=1005;var Lt=1006,cr=1007;var un=1008;var En=1009,nl=1010,il=1011,hr=1012,Mo=1013,ri=1014,tn=1015,ur=1016,To=1017,bo=1018,Ci=1020,rl=35902,sl=1021,ol=1022,Zt=1023,al=1024,ll=1025,pi=1026,Si=1027,Eo=1028,Ao=1029,cl=1030,Ro=1031;var _o=1033,os=33776,as=33777,ls=33778,cs=33779,wo=35840,Uo=35841,Co=35842,Io=35843,Po=36196,Lo=37492,No=37496,Fo=37808,Do=37809,Vo=37810,Oo=37811,Bo=37812,ko=37813,Ko=37814,zo=37815,Go=37816,Wo=37817,qo=37818,Ho=37819,Xo=37820,Jo=37821,hs=36492,Zo=36494,Qo=36495,hl=36283,Yo=36284,jo=36285,$o=36286;var vi=2300,xi=2301,Gs=2302,Ba=2400,ka=2401,Ka=2402,Dh=2500;var ul=0,us=1,fr=2,Vh=3200,Oh=3201;var fl=0,Bh=1,Wn="",ft="srgb",Et="srgb-linear",Pr="linear",rt="srgb";var di=7680;var za=519,kh=512,Kh=513,zh=514,dl=515,Gh=516,Wh=517,qh=518,Hh=519,Hs=35044;var pl="300 es",gn=2e3,Lr=2001;var Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ec=1234567,Cr=Math.PI/180,yi=180/Math.PI;function hn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function ml(r,e){return(r%e+e)%e}function sf(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function of(r,e,t){return r!==e?(t-r)/(e-r):0}function Ir(r,e,t){return(1-t)*r+t*e}function af(r,e,t,n){return Ir(r,e,1-Math.exp(-t*n))}function lf(r,e=1){return e-Math.abs(ml(r,e*2)-e)}function cf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function hf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function uf(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ff(r,e){return r+Math.random()*(e-r)}function df(r){return r*(.5-Math.random())}function pf(r){r!==void 0&&(Ec=r);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mf(r){return r*Cr}function gf(r){return r*yi}function Sf(r){return(r&r-1)===0&&r!==0}function vf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function xf(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yf(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*p,a*c);break;case"YXY":r.set(l*p,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function it(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var An={DEG2RAD:Cr,RAD2DEG:yi,generateUUID:hn,clamp:Ge,euclideanModulo:ml,mapLinear:sf,inverseLerp:of,lerp:Ir,damp:af,pingpong:lf,smoothstep:cf,smootherstep:hf,randInt:uf,randFloat:ff,randFloatSpread:df,seededRandom:pf,degToRad:mf,radToDeg:gf,isPowerOfTwo:Sf,ceilPowerOfTwo:vf,floorPowerOfTwo:xf,setQuaternionFromProperEuler:yf,normalize:it,denormalize:cn},We=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],S=i[0],m=i[3],d=i[6],E=i[1],b=i[4],x=i[7],w=i[2],R=i[5],_=i[8];return s[0]=o*S+a*E+l*w,s[3]=o*m+a*b+l*R,s[6]=o*d+a*x+l*_,s[1]=c*S+u*E+h*w,s[4]=c*m+u*b+h*R,s[7]=c*d+u*x+h*_,s[2]=f*S+p*E+g*w,s[5]=f*m+p*b+g*R,s[8]=f*d+p*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=h*S,e[1]=(i*c-u*n)*S,e[2]=(a*n-i*o)*S,e[3]=f*S,e[4]=(u*t-i*l)*S,e[5]=(i*s-a*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(da.makeScale(e,t)),this}rotate(e){return this.premultiply(da.makeRotation(-e)),this}translate(e,t){return this.premultiply(da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},da=new De;function gl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ji(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xh(){let r=ji("canvas");return r.style.display="block",r}var Ac={};function si(r){r in Ac||(Ac[r]=!0,console.warn(r))}function Jh(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Zh(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qh(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rc=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let r={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Et]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:Rc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Rc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),r}var Xe=Mf();function Fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Oi,Xs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=ji("canvas")),Oi.width=e.width,Oi.height=e.height;let n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Fn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tf=0,$i=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(pa(i[o].image)):s.push(pa(i[o]))}else s=pa(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function pa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,vt=class r extends Dn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=mn,i=mn,s=Lt,o=un,a=Zt,l=En,c=r.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=hn(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case ti:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case ti:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=tl;vt.DEFAULT_ANISOTROPY=1;var je=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(p+1)/2,w=(d+1)/2,R=(u+f)/4,_=(h+S)/4,I=(g+m)/4;return b>x&&b>w?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=R/n,s=_/n):x>w?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=R/i,s=I/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=_/s,i=I/s),this.set(n,i,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-S)*(h-S)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-S)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Js=class extends Dn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new vt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Js{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zs=class extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bt,this.minFilter=bt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],p=s[o+1],g=s[o+2],S=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=S;return}if(h!==S||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*S,E=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let w=Math.sqrt(b),R=Math.atan2(w,d*E);m=Math.sin(m*R)/w,a=Math.sin(a*R)/w}let x=a*E;if(l=l*m+f*x,c=c*m+p*x,u=u*m+g*x,h=h*m+S*x,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new P,wc=new St,qt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(s,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),ys.subVectors(this.max,Tr),Bi.subVectors(e.a,Tr),ki.subVectors(e.b,Tr),Ki.subVectors(e.c,Tr),Xn.subVectors(ki,Bi),Jn.subVectors(Ki,ki),ci.subVectors(Bi,Ki);let t=[0,-Xn.z,Xn.y,0,-Jn.z,Jn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,Jn.z,0,-Jn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-Jn.y,Jn.x,0,-ci.y,ci.x,0];return!ga(t,Bi,ki,Ki,ys)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,Bi,ki,Ki,ys))?!1:(Ms.crossVectors(Xn,Jn),t=[Ms.x,Ms.y,Ms.z],ga(t,Bi,ki,Ki,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new P,new P,new P,new P,new P,new P,new P,new P],on=new P,xs=new qt,Bi=new P,ki=new P,Ki=new P,Xn=new P,Jn=new P,ci=new P,Tr=new P,ys=new P,Ms=new P,hi=new P;function ga(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){hi.fromArray(r,s);let a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),u=n.dot(hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ef=new qt,br=new P,Sa=new P,Vt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ef.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Sa)),this.expandByPoint(br.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new P,va=new P,Ts=new P,Zn=new P,xa=new P,bs=new P,ya=new P,Mi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){va.copy(e).add(t).multiplyScalar(.5),Ts.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(va);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ts),a=Zn.dot(this.direction),l=-Zn.dot(Ts),c=Zn.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let S=1/u;h*=S,f*=S,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(va).addScaledVector(Ts,f),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,s){xa.subVectors(t,e),bs.subVectors(n,e),ya.crossVectors(xa,bs);let o=this.direction.dot(ya),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,e);let l=a*this.direction.dot(bs.crossVectors(Zn,bs));if(l<0)return null;let c=a*this.direction.dot(xa.cross(Zn));if(c<0||l+c>o)return null;let u=-a*Zn.dot(ya);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,n,i,s,o,a,l,c,u,h,f,p,g,S,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,p,g,S,m)}set(e,t,n,i,s,o,a,l,c,u,h,f,p,g,S,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,S=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-S*c,t[9]=-a*l,t[2]=S-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,S=c*h;t[0]=f+S*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=S+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,S=c*h;t[0]=f-S*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=S-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,S=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+S,t[1]=l*h,t[5]=S*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*u,t[4]=S-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-S*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+S,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=S*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Af,e,Rf)}lookAt(e,t,n){let i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(n,Kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(n,Kt)),Qn.normalize(),Es.crossVectors(Kt,Qn),i[0]=Qn.x,i[4]=Es.x,i[8]=Kt.x,i[1]=Qn.y,i[5]=Es.y,i[9]=Kt.y,i[2]=Qn.z,i[6]=Es.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],S=n[6],m=n[10],d=n[14],E=n[3],b=n[7],x=n[11],w=n[15],R=i[0],_=i[4],I=i[8],T=i[12],y=i[1],C=i[5],k=i[9],V=i[13],K=i[2],Z=i[6],z=i[10],j=i[14],G=i[3],ne=i[7],ce=i[11],ye=i[15];return s[0]=o*R+a*y+l*K+c*G,s[4]=o*_+a*C+l*Z+c*ne,s[8]=o*I+a*k+l*z+c*ce,s[12]=o*T+a*V+l*j+c*ye,s[1]=u*R+h*y+f*K+p*G,s[5]=u*_+h*C+f*Z+p*ne,s[9]=u*I+h*k+f*z+p*ce,s[13]=u*T+h*V+f*j+p*ye,s[2]=g*R+S*y+m*K+d*G,s[6]=g*_+S*C+m*Z+d*ne,s[10]=g*I+S*k+m*z+d*ce,s[14]=g*T+S*V+m*j+d*ye,s[3]=E*R+b*y+x*K+w*G,s[7]=E*_+b*C+x*Z+w*ne,s[11]=E*I+b*k+x*z+w*ce,s[15]=E*T+b*V+x*j+w*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],S=e[7],m=e[11],d=e[15];return g*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*p-n*l*p)+S*(+t*l*p-t*c*f+s*o*f-i*o*p+i*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+d*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],S=e[13],m=e[14],d=e[15],E=h*m*c-S*f*c+S*l*p-a*m*p-h*l*d+a*f*d,b=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,x=u*S*c-g*h*c+g*a*p-o*S*p-u*a*d+o*h*d,w=g*h*l-u*S*l-g*a*f+o*S*f+u*a*m-o*h*m,R=t*E+n*b+i*x+s*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/R;return e[0]=E*_,e[1]=(S*f*s-h*m*s-S*i*p+n*m*p+h*i*d-n*f*d)*_,e[2]=(a*m*s-S*l*s+S*i*c-n*m*c-a*i*d+n*l*d)*_,e[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*p-n*l*p)*_,e[4]=b*_,e[5]=(u*m*s-g*f*s+g*i*p-t*m*p-u*i*d+t*f*d)*_,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*d-t*l*d)*_,e[7]=(o*f*s-u*l*s+u*i*c-t*f*c-o*i*p+t*l*p)*_,e[8]=x*_,e[9]=(g*h*s-u*S*s-g*n*p+t*S*p+u*n*d-t*h*d)*_,e[10]=(o*S*s-g*a*s+g*n*c-t*S*c-o*n*d+t*a*d)*_,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*_,e[12]=w*_,e[13]=(u*S*i-g*h*i+g*n*f-t*S*f-u*n*m+t*h*m)*_,e[14]=(g*a*i-o*S*i-g*n*l+t*S*l+o*n*m-t*a*m)*_,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*_,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,S=o*u,m=o*h,d=a*h,E=l*c,b=l*u,x=l*h,w=n.x,R=n.y,_=n.z;return i[0]=(1-(S+d))*w,i[1]=(p+x)*w,i[2]=(g-b)*w,i[3]=0,i[4]=(p-x)*R,i[5]=(1-(f+d))*R,i[6]=(m+E)*R,i[7]=0,i[8]=(g+b)*_,i[9]=(m-E)*_,i[10]=(1-(f+S))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=zi.set(i[0],i[1],i[2]).length(),o=zi.set(i[4],i[5],i[6]).length(),a=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],an.copy(this);let c=1/s,u=1/o,h=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=h,an.elements[9]*=h,an.elements[10]*=h,t.setFromRotationMatrix(an),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=gn){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(a===gn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Lr)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=gn){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),f=(t+e)*c,p=(n+i)*u,g,S;if(a===gn)g=(o+s)*h,S=-2*h;else if(a===Lr)g=s*h,S=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=S,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new P,an=new Fe,Af=new P(0,0,0),Rf=new P(1,1,1),Qn=new P,Es=new P,Kt=new P,Uc=new Fe,Cc=new St,Ht=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,Ic=new P,Gi=new St,Cn=new Fe,As=new P,Er=new P,wf=new P,Uf=new St,Pc=new P(1,0,0),Lc=new P(0,1,0),Nc=new P(0,0,1),Fc={type:"added"},Cf={type:"removed"},Wi={type:"childadded",child:null},Ma={type:"childremoved",child:null},lt=class r extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Ht,n=new St,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new De}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Nc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Er,As,this.up):Cn.lookAt(As,Er,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Gi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new P(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new P,In=new P,Ta=new P,Pn=new P,qi=new P,Hi=new P,Dc=new P,ba=new P,Ea=new P,Aa=new P,Ra=new je,_a=new je,wa=new je,$n=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ln.subVectors(e,t),i.cross(ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ln.subVectors(i,t),In.subVectors(n,t),Ta.subVectors(e,t);let o=ln.dot(ln),a=ln.dot(In),l=ln.dot(Ta),c=In.dot(In),u=In.dot(Ta),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pn.x),l.addScaledVector(o,Pn.y),l.addScaledVector(a,Pn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ra.setScalar(0),_a.setScalar(0),wa.setScalar(0),Ra.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ra,s.x),o.addScaledVector(_a,s.y),o.addScaledVector(wa,s.z),o}static isFrontFacing(e,t,n,i){return ln.subVectors(n,t),In.subVectors(e,t),ln.cross(In).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),In.subVectors(this.a,this.b),ln.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;qi.subVectors(i,n),Hi.subVectors(s,n),ba.subVectors(e,n);let l=qi.dot(ba),c=Hi.dot(ba);if(l<=0&&c<=0)return t.copy(n);Ea.subVectors(e,i);let u=qi.dot(Ea),h=Hi.dot(Ea);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(qi,o);Aa.subVectors(e,s);let p=qi.dot(Aa),g=Hi.dot(Aa);if(g>=0&&p<=g)return t.copy(s);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Hi,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Dc.subVectors(s,i),a=(h-u)/(h-u+(p-g)),t.copy(i).addScaledVector(Dc,a);let d=1/(m+S+f);return o=S*d,a=f*d,t.copy(n).addScaledVector(qi,o).addScaledVector(Hi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Ua(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=ml(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ua(o,s,e+1/3),this.g=Ua(o,s,e),this.b=Ua(o,s,e-1/3)}return Xe.toWorkingColorSpace(this,i),this}setStyle(e,t=ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=Yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Xe.fromWorkingColorSpace(wt.copy(this),e),Math.round(Ge(wt.r*255,0,255))*65536+Math.round(Ge(wt.g*255,0,255))*256+Math.round(Ge(wt.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(wt.copy(this),t);let n=wt.r,i=wt.g,s=wt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=ft){Xe.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,i=wt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Rs);let n=Ir(Yn.h,Rs.h,t),i=Ir(Yn.s,Rs.s,t),s=Ir(Yn.l,Rs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Re;Re.NAMES=Yh;var If=0,Nt=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=mi,this.side=Wt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ws,this.blendDst=qs,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Wt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ws&&(n.blendSrc=this.blendSrc),this.blendDst!==qs&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends Nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new P,_s=new We,Pf=0,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hs,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hs&&(e.usage=this.usage),e}};var Dr=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lf=0,$t=new Fe,Ca=new lt,Xi=new P,zt=new qt,Ar=new qt,Mt=new P,Ot=class r extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gl(e)?Vr:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new De().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(zt.min,Ar.min),zt.expandByPoint(Mt),Mt.addVectors(zt.max,Ar.max),zt.expandByPoint(Mt)):(zt.expandByPoint(Ar.min),zt.expandByPoint(Ar.max))}zt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Mt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mt.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(e,c),Mt.add(Xi)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let c=new P,u=new P,h=new P,f=new We,p=new We,g=new We,S=new P,m=new P;function d(I,T,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(S.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[I].add(S),a[T].add(S),a[y].add(S),l[I].add(m),l[T].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,T=E.length;I<T;++I){let y=E[I],C=y.start,k=y.count;for(let V=C,K=C+k;V<K;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new P,x=new P,w=new P,R=new P;function _(I){w.fromBufferAttribute(i,I),R.copy(w);let T=a[I];b.copy(T),b.sub(w.multiplyScalar(w.dot(T))).normalize(),x.crossVectors(R,T);let C=x.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,C)}for(let I=0,T=E.length;I<T;++I){let y=E[I],C=y.start,k=y.count;for(let V=C,K=C+k;V<K;V+=3)_(e.getX(V+0)),_(e.getX(V+1)),_(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),S=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vc=new Fe,ui=new Mi,ws=new Vt,Oc=new P,Us=new P,Cs=new P,Is=new P,Ia=new P,Ps=new P,Bc=new P,Ls=new P,ut=class extends lt{constructor(e=new Ot,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ps.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ia.fromBufferAttribute(h,e),o?Ps.addScaledVector(Ia,u):Ps.addScaledVector(Ia.sub(t),u))}t.add(Ps)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(s),ui.copy(e.ray).recast(e.near),!(ws.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ws,Oc)===null||ui.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Vc.copy(s).invert(),ui.copy(e.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,w=b;x<w;x+=3){let R=a.getX(x),_=a.getX(x+1),I=a.getX(x+2);i=Ns(this,d,e,n,c,u,h,R,_,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let E=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);i=Ns(this,o,e,n,c,u,h,E,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=f.length;g<S;g++){let m=f[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,w=b;x<w;x+=3){let R=x,_=x+1,I=x+2;i=Ns(this,d,e,n,c,u,h,R,_,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let E=m,b=m+1,x=m+2;i=Ns(this,o,e,n,c,u,h,E,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Nf(r,e,t,n,i,s,o,a){let l;if(e.side===At?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Wt,a),l===null)return null;Ls.copy(a),Ls.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ls);return c<t.near||c>t.far?null:{distance:c,point:Ls.clone(),object:r}}function Ns(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Us),r.getVertexPosition(l,Cs),r.getVertexPosition(c,Is);let u=Nf(r,e,t,n,Us,Cs,Is,Bc);if(u){let h=new P;$n.getBarycoord(Bc,Us,Cs,Is,h),i&&(u.uv=$n.getInterpolatedAttribute(i,a,l,c,h,new We)),s&&(u.uv1=$n.getInterpolatedAttribute(s,a,l,c,h,new We)),o&&(u.normal=$n.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};$n.getNormal(Us,Cs,Is,f.normal),u.face=f,u.barycoord=h}return u}var er=class r extends Ot{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function g(S,m,d,E,b,x,w,R,_,I,T){let y=x/_,C=w/I,k=x/2,V=w/2,K=R/2,Z=_+1,z=I+1,j=0,G=0,ne=new P;for(let ce=0;ce<z;ce++){let ye=ce*C-V;for(let Le=0;Le<Z;Le++){let He=Le*y-k;ne[S]=He*E,ne[m]=ye*b,ne[d]=K,c.push(ne.x,ne.y,ne.z),ne[S]=0,ne[m]=0,ne[d]=R>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Le/_),h.push(1-ce/I),j+=1}}for(let ce=0;ce<I;ce++)for(let ye=0;ye<_;ye++){let Le=f+ye+Z*ce,He=f+ye+Z*(ce+1),X=f+(ye+1)+Z*(ce+1),te=f+(ye+1)+Z*ce;l.push(Le,He,te),l.push(He,X,te),G+=6}a.addGroup(p,G,T),p+=G,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ct(r){let e={};for(let t=0;t<r.length;t++){let n=Ii(r[t]);for(let i in n)e[i]=n[i]}return e}function Ff(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Sl(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var jh={clone:Ii,merge:Ct},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Nt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new P,kc=new We,Kc=new We,mt=class extends Or{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yi*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,kc,Kc),t.subVectors(Kc,kc)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,Zi=1,Qs=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(Ji,Zi,e,t);i.layers=this.layers,this.add(i);let s=new mt(Ji,Zi,e,t);s.layers=this.layers,this.add(s);let o=new mt(Ji,Zi,e,t);o.layers=this.layers,this.add(o);let a=new mt(Ji,Zi,e,t);a.layers=this.layers,this.add(a);let l=new mt(Ji,Zi,e,t);l.layers=this.layers,this.add(l);let c=new mt(Ji,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends vt{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:_i,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Lt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:zn});s.uniforms.tEquirect.value=t;let o=new ut(i,s),a=t.minFilter;return t.minFilter===un&&(t.minFilter=Lt),new Qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Gt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hs,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pt=new P,ir=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var zc=new P,Gc=new je,Wc=new je,Bf=new P,qc=new Fe,Fs=new P,Pa=new Vt,Hc=new Fe,La=new Mi,Kr=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oa,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fs),this.boundingBox.expandByPoint(Fs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fs),this.boundingSphere.expandByPoint(Fs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1&&(Hc.copy(i).invert(),La.copy(e.ray).applyMatrix4(Hc),!(this.boundingBox!==null&&La.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,La)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gc.fromBufferAttribute(i.attributes.skinIndex,e),Wc.fromBufferAttribute(i.attributes.skinWeight,e),zc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Wc.getComponent(s);if(o!==0){let a=Gc.getComponent(s);qc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bf.copy(zc).applyMatrix4(qc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},rr=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends vt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=bt,u=bt,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xc=new Fe,kf=new Fe,Gr=class r{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:kf;Xc.multiplyMatrices(a,t[s]),Xc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zr(t,e,e,Zt,tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new rr),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ni=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new Fe,Jc=new Fe,Ds=[],Zc=new qt,Kf=new Fe,Rr=new ut,_r=new Vt,Wr=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Zc.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Zc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),_r.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qi),Jc.multiplyMatrices(n,Qi),Rr.matrixWorld=Jc,Rr.raycast(e,Ds);for(let o=0,a=Ds.length;o<a;o++){let l=Ds[o];l.instanceId=s,l.object=this,t.push(l)}Ds.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(i*this.count),i,this.count,Eo,tn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Na=new P,zf=new P,Gf=new De,pn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Na.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Na),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gf.getNormalMatrix(e),i=this.coplanarPoint(Na).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Vt,Vs=new P,sr=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,s=new pn,o=new pn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],p=i[8],g=i[9],S=i[10],m=i[11],d=i[12],E=i[13],b=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,m-p,x-d).normalize(),n[1].setComponents(l+s,f+c,m+p,x+d).normalize(),n[2].setComponents(l+o,f+u,m+g,x+E).normalize(),n[3].setComponents(l-o,f-u,m-g,x-E).normalize(),n[4].setComponents(l-a,f-h,m-S,x-b).normalize(),t===gn)n[5].setComponents(l+a,f+h,m+S,x+b).normalize();else if(t===Lr)n[5].setComponents(a,h,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Vs.x=i.normal.x>0?e.max.x:e.min.x,Vs.y=i.normal.y>0?e.max.y:e.min.y,Vs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var or=class extends Nt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},js=new P,$s=new P,Qc=new Fe,wr=new Mi,Os=new Vt,Fa=new P,Yc=new P,Ti=class extends lt{constructor(e=new Ot,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)js.fromBufferAttribute(t,i-1),$s.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=js.distanceTo($s);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Os.radius+=s,e.ray.intersectsSphere(Os)===!1)return;Qc.copy(i).invert(),wr.copy(e.ray).applyMatrix4(Qc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){let d=u.getX(S),E=u.getX(S+1),b=Bs(this,e,wr,l,d,E,S);b&&t.push(b)}if(this.isLineLoop){let S=u.getX(g-1),m=u.getX(p),d=Bs(this,e,wr,l,S,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){let d=Bs(this,e,wr,l,S,S+1,S);d&&t.push(d)}if(this.isLineLoop){let S=Bs(this,e,wr,l,g-1,p,g-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Bs(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(js.fromBufferAttribute(a,i),$s.fromBufferAttribute(a,s),t.distanceSqToSegment(js,$s,Fa,Yc)>n)return;Fa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Fa);if(!(c<e.near||c>e.far))return{distance:c,point:Yc.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var jc=new P,$c=new P,qr=class extends Ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)jc.fromBufferAttribute(t,i),$c.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jc.distanceTo($c);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hr=class extends Ti{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ar=class extends Nt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new Fe,Ga=new Mi,ks=new Vt,Ks=new P,Xr=class extends lt{constructor(e=new Ot,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(i),ks.radius+=s,e.ray.intersectsSphere(ks)===!1)return;eh.copy(i).invert(),Ga.copy(e.ray).applyMatrix4(eh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,S=p;g<S;g++){let m=c.getX(g);Ks.fromBufferAttribute(h,m),th(Ks,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,S=p;g<S;g++)Ks.fromBufferAttribute(h,g),th(Ks,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function th(r,e,t,n,i,s,o){let a=Ga.distanceSqToPoint(r);if(a<t){let l=new P;Ga.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends vt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zr=class extends vt{constructor(e,t,n,i,s,o,a,l,c,u=pi){if(u!==pi&&u!==Si)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===pi&&(n=ri),n===void 0&&u===Si&&(n=Ci),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=l!==void 0?l:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Qr=class r extends Ot{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,S=[],m=n/2,d=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function E(){let x=new P,w=new P,R=0,_=(t-e)/n;for(let I=0;I<=s;I++){let T=[],y=I/s,C=y*(t-e)+e;for(let k=0;k<=i;k++){let V=k/i,K=V*l+a,Z=Math.sin(K),z=Math.cos(K);w.x=C*Z,w.y=-y*n+m,w.z=C*z,h.push(w.x,w.y,w.z),x.set(Z,_,z).normalize(),f.push(x.x,x.y,x.z),p.push(V,1-y),T.push(g++)}S.push(T)}for(let I=0;I<i;I++)for(let T=0;T<s;T++){let y=S[T][I],C=S[T+1][I],k=S[T+1][I+1],V=S[T][I+1];(e>0||T!==0)&&(u.push(y,C,V),R+=3),(t>0||T!==s-1)&&(u.push(C,k,V),R+=3)}c.addGroup(d,R,0),d+=R}function b(x){let w=g,R=new We,_=new P,I=0,T=x===!0?e:t,y=x===!0?1:-1;for(let k=1;k<=i;k++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let C=g;for(let k=0;k<=i;k++){let K=k/i*l+a,Z=Math.cos(K),z=Math.sin(K);_.x=T*z,_.y=m*y,_.z=T*Z,h.push(_.x,_.y,_.z),f.push(0,y,0),R.x=Z*.5+.5,R.y=z*.5*y+.5,p.push(R.x,R.y),g++}for(let k=0;k<i;k++){let V=w+k,K=C+k;x===!0?u.push(K,K+1,V):u.push(K+1,K,V),I+=3}c.addGroup(d,I,x===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class r extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],S=[],m=[];for(let d=0;d<u;d++){let E=d*f-o;for(let b=0;b<c;b++){let x=b*h-s;g.push(x,-E,0),S.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<a;E++){let b=E+c*d,x=E+c*(d+1),w=E+1+c*(d+1),R=E+1+c*d;p.push(b,x,R),p.push(x,w,R)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(S,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yr=class extends Nt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var bi=class extends Nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bt=class extends bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var eo=class extends Nt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Nt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Wf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qf(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nh(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function $h(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Vn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},no=class extends Vn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ba,endingEnd:Ba}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ka:s=e,a=2*t-n;break;case Ka:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ka:o=e,l=2*n-t;break;case Ka:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),S=g*g,m=S*g,d=-f*m+2*f*S-f*g,E=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*S+.5*g,x=p*m-p*S;for(let w=0;w!==a;++w)s[w]=d*o[u+w]+E*o[c+w]+b*o[l+w]+x*o[h+w];return s}},io=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ro=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vi:t=this.InterpolantFactoryMethodDiscrete;break;case xi:t=this.InterpolantFactoryMethodLinear;break;case Gs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return xi;case this.InterpolantFactoryMethodSmooth:return Gs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Wf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gs,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let S=t[h+g];if(S!==t[f+g]||S!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=xi;var On=class extends Jt{constructor(e,t,n){super(e,t,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=vi;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends Jt{};jr.prototype.ValueTypeName="color";var xn=class extends Jt{};xn.prototype.ValueTypeName="number";var so=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)St.slerpFlat(s,0,o,c-a,o,c,l);return s}},yn=class extends Jt{InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}};yn.prototype.ValueTypeName="quaternion";yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Jt{constructor(e,t,n){super(e,t,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=vi;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends Jt{};Mn.prototype.ValueTypeName="vector";var $r=class{constructor(e="",t=-1,n=[],i=Dh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xf(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Jt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=qf(l);l=nh(l,1,u),c=nh(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new xn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,g,S){if(p.length!==0){let m=[],d=[];$h(p,m,d,g),m.length!==0&&S.push(new h(f,m,d))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let S=0;S<f[g].morphTargets.length;S++)p[f[g].morphTargets[S]]=-1;for(let S in p){let m=[],d=[];for(let E=0;E!==f[g].morphTargets.length;++E){let b=f[g];m.push(b.time),d.push(b.morphTarget===S?1:0)}i.push(new xn(".morphTargetInfluence["+S+"]",m,d))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(Mn,p+".position",f,"pos",i),n(yn,p+".quaternion",f,"rot",i),n(Mn,p+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Hf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xn;case"vector":case"vector2":case"vector3":case"vector4":return Mn;case"color":return jr;case"quaternion":return yn;case"bool":case"boolean":return On;case"string":return Bn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Xf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hf(r.type);if(r.times===void 0){let t=[],n=[];$h(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Nn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},oo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},eu=new oo,Tn=class{constructor(e){this.manager=e!==void 0?e:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Tn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ln={},Wa=class extends Error{constructor(e,t){super(e),this.response=t}},lr=class extends Tn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Nn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ln[e]!==void 0){Ln[e].push({onLoad:t,onProgress:n,onError:i});return}Ln[e]=[],Ln[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ln[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,S=0,m=new ReadableStream({start(d){E();function E(){h.read().then(({done:b,value:x})=>{if(b)d.close();else{S+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:S,total:p});for(let R=0,_=u.length;R<_;R++){let I=u[R];I.onProgress&&I.onProgress(w)}d.enqueue(x),E()}},b=>{d.error(b)})}}});return new Response(m)}else throw new Wa(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Nn.add(e,c);let u=Ln[e];delete Ln[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ln[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ln[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ao=class extends Tn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Nn.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ji("img");function l(){u(),Nn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ei=class extends Tn{constructor(e){super(e)}load(e,t,n,i){let s=new vt,o=new ao(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ai=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},es=class extends Ai{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Da=new Fe,ih=new P,rh=new P,ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=class extends ts{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ns=class extends Ai{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new qa}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sh=new Fe,Ur=new P,Va=new P,Ha=class extends ts{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ur),Va.copy(n.position),Va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Va),n.updateMatrixWorld(),i.makeTranslation(-Ur.x,-Ur.y,-Ur.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}},is=class extends Ai{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ha}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends Or{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xa=class extends ts{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kn=class extends Ai{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Kn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rs=class extends Tn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Nn.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Nn.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Nn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Nn.add(e,l),s.manager.itemStart(e)}};var lo=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var vl="\\[\\]\\.:\\/",Jf=new RegExp("["+vl+"]","g"),xl="[^"+vl+"]",Zf="[^"+vl.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",xl),Yf=/(WCOD+)?/.source.replace("WCOD",Zf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),ed=new RegExp("^"+Qf+Yf+jf+$f+"$"),td=["material","materials","bones","map"],Ja=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(e){let t=ed.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);td.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Ja;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);function yl(r,e,t,n){let i=nd(n);switch(t){case sl:return r*e;case al:return r*e;case ll:return r*e*2;case Eo:return r*e/i.components*i.byteLength;case Ao:return r*e/i.components*i.byteLength;case cl:return r*e*2/i.components*i.byteLength;case Ro:return r*e*2/i.components*i.byteLength;case ol:return r*e*3/i.components*i.byteLength;case Zt:return r*e*4/i.components*i.byteLength;case _o:return r*e*4/i.components*i.byteLength;case os:case as:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ls:case cs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uo:case Io:return Math.max(r,16)*Math.max(e,8)/4;case wo:case Co:return Math.max(r,8)*Math.max(e,8)/2;case Po:case Lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case No:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case hs:case Zo:case Qo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case hl:case Yo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case jo:case $o:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nd(r){switch(r){case En:case nl:return{byteLength:1,components:1};case hr:case il:case ur:return{byteLength:2,components:1};case To:case bo:return{byteLength:2,components:4};case ri:case Mo:case tn:return{byteLength:4,components:1};case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Eu(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rd(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],S=h[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,h[f]=S)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let S=h[p];r.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:sd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:Sd,iridescence_fragment:vd,bumpmap_pars_fragment:xd,clipping_planes_fragment:yd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Td,clipping_planes_vertex:bd,color_fragment:Ed,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:_d,common:wd,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Id,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Nd,colorspace_fragment:Fd,colorspace_pars_fragment:Dd,envmap_fragment:Vd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:Yd,envmap_vertex:Kd,fog_vertex:zd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:qd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Qd,lights_toon_fragment:jd,lights_toon_pars_fragment:$d,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:rp,lights_fragment_maps:sp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:dp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:Sp,morphcolor_vertex:vp,morphnormal_vertex:xp,morphtarget_pars_vertex:yp,morphtarget_vertex:Mp,normal_fragment_begin:Tp,normal_fragment_maps:bp,normal_pars_fragment:Ep,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Np,project_vertex:Fp,dithering_fragment:Dp,dithering_pars_fragment:Vp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Kp,shadowmap_vertex:zp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:qp,skinning_vertex:Hp,skinnormal_vertex:Xp,specularmap_fragment:Jp,specularmap_pars_fragment:Zp,tonemapping_fragment:Qp,tonemapping_pars_fragment:Yp,transmission_fragment:jp,transmission_pars_fragment:$p,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:rm,background_frag:sm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:dm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:Sm,meshbasic_vert:vm,meshbasic_frag:xm,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:Tm,meshmatcap_frag:bm,meshnormal_vert:Em,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:_m,meshphysical_vert:wm,meshphysical_frag:Um,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Nm,shadow_frag:Fm,sprite_vert:Dm,sprite_frag:Vm},re={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Rn={basic:{uniforms:Ct([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ct([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ct([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ct([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ct([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Re(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ct([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ct([re.points,re.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ct([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ct([re.common,re.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ct([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ct([re.sprite,re.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Ct([re.common,re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Ct([re.lights,re.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Rn.physical={uniforms:Ct([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var ea={r:0,b:0,g:0},Pi=new Ht,Om=new Fe;function Bm(r,e,t,n,i,s,o){let a=new Re(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function S(b){let x=!1,w=g(b);w===null?d(a,l):w&&w.isColor&&(d(w,1),x=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(b,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===ss)?(u===void 0&&(u=new ut(new er(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Ii(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,_,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(x.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Pi)),u.material.toneMapped=Xe.getTransfer(w.colorSpace)!==rt,(h!==w||f!==w.version||p!==r.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,p=r.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ut(new ii(2,2),new Xt({name:"BackgroundMaterial",uniforms:Ii(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,p=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,x){b.getRGB(ea,Sl(r)),n.buffers.color.setClear(ea.r,ea.g,ea.b,x,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:S,addToRenderList:m,dispose:E}}function km(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(y,C,k,V,K){let Z=!1,z=h(V,k,C);s!==z&&(s=z,c(s.object)),Z=p(y,V,k,K),Z&&g(y,V,k,K),K!==null&&e.update(K,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(y,C,k,V),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function u(y){return r.deleteVertexArray(y)}function h(y,C,k){let V=k.wireframe===!0,K=n[y.id];K===void 0&&(K={},n[y.id]=K);let Z=K[C.id];Z===void 0&&(Z={},K[C.id]=Z);let z=Z[V];return z===void 0&&(z=f(l()),Z[V]=z),z}function f(y){let C=[],k=[],V=[];for(let K=0;K<t;K++)C[K]=0,k[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,C,k,V){let K=s.attributes,Z=C.attributes,z=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let ce=K[G],ye=Z[G];if(ye===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;z++}return s.attributesNum!==z||s.index!==V}function g(y,C,k,V){let K={},Z=C.attributes,z=0,j=k.getAttributes();for(let G in j)if(j[G].location>=0){let ce=Z[G];ce===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));let ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),K[G]=ye,z++}s.attributes=K,s.attributesNum=z,s.index=V}function S(){let y=s.newAttributes;for(let C=0,k=y.length;C<k;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){let k=s.newAttributes,V=s.enabledAttributes,K=s.attributeDivisors;k[y]=1,V[y]===0&&(r.enableVertexAttribArray(y),V[y]=1),K[y]!==C&&(r.vertexAttribDivisor(y,C),K[y]=C)}function E(){let y=s.newAttributes,C=s.enabledAttributes;for(let k=0,V=C.length;k<V;k++)C[k]!==y[k]&&(r.disableVertexAttribArray(k),C[k]=0)}function b(y,C,k,V,K,Z,z){z===!0?r.vertexAttribIPointer(y,C,k,K,Z):r.vertexAttribPointer(y,C,k,V,K,Z)}function x(y,C,k,V){S();let K=V.attributes,Z=k.getAttributes(),z=C.defaultAttributeValues;for(let j in Z){let G=Z[j];if(G.location>=0){let ne=K[j];if(ne===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let ce=ne.normalized,ye=ne.itemSize,Le=e.get(ne);if(Le===void 0)continue;let He=Le.buffer,X=Le.type,te=Le.bytesPerElement,de=X===r.INT||X===r.UNSIGNED_INT||ne.gpuType===Mo;if(ne.isInterleavedBufferAttribute){let ie=ne.data,Te=ie.stride,ze=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Q=0;Q<G.locationSize;Q++)d(G.location+Q,ie.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);r.bindBuffer(r.ARRAY_BUFFER,He);for(let Q=0;Q<G.locationSize;Q++)b(G.location+Q,ye/G.locationSize,X,ce,Te*te,(ze+ye/G.locationSize*Q)*te,de)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)d(G.location+ie,ne.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie);r.bindBuffer(r.ARRAY_BUFFER,He);for(let ie=0;ie<G.locationSize;ie++)b(G.location+ie,ye/G.locationSize,X,ce,ye*te,ye/G.locationSize*ie*te,de)}}else if(z!==void 0){let ce=z[j];if(ce!==void 0)switch(ce.length){case 2:r.vertexAttrib2fv(G.location,ce);break;case 3:r.vertexAttrib3fv(G.location,ce);break;case 4:r.vertexAttrib4fv(G.location,ce);break;default:r.vertexAttrib1fv(G.location,ce)}}}}E()}function w(){I();for(let y in n){let C=n[y];for(let k in C){let V=C[k];for(let K in V)u(V[K].object),delete V[K];delete C[k]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let k in C){let V=C[k];for(let K in V)u(V[K].object),delete V[K];delete C[k]}delete n[y.id]}function _(y){for(let C in n){let k=n[C];if(k[y.id]===void 0)continue;let V=k[y.id];for(let K in V)u(V[K].object),delete V[K];delete k[y.id]}}function I(){T(),o=!0,s!==i&&(s=i,c(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function Km(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let S=0;S<h;S++)g+=u[S]*f[S];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Zt&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let I=_===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==En&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==tn&&!I)}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),E=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:w,maxSamples:R}}function Gm(r){let e=this,t=null,n=0,i=!1,s=!1,o=new pn,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,S=h.clipIntersection,m=h.clipShadows,d=r.get(h);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{let E=s?0:n,b=E*4,x=d.clippingState||null;l.value=x,x=u(g,f,b,p);for(let w=0;w!==b;++w)x[w]=t[w];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let S=h!==null?h.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let d=p+S*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,x=p;b!==S;++b,x+=4)o.copy(h[b]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function Wm(r){let e=new WeakMap;function t(o,a){return a===vo?o.mapping=_i:a===xo&&(o.mapping=wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vo||a===xo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ys(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var pr=4,tu=[.125,.215,.35,.446,.526,.582],Fi=20,Ml=new Ri,nu=new Re,Tl=null,bl=0,El=0,Al=!1,Ni=(1+Math.sqrt(5))/2,dr=1/Ni,iu=[new P(-Ni,dr,0),new P(Ni,dr,0),new P(-dr,0,Ni),new P(dr,0,Ni),new P(0,Ni,-dr),new P(0,Ni,dr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],qm=new P,ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=qm}=s;Tl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,bl,El),this._renderer.xr.enabled=Al,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:ur,format:Zt,colorSpace:Et,depthBuffer:!1},i=ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(s)),this._blurMaterial=Xm(s,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,i,s){let l=new mt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(nu),h.toneMapping=Gn,h.autoClear=!1;let g=new Ft({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),S=new ut(new er,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(nu),m=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):b===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));let x=this._cubeSize;ta(i,b*x,E>2?x:0,x,x),h.setRenderTarget(i),m&&h.render(S,l),h.render(e,l)}S.geometry.dispose(),S.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===_i||e.mapping===wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=iu[(i-s-1)%iu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ut(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),S=s/g,m=isFinite(s)?1+Math.floor(u*S):Fi;m>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let d=[],E=0;for(let _=0;_<Fi;++_){let I=_/S,T=Math.exp(-I*I/2);d.push(T),_===0?E+=T:_<m&&(E+=2*T)}for(let _=0;_<d.length;_++)d[_]=d[_]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let x=this._sizeLods[i],w=3*x*(i>b-pr?i-b+pr:0),R=4*(this._cubeSize-x);ta(t,w,R,3*x,2*x),l.setRenderTarget(t),l.render(h,Ml)}};function Hm(r){let e=[],t=[],n=[],i=r,s=r-pr+1+tu.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-pr?l=tu[o-r+pr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,S=3,m=2,d=1,E=new Float32Array(S*g*p),b=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let R=0;R<p;R++){let _=R%3*2/3-1,I=R>2?0:-1,T=[_,I,0,_+2/3,I,0,_+2/3,I+1,0,_,I,0,_+2/3,I+1,0,_,I+1,0];E.set(T,S*g*R),b.set(f,m*g*R);let y=[R,R,R,R,R,R];x.set(y,d*g*R)}let w=new Ot;w.setAttribute("position",new gt(E,S)),w.setAttribute("uv",new gt(b,m)),w.setAttribute("faceIndex",new gt(x,d)),e.push(w),i>pr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ru(r,e,t){let n=new vn(r,e,t);return n.texture.mapping=ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Xm(r,e,t){let n=new Float32Array(Fi),i=new P(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function su(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ou(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function Jm(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vo||l===xo,u=l===_i||l===wi;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ia(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(t===null&&(t=new ia(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Zm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&si("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qm(r,e,t,n){let i={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],r.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,S=0;if(p!==null){let E=p.array;S=p.version;for(let b=0,x=E.length;b<x;b+=3){let w=E[b+0],R=E[b+1],_=E[b+2];f.push(w,R,R,_,_,w)}}else if(g!==void 0){let E=g.array;S=g.version;for(let b=0,x=E.length/3-1;b<x;b+=3){let w=b+0,R=b+1,_=b+2;f.push(w,R,R,_,_,w)}}else return;let m=new(gl(f)?Vr:Dr)(f,1);m.version=S;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ym(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){r.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,S){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],S[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,S,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*S[E];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jm(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function $m(r,e,t){let n=new WeakMap,i=new je;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),S===!0&&(b=3);let x=a.attributes.position.count*b,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*w*4*h),_=new Nr(R,x,w,h);_.type=tn,_.needsUpdate=!0;let I=b*4;for(let y=0;y<h;y++){let C=m[y],k=d[y],V=E[y],K=x*w*4*y;for(let Z=0;Z<C.count;Z++){let z=Z*I;p===!0&&(i.fromBufferAttribute(C,Z),R[K+z+0]=i.x,R[K+z+1]=i.y,R[K+z+2]=i.z,R[K+z+3]=0),g===!0&&(i.fromBufferAttribute(k,Z),R[K+z+4]=i.x,R[K+z+5]=i.y,R[K+z+6]=i.z,R[K+z+7]=0),S===!0&&(i.fromBufferAttribute(V,Z),R[K+z+8]=i.x,R[K+z+9]=i.y,R[K+z+10]=i.z,R[K+z+11]=V.itemSize===4?i.w:1)}}f={count:h,texture:_,size:new We(x,w)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function eg(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Au=new vt,au=new Zr(1,1),Ru=new Nr,_u=new Zs,wu=new Br,lu=[],cu=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function gr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=lu[i];if(s===void 0&&(s=new Float32Array(i),lu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function xt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function sa(r,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function tg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ng(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2fv(this.addr,e),yt(t,e)}}function ig(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;r.uniform3fv(this.addr,e),yt(t,e)}}function rg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4fv(this.addr,e),yt(t,e)}}function sg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;fu.set(n),r.uniformMatrix2fv(this.addr,!1,fu),yt(t,n)}}function og(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;uu.set(n),r.uniformMatrix3fv(this.addr,!1,uu),yt(t,n)}}function ag(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;hu.set(n),r.uniformMatrix4fv(this.addr,!1,hu),yt(t,n)}}function lg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function cg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2iv(this.addr,e),yt(t,e)}}function hg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3iv(this.addr,e),yt(t,e)}}function ug(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4iv(this.addr,e),yt(t,e)}}function fg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function dg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;r.uniform2uiv(this.addr,e),yt(t,e)}}function pg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;r.uniform3uiv(this.addr,e),yt(t,e)}}function mg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;r.uniform4uiv(this.addr,e),yt(t,e)}}function gg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(au.compareFunction=dl,s=au):s=Au,t.setTexture2D(e||s,i)}function Sg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_u,i)}function vg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wu,i)}function xg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ru,i)}function yg(r){switch(r){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}function Mg(r,e){r.uniform1fv(this.addr,e)}function Tg(r,e){let t=gr(e,this.size,2);r.uniform2fv(this.addr,t)}function bg(r,e){let t=gr(e,this.size,3);r.uniform3fv(this.addr,t)}function Eg(r,e){let t=gr(e,this.size,4);r.uniform4fv(this.addr,t)}function Ag(r,e){let t=gr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Rg(r,e){let t=gr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function _g(r,e){let t=gr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function wg(r,e){r.uniform1iv(this.addr,e)}function Ug(r,e){r.uniform2iv(this.addr,e)}function Cg(r,e){r.uniform3iv(this.addr,e)}function Ig(r,e){r.uniform4iv(this.addr,e)}function Pg(r,e){r.uniform1uiv(this.addr,e)}function Lg(r,e){r.uniform2uiv(this.addr,e)}function Ng(r,e){r.uniform3uiv(this.addr,e)}function Fg(r,e){r.uniform4uiv(this.addr,e)}function Dg(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Au,s[o])}function Vg(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||_u,s[o])}function Og(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||wu,s[o])}function Bg(r,e,t){let n=this.cache,i=e.length,s=sa(t,i);xt(n,s)||(r.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ru,s[o])}function kg(r){switch(r){case 5126:return Mg;case 35664:return Tg;case 35665:return bg;case 35666:return Eg;case 35674:return Ag;case 35675:return Rg;case 35676:return _g;case 5124:case 35670:return wg;case 35667:case 35671:return Ug;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function du(r,e){r.seq.push(e),r.map[e.id]=e}function Kg(r,e,t){let n=r.name,i=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),o=Rl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){du(t,c===void 0?new _l(a,r,e):new wl(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Ul(a),du(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Kg(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function pu(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var zg=37297,Gg=0;function Wg(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mu=new De;function qg(r){Xe._getMatrix(mu,Xe.workingColorSpace,r);let e=`mat3( ${mu.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(r)){case Pr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function gu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Wg(r.getShaderSource(e),o)}else return i}function Hg(r,e){let t=qg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xg(r,e){let t;switch(e){case wh:t="Linear";break;case Uh:t="Reinhard";break;case Ch:t="Cineon";break;case Ih:t="ACESFilmic";break;case Lh:t="AgX";break;case Nh:t="Neutral";break;case Ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var na=new P;function Jg(){Xe.getLuminanceCoefficients(na);let r=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Qg(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function fs(r){return r!==""}function Su(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(r){return r.replace(jg,e0)}var $g=new Map;function e0(r,e){let t=ke[e];if(t===void 0){let n=$g.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(r){return r.replace(t0,n0)}function n0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function yu(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===co?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function r0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case _i:case wi:e="ENVMAP_TYPE_CUBE";break;case ss:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s0(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===wi&&(e="ENVMAP_MODE_REFRACTION"),e}function o0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case el:e="ENVMAP_BLENDING_MULTIPLY";break;case Rh:e="ENVMAP_BLENDING_MIX";break;case _h:e="ENVMAP_BLENDING_ADD";break}return e}function a0(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l0(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=i0(t),c=r0(t),u=s0(t),h=o0(t),f=a0(t),p=Zg(t),g=Qg(s),S=i.createProgram(),m,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fs).join(`
`),d.length>0&&(d+=`
`)):(m=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),d=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Hg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),o=Cl(o),o=Su(o,t),o=vu(o,t),a=Cl(a),a=Su(a,t),a=vu(a,t),o=xu(o),a=xu(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=E+m+o,x=E+d+a,w=pu(i,i.VERTEX_SHADER,b),R=pu(i,i.FRAGMENT_SHADER,x);i.attachShader(S,w),i.attachShader(S,R),t.index0AttributeName!==void 0?i.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(S,0,"position"),i.linkProgram(S);function _(C){if(r.debug.checkShaderErrors){let k=i.getProgramInfoLog(S).trim(),V=i.getShaderInfoLog(w).trim(),K=i.getShaderInfoLog(R).trim(),Z=!0,z=!0;if(i.getProgramParameter(S,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,S,w,R);else{let j=gu(i,w,"vertex"),G=gu(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(S,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+j+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||K==="")&&(z=!1);z&&(C.diagnostics={runnable:Z,programLog:k,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:d}})}i.deleteShader(w),i.deleteShader(R),I=new mr(i,S),T=Yg(i,S)}let I;this.getUniforms=function(){return I===void 0&&_(this),I};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(S,zg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gg++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=R,this}var c0=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}};function h0(r,e,t,n,i,s,o){let a=new Fr,l=new Il,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,y,C,k,V){let K=k.fog,Z=V.geometry,z=T.isMeshStandardMaterial?k.environment:null,j=(T.isMeshStandardMaterial?t:e).get(T.envMap||z),G=j&&j.mapping===ss?j.image.height:null,ne=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=ce!==void 0?ce.length:0,Le=0;Z.morphAttributes.position!==void 0&&(Le=1),Z.morphAttributes.normal!==void 0&&(Le=2),Z.morphAttributes.color!==void 0&&(Le=3);let He,X,te,de;if(ne){let nt=Rn[ne];He=nt.vertexShader,X=nt.fragmentShader}else He=T.vertexShader,X=T.fragmentShader,l.update(T),te=l.getVertexShaderID(T),de=l.getFragmentShaderID(T);let ie=r.getRenderTarget(),Te=r.state.buffers.depth.getReversed(),ze=V.isInstancedMesh===!0,Q=V.isBatchedMesh===!0,Ne=!!T.map,_e=!!T.matcap,Me=!!j,U=!!T.aoMap,Ke=!!T.lightMap,Ie=!!T.bumpMap,we=!!T.normalMap,ve=!!T.displacementMap,Qe=!!T.emissiveMap,ue=!!T.metalnessMap,A=!!T.roughnessMap,v=T.anisotropy>0,D=T.clearcoat>0,H=T.dispersion>0,J=T.iridescence>0,q=T.sheen>0,xe=T.transmission>0,se=v&&!!T.anisotropyMap,fe=D&&!!T.clearcoatMap,Ve=D&&!!T.clearcoatNormalMap,ee=D&&!!T.clearcoatRoughnessMap,pe=J&&!!T.iridescenceMap,Ee=J&&!!T.iridescenceThicknessMap,Ue=q&&!!T.sheenColorMap,me=q&&!!T.sheenRoughnessMap,Je=!!T.specularMap,Be=!!T.specularColorMap,ot=!!T.specularIntensityMap,L=xe&&!!T.transmissionMap,oe=xe&&!!T.thicknessMap,W=!!T.gradientMap,Y=!!T.alphaMap,he=T.alphaTest>0,le=!!T.alphaHash,Oe=!!T.extensions,ct=Gn;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=r.toneMapping);let Rt={shaderID:ne,shaderType:T.type,shaderName:T.name,vertexShader:He,fragmentShader:X,defines:T.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Q,batchingColor:Q&&V._colorsTexture!==null,instancing:ze,instancingColor:ze&&V.instanceColor!==null,instancingMorph:ze&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?r.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Et,alphaToCoverage:!!T.alphaToCoverage,map:Ne,matcap:_e,envMap:Me,envMapMode:Me&&j.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Ke,bumpMap:Ie,normalMap:we,displacementMap:f&&ve,emissiveMap:Qe,normalMapObjectSpace:we&&T.normalMapType===Bh,normalMapTangentSpace:we&&T.normalMapType===fl,metalnessMap:ue,roughnessMap:A,anisotropy:v,anisotropyMap:se,clearcoat:D,clearcoatMap:fe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:ee,dispersion:H,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Ee,sheen:q,sheenColorMap:Ue,sheenRoughnessMap:me,specularMap:Je,specularColorMap:Be,specularIntensityMap:ot,transmission:xe,transmissionMap:L,thicknessMap:oe,gradientMap:W,opaque:T.transparent===!1&&T.blending===mi&&T.alphaToCoverage===!1,alphaMap:Y,alphaTest:he,alphaHash:le,combine:T.combine,mapUv:Ne&&S(T.map.channel),aoMapUv:U&&S(T.aoMap.channel),lightMapUv:Ke&&S(T.lightMap.channel),bumpMapUv:Ie&&S(T.bumpMap.channel),normalMapUv:we&&S(T.normalMap.channel),displacementMapUv:ve&&S(T.displacementMap.channel),emissiveMapUv:Qe&&S(T.emissiveMap.channel),metalnessMapUv:ue&&S(T.metalnessMap.channel),roughnessMapUv:A&&S(T.roughnessMap.channel),anisotropyMapUv:se&&S(T.anisotropyMap.channel),clearcoatMapUv:fe&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:me&&S(T.sheenRoughnessMap.channel),specularMapUv:Je&&S(T.specularMap.channel),specularColorMapUv:Be&&S(T.specularColorMap.channel),specularIntensityMapUv:ot&&S(T.specularIntensityMap.channel),transmissionMapUv:L&&S(T.transmissionMap.channel),thicknessMapUv:oe&&S(T.thicknessMap.channel),alphaMapUv:Y&&S(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(we||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(Ne||Y),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ne&&T.map.isVideoTexture===!0&&Xe.getTransfer(T.map.colorSpace)===rt,decodeVideoTextureEmissive:Qe&&T.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(T.emissiveMap.colorSpace)===rt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===en,flipSided:T.side===At,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function d(T){let y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)y.push(C),y.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(E(y,T),b(y,T),y.push(r.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function E(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function b(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let y=g[T.type],C;if(y){let k=Rn[y];C=jh.clone(k.uniforms)}else C=T.uniforms;return C}function w(T,y){let C;for(let k=0,V=u.length;k<V;k++){let K=u[k];if(K.cacheKey===y){C=K,++C.usedTimes;break}}return C===void 0&&(C=new l0(r,y,T,s),u.push(C)),C}function R(T){if(--T.usedTimes===0){let y=u.indexOf(T);u[y]=u[u.length-1],u.pop(),T.destroy()}}function _(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:w,releaseProgram:R,releaseShaderCache:_,programs:u,dispose:I}}function u0(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function f0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Mu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Tu(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,p,g,S,m){let d=r[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:S,group:m},r[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=S,d.group=m),e++,d}function a(h,f,p,g,S,m){let d=o(h,f,p,g,S,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(h,f,p,g,S,m){let d=o(h,f,p,g,S,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||f0),n.length>1&&n.sort(f||Mu),i.length>1&&i.sort(f||Mu)}function u(){for(let h=e,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function d0(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Tu,r.set(n,[o])):i>=s.length?(o=new Tu,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function p0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Re};break;case"SpotLight":t={position:new P,direction:new P,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function m0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var g0=0;function S0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function v0(r){let e=new p0,t=m0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,s=new Fe,o=new Fe;function a(c){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,S=0,m=0,d=0,E=0,b=0,x=0,w=0,R=0,_=0;c.sort(S0);for(let T=0,y=c.length;T<y;T++){let C=c[T],k=C.color,V=C.intensity,K=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=k.r*V,h+=k.g*V,f+=k.b*V;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],V);_++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=z,p++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(k).multiplyScalar(V),z.distance=K,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[S]=z;let j=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,j.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[S]=j.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[S]=G,n.spotShadowMap[S]=Z,x++}S++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(k).multiplyScalar(V),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=z,m++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let j=C.shadow,G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(V),z.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[d]=z,d++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==S||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==_)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=_,I.directionalLength=p,I.pointLength=g,I.spotLength=S,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=_,n.version=g0++)}function l(c,u){let h=0,f=0,p=0,g=0,S=0,m=u.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let b=c[d];if(b.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(b.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let x=n.hemi[S];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),S++}}}return{setup:a,setupView:l,state:n}}function bu(r){let e=new v0(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function x0(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new bu(r),e.set(i,[a])):s>=o.length?(a=new bu(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`;function T0(r,e,t){let n=new sr,i=new We,s=new We,o=new je,a=new eo({depthPacking:Oh}),l=new to,c={},u=t.maxTextureSize,h={[Wt]:At,[At]:Wt,[en]:en},f=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:y0,fragmentShader:M0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(R,_,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=r.getRenderTarget(),y=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),k=r.state;k.setBlending(zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=d!==bn&&this.type===bn,K=d===bn&&this.type!==bn;for(let Z=0,z=R.length;Z<z;Z++){let j=R[Z],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ne=G.getFrameExtents();if(i.multiply(ne),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ne.x),i.x=s.x*ne.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ne.y),i.y=s.y*ne.y,G.mapSize.y=s.y)),G.map===null||V===!0||K===!0){let ye=this.type!==bn?{minFilter:bt,magFilter:bt}:{};G.map!==null&&G.map.dispose(),G.map=new vn(i.x,i.y,ye),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let ce=G.getViewportCount();for(let ye=0;ye<ce;ye++){let Le=G.getViewport(ye);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),k.viewport(o),G.updateMatrices(j,ye),n=G.getFrustum(),x(_,I,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===bn&&E(G,I),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,r.setRenderTarget(T,y,C)};function E(R,_){let I=e.update(S);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(_,null,I,f,S,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(_,null,I,p,S,null)}function b(R,_,I,T){let y=null,C=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let k=y.uuid,V=_.uuid,K=c[k];K===void 0&&(K={},c[k]=K);let Z=K[V];Z===void 0&&(Z=y.clone(),K[V]=Z,_.addEventListener("dispose",w)),y=Z}if(y.visible=_.visible,y.wireframe=_.wireframe,T===bn?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:h[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=r.properties.get(y);k.light=I}return y}function x(R,_,I,T,y){if(R.visible===!1)return;if(R.layers.test(_.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===bn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let V=e.update(R),K=R.material;if(Array.isArray(K)){let Z=V.groups;for(let z=0,j=Z.length;z<j;z++){let G=Z[z],ne=K[G.materialIndex];if(ne&&ne.visible){let ce=b(R,ne,T,y);R.onBeforeShadow(r,R,_,I,V,ce,G),r.renderBufferDirect(I,null,V,ce,R,G),R.onAfterShadow(r,R,_,I,V,ce,G)}}}else if(K.visible){let Z=b(R,K,T,y);R.onBeforeShadow(r,R,_,I,V,Z,null),r.renderBufferDirect(I,null,V,Z,R,null),R.onAfterShadow(r,R,_,I,V,Z,null)}}let k=R.children;for(let V=0,K=k.length;V<K;V++)x(k[V],_,I,T,y)}function w(R){R.target.removeEventListener("dispose",w);for(let I in c){let T=c[I],y=R.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var b0={[ho]:uo,[fo]:go,[po]:So,[gi]:mo,[uo]:ho,[go]:fo,[So]:po,[mo]:gi};function E0(r,e){function t(){let L=!1,oe=new je,W=null,Y=new je(0,0,0,0);return{setMask:function(he){W!==he&&!L&&(r.colorMask(he,he,he,he),W=he)},setLocked:function(he){L=he},setClear:function(he,le,Oe,ct,Rt){Rt===!0&&(he*=ct,le*=ct,Oe*=ct),oe.set(he,le,Oe,ct),Y.equals(oe)===!1&&(r.clearColor(he,le,Oe,ct),Y.copy(oe))},reset:function(){L=!1,W=null,Y.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,W=null,Y=null,he=null;return{setReversed:function(le){if(oe!==le){let Oe=e.get("EXT_clip_control");oe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let ct=he;he=null,this.setClear(ct)}oe=le},getReversed:function(){return oe},setTest:function(le){le?ie(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(le){W!==le&&!L&&(r.depthMask(le),W=le)},setFunc:function(le){if(oe&&(le=b0[le]),Y!==le){switch(le){case ho:r.depthFunc(r.NEVER);break;case uo:r.depthFunc(r.ALWAYS);break;case fo:r.depthFunc(r.LESS);break;case gi:r.depthFunc(r.LEQUAL);break;case po:r.depthFunc(r.EQUAL);break;case mo:r.depthFunc(r.GEQUAL);break;case go:r.depthFunc(r.GREATER);break;case So:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Y=le}},setLocked:function(le){L=le},setClear:function(le){he!==le&&(oe&&(le=1-le),r.clearDepth(le),he=le)},reset:function(){L=!1,W=null,Y=null,he=null,oe=!1}}}function i(){let L=!1,oe=null,W=null,Y=null,he=null,le=null,Oe=null,ct=null,Rt=null;return{setTest:function(nt){L||(nt?ie(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!L&&(r.stencilMask(nt),oe=nt)},setFunc:function(nt,rn,_n){(W!==nt||Y!==rn||he!==_n)&&(r.stencilFunc(nt,rn,_n),W=nt,Y=rn,he=_n)},setOp:function(nt,rn,_n){(le!==nt||Oe!==rn||ct!==_n)&&(r.stencilOp(nt,rn,_n),le=nt,Oe=rn,ct=_n)},setLocked:function(nt){L=nt},setClear:function(nt){Rt!==nt&&(r.clearStencil(nt),Rt=nt)},reset:function(){L=!1,oe=null,W=null,Y=null,he=null,le=null,Oe=null,ct=null,Rt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,S=!1,m=null,d=null,E=null,b=null,x=null,w=null,R=null,_=new Re(0,0,0),I=0,T=!1,y=null,C=null,k=null,V=null,K=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=j>=2);let ne=null,ce={},ye=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),He=new je().fromArray(ye),X=new je().fromArray(Le);function te(L,oe,W,Y){let he=new Uint8Array(4),le=r.createTexture();r.bindTexture(L,le),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<W;Oe++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(oe,0,r.RGBA,1,1,Y,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(oe+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return le}let de={};de[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(r.DEPTH_TEST),o.setFunc(gi),Ie(!1),we(Za),ie(r.CULL_FACE),U(zn);function ie(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function Te(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function ze(L,oe){return h[L]!==oe?(r.bindFramebuffer(L,oe),h[L]=oe,L===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=oe),L===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=oe),!0):!1}function Q(L,oe){let W=p,Y=!1;if(L){W=f.get(oe),W===void 0&&(W=[],f.set(oe,W));let he=L.textures;if(W.length!==he.length||W[0]!==r.COLOR_ATTACHMENT0){for(let le=0,Oe=he.length;le<Oe;le++)W[le]=r.COLOR_ATTACHMENT0+le;W.length=he.length,Y=!0}}else W[0]!==r.BACK&&(W[0]=r.BACK,Y=!0);Y&&r.drawBuffers(W)}function Ne(L){return g!==L?(r.useProgram(L),g=L,!0):!1}let _e={[ei]:r.FUNC_ADD,[ch]:r.FUNC_SUBTRACT,[hh]:r.FUNC_REVERSE_SUBTRACT};_e[uh]=r.MIN,_e[fh]=r.MAX;let Me={[dh]:r.ZERO,[ph]:r.ONE,[mh]:r.SRC_COLOR,[Ws]:r.SRC_ALPHA,[Mh]:r.SRC_ALPHA_SATURATE,[xh]:r.DST_COLOR,[Sh]:r.DST_ALPHA,[gh]:r.ONE_MINUS_SRC_COLOR,[qs]:r.ONE_MINUS_SRC_ALPHA,[yh]:r.ONE_MINUS_DST_COLOR,[vh]:r.ONE_MINUS_DST_ALPHA,[Th]:r.CONSTANT_COLOR,[bh]:r.ONE_MINUS_CONSTANT_COLOR,[Eh]:r.CONSTANT_ALPHA,[Ah]:r.ONE_MINUS_CONSTANT_ALPHA};function U(L,oe,W,Y,he,le,Oe,ct,Rt,nt){if(L===zn){S===!0&&(Te(r.BLEND),S=!1);return}if(S===!1&&(ie(r.BLEND),S=!0),L!==lh){if(L!==m||nt!==T){if((d!==ei||x!==ei)&&(r.blendEquation(r.FUNC_ADD),d=ei,x=ei),nt)switch(L){case mi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ya:r.blendFunc(r.ONE,r.ONE);break;case ja:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $a:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case mi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ya:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ja:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $a:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,b=null,w=null,R=null,_.set(0,0,0),I=0,m=L,T=nt}return}he=he||oe,le=le||W,Oe=Oe||Y,(oe!==d||he!==x)&&(r.blendEquationSeparate(_e[oe],_e[he]),d=oe,x=he),(W!==E||Y!==b||le!==w||Oe!==R)&&(r.blendFuncSeparate(Me[W],Me[Y],Me[le],Me[Oe]),E=W,b=Y,w=le,R=Oe),(ct.equals(_)===!1||Rt!==I)&&(r.blendColor(ct.r,ct.g,ct.b,Rt),_.copy(ct),I=Rt),m=L,T=!1}function Ke(L,oe){L.side===en?Te(r.CULL_FACE):ie(r.CULL_FACE);let W=L.side===At;oe&&(W=!W),Ie(W),L.blending===mi&&L.transparent===!1?U(zn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let Y=L.stencilWrite;a.setTest(Y),Y&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(L){y!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),y=L)}function we(L){L!==oh?(ie(r.CULL_FACE),L!==C&&(L===Za?r.cullFace(r.BACK):L===ah?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),C=L}function ve(L){L!==k&&(z&&r.lineWidth(L),k=L)}function Qe(L,oe,W){L?(ie(r.POLYGON_OFFSET_FILL),(V!==oe||K!==W)&&(r.polygonOffset(oe,W),V=oe,K=W)):Te(r.POLYGON_OFFSET_FILL)}function ue(L){L?ie(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function A(L){L===void 0&&(L=r.TEXTURE0+Z-1),ne!==L&&(r.activeTexture(L),ne=L)}function v(L,oe,W){W===void 0&&(ne===null?W=r.TEXTURE0+Z-1:W=ne);let Y=ce[W];Y===void 0&&(Y={type:void 0,texture:void 0},ce[W]=Y),(Y.type!==L||Y.texture!==oe)&&(ne!==W&&(r.activeTexture(W),ne=W),r.bindTexture(L,oe||de[L]),Y.type=L,Y.texture=oe)}function D(){let L=ce[ne];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function H(){try{r.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{r.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{r.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{r.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{r.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{r.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(){try{r.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{r.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{r.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{r.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(L){He.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),He.copy(L))}function me(L){X.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Je(L,oe){let W=c.get(oe);W===void 0&&(W=new WeakMap,c.set(oe,W));let Y=W.get(L);Y===void 0&&(Y=r.getUniformBlockIndex(oe,L.name),W.set(L,Y))}function Be(L,oe){let Y=c.get(oe).get(L);l.get(oe)!==Y&&(r.uniformBlockBinding(oe,Y,L.__bindingPointIndex),l.set(oe,Y))}function ot(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ne=null,ce={},h={},f=new WeakMap,p=[],g=null,S=!1,m=null,d=null,E=null,b=null,x=null,w=null,R=null,_=new Re(0,0,0),I=0,T=!1,y=null,C=null,k=null,V=null,K=null,He.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:Te,bindFramebuffer:ze,drawBuffers:Q,useProgram:Ne,setBlending:U,setMaterial:Ke,setFlipSided:Ie,setCullFace:we,setLineWidth:ve,setPolygonOffset:Qe,setScissorTest:ue,activeTexture:A,bindTexture:v,unbindTexture:D,compressedTexImage2D:H,compressedTexImage3D:J,texImage2D:pe,texImage3D:Ee,updateUBOMapping:Je,uniformBlockBinding:Be,texStorage2D:Ve,texStorage3D:ee,texSubImage2D:q,texSubImage3D:xe,compressedTexSubImage2D:se,compressedTexSubImage3D:fe,scissor:Ue,viewport:me,reset:ot}}function A0(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):ji("canvas")}function S(A,v,D){let H=1,J=ue(A);if((J.width>D||J.height>D)&&(H=D/Math.max(J.width,J.height)),H<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(H*J.width),xe=Math.floor(H*J.height);h===void 0&&(h=g(q,xe));let se=v?g(q,xe):h;return se.width=q,se.height=xe,se.getContext("2d").drawImage(A,0,0,q,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+xe+")."),se}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){r.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(A,v,D,H,J=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=v;if(v===r.RED&&(D===r.FLOAT&&(q=r.R32F),D===r.HALF_FLOAT&&(q=r.R16F),D===r.UNSIGNED_BYTE&&(q=r.R8)),v===r.RED_INTEGER&&(D===r.UNSIGNED_BYTE&&(q=r.R8UI),D===r.UNSIGNED_SHORT&&(q=r.R16UI),D===r.UNSIGNED_INT&&(q=r.R32UI),D===r.BYTE&&(q=r.R8I),D===r.SHORT&&(q=r.R16I),D===r.INT&&(q=r.R32I)),v===r.RG&&(D===r.FLOAT&&(q=r.RG32F),D===r.HALF_FLOAT&&(q=r.RG16F),D===r.UNSIGNED_BYTE&&(q=r.RG8)),v===r.RG_INTEGER&&(D===r.UNSIGNED_BYTE&&(q=r.RG8UI),D===r.UNSIGNED_SHORT&&(q=r.RG16UI),D===r.UNSIGNED_INT&&(q=r.RG32UI),D===r.BYTE&&(q=r.RG8I),D===r.SHORT&&(q=r.RG16I),D===r.INT&&(q=r.RG32I)),v===r.RGB_INTEGER&&(D===r.UNSIGNED_BYTE&&(q=r.RGB8UI),D===r.UNSIGNED_SHORT&&(q=r.RGB16UI),D===r.UNSIGNED_INT&&(q=r.RGB32UI),D===r.BYTE&&(q=r.RGB8I),D===r.SHORT&&(q=r.RGB16I),D===r.INT&&(q=r.RGB32I)),v===r.RGBA_INTEGER&&(D===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),D===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),D===r.UNSIGNED_INT&&(q=r.RGBA32UI),D===r.BYTE&&(q=r.RGBA8I),D===r.SHORT&&(q=r.RGBA16I),D===r.INT&&(q=r.RGBA32I)),v===r.RGB&&D===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),v===r.RGBA){let xe=J?Pr:Xe.getTransfer(H);D===r.FLOAT&&(q=r.RGBA32F),D===r.HALF_FLOAT&&(q=r.RGBA16F),D===r.UNSIGNED_BYTE&&(q=xe===rt?r.SRGB8_ALPHA8:r.RGBA8),D===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),D===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(A,v){let D;return A?v===null||v===ri||v===Ci?D=r.DEPTH24_STENCIL8:v===tn?D=r.DEPTH32F_STENCIL8:v===hr&&(D=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ri||v===Ci?D=r.DEPTH_COMPONENT24:v===tn?D=r.DEPTH_COMPONENT32F:v===hr&&(D=r.DEPTH_COMPONENT16),D}function w(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==bt&&A.minFilter!==Lt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function R(A){let v=A.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&u.delete(v)}function _(A){let v=A.target;v.removeEventListener("dispose",_),y(v)}function I(A){let v=n.get(A);if(v.__webglInit===void 0)return;let D=A.source,H=f.get(D);if(H){let J=H[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(A),Object.keys(H).length===0&&f.delete(D)}n.remove(A)}function T(A){let v=n.get(A);r.deleteTexture(v.__webglTexture);let D=A.source,H=f.get(D);delete H[v.__cacheKey],o.memory.textures--}function y(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let J=0;J<v.__webglFramebuffer[H].length;J++)r.deleteFramebuffer(v.__webglFramebuffer[H][J]);else r.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)r.deleteFramebuffer(v.__webglFramebuffer[H]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=A.textures;for(let H=0,J=D.length;H<J;H++){let q=n.get(D[H]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(D[H])}n.remove(A)}let C=0;function k(){C=0}function V(){let A=C;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),C+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){let D=n.get(A);if(A.isVideoTexture&&ve(A),A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){let H=A.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(D,A,v);return}}t.bindTexture(r.TEXTURE_2D,D.__webglTexture,r.TEXTURE0+v)}function z(A,v){let D=n.get(A);if(A.version>0&&D.__version!==A.version){X(D,A,v);return}t.bindTexture(r.TEXTURE_2D_ARRAY,D.__webglTexture,r.TEXTURE0+v)}function j(A,v){let D=n.get(A);if(A.version>0&&D.__version!==A.version){X(D,A,v);return}t.bindTexture(r.TEXTURE_3D,D.__webglTexture,r.TEXTURE0+v)}function G(A,v){let D=n.get(A);if(A.version>0&&D.__version!==A.version){te(D,A,v);return}t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+v)}let ne={[Sn]:r.REPEAT,[mn]:r.CLAMP_TO_EDGE,[ti]:r.MIRRORED_REPEAT},ce={[bt]:r.NEAREST,[yo]:r.NEAREST_MIPMAP_NEAREST,[Ui]:r.NEAREST_MIPMAP_LINEAR,[Lt]:r.LINEAR,[cr]:r.LINEAR_MIPMAP_NEAREST,[un]:r.LINEAR_MIPMAP_LINEAR},ye={[kh]:r.NEVER,[Hh]:r.ALWAYS,[Kh]:r.LESS,[dl]:r.LEQUAL,[zh]:r.EQUAL,[qh]:r.GEQUAL,[Gh]:r.GREATER,[Wh]:r.NOTEQUAL};function Le(A,v){if(v.type===tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Lt||v.magFilter===cr||v.magFilter===Ui||v.magFilter===un||v.minFilter===Lt||v.minFilter===cr||v.minFilter===Ui||v.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,ne[v.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,ne[v.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,ne[v.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ce[v.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ce[v.minFilter]),v.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===bt||v.minFilter!==Ui&&v.minFilter!==un||v.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function He(A,v){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R));let H=v.source,J=f.get(H);J===void 0&&(J={},f.set(H,J));let q=K(v);if(q!==A.__cacheKey){J[q]===void 0&&(J[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,D=!0),J[q].usedTimes++;let xe=J[A.__cacheKey];xe!==void 0&&(J[A.__cacheKey].usedTimes--,xe.usedTimes===0&&T(v)),A.__cacheKey=q,A.__webglTexture=J[q].texture}return D}function X(A,v,D){let H=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=r.TEXTURE_3D);let J=He(A,v),q=v.source;t.bindTexture(H,A.__webglTexture,r.TEXTURE0+D);let xe=n.get(q);if(q.version!==xe.__version||J===!0){t.activeTexture(r.TEXTURE0+D);let se=Xe.getPrimaries(Xe.workingColorSpace),fe=v.colorSpace===Wn?null:Xe.getPrimaries(v.colorSpace),Ve=v.colorSpace===Wn||se===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ee=S(v.image,!1,i.maxTextureSize);ee=Qe(v,ee);let pe=s.convert(v.format,v.colorSpace),Ee=s.convert(v.type),Ue=b(v.internalFormat,pe,Ee,v.colorSpace,v.isVideoTexture);Le(H,v);let me,Je=v.mipmaps,Be=v.isVideoTexture!==!0,ot=xe.__version===void 0||J===!0,L=q.dataReady,oe=w(v,ee);if(v.isDepthTexture)Ue=x(v.format===Si,v.type),ot&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Ue,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,Ue,ee.width,ee.height,0,pe,Ee,null));else if(v.isDataTexture)if(Je.length>0){Be&&ot&&t.texStorage2D(r.TEXTURE_2D,oe,Ue,Je[0].width,Je[0].height);for(let W=0,Y=Je.length;W<Y;W++)me=Je[W],Be?L&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ee,me.data):t.texImage2D(r.TEXTURE_2D,W,Ue,me.width,me.height,0,pe,Ee,me.data);v.generateMipmaps=!1}else Be?(ot&&t.texStorage2D(r.TEXTURE_2D,oe,Ue,ee.width,ee.height),L&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ee,ee.data)):t.texImage2D(r.TEXTURE_2D,0,Ue,ee.width,ee.height,0,pe,Ee,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ue,Je[0].width,Je[0].height,ee.depth);for(let W=0,Y=Je.length;W<Y;W++)if(me=Je[W],v.format!==Zt)if(pe!==null)if(Be){if(L)if(v.layerUpdates.size>0){let he=yl(me.width,me.height,v.format,v.type);for(let le of v.layerUpdates){let Oe=me.data.subarray(le*he/me.data.BYTES_PER_ELEMENT,(le+1)*he/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,le,me.width,me.height,1,pe,Oe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,W,Ue,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,Ee,me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,W,Ue,me.width,me.height,ee.depth,0,pe,Ee,me.data)}else{Be&&ot&&t.texStorage2D(r.TEXTURE_2D,oe,Ue,Je[0].width,Je[0].height);for(let W=0,Y=Je.length;W<Y;W++)me=Je[W],v.format!==Zt?pe!==null?Be?L&&t.compressedTexSubImage2D(r.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(r.TEXTURE_2D,W,Ue,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,me.width,me.height,pe,Ee,me.data):t.texImage2D(r.TEXTURE_2D,W,Ue,me.width,me.height,0,pe,Ee,me.data)}else if(v.isDataArrayTexture)if(Be){if(ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ue,ee.width,ee.height,ee.depth),L)if(v.layerUpdates.size>0){let W=yl(ee.width,ee.height,v.format,v.type);for(let Y of v.layerUpdates){let he=ee.data.subarray(Y*W/ee.data.BYTES_PER_ELEMENT,(Y+1)*W/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Y,ee.width,ee.height,1,pe,Ee,he)}v.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ee,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,ee.width,ee.height,ee.depth,0,pe,Ee,ee.data);else if(v.isData3DTexture)Be?(ot&&t.texStorage3D(r.TEXTURE_3D,oe,Ue,ee.width,ee.height,ee.depth),L&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ee,ee.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,ee.width,ee.height,ee.depth,0,pe,Ee,ee.data);else if(v.isFramebufferTexture){if(ot)if(Be)t.texStorage2D(r.TEXTURE_2D,oe,Ue,ee.width,ee.height);else{let W=ee.width,Y=ee.height;for(let he=0;he<oe;he++)t.texImage2D(r.TEXTURE_2D,he,Ue,W,Y,0,pe,Ee,null),W>>=1,Y>>=1}}else if(Je.length>0){if(Be&&ot){let W=ue(Je[0]);t.texStorage2D(r.TEXTURE_2D,oe,Ue,W.width,W.height)}for(let W=0,Y=Je.length;W<Y;W++)me=Je[W],Be?L&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,pe,Ee,me):t.texImage2D(r.TEXTURE_2D,W,Ue,pe,Ee,me);v.generateMipmaps=!1}else if(Be){if(ot){let W=ue(ee);t.texStorage2D(r.TEXTURE_2D,oe,Ue,W.width,W.height)}L&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe,Ee,ee)}else t.texImage2D(r.TEXTURE_2D,0,Ue,pe,Ee,ee);m(v)&&d(H),xe.__version=q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function te(A,v,D){if(v.image.length!==6)return;let H=He(A,v),J=v.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+D);let q=n.get(J);if(J.version!==q.__version||H===!0){t.activeTexture(r.TEXTURE0+D);let xe=Xe.getPrimaries(Xe.workingColorSpace),se=v.colorSpace===Wn?null:Xe.getPrimaries(v.colorSpace),fe=v.colorSpace===Wn||xe===se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ve=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let Y=0;Y<6;Y++)!Ve&&!ee?pe[Y]=S(v.image[Y],!0,i.maxCubemapSize):pe[Y]=ee?v.image[Y].image:v.image[Y],pe[Y]=Qe(v,pe[Y]);let Ee=pe[0],Ue=s.convert(v.format,v.colorSpace),me=s.convert(v.type),Je=b(v.internalFormat,Ue,me,v.colorSpace),Be=v.isVideoTexture!==!0,ot=q.__version===void 0||H===!0,L=J.dataReady,oe=w(v,Ee);Le(r.TEXTURE_CUBE_MAP,v);let W;if(Ve){Be&&ot&&t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Je,Ee.width,Ee.height);for(let Y=0;Y<6;Y++){W=pe[Y].mipmaps;for(let he=0;he<W.length;he++){let le=W[he];v.format!==Zt?Ue!==null?Be?L&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,le.width,le.height,Ue,le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Je,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,0,0,le.width,le.height,Ue,me,le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he,Je,le.width,le.height,0,Ue,me,le.data)}}}else{if(W=v.mipmaps,Be&&ot){W.length>0&&oe++;let Y=ue(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Je,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ee){Be?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pe[Y].width,pe[Y].height,Ue,me,pe[Y].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Je,pe[Y].width,pe[Y].height,0,Ue,me,pe[Y].data);for(let he=0;he<W.length;he++){let Oe=W[he].image[Y].image;Be?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Oe.width,Oe.height,Ue,me,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Je,Oe.width,Oe.height,0,Ue,me,Oe.data)}}else{Be?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ue,me,pe[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Je,Ue,me,pe[Y]);for(let he=0;he<W.length;he++){let le=W[he];Be?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,0,0,Ue,me,le.image[Y]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he+1,Je,Ue,me,le.image[Y])}}}m(v)&&d(r.TEXTURE_CUBE_MAP),q.__version=J.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function de(A,v,D,H,J,q){let xe=s.convert(D.format,D.colorSpace),se=s.convert(D.type),fe=b(D.internalFormat,xe,se,D.colorSpace),Ve=n.get(v),ee=n.get(D);if(ee.__renderTarget=v,!Ve.__hasExternalTextures){let pe=Math.max(1,v.width>>q),Ee=Math.max(1,v.height>>q);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,q,fe,pe,Ee,v.depth,0,xe,se,null):t.texImage2D(J,q,fe,pe,Ee,0,xe,se,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,J,ee.__webglTexture,0,Ie(v)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,J,ee.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(A,v,D){if(r.bindRenderbuffer(r.RENDERBUFFER,A),v.depthBuffer){let H=v.depthTexture,J=H&&H.isDepthTexture?H.type:null,q=x(v.stencilBuffer,J),xe=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=Ie(v);we(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,q,v.width,v.height):D?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,q,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,q,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,A)}else{let H=v.textures;for(let J=0;J<H.length;J++){let q=H[J],xe=s.convert(q.format,q.colorSpace),se=s.convert(q.type),fe=b(q.internalFormat,xe,se,q.colorSpace),Ve=Ie(v);D&&we(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve,fe,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve,fe,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,fe,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(v.depthTexture);H.__renderTarget=v,(!H.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let J=H.__webglTexture,q=Ie(v);if(v.depthTexture.format===pi)we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,J,0);else if(v.depthTexture.format===Si)we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ze(A){let v=n.get(A),D=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let H=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",J)};H.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=H}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Te(v.__webglFramebuffer,A)}else if(D){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=r.createRenderbuffer(),ie(v.__webglDepthbuffer[H],A,!1);else{let J=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[H];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),ie(v.__webglDepthbuffer,A,!1);else{let H=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,J)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Q(A,v,D){let H=n.get(A);v!==void 0&&de(H.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),D!==void 0&&ze(A)}function Ne(A){let v=A.texture,D=n.get(A),H=n.get(v);A.addEventListener("dispose",_);let J=A.textures,q=A.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=v.version,o.memory.textures++),q){D.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[se]=[];for(let fe=0;fe<v.mipmaps.length;fe++)D.__webglFramebuffer[se][fe]=r.createFramebuffer()}else D.__webglFramebuffer[se]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)D.__webglFramebuffer[se]=r.createFramebuffer()}else D.__webglFramebuffer=r.createFramebuffer();if(xe)for(let se=0,fe=J.length;se<fe;se++){let Ve=n.get(J[se]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&we(A)===!1){D.__webglMultisampledFramebuffer=r.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let fe=J[se];D.__webglColorRenderbuffer[se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,D.__webglColorRenderbuffer[se]);let Ve=s.convert(fe.format,fe.colorSpace),ee=s.convert(fe.type),pe=b(fe.internalFormat,Ve,ee,fe.colorSpace,A.isXRRenderTarget===!0),Ee=Ie(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ee,pe,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,D.__webglColorRenderbuffer[se])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(D.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),Le(r.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)de(D.__webglFramebuffer[se][fe],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe);else de(D.__webglFramebuffer[se],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&d(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let se=0,fe=J.length;se<fe;se++){let Ve=J[se],ee=n.get(Ve);t.bindTexture(r.TEXTURE_2D,ee.__webglTexture),Le(r.TEXTURE_2D,Ve),de(D.__webglFramebuffer,A,Ve,r.COLOR_ATTACHMENT0+se,r.TEXTURE_2D,0),m(Ve)&&d(r.TEXTURE_2D)}t.unbindTexture()}else{let se=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,H.__webglTexture),Le(se,v),v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)de(D.__webglFramebuffer[fe],A,v,r.COLOR_ATTACHMENT0,se,fe);else de(D.__webglFramebuffer,A,v,r.COLOR_ATTACHMENT0,se,0);m(v)&&d(se),t.unbindTexture()}A.depthBuffer&&ze(A)}function _e(A){let v=A.textures;for(let D=0,H=v.length;D<H;D++){let J=v[D];if(m(J)){let q=E(A),xe=n.get(J).__webglTexture;t.bindTexture(q,xe),d(q),t.unbindTexture()}}}let Me=[],U=[];function Ke(A){if(A.samples>0){if(we(A)===!1){let v=A.textures,D=A.width,H=A.height,J=r.COLOR_BUFFER_BIT,q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(A),se=v.length>1;if(se)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let Ve=n.get(v[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ve,0)}r.blitFramebuffer(0,0,D,H,0,0,D,H,J,r.NEAREST),l===!0&&(Me.length=0,U.length=0,Me.push(r.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Me.push(q),U.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),se)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let Ve=n.get(v[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,Ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function Ie(A){return Math.min(i.maxSamples,A.samples)}function we(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ve(A){let v=o.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Qe(A,v){let D=A.colorSpace,H=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==Et&&D!==Wn&&(Xe.getTransfer(D)===rt?(H!==Zt||J!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),v}function ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Q,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=de,this.useMultisampledRTT=we}function R0(r,e){function t(n,i=Wn){let s,o=Xe.getTransfer(i);if(n===En)return r.UNSIGNED_BYTE;if(n===To)return r.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return r.BYTE;if(n===il)return r.SHORT;if(n===hr)return r.UNSIGNED_SHORT;if(n===Mo)return r.INT;if(n===ri)return r.UNSIGNED_INT;if(n===tn)return r.FLOAT;if(n===ur)return r.HALF_FLOAT;if(n===sl)return r.ALPHA;if(n===ol)return r.RGB;if(n===Zt)return r.RGBA;if(n===al)return r.LUMINANCE;if(n===ll)return r.LUMINANCE_ALPHA;if(n===pi)return r.DEPTH_COMPONENT;if(n===Si)return r.DEPTH_STENCIL;if(n===Eo)return r.RED;if(n===Ao)return r.RED_INTEGER;if(n===cl)return r.RG;if(n===Ro)return r.RG_INTEGER;if(n===_o)return r.RGBA_INTEGER;if(n===os||n===as||n===ls||n===cs)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Uo||n===Co||n===Io)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===No)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Po||n===Lo)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===No)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fo||n===Do||n===Vo||n===Oo||n===Bo||n===ko||n===Ko||n===zo||n===Go||n===Wo||n===qo||n===Ho||n===Xo||n===Jo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hs||n===Zo||n===Qo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hs)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===Yo||n===jo||n===$o)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===hs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new vt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:_0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends Dn{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,S=new Ll,m=t.getContextAttributes(),d=null,E=null,b=[],x=[],w=new We,R=null,_=new mt;_.viewport=new je;let I=new mt;I.viewport=new je;let T=[_,I],y=new lo,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=b[X];return te===void 0&&(te=new tr,b[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=b[X];return te===void 0&&(te=new tr,b[X]=te),te.getGripSpace()},this.getHand=function(X){let te=b[X];return te===void 0&&(te=new tr,b[X]=te),te.getHandSpace()};function V(X){let te=x.indexOf(X.inputSource);if(te===-1)return;let de=b[te];de!==void 0&&(de.update(X.inputSource,X.frame,c||o),de.dispatchEvent({type:X.type,data:X.inputSource}))}function K(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<b.length;X++){let te=x[X];te!==null&&(x[X]=null,b[X].disconnect(te))}C=null,k=null,S.reset(),e.setRenderTarget(d),p=null,f=null,h=null,i=null,E=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",K),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ie=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Si:pi,ie=m.stencil?Ci:ri);let ze={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new vn(f.textureWidth,f.textureHeight,{format:Zt,type:En,depthTexture:new Zr(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new vn(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:En,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Z(X){for(let te=0;te<X.removed.length;te++){let de=X.removed[te],ie=x.indexOf(de);ie>=0&&(x[ie]=null,b[ie].disconnect(de))}for(let te=0;te<X.added.length;te++){let de=X.added[te],ie=x.indexOf(de);if(ie===-1){for(let ze=0;ze<b.length;ze++)if(ze>=x.length){x.push(de),ie=ze;break}else if(x[ze]===null){x[ze]=de,ie=ze;break}if(ie===-1)break}let Te=b[ie];Te&&Te.connect(de)}}let z=new P,j=new P;function G(X,te,de){z.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);let ie=z.distanceTo(j),Te=te.projectionMatrix.elements,ze=de.projectionMatrix.elements,Q=Te[14]/(Te[10]-1),Ne=Te[14]/(Te[10]+1),_e=(Te[9]+1)/Te[5],Me=(Te[9]-1)/Te[5],U=(Te[8]-1)/Te[0],Ke=(ze[8]+1)/ze[0],Ie=Q*U,we=Q*Ke,ve=ie/(-U+Ke),Qe=ve*-U;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Qe),X.translateZ(ve),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Te[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ue=Q+ve,A=Ne+ve,v=Ie-Qe,D=we+(ie-Qe),H=_e*Ne/A*ue,J=Me*Ne/A*ue;X.projectionMatrix.makePerspective(v,D,H,J,ue,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let te=X.near,de=X.far;S.texture!==null&&(S.depthNear>0&&(te=S.depthNear),S.depthFar>0&&(de=S.depthFar)),y.near=I.near=_.near=te,y.far=I.far=_.far=de,(C!==y.near||k!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,k=y.far),_.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,y.layers.mask=_.layers.mask|I.layers.mask;let ie=X.parent,Te=y.cameras;ne(y,ie);for(let ze=0;ze<Te.length;ze++)ne(Te[ze],ie);Te.length===2?G(y,_,I):y.projectionMatrix.copy(_.projectionMatrix),ce(X,y,ie)};function ce(X,te,de){de===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(y)};let ye=null;function Le(X,te){if(u=te.getViewerPose(c||o),g=te,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ie=!1;de.length!==y.cameras.length&&(y.cameras.length=0,ie=!0);for(let Q=0;Q<de.length;Q++){let Ne=de[Q],_e=null;if(p!==null)_e=p.getViewport(Ne);else{let U=h.getViewSubImage(f,Ne);_e=U.viewport,Q===0&&(e.setRenderTargetTextures(E,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(E))}let Me=T[Q];Me===void 0&&(Me=new mt,Me.layers.enable(Q),Me.viewport=new je,T[Q]=Me),Me.matrix.fromArray(Ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(_e.x,_e.y,_e.width,_e.height),Q===0&&(y.matrix.copy(Me.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ie===!0&&y.cameras.push(Me)}let Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Q=h.getDepthInformation(de[0]);Q&&Q.isValid&&Q.texture&&S.init(e,Q,i.renderState)}}for(let de=0;de<b.length;de++){let ie=x[de],Te=b[de];ie!==null&&Te!==void 0&&Te.update(ie,te,c||o)}ye&&ye(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let He=new Eu;He.setAnimationLoop(Le),this.setAnimationLoop=function(X){ye=X},this.dispose=function(){}}},Li=new Ht,U0=new Fe;function C0(r,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sl(r)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,E,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),S(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,E,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===At&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===At&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),b=E.envMap,x=E.envMapRotation;b&&(m.envMap.value=b,Li.copy(x),Li.x*=-1,Li.y*=-1,Li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Li)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===At&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I0(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){let x=b.program;n.uniformBlockBinding(E,x)}function c(E,b){let x=i[E.id];x===void 0&&(g(E),x=u(E),i[E.id]=x,E.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(E,w);let R=e.render.frame;s[E.id]!==R&&(f(E),s[E.id]=R)}function u(E){let b=h();E.__bindingPointIndex=b;let x=r.createBuffer(),w=E.__size,R=E.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,w,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,x),x}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let b=i[E.id],x=E.uniforms,w=E.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let R=0,_=x.length;R<_;R++){let I=Array.isArray(x[R])?x[R]:[x[R]];for(let T=0,y=I.length;T<y;T++){let C=I[T];if(p(C,R,T,w)===!0){let k=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],K=0;for(let Z=0;Z<V.length;Z++){let z=V[Z],j=S(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,k+K,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,K),K+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(E,b,x,w){let R=E.value,_=b+"_"+x;if(w[_]===void 0)return typeof R=="number"||typeof R=="boolean"?w[_]=R:w[_]=R.clone(),!0;{let I=w[_];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return w[_]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(E){let b=E.uniforms,x=0,w=16;for(let _=0,I=b.length;_<I;_++){let T=Array.isArray(b[_])?b[_]:[b[_]];for(let y=0,C=T.length;y<C;y++){let k=T[y],V=Array.isArray(k.value)?k.value:[k.value];for(let K=0,Z=V.length;K<Z;K++){let z=V[K],j=S(z),G=x%w,ne=G%j.boundary,ce=G+ne;x+=ne,ce!==0&&w-ce<j.storage&&(x+=w-ce),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=j.storage}}}let R=x%w;return R>0&&(x+=w-R),E.__size=x,E.__cache={},this}function S(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function d(){for(let E in i)r.deleteBuffer(i[E]);o=[],i={},s={}}return{bind:l,update:c,dispose:d}}var ra=class{constructor(e={}){let{canvas:t=Xh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),S=new Int32Array(4),m=null,d=null,E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this.toneMapping=Gn,this.toneMappingExposure=1;let x=this,w=!1,R=0,_=0,I=null,T=-1,y=null,C=new je,k=new je,V=null,K=new Re(0),Z=0,z=t.width,j=t.height,G=1,ne=null,ce=null,ye=new je(0,0,z,j),Le=new je(0,0,z,j),He=!1,X=new sr,te=!1,de=!1;this.transmissionResolutionScale=1;let ie=new Fe,Te=new Fe,ze=new P,Q=new je,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Me(){return I===null?G:1}let U=n;function Ke(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let N="webgl2";if(U=Ke(N,M),U===null)throw Ke(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ie,we,ve,Qe,ue,A,v,D,H,J,q,xe,se,fe,Ve,ee,pe,Ee,Ue,me,Je,Be,ot,L;function oe(){Ie=new Zm(U),Ie.init(),Be=new R0(U,Ie),we=new zm(U,Ie,e,Be),ve=new E0(U,Ie),we.reverseDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Qe=new jm(U),ue=new u0,A=new A0(U,Ie,ve,ue,we,Be,Qe),v=new Wm(x),D=new Jm(x),H=new rd(U),ot=new km(U,H),J=new Qm(U,H,Qe,ot),q=new eg(U,J,H,Qe),Ue=new $m(U,we,A),ee=new Gm(ue),xe=new h0(x,v,D,Ie,we,ot,ee),se=new C0(x,ue),fe=new d0,Ve=new x0(Ie),Ee=new Bm(x,v,D,ve,q,p,l),pe=new T0(x,q,we),L=new I0(U,Qe,we,ve),me=new Km(U,Ie,Qe),Je=new Ym(U,Ie,Qe),Qe.programs=xe.programs,x.capabilities=we,x.extensions=Ie,x.properties=ue,x.renderLists=fe,x.shadowMap=pe,x.state=ve,x.info=Qe}oe();let W=new Nl(x,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Ie.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ie.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(z,j,!1))},this.getSize=function(M){return M.set(z,j)},this.setSize=function(M,N,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,j=N,t.width=Math.floor(M*G),t.height=Math.floor(N*G),O===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(z*G,j*G).floor()},this.setDrawingBufferSize=function(M,N,O){z=M,j=N,G=O,t.width=Math.floor(M*O),t.height=Math.floor(N*O),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(ye)},this.setViewport=function(M,N,O,B){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,N,O,B),ve.viewport(C.copy(ye).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Le)},this.setScissor=function(M,N,O,B){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,N,O,B),ve.scissor(k.copy(Le).multiplyScalar(G).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){ve.setScissorTest(He=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){ce=M},this.getClearColor=function(M){return M.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,O=!0){let B=0;if(M){let F=!1;if(I!==null){let $=I.texture.format;F=$===_o||$===Ro||$===Ao}if(F){let $=I.texture.type,ae=$===En||$===ri||$===hr||$===Ci||$===To||$===bo,ge=Ee.getClearColor(),Se=Ee.getClearAlpha(),Ce=ge.r,Pe=ge.g,be=ge.b;ae?(g[0]=Ce,g[1]=Pe,g[2]=be,g[3]=Se,U.clearBufferuiv(U.COLOR,0,g)):(S[0]=Ce,S[1]=Pe,S[2]=be,S[3]=Se,U.clearBufferiv(U.COLOR,0,S))}else B|=U.COLOR_BUFFER_BIT}N&&(B|=U.DEPTH_BUFFER_BIT),O&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ee.dispose(),fe.dispose(),Ve.dispose(),ue.dispose(),v.dispose(),D.dispose(),q.dispose(),ot.dispose(),L.dispose(),xe.dispose(),W.dispose(),W.removeEventListener("sessionstart",Sc),W.removeEventListener("sessionend",vc),ai.stop()};function Y(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let M=Qe.autoReset,N=pe.enabled,O=pe.autoUpdate,B=pe.needsUpdate,F=pe.type;oe(),Qe.autoReset=M,pe.enabled=N,pe.autoUpdate=O,pe.needsUpdate=B,pe.type=F}function le(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Oe(M){let N=M.target;N.removeEventListener("dispose",Oe),ct(N)}function ct(M){Rt(M),ue.remove(M)}function Rt(M){let N=ue.get(M).programs;N!==void 0&&(N.forEach(function(O){xe.releaseProgram(O)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,O,B,F,$){N===null&&(N=Ne);let ae=F.isMesh&&F.matrixWorld.determinant()<0,ge=ju(M,N,O,B,F);ve.setMaterial(B,ae);let Se=O.index,Ce=1;if(B.wireframe===!0){if(Se=J.getWireframeAttribute(O),Se===void 0)return;Ce=2}let Pe=O.drawRange,be=O.attributes.position,Ze=Pe.start*Ce,et=(Pe.start+Pe.count)*Ce;$!==null&&(Ze=Math.max(Ze,$.start*Ce),et=Math.min(et,($.start+$.count)*Ce)),Se!==null?(Ze=Math.max(Ze,0),et=Math.min(et,Se.count)):be!=null&&(Ze=Math.max(Ze,0),et=Math.min(et,be.count));let dt=et-Ze;if(dt<0||dt===1/0)return;ot.setup(F,B,ge,O,Se);let ht,Ye=me;if(Se!==null&&(ht=H.get(Se),Ye=Je,Ye.setIndex(ht)),F.isMesh)B.wireframe===!0?(ve.setLineWidth(B.wireframeLinewidth*Me()),Ye.setMode(U.LINES)):Ye.setMode(U.TRIANGLES);else if(F.isLine){let Ae=B.linewidth;Ae===void 0&&(Ae=1),ve.setLineWidth(Ae*Me()),F.isLineSegments?Ye.setMode(U.LINES):F.isLineLoop?Ye.setMode(U.LINE_LOOP):Ye.setMode(U.LINE_STRIP)}else F.isPoints?Ye.setMode(U.POINTS):F.isSprite&&Ye.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)si("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Ye.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ae=F._multiDrawStarts,Tt=F._multiDrawCounts,tt=F._multiDrawCount,sn=Se?H.get(Se).bytesPerElement:1,Vi=ue.get(B).currentProgram.getUniforms();for(let kt=0;kt<tt;kt++)Vi.setValue(U,"_gl_DrawID",kt),Ye.render(Ae[kt]/sn,Tt[kt])}else if(F.isInstancedMesh)Ye.renderInstances(Ze,dt,F.count);else if(O.isInstancedBufferGeometry){let Ae=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Tt=Math.min(O.instanceCount,Ae);Ye.renderInstances(Ze,dt,Tt)}else Ye.render(Ze,dt)};function nt(M,N,O){M.transparent===!0&&M.side===en&&M.forceSinglePass===!1?(M.side=At,M.needsUpdate=!0,vs(M,N,O),M.side=Wt,M.needsUpdate=!0,vs(M,N,O),M.side=en):vs(M,N,O)}this.compile=function(M,N,O=null){O===null&&(O=M),d=Ve.get(O),d.init(N),b.push(d),O.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),M!==O&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let B=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let $=F.material;if($)if(Array.isArray($))for(let ae=0;ae<$.length;ae++){let ge=$[ae];nt(ge,O,F),B.add(ge)}else nt($,O,F),B.add($)}),d=b.pop(),B},this.compileAsync=function(M,N,O=null){let B=this.compile(M,N,O);return new Promise(F=>{function $(){if(B.forEach(function(ae){ue.get(ae).currentProgram.isReady()&&B.delete(ae)}),B.size===0){F(M);return}setTimeout($,10)}Ie.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let rn=null;function _n(M){rn&&rn(M)}function Sc(){ai.stop()}function vc(){ai.start()}let ai=new Eu;ai.setAnimationLoop(_n),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(M){rn=M,W.setAnimationLoop(M),M===null?ai.stop():ai.start()},W.addEventListener("sessionstart",Sc),W.addEventListener("sessionend",vc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,N,I),d=Ve.get(M,b.length),d.init(N),b.push(d),Te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Te),de=this.localClippingEnabled,te=ee.init(this.clippingPlanes,de),m=fe.get(M,E.length),m.init(),E.push(m),W.enabled===!0&&W.isPresenting===!0){let $=x.xr.getDepthSensingMesh();$!==null&&ua($,N,-1/0,x.sortObjects)}ua(M,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ce),_e=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,_e&&Ee.addToRenderList(m,M),this.info.render.frame++,te===!0&&ee.beginShadows();let O=d.state.shadowsArray;pe.render(O,M,N),te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){let $=N.cameras;if(F.length>0)for(let ae=0,ge=$.length;ae<ge;ae++){let Se=$[ae];yc(B,F,M,Se)}_e&&Ee.render(M);for(let ae=0,ge=$.length;ae<ge;ae++){let Se=$[ae];xc(m,M,Se,Se.viewport)}}else F.length>0&&yc(B,F,M,N),_e&&Ee.render(M),xc(m,M,N);I!==null&&_===0&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(x,M,N),ot.resetDefaultState(),T=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],te===!0&&ee.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ua(M,N,O,B){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||X.intersectsSprite(M)){B&&Q.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Te);let ae=q.update(M),ge=M.material;ge.visible&&m.push(M,ae,ge,O,Q.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||X.intersectsObject(M))){let ae=q.update(M),ge=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Q.copy(M.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Q.copy(ae.boundingSphere.center)),Q.applyMatrix4(M.matrixWorld).applyMatrix4(Te)),Array.isArray(ge)){let Se=ae.groups;for(let Ce=0,Pe=Se.length;Ce<Pe;Ce++){let be=Se[Ce],Ze=ge[be.materialIndex];Ze&&Ze.visible&&m.push(M,ae,Ze,O,Q.z,be)}}else ge.visible&&m.push(M,ae,ge,O,Q.z,null)}}let $=M.children;for(let ae=0,ge=$.length;ae<ge;ae++)ua($[ae],N,O,B)}function xc(M,N,O,B){let F=M.opaque,$=M.transmissive,ae=M.transparent;d.setupLightsView(O),te===!0&&ee.setGlobalState(x.clippingPlanes,O),B&&ve.viewport(C.copy(B)),F.length>0&&Ss(F,N,O),$.length>0&&Ss($,N,O),ae.length>0&&Ss(ae,N,O),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function yc(M,N,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new vn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?ur:En,minFilter:un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let $=d.state.transmissionRenderTarget[B.id],ae=B.viewport||C;$.setSize(ae.z*x.transmissionResolutionScale,ae.w*x.transmissionResolutionScale);let ge=x.getRenderTarget();x.setRenderTarget($),x.getClearColor(K),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),_e&&Ee.render(O);let Se=x.toneMapping;x.toneMapping=Gn;let Ce=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),te===!0&&ee.setGlobalState(x.clippingPlanes,B),Ss(M,O,B),A.updateMultisampleRenderTarget($),A.updateRenderTargetMipmap($),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let be=0,Ze=N.length;be<Ze;be++){let et=N[be],dt=et.object,ht=et.geometry,Ye=et.material,Ae=et.group;if(Ye.side===en&&dt.layers.test(B.layers)){let Tt=Ye.side;Ye.side=At,Ye.needsUpdate=!0,Mc(dt,O,B,ht,Ye,Ae),Ye.side=Tt,Ye.needsUpdate=!0,Pe=!0}}Pe===!0&&(A.updateMultisampleRenderTarget($),A.updateRenderTargetMipmap($))}x.setRenderTarget(ge),x.setClearColor(K,Z),Ce!==void 0&&(B.viewport=Ce),x.toneMapping=Se}function Ss(M,N,O){let B=N.isScene===!0?N.overrideMaterial:null;for(let F=0,$=M.length;F<$;F++){let ae=M[F],ge=ae.object,Se=ae.geometry,Ce=B===null?ae.material:B,Pe=ae.group;ge.layers.test(O.layers)&&Mc(ge,N,O,Se,Ce,Pe)}}function Mc(M,N,O,B,F,$){M.onBeforeRender(x,N,O,B,F,$),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(x,N,O,B,M,$),F.transparent===!0&&F.side===en&&F.forceSinglePass===!1?(F.side=At,F.needsUpdate=!0,x.renderBufferDirect(O,N,B,F,M,$),F.side=Wt,F.needsUpdate=!0,x.renderBufferDirect(O,N,B,F,M,$),F.side=en):x.renderBufferDirect(O,N,B,F,M,$),M.onAfterRender(x,N,O,B,F,$)}function vs(M,N,O){N.isScene!==!0&&(N=Ne);let B=ue.get(M),F=d.state.lights,$=d.state.shadowsArray,ae=F.state.version,ge=xe.getParameters(M,F.state,$,N,O),Se=xe.getProgramCacheKey(ge),Ce=B.programs;B.environment=M.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(M.isMeshStandardMaterial?D:v).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",Oe),Ce=new Map,B.programs=Ce);let Pe=Ce.get(Se);if(Pe!==void 0){if(B.currentProgram===Pe&&B.lightsStateVersion===ae)return bc(M,ge),Pe}else ge.uniforms=xe.getUniforms(M),M.onBeforeCompile(ge,x),Pe=xe.acquireProgram(ge,Se),Ce.set(Se,Pe),B.uniforms=ge.uniforms;let be=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=ee.uniform),bc(M,ge),B.needsLights=ef(M),B.lightsStateVersion=ae,B.needsLights&&(be.ambientLightColor.value=F.state.ambient,be.lightProbe.value=F.state.probe,be.directionalLights.value=F.state.directional,be.directionalLightShadows.value=F.state.directionalShadow,be.spotLights.value=F.state.spot,be.spotLightShadows.value=F.state.spotShadow,be.rectAreaLights.value=F.state.rectArea,be.ltc_1.value=F.state.rectAreaLTC1,be.ltc_2.value=F.state.rectAreaLTC2,be.pointLights.value=F.state.point,be.pointLightShadows.value=F.state.pointShadow,be.hemisphereLights.value=F.state.hemi,be.directionalShadowMap.value=F.state.directionalShadowMap,be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,be.spotShadowMap.value=F.state.spotShadowMap,be.spotLightMatrix.value=F.state.spotLightMatrix,be.spotLightMap.value=F.state.spotLightMap,be.pointShadowMap.value=F.state.pointShadowMap,be.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Pe,B.uniformsList=null,Pe}function Tc(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=mr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function bc(M,N){let O=ue.get(M);O.outputColorSpace=N.outputColorSpace,O.batching=N.batching,O.batchingColor=N.batchingColor,O.instancing=N.instancing,O.instancingColor=N.instancingColor,O.instancingMorph=N.instancingMorph,O.skinning=N.skinning,O.morphTargets=N.morphTargets,O.morphNormals=N.morphNormals,O.morphColors=N.morphColors,O.morphTargetsCount=N.morphTargetsCount,O.numClippingPlanes=N.numClippingPlanes,O.numIntersection=N.numClipIntersection,O.vertexAlphas=N.vertexAlphas,O.vertexTangents=N.vertexTangents,O.toneMapping=N.toneMapping}function ju(M,N,O,B,F){N.isScene!==!0&&(N=Ne),A.resetTextureUnits();let $=N.fog,ae=B.isMeshStandardMaterial?N.environment:null,ge=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Et,Se=(B.isMeshStandardMaterial?D:v).get(B.envMap||ae),Ce=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Pe=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),be=!!O.morphAttributes.position,Ze=!!O.morphAttributes.normal,et=!!O.morphAttributes.color,dt=Gn;B.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(dt=x.toneMapping);let ht=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ye=ht!==void 0?ht.length:0,Ae=ue.get(B),Tt=d.state.lights;if(te===!0&&(de===!0||M!==y)){let It=M===y&&B.id===T;ee.setState(B,M,It)}let tt=!1;B.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Tt.state.version||Ae.outputColorSpace!==ge||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==Se||B.fog===!0&&Ae.fog!==$||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Ce||Ae.vertexTangents!==Pe||Ae.morphTargets!==be||Ae.morphNormals!==Ze||Ae.morphColors!==et||Ae.toneMapping!==dt||Ae.morphTargetsCount!==Ye)&&(tt=!0):(tt=!0,Ae.__version=B.version);let sn=Ae.currentProgram;tt===!0&&(sn=vs(B,N,F));let Vi=!1,kt=!1,Mr=!1,at=sn.getUniforms(),Yt=Ae.uniforms;if(ve.useProgram(sn.program)&&(Vi=!0,kt=!0,Mr=!0),B.id!==T&&(T=B.id,kt=!0),Vi||y!==M){ve.buffers.depth.getReversed()?(ie.copy(M.projectionMatrix),Zh(ie),Qh(ie),at.setValue(U,"projectionMatrix",ie)):at.setValue(U,"projectionMatrix",M.projectionMatrix),at.setValue(U,"viewMatrix",M.matrixWorldInverse);let Dt=at.map.cameraPosition;Dt!==void 0&&Dt.setValue(U,ze.setFromMatrixPosition(M.matrixWorld)),we.logarithmicDepthBuffer&&at.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&at.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,kt=!0,Mr=!0)}if(F.isSkinnedMesh){at.setOptional(U,F,"bindMatrix"),at.setOptional(U,F,"bindMatrixInverse");let It=F.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),at.setValue(U,"boneTexture",It.boneTexture,A))}F.isBatchedMesh&&(at.setOptional(U,F,"batchingTexture"),at.setValue(U,"batchingTexture",F._matricesTexture,A),at.setOptional(U,F,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",F._indirectTexture,A),at.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(U,"batchingColorTexture",F._colorsTexture,A));let jt=O.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&Ue.update(F,O,sn),(kt||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,at.setValue(U,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Yt.envMap.value=Se,Yt.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(Yt.envMapIntensity.value=N.environmentIntensity),kt&&(at.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ae.needsLights&&$u(Yt,Mr),$&&B.fog===!0&&se.refreshFogUniforms(Yt,$),se.refreshMaterialUniforms(Yt,B,G,j,d.state.transmissionRenderTarget[M.id]),mr.upload(U,Tc(Ae),Yt,A)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(mr.upload(U,Tc(Ae),Yt,A),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&at.setValue(U,"center",F.center),at.setValue(U,"modelViewMatrix",F.modelViewMatrix),at.setValue(U,"normalMatrix",F.normalMatrix),at.setValue(U,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let It=B.uniformsGroups;for(let Dt=0,fa=It.length;Dt<fa;Dt++){let li=It[Dt];L.update(li,sn),L.bind(li,sn)}}return sn}function $u(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function ef(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,N,O){ue.get(M.texture).__webglTexture=N,ue.get(M.depthTexture).__webglTexture=O;let B=ue.get(M);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let O=ue.get(M);O.__webglFramebuffer=N,O.__useDefaultFramebuffer=N===void 0};let tf=U.createFramebuffer();this.setRenderTarget=function(M,N=0,O=0){I=M,R=N,_=O;let B=!0,F=null,$=!1,ae=!1;if(M){let Se=ue.get(M);if(Se.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(Se.__webglFramebuffer===void 0)A.setupRenderTarget(M);else if(Se.__hasExternalTextures)A.rebindTextures(M,ue.get(M.texture).__webglTexture,ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let be=M.depthTexture;if(Se.__boundDepthTexture!==be){if(be!==null&&ue.has(be)&&(M.width!==be.image.width||M.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(M)}}let Ce=M.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ae=!0);let Pe=ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?F=Pe[N][O]:F=Pe[N],$=!0):M.samples>0&&A.useMultisampledRTT(M)===!1?F=ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[O]:F=Pe,C.copy(M.viewport),k.copy(M.scissor),V=M.scissorTest}else C.copy(ye).multiplyScalar(G).floor(),k.copy(Le).multiplyScalar(G).floor(),V=He;if(O!==0&&(F=tf),ve.bindFramebuffer(U.FRAMEBUFFER,F)&&B&&ve.drawBuffers(M,F),ve.viewport(C),ve.scissor(k),ve.setScissorTest(V),$){let Se=ue.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,O)}else if(ae){let Se=ue.get(M.texture),Ce=N;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.__webglTexture,O,Ce)}else if(M!==null&&O!==0){let Se=ue.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,O)}T=-1},this.readRenderTargetPixels=function(M,N,O,B,F,$,ae){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge){ve.bindFramebuffer(U.FRAMEBUFFER,ge);try{let Se=M.texture,Ce=Se.format,Pe=Se.type;if(!we.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-B&&O>=0&&O<=M.height-F&&U.readPixels(N,O,B,F,Be.convert(Ce),Be.convert(Pe),$)}finally{let Se=I!==null?ue.get(I).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(M,N,O,B,F,$,ae){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ae!==void 0&&(ge=ge[ae]),ge){let Se=M.texture,Ce=Se.format,Pe=Se.type;if(!we.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-B&&O>=0&&O<=M.height-F){ve.bindFramebuffer(U.FRAMEBUFFER,ge);let be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,$.byteLength,U.STREAM_READ),U.readPixels(N,O,B,F,Be.convert(Ce),Be.convert(Pe),0);let Ze=I!==null?ue.get(I).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Ze);let et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jh(U,et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,$),U.deleteBuffer(be),U.deleteSync(et),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,O=0){M.isTexture!==!0&&(si("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let B=Math.pow(2,-O),F=Math.floor(M.image.width*B),$=Math.floor(M.image.height*B),ae=N!==null?N.x:0,ge=N!==null?N.y:0;A.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,ae,ge,F,$),ve.unbindTexture()};let nf=U.createFramebuffer(),rf=U.createFramebuffer();this.copyTextureToTexture=function(M,N,O=null,B=null,F=0,$=null){M.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,M=arguments[1],N=arguments[2],$=arguments[3]||0,O=null),$===null&&(F!==0?(si("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=F,F=0):$=0);let ae,ge,Se,Ce,Pe,be,Ze,et,dt,ht=M.isCompressedTexture?M.mipmaps[$]:M.image;if(O!==null)ae=O.max.x-O.min.x,ge=O.max.y-O.min.y,Se=O.isBox3?O.max.z-O.min.z:1,Ce=O.min.x,Pe=O.min.y,be=O.isBox3?O.min.z:0;else{let jt=Math.pow(2,-F);ae=Math.floor(ht.width*jt),ge=Math.floor(ht.height*jt),M.isDataArrayTexture?Se=ht.depth:M.isData3DTexture?Se=Math.floor(ht.depth*jt):Se=1,Ce=0,Pe=0,be=0}B!==null?(Ze=B.x,et=B.y,dt=B.z):(Ze=0,et=0,dt=0);let Ye=Be.convert(N.format),Ae=Be.convert(N.type),Tt;N.isData3DTexture?(A.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Tt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let tt=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Vi=U.getParameter(U.UNPACK_SKIP_PIXELS),kt=U.getParameter(U.UNPACK_SKIP_ROWS),Mr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,be);let at=M.isDataArrayTexture||M.isData3DTexture,Yt=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let jt=ue.get(M),It=ue.get(N),Dt=ue.get(jt.__renderTarget),fa=ue.get(It.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let li=0;li<Se;li++)at&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(M).__webglTexture,F,be+li),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(N).__webglTexture,$,dt+li)),U.blitFramebuffer(Ce,Pe,ae,ge,Ze,et,ae,ge,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||ue.has(M)){let jt=ue.get(M),It=ue.get(N);ve.bindFramebuffer(U.READ_FRAMEBUFFER,nf),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,rf);for(let Dt=0;Dt<Se;Dt++)at?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,F,be+Dt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,F),Yt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.__webglTexture,$,dt+Dt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,$),F!==0?U.blitFramebuffer(Ce,Pe,ae,ge,Ze,et,ae,ge,U.COLOR_BUFFER_BIT,U.NEAREST):Yt?U.copyTexSubImage3D(Tt,$,Ze,et,dt+Dt,Ce,Pe,ae,ge):U.copyTexSubImage2D(Tt,$,Ze,et,Ce,Pe,ae,ge);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yt?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Tt,$,Ze,et,dt,ae,ge,Se,Ye,Ae,ht.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,$,Ze,et,dt,ae,ge,Se,Ye,ht.data):U.texSubImage3D(Tt,$,Ze,et,dt,ae,ge,Se,Ye,Ae,ht):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,Ze,et,ae,ge,Ye,Ae,ht.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,Ze,et,ht.width,ht.height,Ye,ht.data):U.texSubImage2D(U.TEXTURE_2D,$,Ze,et,ae,ge,Ye,Ae,ht);U.pixelStorei(U.UNPACK_ROW_LENGTH,tt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Vi),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Mr),$===0&&N.generateMipmaps&&U.generateMipmap(Tt),ve.unbindTexture()},this.copyTextureToTexture3D=function(M,N,O=null,B=null,F=0){return M.isTexture!==!0&&(si("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,M=arguments[2],N=arguments[3],F=arguments[4]||0),si('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,O,B,F)},this.initRenderTarget=function(M){ue.get(M).__webglFramebuffer===void 0&&A.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?A.setTextureCube(M,0):M.isData3DTexture?A.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?A.setTexture2DArray(M,0):A.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){R=0,_=0,I=null,ve.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Qt=Uint8Array,Sr=Uint16Array,P0=Int32Array,Uu=new Qt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cu=new Qt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),L0=new Qt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Iu=function(r,e){for(var t=new Sr(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new P0(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Pu=Iu(Uu,2),Lu=Pu.b,N0=Pu.r;Lu[28]=258,N0[258]=28;var Nu=Iu(Cu,0),F0=Nu.b,cy=Nu.r,Bl=new Sr(32768);for($e=0;$e<32768;++$e)qn=($e&43690)>>1|($e&21845)<<1,qn=(qn&52428)>>2|(qn&13107)<<2,qn=(qn&61680)>>4|(qn&3855)<<4,Bl[$e]=((qn&65280)>>8|(qn&255)<<8)>>1;var qn,$e,ds=(function(r,e,t){for(var n=r.length,i=0,s=new Sr(e);i<n;++i)r[i]&&++s[r[i]-1];var o=new Sr(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(t){a=new Sr(1<<e);var l=15-e;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],u=e-r[i],h=o[r[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Bl[h]>>l]=c}else for(a=new Sr(n),i=0;i<n;++i)r[i]&&(a[i]=Bl[o[r[i]-1]++]>>15-r[i]);return a}),ps=new Qt(288);for($e=0;$e<144;++$e)ps[$e]=8;var $e;for($e=144;$e<256;++$e)ps[$e]=9;var $e;for($e=256;$e<280;++$e)ps[$e]=7;var $e;for($e=280;$e<288;++$e)ps[$e]=8;var $e,Fu=new Qt(32);for($e=0;$e<32;++$e)Fu[$e]=5;var $e;var D0=ds(ps,9,1);var V0=ds(Fu,5,1),Vl=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},fn=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Ol=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},O0=function(r){return(r+7)/8|0},B0=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new Qt(r.subarray(e,t))};var k0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],dn=function(r,e,t){var n=new Error(e||k0[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,dn),!t)throw n;return n},K0=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new Qt(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new Qt(i*3));var c=function(Ne){var _e=t.length;if(Ne>_e){var Me=new Qt(Math.max(_e*2,Ne));Me.set(t),t=Me}},u=e.f||0,h=e.p||0,f=e.b||0,p=e.l,g=e.d,S=e.m,m=e.n,d=i*8;do{if(!p){u=fn(r,h,1);var E=fn(r,h+1,3);if(h+=3,E)if(E==1)p=D0,g=V0,S=9,m=5;else if(E==2){var R=fn(r,h,31)+257,_=fn(r,h+10,15)+4,I=R+fn(r,h+5,31)+1;h+=14;for(var T=new Qt(I),y=new Qt(19),C=0;C<_;++C)y[L0[C]]=fn(r,h+C*3,7);h+=_*3;for(var k=Vl(y),V=(1<<k)-1,K=ds(y,k,1),C=0;C<I;){var Z=K[fn(r,h,V)];h+=Z&15;var b=Z>>4;if(b<16)T[C++]=b;else{var z=0,j=0;for(b==16?(j=3+fn(r,h,3),h+=2,z=T[C-1]):b==17?(j=3+fn(r,h,7),h+=3):b==18&&(j=11+fn(r,h,127),h+=7);j--;)T[C++]=z}}var G=T.subarray(0,R),ne=T.subarray(R);S=Vl(G),m=Vl(ne),p=ds(G,S,1),g=ds(ne,m,1)}else dn(1);else{var b=O0(h)+4,x=r[b-4]|r[b-3]<<8,w=b+x;if(w>i){l&&dn(0);break}a&&c(f+x),t.set(r.subarray(b,w),f),e.b=f+=x,e.p=h=w*8,e.f=u;continue}if(h>d){l&&dn(0);break}}a&&c(f+131072);for(var ce=(1<<S)-1,ye=(1<<m)-1,Le=h;;Le=h){var z=p[Ol(r,h)&ce],He=z>>4;if(h+=z&15,h>d){l&&dn(0);break}if(z||dn(2),He<256)t[f++]=He;else if(He==256){Le=h,p=null;break}else{var X=He-254;if(He>264){var C=He-257,te=Uu[C];X=fn(r,h,(1<<te)-1)+Lu[C],h+=te}var de=g[Ol(r,h)&ye],ie=de>>4;de||dn(3),h+=de&15;var ne=F0[ie];if(ie>3){var te=Cu[ie];ne+=Ol(r,h)&(1<<te)-1,h+=te}if(h>d){l&&dn(0);break}a&&c(f+131072);var Te=f+X;if(f<ne){var ze=s-ne,Q=Math.min(ne,Te);for(ze+f<0&&dn(3);f<Q;++f)t[f]=n[ze+f]}for(;f<Te;++f)t[f]=t[f-ne]}}e.l=p,e.p=Le,e.b=f,e.f=u,p&&(u=1,e.m=S,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?B0(t,0,f):t.subarray(0,f)};var z0=new Qt(0);var G0=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&dn(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},W0=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function oa(r,e){var t=G0(r);return t+8>r.length&&dn(6,"invalid gzip data"),K0(r.subarray(t,-8),{i:2},e&&e.out||new Qt(W0(r)),e&&e.dictionary)}var q0=typeof TextDecoder<"u"&&new TextDecoder,H0=0;try{q0.decode(z0,{stream:!0}),H0=1}catch{}var ms={bones:["Head","Neck","LeftHandMiddle3","LeftHandMiddle2","LeftHandMiddle1","LeftHandIndex3","LeftHandIndex2","LeftHandIndex1","LeftHandRing3","LeftHandRing2","LeftHandRing1","LeftHandPinky3","LeftHandPinky2","LeftHandPinky1","LeftHandThumb3","LeftHandThumb2","LeftHandThumb1","LeftHand","LeftForeArm","LeftArm","LeftShoulder","RightHandIndex3","RightHandIndex2","RightHandIndex1","RightHandMiddle3","RightHandMiddle2","RightHandMiddle1","RightHandRing3","RightHandRing2","RightHandRing1","RightHandPinky3","RightHandPinky2","RightHandPinky1","RightHandThumb3","RightHandThumb2","RightHandThumb1","RightHand","RightForeArm","RightArm","RightShoulder","Spine2","Spine1","Spine","LeftToeBase","LeftFoot","LeftLeg","LeftUpLeg","RightToeBase","RightFoot","RightLeg","RightUpLeg","Hips"],clips:{stop:[0,226,45],"34":[226,121,24],"35":[347,121,24],"36":[468,121,24],"37":[589,121,24]},data:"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"};var aa=r=>An.smootherstep(r,0,1),vr=3+4*ms.bones.length,la=new Int16Array(oa(Uint8Array.from(atob(ms.data),r=>r.charCodeAt(0))).buffer),ca=new St,J0=new St;function kl(r,e){let[t,n,i]=ms.clips[r],s=An.clamp(e*i,0,n-1),o=Math.min(n-2,Math.floor(s)),a=(t+o)*vr,l=a+vr,c=s-o,u=new Float32Array(vr);for(let h=0;h<3;h++)u[h]=An.lerp(la[a+h],la[l+h],c)/2e4;for(let h=3;h<vr;h+=4)ca.fromArray(la,a+h).normalize().slerp(J0.fromArray(la,l+h).normalize(),c).toArray(u,h);return u}function Du(r,e,t){let n=new Float32Array(vr);for(let i=0;i<3;i++)n[i]=An.lerp(r[i],e[i],t);for(let i=3;i<vr;i+=4)St.slerpFlat(n,i,r,i,e,i,t);return n}function Vu(r,e){let t=ms.bones.map(u=>r["mixamorig"+u]),n=kl("stop",1/0),i=r.mixamorigHips,s=new St().setFromAxisAngle(new P(1,0,0),-7*Math.PI/180),o=e+3.85,a={Elegant:{duration:o}};for(let u of["34","35","36","37"])a[u]={duration:5};function l(u,h){if(u!=="Elegant")return{entry:o,pose:u==="Idle"?n:kl(u,h)};let f=h-e,p=kl("stop",f);return{entry:h,pose:f<2.91?p:Du(p,n,aa((f-2.91)/.94))}}function c({entry:u,pose:h},f){let p=u-e,g=aa((p+.14)/.28),S=.39*(1-aa((p+.42)/1.05));f.rotation.y=S;let m=1.14*Math.min(0,p)/e;i.position.z+=m-.51,i.position.lerp(new P().fromArray(h),g);for(let d=0;d<t.length;d++)ca.fromArray(h,3+d*4),t[d]===r.mixamorigHead&&ca.multiply(s),t[d].quaternion.slerp(ca,g);return f.position.set(0,0,0),1-aa((p+.4)/1.05)}return{apply:c,sample:l,clips:a,mix:(u,h,f)=>({entry:h.entry,pose:Du(u.pose,h.pose,f)})}}function Kl(r,e){if(e===ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===fr||e===us){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===fr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var yr=class extends Tn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new sc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new ec(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new tc(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new ic(t)}),this.register(function(t){return new nc(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new lc(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Kn.extractUrlBase(e);o=Kn.resolveURL(c,this.path)}else o=Kn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new lr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zu){try{o[qe.KHR_BINARY_GLTF]=new cc(e)}catch(h){i&&i(h);return}s=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new Hl;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new hc(s,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new uc;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new fc;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Z0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ql=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Re(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Et);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new kn(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new is(u),c.distance=h;break;case"spot":c=new ns(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Hl=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Et),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(i)}},Xl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Jl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(s)}},Zl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ql=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Yl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Et)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},jl=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},$l=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Et),Promise.all(s)}},ec=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},tc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Et),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(s)}},nc=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},ic=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},rc=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},sc=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},oc=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ac=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},lc=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==nn.TRIANGLES&&c.mode!==nn.TRIANGLE_STRIP&&c.mode!==nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let g of h){let S=new Fe,m=new P,d=new St,E=new P(1,1,1),b=new Wr(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,x),l.SCALE&&E.fromBufferAttribute(l.SCALE,x),b.setMatrixAt(x,S.compose(m,d,E));for(let x in l)if(x==="_COLOR_0"){let w=l[x];b.instanceColor=new ni(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);lt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},zu="glTF",gs=12,Ou={JSON:1313821514,BIN:5130562},cc=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gs,s=new DataView(e,gs),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Ou.JSON){let c=new Uint8Array(e,gs+o,a);this.content=n.decode(c)}else if(l===Ou.BIN){let c=gs+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=pc[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=pc[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=xr[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let S=p.attributes[g],m=l[g];m!==void 0&&(S.normalized=m)}h(p)},a,c,Et,f)})})}},uc=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fc=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},ha=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,g=e*c,S=g-c,m=-2*p+3*f,d=p-f,E=1-m,b=d-f+h;for(let x=0;x!==a;x++){let w=o[S+x+a],R=o[S+x+l]*u,_=o[g+x+a],I=o[g+x]*u;s[x]=E*w+b*R+m*_+d*I}return s}},Q0=new St,dc=class extends ha{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Q0.fromArray(s).normalize().toArray(s),s}},nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bu={9728:bt,9729:Lt,9984:yo,9985:cr,9986:Ui,9987:un},ku={33071:mn,33648:ti,10497:Sn},zl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y0={CUBICSPLINE:void 0,LINEAR:xi,STEP:vi},Gl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wt})),r.DefaultMaterial}function Di(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $0(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function eS(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tS(r){let e,t=r.extensions&&r.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wl(t.attributes):e=r.indices+":"+Wl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Wl(r.targets[n]);return e}function Wl(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function mc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nS(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iS=new Fe,gc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ei(this.options.manager):this.textureLoader=new rs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Di(s,a,i),Hn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Kn.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=zl[i.type],a=xr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new gt(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=zl[i.type],c=xr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,S,m;if(p&&p!==h){let d=Math.floor(f/p),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,b=t.cache.get(E);b||(S=new c(a,d*p,i.count*p/u),b=new nr(S,p/u),t.cache.add(E,b)),m=new ir(b,l,f%p/u,g)}else a===null?S=new c(i.count*l):S=new c(a,f,i.count*l),m=new gt(S,l,g);if(i.sparse!==void 0){let d=zl.SCALAR,E=xr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new E(o[1],b,i.sparse.count*d),R=new c(o[2],x,i.sparse.count*l);a!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,I=w.length;_<I;_++){let T=w[_];if(m.setX(T,R[_*l]),l>=2&&m.setY(T,R[_*l+1]),l>=3&&m.setZ(T,R[_*l+2]),l>=4&&m.setW(T,R[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Bu[f.magFilter]||Lt,u.minFilter=Bu[f.minFilter]||un,u.wrapS=ku[f.wrapS]||Sn,u.wrapT=ku[f.wrapT]||Sn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==Lt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(S){let m=new vt(S);m.needsUpdate=!0,f(m)}),t.load(Kn.resolveURL(h,s.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Hn(h,o),h.userData.mimeType=o.mimeType||nS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ar,Nt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new or,Nt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){let h=i[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Et),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ft)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=en);let u=s.alphaMode||Gl.OPAQUE;if(u===Gl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gl.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new We(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ft){let h=s.emissiveFactor;a.emissive=new Re().setRGB(h[0],h[1],h[2],Et)}return s.emissiveTexture!==void 0&&o!==Ft&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Hn(h,s),t.associations.set(h,{materials:e}),s.extensions&&Di(i,h,s),h})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ku(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=tS(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Ku(new Ot,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?j0(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let S=u[p],m=o[p],d,E=c[p];if(m.mode===nn.TRIANGLES||m.mode===nn.TRIANGLE_STRIP||m.mode===nn.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new Kr(S,E):new ut(S,E),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===nn.TRIANGLE_STRIP?d.geometry=Kl(d.geometry,us):m.mode===nn.TRIANGLE_FAN&&(d.geometry=Kl(d.geometry,fr));else if(m.mode===nn.LINES)d=new qr(S,E);else if(m.mode===nn.LINE_STRIP)d=new Ti(S,E);else if(m.mode===nn.LINE_LOOP)d=new Hr(S,E);else if(m.mode===nn.POINTS)d=new Xr(S,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&eS(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Hn(d,s),m.extensions&&Di(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&Di(i,h[0],s),h[0];let f=new Gt;s.extensions&&Di(i,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(An.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Fe;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gr(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],g=i.samplers[p.sampler],S=p.target,m=S.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;S.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",E)),c.push(g),u.push(S))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],S=h[3],m=h[4],d=[];for(let E=0,b=f.length;E<b;E++){let x=f[E],w=p[E],R=g[E],_=S[E],I=m[E];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let T=n._createAnimationTracks(x,w,R,_,I);if(T)for(let y=0;y<T.length;y++)d.push(T[y])}return new $r(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,iS)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new rr:c.length>1?u=new Gt:c.length===1?u=c[0]:u=new lt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Hn(u,s),s.extensions&&Di(n,u,s),s.matrix!==void 0){let h=new Fe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Gt;n.name&&(s.name=i.createUniqueName(n.name)),Hn(s,n),n.extensions&&Di(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof Nt||f instanceof vt)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];oi[s.path]===oi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(oi[s.path]){case oi.weights:c=xn;break;case oi.rotation:c=yn;break;case oi.position:case oi.scale:c=Mn;break;default:n.itemSize===1?c=xn:c=Mn;break}let u=i.interpolation!==void 0?Y0[i.interpolation]:xi,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+oi[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mc(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yn?dc:ha;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rS(r,e,t){let n=e.attributes,i=new qt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let u=mc(xr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new P,l=new P;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let S=mc(xr[f.componentType]);l.multiplyScalar(S)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Vt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ku(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=pc[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==Et&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Hn(r,e),rS(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?$0(r,e.targets,t):r})}function Gu(r){let e=new DataView(r.buffer).getUint32(0,!0),t=new TextDecoder,[n,i,s]=JSON.parse(t.decode(r.subarray(4,4+e))),o=e+4,a=new Uint8Array(n);a.set(r.subarray(o,o+28+i)),o+=28+i;let l=JSON.parse(t.decode(a.subarray(20,i+20))),c=new Map;if(s.forEach(([u,h,f],p)=>{let g=l.bufferViews[p],S=28+i+g.byteOffset,m=r.subarray(o,o+h);if(o+=h,u==="q"){let d=new Float32Array(a.buffer,S,h/2);for(let E=0;E<d.length;E++)d[E]=((m[E]|m[E+d.length]<<8)<<16>>16)/f}else if(a.set(m,S),u==="jpg"&&c.set(p,h),u.startsWith("i")){let d=u==="i5123"?Uint16Array:u==="i5125"?Uint32Array:Uint8Array,E=new d(a.buffer,S,h/d.BYTES_PER_ELEMENT);for(let b=1;b<E.length;b++)E[b]+=E[b-1]}}),o!==r.length)throw Error("Invalid model length");return{raw:a,jpg:c,spec:l,n:i}}function Wu(r,e){return r.register(t=>({name:"MiraSparse",beforeRoot(){let n=t.json;for(let i of n.images)e.has(i.bufferView)&&(i.mimeType="image/jpeg",n.bufferViews[i.bufferView].byteLength=e.get(i.bufferView));for(let i of n.meshes)for(let s of i.primitives){if(!s.targets?.length)continue;let o=n.accessors[s.attributes.POSITION].count,a=n.accessors.push({componentType:5126,type:"VEC3",count:o,min:[0,0,0],max:[0,0,0]})-1;s.targets=s.targets.map(()=>({POSITION:a}))}}})),r}function qu(r,e,t,n){let i=[];function s(o,a,l){return new o(t.buffer,28+n+e.bufferViews[a].byteOffset,l)}return r.scene.traverse(o=>{if(!o.isSkinnedMesh||!o.morphTargetInfluences)return;let a=r.parser.associations.get(o).meshes,l=e.meshes[a].primitives[0],c=o.geometry;c.morphAttributes={};for(let u of["POSITION","NORMAL"]){let h=[];if(l.targets.forEach((m,d)=>{let E=e.accessors[m[u]];if(E)if(E.sparse){let{count:b,indices:x,values:w}=E.sparse,R=x.componentType===5123?Uint16Array:x.componentType===5125?Uint32Array:Uint8Array;h.push({j:d,ids:s(R,x.bufferView,b),v:s(Float32Array,w.bufferView,b*3)})}else E.bufferView!==void 0&&h.push({j:d,ids:null,v:s(Float32Array,E.bufferView,E.count*3)})}),!h.length)continue;let f=u.toLowerCase(),p=new WeakMap,g=null,S=[];i.push(()=>{if(!o.visible)return;let m=c.attributes[f],d=m.array,E=o.morphTargetInfluences,b=g!==m;for(let{j:x}of h)if(S[x]!==E[x]){b=!0;break}if(b){g=m,p.has(m)||p.set(m,d.slice()),d.set(p.get(m));for(let{j:x,ids:w,v:R}of h){let _=E[x];if(S[x]=_,!!_)if(w)for(let I=0,T=0;I<w.length;I++,T+=3){let y=w[I]*3;d[y]+=R[T]*_,d[y+1]+=R[T+1]*_,d[y+2]+=R[T+2]*_}else for(let I=0;I<R.length;I++)d[I]+=R[I]*_}m.needsUpdate=!0}})}}),()=>{for(let o of i)o()}}var sS={room:"city",kitchen:"city",bedroom:"city",backyard:"patio",gym:"forest"},oS={room:.012,bedroom:.012},aS={room:[[-2.4,4.7],[3,4.7],[3,-1.6],[2.2,-1.75],[-1.2,-1.85],[-2.4,-.9]],kitchen:[[-2.4,4.7],[3,4.7],[3,1.2],[.4,-2.2],[-2.4,-2.2]],bedroom:[[-2.4,4.7],[3,4.7],[3,-.4],[.6,-1.9],[0,-2.5],[-1.4,-2.4],[-2.4,-.9]],gym:[[-2.4,4.7],[3,4.7],[3,-2.1],[-2.4,-2.1]],backyard:[[-5.8,6.6],[6.2,6.6],[6.2,-1.6],[2,-2.2],[-1.4,-2.2],[-5.8,.2]]},lS={city:.42,patio:.42,forest:.64},Hu="patio",Xu={morning:{day:[2.15,1.75,1.42],lamp:[.45,.3,.17],mira:[1,.97,.93],power:.97,sky:12174300},day:{day:[1.95,1.98,2.02],lamp:[.12,.09,.06],mira:[1,1,1],power:1,sky:7189478},twilight:{day:[.62,.45,.6],lamp:[1.75,1.15,.68],mira:[1,.93,.93],power:.88,sky:5066630},night:{day:[.1,.14,.27],lamp:[1.9,1.26,.76],mira:[1,.94,.9],power:.78,sky:404053}},Ju=[[1,1,1],[1.1,1,.86],[.62,.64,.78]],cS=`
attribute vec4 color;varying vec2 vUv;varying vec3 vLight;
void main(){vUv=uv;vLight=vec3(color.rg*color.rg*4.,color.b);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,hS=`
uniform sampler2D map;uniform vec3 tint,day,lamp,mood;varying vec2 vUv;varying vec3 vLight;
void main(){
 vec3 c=texture2D(map,vUv).rgb*tint*(vLight.r*day+vLight.g*lamp+vLight.b*(.25+lamp*1.3))*mood;
 c=mix(c,1.-.45*exp(-(c-.55)/.45),step(.55,c)); // soft highlights
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;function Zu(r,e){let t={value:new P},n={value:new P},i={value:new P(1,1,1)},s=new Map,o=new Map,a=new yr,l=new Ei,c=x=>new URL("./rooms/"+x+(x.endsWith(".glb")?"?v=2":""),import.meta.url).href,u={mira:Xu.day.mira,power:1},h=null,f=0,p=null,g=0,S=14,m=S*Math.PI/2,d=new ut(new Qr(S,S,1,72,1,!0),new Ft({side:At,toneMapped:!1}));d.visible=!1,r.add(d);function E(x){if(!s.has(x)){let w=a.loadAsync(c(x+".glb")).then(({scene:R})=>(R.traverse(_=>{if(!_.isMesh)return;let I=_.material;I.map.anisotropy=4,_.material=new Xt({uniforms:{map:{value:I.map},tint:{value:I.color},day:t,lamp:n,mood:i},vertexShader:cS,fragmentShader:hS,side:I.side})}),R));w.catch(()=>s.delete(x)),s.set(x,w)}return s.get(x)}function b(x){if(!o.has(x)){let w=l.loadAsync(c("view-"+x+".jpg")).then(R=>(R.colorSpace=ft,R.anisotropy=4,x.startsWith(Hu)?(R.wrapS=Sn,R.repeat.x=-1,R.offset.x=1):(R.wrapS=ti,R.repeat.x=-4,R.offset.x=2.5),R));w.catch(()=>o.delete(x)),o.set(x,w)}return o.get(x)}return{state:u,async show(x,w){let R=++g,_=sS[x],[I,T]=await Promise.all([E(x),b(_+"-"+w)]);if(R!==g)return;p!==I&&(p&&r.remove(p),r.add(I),p=I),h=aS[x],f=oS[x]||0;let y=Xu[w],C=m*(_===Hu?4:1)*T.image.height/T.image.width;t.value.set(...y.day),n.value.set(...y.lamp),u.mira=y.mira,u.power=y.power,d.material.map=T,d.material.needsUpdate=!0,d.visible=!0,d.scale.y=C,d.position.y=e+C*(.5-lS[_]),r.background=new Re(y.sky)},get ground(){return f},reach(x,w){let R=1/0;if(h)for(let _=0;_<h.length;_++){let[I,T]=h[_],[y,C]=h[(_+1)%h.length],k=T-C,V=y-I,K=x*k+w*V,Z=I*k+T*V;K*Z>0&&(R=Math.min(R,Z/K))}return R},mood(x){i.value.set(...Ju[x]),d.material.color.setRGB(...Ju[x])}}}var Yu=r=>Math.max(0,Math.min(1,r)),uS=r=>An.smootherstep(r,0,1),fS=1.9,Qu=30;async function dS(r){let e=await fetch(new URL("./rig.bin",import.meta.url));if(!e.ok)throw Error("Model "+e.status);let t=Number(e.headers.get("content-length"))||15e6,n=0,i=[],s=e.body.getReader();for(;;){let{done:p,value:g}=await s.read();if(p)break;i.push(g),n+=g.byteLength,r(.84*Yu(n/t))}let o=new Blob(i),a=window.DecompressionStream?new Uint8Array(await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):oa(new Uint8Array(await o.arrayBuffer())),{raw:l,spec:c,n:u,jpg:h}=Gu(a);r(.9);let f=await Wu(new yr,h).parseAsync(l.buffer,"");return{file:f,update:qu(f,c,l,u)}}async function wy(r,e){let t=new ra({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,1.6));let n=new kr,i=new mt(Qu,1,.05,60),{file:s,update:o}=await dS(e),a=s.scene;n.add(a);let l={yaw:0,tilt:0,target:.93,height:2.08,light:0},c=new es(16774641,15457791,1.75),u=new kn(16772834,1.95),h=new kn(16773850,2.25);u.position.set(-3,5,4),h.position.set(2,3,-3),n.add(u,c,h);let f=Zu(n,1);t.shadowMap.enabled=!0,t.shadowMap.type=co;let p=new kn(16777215,1e-4);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.radius=9,p.shadow.bias=-5e-4,Object.assign(p.shadow.camera,{left:-1.6,right:1.6,top:1.8,bottom:-1.8,near:1,far:12}),n.add(p,p.target);let g=new ut(new ii(5,5),new Yr({opacity:.3,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,n.add(g);let S=document.createElement("canvas");S.width=S.height=64;let m=S.getContext("2d"),d=m.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(0,0,0,.6)"),d.addColorStop(.45,"rgba(0,0,0,.28)"),d.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=d,m.fillRect(0,0,64,64);let E=[0,1].map(()=>{let Q=new ut(new ii(.3,.36),new Ft({map:new Jr(S),transparent:!0,depthWrite:!1}));return Q.rotation.x=-Math.PI/2,n.add(Q),Q}),b=[],x=new Set,w={},R={"Pose Smile":.1,"Pose Grin":.5,"Pose Laugh":.5,"Pose Surprise":.45,"Pose Pout":.35};a.traverse(Q=>{if(w[Q.name]=Q,!Q.isMesh||(Q.frustumCulled=!1,Q.castShadow=!0,Q.name.startsWith("Wear_Sage_Tier")&&(Q.renderOrder=5-Number(Q.name.slice(-1)),Q.material.opacity=Math.max(.78,Q.material.opacity)),Q.material.metalness>.4&&(Q.material.metalness=.28),Q.name==="Midnight"&&(Q.material.side=Wt,Q.material.normalScale.multiplyScalar(.8)),!Q.morphTargetDictionary||Q.name==="Midnight"||Q.name.startsWith("Wear_")))return;let Ne=Object.entries(Q.morphTargetDictionary);for(let[_e]of Ne)x.add(_e);b.push([Q,Ne])});let _=s.animations[0],I=_.duration,T=[];for(let Q of _.tracks){let[Ne,_e]=Q.name.split("."),Me=w[Ne];if(!Me||Ne==="Mandible"||_e==="morphTargetInfluences"&&Ne!=="Midnight"&&!Ne.startsWith("Wear_"))continue;let U=Q.createInterpolant(),Ke=U.evaluate(0).slice(),Ie=U.evaluate(I*.5);if(_e==="quaternion")St.slerpFlat(Ke,0,Ke,0,Ie,0,.5);else for(let we=0;we<Ke.length;we++)Ke[we]=(Ke[we]+Ie[we])*.5;T.push((we,ve)=>{let Qe=U.evaluate(we%I);if(_e==="quaternion")Me.quaternion.fromArray(Ke).slerp(V.fromArray(Qe),ve);else if(_e==="morphTargetInfluences")for(let ue=0;ue<Ke.length;ue++)Me[_e][ue]=Ke[ue]+(Qe[ue]-Ke[ue])*ve;else Me[_e].fromArray(Ke).lerp(K.fromArray(Qe),ve)})}let y=.003,C=[];a.traverse(Q=>{if(!Q.isSkinnedMesh||Q.name.startsWith("Wear_"))return;let Ne=new Set;Q.skeleton.bones.forEach((Ke,Ie)=>{/(Foot|Toe)/.test(Ke.name)&&Ne.add(Ie)});let{skinIndex:_e,skinWeight:Me}=Q.geometry.attributes,U=[];for(let Ke=0;Ke<_e.count;Ke++){let Ie=0;for(let we=0;we<4;we++)Ne.has(_e.getComponent(Ke,we))&&(Ie+=Me.getComponent(Ke,we));Ie>.5&&Ke%3===0&&U.push(Ke)}U.length&&C.push([Q,U])});let k=()=>{let Q=1/0;for(let[Ne,_e]of C)for(let Me of _e)Ne.getVertexPosition(Me,K).applyMatrix4(Ne.matrixWorld),K.y<Q&&(Q=K.y);return Q},V=new St,K=new P,Z=new Ht,z=w.mixamorigHead,j=w.mixamorigSpine2,G=w.Mandible,ne=new P(...G.userData.hingeAxis).normalize(),ce=new Map;for(let Q of[z,j,w.mixamorigLeftArm,w.mixamorigRightArm,w.mixamorigLeftForeArm,w.mixamorigRightForeArm])ce.set(Q,Q.quaternion.clone());let ye=Vu(w,I),{sample:Le,mix:He,clips:X}=ye,te=-1,de=null,ie=null;function Te(Q,Ne){let _e=Ne.entry,Me=1-uS((_e-I-.54)/1.7);for(let[v,D]of ce)v.quaternion.copy(D);for(let v of T)v(_e,Me);let U=ye.apply(Ne,a),Ke=w.mixamorigHips.position.clone().applyQuaternion(a.quaternion);p.position.set(Ke.x-.9,6,Ke.z-1.5),p.target.position.set(Ke.x,.4,Ke.z),g.position.set(Ke.x,f.ground+.002,Ke.z);for(let v of E)v.position.y=f.ground+.003;z.quaternion.multiply(V.setFromEuler(Z.set(Q.nod,Q.turn-.19*U,Q.roll))),j.rotation.x+=Q.breath*.012,G.quaternion.setFromAxisAngle(ne,(Q["Jaw Open"]||0)*Math.PI/15);let Ie=Q["Pose Ee"]||0,we=Q["Pose F V"]||0,ve=Math.min(1,.65*(Q["Pose Smile"]||0)+.9*(Q["Pose Grin"]||0));for(let[v,D]of b)for(let[H,J]of D){let q=Q[H]||0;R[H]&&(q*=1-Q.speechMix*Math.min(.8,R[H]+.45*(Q["Pose Oh"]||0)+.3*Ie+.6*we)),H==="Pose Ee"&&(q*=1-ve*Q.speechMix),H==="Pose F V"&&(q*=1-.5*ve*Q.speechMix),v.morphTargetInfluences[J]=q}o(),a.updateMatrixWorld(!0);let Qe=k();Number.isFinite(Qe)&&(a.position.y=f.ground-y-Qe,a.updateMatrixWorld(!0)),["Left","Right"].forEach((v,D)=>{w["mixamorig"+v+"ToeBase"].getWorldPosition(K),E[D].position.x=K.x,E[D].position.z=K.z,E[D].material.opacity=Yu(1.15-K.y/.16)});let{mira:ue,power:A}=f.state;if(l.light!==te||ue!==de){te=l.light,de=ue,f.mood(l.light),c.intensity=[1.72,1.6,1.1][l.light]*A,u.intensity=1.95*A,c.color.setHex(16774641),u.color.setHex([16773868,16762266,12899071][l.light]),h.color.setHex([16773598,16764818,11183359][l.light]);for(let v of[u,c])v.color.r*=ue[0],v.color.g*=ue[1],v.color.b*=ue[2]}if(!ie){let v=r.clientWidth,D=r.clientHeight;if(!v||!D)return;(r.width!==Math.floor(v*t.getPixelRatio())||r.height!==Math.floor(D*t.getPixelRatio()))&&t.setSize(v,D,!1);let H=r.getBoundingClientRect(),J=r.parentElement.getBoundingClientRect();i.aspect=J.width/J.height;let q=Math.max(l.height,.61/i.aspect),xe=l.target,se=Math.sin(l.yaw),fe=Math.cos(l.yaw),Ve=Math.min(q/(2*Math.tan(Qu*Math.PI/360)),f.reach(-se,fe));i.fov=Math.min(62,2*Math.atan(q/(2*Ve))*180/Math.PI);let ee=Math.max(-.06,Math.asin(Math.min(.9,(fS-xe)/Ve))+l.tilt);i.position.set(-Ve*Math.cos(ee)*se,Math.min(2.6,xe+Ve*Math.sin(ee)),Ve*Math.cos(ee)*fe);let pe=(i.position.y-xe)/Ve,Ee=Math.asin(Math.max(-1,Math.min(1,pe))),Ue=Ee*.65;i.lookAt(0,i.position.y-Math.tan(Ee-Ue)*Ve*Math.cos(Ee),0);let me=Math.tan(Ue)/(2*Math.tan(i.fov*Math.PI/360))*J.height;i.setViewOffset(J.width,J.height,H.left-J.left,H.top-J.top+me,H.width,H.height)}t.render(n,i)}let ze={view:l,room:f.show,names:[...x],render:Te,sample:Le,mix:He,clips:X,inXR:()=>!!ie};return navigator.xr&&(ze.enterXR=async(Q,Ne)=>{let _e=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});t.xr.enabled=!0,t.xr.setReferenceSpaceType(_e.enabledFeatures?.includes("local-floor")?"local-floor":"local"),await t.xr.setSession(_e),ie=_e;let Me=new Gt;return n.add(Me),Me.add(i),Me.position.set(0,_e.enabledFeatures?.includes("local-floor")?0:1.58,2.1),t.setAnimationLoop(Q),_e.addEventListener("end",()=>{t.setAnimationLoop(null),t.xr.enabled=!1,Me.remove(i),n.remove(Me),ie=null,Ne()},{once:!0}),_e},ze.exitXR=()=>ie?.end()),ze}export{wy as loadRig};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
