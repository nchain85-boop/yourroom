var Hu=0,zc=1,Vu=2;var ao=1,Gu=2,ti=3,Qt=0,Zt=1,At=2,Si=0,cs=1,Hc=2,Vc=3,Gc=4,Da=5,Qn=100,Wu=101,Xu=102,qu=103,Yu=104,$u=200,bs=201,Zu=202,Ju=203,ia=204,sa=205,Ku=206,ju=207,Qu=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Ua=0,Na=1,Fa=2,hs=3,Ba=4,Oa=5,ka=6,za=7,Wc=0,od=1,ad=2,Hn=0,ld=1,cd=2,hd=3,ud=4,dd=5,Ha=6,fd=7,Cc="attached",pd="detached",Xc=300,Ss=301,ws=302,Va=303,Ga=304,lo=306,ar=1e3,Bi=1001,ra=1002,kt=1003,md=1004;var co=1005;var dn=1006,Wa=1007;var ni=1008;var Vn=1009,qc=1010,Yc=1011,Mr=1012,Xa=1013,ii=1014,Gn=1015,Hi=1016,qa=1017,Ya=1018,br=1020,$c=35902,Zc=35899,Jc=1021,Kc=1022,xn=1023,lr=1026,Sr=1027,jc=1028,$a=1029,Qc=1030,Za=1031;var Ja=1033,ho=33776,uo=33777,fo=33778,po=33779,Ka=35840,ja=35841,Qa=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,vl=36494,yl=36495,Ml=36283,bl=36284,Sl=36285,wl=36286;var Xr=2300,oa=2301,ta=2302,Ic=2400,Pc=2401,Lc=2402;var gd=3200,El=3201;var eh=0,xd=1,wi="",un="srgb",us="srgb-linear",qr="linear",ut="srgb";var ls=7680;var Dc=519,_d=512,vd=513,yd=514,th=515,Md=516,bd=517,Sd=518,wd=519,Uc=35044;var mo="300 es",Bn=2e3,Yr=2001;var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,aa=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function gp(i,e){return(i%e+e)%e}function tc(i,e,t){return(1-t)*i+t*e}function Or(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||h!==p||c!==f||u!==g){let m=1-a,l=h*p+c*f+u*g+d*_,T=l>=0?1:-1,b=1-l*l;if(b>Number.EPSILON){let P=Math.sqrt(b),R=Math.atan2(P,l*T);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let M=a*T;if(h=h*m+p*M,c=c*m+f*M,u=u*m+g*M,d=d*m+_*M,m===1-a){let P=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=P,c*=P,u*=P,d*=P}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+h*f-c*p,e[t+1]=h*g+u*p+c*d-a*f,e[t+2]=c*g+u*f+a*p-h*d,e[t+3]=u*g-a*d-h*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),p=h(n/2),f=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"YZX":this._x=p*u*d+c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d-p*f*g;break;case"XZY":this._x=p*u*d-c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-h)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-h)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(h+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(h+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+h*c+o*d-a*u,this.y=n+h*u+a*c-r*d,this.z=s+h*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new z,uu=new $t,Je=class i{constructor(e,t,n,s,r,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],d=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],l=s[6],T=s[1],b=s[4],M=s[7],P=s[2],R=s[5],w=s[8];return r[0]=o*_+a*T+h*P,r[3]=o*m+a*b+h*R,r[6]=o*l+a*M+h*w,r[1]=c*_+u*T+d*P,r[4]=c*m+u*b+d*R,r[7]=c*l+u*M+d*w,r[2]=p*_+f*T+g*P,r[5]=p*m+f*b+g*R,r[8]=p*l+f*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],d=u*o-a*c,p=a*h-u*r,f=c*r-o*h,g=t*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(u*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Je;function nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=cr("canvas");return i.style.display="block",i}var du={};function hr(i){i in du||(du[i]=!0,console.warn(i))}function Td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var it=xp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,la=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=cr("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,rc=new z,en=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=dn,o=ni,a=xn,h=Vn,c=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=wr(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Xc;en.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],d=h[8],p=h[1],f=h[5],g=h[9],_=h[2],m=h[6],l=h[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,P=(l+1)/2,R=(u+p)/4,w=(d+_)/4,I=(g+m)/4;return b>M&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=w/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-_)/T,this.z=(p-u)/T,this.w=Math.acos((c+f+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Uo.subVectors(this.max,kr),$s.subVectors(e.a,kr),Zs.subVectors(e.b,kr),Js.subVectors(e.c,kr),Ii.subVectors(Zs,$s),Pi.subVectors(Js,Zs),ss.subVectors($s,Js);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ss.z,ss.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ss.z,0,-ss.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ss.y,ss.x,0];return!oc(t,$s,Zs,Js,Uo)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,$s,Zs,Js,Uo))?!1:(No.crossVectors(Ii,Pi),t=[No.x,No.y,No.z],oc(t,$s,Zs,Js,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,Do=new yi,$s=new z,Zs=new z,Js=new z,Ii=new z,Pi=new z,ss=new z,kr=new z,Uo=new z,No=new z,rs=new z;function oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),h=e.dot(rs),c=t.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var yp=new yi,zr=new z,ac=new z,kn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(ac)),this.expandByPoint(zr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=new z,lc=new z,Fo=new z,Li=new z,cc=new z,Bo=new z,hc=new z,fs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Li.dot(this.direction),h=-Li.dot(Fo),c=Li.lengthSq(),u=Math.abs(1-o*o),d,p,f,g;if(u>0)if(d=o*h-a,p=o*a-h,g=r*u,d>=0)if(p>=-g)if(p<=g){let _=1/u;d*=_,p*=_,f=d*(d+o*p+2*a)+p*(o*d+p+2*h)+c}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*h)+c;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*h)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-h),r),f=-d*d+p*(p+2*h)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-h),r),f=p*(p+2*h)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-h),r),f=-d*d+p*(p+2*h)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lc).addScaledVector(Fo,p),f}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,h=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,h=(e.min.z-p.z)*d),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){cc.subVectors(t,e),Bo.subVectors(n,e),hc.crossVectors(cc,Bo);let o=this.direction.dot(hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let h=a*this.direction.dot(Bo.crossVectors(Li,Bo));if(h<0)return null;let c=a*this.direction.dot(cc.cross(Li));if(c<0||h+c>o)return null;let u=-a*Li.dot(hc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,h,c,u,d,p,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,u,d,p,f,g,_,m)}set(e,t,n,s,r,o,a,h,c,u,d,p,f,g,_,m){let l=this.elements;return l[0]=e,l[4]=t,l[8]=n,l[12]=s,l[1]=r,l[5]=o,l[9]=a,l[13]=h,l[2]=c,l[6]=u,l[10]=d,l[14]=p,l[3]=f,l[7]=g,l[11]=_,l[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,f=o*d,g=a*u,_=a*d;t[0]=h*u,t[4]=-h*d,t[8]=c,t[1]=f+g*c,t[5]=p-_*c,t[9]=-a*h,t[2]=_-p*c,t[6]=g+f*c,t[10]=o*h}else if(e.order==="YXZ"){let p=h*u,f=h*d,g=c*u,_=c*d;t[0]=p+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+p*a,t[10]=o*h}else if(e.order==="ZXY"){let p=h*u,f=h*d,g=c*u,_=c*d;t[0]=p-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let p=o*u,f=o*d,g=a*u,_=a*d;t[0]=h*u,t[4]=g*c-f,t[8]=p*c+_,t[1]=h*d,t[5]=_*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let p=o*h,f=o*c,g=a*h,_=a*c;t[0]=h*u,t[4]=_-p*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=p-_*d}else if(e.order==="XZY"){let p=o*h,f=o*c,g=a*h,_=a*c;t[0]=h*u,t[4]=-d,t[8]=c*u,t[1]=p*d+_,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,bp)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Di.crossVectors(n,cn),Di.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Di.crossVectors(n,cn)),Di.normalize(),Oo.crossVectors(cn,Di),s[0]=Di.x,s[4]=Oo.x,s[8]=cn.x,s[1]=Di.y,s[5]=Oo.y,s[9]=cn.y,s[2]=Di.z,s[6]=Oo.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],d=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],l=n[14],T=n[3],b=n[7],M=n[11],P=n[15],R=s[0],w=s[4],I=s[8],S=s[12],y=s[1],D=s[5],O=s[9],W=s[13],q=s[2],E=s[6],C=s[10],F=s[14],N=s[3],H=s[7],K=s[11],ie=s[15];return r[0]=o*R+a*y+h*q+c*N,r[4]=o*w+a*D+h*E+c*H,r[8]=o*I+a*O+h*C+c*K,r[12]=o*S+a*W+h*F+c*ie,r[1]=u*R+d*y+p*q+f*N,r[5]=u*w+d*D+p*E+f*H,r[9]=u*I+d*O+p*C+f*K,r[13]=u*S+d*W+p*F+f*ie,r[2]=g*R+_*y+m*q+l*N,r[6]=g*w+_*D+m*E+l*H,r[10]=g*I+_*O+m*C+l*K,r[14]=g*S+_*W+m*F+l*ie,r[3]=T*R+b*y+M*q+P*N,r[7]=T*w+b*D+M*E+P*H,r[11]=T*I+b*O+M*C+P*K,r[15]=T*S+b*W+M*F+P*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],d=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],l=e[15];return g*(+r*h*d-s*c*d-r*a*p+n*c*p+s*a*f-n*h*f)+_*(+t*h*f-t*c*p+r*o*p-s*o*f+s*c*u-r*h*u)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+l*(-s*a*u-t*h*d+t*a*p+s*o*d-n*o*p+n*h*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],d=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],l=e[15],T=d*m*c-_*p*c+_*h*f-a*m*f-d*h*l+a*p*l,b=g*p*c-u*m*c-g*h*f+o*m*f+u*h*l-o*p*l,M=u*_*c-g*d*c+g*a*f-o*_*f-u*a*l+o*d*l,P=g*d*h-u*_*h-g*a*p+o*_*p+u*a*m-o*d*m,R=t*T+n*b+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=T*w,e[1]=(_*p*r-d*m*r-_*s*f+n*m*f+d*s*l-n*p*l)*w,e[2]=(a*m*r-_*h*r+_*s*c-n*m*c-a*s*l+n*h*l)*w,e[3]=(d*h*r-a*p*r-d*s*c+n*p*c+a*s*f-n*h*f)*w,e[4]=b*w,e[5]=(u*m*r-g*p*r+g*s*f-t*m*f-u*s*l+t*p*l)*w,e[6]=(g*h*r-o*m*r-g*s*c+t*m*c+o*s*l-t*h*l)*w,e[7]=(o*p*r-u*h*r+u*s*c-t*p*c-o*s*f+t*h*f)*w,e[8]=M*w,e[9]=(g*d*r-u*_*r-g*n*f+t*_*f+u*n*l-t*d*l)*w,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*l+t*a*l)*w,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*f-t*a*f)*w,e[12]=P*w,e[13]=(u*_*s-g*d*s+g*n*p-t*_*p-u*n*m+t*d*m)*w,e[14]=(g*a*s-o*_*s-g*n*h+t*_*h+o*n*m-t*a*m)*w,e[15]=(o*d*s-u*a*s+u*n*h-t*d*h-o*n*p+t*a*p)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,u=o+o,d=a+a,p=r*c,f=r*u,g=r*d,_=o*u,m=o*d,l=a*d,T=h*c,b=h*u,M=h*d,P=n.x,R=n.y,w=n.z;return s[0]=(1-(_+l))*P,s[1]=(f+M)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(p+l))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+b)*w,s[9]=(m-T)*w,s[10]=(1-(p+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let c=1/r,u=1/o,d=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn,h=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Yr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,h=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===Bn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Yr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new z,Nn=new tt,Mp=new z(0,0,0),bp=new z(1,1,1),Di=new z,Oo=new z,cn=new z,mu=new tt,gu=new $t,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gu.setFromEuler(this),this.setFromQuaternion(gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,xu=new z,js=new $t,mi=new tt,ko=new z,Hr=new z,wp=new z,Ep=new $t,_u=new z(1,0,0),vu=new z(0,1,0),yu=new z(0,0,1),Mu={type:"added"},Tp={type:"removed"},Qs={type:"childadded",child:null},uc={type:"childremoved",child:null},zt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new pn,n=new $t,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Je}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Hr,ko,this.up):mi.lookAt(ko,Hr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(mi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new z(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,gi=new z,dc=new z,xi=new z,er=new z,tr=new z,bu=new z,fc=new z,pc=new z,mc=new z,gc=new lt,xc=new lt,_c=new lt,Fi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),gi.subVectors(n,t),dc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(gi),h=Fn.dot(dc),c=gi.dot(gi),u=gi.dot(dc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*h-a*u)*p,g=(o*u-a*h)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,xi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,xi.x),h.addScaledVector(o,xi.y),h.addScaledVector(a,xi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),gi.subVectors(e,t),Fn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Fn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),tr.subVectors(r,n),fc.subVectors(e,n);let h=er.dot(fc),c=tr.dot(fc);if(h<=0&&c<=0)return t.copy(n);pc.subVectors(e,s);let u=er.dot(pc),d=tr.dot(pc);if(u>=0&&d<=u)return t.copy(s);let p=h*d-u*c;if(p<=0&&h>=0&&u<=0)return o=h/(h-u),t.copy(n).addScaledVector(er,o);mc.subVectors(e,r);let f=er.dot(mc),g=tr.dot(mc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-h*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(tr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return bu.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(bu,a);let l=1/(m+_+p);return o=_*l,a=p*l,t.copy(n).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},zo={h:0,s:0,l:0};function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=gp(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vc(o,r,e+1/3),this.g=vc(o,r,e),this.b=vc(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return it.workingToColorSpace(Wt.copy(this),e),Math.round(je(Wt.r*255,0,255))*65536+Math.round(je(Wt.g*255,0,255))*256+Math.round(je(Wt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=un){it.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(zo);let n=tc(Ui.h,zo.h,t),s=tc(Ui.s,zo.s,t),r=tc(Ui.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ue;Ue.NAMES=Ad;var Ap=0,Mi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=cs,this.side=Qt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==Qt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new z,Ho=new Be,Rp=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Or(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}};var $r=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=0,En=new tt,yc=new zt,nr=new z,hn=new yi,Vr=new yi,Bt=new z,Lt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?Zr:$r)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(hn.min,Vr.min),hn.expandByPoint(Bt),Bt.addVectors(hn.max,Vr.max),hn.expandByPoint(Bt)):(hn.expandByPoint(Vr.min),hn.expandByPoint(Vr.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),h&&(nr.fromBufferAttribute(e,c),Bt.add(nr)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let I=0;I<n.count;I++)a[I]=new z,h[I]=new z;let c=new z,u=new z,d=new z,p=new Be,f=new Be,g=new Be,_=new z,m=new z;function l(I,S,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(c),d.sub(c),f.sub(p),g.sub(p);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[I].add(_),a[S].add(_),a[y].add(_),h[I].add(m),h[S].add(m),h[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,S=T.length;I<S;++I){let y=T[I],D=y.start,O=y.count;for(let W=D,q=D+O;W<q;W+=3)l(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let b=new z,M=new z,P=new z,R=new z;function w(I){P.fromBufferAttribute(s,I),R.copy(P);let S=a[I];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),M.crossVectors(R,S);let D=M.dot(h[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,D)}for(let I=0,S=T.length;I<S;++I){let y=T[I],D=y.start,O=y.count;for(let W=D,q=D+O;W<q;W+=3)w(e.getX(W+0)),w(e.getX(W+1)),w(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,h=new z,c=new z,u=new z,d=new z;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),h.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,h){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(h.length*u),f=0,g=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?f=h[_]*a.data.stride+a.offset:f=h[_]*u;for(let l=0;l<u;l++)p[g++]=c[f++]}return new dt(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=e(p,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new tt,os=new fs,Vo=new kn,wu=new z,Go=new z,Wo=new z,Xo=new z,Mc=new z,qo=new z,Eu=new z,Yo=new z,gt=class extends zt{constructor(e=new Lt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],d=r[h];u!==0&&(Mc.fromBufferAttribute(d,e),o?qo.addScaledVector(Mc,u):qo.addScaledVector(Mc.sub(t),u))}t.add(qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(Vo.containsPoint(os.origin)===!1&&(os.intersectSphere(Vo,wu)===null||os.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),os.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],l=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,P=b;M<P;M+=3){let R=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);s=$o(this,l,e,n,c,u,d,R,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,l=_;m<l;m+=3){let T=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=$o(this,o,e,n,c,u,d,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],l=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,P=b;M<P;M+=3){let R=M,w=M+1,I=M+2;s=$o(this,l,e,n,c,u,d,R,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=g,l=_;m<l;m+=3){let T=m,b=m+1,M=m+2;s=$o(this,o,e,n,c,u,d,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,o,a){let h;if(e.side===Zt?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Qt,a),h===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:i}}function $o(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,Go),i.getVertexPosition(h,Wo),i.getVertexPosition(c,Xo);let u=Ip(i,e,t,n,Go,Wo,Xo,Eu);if(u){let d=new z;Fi.getBarycoord(Eu,Go,Wo,Xo,d),s&&(u.uv=Fi.getInterpolatedAttribute(s,a,h,c,d,new Be)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,a,h,c,d,new Be)),o&&(u.normal=Fi.getInterpolatedAttribute(o,a,h,c,d,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:h,c,normal:new z,materialIndex:0};Fi.getNormal(Go,Wo,Xo,p.normal),u.face=p,u.barycoord=d}return u}var Oi=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],d=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(d,2));function g(_,m,l,T,b,M,P,R,w,I,S){let y=M/w,D=P/I,O=M/2,W=P/2,q=R/2,E=w+1,C=I+1,F=0,N=0,H=new z;for(let K=0;K<C;K++){let ie=K*D-W;for(let Se=0;Se<E;Se++){let Re=Se*y-O;H[_]=Re*T,H[m]=ie*b,H[l]=q,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[l]=R>0?1:-1,u.push(H.x,H.y,H.z),d.push(Se/w),d.push(1-K/I),F+=1}}for(let K=0;K<I;K++)for(let ie=0;ie<w;ie++){let Se=p+ie+E*K,Re=p+ie+E*(K+1),He=p+(ie+1)+E*(K+1),Ae=p+(ie+1)+E*K;h.push(Se,Re,Ae),h.push(Re,He,Ae),N+=6}a.addGroup(f,N,S),f+=N,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Rd={clone:Es,merge:Xt},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new z,Tu=new Be,Au=new Be,Pt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Au),t.subVectors(Au,Tu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ec*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,sr=1,ua=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Pt(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new Pt(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new Pt(ir,sr,e,t);a.layers=this.layers,this.add(a);let h=new Pt(ir,sr,e,t);h.layers=this.layers,this.add(h);let c=new Pt(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kr=class extends en{constructor(e=[],t=Ss,n,s,r,o,a,h,c,u){super(e,t,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Si});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=dn),new ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},On=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),l=this._getHandJoint(c,_);m!==null&&(l.matrix.fromArray(m.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=m.radius),l.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var bi=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ru=new z,Cu=new lt,Iu=new lt,Np=new z,Pu=new tt,Zo=new z,bc=new kn,Lu=new tt,Sc=new fs,ps=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cc,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(s),e.ray.intersectsSphere(bc)!==!1&&(Lu.copy(s).invert(),Sc.copy(e.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&Sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Cu.fromBufferAttribute(s.attributes.skinIndex,e),Iu.fromBufferAttribute(s.attributes.skinWeight,e),Ru.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Iu.getComponent(r);if(o!==0){let a=Cu.getComponent(r);Pu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Np.copy(Ru).applyMatrix4(Pu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fa=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,h,c=kt,u=kt,d,p){super(null,o,a,h,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=new tt,Fp=new tt,jr=class i{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fp;Du.multiplyMatrices(a,t[r]),Du.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fa(t,e,e,xn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},zn=class extends dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var wc=new z,Bp=new z,Op=new Je,Tn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wc.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Op.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new kn,kp=new Be(.5,.5),Jo=new z,mr=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],d=r[5],p=r[6],f=r[7],g=r[8],_=r[9],m=r[10],l=r[11],T=r[12],b=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-o,f-u,l-g,P-T).normalize(),s[1].setComponents(c+o,f+u,l+g,P+T).normalize(),s[2].setComponents(c+a,f+d,l+_,P+b).normalize(),s[3].setComponents(c-a,f-d,l-_,P-b).normalize(),n)s[4].setComponents(h,p,m,M).normalize(),s[5].setComponents(c-h,f-p,l-m,P-M).normalize();else if(s[4].setComponents(c-h,f-p,l-m,P-M).normalize(),t===Bn)s[5].setComponents(c+h,f+p,l+m,P+M).normalize();else if(t===Yr)s[5].setComponents(h,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=kp.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pa=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new tt,Nc=new fs,Ko=new kn,jo=new z,Qr=class extends zt{constructor(e=new Lt,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Uu.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(Uu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,_=f;g<_;g++){let m=c.getX(g);jo.fromBufferAttribute(d,m),Nu(jo,m,h,s,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=p,_=f;g<_;g++)jo.fromBufferAttribute(d,g),Nu(jo,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,e,t,n,s,r,o){let a=Nc.distanceSqToPoint(i);if(a<t){let h=new z;Nc.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ms=class extends en{constructor(e,t,n=ii,s,r,o,a=kt,h=kt,c,u=lr,d=1){if(u!==lr&&u!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Be:new z);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,h=new tt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=h-this.aX,f=c-this.aY;h=p*u-f*d+this.aX,c=p*d+f*u+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ma=class extends to{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,u,d){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(h-o)/(u+d)+(h-a)/d;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Qo=new z,Ec=new sh,Tc=new sh,Ac=new sh,gr=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),c=Qo);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ec.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,_,m),Tc.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,_,m),Ac.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Tc.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),Ac.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(Ec.calc(h),Tc.calc(h),Ac.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function zp(i,e){let t=1-i;return t*t*e}function Hp(i,e){return 2*(1-i)*i*e}function Vp(i,e){return i*i*e}function Gr(i,e,t,n){return zp(i,e)+Hp(i,t)+Vp(i,n)}function Gp(i,e){let t=1-i;return t*t*t*e}function Wp(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function qp(i,e){return i*i*i*e}function Wr(i,e,t,n,s){return Gp(i,e)+Wp(i,t)+Xp(i,n)+qp(i,s)}var ga=class extends An{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,s.x,r.x,o.x,a.x),Wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends An{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,s.x,r.x,o.x,a.x),Wr(e,s.y,r.y,o.y,a.y),Wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends An{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends An{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends An{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gs=class extends An{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,h.x,c.x,u.x,d.x),Fu(a,h.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},Yp=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:gr,CubicBezierCurve:ga,CubicBezierCurve3:xa,EllipseCurve:to,LineCurve:_a,LineCurve3:va,QuadraticBezierCurve:ya,QuadraticBezierCurve3:gs,SplineCurve:Ma});var xs=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,d=e/a,p=t/h,f=[],g=[],_=[],m=[];for(let l=0;l<u;l++){let T=l*p-o;for(let b=0;b<c;b++){let M=b*d-r;g.push(M,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-l/h)}}for(let l=0;l<h;l++)for(let T=0;T<a;T++){let b=T+c*l,M=T+c*(l+1),P=T+1+c*(l+1),R=T+1+c*l;f.push(b,M,R),f.push(M,P,R)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xr=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,u=[],d=new z,p=new z,f=[],g=[],_=[],m=[];for(let l=0;l<=n;l++){let T=[],b=l/n,M=0;l===0&&o===0?M=.5/t:l===n&&h===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let R=P/t;d.x=-e*Math.cos(s+R*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(R+M,1-b),T.push(c++)}u.push(T)}for(let l=0;l<n;l++)for(let T=0;T<t;T++){let b=u[l][T+1],M=u[l][T],P=u[l+1][T],R=u[l+1][T+1];(l!==0||o>0)&&f.push(b,M,R),(l!==n-1||h<Math.PI)&&f.push(M,P,R)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _r=class i extends Lt{constructor(e=new gs(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,h=new z,c=new Be,u=new z,d=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(f,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),T(),l()}function m(b){u=e.getPointAt(b/t,u);let M=o.normals[b],P=o.binormals[b];for(let R=0;R<=s;R++){let w=R/s*Math.PI*2,I=Math.sin(w),S=-Math.cos(w);h.x=S*M.x+I*P.x,h.y=S*M.y+I*P.y,h.z=S*M.z+I*P.z,h.normalize(),p.push(h.x,h.y,h.z),a.x=u.x+n*h.x,a.y=u.y+n*h.y,a.z=u.z+n*h.z,d.push(a.x,a.y,a.z)}}function l(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let P=(s+1)*(b-1)+(M-1),R=(s+1)*b+(M-1),w=(s+1)*b+M,I=(s+1)*(b-1)+M;g.push(P,R,I),g.push(R,w,I)}}function T(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var no=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vr=class extends mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yr=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sa=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,a=2*t-n;break;case Lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Pc:o=e,h=2*n-t;break;case Lc:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,l=-p*m+2*p*_-p*g,T=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let P=0;P!==a;++P)r[P]=l*o[u+P]+T*o[c+P]+b*o[h+P]+M*o[d+P];return r}},wa=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(s-t),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[h+p]*u;return r}},Ea=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&$p(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)h=!0;else{let d=a*n,p=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[p+g]||_!==t[f+g]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=oa;var ki=class extends gn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Xr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="color";var Aa=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="number";var Ra=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,h);return r}},io=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends gn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Xr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="vector";var na={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ia=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new Ia,so=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,ro=class extends so{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=na.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=rr.get(o);d===void 0&&(d=[],rr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=cr("img");function h(){u(),t&&t(this);let d=rr.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),na.remove(`image:${e}`);let p=rr.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(d)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),na.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Pa=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Rc=new tt,Bu=new z,Ou=new z,Fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var vs=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends Fc{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends Pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ys=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var La=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rh="\\[\\]\\.:\\/",Zp=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",Jp="[^"+rh.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",oh),jp=/(WCOD+)?/.source.replace("WCOD",Jp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),tm=new RegExp("^"+Kp+jp+Qp+em+"$"),nm=["material","materials","bones","map"],Oc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Oc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var ku=new tt,Ms=class{constructor(e,t,n=0,s=1/0){this.ray=new fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ku.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(e,t=!0,n=[]){return kc(e,this,n,t),n.sort(zu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)kc(e[s],this,n,t);return n.sort(zu),n}};function zu(i,e){return i.distance-e.distance}function kc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)kc(r[o],e,t,!0)}}function ah(i,e,t,n){let s=im(n);switch(t){case Jc:return i*e;case jc:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case Kc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case el:return Math.max(i,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case Vn:case qc:return{byteLength:1,components:1};case Mr:case Yc:case Hi:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case ii:case Xa:case Gn:return{byteLength:4,components:1};case $c:case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rm(i){let e=new WeakMap;function t(a,h){let c=a.array,u=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,h,c){let u=h.array,d=h.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,L0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,B0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:om,alphahash_pars_fragment:am,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Cm,cube_uv_reflection_fragment:Im,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Dm,emissivemap_fragment:Um,emissivemap_pars_fragment:Nm,colorspace_fragment:Fm,colorspace_pars_fragment:Bm,envmap_fragment:Om,envmap_common_pars_fragment:km,envmap_pars_fragment:zm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:jm,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:$m,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Jm,lights_pars_begin:Km,lights_toon_fragment:Qm,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:og,lights_fragment_end:ag,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Eg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Dg,packing:Ug,premultiplied_alpha_fragment:Ng,project_vertex:Fg,dithering_fragment:Bg,dithering_pars_fragment:Og,roughnessmap_fragment:kg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:$g,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:e0,uv_pars_fragment:t0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:o0,backgroundCube_vert:a0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:d0,distanceRGBA_vert:f0,distanceRGBA_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:x0,linedashed_frag:_0,meshbasic_vert:v0,meshbasic_frag:y0,meshlambert_vert:M0,meshlambert_frag:b0,meshmatcap_vert:S0,meshmatcap_frag:w0,meshnormal_vert:E0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:I0,meshtoon_vert:P0,meshtoon_frag:L0,points_vert:D0,points_frag:U0,shadow_vert:N0,shadow_frag:F0,sprite_vert:B0,sprite_frag:O0},Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},si={basic:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Xt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Xt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Xt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Xt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Xt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Xt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Xt([Me.common,Me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Xt([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};si.physical={uniforms:Xt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Tl={r:0,b:0,g:0},Ts=new pn,k0=new tt;function z0(i,e,t,n,s,r,o){let a=new Ue(0),h=r===!0?0:1,c,u,d=null,p=0,f=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function _(b){let M=!1,P=g(b);P===null?l(a,h):P&&P.isColor&&(l(P,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let P=g(M);P&&(P.isCubeTexture||P.mapping===lo)?(u===void 0&&(u=new gt(new Oi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Es(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ts.copy(M.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Ts)),u.material.toneMapped=it.getTransfer(P.colorSpace)!==ut,(d!==P||p!==P.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=P,p=P.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new gt(new xs(2,2),new tn({name:"BackgroundMaterial",uniforms:Es(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(P.colorSpace)!==ut,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||p!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,p=P.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function l(b,M){b.getRGB(Tl,ih(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),h=M,l(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,l(a,h)},render:_,addToRenderList:m,dispose:T}}function H0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(y,D,O,W,q){let E=!1,C=d(W,O,D);r!==C&&(r=C,c(r.object)),E=f(y,W,O,q),E&&g(y,W,O,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,M(y,D,O,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function h(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,D,O){let W=O.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let E=q[D.id];E===void 0&&(E={},q[D.id]=E);let C=E[W];return C===void 0&&(C=p(h()),E[W]=C),C}function p(y){let D=[],O=[],W=[];for(let q=0;q<t;q++)D[q]=0,O[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:W,object:y,attributes:{},index:null}}function f(y,D,O,W){let q=r.attributes,E=D.attributes,C=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let K=q[N],ie=E[N];if(ie===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;C++}return r.attributesNum!==C||r.index!==W}function g(y,D,O,W){let q={},E=D.attributes,C=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let K=E[N];K===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),q[N]=ie,C++}r.attributes=q,r.attributesNum=C,r.index=W}function _(){let y=r.newAttributes;for(let D=0,O=y.length;D<O;D++)y[D]=0}function m(y){l(y,0)}function l(y,D){let O=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;O[y]=1,W[y]===0&&(i.enableVertexAttribArray(y),W[y]=1),q[y]!==D&&(i.vertexAttribDivisor(y,D),q[y]=D)}function T(){let y=r.newAttributes,D=r.enabledAttributes;for(let O=0,W=D.length;O<W;O++)D[O]!==y[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function b(y,D,O,W,q,E,C){C===!0?i.vertexAttribIPointer(y,D,O,q,E):i.vertexAttribPointer(y,D,O,W,q,E)}function M(y,D,O,W){_();let q=W.attributes,E=O.getAttributes(),C=D.defaultAttributeValues;for(let F in E){let N=E[F];if(N.location>=0){let H=q[F];if(H===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){let K=H.normalized,ie=H.itemSize,Se=e.get(H);if(Se===void 0)continue;let Re=Se.buffer,He=Se.type,Ae=Se.bytesPerElement,Z=He===i.INT||He===i.UNSIGNED_INT||H.gpuType===Xa;if(H.isInterleavedBufferAttribute){let te=H.data,ce=te.stride,Oe=H.offset;if(te.isInstancedInterleavedBuffer){for(let se=0;se<N.locationSize;se++)l(N.location+se,te.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<N.locationSize;se++)m(N.location+se);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let se=0;se<N.locationSize;se++)b(N.location+se,ie/N.locationSize,He,K,ce*Ae,(Oe+ie/N.locationSize*se)*Ae,Z)}else{if(H.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)l(N.location+te,H.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let te=0;te<N.locationSize;te++)m(N.location+te);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let te=0;te<N.locationSize;te++)b(N.location+te,ie/N.locationSize,He,K,ie*Ae,ie/N.locationSize*te*Ae,Z)}}else if(C!==void 0){let K=C[F];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}T()}function P(){I();for(let y in n){let D=n[y];for(let O in D){let W=D[O];for(let q in W)u(W[q].object),delete W[q];delete D[O]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let O in D){let W=D[O];for(let q in W)u(W[q].object),delete W[q];delete D[O]}delete n[y.id]}function w(y){for(let D in n){let O=n[D];if(O[y.id]===void 0)continue;let W=O[y.id];for(let q in W)u(W[q].object),delete W[q];delete O[y.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function V0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function h(c,u,d,p){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function G0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==xn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Gn&&!I)}function h(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:l,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function W0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Tn,a=new Je,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,l=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,b=T*4,M=l.clippingState||null;h.value=M,M=u(g,p,b,f);for(let P=0;P!==b;++P)M[P]=t[P];l.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,p,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=h.value,g!==!0||m===null){let l=f+_*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<l)&&(m=new Float32Array(l));for(let b=0,M=f;b!==_;++b,M+=4)o.copy(d[b]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function X0(i){let e=new WeakMap;function t(o,a){return a===Va?o.mapping=Ss:a===Ga&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===Ga)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new da(h.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=4,Id=[.125,.215,.35,.446,.526,.582],Cs=20,lh=new vs,Pd=new Ue,ch=null,hh=0,uh=0,dh=!1,Rs=(1+Math.sqrt(5))/2,Er=1/Rs,Ld=[new z(-Rs,Er,0),new z(Rs,Er,0),new z(-Er,0,Rs),new z(Er,0,Rs),new z(0,Rs,-Er),new z(0,Rs,Er),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],q0=new z,Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=q0}=r;ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Hi,format:xn,colorSpace:us,depthBuffer:!1},s=Dd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y0(r)),this._blurMaterial=$0(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,n,s,r){let h=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Pd),d.toneMapping=Hn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new ei({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new gt(new Oi,_),l=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,l=!0):(_.color.copy(Pd),l=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(h.up.set(0,c[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[b],r.y,r.z)):M===1?(h.up.set(0,0,c[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[b],r.z)):(h.up.set(0,c[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[b]));let P=this._cubeSize;Al(s,M*P,b>2?P:0,P,P),d.setRenderTarget(s),l&&d.render(m,h),d.render(e,h)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;Al(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ld[(s-r-1)%Ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new gt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let l=[],T=0;for(let w=0;w<Cs;++w){let I=w/_,S=Math.exp(-I*I/2);l.push(S),w===0?T+=S:w<m&&(T+=2*S)}for(let w=0;w<l.length;w++)l[w]=l[w]/T;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=l,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;let M=this._sizeLods[s],P=3*M*(s>b-Tr?s-b+Tr:0),R=4*(this._cubeSize-M);Al(t,P,R,3*M,2*M),h.setRenderTarget(t),h.render(d,lh)}};function Y0(i){let e=[],t=[],n=[],s=i,r=i-Tr+1+Id.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>i-Tr?h=Id[o-i+Tr-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,l=1,T=new Float32Array(_*g*f),b=new Float32Array(m*g*f),M=new Float32Array(l*g*f);for(let R=0;R<f;R++){let w=R%3*2/3-1,I=R>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];T.set(S,_*g*R),b.set(p,m*g*R);let y=[R,R,R,R,R,R];M.set(y,l*g*R)}let P=new Lt;P.setAttribute("position",new dt(T,_)),P.setAttribute("uv",new dt(b,m)),P.setAttribute("faceIndex",new dt(M,l)),e.push(P),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dd(i,e,t){let n=new fn(i,e,t);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $0(i,e,t){let n=new Float32Array(Cs),s=new z(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ud(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Nd(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function Z0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===Va||h===Ga,u=h===Ss||h===ws;if(c||u){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Rr(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Rr(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let h=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&h++;return h===c}function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function J0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,e,t,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function h(d){let p=d.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function c(d){let p=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let T=f.array;_=f.version;for(let b=0,M=T.length;b<M;b+=3){let P=T[b+0],R=T[b+1],w=T[b+2];p.push(P,R,R,w,w,P)}}else if(g!==void 0){let T=g.array;_=g.version;for(let b=0,M=T.length/3-1;b<M;b+=3){let P=b+0,R=b+1,w=b+2;p.push(P,R,R,w,w,P)}}else return;let m=new(nh(p)?Zr:$r)(p,1);m.version=_;let l=r.get(d);l&&e.remove(l),r.set(d,m)}function u(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:h,getWireframeAttribute:u}}function j0(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function h(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let l=0;l<g;l++)m+=f[l];t.update(m,n,1)}function d(p,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<p.length;l++)c(p[l]/o,f[l],_[l]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let l=0;for(let T=0;T<g;T++)l+=f[T]*_[T];t.update(l,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Q0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*P*4*d),w=new ds(R,M,P,d);w.type=Gn,w.needsUpdate=!0;let I=b*4;for(let y=0;y<d;y++){let D=m[y],O=l[y],W=T[y],q=M*P*4*y;for(let E=0;E<D.count;E++){let C=E*I;f===!0&&(s.fromBufferAttribute(D,E),R[q+C+0]=s.x,R[q+C+1]=s.y,R[q+C+2]=s.z,R[q+C+3]=0),g===!0&&(s.fromBufferAttribute(O,E),R[q+C+4]=s.x,R[q+C+5]=s.y,R[q+C+6]=s.z,R[q+C+7]=0),_===!0&&(s.fromBufferAttribute(W,E),R[q+C+8]=s.x,R[q+C+9]=s.y,R[q+C+10]=s.z,R[q+C+11]=W.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new Be(M,P)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function tx(i,e,t,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,d=e.get(h,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ef=new en,Fd=new ms(1,1),tf=new ds,nf=new ha,sf=new Kr,Bd=[],Od=[],kd=new Float32Array(16),zd=new Float32Array(9),Hd=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Ut(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),Ut(t,n)}}function lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),Ut(t,n)}}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fd.compareFunction=th,r=Fd):r=ef,t.setTexture2D(e||r,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nf,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sf,s)}function yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tf,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(i,e){i.uniform1fv(this.addr,e)}function Sx(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function wx(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ex(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rx(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Ix(i,e){i.uniform2iv(this.addr,e)}function Px(i,e){i.uniform3iv(this.addr,e)}function Lx(i,e){i.uniform4iv(this.addr,e)}function Dx(i,e){i.uniform1uiv(this.addr,e)}function Ux(i,e){i.uniform2uiv(this.addr,e)}function Nx(i,e){i.uniform3uiv(this.addr,e)}function Fx(i,e){i.uniform4uiv(this.addr,e)}function Bx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ef,r[o])}function Ox(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nf,r[o])}function kx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sf,r[o])}function zx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tf,r[o])}function Hx(i){switch(i){case 5126:return bx;case 35664:return Sx;case 35665:return wx;case 35666:return Ex;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}var ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Vd(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){Vd(t,c===void 0?new ph(a,i,e):new mh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new gh(a),Vd(t,d)),t=d}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Vx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Wx=0;function Xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wd=new Je;function qx(i){it._getMatrix(Wd,it.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(e),a)}else return r}function Yx(i,e){let t=qx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $x(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case Ha:t="AgX";break;case fd:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new z;function Zx(){it.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Kx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(Qx,t_)}var e_=new Map;function t_(i,e){let t=Ke[e];if(t===void 0){let n=e_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(n_,i_)}function i_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ao?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function r_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function a_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wc:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function l_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function c_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=s_(t),c=r_(t),u=o_(t),d=a_(t),p=l_(t),f=Jx(t),g=Kx(r),_=s.createProgram(),m,l,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),l.length>0&&(l+=`
`)):(m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),l=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Hn?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Yx("linearToOutputTexel",t.outputColorSpace),Zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=xh(o),o=qd(o,t),o=Yd(o,t),a=xh(a),a=qd(a,t),a=Yd(a,t),o=$d(o),a=$d(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,l=["#define varying in",t.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let b=T+m+o,M=T+l+a,P=Gd(s,s.VERTEX_SHADER,b),R=Gd(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(P)||"",q=s.getShaderInfoLog(R)||"",E=O.trim(),C=W.trim(),F=q.trim(),N=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,R);else{let K=Xd(s,P,"vertex"),ie=Xd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+E+`
`+K+`
`+ie)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(C===""||F==="")&&(H=!1);H&&(D.diagnostics={runnable:N,programLog:E,vertexShader:{log:C,prefix:m},fragmentShader:{log:F,prefix:l}})}s.deleteShader(P),s.deleteShader(R),I=new Ar(s,_),S=jx(s,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Gx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=R,this}var h_=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(i,e,t,n,s,r,o){let a=new dr,h=new _h,c=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,O,W){let q=O.fog,E=W.geometry,C=S.isMeshStandardMaterial?O.environment:null,F=(S.isMeshStandardMaterial?t:e).get(S.envMap||C),N=F&&F.mapping===lo?F.image.height:null,H=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let K=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ie=K!==void 0?K.length:0,Se=0;E.morphAttributes.position!==void 0&&(Se=1),E.morphAttributes.normal!==void 0&&(Se=2),E.morphAttributes.color!==void 0&&(Se=3);let Re,He,Ae,Z;if(H){let ct=si[H];Re=ct.vertexShader,He=ct.fragmentShader}else Re=S.vertexShader,He=S.fragmentShader,h.update(S),Ae=h.getVertexShaderID(S),Z=h.getFragmentShaderID(S);let te=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Oe=W.isInstancedMesh===!0,se=W.isBatchedMesh===!0,_e=!!S.map,Ne=!!S.matcap,U=!!F,qe=!!S.aoMap,Ge=!!S.lightMap,ke=!!S.bumpMap,Ce=!!S.normalMap,st=!!S.displacementMap,Te=!!S.emissiveMap,Ye=!!S.metalnessMap,rt=!!S.roughnessMap,he=S.anisotropy>0,x=S.clearcoat>0,v=S.dispersion>0,L=S.iridescence>0,k=S.sheen>0,Y=S.transmission>0,X=he&&!!S.anisotropyMap,pe=x&&!!S.clearcoatMap,ne=x&&!!S.clearcoatNormalMap,fe=x&&!!S.clearcoatRoughnessMap,ge=L&&!!S.iridescenceMap,ee=L&&!!S.iridescenceThicknessMap,re=k&&!!S.sheenColorMap,ve=k&&!!S.sheenRoughnessMap,me=!!S.specularMap,oe=!!S.specularColorMap,ye=!!S.specularIntensityMap,B=Y&&!!S.transmissionMap,le=Y&&!!S.thicknessMap,xe=!!S.gradientMap,Pe=!!S.alphaMap,ue=S.alphaTest>0,ae=!!S.alphaHash,Fe=!!S.extensions,Ze=Hn;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let _t={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:Re,fragmentShader:He,defines:S.defines,customVertexShaderID:Ae,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:se,batchingColor:se&&W._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&W.instanceColor!==null,instancingMorph:Oe&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:us,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:Ne,envMap:U,envMapMode:U&&F.mapping,envMapCubeUVHeight:N,aoMap:qe,lightMap:Ge,bumpMap:ke,normalMap:Ce,displacementMap:p&&st,emissiveMap:Te,normalMapObjectSpace:Ce&&S.normalMapType===xd,normalMapTangentSpace:Ce&&S.normalMapType===eh,metalnessMap:Ye,roughnessMap:rt,anisotropy:he,anisotropyMap:X,clearcoat:x,clearcoatMap:pe,clearcoatNormalMap:ne,clearcoatRoughnessMap:fe,dispersion:v,iridescence:L,iridescenceMap:ge,iridescenceThicknessMap:ee,sheen:k,sheenColorMap:re,sheenRoughnessMap:ve,specularMap:me,specularColorMap:oe,specularIntensityMap:ye,transmission:Y,transmissionMap:B,thicknessMap:le,gradientMap:xe,opaque:S.transparent===!1&&S.blending===cs&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ue,alphaHash:ae,combine:S.combine,mapUv:_e&&_(S.map.channel),aoMapUv:qe&&_(S.aoMap.channel),lightMapUv:Ge&&_(S.lightMap.channel),bumpMapUv:ke&&_(S.bumpMap.channel),normalMapUv:Ce&&_(S.normalMap.channel),displacementMapUv:st&&_(S.displacementMap.channel),emissiveMapUv:Te&&_(S.emissiveMap.channel),metalnessMapUv:Ye&&_(S.metalnessMap.channel),roughnessMapUv:rt&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:re&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(S.sheenRoughnessMap.channel),specularMapUv:me&&_(S.specularMap.channel),specularColorMapUv:oe&&_(S.specularColorMap.channel),specularIntensityMapUv:ye&&_(S.specularIntensityMap.channel),transmissionMapUv:B&&_(S.transmissionMap.channel),thicknessMapUv:le&&_(S.thicknessMap.channel),alphaMapUv:Pe&&_(S.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ce||he),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!E.attributes.uv&&(_e||Pe),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:W.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function l(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let y=g[S.type],D;if(y){let O=si[y];D=Rd.clone(O.uniforms)}else D=S.uniforms;return D}function P(S,y){let D;for(let O=0,W=u.length;O<W;O++){let q=u[O];if(q.cacheKey===y){D=q,++D.usedTimes;break}}return D===void 0&&(D=new c_(i,y,S,r),u.push(D)),D}function R(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function w(S){h.remove(S)}function I(){h.dispose()}return{getParameters:m,getProgramCacheKey:l,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:I}}function d_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,p,f,g,_,m){let l=i[e];return l===void 0?(l={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=l):(l.id=d.id,l.object=d,l.geometry=p,l.material=f,l.groupOrder=g,l.renderOrder=d.renderOrder,l.z=_,l.group=m),e++,l}function a(d,p,f,g,_,m){let l=o(d,p,f,g,_,m);f.transmission>0?n.push(l):f.transparent===!0?s.push(l):t.push(l)}function h(d,p,f,g,_,m){let l=o(d,p,f,g,_,m);f.transmission>0?n.unshift(l):f.transparent===!0?s.unshift(l):t.unshift(l)}function c(d,p){t.length>1&&t.sort(d||f_),n.length>1&&n.sort(p||Jd),s.length>1&&s.sort(p||Jd)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:c}}function p_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kd,i.set(n,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ue};break;case"SpotLight":t={position:new z,direction:new z,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x_=0;function __(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v_(i){let e=new m_,t=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new tt,o=new tt;function a(c){let u=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,l=0,T=0,b=0,M=0,P=0,R=0,w=0;c.sort(__);for(let S=0,y=c.length;S<y;S++){let D=c[S],O=D.color,W=D.intensity,q=D.distance,E=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*W,d+=O.g*W,p+=O.b*W;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],W);w++}else if(D.isDirectionalLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=E,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=C,f++}else if(D.isSpotLight){let C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(O).multiplyScalar(W),C.distance=q,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[_]=C;let F=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,F.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=F.matrix,D.castShadow){let N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=E,M++}_++}else if(D.isRectAreaLight){let C=e.get(D);C.color.copy(O).multiplyScalar(W),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=C,m++}else if(D.isPointLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){let F=D.shadow,N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=C,g++}else if(D.isHemisphereLight){let C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(W),C.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[l]=C,l++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==l||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==P||I.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=l,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=l,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=P,I.numLightProbes=w,n.version=x_++)}function h(c,u){let d=0,p=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let l=0,T=c.length;l<T;l++){let b=c[l];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function jd(i){let e=new v_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function h(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function y_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jd(i),e.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function S_(i,e,t){let n=new mr,s=new Be,r=new Be,o=new lt,a=new yr({depthPacking:El}),h=new ba,c={},u=t.maxTextureSize,d={[Qt]:Zt,[Zt]:Qt,[At]:At},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:M_,fragmentShader:b_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let l=this.type;this.render=function(R,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=l!==ti&&this.type===ti,q=l===ti&&this.type!==ti;for(let E=0,C=R.length;E<C;E++){let F=R[E],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();if(s.multiply(H),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,N.mapSize.y=r.y)),N.map===null||W===!0||q===!0){let ie=this.type!==ti?{minFilter:kt,magFilter:kt}:{};N.map!==null&&N.map.dispose(),N.map=new fn(s.x,s.y,ie),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let K=N.getViewportCount();for(let ie=0;ie<K;ie++){let Se=N.getViewport(ie);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),O.viewport(o),N.updateMatrices(F,ie),n=N.getFrustum(),M(w,I,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===ti&&T(N,I),N.needsUpdate=!1}l=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,D)};function T(R,w){let I=e.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fn(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,I,p,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,I,f,_,null)}function b(R,w,I,S){let y=null,D=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=I.isPointLight===!0?h:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=y.uuid,W=w.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let E=q[W];E===void 0&&(E=y.clone(),q[W]=E,w.addEventListener("dispose",P)),y=E}if(y.visible=w.visible,y.wireframe=w.wireframe,S===ti?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=I}return y}function M(R,w,I,S,y){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===ti)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let W=e.update(R),q=R.material;if(Array.isArray(q)){let E=W.groups;for(let C=0,F=E.length;C<F;C++){let N=E[C],H=q[N.materialIndex];if(H&&H.visible){let K=b(R,H,S,y);R.onBeforeShadow(i,R,w,I,W,K,N),i.renderBufferDirect(I,null,W,K,R,N),R.onAfterShadow(i,R,w,I,W,K,N)}}}else if(q.visible){let E=b(R,q,S,y);R.onBeforeShadow(i,R,w,I,W,E,null),i.renderBufferDirect(I,null,W,E,R,null),R.onAfterShadow(i,R,w,I,W,E,null)}}let O=R.children;for(let W=0,q=O.length;W<q;W++)M(O[W],w,I,S,y)}function P(R){R.target.removeEventListener("dispose",P);for(let I in c){let S=c[I],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var w_={[Ua]:Na,[Fa]:ka,[Ba]:za,[hs]:Oa,[Na]:Ua,[ka]:Fa,[za]:Ba,[Oa]:hs};function E_(i,e){function t(){let B=!1,le=new lt,xe=null,Pe=new lt(0,0,0,0);return{setMask:function(ue){xe!==ue&&!B&&(i.colorMask(ue,ue,ue,ue),xe=ue)},setLocked:function(ue){B=ue},setClear:function(ue,ae,Fe,Ze,_t){_t===!0&&(ue*=Ze,ae*=Ze,Fe*=Ze),le.set(ue,ae,Fe,Ze),Pe.equals(le)===!1&&(i.clearColor(ue,ae,Fe,Ze),Pe.copy(le))},reset:function(){B=!1,xe=null,Pe.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,xe=null,Pe=null,ue=null;return{setReversed:function(ae){if(le!==ae){let Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),le=ae;let Ze=ue;ue=null,this.setClear(Ze)}},getReversed:function(){return le},setTest:function(ae){ae?te(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ae){xe!==ae&&!B&&(i.depthMask(ae),xe=ae)},setFunc:function(ae){if(le&&(ae=w_[ae]),Pe!==ae){switch(ae){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ae}},setLocked:function(ae){B=ae},setClear:function(ae){ue!==ae&&(le&&(ae=1-ae),i.clearDepth(ae),ue=ae)},reset:function(){B=!1,xe=null,Pe=null,ue=null,le=!1}}}function s(){let B=!1,le=null,xe=null,Pe=null,ue=null,ae=null,Fe=null,Ze=null,_t=null;return{setTest:function(ct){B||(ct?te(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ct){le!==ct&&!B&&(i.stencilMask(ct),le=ct)},setFunc:function(ct,di,jn){(xe!==ct||Pe!==di||ue!==jn)&&(i.stencilFunc(ct,di,jn),xe=ct,Pe=di,ue=jn)},setOp:function(ct,di,jn){(ae!==ct||Fe!==di||Ze!==jn)&&(i.stencilOp(ct,di,jn),ae=ct,Fe=di,Ze=jn)},setLocked:function(ct){B=ct},setClear:function(ct){_t!==ct&&(i.clearStencil(ct),_t=ct)},reset:function(){B=!1,le=null,xe=null,Pe=null,ue=null,ae=null,Fe=null,Ze=null,_t=null}}}let r=new t,o=new n,a=new s,h=new WeakMap,c=new WeakMap,u={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,l=null,T=null,b=null,M=null,P=null,R=null,w=new Ue(0,0,0),I=0,S=!1,y=null,D=null,O=null,W=null,q=null,E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,F=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=F>=2);let H=null,K={},ie=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Re=new lt().fromArray(ie),He=new lt().fromArray(Se);function Ae(B,le,xe,Pe){let ue=new Uint8Array(4),ae=i.createTexture();i.bindTexture(B,ae),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<xe;Fe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return ae}let Z={};Z[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(hs),ke(!1),Ce(zc),te(i.CULL_FACE),qe(Si);function te(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ce(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Oe(B,le){return d[B]!==le?(i.bindFramebuffer(B,le),d[B]=le,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function se(B,le){let xe=f,Pe=!1;if(B){xe=p.get(le),xe===void 0&&(xe=[],p.set(le,xe));let ue=B.textures;if(xe.length!==ue.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Fe=ue.length;ae<Fe;ae++)xe[ae]=i.COLOR_ATTACHMENT0+ae;xe.length=ue.length,Pe=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(xe)}function _e(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Ne={[Qn]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};Ne[qu]=i.MIN,Ne[Yu]=i.MAX;let U={[$u]:i.ZERO,[bs]:i.ONE,[Zu]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(B,le,xe,Pe,ue,ae,Fe,Ze,_t,ct){if(B===Si){_===!0&&(ce(i.BLEND),_=!1);return}if(_===!1&&(te(i.BLEND),_=!0),B!==Da){if(B!==m||ct!==S){if((l!==Qn||M!==Qn)&&(i.blendEquation(i.FUNC_ADD),l=Qn,M=Qn),ct)switch(B){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,b=null,P=null,R=null,w.set(0,0,0),I=0,m=B,S=ct}return}ue=ue||le,ae=ae||xe,Fe=Fe||Pe,(le!==l||ue!==M)&&(i.blendEquationSeparate(Ne[le],Ne[ue]),l=le,M=ue),(xe!==T||Pe!==b||ae!==P||Fe!==R)&&(i.blendFuncSeparate(U[xe],U[Pe],U[ae],U[Fe]),T=xe,b=Pe,P=ae,R=Fe),(Ze.equals(w)===!1||_t!==I)&&(i.blendColor(Ze.r,Ze.g,Ze.b,_t),w.copy(Ze),I=_t),m=B,S=!1}function Ge(B,le){B.side===At?ce(i.CULL_FACE):te(i.CULL_FACE);let xe=B.side===Zt;le&&(xe=!xe),ke(xe),B.blending===cs&&B.transparent===!1?qe(Si):qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pe=B.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function Ce(B){B!==Hu?(te(i.CULL_FACE),B!==D&&(B===zc?i.cullFace(i.BACK):B===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),D=B}function st(B){B!==O&&(C&&i.lineWidth(B),O=B)}function Te(B,le,xe){B?(te(i.POLYGON_OFFSET_FILL),(W!==le||q!==xe)&&(i.polygonOffset(le,xe),W=le,q=xe)):ce(i.POLYGON_OFFSET_FILL)}function Ye(B){B?te(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function rt(B){B===void 0&&(B=i.TEXTURE0+E-1),H!==B&&(i.activeTexture(B),H=B)}function he(B,le,xe){xe===void 0&&(H===null?xe=i.TEXTURE0+E-1:xe=H);let Pe=K[xe];Pe===void 0&&(Pe={type:void 0,texture:void 0},K[xe]=Pe),(Pe.type!==B||Pe.texture!==le)&&(H!==xe&&(i.activeTexture(xe),H=xe),i.bindTexture(B,le||Z[B]),Pe.type=B,Pe.texture=le)}function x(){let B=K[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(B){Re.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Re.copy(B))}function ve(B){He.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),He.copy(B))}function me(B,le){let xe=c.get(le);xe===void 0&&(xe=new WeakMap,c.set(le,xe));let Pe=xe.get(B);Pe===void 0&&(Pe=i.getUniformBlockIndex(le,B.name),xe.set(B,Pe))}function oe(B,le){let Pe=c.get(le).get(B);h.get(le)!==Pe&&(i.uniformBlockBinding(le,Pe,B.__bindingPointIndex),h.set(le,Pe))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,K={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,l=null,T=null,b=null,M=null,P=null,R=null,w=new Ue(0,0,0),I=0,S=!1,y=null,D=null,O=null,W=null,q=null,Re.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ce,bindFramebuffer:Oe,drawBuffers:se,useProgram:_e,setBlending:qe,setMaterial:Ge,setFlipSided:ke,setCullFace:Ce,setLineWidth:st,setPolygonOffset:Te,setScissorTest:Ye,activeTexture:rt,bindTexture:he,unbindTexture:x,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:ge,texImage3D:ee,updateUBOMapping:me,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:fe,texSubImage2D:k,texSubImage3D:Y,compressedTexSubImage2D:X,compressedTexSubImage3D:pe,scissor:re,viewport:ve,reset:ye}}function T_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return f?new OffscreenCanvas(x,v):cr("canvas")}function _(x,v,L){let k=1,Y=he(x);if((Y.width>L||Y.height>L)&&(k=L/Math.max(Y.width,Y.height)),k<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let X=Math.floor(k*Y.width),pe=Math.floor(k*Y.height);d===void 0&&(d=g(X,pe));let ne=v?g(X,pe):d;return ne.width=X,ne.height=pe,ne.getContext("2d").drawImage(x,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+X+"x"+pe+")."),ne}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),x;return x}function m(x){return x.generateMipmaps}function l(x){i.generateMipmap(x)}function T(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(x,v,L,k,Y=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let X=v;if(v===i.RED&&(L===i.FLOAT&&(X=i.R32F),L===i.HALF_FLOAT&&(X=i.R16F),L===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.R8UI),L===i.UNSIGNED_SHORT&&(X=i.R16UI),L===i.UNSIGNED_INT&&(X=i.R32UI),L===i.BYTE&&(X=i.R8I),L===i.SHORT&&(X=i.R16I),L===i.INT&&(X=i.R32I)),v===i.RG&&(L===i.FLOAT&&(X=i.RG32F),L===i.HALF_FLOAT&&(X=i.RG16F),L===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RG8UI),L===i.UNSIGNED_SHORT&&(X=i.RG16UI),L===i.UNSIGNED_INT&&(X=i.RG32UI),L===i.BYTE&&(X=i.RG8I),L===i.SHORT&&(X=i.RG16I),L===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGB8UI),L===i.UNSIGNED_SHORT&&(X=i.RGB16UI),L===i.UNSIGNED_INT&&(X=i.RGB32UI),L===i.BYTE&&(X=i.RGB8I),L===i.SHORT&&(X=i.RGB16I),L===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),L===i.UNSIGNED_INT&&(X=i.RGBA32UI),L===i.BYTE&&(X=i.RGBA8I),L===i.SHORT&&(X=i.RGBA16I),L===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let pe=Y?qr:it.getTransfer(k);L===i.FLOAT&&(X=i.RGBA32F),L===i.HALF_FLOAT&&(X=i.RGBA16F),L===i.UNSIGNED_BYTE&&(X=pe===ut?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(x,v){let L;return x?v===null||v===ii||v===br?L=i.DEPTH24_STENCIL8:v===Gn?L=i.DEPTH32F_STENCIL8:v===Mr&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===br?L=i.DEPTH_COMPONENT24:v===Gn?L=i.DEPTH_COMPONENT32F:v===Mr&&(L=i.DEPTH_COMPONENT16),L}function P(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==kt&&x.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function R(x){let v=x.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&u.delete(v)}function w(x){let v=x.target;v.removeEventListener("dispose",w),y(v)}function I(x){let v=n.get(x);if(v.__webglInit===void 0)return;let L=x.source,k=p.get(L);if(k){let Y=k[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(x),Object.keys(k).length===0&&p.delete(L)}n.remove(x)}function S(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let L=x.source,k=p.get(L);delete k[v.__cacheKey],o.memory.textures--}function y(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let Y=0;Y<v.__webglFramebuffer[k].length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[k][Y]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=x.textures;for(let k=0,Y=L.length;k<Y;k++){let X=n.get(L[k]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(L[k])}n.remove(x)}let D=0;function O(){D=0}function W(){let x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function q(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function E(x,v){let L=n.get(x);if(x.isVideoTexture&&Ye(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&L.__version!==x.version){let k=x.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(L,x,v);return}}else x.isExternalTexture&&(L.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function C(x,v){let L=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&L.__version!==x.version){Z(L,x,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function F(x,v){let L=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&L.__version!==x.version){Z(L,x,v);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function N(x,v){let L=n.get(x);if(x.version>0&&L.__version!==x.version){te(L,x,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let H={[ar]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},K={[kt]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},ie={[_d]:i.NEVER,[wd]:i.ALWAYS,[vd]:i.LESS,[th]:i.LEQUAL,[yd]:i.EQUAL,[Sd]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function Se(x,v){if(v.type===Gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===Wa||v.magFilter===co||v.magFilter===ni||v.minFilter===dn||v.minFilter===Wa||v.minFilter===co||v.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,H[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,H[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,H[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,K[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,K[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==co&&v.minFilter!==ni||v.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Re(x,v){let L=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",R));let k=v.source,Y=p.get(k);Y===void 0&&(Y={},p.set(k,Y));let X=q(v);if(X!==x.__cacheKey){Y[X]===void 0&&(Y[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Y[X].usedTimes++;let pe=Y[x.__cacheKey];pe!==void 0&&(Y[x.__cacheKey].usedTimes--,pe.usedTimes===0&&S(v)),x.__cacheKey=X,x.__webglTexture=Y[X].texture}return L}function He(x,v,L){return Math.floor(Math.floor(x/L)/v)}function Ae(x,v,L,k){let X=x.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,k,v.data);else{X.sort((ee,re)=>ee.start-re.start);let pe=0;for(let ee=1;ee<X.length;ee++){let re=X[pe],ve=X[ee],me=re.start+re.count,oe=He(ve.start,v.width,4),ye=He(re.start,v.width,4);ve.start<=me+1&&oe===ye&&He(ve.start+ve.count-1,v.width,4)===oe?re.count=Math.max(re.count,ve.start+ve.count-re.start):(++pe,X[pe]=ve)}X.length=pe+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),fe=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ee=0,re=X.length;ee<re;ee++){let ve=X[ee],me=Math.floor(ve.start/4),oe=Math.ceil(ve.count/4),ye=me%v.width,B=Math.floor(me/v.width),le=oe,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,ye,B,le,xe,L,k,v.data)}x.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Z(x,v,L){let k=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=i.TEXTURE_3D);let Y=Re(x,v),X=v.source;t.bindTexture(k,x.__webglTexture,i.TEXTURE0+L);let pe=n.get(X);if(X.version!==pe.__version||Y===!0){t.activeTexture(i.TEXTURE0+L);let ne=it.getPrimaries(it.workingColorSpace),fe=v.colorSpace===wi?null:it.getPrimaries(v.colorSpace),ge=v.colorSpace===wi||ne===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ee=_(v.image,!1,s.maxTextureSize);ee=rt(v,ee);let re=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),me=b(v.internalFormat,re,ve,v.colorSpace,v.isVideoTexture);Se(k,v);let oe,ye=v.mipmaps,B=v.isVideoTexture!==!0,le=pe.__version===void 0||Y===!0,xe=X.dataReady,Pe=P(v,ee);if(v.isDepthTexture)me=M(v.format===Sr,v.type),le&&(B?t.texStorage2D(i.TEXTURE_2D,1,me,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,me,ee.width,ee.height,0,re,ve,null));else if(v.isDataTexture)if(ye.length>0){B&&le&&t.texStorage2D(i.TEXTURE_2D,Pe,me,ye[0].width,ye[0].height);for(let ue=0,ae=ye.length;ue<ae;ue++)oe=ye[ue],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,oe.width,oe.height,re,ve,oe.data):t.texImage2D(i.TEXTURE_2D,ue,me,oe.width,oe.height,0,re,ve,oe.data);v.generateMipmaps=!1}else B?(le&&t.texStorage2D(i.TEXTURE_2D,Pe,me,ee.width,ee.height),xe&&Ae(v,ee,re,ve)):t.texImage2D(i.TEXTURE_2D,0,me,ee.width,ee.height,0,re,ve,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,me,ye[0].width,ye[0].height,ee.depth);for(let ue=0,ae=ye.length;ue<ae;ue++)if(oe=ye[ue],v.format!==xn)if(re!==null)if(B){if(xe)if(v.layerUpdates.size>0){let Fe=ah(oe.width,oe.height,v.format,v.type);for(let Ze of v.layerUpdates){let _t=oe.data.subarray(Ze*Fe/oe.data.BYTES_PER_ELEMENT,(Ze+1)*Fe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ze,oe.width,oe.height,1,re,_t)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,oe.width,oe.height,ee.depth,re,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,me,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,oe.width,oe.height,ee.depth,re,ve,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,me,oe.width,oe.height,ee.depth,0,re,ve,oe.data)}else{B&&le&&t.texStorage2D(i.TEXTURE_2D,Pe,me,ye[0].width,ye[0].height);for(let ue=0,ae=ye.length;ue<ae;ue++)oe=ye[ue],v.format!==xn?re!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,oe.width,oe.height,re,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,oe.width,oe.height,re,ve,oe.data):t.texImage2D(i.TEXTURE_2D,ue,me,oe.width,oe.height,0,re,ve,oe.data)}else if(v.isDataArrayTexture)if(B){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,me,ee.width,ee.height,ee.depth),xe)if(v.layerUpdates.size>0){let ue=ah(ee.width,ee.height,v.format,v.type);for(let ae of v.layerUpdates){let Fe=ee.data.subarray(ae*ue/ee.data.BYTES_PER_ELEMENT,(ae+1)*ue/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,ee.width,ee.height,1,re,ve,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,re,ve,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,ee.width,ee.height,ee.depth,0,re,ve,ee.data);else if(v.isData3DTexture)B?(le&&t.texStorage3D(i.TEXTURE_3D,Pe,me,ee.width,ee.height,ee.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,re,ve,ee.data)):t.texImage3D(i.TEXTURE_3D,0,me,ee.width,ee.height,ee.depth,0,re,ve,ee.data);else if(v.isFramebufferTexture){if(le)if(B)t.texStorage2D(i.TEXTURE_2D,Pe,me,ee.width,ee.height);else{let ue=ee.width,ae=ee.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,me,ue,ae,0,re,ve,null),ue>>=1,ae>>=1}}else if(ye.length>0){if(B&&le){let ue=he(ye[0]);t.texStorage2D(i.TEXTURE_2D,Pe,me,ue.width,ue.height)}for(let ue=0,ae=ye.length;ue<ae;ue++)oe=ye[ue],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,re,ve,oe):t.texImage2D(i.TEXTURE_2D,ue,me,re,ve,oe);v.generateMipmaps=!1}else if(B){if(le){let ue=he(ee);t.texStorage2D(i.TEXTURE_2D,Pe,me,ue.width,ue.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,ee)}else t.texImage2D(i.TEXTURE_2D,0,me,re,ve,ee);m(v)&&l(k),pe.__version=X.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function te(x,v,L){if(v.image.length!==6)return;let k=Re(x,v),Y=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+L);let X=n.get(Y);if(Y.version!==X.__version||k===!0){t.activeTexture(i.TEXTURE0+L);let pe=it.getPrimaries(it.workingColorSpace),ne=v.colorSpace===wi?null:it.getPrimaries(v.colorSpace),fe=v.colorSpace===wi||pe===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,ee=v.image[0]&&v.image[0].isDataTexture,re=[];for(let ae=0;ae<6;ae++)!ge&&!ee?re[ae]=_(v.image[ae],!0,s.maxCubemapSize):re[ae]=ee?v.image[ae].image:v.image[ae],re[ae]=rt(v,re[ae]);let ve=re[0],me=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),ye=b(v.internalFormat,me,oe,v.colorSpace),B=v.isVideoTexture!==!0,le=X.__version===void 0||k===!0,xe=Y.dataReady,Pe=P(v,ve);Se(i.TEXTURE_CUBE_MAP,v);let ue;if(ge){B&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ye,ve.width,ve.height);for(let ae=0;ae<6;ae++){ue=re[ae].mipmaps;for(let Fe=0;Fe<ue.length;Fe++){let Ze=ue[Fe];v.format!==xn?me!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Ze.width,Ze.height,me,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,ye,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Ze.width,Ze.height,me,oe,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,ye,Ze.width,Ze.height,0,me,oe,Ze.data)}}}else{if(ue=v.mipmaps,B&&le){ue.length>0&&Pe++;let ae=he(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ye,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ee){B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,re[ae].width,re[ae].height,me,oe,re[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,re[ae].width,re[ae].height,0,me,oe,re[ae].data);for(let Fe=0;Fe<ue.length;Fe++){let _t=ue[Fe].image[ae].image;B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,_t.width,_t.height,me,oe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,ye,_t.width,_t.height,0,me,oe,_t.data)}}else{B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,me,oe,re[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,me,oe,re[ae]);for(let Fe=0;Fe<ue.length;Fe++){let Ze=ue[Fe];B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,me,oe,Ze.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,ye,me,oe,Ze.image[ae])}}}m(v)&&l(i.TEXTURE_CUBE_MAP),X.__version=Y.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function ce(x,v,L,k,Y,X){let pe=r.convert(L.format,L.colorSpace),ne=r.convert(L.type),fe=b(L.internalFormat,pe,ne,L.colorSpace),ge=n.get(v),ee=n.get(L);if(ee.__renderTarget=v,!ge.__hasExternalTextures){let re=Math.max(1,v.width>>X),ve=Math.max(1,v.height>>X);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,X,fe,re,ve,v.depth,0,pe,ne,null):t.texImage2D(Y,X,fe,re,ve,0,pe,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),Te(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,Y,ee.__webglTexture,0,st(v)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,Y,ee.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(x,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let k=v.depthTexture,Y=k&&k.isDepthTexture?k.type:null,X=M(v.stencilBuffer,Y),pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=st(v);Te(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,X,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,x)}else{let k=v.textures;for(let Y=0;Y<k.length;Y++){let X=k[Y],pe=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),fe=b(X.internalFormat,pe,ne,X.colorSpace),ge=st(v);L&&Te(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,fe,v.width,v.height):Te(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,fe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,fe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(v.depthTexture);k.__renderTarget=v,(!k.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),E(v.depthTexture,0);let Y=k.__webglTexture,X=st(v);if(v.depthTexture.format===lr)Te(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(v.depthTexture.format===Sr)Te(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function _e(x){let v=n.get(x),L=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let k=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",Y)};k.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=k}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let k=x.texture.mipmaps;k&&k.length>0?se(v.__webglFramebuffer[0],x):se(v.__webglFramebuffer,x)}else if(L){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=i.createRenderbuffer(),Oe(v.__webglDepthbuffer[k],x,!1);else{let Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}else{let k=x.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Oe(v.__webglDepthbuffer,x,!1);else{let Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(x,v,L){let k=n.get(x);v!==void 0&&ce(k.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&_e(x)}function U(x){let v=x.texture,L=n.get(x),k=n.get(v);x.addEventListener("dispose",w);let Y=x.textures,X=x.isWebGLCubeRenderTarget===!0,pe=Y.length>1;if(pe||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=v.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[ne]=[];for(let fe=0;fe<v.mipmaps.length;fe++)L.__webglFramebuffer[ne][fe]=i.createFramebuffer()}else L.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)L.__webglFramebuffer[ne]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ne=0,fe=Y.length;ne<fe;ne++){let ge=n.get(Y[ne]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&Te(x)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ne=0;ne<Y.length;ne++){let fe=Y[ne];L.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ne]);let ge=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),re=b(fe.internalFormat,ge,ee,fe.colorSpace,x.isXRRenderTarget===!0),ve=st(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,re,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,L.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(L.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Se(i.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)ce(L.__webglFramebuffer[ne][fe],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe);else ce(L.__webglFramebuffer[ne],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(v)&&l(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ne=0,fe=Y.length;ne<fe;ne++){let ge=Y[ne],ee=n.get(ge),re=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(re=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ee.__webglTexture),Se(re,ge),ce(L.__webglFramebuffer,x,ge,i.COLOR_ATTACHMENT0+ne,re,0),m(ge)&&l(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ne=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,k.__webglTexture),Se(ne,v),v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)ce(L.__webglFramebuffer[fe],x,v,i.COLOR_ATTACHMENT0,ne,fe);else ce(L.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,ne,0);m(v)&&l(ne),t.unbindTexture()}x.depthBuffer&&_e(x)}function qe(x){let v=x.textures;for(let L=0,k=v.length;L<k;L++){let Y=v[L];if(m(Y)){let X=T(x),pe=n.get(Y).__webglTexture;t.bindTexture(X,pe),l(X),t.unbindTexture()}}}let Ge=[],ke=[];function Ce(x){if(x.samples>0){if(Te(x)===!1){let v=x.textures,L=x.width,k=x.height,Y=i.COLOR_BUFFER_BIT,X=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(x),ne=v.length>1;if(ne)for(let ge=0;ge<v.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let fe=x.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]);let ee=n.get(v[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,L,k,0,0,L,k,Y,i.NEAREST),h===!0&&(Ge.length=0,ke.length=0,Ge.push(i.COLOR_ATTACHMENT0+ge),x.depthBuffer&&x.resolveDepthBuffer===!1&&(Ge.push(X),ke.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ge=0;ge<v.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]);let ee=n.get(v[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&h){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function st(x){return Math.min(s.maxSamples,x.samples)}function Te(x){let v=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ye(x){let v=o.render.frame;u.get(x)!==v&&(u.set(x,v),x.update())}function rt(x,v){let L=x.colorSpace,k=x.format,Y=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||L!==us&&L!==wi&&(it.getTransfer(L)===ut?(k!==xn||Y!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function he(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=E,this.setTexture2DArray=C,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Ne,this.setupRenderTarget=U,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Te}function A_(i,e){function t(n,s=wi){let r,o=it.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===xn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,d=null,p=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new yh,l={},T=t.getContextAttributes(),b=null,M=null,P=[],R=[],w=new Be,I=null,S=new Pt;S.viewport=new lt;let y=new Pt;y.viewport=new lt;let D=[S,y],O=new La,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=P[Z];return te===void 0&&(te=new fr,P[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=P[Z];return te===void 0&&(te=new fr,P[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=P[Z];return te===void 0&&(te=new fr,P[Z]=te),te.getHandSpace()};function E(Z){let te=R.indexOf(Z.inputSource);if(te===-1)return;let ce=P[te];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||o),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<P.length;Z++){let te=R[Z];te!==null&&(R[Z]=null,P[Z].disconnect(te))}W=null,q=null,m.reset();for(let Z in l)delete l[Z];e.setRenderTarget(b),f=null,p=null,d=null,s=null,M=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",C),s.addEventListener("inputsourceschange",F),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Oe=null,se=null;T.depth&&(se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=T.stencil?Sr:lr,Oe=T.stencil?br:ii);let _e={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(_e),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new fn(p.textureWidth,p.textureHeight,{format:xn,type:Vn,depthTexture:new ms(p.textureWidth,p.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ce={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fn(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let te=0;te<Z.removed.length;te++){let ce=Z.removed[te],Oe=R.indexOf(ce);Oe>=0&&(R[Oe]=null,P[Oe].disconnect(ce))}for(let te=0;te<Z.added.length;te++){let ce=Z.added[te],Oe=R.indexOf(ce);if(Oe===-1){for(let _e=0;_e<P.length;_e++)if(_e>=R.length){R.push(ce),Oe=_e;break}else if(R[_e]===null){R[_e]=ce,Oe=_e;break}if(Oe===-1)break}let se=P[Oe];se&&se.connect(ce)}}let N=new z,H=new z;function K(Z,te,ce){N.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(ce.matrixWorld);let Oe=N.distanceTo(H),se=te.projectionMatrix.elements,_e=ce.projectionMatrix.elements,Ne=se[14]/(se[10]-1),U=se[14]/(se[10]+1),qe=(se[9]+1)/se[5],Ge=(se[9]-1)/se[5],ke=(se[8]-1)/se[0],Ce=(_e[8]+1)/_e[0],st=Ne*ke,Te=Ne*Ce,Ye=Oe/(-ke+Ce),rt=Ye*-ke;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(rt),Z.translateZ(Ye),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),se[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let he=Ne+Ye,x=U+Ye,v=st-rt,L=Te+(Oe-rt),k=qe*U/x*he,Y=Ge*U/x*he;Z.projectionMatrix.makePerspective(v,L,k,Y,he,x),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ie(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,ce=Z.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),O.near=y.near=S.near=te,O.far=y.far=S.far=ce,(W!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,q=O.far),O.layers.mask=Z.layers.mask|6,S.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let Oe=Z.parent,se=O.cameras;ie(O,Oe);for(let _e=0;_e<se.length;_e++)ie(se[_e],Oe);se.length===2?K(O,S,y):O.projectionMatrix.copy(S.projectionMatrix),Se(Z,O,Oe)};function Se(Z,te,ce){ce===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=aa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&f===null))return h},this.setFoveation=function(Z){h=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return l[Z]};let Re=null;function He(Z,te){if(u=te.getViewerPose(c||o),g=te,u!==null){let ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Oe=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,Oe=!0);for(let U=0;U<ce.length;U++){let qe=ce[U],Ge=null;if(f!==null)Ge=f.getViewport(qe);else{let Ce=d.getViewSubImage(p,qe);Ge=Ce.viewport,U===0&&(e.setRenderTargetTextures(M,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(M))}let ke=D[U];ke===void 0&&(ke=new Pt,ke.layers.enable(U),ke.viewport=new lt,D[U]=ke),ke.matrix.fromArray(qe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(qe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),U===0&&(O.matrix.copy(ke.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Oe===!0&&O.cameras.push(ke)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let U=d.getDepthInformation(ce[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<ce.length;U++){let qe=ce[U].camera;if(qe){let Ge=l[qe];Ge||(Ge=new eo,l[qe]=Ge);let ke=d.getCameraImage(qe);Ge.sourceTexture=ke}}}}for(let ce=0;ce<P.length;ce++){let Oe=R[ce],se=P[ce];Oe!==null&&se!==void 0&&se.update(Oe,te,c||o)}Re&&Re(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ae=new Qd;Ae.setAnimationLoop(He),this.setAnimationLoop=function(Z){Re=Z},this.dispose=function(){}}},As=new pn,I_=new tt;function P_(i,e){function t(m,l){m.matrixAutoUpdate===!0&&m.updateMatrix(),l.value.copy(m.matrix)}function n(m,l){l.color.getRGB(m.fogColor.value,ih(i)),l.isFog?(m.fogNear.value=l.near,m.fogFar.value=l.far):l.isFogExp2&&(m.fogDensity.value=l.density)}function s(m,l,T,b,M){l.isMeshBasicMaterial||l.isMeshLambertMaterial?r(m,l):l.isMeshToonMaterial?(r(m,l),d(m,l)):l.isMeshPhongMaterial?(r(m,l),u(m,l)):l.isMeshStandardMaterial?(r(m,l),p(m,l),l.isMeshPhysicalMaterial&&f(m,l,M)):l.isMeshMatcapMaterial?(r(m,l),g(m,l)):l.isMeshDepthMaterial?r(m,l):l.isMeshDistanceMaterial?(r(m,l),_(m,l)):l.isMeshNormalMaterial?r(m,l):l.isLineBasicMaterial?(o(m,l),l.isLineDashedMaterial&&a(m,l)):l.isPointsMaterial?h(m,l,T,b):l.isSpriteMaterial?c(m,l):l.isShadowMaterial?(m.color.value.copy(l.color),m.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(m,l){m.opacity.value=l.opacity,l.color&&m.diffuse.value.copy(l.color),l.emissive&&m.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(m.map.value=l.map,t(l.map,m.mapTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.bumpMap&&(m.bumpMap.value=l.bumpMap,t(l.bumpMap,m.bumpMapTransform),m.bumpScale.value=l.bumpScale,l.side===Zt&&(m.bumpScale.value*=-1)),l.normalMap&&(m.normalMap.value=l.normalMap,t(l.normalMap,m.normalMapTransform),m.normalScale.value.copy(l.normalScale),l.side===Zt&&m.normalScale.value.negate()),l.displacementMap&&(m.displacementMap.value=l.displacementMap,t(l.displacementMap,m.displacementMapTransform),m.displacementScale.value=l.displacementScale,m.displacementBias.value=l.displacementBias),l.emissiveMap&&(m.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,m.emissiveMapTransform)),l.specularMap&&(m.specularMap.value=l.specularMap,t(l.specularMap,m.specularMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest);let T=e.get(l),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,As.copy(M),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(As)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=l.reflectivity,m.ior.value=l.ior,m.refractionRatio.value=l.refractionRatio),l.lightMap&&(m.lightMap.value=l.lightMap,m.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,m.lightMapTransform)),l.aoMap&&(m.aoMap.value=l.aoMap,m.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,m.aoMapTransform))}function o(m,l){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,l.map&&(m.map.value=l.map,t(l.map,m.mapTransform))}function a(m,l){m.dashSize.value=l.dashSize,m.totalSize.value=l.dashSize+l.gapSize,m.scale.value=l.scale}function h(m,l,T,b){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,m.size.value=l.size*T,m.scale.value=b*.5,l.map&&(m.map.value=l.map,t(l.map,m.uvTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest)}function c(m,l){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,m.rotation.value=l.rotation,l.map&&(m.map.value=l.map,t(l.map,m.mapTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest)}function u(m,l){m.specular.value.copy(l.specular),m.shininess.value=Math.max(l.shininess,1e-4)}function d(m,l){l.gradientMap&&(m.gradientMap.value=l.gradientMap)}function p(m,l){m.metalness.value=l.metalness,l.metalnessMap&&(m.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,m.metalnessMapTransform)),m.roughness.value=l.roughness,l.roughnessMap&&(m.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,m.roughnessMapTransform)),l.envMap&&(m.envMapIntensity.value=l.envMapIntensity)}function f(m,l,T){m.ior.value=l.ior,l.sheen>0&&(m.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),m.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(m.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,m.sheenColorMapTransform)),l.sheenRoughnessMap&&(m.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,m.sheenRoughnessMapTransform))),l.clearcoat>0&&(m.clearcoat.value=l.clearcoat,m.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(m.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,m.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(m.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Zt&&m.clearcoatNormalScale.value.negate())),l.dispersion>0&&(m.dispersion.value=l.dispersion),l.iridescence>0&&(m.iridescence.value=l.iridescence,m.iridescenceIOR.value=l.iridescenceIOR,m.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(m.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,m.iridescenceMapTransform)),l.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),l.transmission>0&&(m.transmission.value=l.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),l.transmissionMap&&(m.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,m.transmissionMapTransform)),m.thickness.value=l.thickness,l.thicknessMap&&(m.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=l.attenuationDistance,m.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(m.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(m.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=l.specularIntensity,m.specularColor.value.copy(l.specularColor),l.specularColorMap&&(m.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,m.specularColorMapTransform)),l.specularIntensityMap&&(m.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,l){l.matcap&&(m.matcap.value=l.matcap)}function _(m,l){let T=e.get(l).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(T,b){let M=b.program;n.uniformBlockBinding(T,M)}function c(T,b){let M=s[T.id];M===void 0&&(g(T),M=u(T),s[T.id]=M,T.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(T,P);let R=e.render.frame;r[T.id]!==R&&(p(T),r[T.id]=R)}function u(T){let b=d();T.__bindingPointIndex=b;let M=i.createBuffer(),P=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let b=s[T.id],M=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,w=M.length;R<w;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,y=I.length;S<y;S++){let D=I[S];if(f(D,R,S,P)===!0){let O=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],q=0;for(let E=0;E<W.length;E++){let C=W[E],F=_(C);typeof C=="number"||typeof C=="boolean"?(D.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,O+q,D.__data)):C.isMatrix3?(D.__data[0]=C.elements[0],D.__data[1]=C.elements[1],D.__data[2]=C.elements[2],D.__data[3]=0,D.__data[4]=C.elements[3],D.__data[5]=C.elements[4],D.__data[6]=C.elements[5],D.__data[7]=0,D.__data[8]=C.elements[6],D.__data[9]=C.elements[7],D.__data[10]=C.elements[8],D.__data[11]=0):(C.toArray(D.__data,q),q+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,b,M,P){let R=T.value,w=b+"_"+M;if(P[w]===void 0)return typeof R=="number"||typeof R=="boolean"?P[w]=R:P[w]=R.clone(),!0;{let I=P[w];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[w]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(T){let b=T.uniforms,M=0,P=16;for(let w=0,I=b.length;w<I;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,D=S.length;y<D;y++){let O=S[y],W=Array.isArray(O.value)?O.value:[O.value];for(let q=0,E=W.length;q<E;q++){let C=W[q],F=_(C),N=M%P,H=N%F.boundary,K=N+H;M+=H,K!==0&&P-K<F.storage&&(M+=P-K),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=F.storage}}}let R=M%P;return R>0&&(M+=P-R),T.__size=M,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function l(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:h,update:c,dispose:l}}var Cl=class{constructor(e={}){let{canvas:t=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,l=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=un;let R=0,w=0,I=null,S=-1,y=null,D=new lt,O=new lt,W=null,q=new Ue(0),E=0,C=t.width,F=t.height,N=1,H=null,K=null,ie=new lt(0,0,C,F),Se=new lt(0,0,C,F),Re=!1,He=new mr,Ae=!1,Z=!1,te=new tt,ce=new z,Oe=new lt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ne(){return I===null?N:1}let U=n;function qe(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let V="webgl2";if(U=qe(V,A),U===null)throw qe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ge,ke,Ce,st,Te,Ye,rt,he,x,v,L,k,Y,X,pe,ne,fe,ge,ee,re,ve,me,oe,ye;function B(){Ge=new J0(U),Ge.init(),me=new A_(U,Ge),ke=new G0(U,Ge,e,me),Ce=new E_(U,Ge),ke.reversedDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),st=new Q0(U),Te=new d_,Ye=new T_(U,Ge,Ce,Te,ke,me,st),rt=new X0(M),he=new Z0(M),x=new rm(U),oe=new H0(U,x),v=new K0(U,x,st,oe),L=new tx(U,v,x,st),ee=new ex(U,ke,Ye),ne=new W0(Te),k=new u_(M,rt,he,Ge,ke,oe,ne),Y=new P_(M,Te),X=new p_,pe=new y_(Ge),ge=new z0(M,rt,he,Ce,L,f,h),fe=new S_(M,L,ke),ye=new L_(U,st,ke,Ce),re=new V0(U,Ge,st),ve=new j0(U,Ge,st),st.programs=k.programs,M.capabilities=ke,M.extensions=Ge,M.properties=Te,M.renderLists=X,M.shadowMap=fe,M.state=Ce,M.info=st}B();let le=new Mh(M,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(C,F,!1))},this.getSize=function(A){return A.set(C,F)},this.setSize=function(A,V,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=A,F=V,t.width=Math.floor(A*N),t.height=Math.floor(V*N),$===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(C*N,F*N).floor()},this.setDrawingBufferSize=function(A,V,$){C=A,F=V,N=$,t.width=Math.floor(A*$),t.height=Math.floor(V*$),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,V,$,J){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,V,$,J),Ce.viewport(D.copy(ie).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(Se)},this.setScissor=function(A,V,$,J){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,V,$,J),Ce.scissor(O.copy(Se).multiplyScalar(N).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){Ce.setScissorTest(Re=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,$=!0){let J=0;if(A){let G=!1;if(I!==null){let de=I.texture.format;G=de===Ja||de===Za||de===$a}if(G){let de=I.texture.type,Ee=de===Vn||de===ii||de===Mr||de===br||de===qa||de===Ya,De=ge.getClearColor(),Ie=ge.getClearAlpha(),Xe=De.r,$e=De.g,Ve=De.b;Ee?(g[0]=Xe,g[1]=$e,g[2]=Ve,g[3]=Ie,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Xe,_[1]=$e,_[2]=Ve,_[3]=Ie,U.clearBufferiv(U.COLOR,0,_))}else J|=U.COLOR_BUFFER_BIT}V&&(J|=U.DEPTH_BUFFER_BIT),$&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ge.dispose(),X.dispose(),pe.dispose(),Te.dispose(),rt.dispose(),he.dispose(),L.dispose(),oe.dispose(),ye.dispose(),k.dispose(),le.dispose(),le.removeEventListener("sessionstart",jn),le.removeEventListener("sessionend",ru),ns.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=st.autoReset,V=fe.enabled,$=fe.autoUpdate,J=fe.needsUpdate,G=fe.type;B(),st.autoReset=A,fe.enabled=V,fe.autoUpdate=$,fe.needsUpdate=J,fe.type=G}function ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let V=A.target;V.removeEventListener("dispose",ae),Fe(V)}function Fe(A){Ze(A),Te.remove(A)}function Ze(A){let V=Te.get(A).programs;V!==void 0&&(V.forEach(function($){k.releaseProgram($)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,$,J,G,de){V===null&&(V=se);let Ee=G.isMesh&&G.matrixWorld.determinant()<0,De=hp(A,V,$,J,G);Ce.setMaterial(J,Ee);let Ie=$.index,Xe=1;if(J.wireframe===!0){if(Ie=v.getWireframeAttribute($),Ie===void 0)return;Xe=2}let $e=$.drawRange,Ve=$.attributes.position,Qe=$e.start*Xe,ft=($e.start+$e.count)*Xe;de!==null&&(Qe=Math.max(Qe,de.start*Xe),ft=Math.min(ft,(de.start+de.count)*Xe)),Ie!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,Ie.count)):Ve!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,Ve.count));let Tt=ft-Qe;if(Tt<0||Tt===1/0)return;oe.setup(G,J,De,$,Ie);let Mt,mt=re;if(Ie!==null&&(Mt=x.get(Ie),mt=ve,mt.setIndex(Mt)),G.isMesh)J.wireframe===!0?(Ce.setLineWidth(J.wireframeLinewidth*Ne()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(G.isLine){let We=J.linewidth;We===void 0&&(We=1),Ce.setLineWidth(We*Ne()),G.isLineSegments?mt.setMode(U.LINES):G.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else G.isPoints?mt.setMode(U.POINTS):G.isSprite&&mt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let We=G._multiDrawStarts,wt=G._multiDrawCounts,ot=G._multiDrawCount,an=Ie?x.get(Ie).bytesPerElement:1,qs=Te.get(J).currentProgram.getUniforms();for(let ln=0;ln<ot;ln++)qs.setValue(U,"_gl_DrawID",ln),mt.render(We[ln]/an,wt[ln])}else if(G.isInstancedMesh)mt.renderInstances(Qe,Tt,G.count);else if($.isInstancedBufferGeometry){let We=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wt=Math.min($.instanceCount,We);mt.renderInstances(Qe,Tt,wt)}else mt.render(Qe,Tt)};function _t(A,V,$){A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,Lo(A,V,$),A.side=Qt,A.needsUpdate=!0,Lo(A,V,$),A.side=At):Lo(A,V,$)}this.compile=function(A,V,$=null){$===null&&($=A),l=pe.get($),l.init(V),b.push(l),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),A!==$&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),l.setupLights();let J=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let De=de[Ee];_t(De,$,G),J.add(De)}else _t(de,$,G),J.add(de)}),l=b.pop(),J},this.compileAsync=function(A,V,$=null){let J=this.compile(A,V,$);return new Promise(G=>{function de(){if(J.forEach(function(Ee){Te.get(Ee).currentProgram.isReady()&&J.delete(Ee)}),J.size===0){G(A);return}setTimeout(de,10)}Ge.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ct=null;function di(A){ct&&ct(A)}function jn(){ns.stop()}function ru(){ns.start()}let ns=new Qd;ns.setAnimationLoop(di),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(A){ct=A,le.setAnimationLoop(A),A===null?ns.stop():ns.start()},le.addEventListener("sessionstart",jn),le.addEventListener("sessionend",ru),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,V,I),l=pe.get(A,b.length),l.init(V),b.push(l),te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),He.setFromProjectionMatrix(te,Bn,V.reversedDepth),Z=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,Z),m=X.get(A,T.length),m.init(),T.push(m),le.enabled===!0&&le.isPresenting===!0){let de=M.xr.getDepthSensingMesh();de!==null&&jl(de,V,-1/0,M.sortObjects)}jl(A,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,K),_e=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,_e&&ge.addToRenderList(m,A),this.info.render.frame++,Ae===!0&&ne.beginShadows();let $=l.state.shadowsArray;fe.render($,A,V),Ae===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,G=m.transmissive;if(l.setupLights(),V.isArrayCamera){let de=V.cameras;if(G.length>0)for(let Ee=0,De=de.length;Ee<De;Ee++){let Ie=de[Ee];au(J,G,A,Ie)}_e&&ge.render(A);for(let Ee=0,De=de.length;Ee<De;Ee++){let Ie=de[Ee];ou(m,A,Ie,Ie.viewport)}}else G.length>0&&au(J,G,A,V),_e&&ge.render(A),ou(m,A,V);I!==null&&w===0&&(Ye.updateMultisampleRenderTarget(I),Ye.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,V),oe.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(l=b[b.length-1],Ae===!0&&ne.setGlobalState(M.clippingPlanes,l.state.camera)):l=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function jl(A,V,$,J){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)l.pushLight(A),A.castShadow&&l.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||He.intersectsSprite(A)){J&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let Ee=L.update(A),De=A.material;De.visible&&m.push(A,Ee,De,$,Oe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||He.intersectsObject(A))){let Ee=L.update(A),De=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Oe.copy(Ee.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(De)){let Ie=Ee.groups;for(let Xe=0,$e=Ie.length;Xe<$e;Xe++){let Ve=Ie[Xe],Qe=De[Ve.materialIndex];Qe&&Qe.visible&&m.push(A,Ee,Qe,$,Oe.z,Ve)}}else De.visible&&m.push(A,Ee,De,$,Oe.z,null)}}let de=A.children;for(let Ee=0,De=de.length;Ee<De;Ee++)jl(de[Ee],V,$,J)}function ou(A,V,$,J){let G=A.opaque,de=A.transmissive,Ee=A.transparent;l.setupLightsView($),Ae===!0&&ne.setGlobalState(M.clippingPlanes,$),J&&Ce.viewport(D.copy(J)),G.length>0&&Po(G,V,$),de.length>0&&Po(de,V,$),Ee.length>0&&Po(Ee,V,$),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function au(A,V,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[J.id]===void 0&&(l.state.transmissionRenderTarget[J.id]=new fn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Hi:Vn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let de=l.state.transmissionRenderTarget[J.id],Ee=J.viewport||D;de.setSize(Ee.z*M.transmissionResolutionScale,Ee.w*M.transmissionResolutionScale);let De=M.getRenderTarget(),Ie=M.getActiveCubeFace(),Xe=M.getActiveMipmapLevel();M.setRenderTarget(de),M.getClearColor(q),E=M.getClearAlpha(),E<1&&M.setClearColor(16777215,.5),M.clear(),_e&&ge.render($);let $e=M.toneMapping;M.toneMapping=Hn;let Ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),l.setupLightsView(J),Ae===!0&&ne.setGlobalState(M.clippingPlanes,J),Po(A,$,J),Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,Tt=V.length;ft<Tt;ft++){let Mt=V[ft],mt=Mt.object,We=Mt.geometry,wt=Mt.material,ot=Mt.group;if(wt.side===At&&mt.layers.test(J.layers)){let an=wt.side;wt.side=Zt,wt.needsUpdate=!0,lu(mt,$,J,We,wt,ot),wt.side=an,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ye.updateMultisampleRenderTarget(de),Ye.updateRenderTargetMipmap(de))}M.setRenderTarget(De,Ie,Xe),M.setClearColor(q,E),Ve!==void 0&&(J.viewport=Ve),M.toneMapping=$e}function Po(A,V,$){let J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,de=A.length;G<de;G++){let Ee=A[G],De=Ee.object,Ie=Ee.geometry,Xe=Ee.group,$e=Ee.material;$e.allowOverride===!0&&J!==null&&($e=J),De.layers.test($.layers)&&lu(De,V,$,Ie,$e,Xe)}}function lu(A,V,$,J,G,de){A.onBeforeRender(M,V,$,J,G,de),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(M,V,$,J,A,de),G.transparent===!0&&G.side===At&&G.forceSinglePass===!1?(G.side=Zt,G.needsUpdate=!0,M.renderBufferDirect($,V,J,G,A,de),G.side=Qt,G.needsUpdate=!0,M.renderBufferDirect($,V,J,G,A,de),G.side=At):M.renderBufferDirect($,V,J,G,A,de),A.onAfterRender(M,V,$,J,G,de)}function Lo(A,V,$){V.isScene!==!0&&(V=se);let J=Te.get(A),G=l.state.lights,de=l.state.shadowsArray,Ee=G.state.version,De=k.getParameters(A,G.state,de,V,$),Ie=k.getProgramCacheKey(De),Xe=J.programs;J.environment=A.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(A.isMeshStandardMaterial?he:rt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",ae),Xe=new Map,J.programs=Xe);let $e=Xe.get(Ie);if($e!==void 0){if(J.currentProgram===$e&&J.lightsStateVersion===Ee)return hu(A,De),$e}else De.uniforms=k.getUniforms(A),A.onBeforeCompile(De,M),$e=k.acquireProgram(De,Ie),Xe.set(Ie,$e),J.uniforms=De.uniforms;let Ve=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=ne.uniform),hu(A,De),J.needsLights=dp(A),J.lightsStateVersion=Ee,J.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=$e,J.uniformsList=null,$e}function cu(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Ar.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function hu(A,V){let $=Te.get(A);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function hp(A,V,$,J,G){V.isScene!==!0&&(V=se),Ye.resetTextureUnits();let de=V.fog,Ee=J.isMeshStandardMaterial?V.environment:null,De=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,Ie=(J.isMeshStandardMaterial?he:rt).get(J.envMap||Ee),Xe=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,$e=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,ft=!!$.morphAttributes.color,Tt=Hn;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Tt=M.toneMapping);let Mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mt=Mt!==void 0?Mt.length:0,We=Te.get(J),wt=l.state.lights;if(Ae===!0&&(Z===!0||A!==y)){let Yt=A===y&&J.id===S;ne.setState(J,A,Yt)}let ot=!1;J.version===We.__version?(We.needsLights&&We.lightsStateVersion!==wt.state.version||We.outputColorSpace!==De||G.isBatchedMesh&&We.batching===!1||!G.isBatchedMesh&&We.batching===!0||G.isBatchedMesh&&We.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&We.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&We.instancing===!1||!G.isInstancedMesh&&We.instancing===!0||G.isSkinnedMesh&&We.skinning===!1||!G.isSkinnedMesh&&We.skinning===!0||G.isInstancedMesh&&We.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&We.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&We.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&We.instancingMorph===!1&&G.morphTexture!==null||We.envMap!==Ie||J.fog===!0&&We.fog!==de||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ne.numPlanes||We.numIntersection!==ne.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==$e||We.morphTargets!==Ve||We.morphNormals!==Qe||We.morphColors!==ft||We.toneMapping!==Tt||We.morphTargetsCount!==mt)&&(ot=!0):(ot=!0,We.__version=J.version);let an=We.currentProgram;ot===!0&&(an=Lo(J,V,G));let qs=!1,ln=!1,Br=!1,Et=an.getUniforms(),Sn=We.uniforms;if(Ce.useProgram(an.program)&&(qs=!0,ln=!0,Br=!0),J.id!==S&&(S=J.id,ln=!0),qs||y!==A){Ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",A.projectionMatrix),Et.setValue(U,"viewMatrix",A.matrixWorldInverse);let Kt=Et.map.cameraPosition;Kt!==void 0&&Kt.setValue(U,ce.setFromMatrixPosition(A.matrixWorld)),ke.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Et.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,ln=!0,Br=!0)}if(G.isSkinnedMesh){Et.setOptional(U,G,"bindMatrix"),Et.setOptional(U,G,"bindMatrixInverse");let Yt=G.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(U,"boneTexture",Yt.boneTexture,Ye))}G.isBatchedMesh&&(Et.setOptional(U,G,"batchingTexture"),Et.setValue(U,"batchingTexture",G._matricesTexture,Ye),Et.setOptional(U,G,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",G._indirectTexture,Ye),Et.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",G._colorsTexture,Ye));let wn=$.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ee.update(G,$,an),(ln||We.receiveShadow!==G.receiveShadow)&&(We.receiveShadow=G.receiveShadow,Et.setValue(U,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Sn.envMap.value=Ie,Sn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Sn.envMapIntensity.value=V.environmentIntensity),ln&&(Et.setValue(U,"toneMappingExposure",M.toneMappingExposure),We.needsLights&&up(Sn,Br),de&&J.fog===!0&&Y.refreshFogUniforms(Sn,de),Y.refreshMaterialUniforms(Sn,J,N,F,l.state.transmissionRenderTarget[A.id]),Ar.upload(U,cu(We),Sn,Ye)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ar.upload(U,cu(We),Sn,Ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Et.setValue(U,"center",G.center),Et.setValue(U,"modelViewMatrix",G.modelViewMatrix),Et.setValue(U,"normalMatrix",G.normalMatrix),Et.setValue(U,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Yt=J.uniformsGroups;for(let Kt=0,Ql=Yt.length;Kt<Ql;Kt++){let is=Yt[Kt];ye.update(is,an),ye.bind(is,an)}}return an}function up(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function dp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,V,$){let J=Te.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=V,Te.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let $=Te.get(A);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let fp=U.createFramebuffer();this.setRenderTarget=function(A,V=0,$=0){I=A,R=V,w=$;let J=!0,G=null,de=!1,Ee=!1;if(A){let Ie=Te.get(A);if(Ie.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Ie.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(Ie.__hasExternalTextures)Ye.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&Te.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ee=!0);let $e=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?G=$e[V][$]:G=$e[V],de=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?G=Te.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?G=$e[$]:G=$e,D.copy(A.viewport),O.copy(A.scissor),W=A.scissorTest}else D.copy(ie).multiplyScalar(N).floor(),O.copy(Se).multiplyScalar(N).floor(),W=Re;if($!==0&&(G=fp),Ce.bindFramebuffer(U.FRAMEBUFFER,G)&&J&&Ce.drawBuffers(A,G),Ce.viewport(D),Ce.scissor(O),Ce.setScissorTest(W),de){let Ie=Te.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ie.__webglTexture,$)}else if(Ee){let Ie=V;for(let Xe=0;Xe<A.textures.length;Xe++){let $e=Te.get(A.textures[Xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,$,Ie)}}else if(A!==null&&$!==0){let Ie=Te.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(A,V,$,J,G,de,Ee,De=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie){Ce.bindFramebuffer(U.FRAMEBUFFER,Ie);try{let Xe=A.textures[De],$e=Xe.format,Ve=Xe.type;if(!ke.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-J&&$>=0&&$<=A.height-G&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(V,$,J,G,me.convert($e),me.convert(Ve),de))}finally{let Xe=I!==null?Te.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,V,$,J,G,de,Ee,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ie=Ie[Ee]),Ie)if(V>=0&&V<=A.width-J&&$>=0&&$<=A.height-G){Ce.bindFramebuffer(U.FRAMEBUFFER,Ie);let Xe=A.textures[De],$e=Xe.format,Ve=Xe.type;if(!ke.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De),U.readPixels(V,$,J,G,me.convert($e),me.convert(Ve),0);let ft=I!==null?Te.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,ft);let Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Td(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.deleteBuffer(Qe),U.deleteSync(Tt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,$=0){let J=Math.pow(2,-$),G=Math.floor(A.image.width*J),de=Math.floor(A.image.height*J),Ee=V!==null?V.x:0,De=V!==null?V.y:0;Ye.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ee,De,G,de),Ce.unbindTexture()};let pp=U.createFramebuffer(),mp=U.createFramebuffer();this.copyTextureToTexture=function(A,V,$=null,J=null,G=0,de=null){de===null&&(G!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let Ee,De,Ie,Xe,$e,Ve,Qe,ft,Tt,Mt=A.isCompressedTexture?A.mipmaps[de]:A.image;if($!==null)Ee=$.max.x-$.min.x,De=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,$e=$.min.y,Ve=$.isBox3?$.min.z:0;else{let wn=Math.pow(2,-G);Ee=Math.floor(Mt.width*wn),De=Math.floor(Mt.height*wn),A.isDataArrayTexture?Ie=Mt.depth:A.isData3DTexture?Ie=Math.floor(Mt.depth*wn):Ie=1,Xe=0,$e=0,Ve=0}J!==null?(Qe=J.x,ft=J.y,Tt=J.z):(Qe=0,ft=0,Tt=0);let mt=me.convert(V.format),We=me.convert(V.type),wt;V.isData3DTexture?(Ye.setTexture3D(V,0),wt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ye.setTexture2DArray(V,0),wt=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(V,0),wt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let ot=U.getParameter(U.UNPACK_ROW_LENGTH),an=U.getParameter(U.UNPACK_IMAGE_HEIGHT),qs=U.getParameter(U.UNPACK_SKIP_PIXELS),ln=U.getParameter(U.UNPACK_SKIP_ROWS),Br=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ve);let Et=A.isDataArrayTexture||A.isData3DTexture,Sn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let wn=Te.get(A),Yt=Te.get(V),Kt=Te.get(wn.__renderTarget),Ql=Te.get(Yt.__renderTarget);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ql.__webglFramebuffer);for(let is=0;is<Ie;is++)Et&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,G,Ve+is),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(V).__webglTexture,de,Tt+is)),U.blitFramebuffer(Xe,$e,Ee,De,Qe,ft,Ee,De,U.DEPTH_BUFFER_BIT,U.NEAREST);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Te.has(A)){let wn=Te.get(A),Yt=Te.get(V);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,pp),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,mp);for(let Kt=0;Kt<Ie;Kt++)Et?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,G,Ve+Kt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,G),Sn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,de,Tt+Kt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,de),G!==0?U.blitFramebuffer(Xe,$e,Ee,De,Qe,ft,Ee,De,U.COLOR_BUFFER_BIT,U.NEAREST):Sn?U.copyTexSubImage3D(wt,de,Qe,ft,Tt+Kt,Xe,$e,Ee,De):U.copyTexSubImage2D(wt,de,Qe,ft,Xe,$e,Ee,De);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Sn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(wt,de,Qe,ft,Tt,Ee,De,Ie,mt,We,Mt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,de,Qe,ft,Tt,Ee,De,Ie,mt,Mt.data):U.texSubImage3D(wt,de,Qe,ft,Tt,Ee,De,Ie,mt,We,Mt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Qe,ft,Ee,De,mt,We,Mt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Qe,ft,Mt.width,Mt.height,mt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,de,Qe,ft,Ee,De,mt,We,Mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ot),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qs),U.pixelStorei(U.UNPACK_SKIP_ROWS,ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Br),de===0&&V.generateMipmaps&&U.generateMipmap(wt),Ce.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),Ce.unbindTexture()},this.resetState=function(){R=0,w=0,I=null,Ce.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ze={},af=i=>{ze=i},vt={square:{W:3.6,D:3.6,H:2.5,win:[{side:"left",c:-.15,y:.62,w:1.5,h:1.45}]},long:{W:4.8,D:3.3,H:2.6,win:[{side:"left",c:0,y:.5,w:1.45,h:1.65},{side:"back",c:-.95,y:.85,w:1.25,h:1.2}]},attic:{W:4.1,D:3.6,H:2.55,knee:1.05,run:1.35,win:[{side:"slope",c:-.55,y:.34,w:.95,h:1.05},{side:"slope",c:.75,y:.34,w:.95,h:1.05}]}},Vi=(i,e,t)=>e>t?(e+t)/2:Math.min(t,Math.max(e,i)),Ul=Math.PI/180,lf=(i,e)=>{let t=Math.abs(Math.cos(e*Ul)),n=Math.abs(Math.sin(e*Ul));return i.round?[i.w,i.d]:[i.w*t+i.d*n,i.w*n+i.d*t]},Ps=(i,e,t)=>{let n=i.r*Ul,s=e-i.x,r=t-i.z;return[s*Math.cos(n)-r*Math.sin(n),s*Math.sin(n)+r*Math.cos(n)]},ri=(i,e,t)=>{let n=i.r*Ul;return[i.x+e*Math.cos(n)+t*Math.sin(n),i.z-e*Math.sin(n)+t*Math.cos(n)]},rf=(i,e,t,n=0,s=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>ri(i,n+r*e/2,s+o*t/2));function Pl(i,e){let t=ze[i.k],n=ze[e.k];if(t.round&&n.round)return Math.hypot(i.x-e.x,i.z-e.z)<(t.w+n.w)/2-.02;let s=rf(i,t.w-.02,t.d-.02),r=rf(e,n.w-.02,n.d-.02);for(let o of[s,r])for(let a=0;a<2;a++){let h=o[a+1][1]-o[a][1],c=o[a][0]-o[a+1][0],u=f=>f.map(([g,_])=>g*h+_*c),d=u(s),p=u(r);if(Math.max(...d)<=Math.min(...p)||Math.max(...p)<=Math.min(...d))return!1}return!0}var wh=i=>i==="back"||i==="front",of=i=>wh(i.wall)?i.x:i.z,Dl=i=>{let e=ze[i.k];return e.at===0?[i.y,i.y+e.h]:e.shelf?[i.y-.2,i.y+.06]:e.k==="stringlights"?[i.y-.24,i.y]:[i.y-e.h/2,i.y+e.h/2]};function D_(i,e){if(i.id===e.id)return!1;let t=ze[i.k].kind,n=ze[e.k].kind;if(t==="rug"||n==="rug")return t===n&&!1;if(t==="wall"&&n==="wall"){let a=Dl(i),h=Dl(e);return i.wall===e.wall&&Math.abs(of(i)-of(e))<(ze[i.k].w+ze[e.k].w)/2-.01&&a[0]<h[1]-.01&&h[0]<a[1]-.01}if(t==="top"&&n==="top")return(i.on||null)===(e.on||null)&&Pl(i,e);if(t==="ceiling"&&n==="ceiling"||t==="floor"&&n==="floor")return Pl(i,e);let s=t==="wall"?i:n==="wall"?e:null,r=t==="floor"?i:n==="floor"?e:null;if(s&&r){let a=ze[s.k],h=ze[r.k];if(Dl(s)[0]>h.h-.02)return!1;let[c,u]=lf(h,r.r),d=wh(s.wall);return Math.abs(r.x-s.x)<(c+(d?a.w:a.d*2))/2-.01&&Math.abs(r.z-s.z)<(u+(d?a.d*2:a.w))/2-.01}let o=t==="top"?i:n==="top"?e:null;return o&&r&&!o.on?Pl(i,e):!1}function Is(i,e,t=.05){let n=vt[i.shape],s=ze[e.k],r={...e},o=g=>Math.round(g/t)*t;if(s.kind==="wall"){let g=r.wall||"back";g==="left"&&n.knee&&(s.at===0||s.h>n.knee-.3||s.shelf||r.k==="stringlights")&&(g="back");let _=wh(g),m=(_?n.W:n.D)/2-s.w/2-.02,l=-m,T=o(_?r.x:r.z);n.knee&&_&&(l=-n.W/2+n.run*.85+s.w/2),T=Vi(T,l,m);let b=g==="left"&&n.knee?n.knee:n.H,M=s.at===0?0:s.shelf?.35:r.k==="stringlights"?1.5:.12+s.h/2,P=s.at===0?0:b-(s.shelf?.35:r.k==="stringlights"?.1:s.h/2+.08);r.y=Vi(o(r.y??s.at),M,P),r.wall=g;for(let R of n.win)if(R.side===g&&r.k!=="stringlights"){let[w,I]=Dl(r),S=(s.w+R.w)/2+.12;if(I>R.y-.08&&w<R.y+R.h+.1&&Math.abs(T-R.c)<S){let y=[R.c-S,R.c+S].filter(D=>D>=l-.001&&D<=m+.001).sort((D,O)=>Math.abs(D-T)-Math.abs(O-T));if(y.length)T=y[0];else if(g!=="right")return Is(i,{...r,wall:g==="left"?"back":"right",x:0,z:0},t)}}if(g==="right"&&r.k!=="stringlights"){let R=n.D/2-.62,w=s.w/2+.5;Math.abs(T-R)<w&&(T=Vi(R-w,l,m))}return _?(r.x=T,r.z=(g==="back"?-1:1)*n.D/2,r.r=g==="back"?0:180):(r.z=T,r.x=(g==="left"?-1:1)*n.W/2,r.r=g==="left"?90:270),r}if(delete r.wall,s.kind==="ceiling")return r.y=n.H,r.x=Vi(o(r.x),-n.W/2+.35+(n.run||0),n.W/2-.35),r.z=Vi(o(r.z),-n.D/2+.35,n.D/2-.35),r;let[a,h]=lf(s,r.r),c=n.knee&&s.h>n.knee-.05?(s.h-n.knee)*n.run/(n.H-n.knee)+.05:0,u=.025;if(s.kind==="top"){let g=Eh(i,r.x,r.z,s,r.on);if(g)return r.on=g.id,r.y=g.y,r.x=g.x,r.z=g.z,r;delete r.on}r.y=0;let d=[-n.W/2+a/2+u+c,n.W/2-a/2-u],p=[-n.D/2+h/2+u,n.D/2-h/2-u],f=(g,_)=>{g=Vi(o(g),..._);for(let m of _)Math.abs(g-m)<.07&&_[0]<_[1]&&(g=m);return g};return r.x=f(r.x,d),r.z=f(r.z,p),r}function Eh(i,e,t,n,s){let r=null,o=Math.max(n.w,n.d)*.36;for(let a of i.items)for(let[h,c,u,d,p]of ze[a.k].tops||[]){let[f,g]=Ps(a,e,t);if(f<h-.08||f>u+.08||g<c-.08||g>d+.08)continue;let _=(a.y||0)+p,[m,l]=ri(a,Vi(f,h+o,u-o),Vi(g,c+o,d-o)),T=(a.id===s?10:0)+_;(!r||T>r.s)&&(r={id:a.id,y:_,x:m,z:l,s:T})}return r}var Pr=(i,e)=>i.items.filter(t=>D_(e,t));function oi(i,e){let t=ze[e.k],n=vt[i.shape],s=t.kind==="top"?i.items.filter(u=>ze[u.k].tops):[],r=u=>!Pr(i,u).length&&(u.on||!s.length||t.kind!=="top"),o=Is(i,e);if(r(o))return o;let a=null,h=1e9,c=u=>{let d=Is(i,u);if(!r(d))return;let p=Math.hypot(d.x-e.x,d.z-e.z)+(u.r!==e.r&&t.kind==="floor"?.6:0)+Math.abs((d.y||0)-(e.y||d.y||0))*.6;p<h&&(h=p,a=d)};if(s.length){for(let u of s)for(let[d,p,f,g]of ze[u.k].tops)for(let _=d+.06;_<f;_+=.09)for(let m=p+.05;m<g;m+=.08){let[l,T]=ri(u,_,m);c({...e,x:l,z:T,on:u.id})}if(a)return a;s.length=0}if(t.kind==="wall"){for(let u of["back","left","right"])for(let d=-2.4;d<=2.4;d+=.12)for(let p of t.at===0?[0]:[0,.3,-.3])c({...e,wall:u,x:u==="back"?d:u==="left"?-n.W/2:n.W/2,z:u==="back"?-n.D/2:d,y:(e.y??t.at)+p});return a}for(let u of t.round?[e.r]:[e.r,(e.r+90)%360])for(let d=-n.W/2;d<=n.W/2;d+=.12)for(let p=-n.D/2;p<=n.D/2;p+=.12)c({...e,x:d,z:p,r:u});return a}function Lr(i,e,t){for(let n of i.items)if(n.on===e.id){let[s,r]=Ps(e,n.x,n.z),[o,a]=ri(t,s,r);n.x=o,n.z=a,n.r=(n.r+t.r-e.r+720)%360,n.y+=(t.y||0)-(e.y||0)}}function cf(i){let e=i.items,t=[],n={rug:0,floor:1,wall:2,ceiling:3,top:4},s=r=>ze[r.k].w*ze[r.k].d;i.items=[];for(let r of[...e].sort((o,a)=>n[ze[o.k].kind]-n[ze[a.k].kind]||s(a)-s(o))){let o=oi(i,r);o?i.items.push(o):t.push(r)}return t}var U_=i=>btoa(String.fromCharCode(...new TextEncoder().encode(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),N_=i=>new TextDecoder().decode(Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0))),F_=/^#[0-9a-f]{6}$/i,nn=(i,e,t,n)=>(i=typeof i=="number"?i:NaN,Number.isFinite(i)?Math.min(t,Math.max(e,i)):n),Ll=i=>Math.round((i||0)*100)/100,Dr=["cat","shiba","corgi","spaniel"],hf=["kind","base","mark","pale","white","nose","eye","eye2","pattern","wh","under","seed","fur","chub"],Ei=i=>U_(JSON.stringify([2,i.shape,i.wall,i.paper,i.wall2,i.floor,i.floorc,i.curtain,Ll(i.hour),hf.map(e=>i.pet[e]??0),i.name,i.items.map(e=>[e.k,Ll(e.x),Ll(e.y),Ll(e.z),Math.round(e.r),e.a,e.b,e.wall?e.wall[0]:0,e.on??0,e.id]),i.pet.name||""])),Sh=(i,e)=>typeof i=="string"?[...i].slice(0,e).join(""):"",B_=["Biscuit","Mochi","Pudding","Dumpling","Pickle","Waffles","Noodle","Bean","Peanut","Olive","Toast","Sesame","Figgy","Button","Miso","Clementine"];function Ti(i){try{let e=JSON.parse(N_(i));if(e[0]!==1&&e[0]!==2||!Object.hasOwn(vt,e[1]))return null;let t=(a,h)=>typeof a=="string"&&F_.test(a)?a:h,n={};hf.forEach((a,h)=>n[a]=e[9][h]);let s={kind:Dr.includes(n.kind)?n.kind:"cat",base:t(n.base,"#c98a45"),mark:t(n.mark,"#5a3a22"),pale:t(n.pale,"#e6d3b4"),white:t(n.white,"#f1ece4"),nose:t(n.nose,"#c9776f"),eye:t(n.eye,"#b98d3a"),eye2:t(n.eye2,null),pattern:Math.round(nn(n.pattern,0,5,0)),wh:nn(n.wh,0,1,0),under:nn(n.under,0,1,0),seed:nn(n.seed,0,999,1),fur:nn(n.fur,.6,2,1),chub:nn(n.chub,0,1.4,0)},r={shape:e[1],wall:t(e[2],"#c9cfae"),paper:Math.round(nn(e[3],0,5,0)),wall2:t(e[4],"#f1ece0"),floor:Math.round(nn(e[5],0,4,0)),floorc:t(e[6],"#b98a57"),curtain:t(e[7],0),hour:nn(e[8],0,1,.3),pet:s,name:e[0]===2?Sh(e[10],24):"",items:[]};s.name=e[0]===2?Sh(e[12],18):B_.includes(e[10])?"":Sh(e[10],18);let o=new Set;for(let a of(Array.isArray(e[11])?e[11]:[]).slice(0,60)){if(!Array.isArray(a)||!Object.hasOwn(ze,a[0]))continue;let h=Math.round(nn(a[9],1,1e6,1));for(;o.has(h);)h++;o.add(h);let c={k:a[0],id:h,x:nn(a[1],-4,4,0),y:nn(a[2],0,3,0),z:nn(a[3],-4,4,0),r:nn(a[4],-720,720,0),a:t(a[5],ze[a[0]].A),b:t(a[6],ze[a[0]].B||"#888888")};ze[a[0]].kind==="wall"&&(c.wall={b:"back",l:"left",r:"right",f:"front"}[a[7]]||"back"),a[8]&&(c.on=a[8]),r.items.push(c)}for(let a of r.items)a.on&&!o.has(a.on)&&delete a.on;return r}catch{return null}}var Rt=(i,e,t,n=[])=>{let s=[i,e,...n.filter(o=>o>i+1e-4&&o<e-1e-4)].sort((o,a)=>o-a),r=[i];for(let o=1;o<s.length;o++){let a=Math.max(1,Math.ceil((s[o]-s[o-1])/t-1e-6));for(let h=1;h<=a;h++)r.push(s[o-1]+(s[o]-s[o-1])*h/a)}return r},Th=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.m=[],this.i=[]}get count(){return this.p.length/3}sheet(e,t,n,s,r,o,a,h,c=[],u=null){let d=this.count,p=s.length;for(let _ of r)for(let m of s){let l=u?u(m,_):_;this.p.push(e[0]+t[0]*m+n[0]*l,e[1]+t[1]*m+n[1]*l,e[2]+t[2]*m+n[2]*l),this.n.push(...o),this.uv.push(m,l),this.c.push(...a),this.m.push(h)}let f=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],g=f[0]*o[0]+f[1]*o[1]+f[2]*o[2]>0;for(let _=0;_<r.length-1;_++)for(let m=0;m<p-1;m++){let l=(s[m]+s[m+1])/2,T=(r[_]+r[_+1])/2;if(c.some(w=>l>w[0]&&l<w[1]&&T>w[2]&&T<w[3]))continue;let b=d+_*p+m,M=b+1,P=b+p+1,R=b+p;g?this.i.push(b,M,P,b,P,R):this.i.push(b,P,M,b,R,P)}}box(e,t,n,s,r,o,a,h,c=.12){let u=Rt(0,s-e,c),d=Rt(0,r-t,c),p=Rt(0,o-n,c),f=[1,0,0],g=[0,1,0],_=[0,0,1];this.sheet([e,t,o],f,g,u,d,[0,0,1],a,h),this.sheet([e,t,n],f,g,u,d,[0,0,-1],a,h),this.sheet([s,t,n],_,g,p,d,[1,0,0],a,h),this.sheet([e,t,n],_,g,p,d,[-1,0,0],a,h),this.sheet([e,r,n],f,_,u,p,[0,1,0],a,h),this.sheet([e,t,n],f,_,u,p,[0,-1,0],a,h)}frame(e,t,n,s,r){for(let a=e;a<this.count;a++)for(let[h,c]of[[this.p,1],[this.n,0]]){let u=h[a*3],d=h[a*3+1],p=h[a*3+2];for(let f=0;f<3;f++)h[a*3+f]=u*t[f]+d*n[f]+p*s[f]+c*r[f]}if((t[1]*n[2]-t[2]*n[1])*s[0]+(t[2]*n[0]-t[0]*n[2])*s[1]+(t[0]*n[1]-t[1]*n[0])*s[2]<0){for(let a=0;a<this.i.length;a+=3)if(this.i[a]>=e){let h=this.i[a+1];this.i[a+1]=this.i[a+2],this.i[a+2]=h}}}},et=.1,Ai=[.93,.915,.875,0],ai=[.9,.875,.82,0],uf=[.5,.5,.5,1],Ah=[.78,.6,.33,0],li=5,Wn=0,Gi=[1,0,0],Rn=[0,1,0],Cn=[0,0,1];function O_(i,e,t,n){let r=(o,a,h,c,u=-et*.75,d=-et*.3)=>i.box(o,a,u,h,c,d,Ai,li);if(r(0,0,e,.045),r(0,t-.045,e,t),r(0,.045,.045,t-.045),r(e-.045,.045,e,t-.045),n)for(let[o,a,h,c]of[[-.04,-.04,0,t+.04],[e,-.04,e+.04,t+.04],[0,-.04,e,0],[0,t,e,t+.04]])i.box(o,a,0,h,c,.012,Ai,li);else{r(e/2-.022,.045,e/2+.022,t-.045);let o=t*.66;r(.045,o-.014,e-.045,o+.014,-et*.68,-et*.4);for(let a of[e*.25,e*.75])r(a-.008,o,a+.008,t-.045,-et*.62,-et*.46);i.box(-.05,-.032,-et*.3,e+.05,0,.1,Ai,li,.06);for(let[a,h,c,u]of[[-.055,0,0,t],[e,0,e+.055,t],[-.055,t,e+.055,t+.06]])i.box(a,h,0,c,u,.016,Ai,li)}}function k_(i,e,t,n){let s=t+.17,r=-n;for(let o of[-1,1]){let h=o<0?-.24:e+.24-.34,c=44,u=20,d=i.count,p=(f,g)=>{let _=f*Math.PI*11+.5*Math.sin(g*3+o),m=.92+.1*g;return[h+.34*(o<0?f*m:1-f*m)+.012*Math.sin(g*6+f*5),s+(r-s)*g,.082+.034*(.55+.45*g)*Math.sin(_)+.006*Math.sin(_*2.3+g*5)]};for(let f=0;f<=u;f++)for(let g=0;g<=c;g++){let _=g/c,m=f/u,l=p(_,m),T=p(_+.002,m),b=p(_,m+.01),M=[0,1,2].map(I=>T[I]-l[I]),P=[0,1,2].map(I=>b[I]-l[I]),R=[M[1]*P[2]-M[2]*P[1],M[2]*P[0]-M[0]*P[2],M[0]*P[1]-M[1]*P[0]],w=Math.hypot(...R)*(R[2]<0?-1:1);i.p.push(...l),i.n.push(R[0]/w,R[1]/w,R[2]/w),i.uv.push(_*.9,m*(s-r)),i.c.push(.5,.5,.5,2),i.m.push(2)}for(let f=0;f<u;f++)for(let g=0;g<c;g++){let _=d+f*(c+1)+g,m=_+1,l=_+c+1,T=l+1;o<0?i.i.push(_,l,m,m,l,T):i.i.push(_,m,l,m,T,l)}}i.box(-.34,t+.165,.072,e+.34,t+.183,.09,Ah,7,.2);for(let o of[-.36,e+.34])i.box(o,t+.155,.062,o+.02,t+.193,.1,Ah,7,.2)}function df(i){let e=vt[i.shape],{W:t,D:n,H:s}=e,r={},o=t/2,a=n/2,h=(f,g,_)=>(r[f]??={g:new Th,kind:g,side:_}).g;h("floor","floor").sheet([-o,0,-a],Gi,Cn,Rt(0,t,.035),Rt(0,n,.035),[0,1,0],[.5,.5,.5,1],1),h("slab","plain").box(-o-et,-.13,-a-et,o+et,-.002,a+et,ai,Wn,.4);let c=(f,g,_,m,l,T,b)=>{let M=r[f].g,P=M.count;for(let[I,S,y,D,O,W]of[[[0,0,-et],Gi,Cn,g.w,et,[0,1,0]],[[0,g.h,-et],Gi,Cn,g.w,et,[0,-1,0]],[[0,0,-et],Rn,Cn,g.h,et,[1,0,0]],[[g.w,0,-et],Rn,Cn,g.h,et,[-1,0,0]]])M.sheet(I,S,y,Rt(0,D,.1),Rt(0,O,.05),W,Ai,li);O_(M,g.w,g.h,b),!b&&i.curtain&&k_(M,g.w,g.h,g.y>.7?.16:g.y-.02),M.frame(P,m,l,T,_);let R=h("view-"+f,"view",f),w=R.count;R.sheet([0,0,-et*.98],Gi,Rn,[0,g.w],[0,g.h],Cn,[1,1,1,0],9),R.frame(w,m,l,T,_)},u=(f,g,_,m,l,T,b,M,P)=>{let R=h(f,"wall",f),w=b.map(C=>[C.c+M-C.w/2,C.c+M+C.w/2,C.y,C.y+C.h]),I=w.flatMap(C=>[C[0],C[1]]),S=w.flatMap(C=>[C[2],C[3]]),y=P&&(C=>P(C)/T),D=P?(C,F)=>F*y(C):null,O=[g[0]-m[0]*et,0,g[2]-m[2]*et],W=e.run?[e.run]:[];R.sheet(g,_,Rn,Rt(0,l,.07,[...I,...W]),Rt(0,T,.07,S),m,uf,Wn,w,D);let q=[O[0]-_[0]*et,0,O[2]-_[2]*et];if(R.sheet(O,_,Rn,Rt(0,l,.3,[...I,...W]),Rt(0,T,.3,S),m.map(C=>-C),ai,Wn,w,D),!P)R.sheet([O[0],T,O[2]],_,m,Rt(0,l,.2),[0,et],Rn,ai,Wn);else{let C=e.run,F=Math.hypot(C,s-e.knee),N=[C/F*_[0],(s-e.knee)/F,C/F*_[2]];R.sheet([O[0],e.knee,O[2]],N,m,Rt(0,F,.2),[0,et],[-N[1],N[0],0],ai,Wn),R.sheet([O[0]+_[0]*C,s,O[2]],_,m,Rt(0,l-C,.2),[0,et],Rn,ai,Wn)}for(let C of[0,l]){let F=P?P(C):T;R.sheet([O[0]+_[0]*C,0,O[2]+_[2]*C],m,Rn,[0,et],Rt(0,F,.3),_.map(N=>C?N:-N),ai,Wn)}let E=R.count;R.box(0,0,0,l,.085,.014,Ai,li,.1),R.frame(E,_,Rn,m,g)},d=e.knee?f=>f<e.run?e.knee+(s-e.knee)*f/e.run:s:null,p=f=>e.win.filter(g=>g.side===f);u("back",[-o,0,-a],Gi,[0,0,1],t,s,p("back"),o,d),u("front",[-o,0,a],Gi,[0,0,-1],t,s,[],o,d),u("left",[-o,0,-a],Cn,[1,0,0],n,e.knee||s,p("left"),a),u("right",[o,0,-a],Cn,[-1,0,0],n,s,[],a);for(let f of p("back"))c("back",f,[f.c-f.w/2,f.y,-a],Gi,Rn,Cn,!1);for(let f of p("left"))c("left",f,[-o,f.y,f.c+f.w/2],[0,0,-1],Rn,Gi,!1);if(e.knee){let f=r.left.g,g=Math.hypot(e.run,s-e.knee),_=[e.run/g,(s-e.knee)/g,0],m=[_[1],-_[0],0],l=p("slope").map(M=>[M.c+a-M.w/2,M.c+a+M.w/2,M.y,M.y+M.h]),T=l.flatMap(M=>[M[0],M[1]]),b=l.flatMap(M=>[M[2],M[3]]);f.sheet([-o,e.knee,-a],Cn,_,Rt(0,n,.07,T),Rt(0,g,.07,b),m,uf,Wn,l),f.sheet([-o-m[0]*et,e.knee-m[1]*et,-a],Cn,_,Rt(0,n,.3,T),Rt(0,g,.3,b),[-m[0],-m[1],0],ai,Wn,l),f.sheet([-o-m[0]*et+_[0]*g,e.knee-m[1]*et+_[1]*g,-a],Cn,m,Rt(0,n,.2),[0,et],_,ai,Wn);for(let M of[0,n])f.sheet([-o-m[0]*et,e.knee-m[1]*et,-a+M],_,m,Rt(0,g,.2),[0,et],[0,0,M?1:-1],ai,Wn);for(let M of p("slope"))c("left",M,[-o+_[0]*M.y,e.knee+_[1]*M.y,M.c+M.w/2],[0,0,-1],_,m,!0)}{let f=r.right.g,g=f.count,_=.8,m=2.02;f.box(-_/2,0,0,_/2,m,.03,Ai,li);for(let[l,T]of[[.16,.86],[1,1.86]])for(let b of[-1,1]){let M=b<0?-_/2+.1:.045,P=M+.255;f.box(M,l,.03,P,T,.036,ai,li),f.box(M+.03,l+.03,.036,P-.03,T-.03,.042,Ai,li)}for(let[l,T,b,M]of[[-_/2-.07,0,-_/2,m+.07],[_/2,0,_/2+.07,m+.07],[-_/2,m,_/2,m+.07]])f.box(l,T,0,b,M,.045,Ai,li);for(let l of[[_/2-.075,.98,.036,_/2-.045,1.12,.044],[_/2-.13,1.045,.06,_/2-.05,1.062,.075],[_/2-.066,1.045,.04,_/2-.05,1.062,.07]])f.box(...l,Ah,7);f.frame(g,[0,0,1],Rn,[-1,0,0],[o,0,a-.62])}return r}function Rh(i,e){let t=vt[i.shape],{W:n,D:s,H:r}=t,o=[],a=Math.ceil(e/t.win.length);for(let h of t.win)for(let c=0;c<a;c++){let u=(c+.5)/a-.5,d=(c*.6180339+.3)%1,p=h.w*h.h/a;if(h.side==="left")o.push({p:[-n/2+.02,h.y+h.h*d,h.c+h.w*u],n:[1,-.12,0],a:p});else if(h.side==="back")o.push({p:[h.c+h.w*u,h.y+h.h*d,-s/2+.02],n:[0,-.12,1],a:p});else{let f=Math.hypot(t.run,r-t.knee),g=[t.run/f,(r-t.knee)/f],_=h.y+h.h*d;o.push({p:[-n/2+g[0]*_+g[1]*.03,t.knee+g[1]*_-g[0]*.03,h.c+h.w*u],n:[g[1],-g[0],0],a:p})}}return o}var Wi=1024,Nl=class{constructor(e,t){this.r=e,this.small=t;let n=this.res=t?640:1024;this.free=0,this.holes=[],this.slots=new Map,this.jobs=[],this.mix={value:1},this.tA={value:null},this.tB={value:null},this.H=0;let s=kt;this.depth=new fn(n,n,{minFilter:s,magFilter:s}),this.depth.depthTexture=new ms(n,n,ii),this.dm=new ei({colorWrite:!1,side:At}),this.occ=new bi,this.rec=new bi,this.pm=new no({glslVersion:mo,depthTest:!1,depthWrite:!1,transparent:!0,blending:Da,blendEquation:Qn,blendSrc:bs,blendDst:bs,blendSrcAlpha:bs,blendDstAlpha:bs,uniforms:{uBase:{value:0},uH:{value:1},uVP:{value:new tt},uAt:{value:new lt},uN:{value:new z},uW:{value:new lt},uK:{value:0},tD:{value:null},uNF:{value:new Be}},vertexShader:`precision highp float;precision highp int;precision highp sampler2D;in vec3 position,normal;uniform mat4 modelMatrix,uVP;uniform int uBase;uniform float uH,uK;uniform vec4 uAt,uW;uniform vec3 uN;uniform vec2 uNF;uniform sampler2D tD;out vec4 vC;
    float lin(float t){return uNF.x*uNF.y/(uNF.y-t*(uNF.y-uNF.x));}
    void main(){int i=uBase+gl_VertexID;gl_Position=vec4((float(i%${Wi})+.5)/${Wi}.*2.-1.,(float(i/${Wi})+.5)/uH*2.-1.,0.,1.);gl_PointSize=1.;vC=vec4(0.);
     vec3 p=(modelMatrix*vec4(position,1.)).xyz,n=normalize(mat3(modelMatrix)*normal),L=uK<.5?uAt.xyz:uAt.xyz-p;float d=length(L);L/=d;float w=max(dot(n,L),0.);if(w<=0.)return;
     vec4 s=uVP*vec4(p+n*.012+L*.006,1.);if(uK>.5&&(s.w<=0.||abs(s.x)>s.w||abs(s.y)>s.w))return;vec3 z=s.xyz/s.w*.5+.5;
     if(uK>.5){if(uK<1.5)w*=max(dot(-L,uN),0.)*(L.y>0.?1.:.55);else w*=mix(uAt.w,1.,smoothstep(.25,.75,abs(L.y)));w/=max(d*d,.02);}
     float v=0.;vec2 o=vec2(1.3)/float(textureSize(tD,0).x);for(int k=0;k<4;k++){float t=texture(tD,z.xy+o*vec2(k%2==0?-1.:1.,k<2?-1.:1.)).r;v+=(uK>.5?lin(z.z)<lin(t)+.018:z.z<t+uNF.x)?.25:0.;}
     if(any(lessThan(z.xy,vec2(0.)))||any(greaterThan(z.xy,vec2(1.))))v=1.;vC=uW*w*v;}`,fragmentShader:"precision highp float;in vec4 vC;out vec4 o;void main(){o=vC;}"}),this.oc=new vs(-3.6,3.6,3.6,-3.6,.1,12),this.pc=new Pt(140,1,.03,9),this.lc=new Pt(90,1,.035,9)}size(e){if(e<=this.H)return;this.H=e;let t=kt,n=()=>new fn(Wi,e,{type:Hi,minFilter:t,magFilter:t,depthBuffer:!1});this.a?.dispose(),this.b?.dispose(),this.a=n(),this.b=n(),this.tA.value=this.a.texture,this.tB.value=this.b.texture,this.cold=!0}points(e){if(!e.userData.points){let t=e.attributes,n=e.userData.points=new Lt;n.setAttribute("position",t.position),n.setAttribute("normal",t.normal),e.addEventListener("dispose",()=>n.dispose())}return e.userData.points}add(e,t=!0,n=null){let s=e.geometry.attributes,r=s.position.count,o=null,a=this.holes.find(d=>d[1]>=r);a?(o=a[0],a[0]+=r,a[1]-=r):(o=this.free,this.free+=r);let h=this.points(e.geometry),c=new Qr(h,this.pm);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.onBeforeRender=()=>{this.pm.uniforms.uBase.value=o,this.pm.uniformsNeedUpdate=!0},this.rec.add(c);let u=null;return t&&(u=new gt(e.geometry,this.dm),u.matrixAutoUpdate=!1,u.frustumCulled=!1,u.userData.id=n,this.occ.add(u)),this.slots.set(e,{mesh:e,base:o,n:r,pts:c,oc:u}),o}remove(e){let t=this.slots.get(e);t&&(this.rec.remove(t.pts),t.oc&&this.occ.remove(t.oc),this.holes.push([t.base,t.n]),this.slots.delete(e))}start(e,t,n){this.size(Math.ceil(this.free/Wi)+80);for(let d of this.slots.values())d.mesh.updateMatrixWorld(),d.pts.matrix.copy(d.mesh.matrixWorld),d.oc&&(d.oc.matrix.copy(d.mesh.matrixWorld),d.oc.visible=!n?.has(d.oc.userData.id));let s=[],r=this.small?56:96;for(let d=0;d<r;d++){let p=1-2*(d+.5)/r,f=d*2.399963,g=Math.sqrt(1-p*p);s.push({k:0,at:[g*Math.cos(f),p,g*Math.sin(f)],w:[0,4/r*(p>0?.96:.62),0,0]})}for(let d of e)s.push({k:1,at:d.p,n:d.n,w:[d.a/Math.PI,0,0,0]});let o=this.small?2:3;for(let d of t)for(let p=0;p<o;p++)for(let f=0;f<6;f++){let g=p*2.4,_=d.r??.05;s.push({k:2,at:[d.p[0]+_*Math.cos(g),d.p[1]+(p-1)*_*.5,d.p[2]+_*Math.sin(g)],f,id:d.id,side:d.side??.45,w:[0,0,d.power/o,0]})}this.jobs=s,this.at=0;let a=this.r,h=a.getRenderTarget(),c=a.getClearColor(new Ue),u=a.getClearAlpha();a.setRenderTarget(this.b),a.setClearColor(0,0),a.clear(!0,!1,!1),a.setClearColor(c,u),a.setRenderTarget(h),this.pm.uniforms.uH.value=this.H}get busy(){return this.jobs.length>0}step(e){if(!this.jobs.length)return!1;let t=this.r,n=t.getRenderTarget(),s=t.shadowMap.autoUpdate,r=t.autoClear,o=this.pm.uniforms,a=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];t.shadowMap.autoUpdate=!1;for(let h=0;h<e&&this.at<this.jobs.length;h++,this.at++){let c=this.jobs[this.at],u=c.at,d,p;if(c.k===0)d=this.oc,d.position.set(u[0]*6,u[1]*6+1.1,u[2]*6),p=[0,1.1,0],o.uNF.value.set(.016/11.9,0);else{d=c.k===1?this.pc:this.lc,d.position.set(...u);let _=c.k===1?c.n:a[c.f];p=u.map((m,l)=>m+_[l]),o.uN.value.set(..._).normalize(),o.uNF.value.set(d.near,d.far)}let f=c.k===0?Math.abs(u[1])>.9:c.k===2&&a[c.f][1]!==0;d.up.set(0,f?0:1,f?1:0),d.lookAt(...p),d.updateMatrixWorld(),d.updateProjectionMatrix();let g=c.id==null?[]:this.occ.children.filter(_=>_.userData.id===c.id&&_.visible);for(let _ of g)_.visible=!1;t.setRenderTarget(this.depth),t.autoClear=!0,t.render(this.occ,d);for(let _ of g)_.visible=!0;o.uVP.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),o.uAt.value.set(...u,c.side??0),o.uK.value=c.k,o.uW.value.set(...c.w),o.tD.value=this.depth.depthTexture,t.autoClear=!1,t.setRenderTarget(this.b),t.render(this.rec,d)}return t.autoClear=r,t.shadowMap.autoUpdate=s,t.setRenderTarget(n),this.at<this.jobs.length?!1:(this.jobs=[],[this.a,this.b]=[this.b,this.a],this.tA.value=this.b.texture,this.tB.value=this.a.texture,this.mix.value=this.cold?1:0,this.cold=!1,!0)}fade(e){this.mix.value<1&&!this.busy&&(this.mix.value=Math.min(1,this.mix.value+e/.28))}};var Fl=[[[0,1.6,.5,1],[.92,0,.3,0]],[[2,1.3,.7,1],[.46,0,.7,0]],[[4,3.2,.8,1],[1,0,.1,.25]],[[7,3.4,.9,1],[1,0,.05,.5]],[[8,4,.5,1],[.42,0,.8,0]],[[-1,1,0,0],[.42,0,.6,0]],[[-1,1,0,0],[.26,1,1,0]],[[-1,1,0,0],[.28,1,1,0]],[[-1,1,0,0],[.2,0,1,0]],[[-1,1,0,0],[.04,0,1,0]],[[11,4,1,1],[1,0,.05,.7]],[[-1,1,0,0],[.42,0,.7,0]],[[6,3.4,.9,.42],[1,0,.05,.4]],[[-1,1,0,0],[.7,0,.3,0]],[[-1,1,0,0],[1,0,0,0]],[[3,8,1,1],[1,0,.1,0]],[[-1,1,0,0],[.03,1,1,0]],[[3,2.4,.9,1],[1,0,0,.45]],[[10,2.6,1.6,1.6],[.75,0,.3,0]],[[9,5,.7,1],[1,0,.1,.2]],[[-1,1,0,0],[.04,0,1,0]],[[4,3.2,.3,.5],[.85,0,.2,0]],[[4,3,.4,.6],[.9,0,.1,0]]],ff=i=>i.toFixed(3),z_=`const vec4 DA[${Fl.length}]=vec4[](${Fl.map(i=>`vec4(${i[0].map(ff)})`)});const vec4 DB[${Fl.length}]=vec4[](${Fl.map(i=>`vec4(${i[1].map(ff)})`)});`;function pf(i,e){return{tLA:i.tA,tLB:i.tB,uLM:i.mix,tDet:{value:e},uDay:{value:new Ue(1,1,1)},uAmbC:{value:new Ue(1,1,1)},uLampC:{value:new Ue(1,.78,.52)},uLampOn:{value:0},uWinDir:{value:new z(-1,.4,0).normalize()},uPet:{value:new lt(0,-9,0,0)},uPetR:{value:new Be(.1,.2)},uTime:{value:0},uSunDir:{value:new z(-1,1,0)},uNight:{value:0}}}function Ch(i,e,t="item"){let n=new mn({roughness:.8,side:t==="item"||t==="wall"?At:Qt,envMapIntensity:1});return n.shadowSide=t==="item"?Qt:At,n.userData.own=e,n.customProgramCacheKey=()=>"room-"+t,n.onBeforeCompile=s=>{Object.assign(s.uniforms,i,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
   attribute vec4 tint;attribute float mid;attribute vec2 st;uniform highp sampler2D tLA,tLB;uniform float uLM,uFresh;uniform int uBase;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
   {int i=uBase+gl_VertexID;ivec2 q=ivec2(i%${Wi},i/${Wi});vE=mix(texelFetch(tLA,q,0).rgb,texelFetch(tLB,q,0).rgb,uLM);vE=mix(vE,vec3(.10,.62,.03),uFresh);}
   vC=tint;vS=st;vM=int(mid+.5);vW=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
   uniform highp sampler2DArray tDet;uniform vec3 uDay,uAmbC,uLampC,uA,uB,uWinDir;uniform float uLampOn,uNight,uGlow,uTime,uSel,uBad;uniform vec4 uPet;uniform vec2 uPetR;uniform int uStyle;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;uniform vec3 uCurt;${z_}
   float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float aa(float d,float w){return clamp(d/max(w,1e-5)+.5,0.,1.);}
   vec4 look;vec4 det;vec3 relief=vec3(0.);float gap=0.;`).replace("#include <color_fragment>",`
   int id=vM;vec2 st=vS;float slot=vC.a*255.;vec3 al=slot<.5?pow(vC.rgb,vec3(2.2)):(slot<1.5?uA:${t==="wall"?"uCurt":"uB"})*(vC.r*2.);
   ${t==="floor"?H_:t==="wall"?V_:""}
   det=DA[id];look=DB[id];float far=smoothstep(9.,2.5,length(vViewPosition));
   if(det.x>=0.){vec3 d=texture(tDet,vec3(st*det.y,det.x)).rgb;al*=1.+(d.z-.5)*2.*det.w;vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(st),uy=dFdy(st);float dt=ux.x*uy.y-uy.x*ux.y;
    if(abs(dt)>1e-13){vec3 tx=normalize((dx*uy.y-dy*ux.y)/dt),ty=normalize((dy*ux.x-dx*uy.x)/dt);vec2 g=(d.xy-.5)*2.*det.z*(.3+.7*far);relief=tx*g.x+ty*g.y;}}
   al*=1.-gap;diffuseColor.rgb=al;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=look.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=look.y;").replace("#include <normal_fragment_maps>","vec3 wn0=normalize(vWN)*(gl_FrontFacing?1.:-1.),wn1=normalize(wn0+relief);normal=normalize(normal+mat3(viewMatrix)*relief);").replace("#include <lights_fragment_maps>",`{
   float lean=clamp(1.+1.1*dot(wn1-wn0,uWinDir),.45,1.7);vec3 E=vE.r*uDay*lean+vE.g*uAmbC+vE.b*uLampC*uLampOn;
   // the shade right under the pet
   vec2 pd=vW.xz-uPet.xz;float cs=cos(uPet.w),sn=sin(uPet.w);pd=vec2(pd.x*cs-pd.y*sn,pd.x*sn+pd.y*cs)/uPetR;float ph=vW.y-uPet.y;float ps=exp(-dot(pd,pd)*1.4)*smoothstep(.10,-.01,abs(ph))*max(wn0.y,0.);E*=1.-.62*ps;
   irradiance+=E*3.14159;float occ=clamp(vE.g*1.1+vE.r*1.2,0.,1.);
   #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
   radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*look.z*mix(occ,1.,look.y*.7);
   #endif
  }`).replace("#include <opaque_fragment>",`
   float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*(vE.g*uAmbC+vE.r*uDay)*look.w*pow(1.-nv,2.5);
   if(id==14)outgoingLight=mix(diffuseColor.rgb*.5*(uAmbC+.05),vec3(1.,.80,.50)*3.2,uGlow);
   if(id==22){float hh=.75+.35*nv;outgoingLight=mix(outgoingLight+diffuseColor.rgb*(uAmbC*.25),diffuseColor.rgb*vec3(1.,.80,.55)*1.55*hh,uGlow);}
   outgoingLight=mix(outgoingLight,outgoingLight+vec3(.10,.085,.07)*(.4+pow(1.-nv,2.)*2.),uSel);outgoingLight=mix(outgoingLight,vec3(.75,.12,.08),uBad*.45);
   #include <opaque_fragment>`)},n}var H_=`{vec2 p=vS;id=1;al=uA;float w=fwidth(p.x)+fwidth(p.y);
   if(uStyle==0||uStyle==1){vec2 q;float L,B,r;if(uStyle==0){B=.14;L=1.35;float row=floor(p.x/B);float s=p.y+h2(vec2(row,3.))*L;q=vec2(fract(p.x/B)*B,mod(s,L));r=h2(vec2(row,floor(s/L)));st=vec2(p.x,p.y)+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     else{B=.095;const float K=5.;vec2 e=vec2(p.x+p.y,p.y-p.x)*.70710678/B;float i=floor(e.x),j=floor(e.y);float m=mod(i-j,2.*K);bool hz=m<K;vec2 c;if(hz){q=vec2(e.y-j,e.x-i+m);c=vec2(i-m,j);}else{float n=mod(j-i-1.,2.*K);n=2.*K-1.-m;q=vec2(e.x-i,e.y-j+n);c=vec2(i,j-n);}q*=B;L=B*K;r=h2(c+7.);st=q+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     al*=.84+.32*r;al=mix(al,al*vec3(1.05,.97,.88),h2(vec2(r,5.)));float e2=min(min(q.x,B-q.x),min(q.y,L-q.y));gap=.55*(1.-aa(e2-.0012,max(w,.0008)))*smoothstep(.03,.004,w);}
   else if(uStyle==2){float B=.30;vec2 g=floor(p/B);float k=mod(g.x+g.y,2.);al=mix(uA,vec3(.80,.77,.70),k);al*=.95+.1*h2(g);vec2 q=fract(p/B)*B;float e2=min(min(q.x,B-q.x),min(q.y,B-q.y));gap=.35*(1.-aa(e2-.0015,max(w,.0008)))*smoothstep(.04,.006,w);id=8;}
   else if(uStyle==3){id=17;st=p;}
   else{float B=.92;vec2 g=floor(p/vec2(B,B*2.));id=18;st=p*vec2(1.,1.);al*=.97+.06*h2(g);float e=min(fract(p.x/B),1.-fract(p.x/B))*B;al=mix(al,vec3(.10,.12,.08),(1.-aa(e-.022,w)));}}`,V_=`if(slot>.5&&slot<1.5&&vM==0){vec2 p=vS;float w=fwidth(p.x)+fwidth(p.y);vec3 b=uB;float soft=smoothstep(.07,.01,w);
   if(uStyle==1){float B=.11,q=abs(fract(p.x/B)-.5)*B;al=mix(al,b,aa(q-B*.25,w));}
   else if(uStyle==2){float B=.17;vec2 g=p/B;float o=mod(floor(g.y),2.)*.5;vec2 q=(fract(vec2(g.x+o,g.y))-.5)*B;float a=atan(q.y,q.x),r=length(q);float d=.017+.008*cos(a*5.+floor(g.x+o)*2.)-r;al=mix(al,b,aa(d,w));al=mix(al,uA,aa(.0055-r,w));}
   else if(uStyle==3){float H=.92;if(p.y<H){al=b;id=5;float B=.115,q=fract(p.x/B)*B;gap=.30*(1.-aa(min(q,B-q)-.0018,max(w,.001)))*soft;}if(abs(p.y-H-.018)<.018){al=b*1.04;id=5;}if(p.y>H-.012&&p.y<H)gap=.3;}
   else if(uStyle==4){float B=.09;vec2 g=step(.5,fract(p/B));vec2 q=abs(fract(p/B)-.5)*B;al=mix(al,b,(g.x+g.y)*.5);}
   else if(uStyle==5)al=mix(al,b,aa(.96-p.y,w));}`;function mf(i){return new tn({uniforms:{uNight:i.uNight,uSkyA:i.uSkyA,uSkyB:i.uSkyB,uDayK:i.uDayK},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform float uNight,uDayK;uniform vec3 uSkyA,uSkyB;float h1(float x){return fract(sin(x*127.1)*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h1(i.x+i.y*57.),b=h1(i.x+1.+i.y*57.),c=h1(i.x+(i.y+1.)*57.),d=h1(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  float tree(vec2 p,float s){float t=0.;for(int k=0;k<3;k++){float q=float(k);t=max(t,ns(vec2(p.x*(2.+q*1.7)+q*9.+s,1.+s))*(.16-.03*q)-.02*q);}return t+ns(p*vec2(26.,40.))*.030+ns(p*vec2(60.,90.))*.014;}
  void main(){vec3 d=normalize(w-cameraPosition);float az=atan(d.x,-d.z)*2.2+(w.z-w.x)*.9,el=(w.y-1.12)*.40+d.y*.16+.06;vec3 c=mix(uSkyB,uSkyA,smoothstep(-.02,.38,el));float cl=ns(vec2(az*1.6,el*9.))*.6+ns(vec2(az*4.,el*21.))*.4;c=mix(c,uSkyB*1.12,smoothstep(.50,.80,cl)*.6*(1.-uNight*.8));
   vec2 sg=vec2(az*46.,el*90.);float sr=h1(floor(sg.x)+floor(sg.y)*71.);c+=step(.988,sr)*uNight*smoothstep(.06,.2,el)*smoothstep(.45,.1,length(fract(sg)-.5))*.9;
   float x=az*2.6,i=floor(x),u=fract(x),e=fwidth(el),hh=.045+.055*h1(i),g=step(.4,h1(i+9.));float rl=hh+g*(.035-.10*abs(u-.5));vec3 rf=mix(vec3(.62,.45,.38),vec3(.80,.72,.62),h1(i+4.));rf=mix(rf,vec3(.34,.27,.27),smoothstep(hh-e,hh+e,el));c=mix(c,rf*uSkyB*.85,smoothstep(e,-e,el-rl));
   vec2 q=vec2(u*3.,(hh-el)*24.);float win=smoothstep(.28,.34,fract(q.x))*smoothstep(.72,.66,fract(q.x))*smoothstep(.2,.26,fract(q.y))*smoothstep(.8,.74,fract(q.y))*step(0.,q.y);float lit=step(.45,h1(i*7.+floor(q.x)+floor(q.y)*13.));c=mix(c,mix(vec3(.30,.36,.42)*uSkyB,vec3(1.,.74,.38)*1.15,lit*uNight),win*smoothstep(e,-e,el-rl));
   for(int k=0;k<2;k++){float s=float(k)*17.,t=tree(vec2(az*1.5,el),s)-.105-.055*float(k);float sh=.55+.75*ns(vec2(az*22.+s,el*44.))*ns(vec2(az*9.,el*20.+s));vec3 lf=mix(vec3(.38,.50,.27),vec3(.24,.36,.19),float(k));c=mix(c,lf*uSkyB*sh*1.15,smoothstep(e,-e,el-t));}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})}var G_=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);let t=await e.arrayBuffer(),n=new Uint8Array(t,0,2);return n[0]!==31||n[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},Bl=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},gf=(i,e,t)=>i+(e-i)*t;async function xf(i,{small:e=!1,film:t=!1,base:n="./assets/",v:s=""}={}){let r=new Cl({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:t});r.toneMapping=Ha,r.shadowMap.enabled=!0,r.shadowMap.type=ao,r.setClearColor(0,0);let o=new bi,a=new Pt(28,1,.1,60),h=new Nl(r,e),c=await new ro().loadAsync(n+"detail.webp"+s),u=512,d=c.height/u,p=document.createElement("canvas");p.width=u,p.height=c.height;let f=p.getContext("2d",{willReadFrequently:!0});f.drawImage(c,0,0);let g=new ds(new Uint8Array(f.getImageData(0,0,u,c.height).data.buffer),u,u,d);g.wrapS=g.wrapT=ar,g.minFilter=ni,g.magFilter=dn,g.generateMipmaps=!0,g.anisotropy=e?4:8,g.needsUpdate=!0;let _=pf(h,g);Object.assign(_,{uSkyA:{value:new Ue},uSkyB:{value:new Ue},uDayK:{value:1}});let m=mf(_),l=new oo("#fff",1),T=e?2048:4096;l.castShadow=!0,l.shadow.mapSize.set(T,T),Object.assign(l.shadow.camera,{left:-3.7,right:3.7,top:3.7,bottom:-3.7,near:.5,far:14}),l.shadow.bias=-6e-4,l.shadow.normalBias=.012,l.shadow.radius=2.2,l.target.position.set(0,.8,0),o.add(l,l.target);let b={},M={"<u2":Uint16Array,i1:Int8Array,"<i2":Int16Array,u1:Uint8Array},P=he=>b[he]??=G_(n+"items/"+he+".bin"+s).then(x=>{let v=ze[he],[L,k,Y,X,pe,ne]=v.at_,fe=new Lt,ge=v.n,ee=new Uint16Array(x,L[0],L[1]),re=new Float32Array(ge*3);for(let oe=0;oe<ge;oe++)for(let ye=0;ye<3;ye++)re[oe*3+ye]=ee[oe*3+ye]/65535*v.sp[ye]+v.lo[ye];let ve=new Int16Array(x,Y[0],Y[1]),me=new Float32Array(ge*2);for(let oe=0;oe<ge*2;oe++)me[oe]=ve[oe]/4096;return fe.setAttribute("position",new dt(re,3)),fe.setAttribute("normal",new dt(Float32Array.from(new Int8Array(x,k[0],k[1]),oe=>oe/127),3)),fe.setAttribute("st",new dt(me,2)),fe.setAttribute("tint",new dt(new Uint8Array(x,X[0],X[1]),4,!0)),fe.setAttribute("mid",new dt(new Float32Array(new Uint8Array(x,pe[0],pe[1])),1)),fe.setIndex(new dt(new(ge<65536?Uint16Array:Uint32Array)(x,ne[0],ne[1]),1)),fe.computeBoundingSphere(),fe}),R=new Map,w=(he,x,v)=>({uA:{value:new Ue(he)},uB:{value:new Ue(x)},uBase:{value:v},uFresh:{value:1},uCurt:{value:new Ue("#fff")},uGlow:{value:0},uSel:{value:0},uBad:{value:0},uStyle:{value:0}}),I=null,S="",y=null,D=!0,O=0,W=null,q=new On;o.add(q);let E=new ei({colorWrite:!1,depthWrite:!1,side:At});function C(){if(I)for(let L of Object.values(I.parts))h.remove(L.mesh),q.remove(L.mesh),L.mesh.geometry.dispose(),L.mesh.material.dispose?.();I&&q.remove(I.lid),I={parts:{},lid:null};let he=df(y);for(let L in he){let{g:k,kind:Y,side:X}=he[L],pe=new Lt,ne=(re,ve,me)=>pe.setAttribute(re,new dt(new Float32Array(ve),me));if(ne("position",k.p,3),ne("normal",k.n,3),ne("st",k.uv,2),ne("tint",k.c.map((re,ve)=>ve%4===3?re/255:re),4),ne("mid",k.m,1),pe.setIndex(k.i),Y==="view"){let re=new gt(pe,m);re.userData.side=X,q.add(re),I.parts[L]={mesh:re,side:X,view:!0};continue}let fe=w("#fff","#fff",0),ge=Ch(_,fe,Y),ee=new gt(pe,ge);ee.receiveShadow=!0,ee.castShadow=Y==="wall",ge.shadowSide=At,ee.frustumCulled=!1,fe.uBase.value=h.add(ee,!1),q.add(ee),I.parts[L]={mesh:ee,side:X,own:fe,kind:Y,hide:0}}let x=vt[y.shape],v=new gt(new Oi(x.W-(x.run||0)+.2,.04,x.D+.24),E);v.position.set((x.run||0)/2,x.H+.02,0),v.castShadow=!0,q.add(v),I.lid=v}function F(){if(I)for(let he of Object.values(I.parts)){if(!he.own)continue;let x=he.own;he.kind==="floor"?(x.uA.value.set(y.floorc),x.uStyle.value=y.floor):he.kind==="wall"&&(x.uA.value.set(y.wall),x.uB.value.set(y.wall2),x.uStyle.value=y.paper,y.curtain&&x.uCurt.value.set(y.curtain))}}async function N(he){y=he;let x=y.shape+!!y.curtain;if(x!==S){S=x,C();for(let k of R.values())k.o.uFresh.value=k.o.uFresh.value;D=!0}F();let v=new Set(y.items.map(k=>k.id));for(let[k,Y]of R)(!v.has(k)||Y.k!==y.items.find(X=>X.id===k).k)&&(h.remove(Y.mesh),q.remove(Y.mesh),Y.mesh.material.dispose(),R.delete(k),D=!0);let L=[];for(let k of y.items){let Y=R.get(k.id);if(Y)ie(Y,k);else if(!R.has(k.id)){let X={k:k.k,mesh:null};L.push(P(k.k).then(pe=>{let ne=y.items.find(ve=>ve.id===k.id);if(!ne||R.has(k.id))return;let fe=w(ne.a,ne.b||"#888888",0),ge=Ch(_,fe,"item"),ee=new gt(pe,ge);ee.castShadow=ze[k.k].kind!=="rug",ee.receiveShadow=!0,ee.userData.id=k.id,fe.uBase.value=h.add(ee,!0,k.id);let re={k:k.k,mesh:ee,o:fe,item:ne};R.set(k.id,re),ie(re,ne,!0),q.add(ee),D=!0,H=!0}))}}await Promise.all(L)}let H=!0,K={wall:.002};function ie(he,x,v){let L=he.mesh,k=[x.x,x.y,x.z,x.r].join();if(he.item=x,he.o.uA.value.set(x.a),he.o.uB.value.set(x.b||"#888888"),k!==he.key){if(he.key=k,L.position.set(x.x,(x.y||0)+(ze[x.k].kind==="rug"?.001:0),x.z),x.wall){let Y=x.r*Math.PI/180;L.position.x+=Math.sin(Y)*K.wall,L.position.z+=Math.cos(Y)*K.wall}L.rotation.y=x.r*Math.PI/180,L.updateMatrixWorld(),D=!0,H=!0}}let Se=he=>{let x=ze[he.k].lamp;if(!x)return null;let v=he.mesh;return{p:new z(x[0],x[1],x[2]).applyMatrix4(v.matrixWorld).toArray(),power:x[3]*.55,id:he.item.id,side:he.k==="lantern"||he.k==="candle"||he.k==="stringlights"?1:.45,r:he.k==="lantern"?.12:.04}},Re=()=>[...R.values()].map(Se).filter(Boolean),He=[[0,"#8fb7dd","#e9efe9",[1,.98,.94],5.2,[1,.9,.74],.95,28,-24],[.28,"#79abdf","#dfeaf0",[1,.99,.96],5.6,[1,.94,.84],1.05,46,6],[.52,"#7ea6cf","#f3dcb4",[1.05,.93,.76],5.2,[1,.78,.5],.92,24,24],[.68,"#5d6ea6","#f0a077",[.98,.74,.62],2.6,[1,.52,.28],.5,9,34],[.8,"#28345f","#8a6480",[.4,.42,.62],0,[1,.4,.2],.2,4,38],[1,"#0c142c","#1d2a4a",[.13,.17,.32],0,[1,.4,.2],.07,4,38]],Ae=-1;function Z(he){Ae=he;let x=0;for(;x<He.length-2&&He[x+1][0]<he;)x++;let v=He[x],L=He[x+1],k=Bl(0,1,(he-v[0])/(L[0]-v[0])),Y=ye=>new Ue(v[ye]).lerp(new Ue(L[ye]),k),X=ye=>v[ye].map((B,le)=>gf(B,L[ye][le],k)),pe=ye=>gf(v[ye],L[ye],k);_.uSkyA.value.copy(Y(1)),_.uSkyB.value.copy(Y(2));let ne=X(3),fe=pe(6),ge=Bl(.6,.76,he);_.uNight.value=Bl(.66,.9,he),_.uDay.value.setRGB(...ne).multiplyScalar(5*Math.max(.02,1-_.uNight.value*.55)),_.uLampOn.value=ge;let ee=new Ue(y?.wall||"#ccc").lerp(new Ue("#fff"),.55),re=Math.min(1.6,.32+.3*Re().reduce((ye,B)=>ye+B.power,0))*ge;_.uAmbC.value.setRGB(ne[0]*fe*.8+re*.36,ne[1]*fe*.8+re*.25,ne[2]*fe*.8+re*.155).multiply(ee),l.intensity=pe(4),l.color.setRGB(...X(5));let ve=pe(7)*Math.PI/180,me=pe(8)*Math.PI/180,oe=new z(-Math.cos(ve)*Math.cos(me),Math.sin(ve),Math.cos(ve)*Math.sin(me));_.uSunDir.value.copy(oe),l.position.copy(oe).multiplyScalar(7).add(l.target.position),l.visible=l.intensity>.02,H=!0,te=!0,r.toneMappingExposure=1.34+.1*_.uNight.value;for(let ye of R.values())ye.o.uGlow.value=ze[ye.k].lamp?ge:0}let te=!0,ce=null,Oe=new Rr(r),se=new bi,_e=(he,x,v,L)=>{let k=new gt(new xs(he,x),new ei({side:At}));return k.position.set(...v),k.rotation.set(...L),se.add(k),k},Ne={fl:_e(4,4,[0,-1.2,0],[-Math.PI/2,0,0]),ce:_e(4,4,[0,1.3,0],[Math.PI/2,0,0]),b:_e(4,2.6,[0,0,-2],[0,0,0]),f:_e(4,2.6,[0,0,2],[0,0,0]),l:_e(4,2.6,[-2,0,0],[0,Math.PI/2,0]),r:_e(4,2.6,[2,0,0],[0,Math.PI/2,0]),w:_e(1.5,1.4,[-1.97,.15,.1],[0,Math.PI/2,0]),lp:_e(.35,.35,[.8,.9,-.8],[Math.PI/2,0,0])};function U(){let he=new Ue(y.wall),x=_.uAmbC.value.clone().addScalar(.05).add(_.uDay.value.clone().multiplyScalar(.05));for(let k of["b","f","l","r"])Ne[k].material.color.copy(he).multiply(x);Ne.fl.material.color.set(y.floorc).multiply(x),Ne.ce.material.color.set("#f4f0e8").multiply(x),Ne.w.material.color.copy(_.uSkyB.value).multiplyScalar(2.6),Ne.lp.material.color.setRGB(1,.75,.45).multiplyScalar(6*_.uLampOn.value);let v=ce,L=r.toneMapping;r.toneMapping=Hn,ce=Oe.fromScene(se,.02,.1,10),r.toneMapping=L,o.environment=ce.texture,v?.dispose(),te=!1}let qe={value:Array.from({length:6},()=>new z)},Ge=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function ke(he){let x=vt[y.shape],v=_.uAmbC.value,L=_.uDay.value,k=_.uLampC.value,Y=_.uLampOn.value,X=Rh(y,4),pe=Re();Ge.forEach((ne,fe)=>{let ge=qe.value[fe],ee=ne[1]>.5?1.05:ne[1]<-.5?.34:.8;ge.set(v.r*ee,v.g*ee,v.b*ee);let re=0,ve=0;for(let me of X){let oe=[0,1,2].map(xe=>me.p[xe]-he[xe]),ye=Math.hypot(...oe),B=Math.max(0,(oe[0]*ne[0]+oe[1]*ne[1]+oe[2]*ne[2])/ye),le=Math.max(0,-(oe[0]*me.n[0]+oe[1]*me.n[1]+oe[2]*me.n[2])/ye);re+=B*le*me.a/Math.PI/Math.max(.3,ye*ye)}for(let me of pe){let oe=[0,1,2].map(le=>me.p[le]-he[le]),ye=Math.hypot(...oe),B=Math.max(0,(oe[0]*ne[0]+oe[1]*ne[1]+oe[2]*ne[2])/ye*.8+.2);ve+=B*me.power*(me.side+(1-me.side)*Bl(.25,.75,Math.abs(oe[1]/ye)))/Math.max(.15,ye*ye)}ge.x+=re*L.r+ve*Y*k.r,ge.y+=re*L.g+ve*Y*k.g,ge.z+=re*L.b+ve*Y*k.b,ge.multiplyScalar(Math.PI)})}function Ce(he){let x=new Set;he.traverse(v=>{if(!v.isMesh||x.has(v.material))return;let L=v.material;x.add(L);let k=L.onBeforeCompile,Y=L.customProgramCacheKey?.call(L);L.onBeforeCompile=(X,pe)=>{k?.call(L,X,pe),X.uniforms.uAmb=qe,X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAmb[6];`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
   {vec3 an=inverseTransformDirection(normal,viewMatrix),a2=an*an;irradiance+=a2.x*uAmb[an.x>0.?0:1]+a2.y*uAmb[an.y>0.?2:3]+a2.z*uAmb[an.z>0.?4:5];}`).replace("#include <lights_fragment_maps>",`
   #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
   radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*${L.userData.u?".10":".7"};
   #ifdef USE_CLEARCOAT
   clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness)*${L.userData.u?".12":"1."};
   #endif
   #endif`)},L.customProgramCacheKey=()=>"lit"+(Y||"")+L.type})}let st={left:he=>he.x<-vt[y.shape].W/2,right:he=>he.x>vt[y.shape].W/2,back:he=>he.z<-vt[y.shape].D/2,front:he=>he.z>vt[y.shape].D/2};function Te(){if(!I)return;let he=a.position,x={};for(let v in st)x[v]=st[v](he);for(let v of Object.values(I.parts)){if(!v.side)continue;let L=v.mesh;v.view?L.visible=!x[v.side]:L.material.colorWrite=L.material.depthWrite=!x[v.side]}for(let v of R.values()){let L=v.item.wall;L?v.mesh.visible=!x[L]:ze[v.k].kind==="ceiling"&&(v.mesh.visible=!0)}return x}function Ye(he,x,v){let L=new Ms;L.setFromCamera(new Be(he,x),a);let k=[];for(let X of R.values())X.mesh.visible&&(!v||v(X))&&k.push(X.mesh);let Y=L.intersectObjects(k,!1)[0];return{ray:L.ray,id:Y?.object.userData.id,point:Y?.point,distance:Y?.distance,normal:Y?.face?.normal}}function rt(he,x=e?5:8){if(D&&y&&I&&(O+=he,h.busy||(h.start(Rh(y,e?24:40),Re(),W),D=!1,O=0,Z(Ae<0?y.hour:Ae))),h.busy&&h.step(x)){for(let v of R.values())v.o.uFresh.value=0;if(I)for(let v of Object.values(I.parts))v.own&&(v.own.uFresh.value=0)}h.fade(he),te&&y&&U(),Te(),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,_.uTime.value+=he,r.render(o,a)}return{r,scene:o,cam:a,root:q,S:_,petLight:ke,lit:Ce,light:h,sync:N,setHour:Z,frame:rt,pick:Ye,things:R,walls:Te,lamps:Re,sun:l,model:P,get hour(){return Ae},lift(he){W=he,D=!0},touch(){D=!0,te=!0},settleNow(){D=!0;let he=0;do rt(.2,60);while((h.busy||D||h.mix.value<1)&&he++<60)},get busy(){return h.busy||D},select(he){for(let[x,v]of R)v.o.uSel.value=he?.has(x)?1:0}}}var Ih=`
varying vec3 vT;varying float vTh;
void RE_Direct_Fur(const in IncidentLight dl,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight rl){
 float nl=dot(gn,dl.direction),wrap=clamp((nl+.30)/1.30,0.,1.);wrap*=wrap*.35+.65;vec3 T=normalize(vT);float tl=dot(T,dl.direction),sl=sqrt(max(0.,1.-tl*tl));
 rl.directDiffuse+=dl.color*wrap*mix(.62,1.,sl)*BRDF_Lambert(m.diffuseColor);
 vec3 H=normalize(dl.direction+gv);float a=dot(T,H)+.10,b=dot(T,H)-.12;float s1=pow(max(0.,1.-a*a),90.),s2=pow(max(0.,1.-b*b),16.);float vis=clamp(nl*1.6+.35,0.,1.);
 rl.directSpecular+=dl.color*vis*(s1*.022*vec3(1.,.96,.9)+s2*.055*(m.diffuseColor+.03))*vTh;
 float tr=pow(clamp(dot(-dl.direction,gv),0.,1.),4.);rl.directDiffuse+=dl.color*tr*.35*m.diffuseColor*vTh;}
#undef RE_Direct
#define RE_Direct RE_Direct_Fur
`,W_="vec3 turn(vec3 v,vec3 a,vec3 b){vec3 k=cross(a,b);float c=dot(a,b);return v*c+cross(k,v)+k*dot(k,v)/(1.+max(c,-.9));}";function _f(i,e,t){let n=i("position"),s=i("normal"),r=i("index"),o=i("fur"),a=i("mask"),h=i("skinIndex"),c=i("skinWeight"),u=new Uint32Array(t*3),d=new Float32Array(t*3),p=20261,f=()=>{p=p+1831565813|0;let E=Math.imul(p^p>>>15,1|p);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},g=r.length/3,_=new Float64Array(g),m=e.H,l=e.U,T=0;for(let E=0;E<g;E++){let C=r[E*3]*3,F=r[E*3+1]*3,N=r[E*3+2]*3,H=n[F]-n[C],K=n[F+1]-n[C+1],ie=n[F+2]-n[C+2],Se=n[N]-n[C],Re=n[N+1]-n[C+1],He=n[N+2]-n[C+2],Ae=Math.hypot(K*He-ie*Re,ie*Se-H*He,H*Re-K*Se),Z=o[r[E*3]*4+3],te=a[r[E*3]*4+2];T+=Z<6e-4?0:Ae*Math.min(3.4,.01/Z)*(1+1.2*te),_[E]=T}let b={root:new Float32Array(t*3),nrm:new Float32Array(t*3),tip:new Float32Array(t*4),mask:new Float32Array(t*4),si:new Uint8Array(t*4),sw:new Float32Array(t*4)},M=new Map,P=new Float64Array(t),R=Math.floor(t*.6180339)|1,w=(E,C)=>C?w(C,E%C):E;for(;w(R,t)>1;)R+=2;for(let E=0;E<t;E++){let C=(E*R%t+f())/t*T,F=0,N=g-1;for(;F<N;){let x=F+N>>1;_[x]<C?F=x+1:N=x}let H=f(),K=f();H+K>1&&(H=1-H,K=1-K);let ie=1-H-K,Se=r[F*3],Re=r[F*3+1],He=r[F*3+2],Ae=(x,v,L)=>ie*x[Se*v+L]+H*x[Re*v+L]+K*x[He*v+L];for(let x=0;x<3;x++)b.root[E*3+x]=Ae(n,3,x),b.nrm[E*3+x]=Ae(s,3,x);u[E*3]=Se,u[E*3+1]=Re,u[E*3+2]=He,d[E*3]=ie,d[E*3+1]=H,d[E*3+2]=K;for(let x=0;x<4;x++)b.mask[E*4+x]=Ae(a,4,x);let Z=ie>H?ie>K?Se:He:H>K?Re:He;for(let x=0;x<4;x++)b.si[E*4+x]=h[Z*4+x],b.sw[E*4+x]=c[Z*4+x];let te=Ae(o,4,3),ce=[0,1,2].map(x=>b.nrm[E*3+x]),Oe=Math.hypot(...ce);ce=ce.map(x=>x/Oe);let se=[0,1,2].map(x=>Ae(o,4,x)),_e=[0,1,2].map(x=>(b.root[E*3+x]-m[x])/l),Ne=b.mask[E*4+3],U=b.mask[E*4+2],qe=.42,Ge=1;if(te*=.62+.55*f(),f()<.07*(1-U)&&(te*=1.35,qe=.5,Ge=.8),Ne>.5){let x=Math.abs(_e[0])-(.55+(_e[1]-.5)*.275),v=Math.sign(_e[0]);x<-.03&&ce[2]>.35&&_e[1]<1.3&&f()<.5?(te=.008+.011*f(),se=[v*1.2,.15+.35*f(),.25],qe=.3,Ge=.9):te=.0016}se=se.map(x=>x+(f()+f()+f()-1.5)*.42);let ke=se[0]*ce[0]+se[1]*ce[1]+se[2]*ce[2];se=se.map((x,v)=>x-ke*ce[v]);let Ce=Math.hypot(...se)+1e-6,st=Math.sqrt(1-qe*qe);for(let x=0;x<3;x++)b.tip[E*4+x]=(se[x]/Ce*st+ce[x]*qe)*te;b.tip[E*4+3]=Ge*(.75+.5*f());let Te=Ne>.5?.0022:U>.6?.0021+.0012*(1-Math.min(1,Math.max(0,_e[2]))):.0042,Ye=.6*Math.sin(b.root[E*3+1]*300),rt=((Math.floor(b.root[E*3]/Te+Ye)+512)*1024+Math.floor(b.root[E*3+1]/Te+.7*Math.sin(b.root[E*3+2]*260))+512)*1024+Math.floor(b.root[E*3+2]/Te+Ye)+512+(Te<.004?2**31:0)+(Ne>.5?2**32:0);P[E]=rt;let he=M.get(rt);he||M.set(rt,he=[0,0,0,0,0,0,0,f(),f()]);for(let x=0;x<3;x++)he[x]+=b.root[E*3+x],he[3+x]+=b.tip[E*4+x];he[6]++}for(let E=0;E<t;E++){let C=M.get(P[E]),F=(.34+.38*C[7])*(b.mask[E*4+2]>.6&&(b.root[E*3+2]-m[2])/l>.2?.35:1);for(let N=0;N<3;N++)b.tip[E*4+N]+=((C[N]+C[3+N]*(.85+.3*C[8]))/C[6]-b.root[E*3+N]-b.tip[E*4+N])*F}let I=new ys,S=4,y=[],D=[];for(let E=0;E<=S;E++)y.push(-1,E/S,0,1,E/S,0),E<S&&D.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2);I.setIndex(D),I.setAttribute("position",new Ot(y,3));let O=(E,C,F)=>I.setAttribute(E,new zn(C,F));O("root",b.root,3),O("normal",b.nrm,3),O("tip",b.tip,4),O("mask",b.mask,4);let W={},q=[new zn(new Int16Array(t*4),4,!0),new zn(new Int8Array(t*4),4,!0)];return I.userData.morph=(E,C)=>{if(e.parts["m_"+C]||(W[C]=q),!W[C]){let F=i("m_"+C),N=i("n_"+C),H=new Int16Array(t*4),K=new Int8Array(t*4);for(let ie=0;ie<t;ie++){let Se=u[ie*3]*4,Re=u[ie*3+1]*4,He=u[ie*3+2]*4,Ae=d[ie*3],Z=d[ie*3+1],te=d[ie*3+2];for(let ce=0;ce<3;ce++)H[ie*4+ce]=F[Se+ce]*Ae+F[Re+ce]*Z+F[He+ce]*te,K[ie*4+ce]=N[Se+ce]*Ae+N[Re+ce]*Z+N[He+ce]*te}W[C]=[new zn(H,4,!0),new zn(K,4,!0)]}I.setAttribute("m"+E,W[C][0]),I.setAttribute("n"+E,W[C][1])},O("skinIndex",b.si,4),O("skinWeight",b.sw,4),I.instanceCount=t,I}function vf(i,e,t){let n=new mn({roughness:.6,side:At});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",()=>`#include <common>
   attribute vec3 root,mA,nA,mB,nB;attribute vec4 tip,mask;uniform float uA,uB,uPx,uLen,uChub;${Ph}varying vec3 vCol;varying vec3 vT;varying float vTh;${W_}`+e.replace(/varying[^;]*;/g,"")).replace("#include <beginnormal_vertex>","vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 objectNormal=nn;").replace("#include <begin_vertex>",`float h=position.y;vec3 tp=turn(tip.xyz*mix(uLen,mix(1.,uLen,.22),mask.z),normalize(normal),nn);float Ln=length(tp);vec3 mid=nn*Ln*.40+tp*.22;
   vec3 transformed=root+(mA*uA+mB*uB)*.100+chub(root,normal,mask)+2.*h*(1.-h)*mid+h*h*tp;vec3 dP=2.*(1.-2.*h)*mid+2.*h*tp;`).replace("#include <project_vertex>",`mat4 sm=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
   vec3 dV=normalize(mat3(modelViewMatrix)*mat3(bindMatrixInverse)*mat3(sm)*mat3(bindMatrix)*dP);vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
   float px=-mvPosition.z*2./(projectionMatrix[1][1]*uPx);float wd=max(.000105*tip.w,px*.42)*(1.-.86*h*h);mvPosition.xyz+=normalize(cross(dV,mvPosition.xyz))*position.x*wd;gl_Position=projectionMatrix*mvPosition;
   vT=dV;vTh=smoothstep(.05,.9,h);float bare;vec4 ct=coat(root,mask,bare);float rd=h21(root.xy*9000.+root.z*7000.),rk=vn(root*260.);
   vCol=ct.rgb*mix(mix(.30,.60,ct.a),1.14,pow(h,.8))*(.70+.42*rd+.24*rk);vCol=mix(vCol,vCol*vec3(1.10,1.02,.86)+vec3(.02,.014,.006),h*h*.5*(1.-ct.a));if(bare>.5||Ln<.0005)gl_Position=vec4(2.,2.,2.,1.);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCol;`).replace("#include <color_fragment>","diffuseColor.rgb=vCol;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+Ih)},n.customProgramCacheKey=()=>t+"hair",n}var X_=async i=>{let e=await(await fetch(i)).arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]!==31||t[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},q_={i2:Int16Array,i1:Int8Array,f4:Float32Array,u4:Uint32Array,u1:Uint8Array},Lh=i=>{let e=new Ue(i);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`},Ph="vec3 chub(vec3 p,vec3 n,vec4 m){float k=(1.-smoothstep(0.,.6,m.x))*(1.-smoothstep(0.,.7,m.y))*(1.-smoothstep(.1,.7,m.z));vec3 d=n*uChub*(.022*k*(1.-.45*smoothstep(0.,1.,n.y))+.0035*m.x+.004*smoothstep(.5,1.,m.z)*step(p.z,.17));d.y-=uChub*.006*k*smoothstep(.2,.14,p.y);return d;}",yf=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;async function Mf(i="cat",e="./",t={}){let n=await(await fetch(e+i+".json"+(t.v?"?v="+t.v:""))).json(),s=await X_(e+i+".bin"+(t.v?"?v="+t.v:"")),r=x=>{let[v,L,k]=n.parts[x];return new q_[k](s,v,L)},o=x=>{x.setIndex(new dt(r("index"),1));for(let[v,L]of[["position",3],["normal",3],["skinIndex",4],["skinWeight",4],["fur",4],["mask",4]])x.setAttribute(v,new dt(r(v),L));return u.push(x),x},a=Object.keys(n.poses),h=[new dt(new Int16Array(n.n*4),4,!0),new dt(new Int8Array(n.n*4),4,!0)],c={},u=[];for(let x of a)c[x]=n.parts["m_"+x]?[new dt(r("m_"+x),4,!0),new dt(r("n_"+x),4,!0)]:h;let d=n.U,p=n.H,f=()=>({value:new Ue}),g={uA:{value:0},uB:{value:0},uPx:{value:t.px||1e3},uBase:f(),uMark:f(),uPale:f(),uWhite:f(),uNose:f(),uSkin:f(),uSeed:{value:new z},uPat:{value:new Be},uWh:{value:0},uUnder:{value:0},uLen:{value:1},uChub:{value:0}},_=(x,v)=>{Object.assign(x.uniforms,g),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
   attribute vec4 fur;attribute vec4 mask;attribute vec3 mA,nA,mB,nB;uniform float uA,uB,uLen,uChub;${Ph}${v?"attribute float shell;":""}
   varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;${v?"varying vec3 vT;varying float vTh;":""}`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(normal+(nA*uA+nB*uB)*2.);
#ifdef USE_TANGENT
vec3 objectTangent=tangent.xyz;
#endif`).replace("#include <begin_vertex>",`float hh=${v?"shell":"0."};vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 transformed=position+(mA*uA+mB*uB)*${n.MS}+chub(position,normal,mask);
   float fL=fur.w*mix(uLen,mix(1.,uLen,.22),mask.z);transformed+=(nn*hh*.40+fur.xyz*(hh*.22+hh*hh*.42))*fL;${v?"vT=normalize(normalMatrix*normalize(nn*.5+fur.xyz));vTh=.5;":""}vRest=position;vMask=mask;vH=hh;vL=fur.w;vRN=normal;`)},m=x=>`vec3(${x.map(v=>(+v).toFixed(4)).join(",")})`,l=n.dog,T=n.mouth,b=`
 ${yf}
 varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;
 uniform vec3 uBase,uMark,uPale,uWhite,uNose,uSkin,uSeed;uniform vec2 uPat;uniform float uWh,uUnder;
 float sg(vec3 p,vec3 a,vec3 b){vec3 d=b-a;return length(p-a-clamp(dot(p-a,d)/dot(d,d),0.,1.)*d);}
 vec4 coat(vec3 p,vec4 m,out float bare){
  float leg=m.x,tail=m.y,hd=m.z,cup=m.w;vec3 h=(p-${m(p)})/${d.toFixed(4)};p.y+=${(n.dy||0).toFixed(4)}*smoothstep(0.,.085,p.y);
  float ax=abs(p.x),X=abs(h.x),w1=vn(p*26.+3.+uSeed),w2=vn(p*70.+9.+uSeed),w3=vn(p*120.);
  vec3 OR=uBase,DK=uMark,PL=uPale,WH=uWhite,PK=uSkin;float hs=smoothstep(.4,.7,hd),earm=clamp(cup*2.+smoothstep(.55,.9,h.y)*smoothstep(.45,.62,X)*hs,0.,1.);
  float top=smoothstep(.25,.5,h.y)*smoothstep(-.9,.2,h.z);vec3 c=OR;float s=0.;
  float back=smoothstep(.155,.200,p.y+.018*(w1-.5)+.006*(w2-.5));
  if(uPat.x<.5){s=.10*(w1-.4);}
  else if(uPat.x<1.5){ // tabby
   float z=p.z+.10*(p.y-.2)*(w1-.2)+.020*w1+.006*w2;
   float st=smoothstep(.0,.60,sin(z*265.)*.8+(w1-.5)*1.1);st*=smoothstep(.135,.17,p.y);
   float sp=smoothstep(.012,.004,ax+.006*(w2-.5))*smoothstep(.2,.215,p.y);
   s=max(st*.8,sp*.7);s=mix(s,smoothstep(-.1,.7,sin((p.y+.18*ax+.007*w1)*300.)+(w2-.5)*.7)*.85,leg);
   s=mix(s,smoothstep(-.15,.55,sin((p.z+.004*w1)*190.)+(w2-.5)*.6),tail);
   float fl=smoothstep(.1,.75,sin((X+.10*w2-.06*h.y)*24.+1.)+.1)*top;
   float ck=smoothstep(.35,.8,sin((h.y-.35*(1.-h.z)+.12*w2)*17.))*smoothstep(.62,.8,X)*(1.-top);
   s=mix(s,max(fl*.8,ck*.55),smoothstep(.4,.8,hd));}
  else if(uPat.x<2.5){ // big patches of a second colour
   float f=vn(p*vec3(17.,15.,14.)+uSeed*3.7)+.35*(w1-.5)+.10*(w2-.5);f=mix(f,vn(h*vec3(1.15,.95,.9)+uSeed*5.1+4.)+.18*(w1-.5)+.06*(w2-.5),hs);s=smoothstep(.485,.515,f);}
  else if(uPat.x<3.5){ // dark points: face, ears, paws, tail
   float f=smoothstep(1.25,.25,length((h-vec3(0.,-.12,${l?"1.2":".95"}))/vec3(.95,.92,.8))+.25*(w2-.5));s=max(hs*max(f,earm*.95),max(tail*smoothstep(.25,.7,tail),leg*smoothstep(.135,.045,p.y+.02*(w1-.5))));s=s*.95+.05*back;}
  else if(uPat.x<4.5){ // a dark blanket over the back
   float f=max(back*(1.-hs),smoothstep(.35,.75,tail)*.95);f=max(f,smoothstep(.150,.185,p.y+.02*(w1-.5))*leg);
   float fc=smoothstep(.10,.30,h.y+.25*(X-.3)-.35*max(0.,h.z-.55)+.10*(w2-.5));fc=max(fc,earm);s=mix(f,fc,hs);s*=.97;
   s*=1.-hs*smoothstep(.13,.08,distance(vec2(X,h.y),vec2(.30,.36)))*step(.3,h.z);}
  else{ // spots
   vec3 q=(p+uSeed*.01)*mix(62.,95.,hs),i0=floor(q),f0=fract(q);float dm=9.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int d=-1;d<=1;d++){vec3 g=vec3(a,b,d),o=vec3(h31(i0+g),h31(i0+g+7.3),h31(i0+g+13.1));float rr=length(g+o-f0)-.18*h31(i0+g+3.3);dm=min(dm,rr);}
   s=smoothstep(.40,.32,dm+.10*(w3-.5));}
  c=mix(OR,DK,clamp(s*uPat.y,0.,1.));
  // paler underneath, on the cheeks and muzzle, and over the eyes
  float un=smoothstep(.158,.128,p.y+.010*(w1-.5))*smoothstep(.046,.026,ax)*(1.-leg)*(1.-hs)*(1.-tail);
  un=max(un,smoothstep(.052,.075,p.z)*smoothstep(.225,.19,p.y)*(1.-hs)*(1.-leg)*.9*${l?"1.":"0."});
  float mz=smoothstep(.10,-.12,h.y+.24*(1.-smoothstep(.2,.9,X))*${l?"smoothstep(1.35,.7,h.z)-.12*step(1.2,h.z)*0.":"0."}+.10*(w2-.5)+max(0.,${l?".14-.10*h.z":".35-.4*h.z"}))*smoothstep(-.35,.35,h.z);
  float br=smoothstep(.34,.20,distance(vec3(X,h.y,h.z*.6),vec3(${l?".34,.37,.42":".37,.36,.45"})));
  un=mix(un,max(mz*${l?"1.":".25"},br*${l?".75":".35/.5"}),hs*(1.-cup));un=max(un,leg*smoothstep(.022,.014,ax+.02*(w2-.5))*.6);un=max(un,tail*${n.tail==="curl"?"smoothstep(.206,.192,p.y)":"0."});
  c=mix(c,PL,clamp(un*uUnder,0.,1.));
  // white: spreads from paws, chest and muzzle up to the back, the way it does on real animals
  float n1=vn(p*vec3(19.,17.,15.)+uSeed*2.3),nn_=(n1-.5)*.55+(w2-.5)*.10+(w3-.5)*.05;
  float dB=.30+.62*smoothstep(.115,.235,p.y)+.42*smoothstep(.028,.056,ax);dB=min(dB,.20+9.*max(0.,ax-.016+.5*max(0.,.2-p.y)*.2)+6.*max(0.,.085-p.z)+3.*max(0.,p.y-.235));dB=mix(dB,1.,smoothstep(.10,.20,-p.z)*.25);
  float neck=smoothstep(.225,.26,p.y)*(1.-hs);dB+=neck*.05;
  float dL=.13+6.2*max(0.,p.y-.030);dL=mix(dL,max(dL,dB),smoothstep(.09,.125,p.y));float dT=.30+.62*smoothstep(-.36,-.21,p.z);
  float nh=(vn(h*vec3(1.3,1.1,1.)+uSeed*4.1)-.5)*.5+(w2-.5)*.07+(w3-.5)*.05;
  float lean=(vn(uSeed*9.7+.5)-.5)*.16;float dH=.20+.42*smoothstep(.10,.62,abs(h.x-lean*smoothstep(-.3,.4,h.y)))+.33*smoothstep(-.2,.75,h.y)+.12*smoothstep(.5,-.5,h.z);dH=min(dH,.15+1.5*max(0.,distance(vec3(X*.80,h.y,h.z*.75),vec3(.04,${l?"-.42,1.02":"-.62,.70"}))-${l?".46":".34"}));dH=mix(dH,1.02,earm);
  float dW=mix(mix(mix(dB+nn_*.9,dL+nn_*.55,smoothstep(.35,.65,leg)),dT+nn_*.4,smoothstep(.4,.6,tail)),dH+nh*.6,hs);
  float wh=uWh<.01?0.:smoothstep(.022,-.022,dW-uWh*1.04);wh*=1.-cup*.8;if(uWh>.99)wh=1.;
  c=mix(c,WH,clamp(wh,0.,1.));
  ${n.ears==="flop"?"":"c=mix(c,PK*.95,cup*.8*smoothstep(.45,.7,h.y)*smoothstep(1.75,1.3,h.y));c*=1.-.62*cup*smoothstep(1.25,.6,h.y);"}
  bare=0.;vec3 NC=${m(n.nose)};
  ${l?"float nd=length((h-NC-vec3(0.,.0,-.02))/vec3(.165,.120,.13));float no=smoothstep(1.10,.95,nd);c=mix(c,uNose,no);bare=no;c=mix(c,uNose*.18,.9*no*smoothstep(.045,.020,length(vec2(X-.080,(h.y-NC.y+.030)*1.3))));c=mix(c,uNose*.3,no*smoothstep(.014,.004,X)*step(h.y,NC.y+.02)*.7);":"float nd=length((h-NC)/vec3(.165*clamp(1.+(h.y+.375)*7.,.30,1.12),.095,.13));c=mix(c,uSkin*1.08,.35*smoothstep(.20,.10,X)*smoothstep(-.10,-.24,h.y)*smoothstep(-.52,-.40,h.y)*step(.8,h.z)*step(-.40,h.y+.6*max(0.,X-.1)));float no=smoothstep(1.12,.92,nd);c=mix(c,uNose,no);bare=no;c=mix(c,uNose*.12,.85*no*smoothstep(.045,.020,length(vec2(X-.095,(h.y+.425)*1.5))));"}
  vec2 eo=vec2(X,h.y)-vec2(${n.open[0].toFixed(3)},${n.open[1].toFixed(3)});eo=mat2(${Math.cos(n.open[4]).toFixed(4)},${(-Math.sin(n.open[4])).toFixed(4)},${Math.sin(n.open[4]).toFixed(4)},${Math.cos(n.open[4]).toFixed(4)})*eo;eo.y+=.16*eo.x;eo.y*=eo.y>0.?1.26:1.;
  float ey=h.z>.25?length(eo/vec2(${n.open[2].toFixed(3)},${n.open[3].toFixed(3)})):9.;float er=smoothstep(1.22,1.10,ey);c=mix(c,${Lh("#1a0d09")},er);bare=max(bare,er*.7);
  c=mix(c,PL,.5*uUnder*smoothstep(1.8,1.2,ey)*smoothstep(.30,.05,h.y)*(1.-er)*(1.-wh));
  ${l?`vec3 q=vec3(X,h.y,h.z);float ml=min(min(sg(q,${m(T[0])},${m(T[1])}),sg(q,${m(T[1])},${m(T[2])})),sg(q,${m(T[2])},${m(T[3])}));ml=min(ml,sg(q,vec3(0.,-.24,${(T[0][2]+.02).toFixed(3)}),${m(T[0])}));c=mix(c,${Lh("#2a1512")},smoothstep(.040,.016,ml)*.85*(1.-no));`:`float ml=smoothstep(.022,.006,abs(h.x))*step(h.y,-.48)*step(-.66,h.y)*step(.8,h.z);ml=max(ml,smoothstep(.028,.008,abs(h.y+mix(.635,.700,smoothstep(0.,.13,X))-.035*smoothstep(.13,.32,X))*1.)*smoothstep(.27,.18,X)*step(.6,h.z));c=mix(c,${Lh("#5a2c22")},ml*.75*(1.-no));`}
  return vec4(c,clamp(max(wh,un*uUnder*.7),0.,1.));}`,M=new mn({roughness:.75});M.onBeforeCompile=x=>{_(x,!1),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+b).replace("#include <color_fragment>","float bare;vec4 ct=coat(vRest,vMask,bare);diffuseColor.rgb=ct.rgb*mix(.55,1.,bare);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.95,.38,smoothstep(.75,.95,bare));")};let P=new mn({roughness:.62,side:Qt,alphaToCoverage:!1});P.onBeforeCompile=x=>{_(x,!0),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+b).replace("#include <color_fragment>",`
   if(vL<.0004)discard;float bare;vec4 ct=coat(vRest,vMask,bare);if(bare>.6)discard;
   vec3 an=abs(vRN);vec2 q=an.y>an.x&&an.y>an.z?vRest.xz:(an.x>an.z?vRest.zy:vRest.xy);
   vec2 g=q*${(1/62e-5).toFixed(1)};vec2 id=floor(g);float rr=h21(id),r2=h21(id+71.3);vec2 ctr=vec2(.5)+(vec2(rr,r2)-.5)*.5;float dd=length(fract(g)-ctr);
   float len=.45+.55*h21(id+13.7);len*=.72+.28*vn(vRest*420.);float hh=vH/len;if(hh>1.)discard;
   if(dd>.62*pow(1.-hh,.55)+.02)discard;
   vec3 col=ct.rgb*(.80+.42*r2);col*=mix(mix(.42,.66,ct.a),.92,pow(vH,.8));
   diffuseColor.rgb=col;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
   normal=normalize(normal+(vec3(h21(id+3.1),h21(id+5.7),h21(id+9.2))-.5)*.25);`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+Ih)},[M,P].forEach((x,v)=>x.customProgramCacheKey=()=>i+v);let R=n.bones.map(x=>{let v=new pr;return v.name=x.name,v});n.bones.forEach((x,v)=>{let L=x.parent<0?[0,0,0]:n.bones[x.parent].p;R[v].position.set(x.p[0]-L[0],x.p[1]-L[1],x.p[2]-L[2]),x.parent>=0&&R[x.parent].add(R[v])});let w=new On,I=()=>new jr(R),S=new ps(o(new Lt),M);S.add(R[0]),w.add(S),S.updateMatrixWorld(!0);let y=I();S.bind(y),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1;let D=new yr({depthPacking:El});D.onBeforeCompile=x=>_(x,!1),D.customProgramCacheKey=()=>i+"d",S.customDepthMaterial=D;let O=t.shells||14,W=o(new ys);W.instanceCount=O,W.setAttribute("shell",new zn(new Float32Array(O).map((x,v)=>(v+1)/O),1));let q=new ps(W,P);q.bind(y,S.bindMatrix),q.receiveShadow=!0,q.frustumCulled=!1,w.add(q);let E=null;if(t.hairs!==0){let x=E=new ps(_f(r,n,t.hairs||14e4),vf(g,b,i));x.bind(y,S.bindMatrix),x.receiveShadow=!0,x.frustumCulled=!1,w.add(x)}let C=Object.fromEntries(R.map(x=>[x.name,x])),F=C.head,N=()=>{let x={a:f(),b:f()},v=new vr({roughness:.12,clearcoat:1,clearcoatRoughness:.03});return v.onBeforeCompile=L=>{L.uniforms.uIa=x.a,L.uniforms.uIb=x.b,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE,vEx,vEy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);vEx=normalMatrix*vec3(1.,0.,0.);vEy=normalMatrix*vec3(0.,1.,0.);`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE,vEx,vEy;uniform vec3 uIa,uIb;float eyeHL=0.;`+yf).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.85,.87,.9)*eyeHL;
#include <opaque_fragment>`).replace("#include <color_fragment>",`vec3 vd=normalize(vViewPosition);vec3 Ex=normalize(vEx),Ey=normalize(vEy);vec2 par=vec2(dot(vd,Ex),dot(vd,Ey));vec2 e2=vE.xy-par*.17*(1.-dot(vE.xy,vE.xy));
   float r=length(e2),a=atan(e2.y,e2.x);float f=vn(vec3(cos(a)*26.,sin(a)*26.,r*3.)),f2=vn(vec3(cos(a)*9.,sin(a)*9.,r*9.+4.));
   vec3 ir=mix(uIa,uIa*.55,smoothstep(.45,.86,r));ir=mix(ir,uIb,smoothstep(.60,.36,r)*.6);ir*=.52+.62*f+.30*f2;
   float pr=length(e2*${l?"vec2(.86,.86)":"vec2(1.30,.94)"});ir*=1.-.45*smoothstep(.56,.40,pr);float pu=smoothstep(.425,.395,pr);
   diffuseColor.rgb=mix(ir,vec3(.0015),pu);diffuseColor.rgb*=1.-.90*smoothstep(.74,.90,r);diffuseColor.rgb*=mix(.25,1.,smoothstep(.52,.10,vE.y))*mix(.65,1.,smoothstep(-.62,-.35,vE.y));vec3 rv=reflect(-vd,normalize(vNormal));float hl=smoothstep(.115,.085,length((normalize(rv).xy-vec2(-.42,.62))*vec2(1.,.85)))+.35*smoothstep(.09,.05,length(normalize(rv).xy-vec2(.45,-.40)));eyeHL=hl;`)},v.userData.u=x,v.customProgramCacheKey=()=>i+"eye",v},H=[],K=new mn({color:"#8a5527",roughness:.8});for(let x of[1,-1]){let v=new gt(new xr(n.eyer*d,40,30),N());v.position.set(x*n.eye[0]*d,n.eye[1]*d,n.eye[2]*d),v.rotation.set(-n.aim[1]*.8,x*n.aim[0]*.85,0),F.add(v),H.push(v);let L=!1,k=(pe,ne)=>new xr(n.eyer*d*1.02,36,14,0,Math.PI*2,pe,ne),Y=new gt(k(0,.9),K);Y.visible=L,Y.rotation.set(.22,0,x*.22),Y.position.copy(v.position),F.add(Y);let X=new gt(k(Math.PI-.84,.84),K);X.visible=L,X.rotation.set(-.16,0,x*.26),X.position.copy(v.position),F.add(X),v.userData={up:Y,lo:X}}let ie=new vr({color:"#1c0f0a",roughness:.5});for(let x of[1,-1]){let v=new gr(n.rim.map(k=>new z(x*k[0]*d,k[1]*d,k[2]*d)),!0),L=new _r(v,96,.008*d,8,!0);F.add(new gt(L,ie))}let Se=new mn({color:"#fffaf0",roughness:.4,emissive:"#6b655c"}),Re=4,He=()=>(Re=Re*16807%2147483647)/2147483647;if(!l)for(let x of[1,-1])for(let v=0;v<9;v++){let L=Math.floor(v/4),k=v%4/3,Y=new z(x*(.24+.07*k),-.5-.075*L,1.06-.14*k),X=1.25+.55*He(),pe=.2-.26*L+.12*(He()-.5),ne=Y.clone().add(new z(x*.55*X,pe*.5+.05,.1-.25*k)),fe=Y.clone().add(new z(x*X,pe-.18,-.05-.5*k)),ge=new gs(Y,ne,fe),ee=new _r(ge,20,.0062,5),re=ee.attributes.position,ve=new z;for(let oe=0;oe<=20;oe++){ge.getPointAt(oe/20,ve);for(let ye=0;ye<=5;ye++){let B=oe*6+ye,le=1-.88*oe/20;re.setXYZ(B,ve.x+(re.getX(B)-ve.x)*le,ve.y+(re.getY(B)-ve.y)*le,ve.z+(re.getZ(B)-ve.z)*le)}}let me=new gt(ee,Se);me.scale.setScalar(d),F.add(me)}let Ae=Math.PI/180,Z=new $t,te=new $t,ce=new pn,Oe=[0,0,0],se=n.bones[0].p,_e={},Ne=null;E&&(Ne=E.geometry.userData.morph);let U=(x,v)=>{if(_e[x]!==v){_e[x]=v;for(let L of u)L.setAttribute("m"+x,c[v][0]),L.setAttribute("n"+x,c[v][1]);Ne?.(x,v)}},qe=(x,v)=>{let L=x[v]||Oe;return ce.set(L[0]*Ae,L[1]*Ae,L[2]*Ae,"XYZ")},Ge=(x,v)=>x;U("A","stand"),U("B","stand");let ke=(x,v,L)=>{if(typeof x=="string")return L.setFromEuler(qe(n.poses[x],v));let k=n.walk.length,Y=(x.walk%1+1)%1*k,X=Math.floor(Y)%k;return L.setFromEuler(qe(n.walk[X],v)),L.slerp(Ce.setFromEuler(qe(n.walk[(X+1)%k],v)),Y-Math.floor(Y))},Ce=new $t,st=x=>{if(typeof x=="string")return n.poses[x].move||Oe;let v=n.walk.length,L=(x.walk%1+1)%1*v,k=Math.floor(L)%v,Y=L-Math.floor(L),X=n.walk[k].move,pe=n.walk[(k+1)%v].move;return X.map((ne,fe)=>ne+(pe[fe]-ne)*Y)},Te=(x,v,L,k={},Y=0)=>{let X=typeof x=="string"?x:"stand",pe=typeof v=="string"?v:"stand";U("A",X),U("B",pe),g.uA.value=1-L,g.uB.value=L;for(let{name:ee}of n.bones){ke(x,ee,Z),L>0&&Z.slerp(ke(v,ee,te),L);let re=k[ee];re&&Z.multiply(te.setFromEuler(ce.set(re[0]*Ae,re[1]*Ae,re[2]*Ae,"XYZ"))),C[ee].quaternion.copy(Z)}let ne=st(x),fe=st(v),ge=k.move||Oe;C.root.position.set(...se.map((ee,re)=>ee+ne[re]*(1-L)+fe[re]*L+ge[re]));for(let ee of H){let{up:re,lo:ve}=ee.userData,me=Math.min(1,Y);re.visible=ve.visible=me>.02,re.rotation.x=-.55+me*1.27,ve.rotation.x=.25-me*.41;let oe=1+0*me;ee.scale.setScalar(oe)}},Ye=(x,v={},L=0)=>Te(x,x,0,v,L);Ye("stand");let rt=(x,v)=>x.value.set(v);return{dress:x=>{rt(g.uBase,x.base),rt(g.uMark,x.mark),rt(g.uPale,x.pale),rt(g.uWhite,x.white||"#efe9e2"),rt(g.uNose,x.nose),rt(g.uSkin,x.skin||"#c79a82"),g.uPat.value.set(x.pattern,x.strength??1),g.uWh.value=x.wh,g.uUnder.value=x.under;let v=x.seed||0;g.uSeed.value.set(v*7.13%11,v*3.71%13,v*5.37%17),g.uLen.value=x.fur??1,g.uChub.value=x.chub??0,H.forEach((L,k)=>{let Y=L.material.userData.u,X=k&&x.eye2?x.eye2:x.eye;Y.a.value.set(X),Y.b.value.set(x.eyeIn||X)}),K.color.set(x.wh>.8?x.white||"#efe9e2":x.pattern===3||x.pattern===4?x.mark:x.base).multiplyScalar(.8)},scale:n.scale,setPx:x=>{g.uPx.value=x},group:w,pose:Ye,mix:Te,bones:C,eyes:H,meta:n,hair:E,fur:q}}var Dh=Math.PI/180,Ds=.08,_n=(i,e,t)=>Math.min(t,Math.max(e,i)),Ls=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xi={cat:{R:.13,up:.95,reach:1.05,v:.36,scale:1,stride:.215},shiba:{R:.17,up:.6,reach:.95,v:.52,scale:1.62,stride:.215},corgi:{R:.17,up:.5,reach:.9,v:.42,scale:1.55,stride:.155},spaniel:{R:.17,up:.6,reach:.95,v:.52,scale:1.6,stride:.215}};function Y_(i,e){let t=vt[i.shape],n=Xi[e],s=e!=="cat",r=Math.round(t.W/Ds),o=Math.round(t.D/Ds),a=new Uint8Array(r*o),h=w=>-t.W/2+(w+.5)*Ds,c=w=>-t.D/2+(w+.5)*Ds,u=[];for(let w of i.items){let I=ze[w.k];if(!(I.kind!=="floor"&&!(I.kind==="top"&&!w.on)||I.toy))if(I.solid)for(let[S,y,D,O]of I.solid)u.push({i:w,r:[S,y,D,O]});else u.push(I.round?{i:w,c:I.w/2}:{i:w,r:[-I.w/2,-I.d/2,I.w/2,I.d/2]})}let d=(w,I)=>{let S=9;for(let y of u){let[D,O]=Ps(y.i,w,I);if(y.c)S=Math.min(S,Math.hypot(D,O)-y.c);else{let W=Math.max(y.r[0]-D,0,D-y.r[2]),q=Math.max(y.r[1]-O,0,O-y.r[3]);S=Math.min(S,Math.hypot(W,q))}}return S};for(let w=0;w<o;w++)for(let I=0;I<r;I++){let S=h(I),y=c(w),D=Math.min(S+t.W/2,t.W/2-S,y+t.D/2,t.D/2-y);a[w*r+I]=D>n.R*.85&&d(S,y)>n.R*.8?1:0}let p=new Int16Array(r*o).fill(-1),f=-1,g=0,_=0;for(let w=0;w<a.length;w++)if(a[w]&&p[w]<0){let I=[w];p[w]=_;let S=0;for(;I.length;){let y=I.pop();S++;let D=y%r,O=y/r|0;for(let[W,q]of[[1,0],[-1,0],[0,1],[0,-1]]){let E=D+W,C=O+q,F=C*r+E;E>=0&&C>=0&&E<r&&C<o&&a[F]&&p[F]<0&&(p[F]=_,I.push(F))}}S>g&&(g=S,f=_),_++}for(let w=0;w<a.length;w++)p[w]!==f&&(a[w]=0);let m=(w,I)=>_n(Math.floor((I+t.D/2)/Ds),0,o-1)*r+_n(Math.floor((w+t.W/2)/Ds),0,r-1),l=w=>[h(w%r),c(w/r|0)],T=(w,I,S=9)=>{let y=-1,D=S;for(let O=0;O<a.length;O++)if(a[O]){let[W,q]=l(O),E=Math.hypot(W-w,q-I);E<D&&(D=E,y=O)}return y},b={S:t,B:n,dog:s,nx:r,nz:o,free:a,cell:m,at:l,nearest:T,gap:d,size:g,spots:[]};if(!g)return b;let M=(w,I,S)=>i.items.some(y=>y.on===w.id&&(()=>{let[D,O]=Ps(w,y.x,y.z);return Math.hypot(D-I,O-S)<Math.max(ze[y.k].w,ze[y.k].d)/2+n.R*1.1})());for(let w of i.items){let I=ze[w.k];if(I.feed){let[y,D]=ri(w,-.105,.3),O=T(y,D,.35);O>=0&&b.spots.push({id:w.id+"f",item:w.id,kind:"feed",x:l(O)[0],z:l(O)[1],y:0,level:0,face:ri(w,-.105,0)});continue}if(I.kind==="rug"){for(let[y,[D,O]]of I.rest.entries()){let[W,q]=ri(w,D,O),E=T(W,q,.3);E>=0&&b.spots.push({id:w.id+"r"+y,item:w.id,kind:"floor",x:l(E)[0],z:l(E)[1],y:.012,level:0,w:1.3})}continue}if(!I.rest)continue;let S=(I.levels||I.rest.map(([y,D])=>[y,D,I.mount])).map(([y,D,O],W)=>({u:y,v:D,h:O,k:W}));for(let{u:y,v:D,h:O,k:W}of S){let q=I.levels?"perch":I.rest[W][2],E=(I.kind==="wall"?w.y:w.y||0)+O;if(s&&(q==="perch"||q==="hard")||s&&E>n.up||I.shelf&&t.H-E<.4||M(w,y,D))continue;let[C,F]=ri(w,y,D);b.spots.push({id:w.id+"s"+W,item:w.id,kind:q,x:C,z:F,y:E,level:1,hw:I.w/2,hd:I.d/2,low:E<.14,w:W==="petbed"?3:1,bed:w.k==="petbed"})}}b.sun=w=>{if(w[1]<.05)return null;for(let I of t.win){let S;if(I.side==="left")S=[-t.W/2,I.y+I.h*.45,I.c];else{if(I.side==="back")continue;{let q=Math.hypot(t.run,t.H-t.knee),E=I.y+I.h/2;S=[-t.W/2+t.run/q*E,t.knee+(t.H-t.knee)/q*E,I.c]}}let y=S[1]/w[1],D=S[0]-w[0]*y,O=S[2]-w[2]*y;if(Math.abs(D)>t.W/2-.1||Math.abs(O)>t.D/2-.1)continue;let W=T(D,O,.45);if(W>=0)return{id:"sun",kind:"sun",x:l(W)[0],z:l(W)[1],y:0,level:0}}return null};let P=(w,I,S)=>{let y=i.items.find(N=>N.id===w.item),[D,O]=Ps(y,I,S),[W,q]=Ps(y,w.x,w.z),E=Math.max(.02,w.hw-.13),C=Math.max(.02,w.hd-.13),F=[_n(D,-E,E),_n(O,-C,C)];return w.hw<.36&&w.hd<.36||w.kind==="perch"?[w.x,w.z]:ri(y,F[0],F[1])};b.edge=P;for(let w of b.spots)if(w.level){if(w.y>n.up)continue;let I=-1,S=n.reach;for(let y=0;y<a.length;y++)if(a[y]){let[D,O]=l(y),W=P(w,D,O),q=Math.hypot(W[0]-D,W[1]-O)+.12*Math.hypot(W[0]-w.x,W[1]-w.z);q<S&&q>(w.low?0:.2)&&(S=q,I=y)}I>=0&&(w.floor=I)}b.hop=(w,I)=>{if(!w.level||!I.level||w===I)return!1;let S=P(w,I.x,I.z),y=P(I,S[0],S[1]);return Math.abs(w.y-I.y)<=n.up&&Math.hypot(S[0]-y[0],S[1]-y[1])<=n.reach};let R=new Set(b.spots.filter(w=>!w.level||w.floor!==void 0).map(w=>w.id));for(let w=0;w<6;w++)for(let I of b.spots)!R.has(I.id)&&b.spots.some(S=>R.has(S.id)&&b.hop(S,I))&&R.add(I.id);return b.spots=b.spots.filter(w=>R.has(w.id)),b}function $_(i,e,t){let{free:n,nx:s,at:r}=i;if(e===t)return[r(t)];let o=new Float32Array(n.length).fill(1e9),a=new Int32Array(n.length).fill(-1),h=[e],c=new Float32Array(n.length).fill(1e9),u=m=>Math.hypot(m%s-t%s,(m/s|0)-(t/s|0));o[e]=0,c[e]=u(e);let d=new Uint8Array(n.length);for(d[e]=1;h.length;){let m=0;for(let M=1;M<h.length;M++)c[h[M]]<c[h[m]]&&(m=M);let l=h[m];if(h[m]=h[h.length-1],h.pop(),d[l]=0,l===t)break;let T=l%s,b=l/s|0;for(let M=-1;M<=1;M++)for(let P=-1;P<=1;P++){if(!P&&!M)continue;let R=T+P,w=b+M,I=w*s+R;if(R<0||w<0||R>=s||w>=i.nz||!n[I]||P&&M&&(!n[b*s+R]||!n[w*s+T]))continue;let S=o[l]+(P&&M?1.414:1);S<o[I]-1e-4&&(o[I]=S,c[I]=S+u(I),a[I]=l,d[I]||(d[I]=1,h.push(I)))}}if(a[t]<0)return null;let p=[];for(let m=t;m>=0;m=a[m])p.unshift(m);let f=(m,l)=>{let[T,b]=r(m),[M,P]=r(l),R=Math.hypot(M-T,P-b),w=Math.ceil(R/(Ds*.4));for(let I=0;I<=w;I++)if(!n[i.cell(T+(M-T)*I/w,b+(P-b)*I/w)])return!1;return!0},g=[p[0]],_=0;for(;_<p.length-1;){let m=p.length-1;for(;m>_+1&&!f(p[_],p[m]);)m--;g.push(p[m]),_=m}return g.slice(1).map(r)}var bf={soft:[["curl",18,36,1.6],["loaf",12,24,1.3],["sit",6,11,.6]],petbed:[["curl",22,42,2.4],["loaf",12,20,1]],perch:[["loaf",14,26,1.6],["sit",9,16,1],["curl",18,32,.8]],hard:[["sit",7,13,1.2],["loaf",9,16,.8]],floor:[["sit",5,10,1],["loaf",8,15,.8],["stretch",2.3,3,.6]],sun:[["loaf",12,24,1.5],["curl",14,26,1]],feed:[["eat",6,10,1]],ball:[["play",1.2,1.8,1]]},Sf={soft:1.5,petbed:3.2,perch:2.6,hard:.7,floor:.9,sun:2.4,feed:1.1,ball:1.7};function wf({room:i,kind:e="cat",seed:t=7,calm:n=!1,sunDir:s=[-.7,.6,.2]}){let r=t>>>0,o=()=>{r=r+1831565813|0;let E=Math.imul(r^r>>>15,1|r);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},a=(E,C)=>E+(C-E)*o(),h=(E,C)=>{let F=0;for(let H of E)F+=C(H);let N=o()*F;for(let H of E)if(N-=C(H),N<=0)return H;return E[E.length-1]},c,u=i,d,p,f=0,g=0,_=[],m=E=>_.push(E),l={x:0,z:0,y:0,ry:.6,a:"sit",b:"sit",t:1,dur:1,walk:0,phase:0,mode:"rest",pose:"sit",left:3,spot:null,legs:[],jump:null,look:[0,0],shut:0,pitch:0,call:0,joy:0,purr:0,blinkAt:2,recent:[],awake:1,out:!1},T=new Map,b=(E,C)=>{if(l.b===E&&l.t>=1){l.a=E;return}l.a=l.t>.5?l.b:l.a,l.b=E,l.t=0,l.dur=C},M=E=>E==="sun"?c.sun(s):c.spots.find(C=>C.id===E);function P(E=u,C=e){u=E;let F=C!==e;e=C,c=Y_(u,e),d=Xi[e],p=e!=="cat";for(let H of u.items)ze[H.k].toy&&(T.has(H.id)||T.set(H.id,{x:H.x,z:H.z,vx:0,vz:0,roll:0,ax:0}));for(let H of T.keys())u.items.some(K=>K.id===H&&ze[K.k].toy)||T.delete(H);if(l.out=!c.size,l.out)return;if(l.spot?.level){let H=c.spots.find(K=>K.id===l.spot.id);if(H&&!F&&(l.mode==="rest"||l.mode==="pose")){let K=Math.hypot(H.x-l.x,H.z-l.z)>.02||Math.abs(H.y-l.y)>.02;l.spot=H,K&&(l.x=H.x,l.z=H.z,l.y=H.y);return}}let N=c.cell(l.x,l.z);if(l.y>.05||!c.free[N]||l.mode==="jump"){let H=c.nearest(l.x,l.z);[l.x,l.z]=c.at(H),l.y=0,l.pitch=0,l.jump=null,l.spot=null,b("stand",.3)}l.legs=[],l.goal=null,(l.mode!=="rest"||l.y>.05||!l.spot)&&(l.mode="rest",l.spot=null,l.b!=="sit"&&l.b!=="loaf"&&l.b!=="curl"&&(l.pose="sit",b("sit",.6)),l.left=a(1.5,3))}function R(E){let C=[],F=l.spot?.level?l.spot:null,N=l.x,H=l.z,K=se=>{let _e=c.at(se.floor),Ne=c.edge(se,..._e);if(se.low)return[{t:"step",x:_e[0],z:_e[1],y:0,end:"floor"}];let U=[];return Math.hypot(Ne[0]-se.x,Ne[1]-se.z)>.12&&U.push({t:"step",x:Ne[0],z:Ne[1],y:se.y}),U.push({t:"jump",x:_e[0],z:_e[1],y:0}),U},ie=(se,_e)=>{let Ne=c.edge(se,..._e);if(se.low)return[{t:"step",x:se.x,z:se.z,y:se.y,spot:se}];let U=[{t:"jump",x:Ne[0],z:Ne[1],y:se.y,spot:se}];return Math.hypot(Ne[0]-se.x,Ne[1]-se.z)>.1&&U.push({t:"step",x:se.x,z:se.z,y:se.y,spot:se}),U},Se=["floor",...c.spots.filter(se=>se.level)],Re=F||"floor",He=E.level?E:"floor",Ae=new Map([[Re,null]]),Z=[Re],te=(se,_e)=>se==="floor"?_e.floor!==void 0:_e==="floor"?se.floor!==void 0:c.hop(se,_e);for(;Z.length&&!Ae.has(He);){let se=Z.shift();for(let _e of Se)!Ae.has(_e)&&_e!==se&&te(se,_e)&&(Ae.set(_e,se),Z.push(_e))}if(!Ae.has(He))return null;let ce=[];for(let se=He;se!==null;se=Ae.get(se))ce.unshift(se);let Oe=(se,_e)=>{let Ne=c.free[c.cell(N,H)]?c.cell(N,H):c.nearest(N,H),U=c.nearest(se,_e),qe=$_(c,Ne,U);if(!qe)return!1;for(let[Ge,ke]of qe)C.push({t:"walk",x:Ge,z:ke,y:0});return qe.length&&([N,H]=qe[qe.length-1]),!0};for(let se=1;se<ce.length;se++){let _e=ce[se-1],Ne=ce[se];if(Ne==="floor"){let U=K(_e);C.push(...U),[N,H]=c.at(_e.floor)}else if(_e==="floor"){let U=c.at(Ne.floor);if(!Oe(...U))return null;C.push(...ie(Ne,U)),N=Ne.x,H=Ne.z}else{let U=c.edge(_e,Ne.x,Ne.z),qe=c.edge(Ne,...U);Math.hypot(U[0]-_e.x,U[1]-_e.z)>.12&&C.push({t:"step",x:U[0],z:U[1],y:_e.y}),C.push({t:"jump",x:qe[0],z:qe[1],y:Ne.y,spot:Ne}),Math.hypot(qe[0]-Ne.x,qe[1]-Ne.z)>.1&&C.push({t:"step",x:Ne.x,z:Ne.z,y:Ne.y,spot:Ne}),N=Ne.x,H=Ne.z}}return!E.level&&!Oe(E.x,E.z)?null:C}function w(E,C){if(l.mode==="jump"||l.mode==="gather")return l.next=[E,C],!0;let F=R(E);return F?(l.legs=F,l.goal=E,l.habit=C||null,F.length?(l.mode==="rest"||l.mode==="pose"?(l.mode="rise",b("stand",l.b==="curl"?1.3:.75)):l.mode!=="rise"&&l.mode!=="land"&&(l.mode="walk"),!0):(I(),!0)):!1}function I(){let E=l.goal;l.spot=E,l.recent=[E.id,...l.recent].slice(0,4);let C=(bf[E.bed?"petbed":E.kind]||bf.floor).filter(N=>!(p&&N[0]==="groom")),F=l.habit||h(g>.5&&E.kind!=="feed"?C.map(N=>N[0]==="curl"?[...N.slice(0,3),N[3]*2]:N):C,N=>N[3]);!p&&!l.habit&&E.kind==="floor"&&o()<.3&&(F=["groom",6,10,1]),l.do=F,l.habit=null,l.pose=F[0],l.mode="turn",l.want=E.face?Math.atan2(E.face[0]-l.x,E.face[1]-l.z):E.kind==="ball"?Math.atan2(E.bx-l.x,E.bz-l.z):o()<.6?Ls(.72+a(-.7,.7)):l.ry}function S(){let E=[...c.spots],C=c.sun(s);C&&g<.4&&E.push(C);for(let[F,N]of T){let H=c.nearest(N.x,N.z,.6);if(H>=0){let[K,ie]=c.at(H);E.push({id:"b"+F,kind:"ball",ball:F,x:K,z:ie,y:0,level:0,bx:N.x,bz:N.z})}}for(let F=0;F<2;F++){let N,H=0;do N=Math.floor(o()*c.free.length);while(!c.free[N]&&H++<400);if(c.free[N]){let[K,ie]=c.at(N);E.push({id:"any"+F,kind:"floor",x:K,z:ie,y:0,level:0})}}for(let F=0;F<8&&E.length;F++){let N=h(E,H=>(H.bed?Sf.petbed:Sf[H.kind])*(H.w||1)*(p&&H.kind==="ball"?1.8:1)*(g>.5&&(H.kind==="ball"||H.kind==="floor")?.5:1)*(l.recent.includes(H.id)?.1:1));if(w(N))return;E.splice(E.indexOf(N),1)}l.left=4}let y=(E,C)=>{let F=_n(E,-2.6*C,2.6*C);Math.abs(E)>.05?(l.ry=Ls(l.ry+F),l.walk=Math.min(1,l.walk+C*4),l.phase+=Math.abs(F)*.075/d.stride):(l.ry=Ls(l.ry+E*Math.min(1,C*6)),l.walk=Math.max(0,l.walk-C*5))};function D(E){l.t=Math.min(1,l.t+E/l.dur);let C=l.legs[0];if(l.mode==="rise")l.t>=1&&(l.mode="walk");else if(l.mode==="walk"){if(!C){l.mode="stop";return}let F=C.x-l.x,N=C.z-l.z,H=Math.hypot(F,N),K=Ls(Math.atan2(F,N)-l.ry);if(C.t==="jump"){y(H<.05?0:K,E),(H<.05||Math.abs(K)<.06)&&l.walk<.05&&(l.mode="gather",b("crouch",C.y>l.y?.5:.36),l.hold=C.y-l.y>.3?.3:.1);return}let ie=l.legs[1],Se=!ie||ie.t==="jump",Re=d.v*(l.fast?1.7:1)*_n(1.15-Math.abs(K)*1.4,0,1)*(Se?_n(H/.14,.3,1):1),He=_n(K,-3*E,3*E);H>.02&&(l.ry=Ls(l.ry+He));let Ae=Math.min(H,Re*E),Z=H<.12;H>1e-5&&(l.x+=Z?F/H*Ae:Math.sin(l.ry)*Ae,l.z+=Z?N/H*Ae:Math.cos(l.ry)*Ae),l.y+=(C.y-l.y)*(1-Math.exp(-E*(H<.32||C.y===0?9:1))),l.walk=Math.min(1,l.walk+E*4),l.phase+=(Ae+Math.abs(He)*.05*d.scale)/(d.stride*d.scale),H<(Se?.015:.09)&&(C.spot?l.spot=C.spot:C.y===0&&(l.spot=null),l.legs.shift(),l.legs.length||(l.mode="stop"))}else if(l.mode==="stop")l.walk=Math.max(0,l.walk-E*4),l.walk<=0&&(l.fast=!1,I());else if(l.mode==="turn"){let F=Ls(l.want-l.ry);if(l.b!=="stand"&&Math.abs(F)>.05&&b("stand",.6),l.b==="stand"&&l.t<1)return;y(F,E),Math.abs(F)<.05&&l.walk<=.02&&(l.mode="pose",b(l.pose==="eat"||l.pose==="play"?"crouch":l.pose,{curl:1.8,loaf:1.2,sit:.8,groom:1.1,stretch:.8}[l.pose]||.7),l.left=a(l.do[1],l.do[2])*(n?1.6:1))}else if(l.mode==="pose")l.t>=1&&(l.mode="rest");else if(l.mode==="rest"){if(l.left-=E,l.left<=0)if(l.pose==="play"&&l.goal?.ball){let F=T.get(l.goal.ball);if(l.pose="sit",F&&Math.hypot(F.x-l.x,F.z-l.z)<.9){let N=Math.atan2(F.x-l.x,F.z-l.z)+a(-.5,.5);O(F,N,1.5),m("tap")}l.pose="sit",b("sit",.7),l.left=a(1.2,3)}else l.pose==="curl"&&o()<.6?(l.pose="stretch",l.do=["stretch",2.3,3,1],l.want=l.ry,l.mode="turn"):S()}else if(l.mode==="gather"){if(l.t>=1&&(l.hold-=E),l.hold<=0){let F=Math.max(0,C.y-l.y),N=.3+.3*Math.sqrt(Math.max(F,Math.abs(C.y-l.y)*.55));l.jump={x0:l.x,y0:l.y,z0:l.z,x1:C.x,y1:C.y,z1:C.z,T:N,t:0,top:Math.max(l.y,C.y)+.07+.05*Math.hypot(C.x-l.x,C.z-l.z),spot:C.spot},l.mode="jump",m("jump"),b("leap",N*.45)}}else if(l.mode==="jump"){let F=l.jump;F.t=Math.min(1,F.t+E/F.T);let N=F.t;l.x=F.x0+(F.x1-F.x0)*N,l.z=F.z0+(F.z1-F.z0)*N;let H=F.top-F.y0,K=F.top-F.y1,ie=Math.sqrt(H)/(Math.sqrt(H)+Math.sqrt(K)),Se=N-ie;l.y=F.top-(Se<0?H*(Se/ie)**2:K*(Se/(1-ie))**2);let Re=Se<0?2*H*-Se/(ie*ie):-2*K*Se/(1-ie)**2;l.pitch=_n(-Math.atan2(Re,Math.hypot(F.x1-F.x0,F.z1-F.z0)*1.6)/Dh,-48,34)*Math.sin(Math.PI*N)**.5,N>.55&&l.b==="leap"&&b("crouch",F.T*.45),N>=1&&(l.legs.shift(),l.spot=F.spot||null,l.jump=null,l.pitch=0,l.y=F.y1,l.mode="land",m("land"),b("stand",.36))}else if(l.mode==="land"&&l.t>=1&&(l.mode=l.legs.length?"walk":"stop",l.next)){let[F,N]=l.next;l.next=null,l.mode="walk",w(F,N)||(l.mode="stop")}["walk","stop","turn"].includes(l.mode)||(l.walk=Math.max(0,l.walk-E*4))}function O(E,C,F){E.vx=Math.sin(C)*F,E.vz=Math.cos(C)*F}function W(E){for(let C of T.values()){let F=Math.hypot(C.vx,C.vz);if(F<.02){C.vx=C.vz=0;continue}let N=C.x+C.vx*E,H=C.z+C.vz*E,K=.06,ie=c.S;Math.abs(N)>ie.W/2-K||c.gap(N,C.z)<K?C.vx*=-.6:C.x=N,Math.abs(H)>ie.D/2-K||c.gap(C.x,H)<K?C.vz*=-.6:C.z=H,C.ax=Math.atan2(C.vx,C.vz),C.roll+=F*E/.055;let Se=Math.exp(-E*1.1);C.vx*=Se,C.vz*=Se}}function q(E){let C=l.mode==="rest"&&l.pose==="curl"&&l.call<=0;l.call=Math.max(0,l.call-E),l.joy=Math.max(0,l.joy-E*.35);let F=[0,0],N=(Re,He,Ae)=>{let Z=Re-l.x,te=Ae-l.z,ce=Ls(Math.atan2(Z,te)-l.ry);return[_n(ce/Dh,-60,60),_n(-Math.atan2(He-l.y-.27*d.scale,Math.hypot(Z,te))/Dh,-34,28)]};if(l.mode==="gather"){let Re=l.legs[0];F=N(Re.x,Re.y+.05,Re.z)}else if(l.call>0&&l.eye)F=N(...l.eye);else if(C||l.mode==="jump"||(l.pose==="groom"||l.pose==="eat")&&l.mode==="rest")F=[0,0];else if(l.pose==="play"&&l.goal?.ball&&T.get(l.goal.ball)){let Re=T.get(l.goal.ball);F=N(Re.x,.05,Re.z)}else if(l.mode==="rest"||l.mode==="pose"){if(f>(l.lookAt||0)){l.lookAt=f+a(1.8,5);let Re=[...T.values()].find(He=>Math.hypot(He.vx,He.vz)>.1);l.glance=Re?N(Re.x,.05,Re.z):o()<.35&&l.eye?N(...l.eye):o()<.75?[a(-45,45),a(-14,12)]:[0,0]}F=l.glance||[0,0]}else F=[0,2];let H=1-Math.exp(-E*(l.call>0?7:4));l.look[0]+=(F[0]-l.look[0])*H,l.look[1]+=(F[1]-l.look[1])*H,f>l.blinkAt&&(l.blinkAt=f+a(2.5,7),l.bl=f,l.slow=l.call>0);let K=(f-(l.bl??-9))/(l.slow?1.2:.26),ie=K>=0&&K<1?Math.sin(Math.PI*K):0,Se=C?1:l.pose==="loaf"&&l.mode==="rest"&&l.left<9&&l.call<=0?.55:0;l.lid=(l.lid||0)+(Se-(l.lid||0))*(1-Math.exp(-E*(l.call>0?6:1.6))),l.shut=Math.max(l.lid,ie),l.purr+=((l.joy>0?1:C?.3:0)-l.purr)*(1-Math.exp(-E*1.2))}if(P(i,e),!l.out){let E=c.nearest(.4,.6);[l.x,l.z]=c.at(E)}return{pet:l,balls:T,replan:P,get nav(){return c},get time(){return f},events:_,set night(E){g=E},set sun(E){s=E},step(E){if(l.out)return;E=Math.min(Math.max(+E||0,0),.5);let C=Math.max(1,Math.ceil(E/.034));for(let F=0;F<C;F++)f+=E/C,D(E/C),q(E/C),W(E/C)},stroke(E){l.eye=E,l.call=3.4,l.joy=1.6,l.blinkAt=f+.8,l.mode==="rest"&&(l.left=Math.max(l.left,3.6)),m("voice")},look(E){l.eye=E},send(E,C,F,N){if(l.out)return!1;let H=null,K=1e9;for(let ie of c.spots)if(N?ie.item===N:ie.level&&Math.hypot(ie.x-E,ie.z-F)<.3&&Math.abs(ie.y-C)<.25){let Se=Math.hypot(ie.x-E,ie.z-F)+Math.abs(ie.y-C);Se<K&&(K=Se,H=ie)}if(!H&&(!N||C<.05)){let ie=c.nearest(E,F,.8);if(ie<0)return!1;let[Se,Re]=c.at(ie);H={id:"tap",kind:"floor",x:Se,z:Re,y:0,level:0}}return H?w(H,H.kind==="floor"?["sit",5,9,1]:null):!1},throwBall(E){let C=T.get(E);if(!C||l.out)return;O(C,o()*6.283,2.2),m("tap");let F=C.x,N=C.z;for(let K=0;K<3;K+=.05){let ie=Math.exp(-1.1*K);F=C.x+C.vx*(1-ie)/1.1,N=C.z+C.vz*(1-ie)/1.1}let H=c.nearest(_n(F,-c.S.W/2,c.S.W/2),_n(N,-c.S.D/2,c.S.D/2));if(H>=0){let[K,ie]=c.at(H);l.fast=!0,w({id:"b"+E,kind:"ball",ball:E,x:K,z:ie,y:0,level:0,bx:F,bz:N})}},hold(E,C){l.legs=[],l.mode="rest",l.pose=E,l.a=l.b=E,l.t=1,l.walk=0,l.left=1e9,C!==void 0&&(l.ry=C)},place(E,C,F){let N=M(E);return N?(l.x=N.x,l.z=N.z,l.y=N.y,l.spot=N,this.hold(C,F),!0):!1}}}var Ef=[["Wet Nose","#4b4a50","\u6E7F\u9F3B\u5934"],["Oat Paw","#e9dcc3","\u71D5\u9EA6\u722A"],["Pistachio","#c5cf9c","\u5F00\u5FC3\u679C"],["Fern Nap","#7f9270","\u8568\u8349\u5348\u7761"],["Bottle Green","#3f5f52","\u9152\u74F6\u7EFF"],["Puddle","#a9c3cc","\u5C0F\u6C34\u6D3C"],["Rainy Tuesday","#6e8a9b","\u96E8\u5929\u661F\u671F\u4E8C"],["Ink Pot","#34435e","\u58A8\u6C34\u74F6"],["Peach Toe","#ecc0a4","\u6843\u5B50\u811A\u8DBE"],["Tongue Out","#e09a94","\u5410\u820C\u5934"],["Brick Nap","#c06a50","\u7EA2\u7816\u6253\u76F9"],["Plum Collar","#6d3040","\u674E\u5B50\u9879\u5708"],["Biscuit Tin","#d9a955","\u997C\u5E72\u76D2"],["Butter Pat","#f0dc9c","\u5C0F\u5757\u9EC4\u6CB9"],["Milk Bowl","#f4efe4","\u725B\u5976\u7897"],["Lilac Yawn","#c3b2cf","\u4E01\u9999\u54C8\u6B20"]],Ol=["#f1ece0","#d9cfb8","#e8a99a","#d0533b","#8a3345","#e2b657","#c5cf9c","#5f7f63","#2f5a4b","#9dbcc4","#34435e","#b9a5c9","#8a6a52","#23211f"],kl=["#d8b98c","#b98a57","#8c5a34","#5a3a28","#f0ebe0","#2e2a27"],xo=[["#cfae80","#b98a57","#94623a","#5b3d2b","#d9cdb8"],["#cfae80","#b98a57","#94623a","#5b3d2b","#d9cdb8"],["#3f5f52","#8a3345","#34435e","#c98a5a","#23211f"],["#d9cdb4","#c3b2cf","#9fae86","#a9c3cc","#7a6a62"],["#cdbf86","#bfae7a","#a89a62","#d8cd9e","#8f8a5c"]],Ct=(i,e,t,n,s={})=>({kind:i,base:e,mark:t,pale:n,white:"#f1ece4",nose:i==="cat"?"#c9776f":"#1d1614",eye:i==="cat"?"#b98d3a":"#3b2012",eye2:null,pattern:0,wh:0,under:.5,seed:1,fur:1,chub:.2,...s}),Xn={cat:[["Marmalade","\u6A58\u732B",Ct("cat","#c98a3c","#8a5320","#e0b880",{pattern:1,wh:.12,chub:.5})],["Tuxedo","\u5976\u725B\u732B",Ct("cat","#26221f","#171412","#3a3330",{wh:.4,eye:"#a9b04a",under:0})],["Calico","\u4E09\u82B1\u732B",Ct("cat","#d08a42","#211a17","#e0b880",{pattern:2,wh:.62,under:0,seed:3,eye:"#b3a03c"})],["Silver tabby","\u94F6\u864E\u6591",Ct("cat","#a7a39b","#3d3935","#d8d3c8",{pattern:1,wh:.28,eye:"#7f9a3c"})],["Siamese","\u66B9\u7F57\u732B",Ct("cat","#e9dcc6","#4a3226","#f3eadb",{pattern:3,eye:"#5f93c4",nose:"#5a3c34",under:.2,chub:0})],["Blue","\u84DD\u732B",Ct("cat","#71767e","#5b6068","#8a8f96",{under:.2,eye:"#c98a2c",nose:"#4d4f57",chub:.7,fur:1.15})],["Snow","\u767D\u732B",Ct("cat","#f1ece4","#e4dccd","#f7f3ec",{wh:1,eye:"#6fa3c9",eye2:"#c79a30",nose:"#e0a09a"})],["Leopard","\u8C79\u7EB9\u732B",Ct("cat","#c99a5c","#3f2616","#ecd9b8",{pattern:5,under:.8,eye:"#8fa03c",chub:0,fur:.85})],["Long-haired","\u957F\u6BDB\u732B",Ct("cat","#7a5c44","#2e211a","#c9ab84",{pattern:1,wh:.45,fur:1.75,seed:8,eye:"#8fa03c",chub:.4})]],shiba:[["Red","\u8D64\u67F4",Ct("shiba","#c67c36","#8a4a1e","#f0e4d0",{under:1})],["Black and tan","\u9ED1\u67F4",Ct("shiba","#c08a54","#241c19","#ecd6b4",{pattern:4,under:1})],["Cream","\u767D\u67F4",Ct("shiba","#ecdcc0","#d9bf96","#f7f1e6",{under:.8})],["Snow spitz","\u8428\u6469\u8036\u8272",Ct("shiba","#f4efe6","#e9e0d0","#faf7f0",{wh:1,fur:1.8,chub:.5})]],corgi:[["Red and white","\u9EC4\u767D\u67EF\u57FA",Ct("corgi","#c98442","#8a4a1e","#f0e2cb",{wh:.45,under:.5,chub:.5})],["Tricolour","\u4E09\u8272\u67EF\u57FA",Ct("corgi","#c08048","#231b18","#ecd9bd",{pattern:4,wh:.42,under:.4,chub:.5})],["Fawn","\u6D45\u9EC4\u67EF\u57FA",Ct("corgi","#dcb37c","#b98a52","#f4e8d2",{wh:.36,under:.7,chub:.8})]],spaniel:[["Chestnut","\u6817\u8272\u5782\u8033\u72AC",Ct("spaniel","#8f4c24","#5a2c14","#d9b48c",{wh:.55,under:.15,seed:2})],["Golden","\u91D1\u8272",Ct("spaniel","#d3a15c","#a8742f","#ecd3a4",{under:.6,fur:1.35,chub:.3})],["Tricolour","\u4E09\u8272\u6BD4\u683C",Ct("spaniel","#b8713a","#211916","#e6cba4",{pattern:4,wh:.45,under:.3})],["Chocolate","\u5DE7\u514B\u529B\u8272",Ct("spaniel","#4f3022","#38211a","#7a5440",{under:.25,nose:"#4a2c22",eye:"#7a5526"})],["Dotty","\u6591\u70B9\u72D7",Ct("spaniel","#f1ebe0","#26201d","#f7f3ec",{pattern:5,under:0,fur:.75,chub:0})]]},zl=[{label:["Green bedroom","\u7EFF\u8272\u5367\u5BA4"],shape:"square",wall:"#c5cf9c",paper:0,wall2:"#f4efe4",floor:0,floorc:"#b98a57",curtain:"#f1ece0",hour:.4,pet:Xn.cat[0][2],items:[["ruground",.15,.55,0,"#e8a99a","#8a3345"],["bed",.88,-.7,0,"#c9574a","#d9cfb8"],["bedside",-.22,-1.55,0,"#e2b657"],["tablelamp",-.22,-1.56,0,"#d0533b","#f1ece0"],["bookcase",-.92,-1.62,0,"#8c5a34"],["plant",-.92,-1.62,0],["armchair",-1.12,1.05,72,"#e9dfcc","#b98a57"],["cattree",-1.45,-1.38,45,"#d9cfb8"],["petbed",.1,1.32,0,"#f1ece0","#e8a99a"],["printsun",.3,-1.8,0,"#d0533b","#23211f","back",1.75],["printpet",1.05,-1.8,0,"#34435e","#b98a57","back",1.7],["lantern",.05,.1,0],["bowls",.95,.95,0,"#6f93a8"],["ball",-.35,1.05,0,"#d0533b"]]},{label:["Living room","\u5BA2\u5385"],shape:"long",wall:"#efe3cd",paper:3,wall2:"#5f7f73",floor:1,floorc:"#b98a57",curtain:"#f1ece0",hour:.54,pet:Xn.shiba[0][2],items:[["rugrect",.75,.25,0,"#e7d9bb","#34435e"],["sofa",.8,-1.18,0,"#2f5a4b","#e2b657"],["coffee",.75,.15,0,"#b98a57"],["mug",.62,.05,20,"#9dbcc4"],["books",.9,.25,-15,"#8a3345"],["sideboard",2.12,.15,-90,"#8a4f2d","#d9cfb8"],["records",2.12,-.12,-90,"#8a4f2d"],["flowers",2.12,.55,0,"#f1ece0","#e8a99a"],["desk",-2.05,.1,90,"#f0ebe0","#b98a57"],["chair",-1.42,.1,-90,"#d0533b"],["tablelamp",-2.1,-.35,0,"#e2b657","#f1ece0"],["shelf",.62,-1.65,0,"#b98a57","#c79a52","back",1.55],["plant",.42,-1.55,0,"#d0533b"],["candle",.88,-1.55,0],["mirror",1.92,-1.65,0,"#b98a57","#888888","back"],["monstera",-1.95,-1.18,0,"#d0533b"],["petbed",-.75,1.15,0,"#d9cfb8","#c5cf9c"],["bowls",-1.75,1.4,180,"#8a3345"],["ball",-.35,.55,0,"#e2b657"]]},{label:["Striped attic","\u6761\u7EB9\u9601\u697C"],shape:"attic",wall:"#f0e4d2",paper:1,wall2:"#e3b3aa",floor:3,floorc:"#d9cdb4",curtain:0,hour:.8,pet:Xn.corgi[0][2],items:[["rugrect",.45,.72,0,"#f1ece0","#8a3345"],["bed",-.1,-.68,0,"#9dbcc4","#e8a99a"],["bedside",1.02,-1.55,0,"#f0ebe0","#b98a57"],["candle",1.12,-1.55,0],["books",.94,-1.55,8,"#34435e"],["pouf",1.45,.55,0,"#d8a94a"],["stringlights",.85,-1.8,0,"#23211f","#ffd9a0","back",2.25],["printpet",.95,-1.8,0,"#8a3345","#b98a57","back",1.45],["monstera",1.62,-1.05,0],["petbed",.4,1.15,0,"#f1ece0","#9dbcc4"],["floorlamp",-.95,.95,0],["bowls",1.55,1.6,180,"#e2b657"],["ball",-.25,1.35,0,"#5f7f63"]]}];function Us(i){let e={shape:i.shape,wall:i.wall,paper:i.paper,wall2:i.wall2,floor:i.floor,floorc:i.floorc,curtain:i.curtain,hour:i.hour,name:"",pet:{name:"",...i.pet},items:[]},t=1;for(let[n,s,r,o,a,h,c,u]of i.items){let d=ze[n],p=oi(e,{k:n,id:t++,x:s,z:r,r:((o||0)+360)%360,a:a||d.A,b:h||d.B||"#888888",y:u??d.at,...c?{wall:c}:{}});p&&e.items.push(p)}return e}function Uh(i=Math.random,e){let t=s=>s[Math.floor(i()*s.length)];e??=i()<.5?"cat":t(Dr);let n={...t(Xn[e])[2]};return n.seed=1+Math.floor(i()*400),n.chub=Math.round(i()*100)/100,i()<.5&&(n.wh=Math.round(Math.min(1,Math.max(0,n.wh+i()*.5-.2))*100)/100),i()<.3&&(n.fur=.8+Math.round(i()*80)/100),n}function Tf(i=Math.random){let e=l=>l[Math.floor(i()*l.length)],t=l=>i()<l,n=e(Object.keys(vt)),s=vt[n],r=[["#c5cf9c","#f4efe4","#c9574a","#e2b657","#8c5a34"],["#ecc0a4","#f4efe4","#5f7f63","#f1ece0","#b98a57"],["#a9c3cc","#f4efe4","#e2b657","#d0533b","#d8b98c"],["#3f5f52","#e9dcc3","#e8a99a","#d9cfb8","#b98a57"],["#f0dc9c","#c06a50","#34435e","#f1ece0","#8c5a34"],["#c3b2cf","#f4efe4","#5f7f63","#e2b657","#d8b98c"],["#6d3040","#e9dcc3","#e8a99a","#c5cf9c","#5a3a28"],["#e9dcc3","#6e8a9b","#d0533b","#34435e","#b98a57"],["#34435e","#e9dcc3","#e2b657","#e8a99a","#b98a57"]],o=e(r),a=e([0,0,1,1,3,2,4]),h={shape:n,wall:o[0],wall2:o[1],paper:e([0,0,0,1,2,3,3,4]),floor:a,floorc:e(xo[a]),curtain:n==="attic"?0:e([o[1],"#f1ece0",o[2]]),hour:e([.12,.4,.54,.82,.9]),name:"",pet:Uh(i),items:[]},c=1,u=(l,T,b,M=0,P={})=>{let R=ze[l],w=oi(h,{k:l,id:c++,x:T,z:b,r:M,a:P.a||(R.A==="#b98a57"||R.A==="#8c5a34"||R.A==="#8a4f2d"?o[4]:e([o[2],o[3],R.A])),b:P.b||(R.B==="#b98a57"?o[4]:R.B||"#888888"),y:R.at,...R.kind==="wall"?{wall:"back"}:{}});return w&&h.items.push(w),w},d=s.W/2,p=s.D/2,f=s.run?-d+s.run*.7:-d;u(t(.5)?"ruground":"rugrect",.2,.5);let g=t(.6);if(g?u("bed",d-.95,-p+1.1):u("sofa",.5,-p+.5),g){let l=u("bedside",d-2.2,-p+.25);l&&u(e(["tablelamp","candle","plant"]),l.x,l.z)}else{let l=u("coffee",.4,.1);l&&(u("mug",l.x-.1,l.z),u(e(["flowers","books","candle"]),l.x+.12,l.z))}let _=e(["bookcase","sideboard","wardrobe","desk"]),m=u(_,f+.6,-p+.3);return _==="desk"&&u("chair",m?m.x:0,(m?m.z:0)+.6,180),_==="sideboard"&&m&&(u("records",m.x-.2,m.z),u("flowers",m.x+.35,m.z)),u(e(["armchair","pouf","monstera"]),f+.8,p-.8,60),t(.7)&&u("monstera",f+.5,-p+.5),u(e(["printsun","printpet","mirror"]),.2,-p),t(.6)&&u(e(["printsun","printpet","shelf","stringlights"]),1.1,-p),u(e(["lantern","floorlamp"]),f+.5,.2),u("petbed",.1,p-.5),h.pet.kind==="cat"&&t(.8)&&u("cattree",d-.4,p-.5,-50),u("bowls",d-.8,p-.4,180),t(.7)&&u("ball",0,p-.8),h}var Nh=i=>parseInt(i.slice(3,5),16)>150?"#a3b384":"#f1ece0",In={shape:"square",wall:"#ddd3b8",paper:0,wall2:"#a3b384",floor:0,floorc:"#93765a",curtain:"#b3a48a",hour:.34,pet:Xn.cat[5][2],items:[["bed",.93,-.68,0,"#8b8274","#5e4a3a"],["wardrobe",-1.12,-1.46,0,"#7a5b40"],["desk",-1.42,.1,90,"#8f7458","#6b543f"],["chair",-.86,.1,-90,"#6f665a"],["bedside",-.14,-1.55,0,"#7a5b40"]]},Af={bed:[.93,-.68,0,"#a39a8c","#7b6650"],wardrobe:[-1.12,-1.46,0,"#8c6d50"],desk:[-1.42,.1,90,"#a08566","#7b6650"],chair:[-.86,.1,-90,"#7d7468"],bedside:[-.14,-1.55,0,"#8c6d50"],sofa:[-.4,1.2,180,"#8d8a84","#a39a8c"],bookcase:[-1.2,-1.6,0,"#8c6d50"],coffee:[.1,.7,0,"#8c6d50"]},Rf=({shape:i,wall:e,floorc:t,things:n})=>Us({shape:i,wall:e,paper:0,wall2:Nh(e),floor:0,floorc:t,curtain:0,hour:.34,pet:Xn.cat[0][2],items:n.map(s=>[s,...Af[s]])}),Fh=Object.keys(Af);var Hl={title:["Homebody","Homebody"],tag:["Build a room. Move your pet in.","\u642D\u4E00\u4E2A\u5C0F\u623F\u95F4\uFF0C\u8BA9\u4F60\u7684\u5BA0\u7269\u4F4F\u8FDB\u6765\u3002"],room:["Room","\u623F\u95F4"],things:["Things","\u5BB6\u5177"],pet:["Pet","\u5BA0\u7269"],shape:["Shape","\u623F\u578B"],square:["Box room","\u65B9\u5F62\u5C0F\u5C4B"],long:["Long room","\u957F\u6761\u623F"],attic:["Attic","\u9601\u697C"],walls:["Wall paint","\u5899\u9762\u989C\u8272"],paper:["Wallpaper","\u5899\u7EB8"],second:["Second colour","\u7B2C\u4E8C\u79CD\u989C\u8272"],floor:["Floor","\u5730\u677F"],floorc:["Floor colour","\u5730\u677F\u989C\u8272"],curtains:["Curtains","\u7A97\u5E18"],p0:["Plain","\u7EAF\u8272"],p1:["Stripes","\u6761\u7EB9"],p2:["Daisies","\u5C0F\u96CF\u83CA"],p3:["Panelling","\u62A4\u5899\u677F"],p4:["Gingham","\u683C\u5B50"],p5:["Half painted","\u534A\u5899\u6F06"],f0:["Boards","\u6728\u5730\u677F"],f1:["Herringbone","\u4EBA\u5B57\u62FC"],f2:["Tiles","\u65B9\u7816"],f3:["Carpet","\u5730\u6BEF"],f4:["Straw mats","\u69BB\u69BB\u7C73"],none:["None","\u4E0D\u8981"],in_room:["In this room","\u623F\u95F4\u91CC\u6709"],empty:["Empty the room","\u6E05\u7A7A\u623F\u95F4"],add:["Add something","\u6DFB\u52A0\u5BB6\u5177"],c_rest:["Rest","\u4F11\u606F"],c_work:["Tables","\u684C\u6905"],c_store:["Storage","\u6536\u7EB3"],c_light:["Light","\u706F"],c_green:["Plants","\u690D\u7269"],c_wall:["Wall","\u5899\u9970"],c_floor:["Rugs","\u5730\u6BEF"],c_small:["Little things","\u5C0F\u7269\u4EF6"],c_pet:["For the pet","\u5BA0\u7269\u7528\u54C1"],turn:["Turn","\u8F6C\u4E00\u8F6C"],remove:["Take away","\u62FF\u8D70"],done:["Done","\u597D\u4E86"],send:["Send {n} here","\u53EB{n}\u8FC7\u6765"],colour:["Colour","\u989C\u8272"],colour2:["Second colour","\u7B2C\u4E8C\u79CD\u989C\u8272"],movehint:["Drag it to move it.","\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u3002"],kind:["Who lives here?","\u8C01\u4F4F\u5728\u8FD9\u91CC\uFF1F"],cat:["Cat","\u732B"],shiba:["Curly tail","\u5377\u5C3E\u72D7"],corgi:["Short legs","\u77ED\u817F\u72D7"],spaniel:["Floppy ears","\u5782\u8033\u72D7"],name:["Name","\u540D\u5B57"],type:["Kind","\u79CD\u7C7B"],build:["Shape and fur","\u4F53\u578B\u548C\u6BDB"],about:["About","\u5173\u4E8E"],hint:["Tap a thing to change it. Hold and drag to move it.","\u70B9\u4E00\u4E0B\u5C31\u80FD\u4FEE\u6539\uFF0C\u6309\u4F4F\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u3002"],coats:["Coat","\u6BDB\u8272"],own:["Mix your own","\u81EA\u5DF1\u8C03"],base:["Fur","\u5E95\u8272"],mark:["Markings","\u82B1\u7EB9\u989C\u8272"],pattern:["Pattern","\u82B1\u7EB9"],n0:["Plain","\u7EAF\u8272"],n1:["Tabby","\u864E\u6591"],n2:["Patches","\u8272\u5757"],n3:["Points","\u91CD\u70B9\u8272"],n4:["Blanket","\u80CC\u6BEF"],n5:["Spots","\u6591\u70B9"],white:["White","\u767D\u8272\u90E8\u5206"],pale:["Pale underneath","\u6D45\u8272\u809A\u76AE"],fur:["Fur length","\u6BDB\u957F"],chub:["Roundness","\u5706\u6DA6\u5EA6"],eyes:["Eyes","\u773C\u775B"],odd:["Odd eyes","\u5F02\u77B3"],shuffle:["Move the markings","\u6362\u4E2A\u82B1\u7EB9\u4F4D\u7F6E"],undo:["Undo","\u64A4\u9500"],dice:["Surprise me","\u968F\u673A\u4E00\u4E2A"],photo:["Take a picture","\u62CD\u7167"],share:["Copy link","\u590D\u5236\u94FE\u63A5"],copied:["Link copied. Anyone who opens it sees this room.","\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u6253\u5F00\u5C31\u80FD\u770B\u5230\u8FD9\u4E2A\u623F\u95F4\u3002"],copythis:["Copy this link","\u590D\u5236\u8FD9\u4E2A\u94FE\u63A5"],save:["Save picture","\u4FDD\u5B58\u56FE\u7247"],sendpic:["Share picture","\u5206\u4EAB\u56FE\u7247"],wholeroom:["Whole room","\u6574\u4E2A\u623F\u95F4"],closeup:["Close-up","\u7279\u5199"],close:["Close","\u5173\u95ED"],sound:["Sound","\u58F0\u97F3"],morning:["Morning","\u65E9\u6668"],night:["Night","\u665A\u4E0A"],time:["Time of day","\u65F6\u95F4"],hide:["Just watch","\u53EA\u770B\u770B"],show:["Decorate","\u5E03\u7F6E"],full:["There is no space left for that.","\u653E\u4E0D\u4E0B\u5566\u3002"],lost:["Some things did not fit: {n}","\u6709\u4E9B\u4E1C\u897F\u653E\u4E0D\u4E0B\uFF1A{n}"],cannot:["{n} cannot get there.","{n}\u8FC7\u4E0D\u53BB\u3002"],stuck:["{n} needs a bit of floor.","\u7ED9{n}\u7559\u70B9\u5730\u65B9\u5427\u3002"],visiting:["You're visiting {n}","\u4F60\u6B63\u5728\u53C2\u89C2\uFF1A{n}"],visitany:["You're visiting a room","\u4F60\u6B63\u5728\u53C2\u89C2\u4E00\u4E2A\u623F\u95F4"],mine:["Make my own","\u6211\u4E5F\u8981\u505A\u4E00\u4E2A"],nameroom:["Name your room","\u7ED9\u623F\u95F4\u8D77\u4E2A\u540D\u5B57"],namepet:["Give them a name","\u7ED9\u5B83\u8D77\u4E2A\u540D\u5B57"],thecat:["the cat","\u732B\u54AA"],thedog:["the dog","\u72D7\u72D7"],concept:["A concept by Tidewright. The brand is invented and nothing is for sale. Your room stays on this device unless you share its link.","Tidewright \u7684\u6982\u5FF5\u4F5C\u54C1\u3002\u54C1\u724C\u662F\u865A\u6784\u7684\uFF0C\u4E0D\u51FA\u552E\u4EFB\u4F55\u4E1C\u897F\u3002\u4F60\u7684\u623F\u95F4\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\uFF0C\u9664\u975E\u4F60\u5206\u4EAB\u94FE\u63A5\u3002"],starter:["Start from","\u4ECE\u8FD9\u91CC\u5F00\u59CB"],bare:["Empty room","\u7A7A\u623F\u95F4"],no3d:["This device can't draw the 3D room, so here is a picture of one.","\u8FD9\u53F0\u8BBE\u5907\u65E0\u6CD5\u663E\u793A 3D \u623F\u95F4\uFF0C\u5148\u770B\u4E00\u5F20\u56FE\u7247\u5427\u3002"],loading:["Moving in","\u6B63\u5728\u642C\u5BB6"],failed:["The room didn't load. Check your connection and try again.","\u623F\u95F4\u6CA1\u6709\u52A0\u8F7D\u51FA\u6765\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002"],retry:["Try again","\u518D\u8BD5\u4E00\u6B21"],lang:["\u4E2D\u6587","English"],stroke:["Stroke {n}","\u6478\u6478{n}"],myrental:["My rental","\u6211\u7684\u51FA\u79DF\u5C4B"],c_cheap:["\xA325 or less","\xA5129\u4EE5\u5185"],basket:["Your basket","\u8D2D\u7269\u6E05\u5355"],things_n:["{n} to buy","{n} \u4EF6"],orderall:["Order everything","\u4E00\u952E\u4E0B\u5355"],keep:["Keep decorating","\u7EE7\u7EED\u5E03\u7F6E"],view:["View in shop","\u53BB\u770B\u5546\u54C1"],yours:["Already yours","\u4F60\u5DF2\u6709"],before:["See before","\u770B\u6539\u9020\u524D"],after:["See after","\u770B\u6539\u9020\u540E"],thisbefore:["This is how it was.","\u8FD9\u662F\u6539\u9020\u524D\u7684\u6837\u5B50\u3002"],thisafter:["And this is now.","\u8FD9\u662F\u73B0\u5728\u7684\u6837\u5B50\u3002"],ordered:["Ordered","\u4E0B\u5355\u6210\u529F"],ordered2:["{n} things for your room, in one order.","{n} \u4EF6\u597D\u7269\uFF0C\u4E00\u6B21\u4E0B\u5355\u3002"],orderno:["Order","\u8BA2\u5355\u53F7"],pretend:["This is a demonstration shop. No money was taken and nothing will arrive.","\u8FD9\u662F\u6F14\u793A\u5546\u5E97\uFF0C\u6CA1\u6709\u6263\u6B3E\uFF0C\u4E5F\u4E0D\u4F1A\u771F\u7684\u53D1\u8D27\u3002"],backroom:["Back to my room","\u56DE\u5230\u6211\u7684\u623F\u95F4"],showroom:["Show us your room","\u7ED9\u6211\u4EEC\u770B\u770B\u4F60\u7684\u623F\u95F4"],showroom2:["Add three photos. We read the colours, you tick the furniture, then you decorate it in 3D.","\u9009\u4E09\u5F20\u7167\u7247\uFF0C\u989C\u8272\u81EA\u52A8\u8BFB\uFF0C\u5BB6\u5177\u4F60\u6765\u52FE\uFF0C\u7136\u540E\u5C31\u80FD\u5728 3D \u91CC\u5E03\u7F6E\u3002"],side1:["The window","\u7A97\u6237\u8FD9\u8FB9"],side2:["The bed","\u5E8A\u8FD9\u8FB9"],side3:["From the door","\u4ECE\u95E8\u53E3\u62CD"],usesample:["Try it with sample photos","\u7528\u793A\u4F8B\u7167\u7247\u8BD5\u8BD5"],readthem:["Read my photos","\u8BFB\u53D6\u7167\u7247"],private:["Your photos stay on this device.","\u7167\u7247\u53EA\u7559\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u3002"],badphoto:["That file could not be opened as a photo.","\u8FD9\u4E2A\u6587\u4EF6\u65E0\u6CD5\u4F5C\u4E3A\u7167\u7247\u6253\u5F00\u3002"],reading:["Reading your photos","\u6B63\u5728\u8BFB\u53D6\u7167\u7247"],sawwindow:["Wall, floor and a window","\u5899\u9762\u3001\u5730\u677F\u548C\u7A97\u6237"],sawwall:["Wall and floor","\u5899\u9762\u548C\u5730\u677F"],isthis:["Is this right?","\u8FD9\u6837\u5BF9\u5417\uFF1F"],isthis2:["The colours come from your photos. Check the shape, and tick what is in the room.","\u989C\u8272\u6765\u81EA\u4F60\u7684\u7167\u7247\u3002\u8BF7\u786E\u8BA4\u623F\u578B\uFF0C\u518D\u52FE\u9009\u623F\u95F4\u91CC\u6709\u7684\u5BB6\u5177\u3002"],isthis_s:["We know the furniture in our own sample photos. For yours, you would tick it here.","\u793A\u4F8B\u7167\u7247\u91CC\u7684\u5BB6\u5177\u662F\u9884\u5148\u586B\u597D\u7684\u3002\u7528\u4F60\u81EA\u5DF1\u7684\u7167\u7247\u65F6\uFF0C\u5728\u8FD9\u91CC\u52FE\u9009\u3002"],inside:["What's in it","\u623F\u95F4\u91CC\u6709\u4EC0\u4E48"],buildit:["Build my room","\u751F\u6210\u6211\u7684\u623F\u95F4"],yournow:["Your room, before. Now make it better for less.","\u8FD9\u662F\u6539\u9020\u524D\u3002\u73B0\u5728\u82B1\u5C0F\u94B1\uFF0C\u8BA9\u5B83\u53D8\u597D\u770B\u3002"],size:["{n} cm (width \xD7 depth \xD7 height)","{n} \u5398\u7C73\uFF08\u5BBD \xD7 \u6DF1 \xD7 \u9AD8\uFF09"],finish:["Enough for a room this size","\u591F\u5237\u6216\u94FA\u6EE1\u8FD9\u6837\u4E00\u95F4\u623F"],incolour:["In your colours","\u4F60\u9009\u7684\u989C\u8272"],shownin:["The picture shows its first colours.","\u56FE\u7247\u663E\u793A\u7684\u662F\u539F\u672C\u7684\u989C\u8272\u3002"],buynow:["Buy now","\u7ACB\u5373\u8D2D\u4E70"],putin:["Put it in my room","\u653E\u8FDB\u6211\u7684\u623F\u95F4"],shopnote:["A concept by Tidewright. This shop and its prices are invented, and nothing is for sale.","Tidewright \u7684\u6982\u5FF5\u4F5C\u54C1\u3002\u5546\u5E97\u548C\u4EF7\u683C\u90FD\u662F\u865A\u6784\u7684\uFF0C\u4E0D\u51FA\u552E\u4EFB\u4F55\u4E1C\u897F\u3002"],paint:["Paint and roller","\u5899\u6F06\u548C\u6EDA\u7B52"],paper1:["Striped wallpaper","\u6761\u7EB9\u5899\u7EB8"],paper2:["Daisy wallpaper","\u5C0F\u96CF\u83CA\u5899\u7EB8"],paper3:["Panelling wallpaper","\u62A4\u5899\u677F\u5899\u7EB8"],paper4:["Gingham wallpaper","\u683C\u5B50\u5899\u7EB8"],paper5:["Paint for half the wall","\u534A\u5899\u6F06"],floor0:["Lay-on floorboards","\u514D\u80F6\u6728\u5730\u677F"],floor1:["Lay-on herringbone","\u514D\u80F6\u4EBA\u5B57\u62FC\u5730\u677F"],floor2:["Lay-on floor tiles","\u514D\u80F6\u5730\u7816"],floor3:["Carpet","\u5730\u6BEF"],floor4:["Straw mats","\u69BB\u69BB\u7C73"],curtain:["Curtains","\u7A97\u5E18"],bed:["Bed","\u5E8A"],sofa:["Sofa","\u6C99\u53D1"],armchair:["Teddy armchair","\u7F8A\u7F94\u7ED2\u5355\u6905"],pouf:["Knitted pouf","\u9488\u7EC7\u5750\u58A9"],chair:["Chair","\u6905\u5B50"],desk:["Desk","\u4E66\u684C"],coffee:["Low table","\u8336\u51E0"],bedside:["Bedside table","\u5E8A\u5934\u67DC"],sideboard:["Sideboard","\u8FB9\u67DC"],bookcase:["Bookcase","\u4E66\u67B6"],wardrobe:["Wardrobe","\u8863\u67DC"],ruground:["Round rug","\u5706\u5730\u6BEF"],rugrect:["Fringed rug","\u6D41\u82CF\u5730\u6BEF"],floorlamp:["Floor lamp","\u843D\u5730\u706F"],tablelamp:["Mushroom lamp","\u8611\u83C7\u706F"],lantern:["Paper lantern","\u7EB8\u706F\u7B3C"],stringlights:["String lights","\u4E32\u706F"],candle:["Candle","\u8721\u70DB"],monstera:["Monstera","\u9F9F\u80CC\u7AF9"],plant:["Little plant","\u5C0F\u76C6\u683D"],flowers:["Flowers","\u82B1\u74F6"],mirror:["Arched mirror","\u62F1\u5F62\u955C"],printsun:["Sunrise print","\u65E5\u51FA\u6302\u753B"],printpet:["Bear print","\u5C0F\u718A\u6302\u753B"],shelf:["Shelf","\u7F6E\u7269\u67B6"],books:["Books","\u4E66"],mug:["Mug","\u9A6C\u514B\u676F"],records:["Record player","\u5531\u7247\u673A"],petbed:["Pet bed","\u5BA0\u7269\u7A9D"],bowls:["Food and water","\u98DF\u76C6\u6C34\u7897"],cattree:["Cat tree","\u732B\u722C\u67B6"],ball:["Ball of wool","\u6BDB\u7EBF\u7403"],teddy:["Teddy bear","\u6CF0\u8FEA\u718A\u73A9\u5076"],bunny:["Bunny","\u5154\u5B50\u73A9\u5076"]},Bh=0,Oh=i=>{Bh=i?1:0},qt=()=>Bh===1,Q=(i,e)=>{let t=(Hl[i]?Hl[i][Bh]:i).replace("{n}",e??"");return t.charAt(0).toUpperCase()+t.slice(1)};function Cf(i,e=5){let t=e,n=()=>(t=t*16807%2147483647)/2147483647,s=()=>(n()+n()+n()-1.5)*1.15,r=[];for(let p=0;p<6;p++)r.push({len:.76+.08*s(),f:23.4,vol:.8,air:1,bright:1,gap:.07},{len:.7+.08*s(),f:21.8,vol:1,air:.55,bright:.72,gap:.13+.05*n()});let o=Math.round(r.reduce((p,f)=>p+f.len+f.gap,0)*i),a=new Float32Array(o),h=[[62,.55,.05],[118,1,.046],[187,.95,.038],[262,.62,.032],[371,.34,.024],[540,.15,.016]],c=(p,f)=>{a[(p%o+o)%o]+=f},u=0;for(let p of r){let f=u+p.len,g=R=>{let w=(R-u)/p.len;return w<=0||w>=1?0:Math.pow(Math.sin(Math.PI*Math.pow(w,.8)),.55)},_=u+.01,m=0;for(;_<f;){m=.86*m+.14*s();let R=g(_)*p.vol*(1+.16*s()),w=p.f*(1+.05*Math.sin((_-u)/p.len*Math.PI)+.1*m),I=Math.round(_*i),S=Math.round(.17*i),y=.006*i;for(let D=0;D<h.length;D++){let[O,W,q]=h[D],E=2*Math.PI*O*(1+.02*s())/i,C=(D>2?p.bright:1)*W*R*(1+.2*s()),F=n()*.9;for(let N=0;N<S;N++){let H=N<y?.5-.5*Math.cos(Math.PI*N/y):1;c(I+N,C*H*Math.exp(-N/(q*i))*Math.sin(E*N+F))}}_+=1/w*(1+.035*s())}let l=0,T=0,b=0,M=1-Math.exp(-2*Math.PI*900/i),P=1-Math.exp(-2*Math.PI*220/i);for(let R=Math.round(u*i),w=Math.round(f*i);R<w;R++){let I=n()*2-1;l+=M*(I-l),b+=M*(l-b),T+=P*(b-T),c(R,(b-T)*.85*p.air*g(R/i))}u=f+p.gap}let d=0;for(let p of a)d=Math.max(d,Math.abs(p));for(let p=0;p<o;p++)a[p]*=.9/d;return a}function If(){let i=null,e,t=!1,n,s=2,r=0,o,a=()=>{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=0,e.connect(i.destination);let f=i.sampleRate*2;o=i.createBuffer(1,f,i.sampleRate);let g=o.getChannelData(0),_=0;for(let w=0;w<f;w++)_=_*.97+(Math.random()*2-1)*.03,g[w]=_*6;let m=16e3,l=Cf(m),T=i.createBuffer(1,l.length,m);T.getChannelData(0).set(l);let b=i.createBufferSource();b.buffer=T,b.loop=!0,n=i.createGain(),n.gain.value=0,b.connect(n).connect(e),b.start();let M=i.createBufferSource(),P=i.createBiquadFilter(),R=i.createGain();M.buffer=o,M.loop=!0,P.type="lowpass",P.frequency.value=420,R.gain.value=.03,M.connect(P).connect(R).connect(e),M.start()},h=(f,g,_,m,l,T="sine",b=0)=>{let M=i.currentTime+b,P=i.createOscillator(),R=i.createGain();return P.type=T,P.frequency.setValueAtTime(f,M),P.frequency.linearRampToValueAtTime(g,M+m*.35),P.frequency.linearRampToValueAtTime(_,M+m),R.gain.setValueAtTime(0,M),R.gain.linearRampToValueAtTime(l,M+m*.2),R.gain.linearRampToValueAtTime(0,M+m),T==="sine"&&P.connect(R),P.start(M),P.stop(M+m+.05),[P,R,M]},c=(f,g)=>{let _=i.createBiquadFilter();return _.type="bandpass",_.frequency.value=f,_.Q.value=g,_},u=(f,g=180,_=.08)=>{let m=i.currentTime,l=i.createBufferSource(),T=i.createBiquadFilter(),b=i.createGain();l.buffer=o,T.type="lowpass",T.frequency.value=g,b.gain.setValueAtTime(f,m),b.gain.exponentialRampToValueAtTime(1e-4,m+_),l.connect(T).connect(b).connect(e),l.start(m,Math.random()*1.5,_+.02)},d=()=>{let[f,g,_]=h(430,640,390,.42,.16,"sawtooth"),m=c(700,4),l=c(2500,6),T=i.createGain();m.frequency.linearRampToValueAtTime(1300,_+.19),m.frequency.linearRampToValueAtTime(800,_+.42),T.gain.value=.35,f.connect(m).connect(g),f.connect(l).connect(T).connect(g),g.connect(e)},p=()=>{let[f,g]=h(290,340,170,.15,.3,"sawtooth"),_=c(620,2.2),m=c(1250,4),l=i.createGain();l.gain.value=.5,f.connect(_).connect(g),f.connect(m).connect(l).connect(g),g.connect(e),u(.35,900,.09)};return{get on(){return t},toggle(){return i||a(),t=!t,i.resume(),e.gain.linearRampToValueAtTime(t?.28:0,i.currentTime+.25),t},pause(f){i&&(f?i.suspend():t&&i.resume())},play(f,g){t&&(f==="voice"&&(g?p():d()),f==="land"&&u(.5,150,.12),f==="jump"&&u(.16,300,.09),f==="tap"&&u(.2,500,.06))},run(f,g){if(!t)return;n.gain.setTargetAtTime(g.dog?0:g.purr*1.2,i.currentTime,.8);let _=Math.floor(g.phase*4);if(_!==r&&(r=_,g.walk>.6&&u(.05,g.dog?420:220,.05)),s-=f,s<=0)if(g.night<.4){let m=2300+Math.random()*1500,l=2+Math.floor(Math.random()*4);for(let T=0;T<l;T++){let[,b]=h(m*1.05,m,m*.82,.07,.012,"sine",T*.12);b.connect(e)}s=2+Math.random()*7}else{for(let m=0;m<3;m++){let[,l]=h(4300,4300,4300,.03,.006,"sine",m*.055);l.connect(e)}s=.7+Math.random()*.9}}}}var Ns={bed:[999,169],sofa:[899,119],armchair:[399,79],pouf:[129,29],chair:[79,20],desk:[249,45],coffee:[129,22],bedside:[89,20],sideboard:[499,99],bookcase:[259,45],wardrobe:[599,99],ruground:[99,20],rugrect:[119,22],floorlamp:[129,22],tablelamp:[59,12],lantern:[29,5],stringlights:[19,5],candle:[15,3],monstera:[99,20],plant:[19,5],flowers:[29,6],mirror:[159,30],printsun:[59,13],printpet:[49,10],shelf:[49,10],books:[35,6],mug:[15,3],records:[299,49],petbed:[49,8],bowls:[29,5],cattree:[159,30],ball:[9,2],teddy:[39,10],bunny:[39,10],paint:[139,30],paper1:[179,65],paper2:[179,65],paper3:[159,55],paper4:[179,65],paper5:[79,20],floor0:[599,129],floor1:[799,179],floor2:[399,119],floor3:[299,85],floor4:[499,119],curtain:[89,15]},Pf=Object.keys(Ns).filter(i=>Ns[i][0]<=129&&Ns[i][1]<=25),Lf=i=>/^(paint|paper\d|floor\d|curtain)$/.test(i),Fs=(i,e)=>(e?"\xA5":"\xA3")+i[e?0:1].toLocaleString("en-GB");function kh(i,e){let t=new Map((e?.items||[]).map(u=>[u.id,u.k])),n=new Map,s=(u,d,p)=>{let f=[u,d,p].join(),g=n.get(f);g?g.n++:n.set(f,{k:u,a:d,b:p,n:1})},r=i.paper>0;(e?i.wall!==e.wall||i.paper!==e.paper||r&&i.wall2!==e.wall2:r)&&s(r?"paper"+i.paper:"paint",i.wall,r?i.wall2:i.wall),e&&(i.floor!==e.floor||i.floorc!==e.floorc)&&s("floor"+i.floor,i.floorc,i.floorc),i.curtain&&(!e||i.curtain!==e.curtain)&&s("curtain",i.curtain,i.curtain);for(let u of i.items)t.get(u.id)!==u.k&&s(u.k,u.a,u.b);let a=[...n.values()],h=[0,0],c=0;for(let u of a)c+=u.n,u.cost=Ns[u.k].map(d=>d*u.n),h[0]+=u.cost[0],h[1]+=u.cost[1];return{list:a,sum:h,n:c}}var Uf=i=>"#"+i.map(e=>Math.round(Math.min(255,Math.max(0,e))).toString(16).padStart(2,"0")).join("");function Df(i,e=3){let t=new Map;for(let r of i){let o=r.map(h=>h>>4).join(),a=t.get(o)||[0,0,0,0];a[0]+=r[0],a[1]+=r[1],a[2]+=r[2],a[3]++,t.set(o,a)}let n=[...t.values()].map(r=>({c:[r[0]/r[3],r[1]/r[3],r[2]/r[3]],n:r[3]})).sort((r,o)=>o.n-r.n),s=[];for(let r of n){let o=s.find(a=>Math.hypot(...a.c.map((h,c)=>h-r.c[c]))<38);o?(o.c=o.c.map((a,h)=>(a*o.n+r.c[h]*r.n)/(o.n+r.n)),o.n+=r.n):s.push({...r})}return s.sort((r,o)=>o.n-r.n).slice(0,e)}function Nf(i,e,t){let n=[],s=[],r=[],o=0,a=0;for(let c=0;c<t;c++)for(let u=0;u<e;u++){let d=(c*e+u)*4,p=[i[d],i[d+1],i[d+2]],f=p[0]*.3+p[1]*.59+p[2]*.11,g=c/t;g<.6?(a++,f>232?o++:(f>95&&r.push(p[2]/(p[0]+1)),g>.08&&f>45&&n.push(p))):g>.8&&f>18&&s.push(p)}let h=[...r].sort((c,u)=>c-u)[r.length>>1];return o+=r.filter(c=>c>h+.15).length,{wall:n,floor:s,window:o/a>.045&&o/a<.6}}var Z_=i=>{let e=Math.max(...i),t=Math.min(1.4,Math.max(1,218/e));return Uf(i.map(n=>n*t))};function zh(i){let e=t=>i.flatMap(n=>n[t]);return{wall:Df(e("wall")).map(t=>Z_(t.c)),floor:Df(e("floor")).map(t=>Uf(t.c)),windows:i.filter(t=>t.window).length}}var we=i=>document.querySelector(i),Ao=i=>[...document.querySelectorAll(i)],sn=new URLSearchParams(location.search),Zn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ff=window.STAMP?"?v="+window.STAMP:"",Os=matchMedia("(prefers-reduced-motion: reduce)").matches,ci=sn.has("film"),Ro=sn.get("tier")?sn.get("tier")==="s":Math.min(screen.width,screen.height)<820||(navigator.deviceMemory||8)<=4,Zi=Math.PI/180,ui={get(i){try{return localStorage.getItem("homebody."+i)}catch{return null}},set(i,e){try{localStorage.setItem("homebody."+i,e)}catch{}}};Oh(sn.get("lang")?sn.get("lang")==="zh":ui.get("lang")?ui.get("lang")==="zh":/^zh/i.test(navigator.language));var J_={undo:'<path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12"transform="translate(0 -4)"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01" stroke-width="3"/>',photo:'<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.4"/>',share:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1"/>',on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'},Bf=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${J_[i]}</svg>`,Vh={square:'<path d="M26 4 6 12v18l20 8 20-8V12zM6 12l20 7 20-7M26 19v19"/>',long:'<path d="M20 5 4 11v17l28 9 16-6V14zM4 11l28 9 16-6M32 20v17"/>',attic:'<path d="M20 4 6 19v13l20 6 20-7V11zM6 19l20 7V12M20 4l6 8 20-1M26 26v12"/>'},j,rn="room",xt=null,Ur="cheap",Ht=!1,Le,nt,pt=null,Of="",yo=[];var Ci=If(),ks=i=>Q(i),Mo=()=>j.pet.name||Hl[j.pet.kind==="cat"?"thecat":"thedog"][qt()?1:0],kf,Kn=(i,e=2600)=>{let t=we("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(kf),kf=setTimeout(()=>t.classList.remove("on"),e)},Co=()=>{Ht||(ui.set("room",Ei(j)),ui.set("before",Jt?Ei(Jt):"")),Le&&Qh()},Jt=null,Ki=!1,$f=()=>Ei(j)+"|"+(Jt?Ei(Jt):"");function Ws(){yo.push($f()),yo.length>60&&yo.shift()}function ji(i="room"){Co(),i!=="pet"&&nt.replan(j,j.pet.kind),Le.sync(j).then(()=>Le.touch()),i!=="room"&&Gh(),Zf(),nt.pet.out&&Kn(Q("stuck",Mo()))}function Qi(i,e){Ki&&eu(!1),Ws(),i(),ji(e)}function es(i,e,t=null){qh++,e||Ws(),j=i,Jt=t,Ki=!1,xt=null,Le.select(null),qn=j.hour,we("#hour").value=j.hour*100,nt.replan(j,j.pet.kind),ji("all"),Xs(),ht()}var Zf=()=>{let i=j.name.trim(),e=we("#title");we("#roomname").textContent=i,we("#roomname").hidden=!Ht||!i,e.hidden=Ht,document.activeElement!==e&&(e.value=j.name),e.placeholder=Q("nameroom"),e.setAttribute("aria-label",Q("nameroom")),we("#name").classList.toggle("blank",!i),document.title=i?i+" \xB7 Homebody":"Homebody"},zf=0;async function Gh(){let i=j.pet.kind;if(Of!==i){Of=i;let e=++zf,t=await Mf(i,"./assets/pets/",{px:900,hairs:Ro?42e3:1e5,shells:Ro?6:12,v:window.STAMP});if(e!==zf)return;t.kind=i,pt&&Le.scene.remove(pt.group),pt=t,Le.lit(t.group),t.group.traverse(n=>{n.isMesh&&(n.frustumCulled=!1)}),t.full={h:t.hair.geometry.instanceCount,f:t.fur.geometry.instanceCount},t.group.scale.setScalar(t.scale),Le.scene.add(t.group),Fr()}pt&&pt.dress(j.pet)}var on=()=>innerWidth>=900||innerWidth>=640&&innerHeight<=520,zs=()=>!document.body.classList.contains("watch")&&!Ht,St={t:[0,.9,0],a:44,e:24,d:11},at={...St,t:[0,.9,0]},Vt="room",Hs=0,hi=0,Wl=1,Nt=null,Kl=()=>{let i=vt[j.shape],e=Math.hypot(i.W,i.D)/2+.12,t=Jf(),n=t.w/t.h,s=Math.tan(Le.cam.fov*Zi/2);return Math.max(e*(Nt?1.04:.985)/(s*n),(e*.5+1.52)/s)*.97+e*.2},Jf=()=>{if(Nt)return Nt.pet?{x:0,y:40,w:Nt.w,h:Nt.h-250}:{x:0,y:Nt.h*.1,w:Nt.w,h:Nt.h*.84};let i=innerWidth,e=innerHeight,t=zs()?we("#panel").offsetHeight:Ht?90:70,n=ci&&window.FRAME?FRAME.top:Vt==="pet"?56:we("#deal").hidden?92:e<700?116:140,s=on()&&zs()?we("#panel").offsetWidth:0,r=e<=520;return on()&&!(ci&&window.FRAME)?{x:s,y:r?44:70,w:i-s,h:e-(r?96:130)}:{x:0,y:n,w:i,h:e-n-t-(zs()?46:0)}};function Zh(i,e){Vt="pet";let t=nt.pet,n=Xi[j.pet.kind].scale,s=Zn(((t.ry/Zi+22+225)%360+360)%360-180,2,88),r=new Ms,o=[...Le.things.values()].map(c=>c.mesh),a=vt[j.shape],h=null;for(let c of[11,20,32,46])for(let u of[s,s-16,s+16,s-34,s+34,s-54,s+54,s-80,s+80])if(u>=-4&&u<=94){let d=u*Zi,p=c*Zi,f=[Math.sin(d)*Math.cos(p),Math.sin(p),Math.cos(d)*Math.cos(p)],g=0;for(let[m,l]of[[0,.3],[0,.16],[.12,.05],[-.12,.05],[.16,.2],[-.16,.2]]){let T=Ln(t.x+Math.cos(d)*m*n,t.y+l*n,t.z-Math.sin(d)*m*n);r.set(T,Ln(t.x+f[0]*i,t.y+.17*n+f[1]*i,t.z+f[2]*i).sub(T).normalize()),r.near=.05,r.far=i,r.intersectObjects(o,!1).length&&(g+=l>.25?3:1)}let _=g*40+Math.abs(u-s)*.5+(c-11)*.7;(!h||_<h.c)&&(h={c:_,a:u,e:c})}if(at.d=i,at.a=h?.a??44,at.e=h?.e??20,!e){for(;at.a-St.a>180;)at.a-=360;for(;at.a-St.a<-180;)at.a+=360}}function Xs(){Vt="room",at={t:[0,vt[j.shape].H*.36,0],a:44,e:25,d:Kl()}}function Fr(){Hs=innerWidth,hi=innerHeight,Wl=sn.has("pr")?+sn.get("pr"):Math.min(devicePixelRatio||1,Ro?1.75:2)*Yl,Le.r.setPixelRatio(Wl),Le.r.setSize(Hs,hi,!1),Le.cam.aspect=Hs/hi,pt?.setPx(hi*Wl)}var Yl=1;function bo(i,e){let t=e?1:1-Math.exp(-i*(Os?20:4.5*Nr));if(Nr<1&&(Nr=Math.min(1,Nr+i*.16)),document.body.classList.toggle("close",Vt==="pet"&&!Ht),Vt==="pet"&&nt&&!nt.pet.out){let u=nt.pet,d=Xi[j.pet.kind].scale;at.t=[u.x,u.y+.17*d,u.z]}for(let u=0;u<3;u++)St.t[u]+=(at.t[u]-St.t[u])*t;for(let u of["a","e","d"])St[u]+=(at[u]-St[u])*t;let n=Le.cam,s=St.a*Zi,r=St.e*Zi;n.position.set(St.t[0]+Math.sin(s)*Math.cos(r)*St.d,Math.max(.12,St.t[1]+Math.sin(r)*St.d),St.t[2]+Math.cos(s)*Math.cos(r)*St.d),n.lookAt(...St.t);let o=Nt?Nt.w:Hs,a=Nt?Nt.h:hi,h=Jf(),c=h.h/a;So+=(o/2-(h.x+h.w/2)-So)*(e||Nt?1:t),wo+=(a/2-(h.y+h.h/2)-wo)*(e||Nt?1:t),Vs+=(c-Vs)*(e||Nt?1:t),n.zoom=Vs,n.setViewOffset(o,a,So,wo,o,a),n.updateProjectionMatrix()}var So=0,wo=0,Vs=1,Nr=1,Mn=we("#cv"),Ri=new Map,$i=0,Eo=0,Kf=0,Ft=null,$l,jf=(i,e)=>[i/Hs*2-1,1-e/hi*2],Wh=()=>Le.cam.position.toArray(),Jn=i=>j.items.find(e=>e.id===i),Ln=(i,e,t)=>new z(i,e,t);function K_(i){if(!pt||nt.pet.out)return null;let e=nt.pet,t=Xi[j.pet.kind].scale,n=[Math.sin(e.ry),Math.cos(e.ry)],s=e.b==="curl"?.07:e.b==="sit"?.19:.17,r=Le.cam.position.distanceTo(Ln(e.x,e.y,e.z))*2*Math.tan(Le.cam.fov*Zi/2)/Vs/hi,o=Math.max((Vt==="pet"?.13:.17)*t,24*r),a=null;for(let h of[-.05,.08]){let c=i.intersectSphere(new kn(Ln(e.x+n[0]*h*t,e.y+s*t,e.z+n[1]*h*t),o),Ln());if(c){let u=c.distanceTo(Le.cam.position);a=a===null?u:Math.min(a,u)}}return a}function Jh(i,e){let t=Le.pick(...jf(i,e)),n=K_(t.ray);return n!==null&&(t.distance===void 0||n<t.distance+.15)?{pet:!0,ray:t.ray}:t}var vo=(i,e,t)=>{let n=Ln();return i.intersectPlane(new Tn(Ln(...e),-t),n)?n:null};function j_(i,e,t,n){let s=ze[i.k],r=vt[j.shape],o=Le.pick(...jf(e+(n?.[0]||0),t+(n?.[1]||0)),()=>!1).ray,a={...i};if(s.kind==="wall"){let c=null;for(let[u,d,p,f]of[["back",[0,0,1],-r.D/2,g=>[g.x,r.W/2]],["left",[1,0,0],-r.W/2,g=>[g.z,r.D/2]],["right",[1,0,0],r.W/2,g=>[g.z,r.D/2]],["front",[0,0,1],r.D/2,g=>[g.x,r.W/2]]]){let g=Le.cam.position;if(u==="back"?g.z<p:u==="left"?g.x<p:u==="right"?g.x>p:g.z>p)continue;let m=vo(o,d,p);if(!m)continue;let[l,T]=f(m),b=Math.max(0,Math.abs(l)-T)+Math.max(0,-m.y,m.y-r.H);(!c||b<c.over)&&(c={over:b,w:u,p:m})}return c&&(a.wall=c.w,a.x=c.p.x,a.z=c.p.z,a.y=s.at===0?0:c.p.y+(s.at-1.5>.3,0)),a}if(s.kind==="ceiling"){let c=vo(o,[0,1,0],r.H);return c&&(a.x=c.x,a.z=c.z),a}if(s.kind==="top"){let c=[...new Set(j.items.flatMap(u=>(ze[u.k].tops||[]).map(d=>+((u.y||0)+d[4]).toFixed(3))))].sort((u,d)=>d-u);for(let u of c){let d=vo(o,[0,1,0],u);if(d){let p=Eh(j,d.x,d.z,s);if(p&&Math.abs(p.y-u)<.002)return a.x=d.x,a.z=d.z,a.on=p.id,a}}delete a.on}let h=vo(o,[0,1,0],0);return h&&(a.x=Zn(h.x,-4,4),a.z=Zn(h.z,-4,4)),a}var Q_=i=>{let e=Ln(i.x,ze[i.k].kind==="wall"?i.y:i.y||0,i.z).project(Le.cam);return[(e.x+1)/2*Hs,(1-e.y)/2*hi]};function Qf(i,e,t){let n=Q_(i);Ft={id:i.id,from:{...i},snap:$f(),off:[n[0]-e,n[1]-t],good:{...i},did:!1},Mn.style.cursor="grabbing"}function ev(i,e){let t=Jn(Ft.id);if(!t)return;let n=Is(j,j_(t,i,e,Ft.off)),s={...t},r=Pr(j,n).length>0;if(n.x===t.x&&n.z===t.z&&n.y===t.y&&n.on===t.on&&n.wall===t.wall)return;Ft.did=!0,Lr(j,s,n),Object.assign(t,n),n.on||delete t.on,n.wall||delete t.wall;let o=Le.things.get(t.id);o&&(o.o.uBad.value=r?1:0),r||(Ft.good={...t}),Le.sync(j)}function tv(){let i=Ft;Ft=null,Mn.style.cursor="";let e=Jn(i.id);if(!e||!i.did)return;let t=Le.things.get(e.id);if(t&&(t.o.uBad.value=0),Pr(j,e).length){let n={...e},s=oi(j,e)||i.good;Lr(j,n,s),Object.assign(e,s),s.on||delete e.on,s.wall||delete e.wall}yo.push(i.snap),ji(),Ci.play("land"),ht()}Mn.addEventListener("pointerdown",i=>{if(!Le)return;if(Mn.setPointerCapture(i.pointerId),Ri.set(i.pointerId,[i.clientX,i.clientY]),Eo=0,Ri.size>1){$i=99,clearTimeout($l),Ft&&!Ft.did&&(Ft=null);return}if($i=0,Nr=1,Kf=performance.now(),Ht||Ki)return;let e=Jh(i.clientX,i.clientY);if(i.pointerType!=="mouse"&&e.id!==xt&&xt&&Le.things.get(xt)){let t=Le.things.get(xt).mesh;t.geometry.boundingBox||t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.getCenter(Ln()).applyMatrix4(t.matrixWorld).project(Le.cam);if(Math.hypot((n.x+1)/2*Hs-i.clientX,(1-n.y)/2*hi-i.clientY)<34){Ft={wait:xt,x:i.clientX,y:i.clientY};return}}if(e.id&&!e.pet)if(e.id===xt||i.pointerType==="mouse"){let t=i.clientX,n=i.clientY;Ft={wait:e.id,x:t,y:n}}else{let t=e.id;$l=setTimeout(()=>{if($i<8&&Ri.size===1){Dn(t);let n=[...Ri.values()][0];Qf(Jn(t),...n),navigator.vibrate?.(12)}},340)}});Mn.addEventListener("pointermove",i=>{let e=Ri.get(i.pointerId);if(!e){if(i.pointerType==="mouse"&&Le&&!Ht){let s=Jh(i.clientX,i.clientY);Mn.style.cursor=s.pet||s.id?"pointer":"grab"}return}let t=i.clientX-e[0],n=i.clientY-e[1];if(e[0]=i.clientX,e[1]=i.clientY,$i+=Math.abs(t)+Math.abs(n),$i>8&&clearTimeout($l),Ri.size===1)if(Ft){if(Ft.wait){if($i<=7)return;let s=Ft;Dn(s.wait),Qf(Jn(s.wait),s.x,s.y)}ev(...e)}else $i>7&&(at.a-=t*.34,at.e=Zn(at.e+n*.24,5,72));else{let[s,r]=[...Ri.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);Eo&&Kh(Eo/o),Eo=o}});var Kh=i=>{at.d=Zn(at.d*i,Vt==="pet"?1.1:2.2,Kl()*1.35)},ep=i=>{if(clearTimeout($l),!Ri.delete(i.pointerId))return;Eo=0;let e=Ft;Ft&&!Ft.wait?tv():Ft=null,!Ri.size&&$i<8&&i.type==="pointerup"&&!(e&&!e.wait)&&performance.now()-Kf<600&&nv(i.clientX,i.clientY)};Mn.addEventListener("pointerup",ep);Mn.addEventListener("pointercancel",ep);Mn.addEventListener("wheel",i=>{i.preventDefault(),Kh(Math.exp(i.deltaY*.0011))},{passive:!1});function nv(i,e){if(Ki){eu(!1);return}let t=Jh(i,e);if(t.pet){jh();return}let n=t.id&&Jn(t.id);if(n&&ze[n.k].toy){nt.throwBall(n.id);return}if(n&&zs()&&ze[n.k].kind!=="rug"){Dn(n.id);return}if(xt&&zs()){Dn(null);return}if(n&&zs()&&t.id){Dn(n.id);return}let s=t.point||vo(t.ray,[0,1,0],0);s&&!nt.send(s.x,s.y,s.z,n&&ze[n.k].kind!=="rug"?n.id:null)&&n&&Kn(Q("cannot",Mo()))}var jh=()=>nt.stroke(Wh());function Dn(i){xt=i,Le.select(i?new Set([i]):null),i&&(rn="things",Vt==="pet"&&Xs()),ht()}Mn.addEventListener("keydown",i=>{let e=i.key,t=xt&&Jn(xt),n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];t&&!Ht?n?(i.preventDefault(),Qi(()=>{let s={...t},r=Is(j,ze[t.k].kind==="wall"?{...t,x:t.x+n[0]*.1,z:t.wall==="back"?t.z:t.z+n[0]*.1,y:t.y-n[1]*.1}:{...t,x:t.x+n[0]*.1,z:t.z+n[1]*.1});Pr(j,r).length||(Lr(j,s,r),Object.assign(t,r))})):e==="r"?tp():e==="Delete"||e==="Backspace"?np():e==="Escape"&&Dn(null):n?(i.preventDefault(),at.a+=n[0]*10,at.e=Zn(at.e-n[1]*6,5,72)):e==="+"||e==="-"?Kh(e==="+"?.9:1.1):e==="Enter"&&jh()});function tp(){let i=Jn(xt);if(!i||ze[i.k].kind==="wall")return;Ws();let e={...i},t=ze[i.k].kind==="top"?30:45;for(let s=1;s<=8;s++){let r=Is(j,{...e,r:(e.r+t*s)%360});if(!Pr(j,r).length){Lr(j,e,r),Object.assign(i,r),ji();return}}let n=oi(j,{...e,r:(e.r+90)%360});n?(Lr(j,e,n),Object.assign(i,n),ji()):Kn(Q("full"))}function np(){let i=Jn(xt);i&&(Qi(()=>{let e=j.items.filter(t=>t.on===i.id);j.items=j.items.filter(t=>t.id!==i.id);for(let t of e){delete t.on;let n=oi(j,t);n?(Object.assign(t,n),n.on||delete t.on):j.items=j.items.filter(s=>s!==t)}}),Dn(null))}function ip(i){let e=ze[i],t=Math.max(0,...j.items.map(r=>r.id),...(Jt?.items||[]).map(r=>r.id))+1,n={k:i,id:t,x:e.kind==="top"?0:.2,z:.3,r:0,a:e.A,b:e.B||"#888888",y:e.at};e.kind==="wall"&&(n.wall="back");let s=j.items.length<60?oi(j,n):null;if(!s){Kn(Q("full"));return}Qi(()=>j.items.push(s)),Dn(t)}var Zl=i=>Fs(Ns[i],qt()),sp=i=>"shop.html?"+new URLSearchParams({i:i.k,a:i.a.slice(1),b:i.b.slice(1),lang:qt()?"zh":"en"});function Qh(){let i=kh(j,Jt),e=we("#deal");e.hidden=Ht||!i.n&&!Jt,we("#bagb").hidden=!i.n,we("#bagb b").textContent=Fs(i.sum,qt()),we("#bagb span").textContent=Q("things_n",i.n),we("#bagb").setAttribute("aria-label",Q("basket")+": "+Q("things_n",i.n)+", "+Fs(i.sum,qt())),we("#beforeb").hidden=!Jt,we("#beforeb").textContent=Q(Ki?"after":"before"),we("#beforeb").setAttribute("aria-pressed",Ki)}function iv(){let i=kh(j,Jt),e=we("#bag");e.replaceChildren(be("h2","",Q("basket")),be("div","lines"),be("div","total",`<span>${Q("things_n",i.n)}</span><b>${Fs(i.sum,qt())}</b>`),be("button","solid big",Q("orderall"),{onclick:()=>sv(i)}),be("button","",Q("keep"),{onclick:()=>e.close()})),e.querySelector(".lines").append(...i.list.map(t=>be("a","",`${Lf(t.k)?`<i class="sw" style="--a:${t.a};--b:${t.b};${/^paper/.test(t.k)?rp(+t.k[5]):/^floor/.test(t.k)?op(+t.k[5]):"background:var(--a)"}"></i>`:Jl(t.k)}<span><b>${ks(t.k)}</b>${t.n>1?" \xD7 "+t.n:""}<u>${Q("view")}</u></span><em>${Fs(t.cost,qt())}</em>`,{href:sp(t)}))),e.open||e.showModal()}function sv(i){let e="HB-"+(1e3+(Ei(j).length*7+i.sum[0])%9e3),t=we("#bag");t.replaceChildren(be("h2","",Q("ordered")),be("p","",Q("ordered2",i.n)),be("div","total",`<span>${Q("orderno")} ${e}</span><b>${Fs(i.sum,qt())}</b>`),be("p","note",Q("pretend")),be("button","solid big",Q("backroom"),{onclick:()=>t.close()})),t.querySelector("button").focus(),Ci.play("land")}async function eu(i){Ki=i,document.body.classList.toggle("before",i),xt&&Dn(null),Vt==="pet"&&Xs();let e=i?Jt:j;pt&&(pt.hidden=i),Le.sync(e).then(()=>Le.touch()),Qh(),Kn(Q(i?"thisbefore":"thisafter"))}var be=(i,e,t="",n={})=>{let s=document.createElement(i);e&&(s.className=e),s.innerHTML=t;for(let r in n)r.startsWith("on")?s.addEventListener(r.slice(2),n[r]):s.setAttribute(r,n[r]);return s},yt=(i,...e)=>{let t=be("section","g");return i&&t.append(be("h2","",i)),t.append(...e),t},Yn=i=>{let e=be("div","strip");return e.append(...i),e},bn=i=>({"aria-pressed":!!i}),Hf=(i,e)=>Yn(Ef.map(([t,n,s])=>be("button","paint",`<i style="--c:${n}"></i><span>${qt()?s:t}</span>`,{...bn(i===n),onclick:()=>e(n)}))),ts=(i,e,t,n)=>Yn(i.map((s,r)=>be("button","dot",`<i style="--c:${s}"></i>`,{...bn(e===s),"aria-label":(n||Q("colour"))+" "+(r+1),onclick:()=>t(s)}))),Xh=["bed","sofa","armchair","pouf","chair","desk","coffee","bedside","sideboard","bookcase","wardrobe","ruground","rugrect","floorlamp","tablelamp","lantern","stringlights","candle","monstera","plant","flowers","mirror","printsun","printpet","shelf","books","mug","records","petbed","bowls","cattree","ball","teddy","bunny",...Dr.flatMap(i=>Xn[i].map((e,t)=>i+t))],_o=8,Jl=i=>{let e=Xh.indexOf(i),t=Math.ceil(Xh.length/_o);return`<i style="--n:${_o*100}% ${t*100}%;background-position:${e%_o/(_o-1)*100}% ${Math.floor(e/_o)/(t-1)*100}%"></i>`},rp=i=>{let e="var(--a)",t="var(--b)";return[`background:${e}`,`background:repeating-linear-gradient(90deg,${e} 0 7px,${t} 7px 14px)`,`background:radial-gradient(circle,${t} 0 3px,transparent 3.5px) 0 0/14px 14px,radial-gradient(circle,${t} 0 3px,transparent 3.5px) 7px 7px/14px 14px,${e}`,`background:repeating-linear-gradient(90deg,rgb(0 0 0/.22) 0 1px,transparent 1px 8px) 0 100%/100% 48% no-repeat,linear-gradient(${e} 0 52%,${t} 52%)`,`background:repeating-linear-gradient(90deg,color-mix(in srgb,${t} 50%,transparent) 0 7px,transparent 7px 14px),repeating-linear-gradient(color-mix(in srgb,${t} 50%,transparent) 0 7px,transparent 7px 14px),${e}`,`background:linear-gradient(${e} 0 52%,${t} 52%)`][i]},op=i=>["background:repeating-linear-gradient(90deg,transparent 0 12px,rgb(0 0 0/.25) 12px 13px),var(--a)","background:repeating-linear-gradient(45deg,transparent 0 8px,rgb(0 0 0/.22) 8px 9px),repeating-linear-gradient(-45deg,transparent 0 8px,rgb(0 0 0/.22) 8px 9px),var(--a)","background:conic-gradient(var(--a) 25%,#ece6d8 0 50%,var(--a) 0 75%,#ece6d8 0) 0 0/20px 20px","background:var(--a)","background:linear-gradient(90deg,transparent 48%,#26301f 48% 52%,transparent 52%),repeating-linear-gradient(transparent 0 2px,rgb(0 0 0/.12) 2px 3px),var(--a)"][i],Vf=(i,e,t,n,s)=>Yn(Array.from({length:i},(r,o)=>be("button","opt",`<i class="pat" style="${n(o)}"></i>${Q(e+o)}${Ns[(e==="p"?"paper":"floor")+o]?`<small>${Zl((e==="p"?"paper":"floor")+o)}</small>`:""}`,{...bn(t===o),onclick:()=>s(o)}))),Vl=(i,e,t,n,s)=>{let r=be("label","sl",`<span>${i}</span>`),o=be("input","","",{type:"range",min:0,max:100,value:(e-t)/(n-t)*100}),a=null;return o.addEventListener("input",()=>{a===null&&(a=1,Ws()),s(t+(n-t)*o.value/100),ji("pet")}),o.addEventListener("change",()=>{a=null}),r.append(o),r};function rv(){let i=[],e=(r,o)=>Qi(()=>{j[r]=o}),t=j.paper>0;i.push(yt(Q("starter"),Yn([be("button","opt mine",`<svg viewBox="0 0 52 42"><path d="M8 13h9l4-6h10l4 6h9v22H8z"/><circle cx="26" cy="23" r="7"/></svg>${Q("myrental")}`,{onclick:pv}),...zl.map(r=>be("button","opt",`<svg viewBox="0 0 52 42">${Vh[r.shape]}</svg>${r.label[qt()?1:0]}`,{onclick:()=>{let o=Us(r);es({...o,pet:Gs?j.pet:o.pet,name:j.name})}})),be("button","opt",`<svg viewBox="0 0 52 42"><path d="M26 10v22M15 21h22"/></svg>${Q("bare")}`,{onclick:()=>{es({...j,items:[]})}})]))),i.push(yt(Q("shape"),Yn(Object.keys(vt).map(r=>be("button","opt",`<svg viewBox="0 0 52 42">${Vh[r]}</svg>${Q(r)}`,{...bn(j.shape===r),onclick:()=>{if(r===j.shape)return;Ws(),j.shape=r;let o=cf(j);xt=null,r==="attic"&&(j.curtain=0),nt.replan(j),ji(),Xs(),o.length&&Kn(Q("lost",o.map(a=>ks(a.k)).join(qt()?"\u3001":", "))),ht()}}))))),i.push(yt(Q("walls"),Hf(j.wall,r=>{e("wall",r),ht()})));let n=yt(Q("paper"),Vf(6,"p",j.paper,rp,r=>{e("paper",r),ht()}));n.style.cssText=`--a:${j.wall};--b:${j.wall2}`,i.push(n),t&&i.push(yt(Q("second"),Hf(j.wall2,r=>{e("wall2",r),ht()})));let s=yt(Q("floor"),Vf(5,"f",j.floor,op,r=>{Qi(()=>{j.floor=r,xo[r].includes(j.floorc)||(j.floorc=xo[r][1])}),ht()}));return s.style.cssText=`--a:${j.floorc}`,i.push(s,yt(Q("floorc"),ts(xo[j.floor],j.floorc,r=>{e("floorc",r),ht()},Q("floorc")))),j.shape!=="attic"&&i.push(yt(Q("curtains"),Yn([be("button","opt",Q("none"),{...bn(!j.curtain),style:"justify-content:center;min-width:64px",onclick:()=>{e("curtain",0),ht()}}),...ts(Ol.slice(0,12),j.curtain,r=>{e("curtain",r),ht()},Q("curtains")).children]))),i.push(yt(Q("about"),be("p","small",Q("concept")))),i}var ov=["cheap","rest","work","store","light","green","wall","floor","small","pet"],qi=!1,Gf=["ball","mug","candle","books","flowers","pouf","rugrect","lantern","printpet","bunny","monstera","ruground","teddy","printsun","stringlights","tablelamp"];function av(){if(xt&&Jn(xt))return lv(Jn(xt));let i=[],e=be("div","tags");e.append(...ov.map(n=>be("button","",Q("c_"+n),{...bn(Ur===n&&!(qi&&!on())),onclick:()=>{Ur=n,qi=!1,ht()}}))),i.push(e),j.items.length||(qi=!1),!on()&&j.items.length&&e.append(be("button","",Q("in_room"),{...bn(qi),onclick:()=>{qi=!0,ht()}}));let t=be("div","grid");if(t.append(...Object.keys(ze).filter(n=>Ur==="cheap"?Pf.includes(n):ze[n].cat===Ur).sort((n,s)=>Ur==="cheap"?Gf.indexOf(s)-Gf.indexOf(n):0).map(n=>be("button","tile",Jl(n)+ks(n)+`<small>${Zl(n)}</small>`,{"aria-label":Q("add")+": "+ks(n)+", "+Zl(n),onclick:()=>ip(n)}))),(on()||!qi)&&i.push(yt("",t)),j.items.length&&(on()||qi)){let n=be("div","list");n.append(...j.items.map(s=>be("button","",ks(s.k),{onclick:()=>Dn(s.id)}))),i.push(yt(on()?Q("in_room"):"",n),yt("",be("button","line",Q("empty"),{onclick:()=>{es({...j,items:[]}),rn="things",ht()}})))}return i}function lv(i){let e=ze[i.k],t=[],n=be("div","edit",`<h2>${ks(i.k)}</h2>`);n.append(be("button","solid",Q("done"),{onclick:()=>Dn(null)})),t.push(n);let s=be("div","row");e.kind!=="wall"&&!(e.round&&!["armchair","pouf","monstera","plant","petbed","coffee"].includes(i.k))&&s.append(be("button","line",Q("turn"),{onclick:()=>{tp(),ht()}})),(e.rest||e.feed)&&s.append(be("button","line",Q("send",Mo()),{onclick:()=>{nt.send(i.x,(i.y||0)+(e.mount||0),i.z,i.id)||Kn(Q("cannot",Mo()))}})),e.toy&&s.append(be("button","line",Q("send",Mo()),{onclick:()=>nt.throwBall(i.id)})),s.append(be("button","line",Q("remove"),{onclick:np})),Jt?.items.some(a=>a.id===i.id&&a.k===i.k)?s.append(be("span","own",Q("yours"))):s.append(be("a","line buy",`${Q("view")} \xB7 ${Zl(i.k)}`,{href:sp(i)})),t.push(yt("",s));let r=a=>kl.includes(a)||a==="#8a4f2d",o=(a,h)=>{let c=r(a)?[...kl,...Ol]:[...Ol,...kl];return[...new Set([a,...c])]};return t.push(yt(Q("colour"),ts(o(e.A),i.a,a=>{Qi(()=>{i.a=a}),ht()}))),e.B&&t.push(yt(Q("colour2"),ts(o(e.B),i.b,a=>{Qi(()=>{i.b=a}),ht()},Q("colour2")))),t.push(be("p","small",Q("movehint"))),t}var Wf=["#f4efe6","#ecdcc0","#dcb37c","#c98a3c","#a8622c","#7a5c44","#4f3022","#26221f","#8d8274","#a7a39b","#71767e"],cv=["#c79a30","#c96f2a","#a9b04a","#6f9440","#5f93c4","#7a5526","#3b2012"],Gs=!1,Yi=i=>{Gs=!0,Qi(i,"pet")};function hv(){let i=j.pet,e=[],t=be("input","field","",{maxlength:18,value:j.pet.name||"",placeholder:Q("namepet"),"aria-label":Q("name"),autocomplete:"off",spellcheck:"false"}),n=!0;t.addEventListener("input",()=>{n&&(Ws(),n=!1),Gs=!0,j.pet.name=t.value,Co()}),e.push(yt(on()?Q("kind"):Q("type"),Yn(Dr.map(r=>be("button","tile",Jl(r+"0")+Q(r),{...bn(i.kind===r),onclick:()=>{r!==i.kind&&(Yi(()=>{j.pet={...Xn[r][0][2],name:i.name}}),nt.replan(j,r),nt.step(.01),ht())}}))))),e.push(yt(Q("coats"),Yn(Xn[i.kind].map(([r,o,a],h)=>be("button","tile",Jl(i.kind+h)+(qt()?o:r),{style:"width:96px",onclick:()=>{Yi(()=>{j.pet={...a,name:i.name}}),ht()}}))))),e.push(yt(Q("name"),t));let s=(r,o)=>yt(Q(r==="wh"?"white":r),ts([...new Set([i[r],...o])].sort((a,h)=>o.indexOf(a)-o.indexOf(h)),i[r],a=>{Yi(()=>{i[r]=a}),ht()},Q(r)));return e.push(be("div","edit",`<h2>${Q("own")}</h2>`),s("base",Wf)),e.push(yt(Q("pattern"),Yn([0,1,2,3,4,5].map(r=>be("button","opt",Q("n"+r),{...bn(i.pattern===r),style:"justify-content:center;min-width:70px",onclick:()=>{Yi(()=>{i.pattern=r,i.mark===i.base&&(i.mark="#26221f")}),ht()}})).concat(i.pattern||i.wh?be("button","opt",Q("shuffle"),{style:"justify-content:center;text-decoration:underline",onclick:()=>Yi(()=>{i.seed=1+Math.floor(Math.random()*400)})}):[])))),i.pattern&&e.push(s("mark",Wf)),e.push(yt(Q("build"),Vl(Q("white"),i.wh,0,1,r=>{Gs=!0,i.wh=Math.round(r*100)/100}),Vl(Q("pale"),i.under,0,1,r=>{i.under=r}),Vl(Q("fur"),i.fur,.7,2,r=>{i.fur=r}),Vl(Q("chub"),i.chub,0,1.3,r=>{i.chub=r}))),e.push(yt(Q("eyes"),ts(cv,i.eye,r=>{Yi(()=>{i.eye=r}),ht()},Q("eyes")),Yn([be("button","opt",Q("odd"),{...bn(i.eye2),style:"justify-content:center",onclick:()=>{Yi(()=>{i.eye2=i.eye2?null:i.eye==="#5f93c4"?"#c79a30":"#5f93c4"}),ht()}})]))),e}var Xf={};function uv(i){let e=i.filter(r=>r.matches(".g")&&r.querySelector("h2")),t=e.map(r=>r.querySelector("h2").textContent),n=Math.max(0,t.indexOf(Xf[rn])),s=be("div","tags");return s.append(...t.map((r,o)=>be("button","",r,{...bn(o===n),onclick:()=>{Xf[rn]=r,ht()}}))),e[n].removeChild(e[n].querySelector("h2")),[s,e[n]]}var qf="";function ht(){let i=we("#body"),e=qf===rn+(xt||""),t=o=>o.className+(o.previousElementSibling?.textContent||o.parentNode.className),n=new Map(e?Ao("#body .strip,#body .tags,#body .grid").map(o=>[t(o),o.scrollLeft]):[]),s=e?i.scrollTop:0;qf=rn+(xt||""),we("#tabs").replaceChildren(...["room","things","pet"].map(o=>be("button","",Q(o),{role:"tab","aria-selected":rn===o,onclick:()=>{rn=o,xt&&(xt=null,Le.select(null)),o==="pet"?(Zh((on()?2.5:2.3)*Xi[j.pet.kind].scale**.6),jh()):Vt==="pet"&&Xs(),ht()}})));let r=rn==="room"?rv():rn==="things"?av():hv();i.replaceChildren(...on()||rn==="things"?r:uv(r)),i.scrollTop=s,Ao("#body .strip,#body .tags,#body .grid").forEach(o=>{o.scrollLeft=n.get(t(o))||0;let a=o.querySelector("[aria-pressed=true]");if(a){let h=a.getBoundingClientRect(),c=o.getBoundingClientRect();(h.right>c.right-20||h.left<c.left)&&(o.scrollLeft+=h.left-c.left-(c.width-h.width)/2)}})}function Io(){document.documentElement.lang=qt()?"zh-CN":"en",we("#lang").textContent=Q("lang");for(let e of["undo","dice","photo","share"])we("#"+e).innerHTML=Bf(e),we("#"+e).title=Q(e),we("#"+e).setAttribute("aria-label",Q(e));let i=we("#sound");i.innerHTML=Bf(Ci.on?"on":"off"),i.setAttribute("aria-label",Q("sound")),i.setAttribute("aria-pressed",Ci.on),we("#hour").setAttribute("aria-label",Q("time")),we("#beforeb").textContent=Q("before"),Qh(),we("#toggle").textContent=Q(document.body.classList.contains("watch")?"show":"hide"),we("#mine").textContent=Q("mine"),we("#visit p").textContent=j.name.trim()?Q("visiting",j.name.trim()):Q("visitany"),we("[data-s=room]").textContent=Q("wholeroom"),we("[data-s=pet]").textContent=Q("closeup"),we("#savepic").textContent=Q("save"),we("#sendpic").textContent=Q("sendpic"),we("#closepic").textContent=Q("close"),Zf(),Ht||ht()}we("#lang").onclick=()=>{Oh(!qt()),ui.set("lang",qt()?"zh":"en"),Io()};we("#sound").onclick=()=>{Ci.toggle(),Io()};we("#undo").onclick=()=>{let i=yo.pop();if(!i)return;let[e,t]=i.split("|"),n=Ti(e);n&&es(n,!0,t?Ti(t):null)};we("#dice").onclick=()=>{if(rn==="pet"){Yi(()=>{j.pet={...Uh(),name:j.pet.name}}),nt.replan(j,j.pet.kind),ht();return}let i=Tf();i.name=j.name,Gs&&(i.pet=j.pet),es(i)};we("#toggle").onclick=()=>{document.body.classList.toggle("watch"),xt&&(xt=null,Le.select(null),ht());let i=Vt;Xs(),i==="pet"&&zs()&&rn==="pet"&&Zh(2.3),Io()};{let i=null,e=we("#panel");e.addEventListener("touchstart",t=>{let n=t.touches[0];i=on()||t.target.closest("#bar,input")||we("#body").scrollTop>0?null:[n.clientX,n.clientY]},{passive:!0}),e.addEventListener("touchmove",t=>{if(!i)return;let n=t.touches[0],s=n.clientX-i[0],r=n.clientY-i[1];Math.abs(s)>14&&Math.abs(s)>r?i=null:r>54&&(i=null,we("#toggle").click())},{passive:!0})}{let i=we("#title"),e=!0;i.addEventListener("focus",()=>{e=!0}),i.addEventListener("input",()=>{e&&(Ws(),e=!1),j.name=i.value,Co(),we("#name").classList.toggle("blank",!i.value.trim()),document.title=i.value.trim()?i.value.trim()+" \xB7 Homebody":"Homebody"}),i.addEventListener("keydown",t=>{(t.key==="Enter"||t.key==="Escape")&&i.blur()})}var qn=.4;we("#hour").oninput=i=>{qn=i.target.value/100,j.hour=qn,Co()};var dv=()=>location.origin+location.pathname+"#r="+Ei(j);we("#share").onclick=async()=>{let i=dv();try{await navigator.clipboard.writeText(i),Kn(Q("copied"))}catch{prompt(Q("copythis"),i)}};we("#mine").onclick=()=>{Ht=!1,document.body.classList.remove("guest"),we("#visit").hidden=!0,history.replaceState(null,"",location.pathname+location.search);let i=Ti(ui.get("room")||"");es(i||Us(zl[0]),!0,Ti(ui.get("before")||"")),Io()};we("#bagb").onclick=iv;we("#beforeb").onclick=()=>eu(!Ki);var fv=["side1","side2","side3"],$n=[null,null,null],Ji=!1,yn=null;function pv(){$n=[null,null,null],Ji=!1;let i=we("#snapd");tu(),i.open||i.showModal()}var ap=()=>{we("#snapd").close()};function tu(){let i=we("#snapd"),e=$n.filter(Boolean).length,t=be("div","slots");fv.forEach((n,s)=>{let r=be("label","slot"+($n[s]?" full":""),$n[s]?`<img src="${$n[s].url}" alt="">`:`<b>${s+1}</b>`),o=be("input","","",{type:"file",accept:"image/*",multiple:"","aria-label":Q(n)});o.addEventListener("change",()=>mv([...o.files],s)),r.append(o,be("span","",Q(n))),t.append(r)}),i.replaceChildren(be("h2","",Q("showroom")),be("p","",Q("showroom2")),t,be("button","solid big",Q(e===3?"readthem":"usesample"),{onclick:()=>e===3?lp():gv()}),be("button","",Q("close"),{onclick:ap}),be("p","note",Q("private")))}async function mv(i,e){for(let t of i.slice(0,3))try{let n=URL.createObjectURL(t),s=new Image;for(s.src=n,await s.decode();$n[e]&&i.length>1&&$n.some(r=>!r);)e=(e+1)%3;$n[e]={url:n,im:s},e=(e+1)%3}catch{Kn(Q("badphoto")),we("#snapd").append(be("p","note bad",Q("badphoto")));return}tu()}async function gv(){Ji=!0;try{$n=await Promise.all([1,2,3].map(async i=>{let e=new Image,t=`assets/sample/${i}.jpg`;return e.src=t,await e.decode(),{url:t,im:e}}))}catch{Ji=!1;return}tu(),await nu(ci?0:700),lp()}var nu=i=>new Promise(e=>setTimeout(e,i));async function lp(){let i=we("#snapd"),e=[],t=be("div","reads");i.replaceChildren(be("h2","",Q("reading")),t);for(let s of $n){let o=Math.max(8,Math.round(64*s.im.naturalHeight/s.im.naturalWidth)),a=document.createElement("canvas");a.width=64,a.height=o;let h=a.getContext("2d",{willReadFrequently:!0});h.drawImage(s.im,0,0,64,o);let c=Nf(h.getImageData(0,0,64,o).data,64,o);e.push(c);let u=zh([c]),d=be("div","read",`<img src="${s.url}" alt=""><i style="--c:${u.wall[0]||"#ddd"}"></i><i style="--c:${u.floor[0]||"#a88"}"></i><span>${Q(c.window?"sawwindow":"sawwall")}</span>`);t.append(d),await nu(ci||Os?60:900)}let n=zh(e);yn={shape:Ji?In.shape:n.windows>2?"long":"square",walls:n.wall.length?n.wall:["#e6dfd0"],floors:n.floor.length?n.floor:["#a08566"],things:new Set(Ji?In.items.map(s=>s[0]):["bed","wardrobe","desk","chair"])},yn.wall=yn.walls[0],yn.floorc=yn.floors[0],Ji&&(yn.walls=[In.wall,...yn.walls].slice(0,3),yn.floors=[In.floorc,...yn.floors].slice(0,3),yn.wall=In.wall,yn.floorc=In.floorc),Xl()}function Xl(){let i=we("#snapd"),e=yn,t=i.scrollTop,n=s=>()=>{s(),Xl()};i.replaceChildren(be("h2","",Q("isthis")),be("p","",Q(Ji?"isthis_s":"isthis2")),yt(Q("shape"),Yn(Object.keys(vt).map(s=>be("button","opt",`<svg viewBox="0 0 52 42">${Vh[s]}</svg>${Q(s)}`,{...bn(e.shape===s),onclick:n(()=>{e.shape=s})})))),be("div","two"),yt(Q("inside"),(()=>{let s=be("div","list wrap");return s.append(...Fh.map(r=>be("button","",ks(r),{...bn(e.things.has(r)),onclick:n(()=>{e.things.has(r)?e.things.delete(r):e.things.add(r)})}))),s})()),be("button","solid big",Q("buildit"),{onclick:xv})),i.querySelector(".two").append(yt(Q("walls"),ts(e.walls,e.wall,s=>{e.wall=s,Xl()},Q("walls"))),yt(Q("floor"),ts(e.floors,e.floorc,s=>{e.floorc=s,Xl()},Q("floor")))),i.scrollTop=t}async function xv(){let i=yn,e=Ji&&i.shape===In.shape&&i.things.size===In.items.length&&In.items.every(o=>i.things.has(o[0])),t=e?{...Us(In),wall:i.wall,wall2:Nh(i.wall),floorc:i.floorc}:Rf({shape:i.shape,wall:i.wall,floorc:i.floorc,things:Fh.filter(o=>i.things.has(o))});t.pet=Gs?j.pet:t.pet,t.name=j.name,t.hour=.34,ap(),$n.forEach(o=>o?.url.startsWith("blob:")&&URL.revokeObjectURL(o.url));let n=t.items,s=es({...t,items:[]}),r=qh;for(let o of n){if(await nu(Os||ci?30:420),r!==qh||j.items.some(a=>a.id===o.id))return;j.items.push(o),Le.sync(j).then(()=>Le.touch()),Ci.play("land")}Jt=Ti(Ei(j)),rn="things",Ur="cheap",qi=!1,ji(),ht(),Kn(Q("yournow"),4800)}var qh=0,iu=null;function su(i){let n={c:{...St,t:[...St.t]},g:{...at,t:[...at.t]},view:Vt,fx:So,fy:wo,fz:Vs,sel:xt,lod:Yl};if(Le.select(null),Nt={w:1080,h:1440,pet:i==="pet"},nt.look(Wh()),Le.r.setPixelRatio(1),Le.r.setSize(1080,1440,!1),Le.cam.aspect=1080/1440,pt?.setPx(1440),i==="pet")Zh(1.75*Xi[j.pet.kind].scale**.8+.1,!0);else{Vt="room";let p=vt[j.shape];at.t=[0,p.H*.36,0],at.a=Zn(((n.view==="room"?n.g.a:44)%360+360)%360,0,360),at.e=n.view==="room"?Zn(n.g.e,14,48):25,at.d=Kl()*.98}bo(1,!0),nt.stroke(Wh());for(let p=0;p<24;p++)nt.step(.05);nt.events.length=0;let s=0;do Yh(.02),bo(1,!0),Le.frame(.1,60);while(Le.busy&&s++<40);nt.pet.shut=0,Yh(.02),cp(!0),bo(1,!0),Le.frame(.3,60);let r=document.createElement("canvas");r.width=1080,r.height=1440;let o=r.getContext("2d");o.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--bg"),o.fillRect(0,0,1080,1440),o.drawImage(Le.r.domElement,0,0,1080,1440);let a=i==="pet",h=getComputedStyle(document.documentElement).getPropertyValue("--on");a&&(o.fillStyle="#fbfaf3",o.fillRect(0,1250,1080,190),h="#561a24"),o.fillStyle=h,o.textBaseline="alphabetic";let c='Caprasimo,"PingFang SC","Noto Sans SC",serif',u=j.name.trim(),d=112;do o.font=`400 ${d}px ${c}`,d-=4;while(o.measureText(u).width>1080-(a?330:130)&&d>40);return o.fillText(u,62,a?1345+d*.32:150),o.font=`400 34px ${c}`,o.textAlign="right",o.fillText("Homebody",1018,a?1357:1382),Nt=null,St=n.c,at=n.g,Vt=n.view,So=n.fx,wo=n.fy,Vs=n.fz,Fr(),xt&&Le.select(new Set([xt])),Ao(".shots button").forEach(p=>p.setAttribute("aria-pressed",p.dataset.s===i)),new Promise(p=>r.toBlob(f=>{iu=f;let g=we("#pic img");g.src&&URL.revokeObjectURL(g.src),g.src=URL.createObjectURL(f),g.alt=u||"Homebody",p()},"image/jpeg",.93))}we("#photo").onclick=async()=>{await su(Vt==="pet"?"pet":"room"),we("#pic").showModal()};Ao(".shots button").forEach(i=>i.onclick=()=>su(i.dataset.s));we("#closepic").onclick=()=>we("#pic").close();var _v=()=>new File([iu],"homebody.jpg",{type:"image/jpeg"});we("#savepic").onclick=()=>{let i=document.createElement("a");i.href=URL.createObjectURL(iu),i.download="homebody.jpg",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),4e3)};try{we("#sendpic").hidden=!navigator.canShare?.({files:[new File([""],"a.jpg",{type:"image/jpeg"})]})}catch{we("#sendpic").hidden=!0}we("#sendpic").onclick=()=>navigator.share({files:[_v()]}).catch(()=>{});var vn=0,ob=new z;function Yh(i){if(!pt)return;vn+=i;let e=nt.pet;if(pt.group.visible=!e.out&&!pt.hidden,e.out||pt.hidden)return;let t=j.pet.kind!=="cat",n={},s=e.look[0],r=e.look[1],o=Math.min(1,e.joy*1.4),a=1-e.walk,h=e.b==="curl";n.neck=[r*.4,s*.42,0],n.head=[r*.6,s*.58,o*(t?13:7)*Math.sin(vn*(t?.9:.8)+.6)],n.spine=[(h?1.3:.8)*Math.sin(vn*(h?1.5:2.2))*a,0,0];let c=t?o*24+(e.walk>.3?7:0)+(e.fast||e.pose==="play"?16:0)+(h?0:2.5):0;for(let f=0;f<6;f++)n["t"+f]=t?[0,c*Math.sin(vn*13-f*.5)*(f<3?1:.5),0]:[0,f<2?0:(o>.3?14:6)*Math.sin(vn*(o>.3?1.5:.9)-f*.7)*a*(h?.12:1),0];let u=Math.max(0,Math.sin(vn*.73)*Math.sin(vn*2.9)-.86)*90;if(n.earL=[0,u,-u*.6],n.earR=[0,-u*.4,u*.3],j.pet.kind==="spaniel"){let f=e.walk*5*Math.sin(e.phase*12.57);n.earL=[f,0,e.walk*4+o*4],n.earR=[f,0,-e.walk*4-o*4]}let d=e.mode==="rest"?1:e.mode==="pose"?e.t:0;if(e.pose==="eat"&&d&&(n.neck=[(38+3*Math.sin(vn*7))*d,0,0],n.head=[(20+5*Math.sin(vn*7+1))*d,0,0]),e.pose==="play"&&d&&(n.root=[0,5*Math.sin(vn*11)*d,0]),e.b==="groom"&&e.mode==="rest"&&(n.head=[7*Math.sin(vn*5.2),2*Math.sin(vn*2.6),0],n.pfL=[9*Math.sin(vn*5.2+1),0,0]),e.pitch&&(n.root=[e.pitch,0,0]),e.walk>0&&e.b==="stand"&&e.t>=1)pt.mix("stand",{walk:e.phase},e.walk,n,e.shut);else{let f=e.t*e.t*(3-2*e.t);pt.mix(e.a,e.b,e.mode==="jump"||e.mode==="land"?e.t:f,n,e.shut)}let p=pt.scale;pt.group.position.set(e.x,e.y,e.z),pt.group.rotation.y=e.ry,Le.petLight([e.x,e.y+.16*p,e.z]),Le.S.uPet.value.set(e.x,e.y,e.z,e.ry),Le.S.uPetR.value.set((e.b==="curl"?.15:.085)*p,(e.b==="curl"?.15:.17)*p);for(let[f,g]of nt.balls){let _=Le.things.get(f);if(_){if(_.mesh.position.set(g.x,0,g.z),g.vx||g.vz){_.mesh.position.y=0;let m=Ln(Math.cos(g.ax),0,-Math.sin(g.ax)),l=new $t().setFromAxisAngle(m,Math.hypot(g.vx,g.vz)*i/.055);_.mesh.quaternion.premultiply(l);let T=Ln(0,.055,0).applyQuaternion(_.mesh.quaternion);_.mesh.position.set(g.x-T.x,.055-T.y,g.z-T.z),_.rolling=!0}else if(_.rolling){let m=Ln(0,.055,0).applyQuaternion(_.mesh.quaternion);if(_.mesh.position.set(g.x-m.x,.055-m.y,g.z-m.z),_.wasRoll!==f+g.x){_.wasRoll=f+g.x;let l=Jn(f);l&&(l.x=g.x,l.z=g.z,Co()),Le.touch()}}}}}function cp(i){if(!pt)return;let e=(Nt?Nt.h:hi*Wl)*Vs/(2*Math.tan(Le.cam.fov*Zi/2)),t=e/Le.cam.position.distanceTo(pt.group.position)*.25*pt.scale,n=Zn(t/(Ro&&!i?300:360),.16,1);pt.hair.geometry.instanceCount=Math.floor(pt.full.h*n)}var Bs=[[0,"#d9e0b4","#561a24"],[.42,"#cdd8a0","#561a24"],[.6,"#e9bf94","#561a24"],[.74,"#a8636a","#fdf3e2"],[.88,"#47192a","#f6e6cf"],[1,"#36121f","#f6e6cf"]],Yf=-1;function vv(i){if(Math.abs(i-Yf)<.002)return;Yf=i;let e=0;for(;e<Bs.length-2&&Bs[e+1][0]<i;)e++;let t=Zn((i-Bs[e][0])/(Bs[e+1][0]-Bs[e][0]),0,1),n="#"+new Ue(Bs[e][1]).lerp(new Ue(Bs[e+1][1]),t).getHexString(),s=document.documentElement.style;s.setProperty("--bg",n),s.setProperty("--on",i>.7?"#fbeeda":"#561a24"),we("meta[name=theme-color]").content=n}var Pn=-1,To=0,Hh=0,Gl=0;function ql(i,e=!0){nt.night=Pn>.7?1:0,nt.sun=Le.S.uSunDir.value.toArray(),Math.abs(qn-Pn)>5e-4&&(Pn=Pn<0||Os?qn:Pn+(qn-Pn)*(1-Math.exp(-i*7)),Math.abs(qn-Pn)<.001&&(Pn=qn),Le.setHour(Pn),vv(Pn)),nt.step(i),Yh(i),bo(i),cp();for(let n of nt.events.splice(0))Ci.play(n,j.pet.kind!=="cat");let t=nt.pet;Ci.run(i,{purr:t.purr,night:Pn,walk:t.walk,phase:t.phase,dog:j.pet.kind!=="cat"}),e&&Le.frame(i)}function $h(i){requestAnimationFrame($h);let e=Math.min(.1,(i-To)/1e3);To=i,!(document.hidden||we("#pic").open)&&(ql(e),!ci&&!Le.busy&&(Gl++,Hh+=e,Gl>=50&&(Hh/Gl>.034&&Yl>.55&&(Yl*=.82,Fr()),Gl=0,Hh=0)))}async function yv(){let i=we("#load"),e=n=>{i.querySelector(".msg").textContent=Q(n)},t=n=>{i.querySelector("b").style.transform=`scaleX(${n})`};e("loading");try{let n=document.createElement("canvas").getContext("webgl2");if(!n||sn.has("flat")||!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float"))throw 0;n.getExtension("WEBGL_lose_context")?.loseContext()}catch{e("no3d"),i.querySelector("i").remove();let n=new Image;n.src="assets/still.jpg",n.alt="",i.append(n,be("p","small",Q("concept"))),Ao("header nav,#toggle,#panel").forEach(s=>s.hidden=!0);return}try{af(await(await fetch("./assets/items.json"+Ff)).json()),t(.15);let n=location.hash.match(/#r=([\w-]+)/),s=n&&Ti(n[1]),r=Ti(ui.get("room")||"");j=s||r||Us(zl[Zn(+(sn.get("start")||0),0,2)]),Gs=!!r,Jt=r&&!s?Ti(ui.get("before")||""):null,Ht=!!s&&Ei(s)!==ui.get("room"),nt=wf({room:j,kind:j.pet.kind,seed:sn.has("seed")?+sn.get("seed"):Date.now()&65535,calm:Os}),Le=await xf(Mn,{small:Ro,film:ci,v:Ff}),t(.35),qn=sn.has("hour")?+sn.get("hour"):j.hour,we("#hour").value=qn*100,document.body.classList.toggle("guest",Ht),we("#visit").hidden=!Ht,Io();let o=0;await Promise.all([Le.sync(j),Gh(),document.fonts.load("400 40px Caprasimo"),...j.items.map(c=>Le.model(c.k).then(()=>t(.35+.6*++o/j.items.length)))]),nt.replan(j);let a=sn.get("add");if(a&&Object.hasOwn(ze,a)&&!Ht&&(history.replaceState(null,"",location.pathname),ip(a)),Xs(),St={...at,t:[...at.t]},Fr(),!Os&&!ci&&!nt.pet.out){let c=nt.pet;St={t:[c.x,c.y+.2,c.z],a:62,e:12,d:3.4},Nr=.1}bo(1,!0),St.d+=0,t(1);let h=on();addEventListener("resize",()=>{Fr(),on()!==h&&(h=on(),Ht||ht()),Vt==="room"&&(at.d=Kl())}),Mn.addEventListener("webglcontextlost",c=>c.preventDefault()),Mn.addEventListener("webglcontextrestored",()=>location.reload()),addEventListener("pageshow",c=>{c.persisted&&location.reload()}),document.addEventListener("visibilitychange",()=>{Ci.pause(document.hidden),To=performance.now(),document.hidden||(Fr(),Le.touch())}),addEventListener("hashchange",()=>location.reload()),ci?Object.assign(window,{THUMBS:Xh,COATS:Xn,CAT:ze,hb:{makeRoom:Us,RENTAL:In,get before(){return Jt},findSpace:oi,setHour(c){qn=c,Pn=-1},ready:async()=>{for(await Le.sync(j),await Gh();!pt||pt.kind!==j.pet.kind;)await new Promise(c=>setTimeout(c,20))},world:Le,life:nt,get room(){return j},get pet(){return pt},petKind:()=>pt?.kind,tick:ql,replace:es,choose:Dn,c:St,snap:su,cam(c){Object.assign(at,c),St={...at,t:[...at.t]},Vt=c.view||"free"},settle(c=12){for(let u=0;u<c;u++)ql(.09,!1);Le.settleNow(),ql(.01)},go(){To=performance.now(),requestAnimationFrame($h)}}}):(To=performance.now(),requestAnimationFrame($h)),ci?i.remove():setTimeout(()=>i.classList.add("off"),250),window.ready=!0,!r&&!s&&setTimeout(()=>Kn(Q("hint"),5200),Os?800:3200)}catch(n){console.error(n),e("failed");let s=i.querySelector("button");s.hidden=!1,s.textContent=Q("retry"),s.onclick=()=>location.reload()}}yv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
