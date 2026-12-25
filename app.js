var yu=0,Ac=1,Mu=2;var Zr=1,bu=2,Yn=3,Jt=0,Yt=1,At=2,pi=0,$i=1,Rc=2,Cc=3,Ic=4,ba=5,Xn=100,Su=101,wu=102,Eu=103,Tu=104,Au=200,as=201,Ru=202,Cu=203,qo=204,Yo=205,Iu=206,Pu=207,Lu=208,Du=209,Uu=210,Nu=211,Fu=212,Bu=213,Ou=214,Sa=0,wa=1,Ea=2,Zi=3,Ta=4,Aa=5,Ra=6,Ca=7,Pc=0,ku=1,zu=2,Nn=0,Hu=1,Vu=2,Gu=3,Wu=4,Xu=5,Ia=6,qu=7,gc="attached",Yu="detached",Lc=300,ls=301,cs=302,Pa=303,La=304,Jr=306,qs=1e3,Ai=1001,$o=1002,kt=1003,$u=1004;var Kr=1005;var an=1006,Da=1007;var $n=1008;var Fn=1009,Dc=1010,Uc=1011,or=1012,Ua=1013,Zn=1014,Bn=1015,Pi=1016,Na=1017,Fa=1018,ar=1020,Nc=35902,Fc=35899,Bc=1021,Oc=1022,fn=1023,Ys=1026,lr=1027,kc=1028,Ba=1029,zc=1030,Oa=1031;var ka=1033,jr=33776,Qr=33777,eo=33778,to=33779,za=35840,Ha=35841,Va=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,fl=36285,dl=36286;var Dr=2300,Zo=2301,Wo=2302,xc=2400,_c=2401,vc=2402;var Zu=3200,pl=3201;var Hc=0,Ju=1,mi="",on="srgb",Ji="srgb-linear",Ur="linear",ht="srgb";var Yi=7680;var yc=519,Ku=512,ju=513,Qu=514,Vc=515,ef=516,tf=517,nf=518,sf=519,Mc=35044;var no="300 es",Pn=2e3,Nr=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Jo=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Fd(i,e){return(i%e+e)%e}function Vl(i,e,t){return(1-t)*i+t*e}function Tr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(f!==_||h!==p||c!==d||u!==g){let m=1-a,l=h*p+c*d+u*g+f*_,T=l>=0?1:-1,b=1-l*l;if(b>Number.EPSILON){let P=Math.sqrt(b),R=Math.atan2(P,l*T);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let M=a*T;if(h=h*m+p*M,c=c*m+d*M,u=u*m+g*M,f=f*m+_*M,m===1-a){let P=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=P,c*=P,u*=P,f*=P}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*f+h*d-c*p,e[t+1]=h*g+u*p+c*f-a*d,e[t+2]=c*g+u*d+a*p-h*f,e[t+3]=u*g-a*f-h*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=h(n/2),d=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"YXZ":this._x=p*u*f+c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"ZXY":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f-p*d*g;break;case"ZYX":this._x=p*u*f-c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f+p*d*g;break;case"YZX":this._x=p*u*f+c*d*g,this._y=c*d*f+p*u*g,this._z=c*u*g-p*d*f,this._w=c*u*f-p*d*g;break;case"XZY":this._x=p*u*f-c*d*g,this._y=c*d*f-p*u*g,this._z=c*u*g+p*d*f,this._w=c*u*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gl.copy(this).projectOnVector(e),this.sub(Gl)}reflect(e){return this.sub(Gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new z,Wh=new qt,Ze=class i{constructor(e,t,n,s,r,o,a,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c)}set(e,t,n,s,r,o,a,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],g=n[8],_=s[0],m=s[3],l=s[6],T=s[1],b=s[4],M=s[7],P=s[2],R=s[5],w=s[8];return r[0]=o*_+a*T+h*P,r[3]=o*m+a*b+h*R,r[6]=o*l+a*M+h*w,r[1]=c*_+u*T+f*P,r[4]=c*m+u*b+f*R,r[7]=c*l+u*M+f*w,r[2]=p*_+d*T+g*P,r[5]=p*m+d*b+g*R,r[8]=p*l+d*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*h-u*r,d=c*r-o*h,g=t*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(u*t-s*h)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*h-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-s*c,s*h,-s*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Ze;function Gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=$s("canvas");return i.style.display="block",i}var Xh={};function Zs(i){i in Xh||(Xh[i]=!0,console.warn(i))}function of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var it=Bd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=$s("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,Js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,ql=new z,Kt=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=an,o=$n,a=fn,h=Fn,c=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=cr(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Lc;Kt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],f=h[8],p=h[1],d=h[5],g=h[9],_=h[2],m=h[6],l=h[10];if(Math.abs(u-p)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,P=(l+1)/2,R=(u+p)/4,w=(f+_)/4,I=(g+m)/4;return b>M&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=w/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-_)/T,this.z=(p-u)/T,this.w=Math.acos((c+d+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ki=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),So.subVectors(this.max,Ar),Ds.subVectors(e.a,Ar),Us.subVectors(e.b,Ar),Ns.subVectors(e.c,Ar),yi.subVectors(Us,Ds),Mi.subVectors(Ns,Us),Gi.subVectors(Ds,Ns);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Gi.z,Gi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Gi.z,0,-Gi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Gi.y,Gi.x,0];return!Yl(t,Ds,Us,Ns,So)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Ds,Us,Ns,So))?!1:(wo.crossVectors(yi,Mi),t=[wo.x,wo.y,wo.z],Yl(t,Ds,Us,Ns,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,bo=new ui,Ds=new z,Us=new z,Ns=new z,yi=new z,Mi=new z,Gi=new z,Ar=new z,So=new z,wo=new z,Wi=new z;function Yl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),h=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}var zd=new ui,Rr=new z,$l=new z,Dn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add($l)),this.expandByPoint(Rr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new z,Zl=new z,Eo=new z,bi=new z,Jl=new z,To=new z,Kl=new z,ji=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zl.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=bi.dot(this.direction),h=-bi.dot(Eo),c=bi.lengthSq(),u=Math.abs(1-o*o),f,p,d,g;if(u>0)if(f=o*h-a,p=o*a-h,g=r*u,f>=0)if(p>=-g)if(p<=g){let _=1/u;f*=_,p*=_,d=f*(f+o*p+2*a)+p*(o*f+p+2*h)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+p*(p+2*h)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-h),r),d=p*(p+2*h)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+p*(p+2*h)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zl).addScaledVector(Eo,p),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,h=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,h=(e.min.z-p.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Jl.subVectors(t,e),To.subVectors(n,e),Kl.crossVectors(Jl,To);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,e);let h=a*this.direction.dot(To.crossVectors(bi,To));if(h<0)return null;let c=a*this.direction.dot(Jl.cross(bi));if(c<0||h+c>o)return null;let u=-a*bi.dot(Kl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,h,c,u,f,p,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,c,u,f,p,d,g,_,m)}set(e,t,n,s,r,o,a,h,c,u,f,p,d,g,_,m){let l=this.elements;return l[0]=e,l[4]=t,l[8]=n,l[12]=s,l[1]=r,l[5]=o,l[9]=a,l[13]=h,l[2]=c,l[6]=u,l[10]=f,l[14]=p,l[3]=d,l[7]=g,l[11]=_,l[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*f,g=a*u,_=a*f;t[0]=h*u,t[4]=-h*f,t[8]=c,t[1]=d+g*c,t[5]=p-_*c,t[9]=-a*h,t[2]=_-p*c,t[6]=g+d*c,t[10]=o*h}else if(e.order==="YXZ"){let p=h*u,d=h*f,g=c*u,_=c*f;t[0]=p+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+p*a,t[10]=o*h}else if(e.order==="ZXY"){let p=h*u,d=h*f,g=c*u,_=c*f;t[0]=p-_*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let p=o*u,d=o*f,g=a*u,_=a*f;t[0]=h*u,t[4]=g*c-d,t[8]=p*c+_,t[1]=h*f,t[5]=_*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let p=o*h,d=o*c,g=a*h,_=a*c;t[0]=h*u,t[4]=_-p*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=p-_*f}else if(e.order==="XZY"){let p=o*h,d=o*c,g=a*h,_=a*c;t[0]=h*u,t[4]=-f,t[8]=c*u,t[1]=p*f+_,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Vd)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Si.crossVectors(n,sn),Si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Si.crossVectors(n,sn)),Si.normalize(),Ao.crossVectors(sn,Si),s[0]=Si.x,s[4]=Ao.x,s[8]=sn.x,s[1]=Si.y,s[5]=Ao.y,s[9]=sn.y,s[2]=Si.z,s[6]=Ao.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],g=n[2],_=n[6],m=n[10],l=n[14],T=n[3],b=n[7],M=n[11],P=n[15],R=s[0],w=s[4],I=s[8],S=s[12],y=s[1],D=s[5],O=s[9],W=s[13],q=s[2],E=s[6],C=s[10],F=s[14],N=s[3],H=s[7],K=s[11],te=s[15];return r[0]=o*R+a*y+h*q+c*N,r[4]=o*w+a*D+h*E+c*H,r[8]=o*I+a*O+h*C+c*K,r[12]=o*S+a*W+h*F+c*te,r[1]=u*R+f*y+p*q+d*N,r[5]=u*w+f*D+p*E+d*H,r[9]=u*I+f*O+p*C+d*K,r[13]=u*S+f*W+p*F+d*te,r[2]=g*R+_*y+m*q+l*N,r[6]=g*w+_*D+m*E+l*H,r[10]=g*I+_*O+m*C+l*K,r[14]=g*S+_*W+m*F+l*te,r[3]=T*R+b*y+M*q+P*N,r[7]=T*w+b*D+M*E+P*H,r[11]=T*I+b*O+M*C+P*K,r[15]=T*S+b*W+M*F+P*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],g=e[3],_=e[7],m=e[11],l=e[15];return g*(+r*h*f-s*c*f-r*a*p+n*c*p+s*a*d-n*h*d)+_*(+t*h*d-t*c*p+r*o*p-s*o*d+s*c*u-r*h*u)+m*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+l*(-s*a*u-t*h*f+t*a*p+s*o*f-n*o*p+n*h*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],g=e[12],_=e[13],m=e[14],l=e[15],T=f*m*c-_*p*c+_*h*d-a*m*d-f*h*l+a*p*l,b=g*p*c-u*m*c-g*h*d+o*m*d+u*h*l-o*p*l,M=u*_*c-g*f*c+g*a*d-o*_*d-u*a*l+o*f*l,P=g*f*h-u*_*h-g*a*p+o*_*p+u*a*m-o*f*m,R=t*T+n*b+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=T*w,e[1]=(_*p*r-f*m*r-_*s*d+n*m*d+f*s*l-n*p*l)*w,e[2]=(a*m*r-_*h*r+_*s*c-n*m*c-a*s*l+n*h*l)*w,e[3]=(f*h*r-a*p*r-f*s*c+n*p*c+a*s*d-n*h*d)*w,e[4]=b*w,e[5]=(u*m*r-g*p*r+g*s*d-t*m*d-u*s*l+t*p*l)*w,e[6]=(g*h*r-o*m*r-g*s*c+t*m*c+o*s*l-t*h*l)*w,e[7]=(o*p*r-u*h*r+u*s*c-t*p*c-o*s*d+t*h*d)*w,e[8]=M*w,e[9]=(g*f*r-u*_*r-g*n*d+t*_*d+u*n*l-t*f*l)*w,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*l+t*a*l)*w,e[11]=(u*a*r-o*f*r-u*n*c+t*f*c+o*n*d-t*a*d)*w,e[12]=P*w,e[13]=(u*_*s-g*f*s+g*n*p-t*_*p-u*n*m+t*f*m)*w,e[14]=(g*a*s-o*_*s-g*n*h+t*_*h+o*n*m-t*a*m)*w,e[15]=(o*f*s-u*a*s+u*n*h-t*f*h-o*n*p+t*a*p)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,g=r*f,_=o*u,m=o*f,l=a*f,T=h*c,b=h*u,M=h*f,P=n.x,R=n.y,w=n.z;return s[0]=(1-(_+l))*P,s[1]=(d+M)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(p+l))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+b)*w,s[9]=(m-T)*w,s[10]=(1-(p+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,u=1/o,f=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn,h=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(h)g=r/(o-r),_=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Nr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,h=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(h)g=1/(o-r),_=o/(o-r);else if(a===Pn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Nr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new z,Cn=new tt,Hd=new z(0,0,0),Vd=new z(1,1,1),Si=new z,Ao=new z,sn=new z,$h=new tt,Zh=new qt,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,Jh=new z,Bs=new qt,oi=new tt,Ro=new z,Cr=new z,Wd=new z,Xd=new qt,Kh=new z(1,0,0),jh=new z(0,1,0),Qh=new z(0,0,1),eu={type:"added"},qd={type:"removed"},Os={type:"childadded",child:null},jl={type:"childremoved",child:null},zt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new cn,n=new qt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ze}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Cr,Ro,this.up):oi.lookAt(Ro,Cr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(oi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new z(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new z,ai=new z,Ql=new z,li=new z,ks=new z,zs=new z,tu=new z,ec=new z,tc=new z,nc=new z,ic=new lt,sc=new lt,rc=new lt,Ti=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ai.subVectors(n,t),Ql.subVectors(e,t);let o=In.dot(In),a=In.dot(ai),h=In.dot(Ql),c=ai.dot(ai),u=ai.dot(Ql),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*h-a*u)*p,g=(o*u-a*h)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,li)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,li.x),h.addScaledVector(o,li.y),h.addScaledVector(a,li.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ai.subVectors(e,t),In.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),In.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),zs.subVectors(r,n),ec.subVectors(e,n);let h=ks.dot(ec),c=zs.dot(ec);if(h<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let u=ks.dot(tc),f=zs.dot(tc);if(u>=0&&f<=u)return t.copy(s);let p=h*f-u*c;if(p<=0&&h>=0&&u<=0)return o=h/(h-u),t.copy(n).addScaledVector(ks,o);nc.subVectors(e,r);let d=ks.dot(nc),g=zs.dot(nc);if(g>=0&&d<=g)return t.copy(r);let _=d*c-h*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(zs,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return tu.subVectors(r,s),a=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(tu,a);let l=1/(m+_+p);return o=_*l,a=p*l,t.copy(n).addScaledVector(ks,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Fd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oc(o,r,e+1/3),this.g=oc(o,r,e),this.b=oc(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return it.workingToColorSpace(Vt.copy(this),e),Math.round(je(Vt.r*255,0,255))*65536+Math.round(je(Vt.g*255,0,255))*256+Math.round(je(Vt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=on){it.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Co);let n=Vl(wi.h,Co.h,t),s=Vl(wi.s,Co.s,t),r=Vl(wi.l,Co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Pe;Pe.NAMES=af;var Yd=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=$i,this.side=Jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Jt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qn=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new z,Io=new Ue,$d=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mc&&(e.usage=this.usage),e}};var Fr=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Br=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zd=0,Mn=new tt,ac=new zt,Hs=new z,rn=new ui,Ir=new ui,Bt=new z,Lt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gc(e)?Br:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(rn.min,Ir.min),rn.expandByPoint(Bt),Bt.addVectors(rn.max,Ir.max),rn.expandByPoint(Bt)):(rn.expandByPoint(Ir.min),rn.expandByPoint(Ir.max))}rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),h&&(Hs.fromBufferAttribute(e,c),Bt.add(Hs)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let I=0;I<n.count;I++)a[I]=new z,h[I]=new z;let c=new z,u=new z,f=new z,p=new Ue,d=new Ue,g=new Ue,_=new z,m=new z;function l(I,S,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),u.sub(c),f.sub(c),d.sub(p),g.sub(p);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[I].add(_),a[S].add(_),a[y].add(_),h[I].add(m),h[S].add(m),h[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,S=T.length;I<S;++I){let y=T[I],D=y.start,O=y.count;for(let W=D,q=D+O;W<q;W+=3)l(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let b=new z,M=new z,P=new z,R=new z;function w(I){P.fromBufferAttribute(s,I),R.copy(P);let S=a[I];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),M.crossVectors(R,S);let D=M.dot(h[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,D)}for(let I=0,S=T.length;I<S;++I){let y=T[I],D=y.start,O=y.count;for(let W=D,q=D+O;W<q;W+=3)w(e.getX(W+0)),w(e.getX(W+1)),w(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,h=new z,c=new z,u=new z,f=new z;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),h.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,h){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(h.length*u),d=0,g=0;for(let _=0,m=h.length;_<m;_++){a.isInterleavedBufferAttribute?d=h[_]*a.data.stride+a.offset:d=h[_]*u;for(let l=0;l<u;l++)p[g++]=c[d++]}return new ut(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=e(h,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);h.push(d)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new tt,Xi=new ji,Po=new Dn,iu=new z,Lo=new z,Do=new z,Uo=new z,lc=new z,No=new z,su=new z,Fo=new z,mt=class extends zt{constructor(e=new Lt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(lc.fromBufferAttribute(f,e),o?No.addScaledVector(lc,u):No.addScaledVector(lc.sub(t),u))}t.add(No)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Po.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Po,iu)===null||Xi.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],l=o[m.materialIndex],T=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,P=b;M<P;M+=3){let R=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);s=Bo(this,l,e,n,c,u,f,R,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,l=_;m<l;m+=3){let T=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=Bo(this,o,e,n,c,u,f,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],l=o[m.materialIndex],T=Math.max(m.start,d.start),b=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,P=b;M<P;M+=3){let R=M,w=M+1,I=M+2;s=Bo(this,l,e,n,c,u,f,R,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(h.count,d.start+d.count);for(let m=g,l=_;m<l;m+=3){let T=m,b=m+1,M=m+2;s=Bo(this,o,e,n,c,u,f,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jd(i,e,t,n,s,r,o,a){let h;if(e.side===Yt?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Jt,a),h===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:i}}function Bo(i,e,t,n,s,r,o,a,h,c){i.getVertexPosition(a,Lo),i.getVertexPosition(h,Do),i.getVertexPosition(c,Uo);let u=Jd(i,e,t,n,Lo,Do,Uo,su);if(u){let f=new z;Ti.getBarycoord(su,Lo,Do,Uo,f),s&&(u.uv=Ti.getInterpolatedAttribute(s,a,h,c,f,new Ue)),r&&(u.uv1=Ti.getInterpolatedAttribute(r,a,h,c,f,new Ue)),o&&(u.normal=Ti.getInterpolatedAttribute(o,a,h,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:h,c,normal:new z,materialIndex:0};Ti.getNormal(Lo,Do,Uo,p.normal),u.face=p,u.barycoord=f}return u}var Ri=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function g(_,m,l,T,b,M,P,R,w,I,S){let y=M/w,D=P/I,O=M/2,W=P/2,q=R/2,E=w+1,C=I+1,F=0,N=0,H=new z;for(let K=0;K<C;K++){let te=K*D-W;for(let be=0;be<E;be++){let Te=be*y-O;H[_]=Te*T,H[m]=te*b,H[l]=q,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[l]=R>0?1:-1,u.push(H.x,H.y,H.z),f.push(be/w),f.push(1-K/I),F+=1}}for(let K=0;K<I;K++)for(let te=0;te<w;te++){let be=p+te+E*K,Te=p+te+E*(K+1),Oe=p+(te+1)+E*(K+1),Ee=p+(te+1)+E*K;h.push(be,Te,Ee),h.push(Te,Oe,Ee),N+=6}a.addGroup(d,N,S),d+=N,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Kd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var lf={clone:hs,merge:Gt},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new z,ru=new Ue,ou=new Ue,Pt=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Gs=1,ea=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Vs,Gs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Vs,Gs,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Vs,Gs,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Vs,Gs,e,t);a.layers=this.layers,this.add(a);let h=new Pt(Vs,Gs,e,t);h.layers=this.layers,this.add(h);let c=new Pt(Vs,Gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends Kt{constructor(e=[],t=ls,n,s,r,o,a,h,c,u){super(e,t,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ta=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:pi});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=an),new ea(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ln=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),l=this._getHandJoint(c,_);m!==null&&(l.matrix.fromArray(m.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=m.radius),l.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var di=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var au=new z,lu=new lt,cu=new lt,tp=new z,hu=new tt,Oo=new z,cc=new Dn,uu=new tt,hc=new ji,Qi=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gc,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oo),this.boundingSphere.expandByPoint(Oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(s),e.ray.intersectsSphere(cc)!==!1&&(uu.copy(s).invert(),hc.copy(e.ray).applyMatrix4(uu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lu.fromBufferAttribute(s.attributes.skinIndex,e),cu.fromBufferAttribute(s.attributes.skinWeight,e),au.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=cu.getComponent(r);if(o!==0){let a=lu.getComponent(r);hu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tp.copy(au).applyMatrix4(hu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qs=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},na=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,h,c=kt,u=kt,f,p){super(null,o,a,h,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fu=new tt,np=new tt,zr=class i{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:np;fu.multiplyMatrices(a,t[r]),fu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new na(t,e,e,fn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Qs),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Un=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var uc=new z,ip=new z,sp=new Ze,bn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uc.subVectors(n,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Dn,rp=new Ue(.5,.5),ko=new z,er=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],g=r[8],_=r[9],m=r[10],l=r[11],T=r[12],b=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-o,d-u,l-g,P-T).normalize(),s[1].setComponents(c+o,d+u,l+g,P+T).normalize(),s[2].setComponents(c+a,d+f,l+_,P+b).normalize(),s[3].setComponents(c-a,d-f,l-_,P-b).normalize(),n)s[4].setComponents(h,p,m,M).normalize(),s[5].setComponents(c-h,d-p,l-m,P-M).normalize();else if(s[4].setComponents(c-h,d-p,l-m,P-M).normalize(),t===Pn)s[5].setComponents(c+h,d+p,l+m,P+M).normalize();else if(t===Nr)s[5].setComponents(h,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=rp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ia=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new tt,bc=new ji,zo=new Dn,Ho=new z,Hr=class extends zt{constructor(e=new Lt,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;du.copy(s).invert(),bc.copy(e.ray).applyMatrix4(du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,_=d;g<_;g++){let m=c.getX(g);Ho.fromBufferAttribute(f,m),pu(Ho,m,h,s,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,_=d;g<_;g++)Ho.fromBufferAttribute(f,g),pu(Ho,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pu(i,e,t,n,s,r,o){let a=bc.distanceSqToPoint(i);if(a<t){let h=new z;bc.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var es=class extends Kt{constructor(e,t,n=Zn,s,r,o,a=kt,h=kt,c,u=Ys,f=1){if(u!==Ys&&u!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ue:new z);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,h=new tt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=h-this.aX,d=c-this.aY;h=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sa=class extends Gr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Vo=new z,fc=new Xc,dc=new Xc,pc=new Xc,tr=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),fc.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,_,m),dc.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,_,m),pc.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),dc.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),pc.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(fc.calc(h),dc.calc(h),pc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function op(i,e){let t=1-i;return t*t*e}function ap(i,e){return 2*(1-i)*i*e}function lp(i,e){return i*i*e}function Pr(i,e,t,n){return op(i,e)+ap(i,t)+lp(i,n)}function cp(i,e){let t=1-i;return t*t*t*e}function hp(i,e){let t=1-i;return 3*t*t*i*e}function up(i,e){return 3*(1-i)*i*i*e}function fp(i,e){return i*i*i*e}function Lr(i,e,t,n,s){return cp(i,e)+hp(i,t)+up(i,n)+fp(i,s)}var ra=class extends Sn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(e,s.x,r.x,o.x,a.x),Lr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Sn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(e,s.x,r.x,o.x,a.x),Lr(e,s.y,r.y,o.y,a.y),Lr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends Sn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Sn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Sn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(e,s.x,r.x,o.x),Pr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ts=class extends Sn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(e,s.x,r.x,o.x),Pr(e,s.y,r.y,o.y),Pr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,h.x,c.x,u.x,f.x),mu(a,h.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},dp=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:tr,CubicBezierCurve:ra,CubicBezierCurve3:oa,EllipseCurve:Gr,LineCurve:aa,LineCurve3:la,QuadraticBezierCurve:ca,QuadraticBezierCurve3:ts,SplineCurve:ha});var ns=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=e/a,p=t/h,d=[],g=[],_=[],m=[];for(let l=0;l<u;l++){let T=l*p-o;for(let b=0;b<c;b++){let M=b*f-r;g.push(M,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-l/h)}}for(let l=0;l<h;l++)for(let T=0;T<a;T++){let b=T+c*l,M=T+c*(l+1),P=T+1+c*(l+1),R=T+1+c*l;d.push(b,M,R),d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var nr=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,u=[],f=new z,p=new z,d=[],g=[],_=[],m=[];for(let l=0;l<=n;l++){let T=[],b=l/n,M=0;l===0&&o===0?M=.5/t:l===n&&h===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let R=P/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),m.push(R+M,1-b),T.push(c++)}u.push(T)}for(let l=0;l<n;l++)for(let T=0;T<t;T++){let b=u[l][T+1],M=u[l][T],P=u[l+1][T],R=u[l+1][T+1];(l!==0||o>0)&&d.push(b,M,R),(l!==n-1||h<Math.PI)&&d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ir=class i extends Lt{constructor(e=new ts(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,h=new z,c=new Ue,u=new z,f=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(d,2));function _(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),T(),l()}function m(b){u=e.getPointAt(b/t,u);let M=o.normals[b],P=o.binormals[b];for(let R=0;R<=s;R++){let w=R/s*Math.PI*2,I=Math.sin(w),S=-Math.cos(w);h.x=S*M.x+I*P.x,h.y=S*M.y+I*P.y,h.z=S*M.z+I*P.z,h.normalize(),p.push(h.x,h.y,h.z),a.x=u.x+n*h.x,a.y=u.y+n*h.y,a.z=u.z+n*h.z,f.push(a.x,a.y,a.z)}}function l(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let P=(s+1)*(b-1)+(M-1),R=(s+1)*b+(M-1),w=(s+1)*b+M,I=(s+1)*(b-1)+M;g.push(P,R,I),g.push(R,w,I)}}function T(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wr=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sr=class extends hn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rr=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Go(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=e,a=2*t-n;break;case vc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case _c:o=e,h=2*n-t;break;case vc:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,l=-p*m+2*p*_-p*g,T=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let P=0;P!==a;++P)r[P]=l*o[u+P]+T*o[c+P]+b*o[h+P]+M*o[f+P];return r}},da=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,u=(n-t)/(s-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[h+p]*u;return r}},pa=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Go(t,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Go(e.times,Array),values:Go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&pp(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)h=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[p+g]||_!==t[d+g]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Zo;var Ci=class extends un{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Dr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="number";var xa=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,h);return r}},Xr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends un{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Dr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cf=new va,qr=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new WeakMap,Yr=class extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Ws.get(o);f===void 0&&(f=[],Ws.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=$s("img");function h(){u(),t&&t(this);let f=Ws.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}Ws.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Xo.remove(`image:${e}`);let p=Ws.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}Ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",h,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",h,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ya=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var mc=new tt,gu=new z,xu=new z,Sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(gu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ss=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wc=class extends Sc{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ma=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qc="\\[\\]\\.:\\/",mp=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",gp="[^"+qc.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",Yc),_p=/(WCOD+)?/.source.replace("WCOD",gp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Mp=new RegExp("^"+xp+_p+vp+yp+"$"),bp=["material","materials","bones","map"],Ec=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ec;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var _u=new tt,os=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_u),this}intersectObject(e,t=!0,n=[]){return Tc(e,this,n,t),n.sort(vu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tc(e[s],this,n,t);return n.sort(vu),n}};function vu(i,e){return i.distance-e.distance}function Tc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tc(r[o],e,t,!0)}}function $c(i,e,t,n){let s=Sp(n);switch(t){case Bc:return i*e;case kc:return i*e/s.components*s.byteLength;case Ba:return i*e/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Oc:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case ka:return i*e*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:case Ga:return Math.max(i,16)*Math.max(e,8)/4;case za:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sp(i){switch(i){case Fn:case Dc:return{byteLength:1,components:1};case or:case Uc:case Pi:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case Zn:case Ua:case Bn:return{byteLength:4,components:1};case Nc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Df(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ep(i){let e=new WeakMap;function t(a,h){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,f[p]=_)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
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
#endif`,km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Tp,alphahash_pars_fragment:Ap,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Ip,alphatest_pars_fragment:Pp,aomap_fragment:Lp,aomap_pars_fragment:Dp,batching_pars_vertex:Up,batching_vertex:Np,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:Op,iridescence_fragment:kp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:$p,common:Zp,cube_uv_reflection_fragment:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:jp,displacementmap_vertex:Qp,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:am,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Em,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:km,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Vm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:jm,opaque_fragment:Qm,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Eg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Ig,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ug,equirect_vert:Ng,equirect_frag:Fg,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:kg,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:$g,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:jg,points_vert:Qg,points_frag:e0,shadow_vert:t0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Me={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Jn={basic:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Gt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Gt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Gt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Gt([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Gt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Gt([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Gt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Gt([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Gt([Me.common,Me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Gt([Me.lights,Me.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Jn.physical={uniforms:Gt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ml={r:0,b:0,g:0},us=new cn,r0=new tt;function o0(i,e,t,n,s,r,o){let a=new Pe(0),h=r===!0?0:1,c,u,f=null,p=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function _(b){let M=!1,P=g(b);P===null?l(a,h):P&&P.isColor&&(l(P,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let P=g(M);P&&(P.isCubeTexture||P.mapping===Jr)?(u===void 0&&(u=new mt(new Ri(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:hs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(M.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(us)),u.material.toneMapped=it.getTransfer(P.colorSpace)!==ht,(f!==P||p!==P.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=P,p=P.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new mt(new ns(2,2),new jt({name:"BackgroundMaterial",uniforms:hs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(P.colorSpace)!==ht,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||p!==P.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=P,p=P.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function l(b,M){b.getRGB(ml,Wc(i)),n.buffers.color.setClear(ml.r,ml.g,ml.b,M,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),h=M,l(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,l(a,h)},render:_,addToRenderList:m,dispose:T}}function a0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(y,D,O,W,q){let E=!1,C=f(W,O,D);r!==C&&(r=C,c(r.object)),E=d(y,W,O,q),E&&g(y,W,O,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,M(y,D,O,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function h(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,D,O){let W=O.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let E=q[D.id];E===void 0&&(E={},q[D.id]=E);let C=E[W];return C===void 0&&(C=p(h()),E[W]=C),C}function p(y){let D=[],O=[],W=[];for(let q=0;q<t;q++)D[q]=0,O[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:W,object:y,attributes:{},index:null}}function d(y,D,O,W){let q=r.attributes,E=D.attributes,C=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let K=q[N],te=E[N];if(te===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),K===void 0||K.attribute!==te||te&&K.data!==te.data)return!0;C++}return r.attributesNum!==C||r.index!==W}function g(y,D,O,W){let q={},E=D.attributes,C=0,F=O.getAttributes();for(let N in F)if(F[N].location>=0){let K=E[N];K===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let te={};te.attribute=K,K&&K.data&&(te.data=K.data),q[N]=te,C++}r.attributes=q,r.attributesNum=C,r.index=W}function _(){let y=r.newAttributes;for(let D=0,O=y.length;D<O;D++)y[D]=0}function m(y){l(y,0)}function l(y,D){let O=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;O[y]=1,W[y]===0&&(i.enableVertexAttribArray(y),W[y]=1),q[y]!==D&&(i.vertexAttribDivisor(y,D),q[y]=D)}function T(){let y=r.newAttributes,D=r.enabledAttributes;for(let O=0,W=D.length;O<W;O++)D[O]!==y[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function b(y,D,O,W,q,E,C){C===!0?i.vertexAttribIPointer(y,D,O,q,E):i.vertexAttribPointer(y,D,O,W,q,E)}function M(y,D,O,W){_();let q=W.attributes,E=O.getAttributes(),C=D.defaultAttributeValues;for(let F in E){let N=E[F];if(N.location>=0){let H=q[F];if(H===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){let K=H.normalized,te=H.itemSize,be=e.get(H);if(be===void 0)continue;let Te=be.buffer,Oe=be.type,Ee=be.bytesPerElement,Z=Oe===i.INT||Oe===i.UNSIGNED_INT||H.gpuType===Ua;if(H.isInterleavedBufferAttribute){let Q=H.data,le=Q.stride,Fe=H.offset;if(Q.isInstancedInterleavedBuffer){for(let ne=0;ne<N.locationSize;ne++)l(N.location+ne,Q.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ne=0;ne<N.locationSize;ne++)m(N.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ne=0;ne<N.locationSize;ne++)b(N.location+ne,te/N.locationSize,Oe,K,le*Ee,(Fe+te/N.locationSize*ne)*Ee,Z)}else{if(H.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)l(N.location+Q,H.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Q=0;Q<N.locationSize;Q++)b(N.location+Q,te/N.locationSize,Oe,K,te*Ee,te/N.locationSize*Q*Ee,Z)}}else if(C!==void 0){let K=C[F];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}T()}function P(){I();for(let y in n){let D=n[y];for(let O in D){let W=D[O];for(let q in W)u(W[q].object),delete W[q];delete D[O]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let O in D){let W=D[O];for(let q in W)u(W[q].object),delete W[q];delete D[O]}delete n[y.id]}function w(y){for(let D in n){let O=n[D];if(O[y.id]===void 0)continue;let W=O[y.id];for(let q in W)u(W[q].object),delete W[q];delete O[y.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function l0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function h(c,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function c0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!I)}function h(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:l,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function h0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bn,a=new Ze,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,l=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,b=T*4,M=l.clippingState||null;h.value=M,M=u(g,p,b,d);for(let P=0;P!==b;++P)M[P]=t[P];l.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=h.value,g!==!0||m===null){let l=d+_*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<l)&&(m=new Float32Array(l));for(let b=0,M=d;b!==_;++b,M+=4)o.copy(f[b]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function u0(i){let e=new WeakMap;function t(o,a){return a===Pa?o.mapping=ls:a===La&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===La)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new ta(h.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ur=4,hf=[.125,.215,.35,.446,.526,.582],ps=20,Zc=new ss,uf=new Pe,Jc=null,Kc=0,jc=0,Qc=!1,ds=(1+Math.sqrt(5))/2,hr=1/ds,ff=[new z(-ds,hr,0),new z(ds,hr,0),new z(-hr,0,ds),new z(hr,0,ds),new z(0,ds,-hr),new z(0,ds,hr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],f0=new z,dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=f0}=r;Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,Kc,jc),this._renderer.xr.enabled=Qc,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Pi,format:fn,colorSpace:Ji,depthBuffer:!1},s=df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d0(r)),this._blurMaterial=p0(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,n,s,r){let h=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(uf),f.toneMapping=Nn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new qn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new mt(new Ri,_),l=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,l=!0):(_.color.copy(uf),l=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(h.up.set(0,c[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[b],r.y,r.z)):M===1?(h.up.set(0,0,c[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[b],r.z)):(h.up.set(0,c[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[b]));let P=this._cubeSize;gl(s,M*P,b>2?P:0,P,P),f.setRenderTarget(s),l&&f.render(m,h),f.render(e,h)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;gl(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new mt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ps-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let l=[],T=0;for(let w=0;w<ps;++w){let I=w/_,S=Math.exp(-I*I/2);l.push(S),w===0?T+=S:w<m&&(T+=2*S)}for(let w=0;w<l.length;w++)l[w]=l[w]/T;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=l,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=g,p.mipInt.value=b-n;let M=this._sizeLods[s],P=3*M*(s>b-ur?s-b+ur:0),R=4*(this._cubeSize-M);gl(t,P,R,3*M,2*M),h.setRenderTarget(t),h.render(f,Zc)}};function d0(i){let e=[],t=[],n=[],s=i,r=i-ur+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>i-ur?h=hf[o-i+ur-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,l=1,T=new Float32Array(_*g*d),b=new Float32Array(m*g*d),M=new Float32Array(l*g*d);for(let R=0;R<d;R++){let w=R%3*2/3-1,I=R>2?0:-1,S=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];T.set(S,_*g*R),b.set(p,m*g*R);let y=[R,R,R,R,R,R];M.set(y,l*g*R)}let P=new Lt;P.setAttribute("position",new ut(T,_)),P.setAttribute("uv",new ut(b,m)),P.setAttribute("faceIndex",new ut(M,l)),e.push(P),s>ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function df(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function p0(i,e,t){let n=new Float32Array(ps),s=new z(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function pf(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function mf(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function m0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===Pa||h===La,u=h===ls||h===cs;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new dr(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new dr(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let h=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&h++;return h===c}function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function g0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x0(i,e,t,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function h(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let T=d.array;_=d.version;for(let b=0,M=T.length;b<M;b+=3){let P=T[b+0],R=T[b+1],w=T[b+2];p.push(P,R,R,w,w,P)}}else if(g!==void 0){let T=g.array;_=g.version;for(let b=0,M=T.length/3-1;b<M;b+=3){let P=b+0,R=b+1,w=b+2;p.push(P,R,R,w,w,P)}}else return;let m=new(Gc(p)?Br:Fr)(p,1);m.version=_;let l=r.get(f);l&&e.remove(l),r.set(f,m)}function u(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:u}}function _0(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function h(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),t.update(d,n,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let l=0;l<g;l++)m+=d[l];t.update(m,n,1)}function f(p,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let l=0;l<p.length;l++)c(p[l]/o,d[l],_[l]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let l=0;for(let T=0;T<g;T++)l+=d[T]*_[T];t.update(l,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function v0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function y0(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],l=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*P*4*f),w=new Ki(R,M,P,f);w.type=Bn,w.needsUpdate=!0;let I=b*4;for(let y=0;y<f;y++){let D=m[y],O=l[y],W=T[y],q=M*P*4*y;for(let E=0;E<D.count;E++){let C=E*I;d===!0&&(s.fromBufferAttribute(D,E),R[q+C+0]=s.x,R[q+C+1]=s.y,R[q+C+2]=s.z,R[q+C+3]=0),g===!0&&(s.fromBufferAttribute(O,E),R[q+C+4]=s.x,R[q+C+5]=s.y,R[q+C+6]=s.z,R[q+C+7]=0),_===!0&&(s.fromBufferAttribute(W,E),R[q+C+8]=s.x,R[q+C+9]=s.y,R[q+C+10]=s.z,R[q+C+11]=W.itemSize===4?s.w:1)}}p={count:f,texture:w,size:new Ue(M,P)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function M0(i,e,t,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,f=e.get(h,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Uf=new Kt,gf=new es(1,1),Nf=new Ki,Ff=new Qo,Bf=new kr,xf=[],_f=[],vf=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Ut(t,n)}}function A0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Ut(t,n)}}function R0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Ut(t,n)}}function C0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function D0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gf.compareFunction=Vc,r=gf):r=Uf,t.setTexture2D(e||r,s)}function O0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ff,s)}function k0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Bf,s)}function z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nf,s)}function H0(i){switch(i){case 5126:return b0;case 35664:return S0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return z0}}function V0(i,e){i.uniform1fv(this.addr,e)}function G0(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function W0(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function X0(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function q0(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Y0(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $0(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z0(i,e){i.uniform1iv(this.addr,e)}function J0(i,e){i.uniform2iv(this.addr,e)}function K0(i,e){i.uniform3iv(this.addr,e)}function j0(i,e){i.uniform4iv(this.addr,e)}function Q0(i,e){i.uniform1uiv(this.addr,e)}function ex(i,e){i.uniform2uiv(this.addr,e)}function tx(i,e){i.uniform3uiv(this.addr,e)}function nx(i,e){i.uniform4uiv(this.addr,e)}function ix(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Uf,r[o])}function sx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ff,r[o])}function rx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bf,r[o])}function ox(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nf,r[o])}function ax(i){switch(i){case 5126:return V0;case 35664:return G0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=H0(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function lx(i,e,t){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){bf(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new ih(a),bf(t,f)),t=f}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);lx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wf=new Ze;function fx(i){it._getMatrix(wf,it.workingColorSpace,i);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(e),a)}else return r}function dx(i,e){let t=fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function px(i,e){let t;switch(e){case Hu:t="Linear";break;case Vu:t="Reinhard";break;case Gu:t="Cineon";break;case Wu:t="ACESFilmic";break;case Ia:t="AgX";break;case qu:t="Neutral";break;case Xu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new z;function mx(){it.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function io(i){return i!==""}function Tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(vx,Mx)}var yx=new Map;function Mx(i,e){let t=Je[e];if(t===void 0){let n=yx.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sh(t)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(bx,Sx)}function Sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function Ax(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case ku:e="ENVMAP_BLENDING_MIX";break;case zu:e="ENVMAP_BLENDING_ADD";break}return e}function Rx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=wx(t),c=Ex(t),u=Tx(t),f=Ax(t),p=Rx(t),d=gx(t),g=xx(r),_=s.createProgram(),m,l,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),m.length>0&&(m+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(io).join(`
`),l.length>0&&(l+=`
`)):(m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),l=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Nn?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,dx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=sh(o),o=Tf(o,t),o=Af(o,t),a=sh(a),a=Tf(a,t),a=Af(a,t),o=Rf(o),a=Rf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,l=["#define varying in",t.glslVersion===no?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===no?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let b=T+m+o,M=T+l+a,P=Sf(s,s.VERTEX_SHADER,b),R=Sf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(P)||"",q=s.getShaderInfoLog(R)||"",E=O.trim(),C=W.trim(),F=q.trim(),N=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,R);else{let K=Ef(s,P,"vertex"),te=Ef(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+E+`
`+K+`
`+te)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(C===""||F==="")&&(H=!1);H&&(D.diagnostics={runnable:N,programLog:E,vertexShader:{log:C,prefix:m},fragmentShader:{log:F,prefix:l}})}s.deleteShader(P),s.deleteShader(R),I=new fr(s,_),S=_x(s,_)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,cx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=R,this}var Ix=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}};function Px(i,e,t,n,s,r,o){let a=new Ks,h=new rh,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,O,W){let q=O.fog,E=W.geometry,C=S.isMeshStandardMaterial?O.environment:null,F=(S.isMeshStandardMaterial?t:e).get(S.envMap||C),N=F&&F.mapping===Jr?F.image.height:null,H=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let K=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,te=K!==void 0?K.length:0,be=0;E.morphAttributes.position!==void 0&&(be=1),E.morphAttributes.normal!==void 0&&(be=2),E.morphAttributes.color!==void 0&&(be=3);let Te,Oe,Ee,Z;if(H){let ct=Jn[H];Te=ct.vertexShader,Oe=ct.fragmentShader}else Te=S.vertexShader,Oe=S.fragmentShader,h.update(S),Ee=h.getVertexShaderID(S),Z=h.getFragmentShaderID(S);let Q=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Fe=W.isInstancedMesh===!0,ne=W.isBatchedMesh===!0,_e=!!S.map,Le=!!S.matcap,U=!!F,We=!!S.aoMap,He=!!S.lightMap,Be=!!S.bumpMap,Ae=!!S.normalMap,st=!!S.displacementMap,we=!!S.emissiveMap,Xe=!!S.metalnessMap,rt=!!S.roughnessMap,ce=S.anisotropy>0,x=S.clearcoat>0,v=S.dispersion>0,L=S.iridescence>0,k=S.sheen>0,Y=S.transmission>0,X=ce&&!!S.anisotropyMap,pe=x&&!!S.clearcoatMap,ee=x&&!!S.clearcoatNormalMap,fe=x&&!!S.clearcoatRoughnessMap,ge=L&&!!S.iridescenceMap,j=L&&!!S.iridescenceThicknessMap,ie=k&&!!S.sheenColorMap,ve=k&&!!S.sheenRoughnessMap,me=!!S.specularMap,re=!!S.specularColorMap,ye=!!S.specularIntensityMap,B=Y&&!!S.transmissionMap,ae=Y&&!!S.thicknessMap,xe=!!S.gradientMap,Ce=!!S.alphaMap,he=S.alphaTest>0,oe=!!S.alphaHash,De=!!S.extensions,$e=Nn;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&($e=i.toneMapping);let gt={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:Oe,defines:S.defines,customVertexShaderID:Ee,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ne,batchingColor:ne&&W._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&W.instanceColor!==null,instancingMorph:Fe&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ji,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:Le,envMap:U,envMapMode:U&&F.mapping,envMapCubeUVHeight:N,aoMap:We,lightMap:He,bumpMap:Be,normalMap:Ae,displacementMap:p&&st,emissiveMap:we,normalMapObjectSpace:Ae&&S.normalMapType===Ju,normalMapTangentSpace:Ae&&S.normalMapType===Hc,metalnessMap:Xe,roughnessMap:rt,anisotropy:ce,anisotropyMap:X,clearcoat:x,clearcoatMap:pe,clearcoatNormalMap:ee,clearcoatRoughnessMap:fe,dispersion:v,iridescence:L,iridescenceMap:ge,iridescenceThicknessMap:j,sheen:k,sheenColorMap:ie,sheenRoughnessMap:ve,specularMap:me,specularColorMap:re,specularIntensityMap:ye,transmission:Y,transmissionMap:B,thicknessMap:ae,gradientMap:xe,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:Ce,alphaTest:he,alphaHash:oe,combine:S.combine,mapUv:_e&&_(S.map.channel),aoMapUv:We&&_(S.aoMap.channel),lightMapUv:He&&_(S.lightMap.channel),bumpMapUv:Be&&_(S.bumpMap.channel),normalMapUv:Ae&&_(S.normalMap.channel),displacementMapUv:st&&_(S.displacementMap.channel),emissiveMapUv:we&&_(S.emissiveMap.channel),metalnessMapUv:Xe&&_(S.metalnessMap.channel),roughnessMapUv:rt&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(S.sheenRoughnessMap.channel),specularMapUv:me&&_(S.specularMap.channel),specularColorMapUv:re&&_(S.specularColorMap.channel),specularIntensityMapUv:ye&&_(S.specularIntensityMap.channel),transmissionMapUv:B&&_(S.transmissionMap.channel),thicknessMapUv:ae&&_(S.thicknessMap.channel),alphaMapUv:Ce&&_(S.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ae||ce),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!E.attributes.uv&&(_e||Ce),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:W.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:we&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===Yt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function l(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let y=g[S.type],D;if(y){let O=Jn[y];D=lf.clone(O.uniforms)}else D=S.uniforms;return D}function P(S,y){let D;for(let O=0,W=u.length;O<W;O++){let q=u[O];if(q.cacheKey===y){D=q,++D.usedTimes;break}}return D===void 0&&(D=new Cx(i,y,S,r),u.push(D)),D}function R(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function w(S){h.remove(S)}function I(){h.dispose()}return{getParameters:m,getProgramCacheKey:l,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:I}}function Lx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,d,g,_,m){let l=i[e];return l===void 0?(l={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[e]=l):(l.id=f.id,l.object=f,l.geometry=p,l.material=d,l.groupOrder=g,l.renderOrder=f.renderOrder,l.z=_,l.group=m),e++,l}function a(f,p,d,g,_,m){let l=o(f,p,d,g,_,m);d.transmission>0?n.push(l):d.transparent===!0?s.push(l):t.push(l)}function h(f,p,d,g,_,m){let l=o(f,p,d,g,_,m);d.transmission>0?n.unshift(l):d.transparent===!0?s.unshift(l):t.unshift(l)}function c(f,p){t.length>1&&t.sort(f||Dx),n.length>1&&n.sort(p||If),s.length>1&&s.sort(p||If)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:c}}function Ux(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Pe};break;case"SpotLight":t={position:new z,direction:new z,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bx=0;function Ox(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kx(i){let e=new Nx,t=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new tt,o=new tt;function a(c){let u=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,l=0,T=0,b=0,M=0,P=0,R=0,w=0;c.sort(Ox);for(let S=0,y=c.length;S<y;S++){let D=c[S],O=D.color,W=D.intensity,q=D.distance,E=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*W,f+=O.g*W,p+=O.b*W;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],W);w++}else if(D.isDirectionalLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=E,n.directionalShadowMatrix[d]=D.shadow.matrix,T++}n.directional[d]=C,d++}else if(D.isSpotLight){let C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(O).multiplyScalar(W),C.distance=q,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[_]=C;let F=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,F.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=F.matrix,D.castShadow){let N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=E,M++}_++}else if(D.isRectAreaLight){let C=e.get(D);C.color.copy(O).multiplyScalar(W),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=C,m++}else if(D.isPointLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){let F=D.shadow,N=t.get(D);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=E,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=C,g++}else if(D.isHemisphereLight){let C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(W),C.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[l]=C,l++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==l||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==P||I.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=l,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=l,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=P,I.numLightProbes=w,n.version=Bx++)}function h(c,u){let f=0,p=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let l=0,T=c.length;l<T;l++){let b=c[l];if(b.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:h,state:n}}function Lf(i){let e=new kx(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function h(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function zx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lf(i),e.set(s,[a])):r>=o.length?(a=new Lf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function Gx(i,e,t){let n=new er,s=new Ue,r=new Ue,o=new lt,a=new rr({depthPacking:pl}),h=new ua,c={},u=t.maxTextureSize,f={[Jt]:Yt,[Yt]:Jt,[At]:At},p=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let l=this.type;this.render=function(R,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(pi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=l!==Yn&&this.type===Yn,q=l===Yn&&this.type!==Yn;for(let E=0,C=R.length;E<C;E++){let F=R[E],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();if(s.multiply(H),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,N.mapSize.y=r.y)),N.map===null||W===!0||q===!0){let te=this.type!==Yn?{minFilter:kt,magFilter:kt}:{};N.map!==null&&N.map.dispose(),N.map=new ln(s.x,s.y,te),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let K=N.getViewportCount();for(let te=0;te<K;te++){let be=N.getViewport(te);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),O.viewport(o),N.updateMatrices(F,te),n=N.getFrustum(),M(w,I,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===Yn&&T(N,I),N.needsUpdate=!1}l=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,D)};function T(R,w){let I=e.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ln(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,I,p,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,I,d,_,null)}function b(R,w,I,S){let y=null,D=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=I.isPointLight===!0?h:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=y.uuid,W=w.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let E=q[W];E===void 0&&(E=y.clone(),q[W]=E,w.addEventListener("dispose",P)),y=E}if(y.visible=w.visible,y.wireframe=w.wireframe,S===Yn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=i.properties.get(y);O.light=I}return y}function M(R,w,I,S,y){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Yn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let W=e.update(R),q=R.material;if(Array.isArray(q)){let E=W.groups;for(let C=0,F=E.length;C<F;C++){let N=E[C],H=q[N.materialIndex];if(H&&H.visible){let K=b(R,H,S,y);R.onBeforeShadow(i,R,w,I,W,K,N),i.renderBufferDirect(I,null,W,K,R,N),R.onAfterShadow(i,R,w,I,W,K,N)}}}else if(q.visible){let E=b(R,q,S,y);R.onBeforeShadow(i,R,w,I,W,E,null),i.renderBufferDirect(I,null,W,E,R,null),R.onAfterShadow(i,R,w,I,W,E,null)}}let O=R.children;for(let W=0,q=O.length;W<q;W++)M(O[W],w,I,S,y)}function P(R){R.target.removeEventListener("dispose",P);for(let I in c){let S=c[I],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Wx={[Sa]:wa,[Ea]:Ra,[Ta]:Ca,[Zi]:Aa,[wa]:Sa,[Ra]:Ea,[Ca]:Ta,[Aa]:Zi};function Xx(i,e){function t(){let B=!1,ae=new lt,xe=null,Ce=new lt(0,0,0,0);return{setMask:function(he){xe!==he&&!B&&(i.colorMask(he,he,he,he),xe=he)},setLocked:function(he){B=he},setClear:function(he,oe,De,$e,gt){gt===!0&&(he*=$e,oe*=$e,De*=$e),ae.set(he,oe,De,$e),Ce.equals(ae)===!1&&(i.clearColor(he,oe,De,$e),Ce.copy(ae))},reset:function(){B=!1,xe=null,Ce.set(-1,0,0,0)}}}function n(){let B=!1,ae=!1,xe=null,Ce=null,he=null;return{setReversed:function(oe){if(ae!==oe){let De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ae=oe;let $e=he;he=null,this.setClear($e)}},getReversed:function(){return ae},setTest:function(oe){oe?Q(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(oe){xe!==oe&&!B&&(i.depthMask(oe),xe=oe)},setFunc:function(oe){if(ae&&(oe=Wx[oe]),Ce!==oe){switch(oe){case Sa:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=oe}},setLocked:function(oe){B=oe},setClear:function(oe){he!==oe&&(ae&&(oe=1-oe),i.clearDepth(oe),he=oe)},reset:function(){B=!1,xe=null,Ce=null,he=null,ae=!1}}}function s(){let B=!1,ae=null,xe=null,Ce=null,he=null,oe=null,De=null,$e=null,gt=null;return{setTest:function(ct){B||(ct?Q(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ct){ae!==ct&&!B&&(i.stencilMask(ct),ae=ct)},setFunc:function(ct,ii,Wn){(xe!==ct||Ce!==ii||he!==Wn)&&(i.stencilFunc(ct,ii,Wn),xe=ct,Ce=ii,he=Wn)},setOp:function(ct,ii,Wn){(oe!==ct||De!==ii||$e!==Wn)&&(i.stencilOp(ct,ii,Wn),oe=ct,De=ii,$e=Wn)},setLocked:function(ct){B=ct},setClear:function(ct){gt!==ct&&(i.clearStencil(ct),gt=ct)},reset:function(){B=!1,ae=null,xe=null,Ce=null,he=null,oe=null,De=null,$e=null,gt=null}}}let r=new t,o=new n,a=new s,h=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],g=null,_=!1,m=null,l=null,T=null,b=null,M=null,P=null,R=null,w=new Pe(0,0,0),I=0,S=!1,y=null,D=null,O=null,W=null,q=null,E=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,F=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=F>=2);let H=null,K={},te=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Te=new lt().fromArray(te),Oe=new lt().fromArray(be);function Ee(B,ae,xe,Ce){let he=new Uint8Array(4),oe=i.createTexture();i.bindTexture(B,oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<xe;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ae+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return oe}let Z={};Z[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Zi),Be(!1),Ae(Ac),Q(i.CULL_FACE),We(pi);function Q(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function le(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Fe(B,ae){return f[B]!==ae?(i.bindFramebuffer(B,ae),f[B]=ae,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ne(B,ae){let xe=d,Ce=!1;if(B){xe=p.get(ae),xe===void 0&&(xe=[],p.set(ae,xe));let he=B.textures;if(xe.length!==he.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,De=he.length;oe<De;oe++)xe[oe]=i.COLOR_ATTACHMENT0+oe;xe.length=he.length,Ce=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(xe)}function _e(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Le={[Xn]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};Le[Eu]=i.MIN,Le[Tu]=i.MAX;let U={[Au]:i.ZERO,[as]:i.ONE,[Ru]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function We(B,ae,xe,Ce,he,oe,De,$e,gt,ct){if(B===pi){_===!0&&(le(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),B!==ba){if(B!==m||ct!==S){if((l!==Xn||M!==Xn)&&(i.blendEquation(i.FUNC_ADD),l=Xn,M=Xn),ct)switch(B){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,b=null,P=null,R=null,w.set(0,0,0),I=0,m=B,S=ct}return}he=he||ae,oe=oe||xe,De=De||Ce,(ae!==l||he!==M)&&(i.blendEquationSeparate(Le[ae],Le[he]),l=ae,M=he),(xe!==T||Ce!==b||oe!==P||De!==R)&&(i.blendFuncSeparate(U[xe],U[Ce],U[oe],U[De]),T=xe,b=Ce,P=oe,R=De),($e.equals(w)===!1||gt!==I)&&(i.blendColor($e.r,$e.g,$e.b,gt),w.copy($e),I=gt),m=B,S=!1}function He(B,ae){B.side===At?le(i.CULL_FACE):Q(i.CULL_FACE);let xe=B.side===Yt;ae&&(xe=!xe),Be(xe),B.blending===$i&&B.transparent===!1?We(pi):We(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ce=B.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function Ae(B){B!==yu?(Q(i.CULL_FACE),B!==D&&(B===Ac?i.cullFace(i.BACK):B===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),D=B}function st(B){B!==O&&(C&&i.lineWidth(B),O=B)}function we(B,ae,xe){B?(Q(i.POLYGON_OFFSET_FILL),(W!==ae||q!==xe)&&(i.polygonOffset(ae,xe),W=ae,q=xe)):le(i.POLYGON_OFFSET_FILL)}function Xe(B){B?Q(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function rt(B){B===void 0&&(B=i.TEXTURE0+E-1),H!==B&&(i.activeTexture(B),H=B)}function ce(B,ae,xe){xe===void 0&&(H===null?xe=i.TEXTURE0+E-1:xe=H);let Ce=K[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},K[xe]=Ce),(Ce.type!==B||Ce.texture!==ae)&&(H!==xe&&(i.activeTexture(xe),H=xe),i.bindTexture(B,ae||Z[B]),Ce.type=B,Ce.texture=ae)}function x(){let B=K[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(B){Te.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Te.copy(B))}function ve(B){Oe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Oe.copy(B))}function me(B,ae){let xe=c.get(ae);xe===void 0&&(xe=new WeakMap,c.set(ae,xe));let Ce=xe.get(B);Ce===void 0&&(Ce=i.getUniformBlockIndex(ae,B.name),xe.set(B,Ce))}function re(B,ae){let Ce=c.get(ae).get(B);h.get(ae)!==Ce&&(i.uniformBlockBinding(ae,Ce,B.__bindingPointIndex),h.set(ae,Ce))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,K={},f={},p=new WeakMap,d=[],g=null,_=!1,m=null,l=null,T=null,b=null,M=null,P=null,R=null,w=new Pe(0,0,0),I=0,S=!1,y=null,D=null,O=null,W=null,q=null,Te.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:le,bindFramebuffer:Fe,drawBuffers:ne,useProgram:_e,setBlending:We,setMaterial:He,setFlipSided:Be,setCullFace:Ae,setLineWidth:st,setPolygonOffset:we,setScissorTest:Xe,activeTexture:rt,bindTexture:ce,unbindTexture:x,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:ge,texImage3D:j,updateUBOMapping:me,uniformBlockBinding:re,texStorage2D:ee,texStorage3D:fe,texSubImage2D:k,texSubImage3D:Y,compressedTexSubImage2D:X,compressedTexSubImage3D:pe,scissor:ie,viewport:ve,reset:ye}}function qx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return d?new OffscreenCanvas(x,v):$s("canvas")}function _(x,v,L){let k=1,Y=ce(x);if((Y.width>L||Y.height>L)&&(k=L/Math.max(Y.width,Y.height)),k<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let X=Math.floor(k*Y.width),pe=Math.floor(k*Y.height);f===void 0&&(f=g(X,pe));let ee=v?g(X,pe):f;return ee.width=X,ee.height=pe,ee.getContext("2d").drawImage(x,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+X+"x"+pe+")."),ee}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),x;return x}function m(x){return x.generateMipmaps}function l(x){i.generateMipmap(x)}function T(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(x,v,L,k,Y=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let X=v;if(v===i.RED&&(L===i.FLOAT&&(X=i.R32F),L===i.HALF_FLOAT&&(X=i.R16F),L===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.R8UI),L===i.UNSIGNED_SHORT&&(X=i.R16UI),L===i.UNSIGNED_INT&&(X=i.R32UI),L===i.BYTE&&(X=i.R8I),L===i.SHORT&&(X=i.R16I),L===i.INT&&(X=i.R32I)),v===i.RG&&(L===i.FLOAT&&(X=i.RG32F),L===i.HALF_FLOAT&&(X=i.RG16F),L===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RG8UI),L===i.UNSIGNED_SHORT&&(X=i.RG16UI),L===i.UNSIGNED_INT&&(X=i.RG32UI),L===i.BYTE&&(X=i.RG8I),L===i.SHORT&&(X=i.RG16I),L===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGB8UI),L===i.UNSIGNED_SHORT&&(X=i.RGB16UI),L===i.UNSIGNED_INT&&(X=i.RGB32UI),L===i.BYTE&&(X=i.RGB8I),L===i.SHORT&&(X=i.RGB16I),L===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),L===i.UNSIGNED_INT&&(X=i.RGBA32UI),L===i.BYTE&&(X=i.RGBA8I),L===i.SHORT&&(X=i.RGBA16I),L===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let pe=Y?Ur:it.getTransfer(k);L===i.FLOAT&&(X=i.RGBA32F),L===i.HALF_FLOAT&&(X=i.RGBA16F),L===i.UNSIGNED_BYTE&&(X=pe===ht?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(x,v){let L;return x?v===null||v===Zn||v===ar?L=i.DEPTH24_STENCIL8:v===Bn?L=i.DEPTH32F_STENCIL8:v===or&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zn||v===ar?L=i.DEPTH_COMPONENT24:v===Bn?L=i.DEPTH_COMPONENT32F:v===or&&(L=i.DEPTH_COMPONENT16),L}function P(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==kt&&x.minFilter!==an?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function R(x){let v=x.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&u.delete(v)}function w(x){let v=x.target;v.removeEventListener("dispose",w),y(v)}function I(x){let v=n.get(x);if(v.__webglInit===void 0)return;let L=x.source,k=p.get(L);if(k){let Y=k[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(x),Object.keys(k).length===0&&p.delete(L)}n.remove(x)}function S(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let L=x.source,k=p.get(L);delete k[v.__cacheKey],o.memory.textures--}function y(x){let v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let Y=0;Y<v.__webglFramebuffer[k].length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[k][Y]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=x.textures;for(let k=0,Y=L.length;k<Y;k++){let X=n.get(L[k]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(L[k])}n.remove(x)}let D=0;function O(){D=0}function W(){let x=D;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),D+=1,x}function q(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function E(x,v){let L=n.get(x);if(x.isVideoTexture&&Xe(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&L.__version!==x.version){let k=x.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(L,x,v);return}}else x.isExternalTexture&&(L.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function C(x,v){let L=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&L.__version!==x.version){Z(L,x,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function F(x,v){let L=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&L.__version!==x.version){Z(L,x,v);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function N(x,v){let L=n.get(x);if(x.version>0&&L.__version!==x.version){Q(L,x,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let H={[qs]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},K={[kt]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},te={[Ku]:i.NEVER,[sf]:i.ALWAYS,[ju]:i.LESS,[Vc]:i.LEQUAL,[Qu]:i.EQUAL,[nf]:i.GEQUAL,[ef]:i.GREATER,[tf]:i.NOTEQUAL};function be(x,v){if(v.type===Bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===an||v.magFilter===Da||v.magFilter===Kr||v.magFilter===$n||v.minFilter===an||v.minFilter===Da||v.minFilter===Kr||v.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,H[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,H[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,H[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,K[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,K[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==Kr&&v.minFilter!==$n||v.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Te(x,v){let L=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",R));let k=v.source,Y=p.get(k);Y===void 0&&(Y={},p.set(k,Y));let X=q(v);if(X!==x.__cacheKey){Y[X]===void 0&&(Y[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Y[X].usedTimes++;let pe=Y[x.__cacheKey];pe!==void 0&&(Y[x.__cacheKey].usedTimes--,pe.usedTimes===0&&S(v)),x.__cacheKey=X,x.__webglTexture=Y[X].texture}return L}function Oe(x,v,L){return Math.floor(Math.floor(x/L)/v)}function Ee(x,v,L,k){let X=x.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,k,v.data);else{X.sort((j,ie)=>j.start-ie.start);let pe=0;for(let j=1;j<X.length;j++){let ie=X[pe],ve=X[j],me=ie.start+ie.count,re=Oe(ve.start,v.width,4),ye=Oe(ie.start,v.width,4);ve.start<=me+1&&re===ye&&Oe(ve.start+ve.count-1,v.width,4)===re?ie.count=Math.max(ie.count,ve.start+ve.count-ie.start):(++pe,X[pe]=ve)}X.length=pe+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),fe=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let j=0,ie=X.length;j<ie;j++){let ve=X[j],me=Math.floor(ve.start/4),re=Math.ceil(ve.count/4),ye=me%v.width,B=Math.floor(me/v.width),ae=re,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,ye,B,ae,xe,L,k,v.data)}x.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Z(x,v,L){let k=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=i.TEXTURE_3D);let Y=Te(x,v),X=v.source;t.bindTexture(k,x.__webglTexture,i.TEXTURE0+L);let pe=n.get(X);if(X.version!==pe.__version||Y===!0){t.activeTexture(i.TEXTURE0+L);let ee=it.getPrimaries(it.workingColorSpace),fe=v.colorSpace===mi?null:it.getPrimaries(v.colorSpace),ge=v.colorSpace===mi||ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let j=_(v.image,!1,s.maxTextureSize);j=rt(v,j);let ie=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),me=b(v.internalFormat,ie,ve,v.colorSpace,v.isVideoTexture);be(k,v);let re,ye=v.mipmaps,B=v.isVideoTexture!==!0,ae=pe.__version===void 0||Y===!0,xe=X.dataReady,Ce=P(v,j);if(v.isDepthTexture)me=M(v.format===lr,v.type),ae&&(B?t.texStorage2D(i.TEXTURE_2D,1,me,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,ie,ve,null));else if(v.isDataTexture)if(ye.length>0){B&&ae&&t.texStorage2D(i.TEXTURE_2D,Ce,me,ye[0].width,ye[0].height);for(let he=0,oe=ye.length;he<oe;he++)re=ye[he],B?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,re.width,re.height,ie,ve,re.data):t.texImage2D(i.TEXTURE_2D,he,me,re.width,re.height,0,ie,ve,re.data);v.generateMipmaps=!1}else B?(ae&&t.texStorage2D(i.TEXTURE_2D,Ce,me,j.width,j.height),xe&&Ee(v,j,ie,ve)):t.texImage2D(i.TEXTURE_2D,0,me,j.width,j.height,0,ie,ve,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){B&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,me,ye[0].width,ye[0].height,j.depth);for(let he=0,oe=ye.length;he<oe;he++)if(re=ye[he],v.format!==fn)if(ie!==null)if(B){if(xe)if(v.layerUpdates.size>0){let De=$c(re.width,re.height,v.format,v.type);for(let $e of v.layerUpdates){let gt=re.data.subarray($e*De/re.data.BYTES_PER_ELEMENT,($e+1)*De/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,$e,re.width,re.height,1,ie,gt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,re.width,re.height,j.depth,ie,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,me,re.width,re.height,j.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,re.width,re.height,j.depth,ie,ve,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,me,re.width,re.height,j.depth,0,ie,ve,re.data)}else{B&&ae&&t.texStorage2D(i.TEXTURE_2D,Ce,me,ye[0].width,ye[0].height);for(let he=0,oe=ye.length;he<oe;he++)re=ye[he],v.format!==fn?ie!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,re.width,re.height,ie,re.data):t.compressedTexImage2D(i.TEXTURE_2D,he,me,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,re.width,re.height,ie,ve,re.data):t.texImage2D(i.TEXTURE_2D,he,me,re.width,re.height,0,ie,ve,re.data)}else if(v.isDataArrayTexture)if(B){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,me,j.width,j.height,j.depth),xe)if(v.layerUpdates.size>0){let he=$c(j.width,j.height,v.format,v.type);for(let oe of v.layerUpdates){let De=j.data.subarray(oe*he/j.data.BYTES_PER_ELEMENT,(oe+1)*he/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,j.width,j.height,1,ie,ve,De)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ie,ve,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,j.width,j.height,j.depth,0,ie,ve,j.data);else if(v.isData3DTexture)B?(ae&&t.texStorage3D(i.TEXTURE_3D,Ce,me,j.width,j.height,j.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ie,ve,j.data)):t.texImage3D(i.TEXTURE_3D,0,me,j.width,j.height,j.depth,0,ie,ve,j.data);else if(v.isFramebufferTexture){if(ae)if(B)t.texStorage2D(i.TEXTURE_2D,Ce,me,j.width,j.height);else{let he=j.width,oe=j.height;for(let De=0;De<Ce;De++)t.texImage2D(i.TEXTURE_2D,De,me,he,oe,0,ie,ve,null),he>>=1,oe>>=1}}else if(ye.length>0){if(B&&ae){let he=ce(ye[0]);t.texStorage2D(i.TEXTURE_2D,Ce,me,he.width,he.height)}for(let he=0,oe=ye.length;he<oe;he++)re=ye[he],B?xe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ie,ve,re):t.texImage2D(i.TEXTURE_2D,he,me,ie,ve,re);v.generateMipmaps=!1}else if(B){if(ae){let he=ce(j);t.texStorage2D(i.TEXTURE_2D,Ce,me,he.width,he.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,ve,j)}else t.texImage2D(i.TEXTURE_2D,0,me,ie,ve,j);m(v)&&l(k),pe.__version=X.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function Q(x,v,L){if(v.image.length!==6)return;let k=Te(x,v),Y=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+L);let X=n.get(Y);if(Y.version!==X.__version||k===!0){t.activeTexture(i.TEXTURE0+L);let pe=it.getPrimaries(it.workingColorSpace),ee=v.colorSpace===mi?null:it.getPrimaries(v.colorSpace),fe=v.colorSpace===mi||pe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,j=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let oe=0;oe<6;oe++)!ge&&!j?ie[oe]=_(v.image[oe],!0,s.maxCubemapSize):ie[oe]=j?v.image[oe].image:v.image[oe],ie[oe]=rt(v,ie[oe]);let ve=ie[0],me=r.convert(v.format,v.colorSpace),re=r.convert(v.type),ye=b(v.internalFormat,me,re,v.colorSpace),B=v.isVideoTexture!==!0,ae=X.__version===void 0||k===!0,xe=Y.dataReady,Ce=P(v,ve);be(i.TEXTURE_CUBE_MAP,v);let he;if(ge){B&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ye,ve.width,ve.height);for(let oe=0;oe<6;oe++){he=ie[oe].mipmaps;for(let De=0;De<he.length;De++){let $e=he[De];v.format!==fn?me!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,$e.width,$e.height,me,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,ye,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,$e.width,$e.height,me,re,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,ye,$e.width,$e.height,0,me,re,$e.data)}}}else{if(he=v.mipmaps,B&&ae){he.length>0&&Ce++;let oe=ce(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ye,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(j){B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ie[oe].width,ie[oe].height,me,re,ie[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ye,ie[oe].width,ie[oe].height,0,me,re,ie[oe].data);for(let De=0;De<he.length;De++){let gt=he[De].image[oe].image;B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,gt.width,gt.height,me,re,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,ye,gt.width,gt.height,0,me,re,gt.data)}}else{B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,me,re,ie[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ye,me,re,ie[oe]);for(let De=0;De<he.length;De++){let $e=he[De];B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,me,re,$e.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,ye,me,re,$e.image[oe])}}}m(v)&&l(i.TEXTURE_CUBE_MAP),X.__version=Y.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function le(x,v,L,k,Y,X){let pe=r.convert(L.format,L.colorSpace),ee=r.convert(L.type),fe=b(L.internalFormat,pe,ee,L.colorSpace),ge=n.get(v),j=n.get(L);if(j.__renderTarget=v,!ge.__hasExternalTextures){let ie=Math.max(1,v.width>>X),ve=Math.max(1,v.height>>X);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,X,fe,ie,ve,v.depth,0,pe,ee,null):t.texImage2D(Y,X,fe,ie,ve,0,pe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,Y,j.__webglTexture,0,st(v)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,Y,j.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(x,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let k=v.depthTexture,Y=k&&k.isDepthTexture?k.type:null,X=M(v.stencilBuffer,Y),pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=st(v);we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,X,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,x)}else{let k=v.textures;for(let Y=0;Y<k.length;Y++){let X=k[Y],pe=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),fe=b(X.internalFormat,pe,ee,X.colorSpace),ge=st(v);L&&we(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,fe,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,fe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,fe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(v.depthTexture);k.__renderTarget=v,(!k.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),E(v.depthTexture,0);let Y=k.__webglTexture,X=st(v);if(v.depthTexture.format===Ys)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(v.depthTexture.format===lr)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function _e(x){let v=n.get(x),L=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let k=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",Y)};k.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=k}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let k=x.texture.mipmaps;k&&k.length>0?ne(v.__webglFramebuffer[0],x):ne(v.__webglFramebuffer,x)}else if(L){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=i.createRenderbuffer(),Fe(v.__webglDepthbuffer[k],x,!1);else{let Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}else{let k=x.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Fe(v.__webglDepthbuffer,x,!1);else{let Y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(x,v,L){let k=n.get(x);v!==void 0&&le(k.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&_e(x)}function U(x){let v=x.texture,L=n.get(x),k=n.get(v);x.addEventListener("dispose",w);let Y=x.textures,X=x.isWebGLCubeRenderTarget===!0,pe=Y.length>1;if(pe||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=v.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[ee]=[];for(let fe=0;fe<v.mipmaps.length;fe++)L.__webglFramebuffer[ee][fe]=i.createFramebuffer()}else L.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)L.__webglFramebuffer[ee]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ee=0,fe=Y.length;ee<fe;ee++){let ge=n.get(Y[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(x.samples>0&&we(x)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ee=0;ee<Y.length;ee++){let fe=Y[ee];L.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ee]);let ge=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ie=b(fe.internalFormat,ge,j,fe.colorSpace,x.isXRRenderTarget===!0),ve=st(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ie,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,L.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(L.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),be(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)le(L.__webglFramebuffer[ee][fe],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe);else le(L.__webglFramebuffer[ee],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);m(v)&&l(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ee=0,fe=Y.length;ee<fe;ee++){let ge=Y[ee],j=n.get(ge),ie=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ie=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),be(ie,ge),le(L.__webglFramebuffer,x,ge,i.COLOR_ATTACHMENT0+ee,ie,0),m(ge)&&l(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ee=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),be(ee,v),v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)le(L.__webglFramebuffer[fe],x,v,i.COLOR_ATTACHMENT0,ee,fe);else le(L.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,ee,0);m(v)&&l(ee),t.unbindTexture()}x.depthBuffer&&_e(x)}function We(x){let v=x.textures;for(let L=0,k=v.length;L<k;L++){let Y=v[L];if(m(Y)){let X=T(x),pe=n.get(Y).__webglTexture;t.bindTexture(X,pe),l(X),t.unbindTexture()}}}let He=[],Be=[];function Ae(x){if(x.samples>0){if(we(x)===!1){let v=x.textures,L=x.width,k=x.height,Y=i.COLOR_BUFFER_BIT,X=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(x),ee=v.length>1;if(ee)for(let ge=0;ge<v.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let fe=x.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]);let j=n.get(v[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,L,k,0,0,L,k,Y,i.NEAREST),h===!0&&(He.length=0,Be.length=0,He.push(i.COLOR_ATTACHMENT0+ge),x.depthBuffer&&x.resolveDepthBuffer===!1&&(He.push(X),Be.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<v.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]);let j=n.get(v[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,j,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&h){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function st(x){return Math.min(s.maxSamples,x.samples)}function we(x){let v=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(x){let v=o.render.frame;u.get(x)!==v&&(u.set(x,v),x.update())}function rt(x,v){let L=x.colorSpace,k=x.format,Y=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||L!==Ji&&L!==mi&&(it.getTransfer(L)===ht?(k!==fn||Y!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function ce(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=O,this.setTexture2D=E,this.setTexture2DArray=C,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Le,this.setupRenderTarget=U,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=le,this.useMultisampledRTT=we}function Yx(i,e){function t(n,s=mi){let r,o=it.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===fn)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===zc)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ha||n===Va||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:$x,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new ah,l={},T=t.getContextAttributes(),b=null,M=null,P=[],R=[],w=new Ue,I=null,S=new Pt;S.viewport=new lt;let y=new Pt;y.viewport=new lt;let D=[S,y],O=new Ma,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=P[Z];return Q===void 0&&(Q=new js,P[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=P[Z];return Q===void 0&&(Q=new js,P[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=P[Z];return Q===void 0&&(Q=new js,P[Z]=Q),Q.getHandSpace()};function E(Z){let Q=R.indexOf(Z.inputSource);if(Q===-1)return;let le=P[Q];le!==void 0&&(le.update(Z.inputSource,Z.frame,c||o),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<P.length;Z++){let Q=R[Z];Q!==null&&(R[Z]=null,P[Z].disconnect(Q))}W=null,q=null,m.reset();for(let Z in l)delete l[Z];e.setRenderTarget(b),d=null,p=null,f=null,s=null,M=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",C),s.addEventListener("inputsourceschange",F),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Fe=null,ne=null;T.depth&&(ne=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=T.stencil?lr:Ys,Fe=T.stencil?ar:Zn);let _e={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(_e),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new ln(p.textureWidth,p.textureHeight,{format:fn,type:Fn,depthTexture:new es(p.textureWidth,p.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ln(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let Q=0;Q<Z.removed.length;Q++){let le=Z.removed[Q],Fe=R.indexOf(le);Fe>=0&&(R[Fe]=null,P[Fe].disconnect(le))}for(let Q=0;Q<Z.added.length;Q++){let le=Z.added[Q],Fe=R.indexOf(le);if(Fe===-1){for(let _e=0;_e<P.length;_e++)if(_e>=R.length){R.push(le),Fe=_e;break}else if(R[_e]===null){R[_e]=le,Fe=_e;break}if(Fe===-1)break}let ne=P[Fe];ne&&ne.connect(le)}}let N=new z,H=new z;function K(Z,Q,le){N.setFromMatrixPosition(Q.matrixWorld),H.setFromMatrixPosition(le.matrixWorld);let Fe=N.distanceTo(H),ne=Q.projectionMatrix.elements,_e=le.projectionMatrix.elements,Le=ne[14]/(ne[10]-1),U=ne[14]/(ne[10]+1),We=(ne[9]+1)/ne[5],He=(ne[9]-1)/ne[5],Be=(ne[8]-1)/ne[0],Ae=(_e[8]+1)/_e[0],st=Le*Be,we=Le*Ae,Xe=Fe/(-Be+Ae),rt=Xe*-Be;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(rt),Z.translateZ(Xe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ne[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ce=Le+Xe,x=U+Xe,v=st-rt,L=we+(Fe-rt),k=We*U/x*ce,Y=He*U/x*ce;Z.projectionMatrix.makePerspective(v,L,k,Y,ce,x),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,le=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(le=m.depthFar)),O.near=y.near=S.near=Q,O.far=y.far=S.far=le,(W!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,q=O.far),O.layers.mask=Z.layers.mask|6,S.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let Fe=Z.parent,ne=O.cameras;te(O,Fe);for(let _e=0;_e<ne.length;_e++)te(ne[_e],Fe);ne.length===2?K(O,S,y):O.projectionMatrix.copy(S.projectionMatrix),be(Z,O,Fe)};function be(Z,Q,le){le===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return h},this.setFoveation=function(Z){h=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return l[Z]};let Te=null;function Oe(Z,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){let le=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Fe=!1;le.length!==O.cameras.length&&(O.cameras.length=0,Fe=!0);for(let U=0;U<le.length;U++){let We=le[U],He=null;if(d!==null)He=d.getViewport(We);else{let Ae=f.getViewSubImage(p,We);He=Ae.viewport,U===0&&(e.setRenderTargetTextures(M,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(M))}let Be=D[U];Be===void 0&&(Be=new Pt,Be.layers.enable(U),Be.viewport=new lt,D[U]=Be),Be.matrix.fromArray(We.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(We.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(He.x,He.y,He.width,He.height),U===0&&(O.matrix.copy(Be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Fe===!0&&O.cameras.push(Be)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let U=f.getDepthInformation(le[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<le.length;U++){let We=le[U].camera;if(We){let He=l[We];He||(He=new Vr,l[We]=He);let Be=f.getCameraImage(We);He.sourceTexture=Be}}}}for(let le=0;le<P.length;le++){let Fe=R[le],ne=P[le];Fe!==null&&ne!==void 0&&ne.update(Fe,Q,c||o)}Te&&Te(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Ee=new Df;Ee.setAnimationLoop(Oe),this.setAnimationLoop=function(Z){Te=Z},this.dispose=function(){}}},fs=new cn,Jx=new tt;function Kx(i,e){function t(m,l){m.matrixAutoUpdate===!0&&m.updateMatrix(),l.value.copy(m.matrix)}function n(m,l){l.color.getRGB(m.fogColor.value,Wc(i)),l.isFog?(m.fogNear.value=l.near,m.fogFar.value=l.far):l.isFogExp2&&(m.fogDensity.value=l.density)}function s(m,l,T,b,M){l.isMeshBasicMaterial||l.isMeshLambertMaterial?r(m,l):l.isMeshToonMaterial?(r(m,l),f(m,l)):l.isMeshPhongMaterial?(r(m,l),u(m,l)):l.isMeshStandardMaterial?(r(m,l),p(m,l),l.isMeshPhysicalMaterial&&d(m,l,M)):l.isMeshMatcapMaterial?(r(m,l),g(m,l)):l.isMeshDepthMaterial?r(m,l):l.isMeshDistanceMaterial?(r(m,l),_(m,l)):l.isMeshNormalMaterial?r(m,l):l.isLineBasicMaterial?(o(m,l),l.isLineDashedMaterial&&a(m,l)):l.isPointsMaterial?h(m,l,T,b):l.isSpriteMaterial?c(m,l):l.isShadowMaterial?(m.color.value.copy(l.color),m.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(m,l){m.opacity.value=l.opacity,l.color&&m.diffuse.value.copy(l.color),l.emissive&&m.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(m.map.value=l.map,t(l.map,m.mapTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.bumpMap&&(m.bumpMap.value=l.bumpMap,t(l.bumpMap,m.bumpMapTransform),m.bumpScale.value=l.bumpScale,l.side===Yt&&(m.bumpScale.value*=-1)),l.normalMap&&(m.normalMap.value=l.normalMap,t(l.normalMap,m.normalMapTransform),m.normalScale.value.copy(l.normalScale),l.side===Yt&&m.normalScale.value.negate()),l.displacementMap&&(m.displacementMap.value=l.displacementMap,t(l.displacementMap,m.displacementMapTransform),m.displacementScale.value=l.displacementScale,m.displacementBias.value=l.displacementBias),l.emissiveMap&&(m.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,m.emissiveMapTransform)),l.specularMap&&(m.specularMap.value=l.specularMap,t(l.specularMap,m.specularMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest);let T=e.get(l),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,fs.copy(M),fs.x*=-1,fs.y*=-1,fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(fs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=l.reflectivity,m.ior.value=l.ior,m.refractionRatio.value=l.refractionRatio),l.lightMap&&(m.lightMap.value=l.lightMap,m.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,m.lightMapTransform)),l.aoMap&&(m.aoMap.value=l.aoMap,m.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,m.aoMapTransform))}function o(m,l){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,l.map&&(m.map.value=l.map,t(l.map,m.mapTransform))}function a(m,l){m.dashSize.value=l.dashSize,m.totalSize.value=l.dashSize+l.gapSize,m.scale.value=l.scale}function h(m,l,T,b){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,m.size.value=l.size*T,m.scale.value=b*.5,l.map&&(m.map.value=l.map,t(l.map,m.uvTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest)}function c(m,l){m.diffuse.value.copy(l.color),m.opacity.value=l.opacity,m.rotation.value=l.rotation,l.map&&(m.map.value=l.map,t(l.map,m.mapTransform)),l.alphaMap&&(m.alphaMap.value=l.alphaMap,t(l.alphaMap,m.alphaMapTransform)),l.alphaTest>0&&(m.alphaTest.value=l.alphaTest)}function u(m,l){m.specular.value.copy(l.specular),m.shininess.value=Math.max(l.shininess,1e-4)}function f(m,l){l.gradientMap&&(m.gradientMap.value=l.gradientMap)}function p(m,l){m.metalness.value=l.metalness,l.metalnessMap&&(m.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,m.metalnessMapTransform)),m.roughness.value=l.roughness,l.roughnessMap&&(m.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,m.roughnessMapTransform)),l.envMap&&(m.envMapIntensity.value=l.envMapIntensity)}function d(m,l,T){m.ior.value=l.ior,l.sheen>0&&(m.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),m.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(m.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,m.sheenColorMapTransform)),l.sheenRoughnessMap&&(m.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,m.sheenRoughnessMapTransform))),l.clearcoat>0&&(m.clearcoat.value=l.clearcoat,m.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(m.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,m.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(m.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Yt&&m.clearcoatNormalScale.value.negate())),l.dispersion>0&&(m.dispersion.value=l.dispersion),l.iridescence>0&&(m.iridescence.value=l.iridescence,m.iridescenceIOR.value=l.iridescenceIOR,m.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(m.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,m.iridescenceMapTransform)),l.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),l.transmission>0&&(m.transmission.value=l.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),l.transmissionMap&&(m.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,m.transmissionMapTransform)),m.thickness.value=l.thickness,l.thicknessMap&&(m.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=l.attenuationDistance,m.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(m.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(m.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=l.specularIntensity,m.specularColor.value.copy(l.specularColor),l.specularColorMap&&(m.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,m.specularColorMapTransform)),l.specularIntensityMap&&(m.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,l){l.matcap&&(m.matcap.value=l.matcap)}function _(m,l){let T=e.get(l).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(T,b){let M=b.program;n.uniformBlockBinding(T,M)}function c(T,b){let M=s[T.id];M===void 0&&(g(T),M=u(T),s[T.id]=M,T.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(T,P);let R=e.render.frame;r[T.id]!==R&&(p(T),r[T.id]=R)}function u(T){let b=f();T.__bindingPointIndex=b;let M=i.createBuffer(),P=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let b=s[T.id],M=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,w=M.length;R<w;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,y=I.length;S<y;S++){let D=I[S];if(d(D,R,S,P)===!0){let O=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],q=0;for(let E=0;E<W.length;E++){let C=W[E],F=_(C);typeof C=="number"||typeof C=="boolean"?(D.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,O+q,D.__data)):C.isMatrix3?(D.__data[0]=C.elements[0],D.__data[1]=C.elements[1],D.__data[2]=C.elements[2],D.__data[3]=0,D.__data[4]=C.elements[3],D.__data[5]=C.elements[4],D.__data[6]=C.elements[5],D.__data[7]=0,D.__data[8]=C.elements[6],D.__data[9]=C.elements[7],D.__data[10]=C.elements[8],D.__data[11]=0):(C.toArray(D.__data,q),q+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,b,M,P){let R=T.value,w=b+"_"+M;if(P[w]===void 0)return typeof R=="number"||typeof R=="boolean"?P[w]=R:P[w]=R.clone(),!0;{let I=P[w];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[w]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(T){let b=T.uniforms,M=0,P=16;for(let w=0,I=b.length;w<I;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,D=S.length;y<D;y++){let O=S[y],W=Array.isArray(O.value)?O.value:[O.value];for(let q=0,E=W.length;q<E;q++){let C=W[q],F=_(C),N=M%P,H=N%F.boundary,K=N+H;M+=H,K!==0&&P-K<F.storage&&(M+=P-K),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=F.storage}}}let R=M%P;return R>0&&(M+=P-R),T.__size=M,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function l(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:h,update:c,dispose:l}}var _l=class{constructor(e={}){let{canvas:t=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,l=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=on;let R=0,w=0,I=null,S=-1,y=null,D=new lt,O=new lt,W=null,q=new Pe(0),E=0,C=t.width,F=t.height,N=1,H=null,K=null,te=new lt(0,0,C,F),be=new lt(0,0,C,F),Te=!1,Oe=new er,Ee=!1,Z=!1,Q=new tt,le=new z,Fe=new lt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Le(){return I===null?N:1}let U=n;function We(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let V="webgl2";if(U=We(V,A),U===null)throw We(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let He,Be,Ae,st,we,Xe,rt,ce,x,v,L,k,Y,X,pe,ee,fe,ge,j,ie,ve,me,re,ye;function B(){He=new g0(U),He.init(),me=new Yx(U,He),Be=new c0(U,He,e,me),Ae=new Xx(U,He),Be.reversedDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),st=new v0(U),we=new Lx,Xe=new qx(U,He,Ae,we,Be,me,st),rt=new u0(M),ce=new m0(M),x=new Ep(U),re=new a0(U,x),v=new x0(U,x,st,re),L=new M0(U,v,x,st),j=new y0(U,Be,Xe),ee=new h0(we),k=new Px(M,rt,ce,He,Be,re,ee),Y=new Kx(M,we),X=new Ux,pe=new zx(He),ge=new o0(M,rt,ce,Ae,L,d,h),fe=new Gx(M,L,Be),ye=new jx(U,st,Be,Ae),ie=new l0(U,He,st),ve=new _0(U,He,st),st.programs=k.programs,M.capabilities=Be,M.extensions=He,M.properties=we,M.renderLists=X,M.shadowMap=fe,M.state=Ae,M.info=st}B();let ae=new lh(M,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(C,F,!1))},this.getSize=function(A){return A.set(C,F)},this.setSize=function(A,V,$=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=A,F=V,t.width=Math.floor(A*N),t.height=Math.floor(V*N),$===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(C*N,F*N).floor()},this.setDrawingBufferSize=function(A,V,$){C=A,F=V,N=$,t.width=Math.floor(A*$),t.height=Math.floor(V*$),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,V,$,J){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,V,$,J),Ae.viewport(D.copy(te).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,V,$,J){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,V,$,J),Ae.scissor(O.copy(be).multiplyScalar(N).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){Ae.setScissorTest(Te=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,$=!0){let J=0;if(A){let G=!1;if(I!==null){let ue=I.texture.format;G=ue===ka||ue===Oa||ue===Ba}if(G){let ue=I.texture.type,Se=ue===Fn||ue===Zn||ue===or||ue===ar||ue===Na||ue===Fa,Ie=ge.getClearColor(),Re=ge.getClearAlpha(),Ge=Ie.r,Ye=Ie.g,ze=Ie.b;Se?(g[0]=Ge,g[1]=Ye,g[2]=ze,g[3]=Re,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ge,_[1]=Ye,_[2]=ze,_[3]=Re,U.clearBufferiv(U.COLOR,0,_))}else J|=U.COLOR_BUFFER_BIT}V&&(J|=U.DEPTH_BUFFER_BIT),$&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ge.dispose(),X.dispose(),pe.dispose(),we.dispose(),rt.dispose(),ce.dispose(),L.dispose(),re.dispose(),ye.dispose(),k.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Wn),ae.removeEventListener("sessionend",Oh),Hi.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=st.autoReset,V=fe.enabled,$=fe.autoUpdate,J=fe.needsUpdate,G=fe.type;B(),st.autoReset=A,fe.enabled=V,fe.autoUpdate=$,fe.needsUpdate=J,fe.type=G}function he(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){let V=A.target;V.removeEventListener("dispose",oe),De(V)}function De(A){$e(A),we.remove(A)}function $e(A){let V=we.get(A).programs;V!==void 0&&(V.forEach(function($){k.releaseProgram($)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,$,J,G,ue){V===null&&(V=ne);let Se=G.isMesh&&G.matrixWorld.determinant()<0,Ie=Id(A,V,$,J,G);Ae.setMaterial(J,Se);let Re=$.index,Ge=1;if(J.wireframe===!0){if(Re=v.getWireframeAttribute($),Re===void 0)return;Ge=2}let Ye=$.drawRange,ze=$.attributes.position,Qe=Ye.start*Ge,dt=(Ye.start+Ye.count)*Ge;ue!==null&&(Qe=Math.max(Qe,ue.start*Ge),dt=Math.min(dt,(ue.start+ue.count)*Ge)),Re!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Re.count)):ze!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,ze.count));let Et=dt-Qe;if(Et<0||Et===1/0)return;re.setup(G,J,Ie,$,Re);let _t,pt=ie;if(Re!==null&&(_t=x.get(Re),pt=ve,pt.setIndex(_t)),G.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*Le()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(G.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),Ae.setLineWidth(Ve*Le()),G.isLineSegments?pt.setMode(U.LINES):G.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else G.isPoints?pt.setMode(U.POINTS):G.isSprite&&pt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,St=G._multiDrawCounts,ot=G._multiDrawCount,tn=Re?x.get(Re).bytesPerElement:1,Ps=we.get(J).currentProgram.getUniforms();for(let nn=0;nn<ot;nn++)Ps.setValue(U,"_gl_DrawID",nn),pt.render(Ve[nn]/tn,St[nn])}else if(G.isInstancedMesh)pt.renderInstances(Qe,Et,G.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,St=Math.min($.instanceCount,Ve);pt.renderInstances(Qe,Et,St)}else pt.render(Qe,Et)};function gt(A,V,$){A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=Yt,A.needsUpdate=!0,Mo(A,V,$),A.side=Jt,A.needsUpdate=!0,Mo(A,V,$),A.side=At):Mo(A,V,$)}this.compile=function(A,V,$=null){$===null&&($=A),l=pe.get($),l.init(V),b.push(l),$.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),A!==$&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(l.pushLight(G),G.castShadow&&l.pushShadow(G))}),l.setupLights();let J=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let Ie=ue[Se];gt(Ie,$,G),J.add(Ie)}else gt(ue,$,G),J.add(ue)}),l=b.pop(),J},this.compileAsync=function(A,V,$=null){let J=this.compile(A,V,$);return new Promise(G=>{function ue(){if(J.forEach(function(Se){we.get(Se).currentProgram.isReady()&&J.delete(Se)}),J.size===0){G(A);return}setTimeout(ue,10)}He.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ct=null;function ii(A){ct&&ct(A)}function Wn(){Hi.stop()}function Oh(){Hi.start()}let Hi=new Df;Hi.setAnimationLoop(ii),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(A){ct=A,ae.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},ae.addEventListener("sessionstart",Wn),ae.addEventListener("sessionend",Oh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(V),V=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,V,I),l=pe.get(A,b.length),l.init(V),b.push(l),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Oe.setFromProjectionMatrix(Q,Pn,V.reversedDepth),Z=this.localClippingEnabled,Ee=ee.init(this.clippingPlanes,Z),m=X.get(A,T.length),m.init(),T.push(m),ae.enabled===!0&&ae.isPresenting===!0){let ue=M.xr.getDepthSensingMesh();ue!==null&&kl(ue,V,-1/0,M.sortObjects)}kl(A,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,K),_e=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,_e&&ge.addToRenderList(m,A),this.info.render.frame++,Ee===!0&&ee.beginShadows();let $=l.state.shadowsArray;fe.render($,A,V),Ee===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,G=m.transmissive;if(l.setupLights(),V.isArrayCamera){let ue=V.cameras;if(G.length>0)for(let Se=0,Ie=ue.length;Se<Ie;Se++){let Re=ue[Se];zh(J,G,A,Re)}_e&&ge.render(A);for(let Se=0,Ie=ue.length;Se<Ie;Se++){let Re=ue[Se];kh(m,A,Re,Re.viewport)}}else G.length>0&&zh(J,G,A,V),_e&&ge.render(A),kh(m,A,V);I!==null&&w===0&&(Xe.updateMultisampleRenderTarget(I),Xe.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,V),re.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(l=b[b.length-1],Ee===!0&&ee.setGlobalState(M.clippingPlanes,l.state.camera)):l=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function kl(A,V,$,J){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)l.pushLight(A),A.castShadow&&l.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Oe.intersectsSprite(A)){J&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);let Se=L.update(A),Ie=A.material;Ie.visible&&m.push(A,Se,Ie,$,Fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Oe.intersectsObject(A))){let Se=L.update(A),Ie=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Fe.copy(Se.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(Ie)){let Re=Se.groups;for(let Ge=0,Ye=Re.length;Ge<Ye;Ge++){let ze=Re[Ge],Qe=Ie[ze.materialIndex];Qe&&Qe.visible&&m.push(A,Se,Qe,$,Fe.z,ze)}}else Ie.visible&&m.push(A,Se,Ie,$,Fe.z,null)}}let ue=A.children;for(let Se=0,Ie=ue.length;Se<Ie;Se++)kl(ue[Se],V,$,J)}function kh(A,V,$,J){let G=A.opaque,ue=A.transmissive,Se=A.transparent;l.setupLightsView($),Ee===!0&&ee.setGlobalState(M.clippingPlanes,$),J&&Ae.viewport(D.copy(J)),G.length>0&&yo(G,V,$),ue.length>0&&yo(ue,V,$),Se.length>0&&yo(Se,V,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function zh(A,V,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[J.id]===void 0&&(l.state.transmissionRenderTarget[J.id]=new ln(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Pi:Fn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ue=l.state.transmissionRenderTarget[J.id],Se=J.viewport||D;ue.setSize(Se.z*M.transmissionResolutionScale,Se.w*M.transmissionResolutionScale);let Ie=M.getRenderTarget(),Re=M.getActiveCubeFace(),Ge=M.getActiveMipmapLevel();M.setRenderTarget(ue),M.getClearColor(q),E=M.getClearAlpha(),E<1&&M.setClearColor(16777215,.5),M.clear(),_e&&ge.render($);let Ye=M.toneMapping;M.toneMapping=Nn;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),l.setupLightsView(J),Ee===!0&&ee.setGlobalState(M.clippingPlanes,J),yo(A,$,J),Xe.updateMultisampleRenderTarget(ue),Xe.updateRenderTargetMipmap(ue),He.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Et=V.length;dt<Et;dt++){let _t=V[dt],pt=_t.object,Ve=_t.geometry,St=_t.material,ot=_t.group;if(St.side===At&&pt.layers.test(J.layers)){let tn=St.side;St.side=Yt,St.needsUpdate=!0,Hh(pt,$,J,Ve,St,ot),St.side=tn,St.needsUpdate=!0,Qe=!0}}Qe===!0&&(Xe.updateMultisampleRenderTarget(ue),Xe.updateRenderTargetMipmap(ue))}M.setRenderTarget(Ie,Re,Ge),M.setClearColor(q,E),ze!==void 0&&(J.viewport=ze),M.toneMapping=Ye}function yo(A,V,$){let J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ue=A.length;G<ue;G++){let Se=A[G],Ie=Se.object,Re=Se.geometry,Ge=Se.group,Ye=Se.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),Ie.layers.test($.layers)&&Hh(Ie,V,$,Re,Ye,Ge)}}function Hh(A,V,$,J,G,ue){A.onBeforeRender(M,V,$,J,G,ue),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(M,V,$,J,A,ue),G.transparent===!0&&G.side===At&&G.forceSinglePass===!1?(G.side=Yt,G.needsUpdate=!0,M.renderBufferDirect($,V,J,G,A,ue),G.side=Jt,G.needsUpdate=!0,M.renderBufferDirect($,V,J,G,A,ue),G.side=At):M.renderBufferDirect($,V,J,G,A,ue),A.onAfterRender(M,V,$,J,G,ue)}function Mo(A,V,$){V.isScene!==!0&&(V=ne);let J=we.get(A),G=l.state.lights,ue=l.state.shadowsArray,Se=G.state.version,Ie=k.getParameters(A,G.state,ue,V,$),Re=k.getProgramCacheKey(Ie),Ge=J.programs;J.environment=A.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(A.isMeshStandardMaterial?ce:rt).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",oe),Ge=new Map,J.programs=Ge);let Ye=Ge.get(Re);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===Se)return Gh(A,Ie),Ye}else Ie.uniforms=k.getUniforms(A),A.onBeforeCompile(Ie,M),Ye=k.acquireProgram(Ie,Re),Ge.set(Re,Ye),J.uniforms=Ie.uniforms;let ze=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Gh(A,Ie),J.needsLights=Ld(A),J.lightsStateVersion=Se,J.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function Vh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Gh(A,V){let $=we.get(A);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Id(A,V,$,J,G){V.isScene!==!0&&(V=ne),Xe.resetTextureUnits();let ue=V.fog,Se=J.isMeshStandardMaterial?V.environment:null,Ie=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ji,Re=(J.isMeshStandardMaterial?ce:rt).get(J.envMap||Se),Ge=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!$.morphAttributes.position,Qe=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color,Et=Nn;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=M.toneMapping);let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pt=_t!==void 0?_t.length:0,Ve=we.get(J),St=l.state.lights;if(Ee===!0&&(Z===!0||A!==y)){let Xt=A===y&&J.id===S;ee.setState(J,A,Xt)}let ot=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==St.state.version||Ve.outputColorSpace!==Ie||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Re||J.fog===!0&&Ve.fog!==ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==Ye||Ve.morphTargets!==ze||Ve.morphNormals!==Qe||Ve.morphColors!==dt||Ve.toneMapping!==Et||Ve.morphTargetsCount!==pt)&&(ot=!0):(ot=!0,Ve.__version=J.version);let tn=Ve.currentProgram;ot===!0&&(tn=Mo(J,V,G));let Ps=!1,nn=!1,Er=!1,wt=tn.getUniforms(),vn=Ve.uniforms;if(Ae.useProgram(tn.program)&&(Ps=!0,nn=!0,Er=!0),J.id!==S&&(S=J.id,nn=!0),Ps||y!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(U,"projectionMatrix",A.projectionMatrix),wt.setValue(U,"viewMatrix",A.matrixWorldInverse);let $t=wt.map.cameraPosition;$t!==void 0&&$t.setValue(U,le.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&wt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,nn=!0,Er=!0)}if(G.isSkinnedMesh){wt.setOptional(U,G,"bindMatrix"),wt.setOptional(U,G,"bindMatrixInverse");let Xt=G.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),wt.setValue(U,"boneTexture",Xt.boneTexture,Xe))}G.isBatchedMesh&&(wt.setOptional(U,G,"batchingTexture"),wt.setValue(U,"batchingTexture",G._matricesTexture,Xe),wt.setOptional(U,G,"batchingIdTexture"),wt.setValue(U,"batchingIdTexture",G._indirectTexture,Xe),wt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(U,"batchingColorTexture",G._colorsTexture,Xe));let yn=$.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&j.update(G,$,tn),(nn||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,wt.setValue(U,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(vn.envMap.value=Re,vn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),nn&&(wt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ve.needsLights&&Pd(vn,Er),ue&&J.fog===!0&&Y.refreshFogUniforms(vn,ue),Y.refreshMaterialUniforms(vn,J,N,F,l.state.transmissionRenderTarget[A.id]),fr.upload(U,Vh(Ve),vn,Xe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(fr.upload(U,Vh(Ve),vn,Xe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(U,"center",G.center),wt.setValue(U,"modelViewMatrix",G.modelViewMatrix),wt.setValue(U,"normalMatrix",G.normalMatrix),wt.setValue(U,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Xt=J.uniformsGroups;for(let $t=0,zl=Xt.length;$t<zl;$t++){let Vi=Xt[$t];ye.update(Vi,tn),ye.bind(Vi,tn)}}return tn}function Pd(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Ld(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,V,$){let J=we.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=V,we.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let $=we.get(A);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Dd=U.createFramebuffer();this.setRenderTarget=function(A,V=0,$=0){I=A,R=V,w=$;let J=!0,G=null,ue=!1,Se=!1;if(A){let Re=we.get(A);if(Re.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Re.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(Re.__hasExternalTextures)Xe.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(Re.__boundDepthTexture!==ze){if(ze!==null&&we.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);let Ye=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][$]:G=Ye[V],ue=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?G=we.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[$]:G=Ye,D.copy(A.viewport),O.copy(A.scissor),W=A.scissorTest}else D.copy(te).multiplyScalar(N).floor(),O.copy(be).multiplyScalar(N).floor(),W=Te;if($!==0&&(G=Dd),Ae.bindFramebuffer(U.FRAMEBUFFER,G)&&J&&Ae.drawBuffers(A,G),Ae.viewport(D),Ae.scissor(O),Ae.setScissorTest(W),ue){let Re=we.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Re.__webglTexture,$)}else if(Se){let Re=V;for(let Ge=0;Ge<A.textures.length;Ge++){let Ye=we.get(A.textures[Ge]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ge,Ye.__webglTexture,$,Re)}}else if(A!==null&&$!==0){let Re=we.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(A,V,$,J,G,ue,Se,Ie=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){Ae.bindFramebuffer(U.FRAMEBUFFER,Re);try{let Ge=A.textures[Ie],Ye=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-J&&$>=0&&$<=A.height-G&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(V,$,J,G,me.convert(Ye),me.convert(ze),ue))}finally{let Ge=I!==null?we.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,V,$,J,G,ue,Se,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re)if(V>=0&&V<=A.width-J&&$>=0&&$<=A.height-G){Ae.bindFramebuffer(U.FRAMEBUFFER,Re);let Ge=A.textures[Ie],Ye=Ge.format,ze=Ge.type;if(!Be.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(V,$,J,G,me.convert(Ye),me.convert(ze),0);let dt=I!==null?we.get(I).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,dt);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await of(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.deleteBuffer(Qe),U.deleteSync(Et),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,$=0){let J=Math.pow(2,-$),G=Math.floor(A.image.width*J),ue=Math.floor(A.image.height*J),Se=V!==null?V.x:0,Ie=V!==null?V.y:0;Xe.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Se,Ie,G,ue),Ae.unbindTexture()};let Ud=U.createFramebuffer(),Nd=U.createFramebuffer();this.copyTextureToTexture=function(A,V,$=null,J=null,G=0,ue=null){ue===null&&(G!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let Se,Ie,Re,Ge,Ye,ze,Qe,dt,Et,_t=A.isCompressedTexture?A.mipmaps[ue]:A.image;if($!==null)Se=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Ye=$.min.y,ze=$.isBox3?$.min.z:0;else{let yn=Math.pow(2,-G);Se=Math.floor(_t.width*yn),Ie=Math.floor(_t.height*yn),A.isDataArrayTexture?Re=_t.depth:A.isData3DTexture?Re=Math.floor(_t.depth*yn):Re=1,Ge=0,Ye=0,ze=0}J!==null?(Qe=J.x,dt=J.y,Et=J.z):(Qe=0,dt=0,Et=0);let pt=me.convert(V.format),Ve=me.convert(V.type),St;V.isData3DTexture?(Xe.setTexture3D(V,0),St=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),St=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),St=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let ot=U.getParameter(U.UNPACK_ROW_LENGTH),tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=U.getParameter(U.UNPACK_SKIP_PIXELS),nn=U.getParameter(U.UNPACK_SKIP_ROWS),Er=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ze);let wt=A.isDataArrayTexture||A.isData3DTexture,vn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let yn=we.get(A),Xt=we.get(V),$t=we.get(yn.__renderTarget),zl=we.get(Xt.__renderTarget);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,$t.__webglFramebuffer),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let Vi=0;Vi<Re;Vi++)wt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(A).__webglTexture,G,ze+Vi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(V).__webglTexture,ue,Et+Vi)),U.blitFramebuffer(Ge,Ye,Se,Ie,Qe,dt,Se,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||we.has(A)){let yn=we.get(A),Xt=we.get(V);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,Ud),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nd);for(let $t=0;$t<Re;$t++)wt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,G,ze+$t):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,G),vn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,ue,Et+$t):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,ue),G!==0?U.blitFramebuffer(Ge,Ye,Se,Ie,Qe,dt,Se,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):vn?U.copyTexSubImage3D(St,ue,Qe,dt,Et+$t,Ge,Ye,Se,Ie):U.copyTexSubImage2D(St,ue,Qe,dt,Ge,Ye,Se,Ie);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(St,ue,Qe,dt,Et,Se,Ie,Re,pt,Ve,_t.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(St,ue,Qe,dt,Et,Se,Ie,Re,pt,_t.data):U.texSubImage3D(St,ue,Qe,dt,Et,Se,Ie,Re,pt,Ve,_t):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ue,Qe,dt,Se,Ie,pt,Ve,_t.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ue,Qe,dt,_t.width,_t.height,pt,_t.data):U.texSubImage2D(U.TEXTURE_2D,ue,Qe,dt,Se,Ie,pt,Ve,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,ot),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),U.pixelStorei(U.UNPACK_SKIP_ROWS,nn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Er),ue===0&&V.generateMipmaps&&U.generateMipmap(St),Ae.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){R=0,w=0,I=null,Ae.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ke={},zf=i=>{ke=i},yt={square:{W:3.6,D:3.6,H:2.5,win:[{side:"left",c:-.15,y:.62,w:1.5,h:1.45}]},long:{W:4.8,D:3.3,H:2.6,win:[{side:"left",c:0,y:.5,w:1.45,h:1.65},{side:"back",c:-.95,y:.85,w:1.25,h:1.2}]},attic:{W:4.1,D:3.6,H:2.55,knee:1.05,run:1.35,win:[{side:"slope",c:-.55,y:.34,w:.95,h:1.05},{side:"slope",c:.75,y:.34,w:.95,h:1.05}]}},Li=(i,e,t)=>e>t?(e+t)/2:Math.min(t,Math.max(e,i)),Sl=Math.PI/180,Hf=(i,e)=>{let t=Math.abs(Math.cos(e*Sl)),n=Math.abs(Math.sin(e*Sl));return i.round?[i.w,i.d]:[i.w*t+i.d*n,i.w*n+i.d*t]},gs=(i,e,t)=>{let n=i.r*Sl,s=e-i.x,r=t-i.z;return[s*Math.cos(n)-r*Math.sin(n),s*Math.sin(n)+r*Math.cos(n)]},Kn=(i,e,t)=>{let n=i.r*Sl;return[i.x+e*Math.cos(n)+t*Math.sin(n),i.z-e*Math.sin(n)+t*Math.cos(n)]},Of=(i,e,t,n=0,s=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>Kn(i,n+r*e/2,s+o*t/2));function yl(i,e){let t=ke[i.k],n=ke[e.k];if(t.round&&n.round)return Math.hypot(i.x-e.x,i.z-e.z)<(t.w+n.w)/2-.02;let s=Of(i,t.w-.02,t.d-.02),r=Of(e,n.w-.02,n.d-.02);for(let o of[s,r])for(let a=0;a<2;a++){let h=o[a+1][1]-o[a][1],c=o[a][0]-o[a+1][0],u=d=>d.map(([g,_])=>g*h+_*c),f=u(s),p=u(r);if(Math.max(...f)<=Math.min(...p)||Math.max(...p)<=Math.min(...f))return!1}return!0}var hh=i=>i==="back"||i==="front",kf=i=>hh(i.wall)?i.x:i.z,bl=i=>{let e=ke[i.k];return e.at===0?[i.y,i.y+e.h]:e.shelf?[i.y-.2,i.y+.06]:e.k==="stringlights"?[i.y-.24,i.y]:[i.y-e.h/2,i.y+e.h/2]};function Qx(i,e){if(i.id===e.id)return!1;let t=ke[i.k].kind,n=ke[e.k].kind;if(t==="rug"||n==="rug")return t===n&&!1;if(t==="wall"&&n==="wall"){let a=bl(i),h=bl(e);return i.wall===e.wall&&Math.abs(kf(i)-kf(e))<(ke[i.k].w+ke[e.k].w)/2-.01&&a[0]<h[1]-.01&&h[0]<a[1]-.01}if(t==="top"&&n==="top")return(i.on||null)===(e.on||null)&&yl(i,e);if(t==="ceiling"&&n==="ceiling"||t==="floor"&&n==="floor")return yl(i,e);let s=t==="wall"?i:n==="wall"?e:null,r=t==="floor"?i:n==="floor"?e:null;if(s&&r){let a=ke[s.k],h=ke[r.k];if(bl(s)[0]>h.h-.02)return!1;let[c,u]=Hf(h,r.r),f=hh(s.wall);return Math.abs(r.x-s.x)<(c+(f?a.w:a.d*2))/2-.01&&Math.abs(r.z-s.z)<(u+(f?a.d*2:a.w))/2-.01}let o=t==="top"?i:n==="top"?e:null;return o&&r&&!o.on?yl(i,e):!1}function ms(i,e,t=.05){let n=yt[i.shape],s=ke[e.k],r={...e},o=g=>Math.round(g/t)*t;if(s.kind==="wall"){let g=r.wall||"back";g==="left"&&n.knee&&(s.at===0||s.h>n.knee-.3||s.shelf||r.k==="stringlights")&&(g="back");let _=hh(g),m=(_?n.W:n.D)/2-s.w/2-.02,l=-m,T=o(_?r.x:r.z);n.knee&&_&&(l=-n.W/2+n.run*.85+s.w/2),T=Li(T,l,m);let b=g==="left"&&n.knee?n.knee:n.H,M=s.at===0?0:s.shelf?.35:r.k==="stringlights"?1.5:.12+s.h/2,P=s.at===0?0:b-(s.shelf?.35:r.k==="stringlights"?.1:s.h/2+.08);r.y=Li(o(r.y??s.at),M,P),r.wall=g;for(let R of n.win)if(R.side===g&&r.k!=="stringlights"){let[w,I]=bl(r),S=(s.w+R.w)/2+.12;if(I>R.y-.08&&w<R.y+R.h+.1&&Math.abs(T-R.c)<S){let y=[R.c-S,R.c+S].filter(D=>D>=l-.001&&D<=m+.001).sort((D,O)=>Math.abs(D-T)-Math.abs(O-T));if(y.length)T=y[0];else if(g!=="right")return ms(i,{...r,wall:g==="left"?"back":"right",x:0,z:0},t)}}if(g==="right"&&r.k!=="stringlights"){let R=n.D/2-.62,w=s.w/2+.5;Math.abs(T-R)<w&&(T=Li(R-w,l,m))}return _?(r.x=T,r.z=(g==="back"?-1:1)*n.D/2,r.r=g==="back"?0:180):(r.z=T,r.x=(g==="left"?-1:1)*n.W/2,r.r=g==="left"?90:270),r}if(delete r.wall,s.kind==="ceiling")return r.y=n.H,r.x=Li(o(r.x),-n.W/2+.35+(n.run||0),n.W/2-.35),r.z=Li(o(r.z),-n.D/2+.35,n.D/2-.35),r;let[a,h]=Hf(s,r.r),c=n.knee&&s.h>n.knee-.05?(s.h-n.knee)*n.run/(n.H-n.knee)+.05:0,u=.025;if(s.kind==="top"){let g=uh(i,r.x,r.z,s,r.on);if(g)return r.on=g.id,r.y=g.y,r.x=g.x,r.z=g.z,r;delete r.on}r.y=0;let f=[-n.W/2+a/2+u+c,n.W/2-a/2-u],p=[-n.D/2+h/2+u,n.D/2-h/2-u],d=(g,_)=>{g=Li(o(g),..._);for(let m of _)Math.abs(g-m)<.07&&_[0]<_[1]&&(g=m);return g};return r.x=d(r.x,f),r.z=d(r.z,p),r}function uh(i,e,t,n,s){let r=null,o=Math.max(n.w,n.d)*.36;for(let a of i.items)for(let[h,c,u,f,p]of ke[a.k].tops||[]){let[d,g]=gs(a,e,t);if(d<h-.08||d>u+.08||g<c-.08||g>f+.08)continue;let _=(a.y||0)+p,[m,l]=Kn(a,Li(d,h+o,u-o),Li(g,c+o,f-o)),T=(a.id===s?10:0)+_;(!r||T>r.s)&&(r={id:a.id,y:_,x:m,z:l,s:T})}return r}var gr=(i,e)=>i.items.filter(t=>Qx(e,t));function jn(i,e){let t=ke[e.k],n=yt[i.shape],s=t.kind==="top"?i.items.filter(u=>ke[u.k].tops):[],r=u=>!gr(i,u).length&&(u.on||!s.length||t.kind!=="top"),o=ms(i,e);if(r(o))return o;let a=null,h=1e9,c=u=>{let f=ms(i,u);if(!r(f))return;let p=Math.hypot(f.x-e.x,f.z-e.z)+(u.r!==e.r&&t.kind==="floor"?.6:0)+Math.abs((f.y||0)-(e.y||f.y||0))*.6;p<h&&(h=p,a=f)};if(s.length){for(let u of s)for(let[f,p,d,g]of ke[u.k].tops)for(let _=f+.06;_<d;_+=.09)for(let m=p+.05;m<g;m+=.08){let[l,T]=Kn(u,_,m);c({...e,x:l,z:T,on:u.id})}if(a)return a;s.length=0}if(t.kind==="wall"){for(let u of["back","left","right"])for(let f=-2.4;f<=2.4;f+=.12)for(let p of t.at===0?[0]:[0,.3,-.3])c({...e,wall:u,x:u==="back"?f:u==="left"?-n.W/2:n.W/2,z:u==="back"?-n.D/2:f,y:(e.y??t.at)+p});return a}for(let u of t.round?[e.r]:[e.r,(e.r+90)%360])for(let f=-n.W/2;f<=n.W/2;f+=.12)for(let p=-n.D/2;p<=n.D/2;p+=.12)c({...e,x:f,z:p,r:u});return a}function xr(i,e,t){for(let n of i.items)if(n.on===e.id){let[s,r]=gs(e,n.x,n.z),[o,a]=Kn(t,s,r);n.x=o,n.z=a,n.r=(n.r+t.r-e.r+720)%360,n.y+=(t.y||0)-(e.y||0)}}function Vf(i){let e=i.items,t=[],n={rug:0,floor:1,wall:2,ceiling:3,top:4},s=r=>ke[r.k].w*ke[r.k].d;i.items=[];for(let r of[...e].sort((o,a)=>n[ke[o.k].kind]-n[ke[a.k].kind]||s(a)-s(o))){let o=jn(i,r);o?i.items.push(o):t.push(r)}return t}var e_=i=>btoa(String.fromCharCode(...new TextEncoder().encode(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),t_=i=>new TextDecoder().decode(Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0))),n_=/^#[0-9a-f]{6}$/i,Qt=(i,e,t,n)=>(i=typeof i=="number"?i:NaN,Number.isFinite(i)?Math.min(t,Math.max(e,i)):n),Ml=i=>Math.round((i||0)*100)/100,_r=["cat","shiba","corgi","spaniel"],Gf=["kind","base","mark","pale","white","nose","eye","eye2","pattern","wh","under","seed","fur","chub"],vr=i=>e_(JSON.stringify([1,i.shape,i.wall,i.paper,i.wall2,i.floor,i.floorc,i.curtain,Ml(i.hour),Gf.map(e=>i.pet[e]??0),i.name,i.items.map(e=>[e.k,Ml(e.x),Ml(e.y),Ml(e.z),Math.round(e.r),e.a,e.b,e.wall?e.wall[0]:0,e.on??0,e.id])]));function so(i){try{let e=JSON.parse(t_(i));if(e[0]!==1||!Object.hasOwn(yt,e[1]))return null;let t=(a,h)=>typeof a=="string"&&n_.test(a)?a:h,n={};Gf.forEach((a,h)=>n[a]=e[9][h]);let s={kind:_r.includes(n.kind)?n.kind:"cat",base:t(n.base,"#c98a45"),mark:t(n.mark,"#5a3a22"),pale:t(n.pale,"#e6d3b4"),white:t(n.white,"#f1ece4"),nose:t(n.nose,"#c9776f"),eye:t(n.eye,"#b98d3a"),eye2:t(n.eye2,null),pattern:Math.round(Qt(n.pattern,0,5,0)),wh:Qt(n.wh,0,1,0),under:Qt(n.under,0,1,0),seed:Qt(n.seed,0,999,1),fur:Qt(n.fur,.6,2,1),chub:Qt(n.chub,0,1.4,0)},r={shape:e[1],wall:t(e[2],"#c9cfae"),paper:Math.round(Qt(e[3],0,4,0)),wall2:t(e[4],"#f1ece0"),floor:Math.round(Qt(e[5],0,4,0)),floorc:t(e[6],"#b98a57"),curtain:t(e[7],0),hour:Qt(e[8],0,1,.3),pet:s,name:typeof e[10]=="string"?[...e[10]].slice(0,18).join(""):"",items:[]},o=new Set;for(let a of(Array.isArray(e[11])?e[11]:[]).slice(0,60)){if(!Array.isArray(a)||!Object.hasOwn(ke,a[0]))continue;let h=Math.round(Qt(a[9],1,1e6,1));for(;o.has(h);)h++;o.add(h);let c={k:a[0],id:h,x:Qt(a[1],-4,4,0),y:Qt(a[2],0,3,0),z:Qt(a[3],-4,4,0),r:Qt(a[4],-720,720,0),a:t(a[5],ke[a[0]].A),b:t(a[6],ke[a[0]].B||"#888888")};ke[a[0]].kind==="wall"&&(c.wall={b:"back",l:"left",r:"right",f:"front"}[a[7]]||"back"),a[8]&&(c.on=a[8]),r.items.push(c)}for(let a of r.items)a.on&&!o.has(a.on)&&delete a.on;return r}catch{return null}}var Rt=(i,e,t,n=[])=>{let s=[i,e,...n.filter(o=>o>i+1e-4&&o<e-1e-4)].sort((o,a)=>o-a),r=[i];for(let o=1;o<s.length;o++){let a=Math.max(1,Math.ceil((s[o]-s[o-1])/t-1e-6));for(let h=1;h<=a;h++)r.push(s[o-1]+(s[o]-s[o-1])*h/a)}return r},fh=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.m=[],this.i=[]}get count(){return this.p.length/3}sheet(e,t,n,s,r,o,a,h,c=[],u=null){let f=this.count,p=s.length;for(let _ of r)for(let m of s){let l=u?u(m,_):_;this.p.push(e[0]+t[0]*m+n[0]*l,e[1]+t[1]*m+n[1]*l,e[2]+t[2]*m+n[2]*l),this.n.push(...o),this.uv.push(m,l),this.c.push(...a),this.m.push(h)}let d=[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],g=d[0]*o[0]+d[1]*o[1]+d[2]*o[2]>0;for(let _=0;_<r.length-1;_++)for(let m=0;m<p-1;m++){let l=(s[m]+s[m+1])/2,T=(r[_]+r[_+1])/2;if(c.some(w=>l>w[0]&&l<w[1]&&T>w[2]&&T<w[3]))continue;let b=f+_*p+m,M=b+1,P=b+p+1,R=b+p;g?this.i.push(b,M,P,b,P,R):this.i.push(b,P,M,b,R,P)}}box(e,t,n,s,r,o,a,h,c=.12){let u=Rt(0,s-e,c),f=Rt(0,r-t,c),p=Rt(0,o-n,c),d=[1,0,0],g=[0,1,0],_=[0,0,1];this.sheet([e,t,o],d,g,u,f,[0,0,1],a,h),this.sheet([e,t,n],d,g,u,f,[0,0,-1],a,h),this.sheet([s,t,n],_,g,p,f,[1,0,0],a,h),this.sheet([e,t,n],_,g,p,f,[-1,0,0],a,h),this.sheet([e,r,n],d,_,u,p,[0,1,0],a,h),this.sheet([e,t,n],d,_,u,p,[0,-1,0],a,h)}frame(e,t,n,s,r){for(let a=e;a<this.count;a++)for(let[h,c]of[[this.p,1],[this.n,0]]){let u=h[a*3],f=h[a*3+1],p=h[a*3+2];for(let d=0;d<3;d++)h[a*3+d]=u*t[d]+f*n[d]+p*s[d]+c*r[d]}if((t[1]*n[2]-t[2]*n[1])*s[0]+(t[2]*n[0]-t[0]*n[2])*s[1]+(t[0]*n[1]-t[1]*n[0])*s[2]<0){for(let a=0;a<this.i.length;a+=3)if(this.i[a]>=e){let h=this.i[a+1];this.i[a+1]=this.i[a+2],this.i[a+2]=h}}}},et=.1,gi=[.93,.915,.875,0],Qn=[.9,.875,.82,0],Wf=[.5,.5,.5,1],dh=[.78,.6,.33,0],ei=5,On=0,Di=[1,0,0],wn=[0,1,0],En=[0,0,1];function i_(i,e,t,n){let r=(o,a,h,c,u=-et*.75,f=-et*.3)=>i.box(o,a,u,h,c,f,gi,ei);if(r(0,0,e,.045),r(0,t-.045,e,t),r(0,.045,.045,t-.045),r(e-.045,.045,e,t-.045),n)for(let[o,a,h,c]of[[-.04,-.04,0,t+.04],[e,-.04,e+.04,t+.04],[0,-.04,e,0],[0,t,e,t+.04]])i.box(o,a,0,h,c,.012,gi,ei);else{r(e/2-.022,.045,e/2+.022,t-.045);let o=t*.66;r(.045,o-.014,e-.045,o+.014,-et*.68,-et*.4);for(let a of[e*.25,e*.75])r(a-.008,o,a+.008,t-.045,-et*.62,-et*.46);i.box(-.05,-.032,-et*.3,e+.05,0,.1,gi,ei,.06);for(let[a,h,c,u]of[[-.055,0,0,t],[e,0,e+.055,t],[-.055,t,e+.055,t+.06]])i.box(a,h,0,c,u,.016,gi,ei)}}function s_(i,e,t,n){let s=t+.17,r=-n;for(let o of[-1,1]){let h=o<0?-.24:e+.24-.34,c=44,u=20,f=i.count,p=(d,g)=>{let _=d*Math.PI*11+.5*Math.sin(g*3+o),m=.92+.1*g;return[h+.34*(o<0?d*m:1-d*m)+.012*Math.sin(g*6+d*5),s+(r-s)*g,.082+.034*(.55+.45*g)*Math.sin(_)+.006*Math.sin(_*2.3+g*5)]};for(let d=0;d<=u;d++)for(let g=0;g<=c;g++){let _=g/c,m=d/u,l=p(_,m),T=p(_+.002,m),b=p(_,m+.01),M=[0,1,2].map(I=>T[I]-l[I]),P=[0,1,2].map(I=>b[I]-l[I]),R=[M[1]*P[2]-M[2]*P[1],M[2]*P[0]-M[0]*P[2],M[0]*P[1]-M[1]*P[0]],w=Math.hypot(...R)*(R[2]<0?-1:1);i.p.push(...l),i.n.push(R[0]/w,R[1]/w,R[2]/w),i.uv.push(_*.9,m*(s-r)),i.c.push(.5,.5,.5,2),i.m.push(2)}for(let d=0;d<u;d++)for(let g=0;g<c;g++){let _=f+d*(c+1)+g,m=_+1,l=_+c+1,T=l+1;o<0?i.i.push(_,l,m,m,l,T):i.i.push(_,m,l,m,T,l)}}i.box(-.34,t+.165,.072,e+.34,t+.183,.09,dh,7,.2);for(let o of[-.36,e+.34])i.box(o,t+.155,.062,o+.02,t+.193,.1,dh,7,.2)}function Xf(i){let e=yt[i.shape],{W:t,D:n,H:s}=e,r={},o=t/2,a=n/2,h=(d,g,_)=>(r[d]??={g:new fh,kind:g,side:_}).g;h("floor","floor").sheet([-o,0,-a],Di,En,Rt(0,t,.035),Rt(0,n,.035),[0,1,0],[.5,.5,.5,1],1),h("slab","plain").box(-o-et,-.13,-a-et,o+et,-.002,a+et,Qn,On,.4);let c=(d,g,_,m,l,T,b)=>{let M=r[d].g,P=M.count;for(let[I,S,y,D,O,W]of[[[0,0,-et],Di,En,g.w,et,[0,1,0]],[[0,g.h,-et],Di,En,g.w,et,[0,-1,0]],[[0,0,-et],wn,En,g.h,et,[1,0,0]],[[g.w,0,-et],wn,En,g.h,et,[-1,0,0]]])M.sheet(I,S,y,Rt(0,D,.1),Rt(0,O,.05),W,gi,ei);i_(M,g.w,g.h,b),!b&&i.curtain&&s_(M,g.w,g.h,g.y>.7?.16:g.y-.02),M.frame(P,m,l,T,_);let R=h("view-"+d,"view",d),w=R.count;R.sheet([0,0,-et*.98],Di,wn,[0,g.w],[0,g.h],En,[1,1,1,0],9),R.frame(w,m,l,T,_)},u=(d,g,_,m,l,T,b,M,P)=>{let R=h(d,"wall",d),w=b.map(C=>[C.c+M-C.w/2,C.c+M+C.w/2,C.y,C.y+C.h]),I=w.flatMap(C=>[C[0],C[1]]),S=w.flatMap(C=>[C[2],C[3]]),y=P&&(C=>P(C)/T),D=P?(C,F)=>F*y(C):null,O=[g[0]-m[0]*et,0,g[2]-m[2]*et],W=e.run?[e.run]:[];R.sheet(g,_,wn,Rt(0,l,.07,[...I,...W]),Rt(0,T,.07,S),m,Wf,On,w,D);let q=[O[0]-_[0]*et,0,O[2]-_[2]*et];if(R.sheet(O,_,wn,Rt(0,l,.3,[...I,...W]),Rt(0,T,.3,S),m.map(C=>-C),Qn,On,w,D),!P)R.sheet([O[0],T,O[2]],_,m,Rt(0,l,.2),[0,et],wn,Qn,On);else{let C=e.run,F=Math.hypot(C,s-e.knee),N=[C/F*_[0],(s-e.knee)/F,C/F*_[2]];R.sheet([O[0],e.knee,O[2]],N,m,Rt(0,F,.2),[0,et],[-N[1],N[0],0],Qn,On),R.sheet([O[0]+_[0]*C,s,O[2]],_,m,Rt(0,l-C,.2),[0,et],wn,Qn,On)}for(let C of[0,l]){let F=P?P(C):T;R.sheet([O[0]+_[0]*C,0,O[2]+_[2]*C],m,wn,[0,et],Rt(0,F,.3),_.map(N=>C?N:-N),Qn,On)}let E=R.count;R.box(0,0,0,l,.085,.014,gi,ei,.1),R.frame(E,_,wn,m,g)},f=e.knee?d=>d<e.run?e.knee+(s-e.knee)*d/e.run:s:null,p=d=>e.win.filter(g=>g.side===d);u("back",[-o,0,-a],Di,[0,0,1],t,s,p("back"),o,f),u("front",[-o,0,a],Di,[0,0,-1],t,s,[],o,f),u("left",[-o,0,-a],En,[1,0,0],n,e.knee||s,p("left"),a),u("right",[o,0,-a],En,[-1,0,0],n,s,[],a);for(let d of p("back"))c("back",d,[d.c-d.w/2,d.y,-a],Di,wn,En,!1);for(let d of p("left"))c("left",d,[-o,d.y,d.c+d.w/2],[0,0,-1],wn,Di,!1);if(e.knee){let d=r.left.g,g=Math.hypot(e.run,s-e.knee),_=[e.run/g,(s-e.knee)/g,0],m=[_[1],-_[0],0],l=p("slope").map(M=>[M.c+a-M.w/2,M.c+a+M.w/2,M.y,M.y+M.h]),T=l.flatMap(M=>[M[0],M[1]]),b=l.flatMap(M=>[M[2],M[3]]);d.sheet([-o,e.knee,-a],En,_,Rt(0,n,.07,T),Rt(0,g,.07,b),m,Wf,On,l),d.sheet([-o-m[0]*et,e.knee-m[1]*et,-a],En,_,Rt(0,n,.3,T),Rt(0,g,.3,b),[-m[0],-m[1],0],Qn,On,l),d.sheet([-o-m[0]*et+_[0]*g,e.knee-m[1]*et+_[1]*g,-a],En,m,Rt(0,n,.2),[0,et],_,Qn,On);for(let M of[0,n])d.sheet([-o-m[0]*et,e.knee-m[1]*et,-a+M],_,m,Rt(0,g,.2),[0,et],[0,0,M?1:-1],Qn,On);for(let M of p("slope"))c("left",M,[-o+_[0]*M.y,e.knee+_[1]*M.y,M.c+M.w/2],[0,0,-1],_,m,!0)}{let d=r.right.g,g=d.count,_=.8,m=2.02;d.box(-_/2,0,0,_/2,m,.03,gi,ei);for(let[l,T]of[[.16,.86],[1,1.86]])for(let b of[-1,1]){let M=b<0?-_/2+.1:.045,P=M+.255;d.box(M,l,.03,P,T,.036,Qn,ei),d.box(M+.03,l+.03,.036,P-.03,T-.03,.042,gi,ei)}for(let[l,T,b,M]of[[-_/2-.07,0,-_/2,m+.07],[_/2,0,_/2+.07,m+.07],[-_/2,m,_/2,m+.07]])d.box(l,T,0,b,M,.045,gi,ei);for(let l of[[_/2-.075,.98,.036,_/2-.045,1.12,.044],[_/2-.13,1.045,.06,_/2-.05,1.062,.075],[_/2-.066,1.045,.04,_/2-.05,1.062,.07]])d.box(...l,dh,7);d.frame(g,[0,0,1],wn,[-1,0,0],[o,0,a-.62])}return r}function ph(i,e){let t=yt[i.shape],{W:n,D:s,H:r}=t,o=[],a=Math.ceil(e/t.win.length);for(let h of t.win)for(let c=0;c<a;c++){let u=(c+.5)/a-.5,f=(c*.6180339+.3)%1,p=h.w*h.h/a;if(h.side==="left")o.push({p:[-n/2+.02,h.y+h.h*f,h.c+h.w*u],n:[1,-.12,0],a:p});else if(h.side==="back")o.push({p:[h.c+h.w*u,h.y+h.h*f,-s/2+.02],n:[0,-.12,1],a:p});else{let d=Math.hypot(t.run,r-t.knee),g=[t.run/d,(r-t.knee)/d],_=h.y+h.h*f;o.push({p:[-n/2+g[0]*_+g[1]*.03,t.knee+g[1]*_-g[0]*.03,h.c+h.w*u],n:[g[1],-g[0],0],a:p})}}return o}var Ui=1024,wl=class{constructor(e,t){this.r=e,this.small=t;let n=this.res=t?640:1024;this.free=0,this.holes=[],this.slots=new Map,this.jobs=[],this.mix={value:1},this.tA={value:null},this.tB={value:null},this.H=0;let s=kt;this.depth=new ln(n,n,{minFilter:s,magFilter:s}),this.depth.depthTexture=new es(n,n,Zn),this.dm=new qn({colorWrite:!1,side:At}),this.occ=new di,this.rec=new di,this.pm=new Wr({glslVersion:no,depthTest:!1,depthWrite:!1,transparent:!0,blending:ba,blendEquation:Xn,blendSrc:as,blendDst:as,blendSrcAlpha:as,blendDstAlpha:as,uniforms:{uBase:{value:0},uH:{value:1},uVP:{value:new tt},uAt:{value:new lt},uN:{value:new z},uW:{value:new lt},uK:{value:0},tD:{value:null},uNF:{value:new Ue}},vertexShader:`precision highp float;precision highp int;precision highp sampler2D;in vec3 position,normal;uniform mat4 modelMatrix,uVP;uniform int uBase;uniform float uH,uK;uniform vec4 uAt,uW;uniform vec3 uN;uniform vec2 uNF;uniform sampler2D tD;out vec4 vC;
    float lin(float t){return uNF.x*uNF.y/(uNF.y-t*(uNF.y-uNF.x));}
    void main(){int i=uBase+gl_VertexID;gl_Position=vec4((float(i%${Ui})+.5)/${Ui}.*2.-1.,(float(i/${Ui})+.5)/uH*2.-1.,0.,1.);gl_PointSize=1.;vC=vec4(0.);
     vec3 p=(modelMatrix*vec4(position,1.)).xyz,n=normalize(mat3(modelMatrix)*normal),L=uK<.5?uAt.xyz:uAt.xyz-p;float d=length(L);L/=d;float w=max(dot(n,L),0.);if(w<=0.)return;
     vec4 s=uVP*vec4(p+n*.012+L*.006,1.);if(uK>.5&&(s.w<=0.||abs(s.x)>s.w||abs(s.y)>s.w))return;vec3 z=s.xyz/s.w*.5+.5;
     if(uK>.5){if(uK<1.5)w*=max(dot(-L,uN),0.)*(L.y>0.?1.:.55);else w*=mix(uAt.w,1.,smoothstep(.25,.75,abs(L.y)));w/=max(d*d,.02);}
     float v=0.;vec2 o=vec2(1.3)/float(textureSize(tD,0).x);for(int k=0;k<4;k++){float t=texture(tD,z.xy+o*vec2(k%2==0?-1.:1.,k<2?-1.:1.)).r;v+=(uK>.5?lin(z.z)<lin(t)+.018:z.z<t+uNF.x)?.25:0.;}
     if(any(lessThan(z.xy,vec2(0.)))||any(greaterThan(z.xy,vec2(1.))))v=1.;vC=uW*w*v;}`,fragmentShader:"precision highp float;in vec4 vC;out vec4 o;void main(){o=vC;}"}),this.oc=new ss(-3.6,3.6,3.6,-3.6,.1,12),this.pc=new Pt(140,1,.03,9),this.lc=new Pt(90,1,.035,9)}size(e){if(e<=this.H)return;this.H=e;let t=kt,n=()=>new ln(Ui,e,{type:Pi,minFilter:t,magFilter:t,depthBuffer:!1});this.a?.dispose(),this.b?.dispose(),this.a=n(),this.b=n(),this.tA.value=this.a.texture,this.tB.value=this.b.texture,this.cold=!0}add(e,t=!0,n=null){let s=e.geometry.attributes,r=s.position.count,o=null,a=this.holes.find(f=>f[1]>=r);a?(o=a[0],a[0]+=r,a[1]-=r):(o=this.free,this.free+=r);let h=new Lt;h.setAttribute("position",s.position),h.setAttribute("normal",s.normal);let c=new Hr(h,this.pm);c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.onBeforeRender=()=>{this.pm.uniforms.uBase.value=o,this.pm.uniformsNeedUpdate=!0},this.rec.add(c);let u=null;return t&&(u=new mt(e.geometry,this.dm),u.matrixAutoUpdate=!1,u.frustumCulled=!1,u.userData.id=n,this.occ.add(u)),this.slots.set(e,{mesh:e,base:o,n:r,pts:c,oc:u}),o}remove(e){let t=this.slots.get(e);t&&(this.rec.remove(t.pts),t.oc&&this.occ.remove(t.oc),t.pts.geometry.dispose(),this.holes.push([t.base,t.n]),this.slots.delete(e))}start(e,t,n){this.size(Math.ceil(this.free/Ui)+80);for(let f of this.slots.values())f.mesh.updateMatrixWorld(),f.pts.matrix.copy(f.mesh.matrixWorld),f.oc&&(f.oc.matrix.copy(f.mesh.matrixWorld),f.oc.visible=!n?.has(f.oc.userData.id));let s=[],r=this.small?56:96;for(let f=0;f<r;f++){let p=1-2*(f+.5)/r,d=f*2.399963,g=Math.sqrt(1-p*p);s.push({k:0,at:[g*Math.cos(d),p,g*Math.sin(d)],w:[0,4/r*(p>0?.96:.62),0,0]})}for(let f of e)s.push({k:1,at:f.p,n:f.n,w:[f.a/Math.PI,0,0,0]});let o=this.small?2:3;for(let f of t)for(let p=0;p<o;p++)for(let d=0;d<6;d++){let g=p*2.4,_=f.r??.05;s.push({k:2,at:[f.p[0]+_*Math.cos(g),f.p[1]+(p-1)*_*.5,f.p[2]+_*Math.sin(g)],f:d,id:f.id,side:f.side??.45,w:[0,0,f.power/o,0]})}this.jobs=s,this.at=0;let a=this.r,h=a.getRenderTarget(),c=a.getClearColor(new Pe),u=a.getClearAlpha();a.setRenderTarget(this.b),a.setClearColor(0,0),a.clear(!0,!1,!1),a.setClearColor(c,u),a.setRenderTarget(h),this.pm.uniforms.uH.value=this.H}get busy(){return this.jobs.length>0}step(e){if(!this.jobs.length)return!1;let t=this.r,n=t.getRenderTarget(),s=t.shadowMap.autoUpdate,r=t.autoClear,o=this.pm.uniforms,a=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];t.shadowMap.autoUpdate=!1;for(let h=0;h<e&&this.at<this.jobs.length;h++,this.at++){let c=this.jobs[this.at],u=c.at,f,p;if(c.k===0)f=this.oc,f.position.set(u[0]*6,u[1]*6+1.1,u[2]*6),p=[0,1.1,0],o.uNF.value.set(.016/11.9,0);else{f=c.k===1?this.pc:this.lc,f.position.set(...u);let _=c.k===1?c.n:a[c.f];p=u.map((m,l)=>m+_[l]),o.uN.value.set(..._).normalize(),o.uNF.value.set(f.near,f.far)}let d=c.k===0?Math.abs(u[1])>.9:c.k===2&&a[c.f][1]!==0;f.up.set(0,d?0:1,d?1:0),f.lookAt(...p),f.updateMatrixWorld(),f.updateProjectionMatrix();let g=c.id==null?[]:this.occ.children.filter(_=>_.userData.id===c.id&&_.visible);for(let _ of g)_.visible=!1;t.setRenderTarget(this.depth),t.autoClear=!0,t.render(this.occ,f);for(let _ of g)_.visible=!0;o.uVP.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),o.uAt.value.set(...u,c.side??0),o.uK.value=c.k,o.uW.value.set(...c.w),o.tD.value=this.depth.depthTexture,t.autoClear=!1,t.setRenderTarget(this.b),t.render(this.rec,f)}return t.autoClear=r,t.shadowMap.autoUpdate=s,t.setRenderTarget(n),this.at<this.jobs.length?!1:(this.jobs=[],[this.a,this.b]=[this.b,this.a],this.tA.value=this.b.texture,this.tB.value=this.a.texture,this.mix.value=this.cold?1:0,this.cold=!1,!0)}fade(e){this.mix.value<1&&!this.busy&&(this.mix.value=Math.min(1,this.mix.value+e/.28))}};var El=[[[0,1.6,.5,1],[.92,0,.3,0]],[[2,1.3,.7,1],[.46,0,.7,0]],[[4,3.2,.8,1],[1,0,.1,.25]],[[7,3.4,.9,1],[1,0,.05,.5]],[[8,4,.5,1],[.42,0,.8,0]],[[-1,1,0,0],[.42,0,.6,0]],[[-1,1,0,0],[.26,1,1,0]],[[-1,1,0,0],[.28,1,1,0]],[[-1,1,0,0],[.2,0,1,0]],[[-1,1,0,0],[.04,0,1,0]],[[11,4,1,1],[1,0,.05,.7]],[[-1,1,0,0],[.42,0,.7,0]],[[6,3.4,.9,.42],[1,0,.05,.4]],[[-1,1,0,0],[.7,0,.3,0]],[[-1,1,0,0],[1,0,0,0]],[[3,8,1,1],[1,0,.1,0]],[[-1,1,0,0],[.03,1,1,0]],[[3,2.4,.9,1],[1,0,0,.45]],[[10,2.6,1.6,1.6],[.75,0,.3,0]],[[9,5,.7,1],[1,0,.1,.2]],[[-1,1,0,0],[.04,0,1,0]],[[4,3.2,.3,.5],[.85,0,.2,0]],[[4,3,.4,.6],[.9,0,.1,0]]],qf=i=>i.toFixed(3),r_=`const vec4 DA[${El.length}]=vec4[](${El.map(i=>`vec4(${i[0].map(qf)})`)});const vec4 DB[${El.length}]=vec4[](${El.map(i=>`vec4(${i[1].map(qf)})`)});`;function Yf(i,e){return{tLA:i.tA,tLB:i.tB,uLM:i.mix,tDet:{value:e},uDay:{value:new Pe(1,1,1)},uAmbC:{value:new Pe(1,1,1)},uLampC:{value:new Pe(1,.78,.52)},uLampOn:{value:0},uWinDir:{value:new z(-1,.4,0).normalize()},uPet:{value:new lt(0,-9,0,0)},uPetR:{value:new Ue(.1,.2)},uTime:{value:0},uSunDir:{value:new z(-1,1,0)},uNight:{value:0}}}function mh(i,e,t="item"){let n=new hn({roughness:.8,side:t==="item"||t==="wall"?At:Jt,envMapIntensity:1});return n.shadowSide=t==="item"?Jt:At,n.userData.own=e,n.customProgramCacheKey=()=>"room-"+t,n.onBeforeCompile=s=>{Object.assign(s.uniforms,i,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
   attribute vec4 tint;attribute float mid;attribute vec2 st;uniform highp sampler2D tLA,tLB;uniform float uLM,uFresh;uniform int uBase;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
   {int i=uBase+gl_VertexID;ivec2 q=ivec2(i%${Ui},i/${Ui});vE=mix(texelFetch(tLA,q,0).rgb,texelFetch(tLB,q,0).rgb,uLM);vE=mix(vE,vec3(.10,.62,.03),uFresh);}
   vC=tint;vS=st;vM=int(mid+.5);vW=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
   uniform highp sampler2DArray tDet;uniform vec3 uDay,uAmbC,uLampC,uA,uB,uWinDir;uniform float uLampOn,uNight,uGlow,uTime,uSel,uBad;uniform vec4 uPet;uniform vec2 uPetR;uniform int uStyle;varying vec3 vE,vW,vWN;varying vec4 vC;varying vec2 vS;flat varying int vM;uniform vec3 uCurt;${r_}
   float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float aa(float d,float w){return clamp(d/max(w,1e-5)+.5,0.,1.);}
   vec4 look;vec4 det;vec3 relief=vec3(0.);float gap=0.;`).replace("#include <color_fragment>",`
   int id=vM;vec2 st=vS;float slot=vC.a*255.;vec3 al=slot<.5?pow(vC.rgb,vec3(2.2)):(slot<1.5?uA:${t==="wall"?"uCurt":"uB"})*(vC.r*2.);
   ${t==="floor"?o_:t==="wall"?a_:""}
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
   #include <opaque_fragment>`)},n}var o_=`{vec2 p=vS;id=1;al=uA;float w=fwidth(p.x)+fwidth(p.y);
   if(uStyle==0||uStyle==1){vec2 q;float L,B,r;if(uStyle==0){B=.14;L=1.35;float row=floor(p.x/B);float s=p.y+h2(vec2(row,3.))*L;q=vec2(fract(p.x/B)*B,mod(s,L));r=h2(vec2(row,floor(s/L)));st=vec2(p.x,p.y)+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     else{B=.095;const float K=5.;vec2 e=vec2(p.x+p.y,p.y-p.x)*.70710678/B;float i=floor(e.x),j=floor(e.y);float m=mod(i-j,2.*K);bool hz=m<K;vec2 c;if(hz){q=vec2(e.y-j,e.x-i+m);c=vec2(i-m,j);}else{float n=mod(j-i-1.,2.*K);n=2.*K-1.-m;q=vec2(e.x-i,e.y-j+n);c=vec2(i,j-n);}q*=B;L=B*K;r=h2(c+7.);st=q+vec2(h2(vec2(r,1.)),h2(vec2(r,2.)))*3.;}
     al*=.84+.32*r;al=mix(al,al*vec3(1.05,.97,.88),h2(vec2(r,5.)));float e2=min(min(q.x,B-q.x),min(q.y,L-q.y));gap=.55*(1.-aa(e2-.0012,max(w,.0008)))*smoothstep(.03,.004,w);}
   else if(uStyle==2){float B=.30;vec2 g=floor(p/B);float k=mod(g.x+g.y,2.);al=mix(uA,vec3(.80,.77,.70),k);al*=.95+.1*h2(g);vec2 q=fract(p/B)*B;float e2=min(min(q.x,B-q.x),min(q.y,B-q.y));gap=.35*(1.-aa(e2-.0015,max(w,.0008)))*smoothstep(.04,.006,w);id=8;}
   else if(uStyle==3){id=17;st=p;}
   else{float B=.92;vec2 g=floor(p/vec2(B,B*2.));id=18;st=p*vec2(1.,1.);al*=.97+.06*h2(g);float e=min(fract(p.x/B),1.-fract(p.x/B))*B;al=mix(al,vec3(.10,.12,.08),(1.-aa(e-.022,w)));}}`,a_=`if(slot>.5&&slot<1.5&&vM==0){vec2 p=vS;float w=fwidth(p.x)+fwidth(p.y);vec3 b=uB;float soft=smoothstep(.07,.01,w);
   if(uStyle==1){float B=.11,q=abs(fract(p.x/B)-.5)*B;al=mix(al,b,aa(q-B*.25,w));}
   else if(uStyle==2){float B=.17;vec2 g=p/B;float o=mod(floor(g.y),2.)*.5;vec2 q=(fract(vec2(g.x+o,g.y))-.5)*B;float a=atan(q.y,q.x),r=length(q);float d=.017+.008*cos(a*5.+floor(g.x+o)*2.)-r;al=mix(al,b,aa(d,w));al=mix(al,uA,aa(.0055-r,w));}
   else if(uStyle==3){float H=.92;if(p.y<H){al=b;id=5;float B=.115,q=fract(p.x/B)*B;gap=.30*(1.-aa(min(q,B-q)-.0018,max(w,.001)))*soft;}if(abs(p.y-H-.018)<.018){al=b*1.04;id=5;}if(p.y>H-.012&&p.y<H)gap=.3;}
   else if(uStyle==4){float B=.09;vec2 g=step(.5,fract(p/B));vec2 q=abs(fract(p/B)-.5)*B;al=mix(al,b,(g.x+g.y)*.5);}}`;function $f(i){return new jt({uniforms:{uNight:i.uNight,uSkyA:i.uSkyA,uSkyB:i.uSkyB,uDayK:i.uDayK},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w;uniform float uNight,uDayK;uniform vec3 uSkyA,uSkyB;float h1(float x){return fract(sin(x*127.1)*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h1(i.x+i.y*57.),b=h1(i.x+1.+i.y*57.),c=h1(i.x+(i.y+1.)*57.),d=h1(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  float tree(vec2 p,float s){float t=0.;for(int k=0;k<3;k++){float q=float(k);t=max(t,ns(vec2(p.x*(2.+q*1.7)+q*9.+s,1.+s))*(.16-.03*q)-.02*q);}return t+ns(p*vec2(26.,40.))*.030+ns(p*vec2(60.,90.))*.014;}
  void main(){vec3 d=normalize(w-cameraPosition);float az=atan(d.x,-d.z)*2.2+(w.z-w.x)*.9,el=(w.y-1.12)*.40+d.y*.16+.06;vec3 c=mix(uSkyB,uSkyA,smoothstep(-.02,.38,el));float cl=ns(vec2(az*1.6,el*9.))*.6+ns(vec2(az*4.,el*21.))*.4;c=mix(c,uSkyB*1.12,smoothstep(.50,.80,cl)*.6*(1.-uNight*.8));
   vec2 sg=vec2(az*46.,el*90.);float sr=h1(floor(sg.x)+floor(sg.y)*71.);c+=step(.988,sr)*uNight*smoothstep(.06,.2,el)*smoothstep(.45,.1,length(fract(sg)-.5))*.9;
   float x=az*2.6,i=floor(x),u=fract(x),e=fwidth(el),hh=.045+.055*h1(i),g=step(.4,h1(i+9.));float rl=hh+g*(.035-.10*abs(u-.5));vec3 rf=mix(vec3(.62,.45,.38),vec3(.80,.72,.62),h1(i+4.));rf=mix(rf,vec3(.34,.27,.27),smoothstep(hh-e,hh+e,el));c=mix(c,rf*uSkyB*.85,smoothstep(e,-e,el-rl));
   vec2 q=vec2(u*3.,(hh-el)*24.);float win=smoothstep(.28,.34,fract(q.x))*smoothstep(.72,.66,fract(q.x))*smoothstep(.2,.26,fract(q.y))*smoothstep(.8,.74,fract(q.y))*step(0.,q.y);float lit=step(.45,h1(i*7.+floor(q.x)+floor(q.y)*13.));c=mix(c,mix(vec3(.30,.36,.42)*uSkyB,vec3(1.,.74,.38)*1.15,lit*uNight),win*smoothstep(e,-e,el-rl));
   for(int k=0;k<2;k++){float s=float(k)*17.,t=tree(vec2(az*1.5,el),s)-.105-.055*float(k);float sh=.55+.75*ns(vec2(az*22.+s,el*44.))*ns(vec2(az*9.,el*20.+s));vec3 lf=mix(vec3(.38,.50,.27),vec3(.24,.36,.19),float(k));c=mix(c,lf*uSkyB*sh*1.15,smoothstep(e,-e,el-t));}
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})}var l_=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);let t=await e.arrayBuffer(),n=new Uint8Array(t,0,2);return n[0]!==31||n[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},Tl=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Zf=(i,e,t)=>i+(e-i)*t;async function Jf(i,{small:e=!1,film:t=!1,base:n="./assets/",v:s=""}={}){let r=new _l({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:t});r.toneMapping=Ia,r.shadowMap.enabled=!0,r.shadowMap.type=Zr,r.setClearColor(0,0);let o=new di,a=new Pt(28,1,.1,60),h=new wl(r,e),c=await new Yr().loadAsync(n+"detail.webp"+s),u=512,f=c.height/u,p=document.createElement("canvas");p.width=u,p.height=c.height;let d=p.getContext("2d",{willReadFrequently:!0});d.drawImage(c,0,0);let g=new Ki(new Uint8Array(d.getImageData(0,0,u,c.height).data.buffer),u,u,f);g.wrapS=g.wrapT=qs,g.minFilter=$n,g.magFilter=an,g.generateMipmaps=!0,g.anisotropy=e?4:8,g.needsUpdate=!0;let _=Yf(h,g);Object.assign(_,{uSkyA:{value:new Pe},uSkyB:{value:new Pe},uDayK:{value:1}});let m=$f(_),l=new $r("#fff",1),T=e?2048:4096;l.castShadow=!0,l.shadow.mapSize.set(T,T),Object.assign(l.shadow.camera,{left:-3.7,right:3.7,top:3.7,bottom:-3.7,near:.5,far:14}),l.shadow.bias=-6e-4,l.shadow.normalBias=.012,l.shadow.radius=2.2,l.target.position.set(0,.8,0),o.add(l,l.target);let b={},M={"<u2":Uint16Array,i1:Int8Array,"<i2":Int16Array,u1:Uint8Array},P=ce=>b[ce]??=l_(n+"items/"+ce+".bin"+s).then(x=>{let v=ke[ce],[L,k,Y,X,pe,ee]=v.at_,fe=new Lt,ge=v.n,j=new Uint16Array(x,L[0],L[1]),ie=new Float32Array(ge*3);for(let re=0;re<ge;re++)for(let ye=0;ye<3;ye++)ie[re*3+ye]=j[re*3+ye]/65535*v.sp[ye]+v.lo[ye];let ve=new Int16Array(x,Y[0],Y[1]),me=new Float32Array(ge*2);for(let re=0;re<ge*2;re++)me[re]=ve[re]/4096;return fe.setAttribute("position",new ut(ie,3)),fe.setAttribute("normal",new ut(Float32Array.from(new Int8Array(x,k[0],k[1]),re=>re/127),3)),fe.setAttribute("st",new ut(me,2)),fe.setAttribute("tint",new ut(new Uint8Array(x,X[0],X[1]),4,!0)),fe.setAttribute("mid",new ut(new Float32Array(new Uint8Array(x,pe[0],pe[1])),1)),fe.setIndex(new ut(new(ge<65536?Uint16Array:Uint32Array)(x,ee[0],ee[1]),1)),fe.computeBoundingSphere(),fe}),R=new Map,w=(ce,x,v)=>({uA:{value:new Pe(ce)},uB:{value:new Pe(x)},uBase:{value:v},uFresh:{value:1},uCurt:{value:new Pe("#fff")},uGlow:{value:0},uSel:{value:0},uBad:{value:0},uStyle:{value:0}}),I=null,S="",y=null,D=!0,O=0,W=null,q=new Ln;o.add(q);let E=new qn({colorWrite:!1,depthWrite:!1,side:At});function C(){if(I)for(let L of Object.values(I.parts))h.remove(L.mesh),q.remove(L.mesh),L.mesh.geometry.dispose(),L.mesh.material.dispose?.();I&&q.remove(I.lid),I={parts:{},lid:null};let ce=Xf(y);for(let L in ce){let{g:k,kind:Y,side:X}=ce[L],pe=new Lt,ee=(ie,ve,me)=>pe.setAttribute(ie,new ut(new Float32Array(ve),me));if(ee("position",k.p,3),ee("normal",k.n,3),ee("st",k.uv,2),ee("tint",k.c.map((ie,ve)=>ve%4===3?ie/255:ie),4),ee("mid",k.m,1),pe.setIndex(k.i),Y==="view"){let ie=new mt(pe,m);ie.userData.side=X,q.add(ie),I.parts[L]={mesh:ie,side:X,view:!0};continue}let fe=w("#fff","#fff",0),ge=mh(_,fe,Y),j=new mt(pe,ge);j.receiveShadow=!0,j.castShadow=Y==="wall",ge.shadowSide=At,j.frustumCulled=!1,fe.uBase.value=h.add(j,!1),q.add(j),I.parts[L]={mesh:j,side:X,own:fe,kind:Y,hide:0}}let x=yt[y.shape],v=new mt(new Ri(x.W-(x.run||0)+.2,.04,x.D+.24),E);v.position.set((x.run||0)/2,x.H+.02,0),v.castShadow=!0,q.add(v),I.lid=v}function F(){if(I)for(let ce of Object.values(I.parts)){if(!ce.own)continue;let x=ce.own;ce.kind==="floor"?(x.uA.value.set(y.floorc),x.uStyle.value=y.floor):ce.kind==="wall"&&(x.uA.value.set(y.wall),x.uB.value.set(y.wall2),x.uStyle.value=y.paper,y.curtain&&x.uCurt.value.set(y.curtain))}}async function N(ce){y=ce;let x=y.shape+!!y.curtain;if(x!==S){S=x,C();for(let k of R.values())k.o.uFresh.value=k.o.uFresh.value;D=!0}F();let v=new Set(y.items.map(k=>k.id));for(let[k,Y]of R)(!v.has(k)||Y.k!==y.items.find(X=>X.id===k).k)&&(h.remove(Y.mesh),q.remove(Y.mesh),Y.mesh.material.dispose(),R.delete(k),D=!0);let L=[];for(let k of y.items){let Y=R.get(k.id);if(Y)te(Y,k);else if(!R.has(k.id)){let X={k:k.k,mesh:null};L.push(P(k.k).then(pe=>{let ee=y.items.find(ve=>ve.id===k.id);if(!ee||R.has(k.id))return;let fe=w(ee.a,ee.b||"#888888",0),ge=mh(_,fe,"item"),j=new mt(pe,ge);j.castShadow=ke[k.k].kind!=="rug",j.receiveShadow=!0,j.userData.id=k.id,fe.uBase.value=h.add(j,!0,k.id);let ie={k:k.k,mesh:j,o:fe,item:ee};R.set(k.id,ie),te(ie,ee,!0),q.add(j),D=!0,H=!0}))}}await Promise.all(L)}let H=!0,K={wall:.002};function te(ce,x,v){let L=ce.mesh,k=[x.x,x.y,x.z,x.r].join();if(ce.item=x,ce.o.uA.value.set(x.a),ce.o.uB.value.set(x.b||"#888888"),k!==ce.key){if(ce.key=k,L.position.set(x.x,(x.y||0)+(ke[x.k].kind==="rug"?.001:0),x.z),x.wall){let Y=x.r*Math.PI/180;L.position.x+=Math.sin(Y)*K.wall,L.position.z+=Math.cos(Y)*K.wall}L.rotation.y=x.r*Math.PI/180,L.updateMatrixWorld(),D=!0,H=!0}}let be=ce=>{let x=ke[ce.k].lamp;if(!x)return null;let v=ce.mesh;return{p:new z(x[0],x[1],x[2]).applyMatrix4(v.matrixWorld).toArray(),power:x[3]*.55,id:ce.item.id,side:ce.k==="lantern"||ce.k==="candle"||ce.k==="stringlights"?1:.45,r:ce.k==="lantern"?.12:.04}},Te=()=>[...R.values()].map(be).filter(Boolean),Oe=[[0,"#8fb7dd","#e9efe9",[1,.98,.94],5.2,[1,.9,.74],.95,28,-24],[.28,"#79abdf","#dfeaf0",[1,.99,.96],5.6,[1,.94,.84],1.05,46,6],[.52,"#7ea6cf","#f3dcb4",[1.05,.93,.76],5.2,[1,.78,.5],.92,24,24],[.68,"#5d6ea6","#f0a077",[.98,.74,.62],2.6,[1,.52,.28],.5,9,34],[.8,"#28345f","#8a6480",[.4,.42,.62],0,[1,.4,.2],.2,4,38],[1,"#0c142c","#1d2a4a",[.13,.17,.32],0,[1,.4,.2],.07,4,38]],Ee=-1;function Z(ce){Ee=ce;let x=0;for(;x<Oe.length-2&&Oe[x+1][0]<ce;)x++;let v=Oe[x],L=Oe[x+1],k=Tl(0,1,(ce-v[0])/(L[0]-v[0])),Y=ye=>new Pe(v[ye]).lerp(new Pe(L[ye]),k),X=ye=>v[ye].map((B,ae)=>Zf(B,L[ye][ae],k)),pe=ye=>Zf(v[ye],L[ye],k);_.uSkyA.value.copy(Y(1)),_.uSkyB.value.copy(Y(2));let ee=X(3),fe=pe(6),ge=Tl(.6,.76,ce);_.uNight.value=Tl(.66,.9,ce),_.uDay.value.setRGB(...ee).multiplyScalar(5*Math.max(.02,1-_.uNight.value*.55)),_.uLampOn.value=ge;let j=new Pe(y?.wall||"#ccc").lerp(new Pe("#fff"),.55),ie=Math.min(1.6,.32+.3*Te().reduce((ye,B)=>ye+B.power,0))*ge;_.uAmbC.value.setRGB(ee[0]*fe*.8+ie*.36,ee[1]*fe*.8+ie*.25,ee[2]*fe*.8+ie*.155).multiply(j),l.intensity=pe(4),l.color.setRGB(...X(5));let ve=pe(7)*Math.PI/180,me=pe(8)*Math.PI/180,re=new z(-Math.cos(ve)*Math.cos(me),Math.sin(ve),Math.cos(ve)*Math.sin(me));_.uSunDir.value.copy(re),l.position.copy(re).multiplyScalar(7).add(l.target.position),l.visible=l.intensity>.02,H=!0,Q=!0,r.toneMappingExposure=1.34+.1*_.uNight.value;for(let ye of R.values())ye.o.uGlow.value=ke[ye.k].lamp?ge:0}let Q=!0,le=null,Fe=new dr(r),ne=new di,_e=(ce,x,v,L)=>{let k=new mt(new ns(ce,x),new qn({side:At}));return k.position.set(...v),k.rotation.set(...L),ne.add(k),k},Le={fl:_e(4,4,[0,-1.2,0],[-Math.PI/2,0,0]),ce:_e(4,4,[0,1.3,0],[Math.PI/2,0,0]),b:_e(4,2.6,[0,0,-2],[0,0,0]),f:_e(4,2.6,[0,0,2],[0,0,0]),l:_e(4,2.6,[-2,0,0],[0,Math.PI/2,0]),r:_e(4,2.6,[2,0,0],[0,Math.PI/2,0]),w:_e(1.5,1.4,[-1.97,.15,.1],[0,Math.PI/2,0]),lp:_e(.35,.35,[.8,.9,-.8],[Math.PI/2,0,0])};function U(){let ce=new Pe(y.wall),x=_.uAmbC.value.clone().addScalar(.05).add(_.uDay.value.clone().multiplyScalar(.05));for(let k of["b","f","l","r"])Le[k].material.color.copy(ce).multiply(x);Le.fl.material.color.set(y.floorc).multiply(x),Le.ce.material.color.set("#f4f0e8").multiply(x),Le.w.material.color.copy(_.uSkyB.value).multiplyScalar(2.6),Le.lp.material.color.setRGB(1,.75,.45).multiplyScalar(6*_.uLampOn.value);let v=le,L=r.toneMapping;r.toneMapping=Nn,le=Fe.fromScene(ne,.02,.1,10),r.toneMapping=L,o.environment=le.texture,v?.dispose(),Q=!1}let We={value:Array.from({length:6},()=>new z)},He=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Be(ce){let x=yt[y.shape],v=_.uAmbC.value,L=_.uDay.value,k=_.uLampC.value,Y=_.uLampOn.value,X=ph(y,4),pe=Te();He.forEach((ee,fe)=>{let ge=We.value[fe],j=ee[1]>.5?1.05:ee[1]<-.5?.34:.8;ge.set(v.r*j,v.g*j,v.b*j);let ie=0,ve=0;for(let me of X){let re=[0,1,2].map(xe=>me.p[xe]-ce[xe]),ye=Math.hypot(...re),B=Math.max(0,(re[0]*ee[0]+re[1]*ee[1]+re[2]*ee[2])/ye),ae=Math.max(0,-(re[0]*me.n[0]+re[1]*me.n[1]+re[2]*me.n[2])/ye);ie+=B*ae*me.a/Math.PI/Math.max(.3,ye*ye)}for(let me of pe){let re=[0,1,2].map(ae=>me.p[ae]-ce[ae]),ye=Math.hypot(...re),B=Math.max(0,(re[0]*ee[0]+re[1]*ee[1]+re[2]*ee[2])/ye*.8+.2);ve+=B*me.power*(me.side+(1-me.side)*Tl(.25,.75,Math.abs(re[1]/ye)))/Math.max(.15,ye*ye)}ge.x+=ie*L.r+ve*Y*k.r,ge.y+=ie*L.g+ve*Y*k.g,ge.z+=ie*L.b+ve*Y*k.b,ge.multiplyScalar(Math.PI)})}function Ae(ce){let x=new Set;ce.traverse(v=>{if(!v.isMesh||x.has(v.material))return;let L=v.material;x.add(L);let k=L.onBeforeCompile,Y=L.customProgramCacheKey?.call(L);L.onBeforeCompile=(X,pe)=>{k?.call(L,X,pe),X.uniforms.uAmb=We,X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAmb[6];`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
   {vec3 an=inverseTransformDirection(normal,viewMatrix),a2=an*an;irradiance+=a2.x*uAmb[an.x>0.?0:1]+a2.y*uAmb[an.y>0.?2:3]+a2.z*uAmb[an.z>0.?4:5];}`).replace("#include <lights_fragment_maps>",`
   #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
   radiance+=getIBLRadiance(geometryViewDir,normal,material.roughness)*${L.userData.u?".10":".7"};
   #ifdef USE_CLEARCOAT
   clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness)*${L.userData.u?".12":"1."};
   #endif
   #endif`)},L.customProgramCacheKey=()=>"lit"+(Y||"")+L.type})}let st={left:ce=>ce.x<-yt[y.shape].W/2,right:ce=>ce.x>yt[y.shape].W/2,back:ce=>ce.z<-yt[y.shape].D/2,front:ce=>ce.z>yt[y.shape].D/2};function we(){if(!I)return;let ce=a.position,x={};for(let v in st)x[v]=st[v](ce);for(let v of Object.values(I.parts)){if(!v.side)continue;let L=v.mesh;v.view?L.visible=!x[v.side]:L.material.colorWrite=L.material.depthWrite=!x[v.side]}for(let v of R.values()){let L=v.item.wall;L?v.mesh.visible=!x[L]:ke[v.k].kind==="ceiling"&&(v.mesh.visible=!0)}return x}function Xe(ce,x,v){let L=new os;L.setFromCamera(new Ue(ce,x),a);let k=[];for(let X of R.values())X.mesh.visible&&(!v||v(X))&&k.push(X.mesh);let Y=L.intersectObjects(k,!1)[0];return{ray:L.ray,id:Y?.object.userData.id,point:Y?.point,distance:Y?.distance,normal:Y?.face?.normal}}function rt(ce,x=e?5:8){if(D&&y&&I&&(O+=ce,h.busy||(h.start(ph(y,e?24:40),Te(),W),D=!1,O=0,Z(Ee<0?y.hour:Ee))),h.busy&&h.step(x)){for(let v of R.values())v.o.uFresh.value=0;if(I)for(let v of Object.values(I.parts))v.own&&(v.own.uFresh.value=0)}h.fade(ce),Q&&y&&U(),we(),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,_.uTime.value+=ce,r.render(o,a)}return{r,scene:o,cam:a,root:q,S:_,petLight:Be,lit:Ae,light:h,sync:N,setHour:Z,frame:rt,pick:Xe,things:R,walls:we,lamps:Te,sun:l,model:P,get hour(){return Ee},lift(ce){W=ce,D=!0},touch(){D=!0,Q=!0},settleNow(){D=!0;let ce=0;do rt(.2,60);while((h.busy||D||h.mix.value<1)&&ce++<60)},get busy(){return h.busy||D},select(ce){for(let[x,v]of R)v.o.uSel.value=ce?.has(x)?1:0}}}var gh=`
varying vec3 vT;varying float vTh;
void RE_Direct_Fur(const in IncidentLight dl,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight rl){
 float nl=dot(gn,dl.direction),wrap=clamp((nl+.30)/1.30,0.,1.);wrap*=wrap*.35+.65;vec3 T=normalize(vT);float tl=dot(T,dl.direction),sl=sqrt(max(0.,1.-tl*tl));
 rl.directDiffuse+=dl.color*wrap*mix(.62,1.,sl)*BRDF_Lambert(m.diffuseColor);
 vec3 H=normalize(dl.direction+gv);float a=dot(T,H)+.10,b=dot(T,H)-.12;float s1=pow(max(0.,1.-a*a),90.),s2=pow(max(0.,1.-b*b),16.);float vis=clamp(nl*1.6+.35,0.,1.);
 rl.directSpecular+=dl.color*vis*(s1*.022*vec3(1.,.96,.9)+s2*.055*(m.diffuseColor+.03))*vTh;
 float tr=pow(clamp(dot(-dl.direction,gv),0.,1.),4.);rl.directDiffuse+=dl.color*tr*.35*m.diffuseColor*vTh;}
#undef RE_Direct
#define RE_Direct RE_Direct_Fur
`,c_="vec3 turn(vec3 v,vec3 a,vec3 b){vec3 k=cross(a,b);float c=dot(a,b);return v*c+cross(k,v)+k*dot(k,v)/(1.+max(c,-.9));}";function Kf(i,e,t){let n=i("position"),s=i("normal"),r=i("index"),o=i("fur"),a=i("mask"),h=i("skinIndex"),c=i("skinWeight"),u=new Uint32Array(t*3),f=new Float32Array(t*3),p=20261,d=()=>{p=p+1831565813|0;let E=Math.imul(p^p>>>15,1|p);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},g=r.length/3,_=new Float64Array(g),m=e.H,l=e.U,T=0;for(let E=0;E<g;E++){let C=r[E*3]*3,F=r[E*3+1]*3,N=r[E*3+2]*3,H=n[F]-n[C],K=n[F+1]-n[C+1],te=n[F+2]-n[C+2],be=n[N]-n[C],Te=n[N+1]-n[C+1],Oe=n[N+2]-n[C+2],Ee=Math.hypot(K*Oe-te*Te,te*be-H*Oe,H*Te-K*be),Z=o[r[E*3]*4+3],Q=a[r[E*3]*4+2];T+=Z<6e-4?0:Ee*Math.min(3.4,.01/Z)*(1+1.2*Q),_[E]=T}let b={root:new Float32Array(t*3),nrm:new Float32Array(t*3),tip:new Float32Array(t*4),mask:new Float32Array(t*4),si:new Uint8Array(t*4),sw:new Float32Array(t*4)},M=new Map,P=new Float64Array(t),R=Math.floor(t*.6180339)|1,w=(E,C)=>C?w(C,E%C):E;for(;w(R,t)>1;)R+=2;for(let E=0;E<t;E++){let C=(E*R%t+d())/t*T,F=0,N=g-1;for(;F<N;){let x=F+N>>1;_[x]<C?F=x+1:N=x}let H=d(),K=d();H+K>1&&(H=1-H,K=1-K);let te=1-H-K,be=r[F*3],Te=r[F*3+1],Oe=r[F*3+2],Ee=(x,v,L)=>te*x[be*v+L]+H*x[Te*v+L]+K*x[Oe*v+L];for(let x=0;x<3;x++)b.root[E*3+x]=Ee(n,3,x),b.nrm[E*3+x]=Ee(s,3,x);u[E*3]=be,u[E*3+1]=Te,u[E*3+2]=Oe,f[E*3]=te,f[E*3+1]=H,f[E*3+2]=K;for(let x=0;x<4;x++)b.mask[E*4+x]=Ee(a,4,x);let Z=te>H?te>K?be:Oe:H>K?Te:Oe;for(let x=0;x<4;x++)b.si[E*4+x]=h[Z*4+x],b.sw[E*4+x]=c[Z*4+x];let Q=Ee(o,4,3),le=[0,1,2].map(x=>b.nrm[E*3+x]),Fe=Math.hypot(...le);le=le.map(x=>x/Fe);let ne=[0,1,2].map(x=>Ee(o,4,x)),_e=[0,1,2].map(x=>(b.root[E*3+x]-m[x])/l),Le=b.mask[E*4+3],U=b.mask[E*4+2],We=.42,He=1;if(Q*=.62+.55*d(),d()<.07*(1-U)&&(Q*=1.35,We=.5,He=.8),Le>.5){let x=Math.abs(_e[0])-(.55+(_e[1]-.5)*.275),v=Math.sign(_e[0]);x<-.03&&le[2]>.35&&_e[1]<1.3&&d()<.5?(Q=.008+.011*d(),ne=[v*1.2,.15+.35*d(),.25],We=.3,He=.9):Q=.0016}ne=ne.map(x=>x+(d()+d()+d()-1.5)*.42);let Be=ne[0]*le[0]+ne[1]*le[1]+ne[2]*le[2];ne=ne.map((x,v)=>x-Be*le[v]);let Ae=Math.hypot(...ne)+1e-6,st=Math.sqrt(1-We*We);for(let x=0;x<3;x++)b.tip[E*4+x]=(ne[x]/Ae*st+le[x]*We)*Q;b.tip[E*4+3]=He*(.75+.5*d());let we=Le>.5?.0022:U>.6?.0021+.0012*(1-Math.min(1,Math.max(0,_e[2]))):.0042,Xe=.6*Math.sin(b.root[E*3+1]*300),rt=((Math.floor(b.root[E*3]/we+Xe)+512)*1024+Math.floor(b.root[E*3+1]/we+.7*Math.sin(b.root[E*3+2]*260))+512)*1024+Math.floor(b.root[E*3+2]/we+Xe)+512+(we<.004?2**31:0)+(Le>.5?2**32:0);P[E]=rt;let ce=M.get(rt);ce||M.set(rt,ce=[0,0,0,0,0,0,0,d(),d()]);for(let x=0;x<3;x++)ce[x]+=b.root[E*3+x],ce[3+x]+=b.tip[E*4+x];ce[6]++}for(let E=0;E<t;E++){let C=M.get(P[E]),F=(.34+.38*C[7])*(b.mask[E*4+2]>.6&&(b.root[E*3+2]-m[2])/l>.2?.35:1);for(let N=0;N<3;N++)b.tip[E*4+N]+=((C[N]+C[3+N]*(.85+.3*C[8]))/C[6]-b.root[E*3+N]-b.tip[E*4+N])*F}let I=new rs,S=4,y=[],D=[];for(let E=0;E<=S;E++)y.push(-1,E/S,0,1,E/S,0),E<S&&D.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2);I.setIndex(D),I.setAttribute("position",new Ot(y,3));let O=(E,C,F)=>I.setAttribute(E,new Un(C,F));O("root",b.root,3),O("normal",b.nrm,3),O("tip",b.tip,4),O("mask",b.mask,4);let W={},q=[new Un(new Int16Array(t*4),4,!0),new Un(new Int8Array(t*4),4,!0)];return I.userData.morph=(E,C)=>{if(e.parts["m_"+C]||(W[C]=q),!W[C]){let F=i("m_"+C),N=i("n_"+C),H=new Int16Array(t*4),K=new Int8Array(t*4);for(let te=0;te<t;te++){let be=u[te*3]*4,Te=u[te*3+1]*4,Oe=u[te*3+2]*4,Ee=f[te*3],Z=f[te*3+1],Q=f[te*3+2];for(let le=0;le<3;le++)H[te*4+le]=F[be+le]*Ee+F[Te+le]*Z+F[Oe+le]*Q,K[te*4+le]=N[be+le]*Ee+N[Te+le]*Z+N[Oe+le]*Q}W[C]=[new Un(H,4,!0),new Un(K,4,!0)]}I.setAttribute("m"+E,W[C][0]),I.setAttribute("n"+E,W[C][1])},O("skinIndex",b.si,4),O("skinWeight",b.sw,4),I.instanceCount=t,I}function jf(i,e,t){let n=new hn({roughness:.6,side:At});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",()=>`#include <common>
   attribute vec3 root,mA,nA,mB,nB;attribute vec4 tip,mask;uniform float uA,uB,uPx,uLen,uChub;${xh}varying vec3 vCol;varying vec3 vT;varying float vTh;${c_}`+e.replace(/varying[^;]*;/g,"")).replace("#include <beginnormal_vertex>","vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 objectNormal=nn;").replace("#include <begin_vertex>",`float h=position.y;vec3 tp=turn(tip.xyz*mix(uLen,mix(1.,uLen,.22),mask.z),normalize(normal),nn);float Ln=length(tp);vec3 mid=nn*Ln*.40+tp*.22;
   vec3 transformed=root+(mA*uA+mB*uB)*.100+chub(root,normal,mask)+2.*h*(1.-h)*mid+h*h*tp;vec3 dP=2.*(1.-2.*h)*mid+2.*h*tp;`).replace("#include <project_vertex>",`mat4 sm=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
   vec3 dV=normalize(mat3(modelViewMatrix)*mat3(bindMatrixInverse)*mat3(sm)*mat3(bindMatrix)*dP);vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);
   float px=-mvPosition.z*2./(projectionMatrix[1][1]*uPx);float wd=max(.000105*tip.w,px*.42)*(1.-.86*h*h);mvPosition.xyz+=normalize(cross(dV,mvPosition.xyz))*position.x*wd;gl_Position=projectionMatrix*mvPosition;
   vT=dV;vTh=smoothstep(.05,.9,h);float bare;vec4 ct=coat(root,mask,bare);float rd=h21(root.xy*9000.+root.z*7000.),rk=vn(root*260.);
   vCol=ct.rgb*mix(mix(.30,.60,ct.a),1.14,pow(h,.8))*(.70+.42*rd+.24*rk);vCol=mix(vCol,vCol*vec3(1.10,1.02,.86)+vec3(.02,.014,.006),h*h*.5*(1.-ct.a));if(bare>.5||Ln<.0005)gl_Position=vec4(2.,2.,2.,1.);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCol;`).replace("#include <color_fragment>","diffuseColor.rgb=vCol;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+gh)},n.customProgramCacheKey=()=>t+"hair",n}var h_=async i=>{let e=await(await fetch(i)).arrayBuffer(),t=new Uint8Array(e,0,2);return t[0]!==31||t[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},u_={i2:Int16Array,i1:Int8Array,f4:Float32Array,u4:Uint32Array,u1:Uint8Array},_h=i=>{let e=new Pe(i);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`},xh="vec3 chub(vec3 p,vec3 n,vec4 m){float k=(1.-smoothstep(0.,.6,m.x))*(1.-smoothstep(0.,.7,m.y))*(1.-smoothstep(.1,.7,m.z));vec3 d=n*uChub*(.022*k*(1.-.45*smoothstep(0.,1.,n.y))+.0035*m.x+.004*smoothstep(.5,1.,m.z)*step(p.z,.17));d.y-=uChub*.006*k*smoothstep(.2,.14,p.y);return d;}",Qf=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;async function ed(i="cat",e="./",t={}){let n=await(await fetch(e+i+".json"+(t.v?"?v="+t.v:""))).json(),s=await h_(e+i+".bin"+(t.v?"?v="+t.v:"")),r=x=>{let[v,L,k]=n.parts[x];return new u_[k](s,v,L)},o=x=>{x.setIndex(new ut(r("index"),1));for(let[v,L]of[["position",3],["normal",3],["skinIndex",4],["skinWeight",4],["fur",4],["mask",4]])x.setAttribute(v,new ut(r(v),L));return u.push(x),x},a=Object.keys(n.poses),h=[new ut(new Int16Array(n.n*4),4,!0),new ut(new Int8Array(n.n*4),4,!0)],c={},u=[];for(let x of a)c[x]=n.parts["m_"+x]?[new ut(r("m_"+x),4,!0),new ut(r("n_"+x),4,!0)]:h;let f=n.U,p=n.H,d=()=>({value:new Pe}),g={uA:{value:0},uB:{value:0},uPx:{value:t.px||1e3},uBase:d(),uMark:d(),uPale:d(),uWhite:d(),uNose:d(),uSkin:d(),uSeed:{value:new z},uPat:{value:new Ue},uWh:{value:0},uUnder:{value:0},uLen:{value:1},uChub:{value:0}},_=(x,v)=>{Object.assign(x.uniforms,g),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
   attribute vec4 fur;attribute vec4 mask;attribute vec3 mA,nA,mB,nB;uniform float uA,uB,uLen,uChub;${xh}${v?"attribute float shell;":""}
   varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;${v?"varying vec3 vT;varying float vTh;":""}`).replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(normal+(nA*uA+nB*uB)*2.);
#ifdef USE_TANGENT
vec3 objectTangent=tangent.xyz;
#endif`).replace("#include <begin_vertex>",`float hh=${v?"shell":"0."};vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 transformed=position+(mA*uA+mB*uB)*${n.MS}+chub(position,normal,mask);
   float fL=fur.w*mix(uLen,mix(1.,uLen,.22),mask.z);transformed+=(nn*hh*.40+fur.xyz*(hh*.22+hh*hh*.42))*fL;${v?"vT=normalize(normalMatrix*normalize(nn*.5+fur.xyz));vTh=.5;":""}vRest=position;vMask=mask;vH=hh;vL=fur.w;vRN=normal;`)},m=x=>`vec3(${x.map(v=>(+v).toFixed(4)).join(",")})`,l=n.dog,T=n.mouth,b=`
 ${Qf}
 varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;
 uniform vec3 uBase,uMark,uPale,uWhite,uNose,uSkin,uSeed;uniform vec2 uPat;uniform float uWh,uUnder;
 float sg(vec3 p,vec3 a,vec3 b){vec3 d=b-a;return length(p-a-clamp(dot(p-a,d)/dot(d,d),0.,1.)*d);}
 vec4 coat(vec3 p,vec4 m,out float bare){
  float leg=m.x,tail=m.y,hd=m.z,cup=m.w;vec3 h=(p-${m(p)})/${f.toFixed(4)};p.y+=${(n.dy||0).toFixed(4)}*smoothstep(0.,.085,p.y);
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
  float ey=h.z>.25?length(eo/vec2(${n.open[2].toFixed(3)},${n.open[3].toFixed(3)})):9.;float er=smoothstep(1.22,1.10,ey);c=mix(c,${_h("#1a0d09")},er);bare=max(bare,er*.7);
  c=mix(c,PL,.5*uUnder*smoothstep(1.8,1.2,ey)*smoothstep(.30,.05,h.y)*(1.-er)*(1.-wh));
  ${l?`vec3 q=vec3(X,h.y,h.z);float ml=min(min(sg(q,${m(T[0])},${m(T[1])}),sg(q,${m(T[1])},${m(T[2])})),sg(q,${m(T[2])},${m(T[3])}));ml=min(ml,sg(q,vec3(0.,-.24,${(T[0][2]+.02).toFixed(3)}),${m(T[0])}));c=mix(c,${_h("#2a1512")},smoothstep(.040,.016,ml)*.85*(1.-no));`:`float ml=smoothstep(.022,.006,abs(h.x))*step(h.y,-.48)*step(-.66,h.y)*step(.8,h.z);ml=max(ml,smoothstep(.028,.008,abs(h.y+mix(.635,.700,smoothstep(0.,.13,X))-.035*smoothstep(.13,.32,X))*1.)*smoothstep(.27,.18,X)*step(.6,h.z));c=mix(c,${_h("#5a2c22")},ml*.75*(1.-no));`}
  return vec4(c,clamp(max(wh,un*uUnder*.7),0.,1.));}`,M=new hn({roughness:.75});M.onBeforeCompile=x=>{_(x,!1),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+b).replace("#include <color_fragment>","float bare;vec4 ct=coat(vRest,vMask,bare);diffuseColor.rgb=ct.rgb*mix(.55,1.,bare);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.95,.38,smoothstep(.75,.95,bare));")};let P=new hn({roughness:.62,side:Jt,alphaToCoverage:!1});P.onBeforeCompile=x=>{_(x,!0),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+b).replace("#include <color_fragment>",`
   if(vL<.0004)discard;float bare;vec4 ct=coat(vRest,vMask,bare);if(bare>.6)discard;
   vec3 an=abs(vRN);vec2 q=an.y>an.x&&an.y>an.z?vRest.xz:(an.x>an.z?vRest.zy:vRest.xy);
   vec2 g=q*${(1/62e-5).toFixed(1)};vec2 id=floor(g);float rr=h21(id),r2=h21(id+71.3);vec2 ctr=vec2(.5)+(vec2(rr,r2)-.5)*.5;float dd=length(fract(g)-ctr);
   float len=.45+.55*h21(id+13.7);len*=.72+.28*vn(vRest*420.);float hh=vH/len;if(hh>1.)discard;
   if(dd>.62*pow(1.-hh,.55)+.02)discard;
   vec3 col=ct.rgb*(.80+.42*r2);col*=mix(mix(.42,.66,ct.a),.92,pow(vH,.8));
   diffuseColor.rgb=col;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
   normal=normalize(normal+(vec3(h21(id+3.1),h21(id+5.7),h21(id+9.2))-.5)*.25);`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+gh)},[M,P].forEach((x,v)=>x.customProgramCacheKey=()=>i+v);let R=n.bones.map(x=>{let v=new Qs;return v.name=x.name,v});n.bones.forEach((x,v)=>{let L=x.parent<0?[0,0,0]:n.bones[x.parent].p;R[v].position.set(x.p[0]-L[0],x.p[1]-L[1],x.p[2]-L[2]),x.parent>=0&&R[x.parent].add(R[v])});let w=new Ln,I=()=>new zr(R),S=new Qi(o(new Lt),M);S.add(R[0]),w.add(S),S.updateMatrixWorld(!0);let y=I();S.bind(y),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1;let D=new rr({depthPacking:pl});D.onBeforeCompile=x=>_(x,!1),D.customProgramCacheKey=()=>i+"d",S.customDepthMaterial=D;let O=t.shells||14,W=o(new rs);W.instanceCount=O,W.setAttribute("shell",new Un(new Float32Array(O).map((x,v)=>(v+1)/O),1));let q=new Qi(W,P);q.bind(y,S.bindMatrix),q.receiveShadow=!0,q.frustumCulled=!1,w.add(q);let E=null;if(t.hairs!==0){let x=E=new Qi(Kf(r,n,t.hairs||14e4),jf(g,b,i));x.bind(y,S.bindMatrix),x.receiveShadow=!0,x.frustumCulled=!1,w.add(x)}let C=Object.fromEntries(R.map(x=>[x.name,x])),F=C.head,N=()=>{let x={a:d(),b:d()},v=new sr({roughness:.12,clearcoat:1,clearcoatRoughness:.03});return v.onBeforeCompile=L=>{L.uniforms.uIa=x.a,L.uniforms.uIb=x.b,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE,vEx,vEy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);vEx=normalMatrix*vec3(1.,0.,0.);vEy=normalMatrix*vec3(0.,1.,0.);`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE,vEx,vEy;uniform vec3 uIa,uIb;float eyeHL=0.;`+Qf).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.85,.87,.9)*eyeHL;
#include <opaque_fragment>`).replace("#include <color_fragment>",`vec3 vd=normalize(vViewPosition);vec3 Ex=normalize(vEx),Ey=normalize(vEy);vec2 par=vec2(dot(vd,Ex),dot(vd,Ey));vec2 e2=vE.xy-par*.17*(1.-dot(vE.xy,vE.xy));
   float r=length(e2),a=atan(e2.y,e2.x);float f=vn(vec3(cos(a)*26.,sin(a)*26.,r*3.)),f2=vn(vec3(cos(a)*9.,sin(a)*9.,r*9.+4.));
   vec3 ir=mix(uIa,uIa*.55,smoothstep(.45,.86,r));ir=mix(ir,uIb,smoothstep(.60,.36,r)*.6);ir*=.52+.62*f+.30*f2;
   float pr=length(e2*${l?"vec2(.86,.86)":"vec2(1.30,.94)"});ir*=1.-.45*smoothstep(.56,.40,pr);float pu=smoothstep(.425,.395,pr);
   diffuseColor.rgb=mix(ir,vec3(.0015),pu);diffuseColor.rgb*=1.-.90*smoothstep(.74,.90,r);diffuseColor.rgb*=mix(.25,1.,smoothstep(.52,.10,vE.y))*mix(.65,1.,smoothstep(-.62,-.35,vE.y));vec3 rv=reflect(-vd,normalize(vNormal));float hl=smoothstep(.115,.085,length((normalize(rv).xy-vec2(-.42,.62))*vec2(1.,.85)))+.35*smoothstep(.09,.05,length(normalize(rv).xy-vec2(.45,-.40)));eyeHL=hl;`)},v.userData.u=x,v.customProgramCacheKey=()=>i+"eye",v},H=[],K=new hn({color:"#8a5527",roughness:.8});for(let x of[1,-1]){let v=new mt(new nr(n.eyer*f,40,30),N());v.position.set(x*n.eye[0]*f,n.eye[1]*f,n.eye[2]*f),v.rotation.set(-n.aim[1]*.8,x*n.aim[0]*.85,0),F.add(v),H.push(v);let L=!1,k=(pe,ee)=>new nr(n.eyer*f*1.02,36,14,0,Math.PI*2,pe,ee),Y=new mt(k(0,.9),K);Y.visible=L,Y.rotation.set(.22,0,x*.22),Y.position.copy(v.position),F.add(Y);let X=new mt(k(Math.PI-.84,.84),K);X.visible=L,X.rotation.set(-.16,0,x*.26),X.position.copy(v.position),F.add(X),v.userData={up:Y,lo:X}}let te=new sr({color:"#1c0f0a",roughness:.5});for(let x of[1,-1]){let v=new tr(n.rim.map(k=>new z(x*k[0]*f,k[1]*f,k[2]*f)),!0),L=new ir(v,96,.008*f,8,!0);F.add(new mt(L,te))}let be=new hn({color:"#fffaf0",roughness:.4,emissive:"#6b655c"}),Te=4,Oe=()=>(Te=Te*16807%2147483647)/2147483647;if(!l)for(let x of[1,-1])for(let v=0;v<9;v++){let L=Math.floor(v/4),k=v%4/3,Y=new z(x*(.24+.07*k),-.5-.075*L,1.06-.14*k),X=1.25+.55*Oe(),pe=.2-.26*L+.12*(Oe()-.5),ee=Y.clone().add(new z(x*.55*X,pe*.5+.05,.1-.25*k)),fe=Y.clone().add(new z(x*X,pe-.18,-.05-.5*k)),ge=new ts(Y,ee,fe),j=new ir(ge,20,.0062,5),ie=j.attributes.position,ve=new z;for(let re=0;re<=20;re++){ge.getPointAt(re/20,ve);for(let ye=0;ye<=5;ye++){let B=re*6+ye,ae=1-.88*re/20;ie.setXYZ(B,ve.x+(ie.getX(B)-ve.x)*ae,ve.y+(ie.getY(B)-ve.y)*ae,ve.z+(ie.getZ(B)-ve.z)*ae)}}let me=new mt(j,be);me.scale.setScalar(f),F.add(me)}let Ee=Math.PI/180,Z=new qt,Q=new qt,le=new cn,Fe=[0,0,0],ne=n.bones[0].p,_e={},Le=null;E&&(Le=E.geometry.userData.morph);let U=(x,v)=>{if(_e[x]!==v){_e[x]=v;for(let L of u)L.setAttribute("m"+x,c[v][0]),L.setAttribute("n"+x,c[v][1]);Le?.(x,v)}},We=(x,v)=>{let L=x[v]||Fe;return le.set(L[0]*Ee,L[1]*Ee,L[2]*Ee,"XYZ")},He=(x,v)=>x;U("A","stand"),U("B","stand");let Be=(x,v,L)=>{if(typeof x=="string")return L.setFromEuler(We(n.poses[x],v));let k=n.walk.length,Y=(x.walk%1+1)%1*k,X=Math.floor(Y)%k;return L.setFromEuler(We(n.walk[X],v)),L.slerp(Ae.setFromEuler(We(n.walk[(X+1)%k],v)),Y-Math.floor(Y))},Ae=new qt,st=x=>{if(typeof x=="string")return n.poses[x].move||Fe;let v=n.walk.length,L=(x.walk%1+1)%1*v,k=Math.floor(L)%v,Y=L-Math.floor(L),X=n.walk[k].move,pe=n.walk[(k+1)%v].move;return X.map((ee,fe)=>ee+(pe[fe]-ee)*Y)},we=(x,v,L,k={},Y=0)=>{let X=typeof x=="string"?x:"stand",pe=typeof v=="string"?v:"stand";U("A",X),U("B",pe),g.uA.value=1-L,g.uB.value=L;for(let{name:j}of n.bones){Be(x,j,Z),L>0&&Z.slerp(Be(v,j,Q),L);let ie=k[j];ie&&Z.multiply(Q.setFromEuler(le.set(ie[0]*Ee,ie[1]*Ee,ie[2]*Ee,"XYZ"))),C[j].quaternion.copy(Z)}let ee=st(x),fe=st(v),ge=k.move||Fe;C.root.position.set(...ne.map((j,ie)=>j+ee[ie]*(1-L)+fe[ie]*L+ge[ie]));for(let j of H){let{up:ie,lo:ve}=j.userData,me=Math.min(1,Y);ie.visible=ve.visible=me>.02,ie.rotation.x=-.55+me*1.27,ve.rotation.x=.25-me*.41;let re=1+0*me;j.scale.setScalar(re)}},Xe=(x,v={},L=0)=>we(x,x,0,v,L);Xe("stand");let rt=(x,v)=>x.value.set(v);return{dress:x=>{rt(g.uBase,x.base),rt(g.uMark,x.mark),rt(g.uPale,x.pale),rt(g.uWhite,x.white||"#efe9e2"),rt(g.uNose,x.nose),rt(g.uSkin,x.skin||"#c79a82"),g.uPat.value.set(x.pattern,x.strength??1),g.uWh.value=x.wh,g.uUnder.value=x.under;let v=x.seed||0;g.uSeed.value.set(v*7.13%11,v*3.71%13,v*5.37%17),g.uLen.value=x.fur??1,g.uChub.value=x.chub??0,H.forEach((L,k)=>{let Y=L.material.userData.u,X=k&&x.eye2?x.eye2:x.eye;Y.a.value.set(X),Y.b.value.set(x.eyeIn||X)}),K.color.set(x.wh>.8?x.white||"#efe9e2":x.pattern===3||x.pattern===4?x.mark:x.base).multiplyScalar(.8)},scale:n.scale,setPx:x=>{g.uPx.value=x},group:w,pose:Xe,mix:we,bones:C,eyes:H,meta:n,hair:E,fur:q}}var vh=Math.PI/180,_s=.08,dn=(i,e,t)=>Math.min(t,Math.max(e,i)),xs=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ni={cat:{R:.13,up:.95,reach:1.05,v:.36,scale:1,stride:.215},shiba:{R:.17,up:.6,reach:.95,v:.52,scale:1.62,stride:.215},corgi:{R:.17,up:.5,reach:.9,v:.42,scale:1.55,stride:.155},spaniel:{R:.17,up:.6,reach:.95,v:.52,scale:1.6,stride:.215}};function f_(i,e){let t=yt[i.shape],n=Ni[e],s=e!=="cat",r=Math.round(t.W/_s),o=Math.round(t.D/_s),a=new Uint8Array(r*o),h=w=>-t.W/2+(w+.5)*_s,c=w=>-t.D/2+(w+.5)*_s,u=[];for(let w of i.items){let I=ke[w.k];if(!(I.kind!=="floor"&&!(I.kind==="top"&&!w.on)||I.toy))if(I.solid)for(let[S,y,D,O]of I.solid)u.push({i:w,r:[S,y,D,O]});else u.push(I.round?{i:w,c:I.w/2}:{i:w,r:[-I.w/2,-I.d/2,I.w/2,I.d/2]})}let f=(w,I)=>{let S=9;for(let y of u){let[D,O]=gs(y.i,w,I);if(y.c)S=Math.min(S,Math.hypot(D,O)-y.c);else{let W=Math.max(y.r[0]-D,0,D-y.r[2]),q=Math.max(y.r[1]-O,0,O-y.r[3]);S=Math.min(S,Math.hypot(W,q))}}return S};for(let w=0;w<o;w++)for(let I=0;I<r;I++){let S=h(I),y=c(w),D=Math.min(S+t.W/2,t.W/2-S,y+t.D/2,t.D/2-y);a[w*r+I]=D>n.R*.85&&f(S,y)>n.R*.8?1:0}let p=new Int16Array(r*o).fill(-1),d=-1,g=0,_=0;for(let w=0;w<a.length;w++)if(a[w]&&p[w]<0){let I=[w];p[w]=_;let S=0;for(;I.length;){let y=I.pop();S++;let D=y%r,O=y/r|0;for(let[W,q]of[[1,0],[-1,0],[0,1],[0,-1]]){let E=D+W,C=O+q,F=C*r+E;E>=0&&C>=0&&E<r&&C<o&&a[F]&&p[F]<0&&(p[F]=_,I.push(F))}}S>g&&(g=S,d=_),_++}for(let w=0;w<a.length;w++)p[w]!==d&&(a[w]=0);let m=(w,I)=>dn(Math.floor((I+t.D/2)/_s),0,o-1)*r+dn(Math.floor((w+t.W/2)/_s),0,r-1),l=w=>[h(w%r),c(w/r|0)],T=(w,I,S=9)=>{let y=-1,D=S;for(let O=0;O<a.length;O++)if(a[O]){let[W,q]=l(O),E=Math.hypot(W-w,q-I);E<D&&(D=E,y=O)}return y},b={S:t,B:n,dog:s,nx:r,nz:o,free:a,cell:m,at:l,nearest:T,gap:f,size:g,spots:[]};if(!g)return b;let M=(w,I,S)=>i.items.some(y=>y.on===w.id&&(()=>{let[D,O]=gs(w,y.x,y.z);return Math.hypot(D-I,O-S)<Math.max(ke[y.k].w,ke[y.k].d)/2+n.R*1.1})());for(let w of i.items){let I=ke[w.k];if(I.feed){let[y,D]=Kn(w,-.105,.3),O=T(y,D,.35);O>=0&&b.spots.push({id:w.id+"f",item:w.id,kind:"feed",x:l(O)[0],z:l(O)[1],y:0,level:0,face:Kn(w,-.105,0)});continue}if(I.kind==="rug"){for(let[y,[D,O]]of I.rest.entries()){let[W,q]=Kn(w,D,O),E=T(W,q,.3);E>=0&&b.spots.push({id:w.id+"r"+y,item:w.id,kind:"floor",x:l(E)[0],z:l(E)[1],y:.012,level:0,w:1.3})}continue}if(!I.rest)continue;let S=(I.levels||I.rest.map(([y,D])=>[y,D,I.mount])).map(([y,D,O],W)=>({u:y,v:D,h:O,k:W}));for(let{u:y,v:D,h:O,k:W}of S){let q=I.levels?"perch":I.rest[W][2],E=(I.kind==="wall"?w.y:w.y||0)+O;if(s&&(q==="perch"||q==="hard")||s&&E>n.up||I.shelf&&t.H-E<.4||M(w,y,D))continue;let[C,F]=Kn(w,y,D);b.spots.push({id:w.id+"s"+W,item:w.id,kind:q,x:C,z:F,y:E,level:1,hw:I.w/2,hd:I.d/2,low:E<.14,w:W==="petbed"?3:1,bed:w.k==="petbed"})}}b.sun=w=>{if(w[1]<.05)return null;for(let I of t.win){let S;if(I.side==="left")S=[-t.W/2,I.y+I.h*.45,I.c];else{if(I.side==="back")continue;{let q=Math.hypot(t.run,t.H-t.knee),E=I.y+I.h/2;S=[-t.W/2+t.run/q*E,t.knee+(t.H-t.knee)/q*E,I.c]}}let y=S[1]/w[1],D=S[0]-w[0]*y,O=S[2]-w[2]*y;if(Math.abs(D)>t.W/2-.1||Math.abs(O)>t.D/2-.1)continue;let W=T(D,O,.45);if(W>=0)return{id:"sun",kind:"sun",x:l(W)[0],z:l(W)[1],y:0,level:0}}return null};let P=(w,I,S)=>{let y=i.items.find(N=>N.id===w.item),[D,O]=gs(y,I,S),[W,q]=gs(y,w.x,w.z),E=Math.max(.02,w.hw-.13),C=Math.max(.02,w.hd-.13),F=[dn(D,-E,E),dn(O,-C,C)];return w.hw<.36&&w.hd<.36||w.kind==="perch"?[w.x,w.z]:Kn(y,F[0],F[1])};b.edge=P;for(let w of b.spots)if(w.level){if(w.y>n.up)continue;let I=-1,S=n.reach;for(let y=0;y<a.length;y++)if(a[y]){let[D,O]=l(y),W=P(w,D,O),q=Math.hypot(W[0]-D,W[1]-O)+.12*Math.hypot(W[0]-w.x,W[1]-w.z);q<S&&q>(w.low?0:.2)&&(S=q,I=y)}I>=0&&(w.floor=I)}b.hop=(w,I)=>{if(!w.level||!I.level||w===I)return!1;let S=P(w,I.x,I.z),y=P(I,S[0],S[1]);return Math.abs(w.y-I.y)<=n.up&&Math.hypot(S[0]-y[0],S[1]-y[1])<=n.reach};let R=new Set(b.spots.filter(w=>!w.level||w.floor!==void 0).map(w=>w.id));for(let w=0;w<6;w++)for(let I of b.spots)!R.has(I.id)&&b.spots.some(S=>R.has(S.id)&&b.hop(S,I))&&R.add(I.id);return b.spots=b.spots.filter(w=>R.has(w.id)),b}function d_(i,e,t){let{free:n,nx:s,at:r}=i;if(e===t)return[r(t)];let o=new Float32Array(n.length).fill(1e9),a=new Int32Array(n.length).fill(-1),h=[e],c=new Float32Array(n.length).fill(1e9),u=m=>Math.hypot(m%s-t%s,(m/s|0)-(t/s|0));o[e]=0,c[e]=u(e);let f=new Uint8Array(n.length);for(f[e]=1;h.length;){let m=0;for(let M=1;M<h.length;M++)c[h[M]]<c[h[m]]&&(m=M);let l=h[m];if(h[m]=h[h.length-1],h.pop(),f[l]=0,l===t)break;let T=l%s,b=l/s|0;for(let M=-1;M<=1;M++)for(let P=-1;P<=1;P++){if(!P&&!M)continue;let R=T+P,w=b+M,I=w*s+R;if(R<0||w<0||R>=s||w>=i.nz||!n[I]||P&&M&&(!n[b*s+R]||!n[w*s+T]))continue;let S=o[l]+(P&&M?1.414:1);S<o[I]-1e-4&&(o[I]=S,c[I]=S+u(I),a[I]=l,f[I]||(f[I]=1,h.push(I)))}}if(a[t]<0)return null;let p=[];for(let m=t;m>=0;m=a[m])p.unshift(m);let d=(m,l)=>{let[T,b]=r(m),[M,P]=r(l),R=Math.hypot(M-T,P-b),w=Math.ceil(R/(_s*.4));for(let I=0;I<=w;I++)if(!n[i.cell(T+(M-T)*I/w,b+(P-b)*I/w)])return!1;return!0},g=[p[0]],_=0;for(;_<p.length-1;){let m=p.length-1;for(;m>_+1&&!d(p[_],p[m]);)m--;g.push(p[m]),_=m}return g.slice(1).map(r)}var td={soft:[["curl",18,36,1.6],["loaf",12,24,1.3],["sit",6,11,.6]],petbed:[["curl",22,42,2.4],["loaf",12,20,1]],perch:[["loaf",14,26,1.6],["sit",9,16,1],["curl",18,32,.8]],hard:[["sit",7,13,1.2],["loaf",9,16,.8]],floor:[["sit",5,10,1],["loaf",8,15,.8],["stretch",2.3,3,.6]],sun:[["loaf",12,24,1.5],["curl",14,26,1]],feed:[["eat",6,10,1]],ball:[["play",1.2,1.8,1]]},nd={soft:1.5,petbed:3.2,perch:2.6,hard:.7,floor:.9,sun:2.4,feed:1.1,ball:1.7};function id({room:i,kind:e="cat",seed:t=7,calm:n=!1,sunDir:s=[-.7,.6,.2]}){let r=t>>>0,o=()=>{r=r+1831565813|0;let E=Math.imul(r^r>>>15,1|r);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},a=(E,C)=>E+(C-E)*o(),h=(E,C)=>{let F=0;for(let H of E)F+=C(H);let N=o()*F;for(let H of E)if(N-=C(H),N<=0)return H;return E[E.length-1]},c,u=i,f,p,d=0,g=0,_=[],m=E=>_.push(E),l={x:0,z:0,y:0,ry:.6,a:"sit",b:"sit",t:1,dur:1,walk:0,phase:0,mode:"rest",pose:"sit",left:3,spot:null,legs:[],jump:null,look:[0,0],shut:0,pitch:0,call:0,joy:0,purr:0,blinkAt:2,recent:[],awake:1,out:!1},T=new Map,b=(E,C)=>{if(l.b===E&&l.t>=1){l.a=E;return}l.a=l.t>.5?l.b:l.a,l.b=E,l.t=0,l.dur=C},M=E=>E==="sun"?c.sun(s):c.spots.find(C=>C.id===E);function P(E=u,C=e){u=E;let F=C!==e;e=C,c=f_(u,e),f=Ni[e],p=e!=="cat";for(let H of u.items)ke[H.k].toy&&(T.has(H.id)||T.set(H.id,{x:H.x,z:H.z,vx:0,vz:0,roll:0,ax:0}));for(let H of T.keys())u.items.some(K=>K.id===H)||T.delete(H);if(l.out=!c.size,l.out)return;if(l.spot?.level){let H=c.spots.find(K=>K.id===l.spot.id);if(H&&!F&&(l.mode==="rest"||l.mode==="pose")){let K=Math.hypot(H.x-l.x,H.z-l.z)>.02||Math.abs(H.y-l.y)>.02;l.spot=H,K&&(l.x=H.x,l.z=H.z,l.y=H.y);return}}let N=c.cell(l.x,l.z);if(l.y>.05||!c.free[N]||l.mode==="jump"){let H=c.nearest(l.x,l.z);[l.x,l.z]=c.at(H),l.y=0,l.pitch=0,l.jump=null,l.spot=null,b("stand",.3)}l.legs=[],l.goal=null,(l.mode!=="rest"||l.y>.05||!l.spot)&&(l.mode="rest",l.spot=null,l.b!=="sit"&&l.b!=="loaf"&&l.b!=="curl"&&(l.pose="sit",b("sit",.6)),l.left=a(1.5,3))}function R(E){let C=[],F=l.spot?.level?l.spot:null,N=l.x,H=l.z,K=ne=>{let _e=c.at(ne.floor),Le=c.edge(ne,..._e);if(ne.low)return[{t:"step",x:_e[0],z:_e[1],y:0,end:"floor"}];let U=[];return Math.hypot(Le[0]-ne.x,Le[1]-ne.z)>.12&&U.push({t:"step",x:Le[0],z:Le[1],y:ne.y}),U.push({t:"jump",x:_e[0],z:_e[1],y:0}),U},te=(ne,_e)=>{let Le=c.edge(ne,..._e);if(ne.low)return[{t:"step",x:ne.x,z:ne.z,y:ne.y,spot:ne}];let U=[{t:"jump",x:Le[0],z:Le[1],y:ne.y,spot:ne}];return Math.hypot(Le[0]-ne.x,Le[1]-ne.z)>.1&&U.push({t:"step",x:ne.x,z:ne.z,y:ne.y,spot:ne}),U},be=["floor",...c.spots.filter(ne=>ne.level)],Te=F||"floor",Oe=E.level?E:"floor",Ee=new Map([[Te,null]]),Z=[Te],Q=(ne,_e)=>ne==="floor"?_e.floor!==void 0:_e==="floor"?ne.floor!==void 0:c.hop(ne,_e);for(;Z.length&&!Ee.has(Oe);){let ne=Z.shift();for(let _e of be)!Ee.has(_e)&&_e!==ne&&Q(ne,_e)&&(Ee.set(_e,ne),Z.push(_e))}if(!Ee.has(Oe))return null;let le=[];for(let ne=Oe;ne!==null;ne=Ee.get(ne))le.unshift(ne);let Fe=(ne,_e)=>{let Le=c.free[c.cell(N,H)]?c.cell(N,H):c.nearest(N,H),U=c.nearest(ne,_e),We=d_(c,Le,U);if(!We)return!1;for(let[He,Be]of We)C.push({t:"walk",x:He,z:Be,y:0});return We.length&&([N,H]=We[We.length-1]),!0};for(let ne=1;ne<le.length;ne++){let _e=le[ne-1],Le=le[ne];if(Le==="floor"){let U=K(_e);C.push(...U),[N,H]=c.at(_e.floor)}else if(_e==="floor"){let U=c.at(Le.floor);if(!Fe(...U))return null;C.push(...te(Le,U)),N=Le.x,H=Le.z}else{let U=c.edge(_e,Le.x,Le.z),We=c.edge(Le,...U);Math.hypot(U[0]-_e.x,U[1]-_e.z)>.12&&C.push({t:"step",x:U[0],z:U[1],y:_e.y}),C.push({t:"jump",x:We[0],z:We[1],y:Le.y,spot:Le}),Math.hypot(We[0]-Le.x,We[1]-Le.z)>.1&&C.push({t:"step",x:Le.x,z:Le.z,y:Le.y,spot:Le}),N=Le.x,H=Le.z}}return!E.level&&!Fe(E.x,E.z)?null:C}function w(E,C){if(l.mode==="jump"||l.mode==="gather")return l.next=[E,C],!0;let F=R(E);return F?(l.legs=F,l.goal=E,l.habit=C||null,F.length?(l.mode==="rest"||l.mode==="pose"?(l.mode="rise",b("stand",l.b==="curl"?1.3:.75)):l.mode!=="rise"&&l.mode!=="land"&&(l.mode="walk"),!0):(I(),!0)):!1}function I(){let E=l.goal;l.spot=E,l.recent=[E.id,...l.recent].slice(0,4);let C=(td[E.bed?"petbed":E.kind]||td.floor).filter(N=>!(p&&N[0]==="groom")),F=l.habit||h(g>.5&&E.kind!=="feed"?C.map(N=>N[0]==="curl"?[...N.slice(0,3),N[3]*2]:N):C,N=>N[3]);!p&&!l.habit&&E.kind==="floor"&&o()<.3&&(F=["groom",6,10,1]),l.do=F,l.habit=null,l.pose=F[0],l.mode="turn",l.want=E.face?Math.atan2(E.face[0]-l.x,E.face[1]-l.z):E.kind==="ball"?Math.atan2(E.bx-l.x,E.bz-l.z):o()<.6?xs(.72+a(-.7,.7)):l.ry}function S(){let E=[...c.spots],C=c.sun(s);C&&g<.4&&E.push(C);for(let[F,N]of T){let H=c.nearest(N.x,N.z,.6);if(H>=0){let[K,te]=c.at(H);E.push({id:"b"+F,kind:"ball",ball:F,x:K,z:te,y:0,level:0,bx:N.x,bz:N.z})}}for(let F=0;F<2;F++){let N,H=0;do N=Math.floor(o()*c.free.length);while(!c.free[N]&&H++<400);if(c.free[N]){let[K,te]=c.at(N);E.push({id:"any"+F,kind:"floor",x:K,z:te,y:0,level:0})}}for(let F=0;F<8&&E.length;F++){let N=h(E,H=>(H.bed?nd.petbed:nd[H.kind])*(H.w||1)*(p&&H.kind==="ball"?1.8:1)*(g>.5&&(H.kind==="ball"||H.kind==="floor")?.5:1)*(l.recent.includes(H.id)?.1:1));if(w(N))return;E.splice(E.indexOf(N),1)}l.left=4}let y=(E,C)=>{let F=dn(E,-2.6*C,2.6*C);Math.abs(E)>.05?(l.ry=xs(l.ry+F),l.walk=Math.min(1,l.walk+C*4),l.phase+=Math.abs(F)*.075/f.stride):(l.ry=xs(l.ry+E*Math.min(1,C*6)),l.walk=Math.max(0,l.walk-C*5))};function D(E){l.t=Math.min(1,l.t+E/l.dur);let C=l.legs[0];if(l.mode==="rise")l.t>=1&&(l.mode="walk");else if(l.mode==="walk"){if(!C){l.mode="stop";return}let F=C.x-l.x,N=C.z-l.z,H=Math.hypot(F,N),K=xs(Math.atan2(F,N)-l.ry);if(C.t==="jump"){y(H<.05?0:K,E),(H<.05||Math.abs(K)<.06)&&l.walk<.05&&(l.mode="gather",b("crouch",C.y>l.y?.5:.36),l.hold=C.y-l.y>.3?.3:.1);return}let te=l.legs[1],be=!te||te.t==="jump",Te=f.v*(l.fast?1.7:1)*dn(1.15-Math.abs(K)*1.4,0,1)*(be?dn(H/.14,.3,1):1),Oe=dn(K,-3*E,3*E);H>.02&&(l.ry=xs(l.ry+Oe));let Ee=Math.min(H,Te*E),Z=H<.12;H>1e-5&&(l.x+=Z?F/H*Ee:Math.sin(l.ry)*Ee,l.z+=Z?N/H*Ee:Math.cos(l.ry)*Ee),l.y+=(C.y-l.y)*(1-Math.exp(-E*(H<.32||C.y===0?9:1))),l.walk=Math.min(1,l.walk+E*4),l.phase+=(Ee+Math.abs(Oe)*.05*f.scale)/(f.stride*f.scale),H<(be?.015:.09)&&(C.spot?l.spot=C.spot:C.y===0&&(l.spot=null),l.legs.shift(),l.legs.length||(l.mode="stop"))}else if(l.mode==="stop")l.walk=Math.max(0,l.walk-E*4),l.walk<=0&&(l.fast=!1,I());else if(l.mode==="turn"){let F=xs(l.want-l.ry);if(l.b!=="stand"&&Math.abs(F)>.05&&b("stand",.6),l.b==="stand"&&l.t<1)return;y(F,E),Math.abs(F)<.05&&l.walk<=.02&&(l.mode="pose",b(l.pose==="eat"||l.pose==="play"?"crouch":l.pose,{curl:1.8,loaf:1.2,sit:.8,groom:1.1,stretch:.8}[l.pose]||.7),l.left=a(l.do[1],l.do[2])*(n?1.6:1))}else if(l.mode==="pose")l.t>=1&&(l.mode="rest");else if(l.mode==="rest"){if(l.left-=E,l.left<=0)if(l.pose==="play"&&l.goal?.ball){let F=T.get(l.goal.ball);if(l.pose="sit",F&&Math.hypot(F.x-l.x,F.z-l.z)<.9){let N=Math.atan2(F.x-l.x,F.z-l.z)+a(-.5,.5);O(F,N,1.5),m("tap")}l.pose="sit",b("sit",.7),l.left=a(1.2,3)}else l.pose==="curl"&&o()<.6?(l.pose="stretch",l.do=["stretch",2.3,3,1],l.want=l.ry,l.mode="turn"):S()}else if(l.mode==="gather"){if(l.t>=1&&(l.hold-=E),l.hold<=0){let F=Math.max(0,C.y-l.y),N=.3+.3*Math.sqrt(Math.max(F,Math.abs(C.y-l.y)*.55));l.jump={x0:l.x,y0:l.y,z0:l.z,x1:C.x,y1:C.y,z1:C.z,T:N,t:0,top:Math.max(l.y,C.y)+.07+.05*Math.hypot(C.x-l.x,C.z-l.z),spot:C.spot},l.mode="jump",m("jump"),b("leap",N*.45)}}else if(l.mode==="jump"){let F=l.jump;F.t=Math.min(1,F.t+E/F.T);let N=F.t;l.x=F.x0+(F.x1-F.x0)*N,l.z=F.z0+(F.z1-F.z0)*N;let H=F.top-F.y0,K=F.top-F.y1,te=Math.sqrt(H)/(Math.sqrt(H)+Math.sqrt(K)),be=N-te;l.y=F.top-(be<0?H*(be/te)**2:K*(be/(1-te))**2);let Te=be<0?2*H*-be/(te*te):-2*K*be/(1-te)**2;l.pitch=dn(-Math.atan2(Te,Math.hypot(F.x1-F.x0,F.z1-F.z0)*1.6)/vh,-48,34)*Math.sin(Math.PI*N)**.5,N>.55&&l.b==="leap"&&b("crouch",F.T*.45),N>=1&&(l.legs.shift(),l.spot=F.spot||null,l.jump=null,l.pitch=0,l.y=F.y1,l.mode="land",m("land"),b("stand",.36))}else if(l.mode==="land"&&l.t>=1&&(l.mode=l.legs.length?"walk":"stop",l.next)){let[F,N]=l.next;l.next=null,l.mode="walk",w(F,N)||(l.mode="stop")}["walk","stop","turn"].includes(l.mode)||(l.walk=Math.max(0,l.walk-E*4))}function O(E,C,F){E.vx=Math.sin(C)*F,E.vz=Math.cos(C)*F}function W(E){for(let C of T.values()){let F=Math.hypot(C.vx,C.vz);if(F<.02){C.vx=C.vz=0;continue}let N=C.x+C.vx*E,H=C.z+C.vz*E,K=.06,te=c.S;Math.abs(N)>te.W/2-K||c.gap(N,C.z)<K?C.vx*=-.6:C.x=N,Math.abs(H)>te.D/2-K||c.gap(C.x,H)<K?C.vz*=-.6:C.z=H,C.ax=Math.atan2(C.vx,C.vz),C.roll+=F*E/.055;let be=Math.exp(-E*1.1);C.vx*=be,C.vz*=be}}function q(E){let C=l.mode==="rest"&&l.pose==="curl"&&l.call<=0;l.call=Math.max(0,l.call-E),l.joy=Math.max(0,l.joy-E*.35);let F=[0,0],N=(Te,Oe,Ee)=>{let Z=Te-l.x,Q=Ee-l.z,le=xs(Math.atan2(Z,Q)-l.ry);return[dn(le/vh,-60,60),dn(-Math.atan2(Oe-l.y-.27*f.scale,Math.hypot(Z,Q))/vh,-34,28)]};if(l.mode==="gather"){let Te=l.legs[0];F=N(Te.x,Te.y+.05,Te.z)}else if(l.call>0&&l.eye)F=N(...l.eye);else if(C||l.mode==="jump"||(l.pose==="groom"||l.pose==="eat")&&l.mode==="rest")F=[0,0];else if(l.pose==="play"&&l.goal?.ball&&T.get(l.goal.ball)){let Te=T.get(l.goal.ball);F=N(Te.x,.05,Te.z)}else if(l.mode==="rest"||l.mode==="pose"){if(d>(l.lookAt||0)){l.lookAt=d+a(1.8,5);let Te=[...T.values()].find(Oe=>Math.hypot(Oe.vx,Oe.vz)>.1);l.glance=Te?N(Te.x,.05,Te.z):o()<.35&&l.eye?N(...l.eye):o()<.75?[a(-45,45),a(-14,12)]:[0,0]}F=l.glance||[0,0]}else F=[0,2];let H=1-Math.exp(-E*(l.call>0?7:4));l.look[0]+=(F[0]-l.look[0])*H,l.look[1]+=(F[1]-l.look[1])*H,d>l.blinkAt&&(l.blinkAt=d+a(2.5,7),l.bl=d,l.slow=l.call>0);let K=(d-(l.bl??-9))/(l.slow?1.2:.26),te=K>=0&&K<1?Math.sin(Math.PI*K):0,be=C?1:l.pose==="loaf"&&l.mode==="rest"&&l.left<9&&l.call<=0?.55:0;l.lid=(l.lid||0)+(be-(l.lid||0))*(1-Math.exp(-E*(l.call>0?6:1.6))),l.shut=Math.max(l.lid,te),l.purr+=((l.joy>0?1:C?.3:0)-l.purr)*(1-Math.exp(-E*1.2))}if(P(i,e),!l.out){let E=c.nearest(.4,.6);[l.x,l.z]=c.at(E)}return{pet:l,balls:T,replan:P,get nav(){return c},get time(){return d},events:_,set night(E){g=E},set sun(E){s=E},step(E){if(l.out)return;E=Math.min(Math.max(+E||0,0),.5);let C=Math.max(1,Math.ceil(E/.034));for(let F=0;F<C;F++)d+=E/C,D(E/C),q(E/C),W(E/C)},stroke(E){l.eye=E,l.call=3.4,l.joy=1.6,l.blinkAt=d+.8,l.mode==="rest"&&(l.left=Math.max(l.left,3.6)),m("voice")},look(E){l.eye=E},send(E,C,F,N){if(l.out)return!1;let H=null,K=1e9;for(let te of c.spots)if(N?te.item===N:te.level&&Math.hypot(te.x-E,te.z-F)<.3&&Math.abs(te.y-C)<.25){let be=Math.hypot(te.x-E,te.z-F)+Math.abs(te.y-C);be<K&&(K=be,H=te)}if(!H&&(!N||C<.05)){let te=c.nearest(E,F,.8);if(te<0)return!1;let[be,Te]=c.at(te);H={id:"tap",kind:"floor",x:be,z:Te,y:0,level:0}}return H?w(H,H.kind==="floor"?["sit",5,9,1]:null):!1},throwBall(E){let C=T.get(E);if(!C||l.out)return;O(C,o()*6.283,2.2),m("tap");let F=C.x,N=C.z;for(let K=0;K<3;K+=.05){let te=Math.exp(-1.1*K);F=C.x+C.vx*(1-te)/1.1,N=C.z+C.vz*(1-te)/1.1}let H=c.nearest(dn(F,-c.S.W/2,c.S.W/2),dn(N,-c.S.D/2,c.S.D/2));if(H>=0){let[K,te]=c.at(H);l.fast=!0,w({id:"b"+E,kind:"ball",ball:E,x:K,z:te,y:0,level:0,bx:F,bz:N})}},hold(E,C){l.legs=[],l.mode="rest",l.pose=E,l.a=l.b=E,l.t=1,l.walk=0,l.left=1e9,C!==void 0&&(l.ry=C)},place(E,C,F){let N=M(E);return N?(l.x=N.x,l.z=N.z,l.y=N.y,l.spot=N,this.hold(C,F),!0):!1}}}var rd=[["Wet Nose","#4b4a50","\u6E7F\u9F3B\u5934"],["Oat Paw","#e9dcc3","\u71D5\u9EA6\u722A"],["Pistachio","#c5cf9c","\u5F00\u5FC3\u679C"],["Fern Nap","#7f9270","\u8568\u8349\u5348\u7761"],["Bottle Green","#3f5f52","\u9152\u74F6\u7EFF"],["Puddle","#a9c3cc","\u5C0F\u6C34\u6D3C"],["Rainy Tuesday","#6e8a9b","\u96E8\u5929\u661F\u671F\u4E8C"],["Ink Pot","#34435e","\u58A8\u6C34\u74F6"],["Peach Toe","#ecc0a4","\u6843\u5B50\u811A\u8DBE"],["Tongue Out","#e09a94","\u5410\u820C\u5934"],["Brick Nap","#c06a50","\u7EA2\u7816\u6253\u76F9"],["Plum Collar","#6d3040","\u674E\u5B50\u9879\u5708"],["Biscuit Tin","#d9a955","\u997C\u5E72\u76D2"],["Butter Pat","#f0dc9c","\u5C0F\u5757\u9EC4\u6CB9"],["Milk Bowl","#f4efe4","\u725B\u5976\u7897"],["Lilac Yawn","#c3b2cf","\u4E01\u9999\u54C8\u6B20"]],Al=["#f1ece0","#d9cfb8","#e8a99a","#d0533b","#8a3345","#e2b657","#c5cf9c","#5f7f63","#2f5a4b","#9dbcc4","#34435e","#b9a5c9","#8a6a52","#23211f"],Rl=["#d8b98c","#b98a57","#8c5a34","#5a3a28","#f0ebe0","#2e2a27"],ro=[["#cfae80","#b98a57","#94623a","#5b3d2b","#d9cdb8"],["#cfae80","#b98a57","#94623a","#5b3d2b","#d9cdb8"],["#3f5f52","#8a3345","#34435e","#c98a5a","#23211f"],["#d9cdb4","#c3b2cf","#9fae86","#a9c3cc","#7a6a62"],["#cdbf86","#bfae7a","#a89a62","#d8cd9e","#8f8a5c"]],Ct=(i,e,t,n,s={})=>({kind:i,base:e,mark:t,pale:n,white:"#f1ece4",nose:i==="cat"?"#c9776f":"#1d1614",eye:i==="cat"?"#b98d3a":"#3b2012",eye2:null,pattern:0,wh:0,under:.5,seed:1,fur:1,chub:.2,...s}),xi={cat:[["Marmalade","\u6A58\u732B",Ct("cat","#c98a3c","#8a5320","#e0b880",{pattern:1,wh:.12,chub:.5})],["Tuxedo","\u5976\u725B\u732B",Ct("cat","#26221f","#171412","#3a3330",{wh:.4,eye:"#a9b04a",under:0})],["Calico","\u4E09\u82B1\u732B",Ct("cat","#d08a42","#211a17","#e0b880",{pattern:2,wh:.62,under:0,seed:3,eye:"#b3a03c"})],["Silver tabby","\u94F6\u864E\u6591",Ct("cat","#a7a39b","#3d3935","#d8d3c8",{pattern:1,wh:.28,eye:"#7f9a3c"})],["Siamese","\u66B9\u7F57\u732B",Ct("cat","#e9dcc6","#4a3226","#f3eadb",{pattern:3,eye:"#5f93c4",nose:"#5a3c34",under:.2,chub:0})],["Blue","\u84DD\u732B",Ct("cat","#71767e","#5b6068","#8a8f96",{under:.2,eye:"#c98a2c",nose:"#4d4f57",chub:.7,fur:1.15})],["Snow","\u767D\u732B",Ct("cat","#f1ece4","#e4dccd","#f7f3ec",{wh:1,eye:"#6fa3c9",eye2:"#c79a30",nose:"#e0a09a"})],["Leopard","\u8C79\u7EB9\u732B",Ct("cat","#c99a5c","#3f2616","#ecd9b8",{pattern:5,under:.8,eye:"#8fa03c",chub:0,fur:.85})],["Long-haired","\u957F\u6BDB\u732B",Ct("cat","#7a5c44","#2e211a","#c9ab84",{pattern:1,wh:.45,fur:1.75,seed:8,eye:"#8fa03c",chub:.4})]],shiba:[["Red","\u8D64\u67F4",Ct("shiba","#c67c36","#8a4a1e","#f0e4d0",{under:1})],["Black and tan","\u9ED1\u67F4",Ct("shiba","#c08a54","#241c19","#ecd6b4",{pattern:4,under:1})],["Cream","\u767D\u67F4",Ct("shiba","#ecdcc0","#d9bf96","#f7f1e6",{under:.8})],["Snow spitz","\u8428\u6469\u8036\u8272",Ct("shiba","#f4efe6","#e9e0d0","#faf7f0",{wh:1,fur:1.8,chub:.5})]],corgi:[["Red and white","\u9EC4\u767D\u67EF\u57FA",Ct("corgi","#c98442","#8a4a1e","#f0e2cb",{wh:.45,under:.5,chub:.5})],["Tricolour","\u4E09\u8272\u67EF\u57FA",Ct("corgi","#c08048","#231b18","#ecd9bd",{pattern:4,wh:.42,under:.4,chub:.5})],["Fawn","\u6D45\u9EC4\u67EF\u57FA",Ct("corgi","#dcb37c","#b98a52","#f4e8d2",{wh:.36,under:.7,chub:.8})]],spaniel:[["Chestnut","\u6817\u8272\u5782\u8033\u72AC",Ct("spaniel","#8f4c24","#5a2c14","#d9b48c",{wh:.55,under:.15,seed:2})],["Golden","\u91D1\u8272",Ct("spaniel","#d3a15c","#a8742f","#ecd3a4",{under:.6,fur:1.35,chub:.3})],["Tricolour","\u4E09\u8272\u6BD4\u683C",Ct("spaniel","#b8713a","#211916","#e6cba4",{pattern:4,wh:.45,under:.3})],["Chocolate","\u5DE7\u514B\u529B\u8272",Ct("spaniel","#4f3022","#38211a","#7a5440",{under:.25,nose:"#4a2c22",eye:"#7a5526"})],["Dotty","\u6591\u70B9\u72D7",Ct("spaniel","#f1ebe0","#26201d","#f7f3ec",{pattern:5,under:0,fur:.75,chub:0})]]},Cl=[{name:"Biscuit",shape:"square",wall:"#c5cf9c",paper:0,wall2:"#f4efe4",floor:0,floorc:"#b98a57",curtain:"#f1ece0",hour:.4,pet:xi.cat[0][2],items:[["ruground",.15,.55,0,"#e8a99a","#8a3345"],["bed",.88,-.7,0,"#c9574a","#d9cfb8"],["bedside",-.22,-1.55,0,"#e2b657"],["tablelamp",-.22,-1.56,0,"#d0533b","#f1ece0"],["bookcase",-.92,-1.62,0,"#8c5a34"],["plant",-.92,-1.62,0],["armchair",-1.12,1.05,72,"#e9dfcc","#b98a57"],["cattree",-1.45,-1.38,45,"#d9cfb8"],["petbed",.1,1.32,0,"#f1ece0","#e8a99a"],["printsun",.3,-1.8,0,"#d0533b","#23211f","back",1.75],["printpet",1.05,-1.8,0,"#34435e","#b98a57","back",1.7],["lantern",.05,.1,0],["bowls",.95,.95,0,"#6f93a8"],["ball",-.35,1.05,0,"#d0533b"]]},{name:"Mochi",shape:"long",wall:"#efe3cd",paper:3,wall2:"#5f7f73",floor:1,floorc:"#b98a57",curtain:"#f1ece0",hour:.54,pet:xi.shiba[0][2],items:[["rugrect",.75,.25,0,"#e7d9bb","#34435e"],["sofa",.8,-1.18,0,"#2f5a4b","#e2b657"],["coffee",.75,.15,0,"#b98a57"],["mug",.62,.05,20,"#9dbcc4"],["books",.9,.25,-15,"#8a3345"],["sideboard",2.12,.15,-90,"#8a4f2d","#d9cfb8"],["records",2.12,-.12,-90,"#8a4f2d"],["flowers",2.12,.55,0,"#f1ece0","#e8a99a"],["desk",-2.05,.1,90,"#f0ebe0","#b98a57"],["chair",-1.42,.1,-90,"#d0533b"],["tablelamp",-2.1,-.35,0,"#e2b657","#f1ece0"],["shelf",.62,-1.65,0,"#b98a57","#c79a52","back",1.55],["plant",.42,-1.55,0,"#d0533b"],["candle",.88,-1.55,0],["mirror",1.92,-1.65,0,"#b98a57","#888888","back"],["monstera",-1.95,-1.18,0,"#d0533b"],["petbed",-.75,1.15,0,"#d9cfb8","#c5cf9c"],["bowls",-1.75,1.4,180,"#8a3345"],["ball",-.35,.55,0,"#e2b657"]]},{name:"Pudding",shape:"attic",wall:"#f0e4d2",paper:1,wall2:"#e3b3aa",floor:3,floorc:"#d9cdb4",curtain:0,hour:.8,pet:xi.corgi[0][2],items:[["rugrect",.45,.72,0,"#f1ece0","#8a3345"],["bed",-.1,-.68,0,"#9dbcc4","#e8a99a"],["bedside",1.02,-1.55,0,"#f0ebe0","#b98a57"],["candle",1.12,-1.55,0],["books",.94,-1.55,8,"#34435e"],["pouf",1.45,.55,0,"#d8a94a"],["stringlights",.85,-1.8,0,"#23211f","#ffd9a0","back",2.25],["printpet",.95,-1.8,0,"#8a3345","#b98a57","back",1.45],["monstera",1.62,-1.05,0],["petbed",.4,1.15,0,"#f1ece0","#9dbcc4"],["floorlamp",-.95,.95,0],["bowls",1.55,1.6,180,"#e2b657"],["ball",-.25,1.35,0,"#5f7f63"]]}];function Il(i){let e={shape:i.shape,wall:i.wall,paper:i.paper,wall2:i.wall2,floor:i.floor,floorc:i.floorc,curtain:i.curtain,hour:i.hour,name:i.name,pet:{...i.pet},items:[]},t=1;for(let[n,s,r,o,a,h,c,u]of i.items){let f=ke[n],p=jn(e,{k:n,id:t++,x:s,z:r,r:((o||0)+360)%360,a:a||f.A,b:h||f.B||"#888888",y:u??f.at,...c?{wall:c}:{}});p&&e.items.push(p)}return e}function yh(i=Math.random,e){let t=s=>s[Math.floor(i()*s.length)];e??=i()<.5?"cat":t(_r);let n={...t(xi[e])[2]};return n.seed=1+Math.floor(i()*400),n.chub=Math.round(i()*100)/100,i()<.5&&(n.wh=Math.round(Math.min(1,Math.max(0,n.wh+i()*.5-.2))*100)/100),i()<.3&&(n.fur=.8+Math.round(i()*80)/100),n}var sd=["Biscuit","Mochi","Pudding","Dumpling","Pickle","Waffles","Noodle","Bean","Peanut","Olive","Toast","Sesame","Figgy","Button","Miso","Clementine"],p_=(i=Math.random)=>sd[Math.floor(i()*sd.length)];function od(i=Math.random){let e=l=>l[Math.floor(i()*l.length)],t=l=>i()<l,n=e(Object.keys(yt)),s=yt[n],r=[["#c5cf9c","#f4efe4","#c9574a","#e2b657","#8c5a34"],["#ecc0a4","#f4efe4","#5f7f63","#f1ece0","#b98a57"],["#a9c3cc","#f4efe4","#e2b657","#d0533b","#d8b98c"],["#3f5f52","#e9dcc3","#e8a99a","#d9cfb8","#b98a57"],["#f0dc9c","#c06a50","#34435e","#f1ece0","#8c5a34"],["#c3b2cf","#f4efe4","#5f7f63","#e2b657","#d8b98c"],["#6d3040","#e9dcc3","#e8a99a","#c5cf9c","#5a3a28"],["#e9dcc3","#6e8a9b","#d0533b","#34435e","#b98a57"],["#34435e","#e9dcc3","#e2b657","#e8a99a","#b98a57"]],o=e(r),a=e([0,0,1,1,3,2,4]),h={shape:n,wall:o[0],wall2:o[1],paper:e([0,0,0,1,2,3,3,4]),floor:a,floorc:e(ro[a]),curtain:n==="attic"?0:e([o[1],"#f1ece0",o[2]]),hour:e([.12,.4,.54,.82,.9]),name:p_(i),pet:yh(i),items:[]},c=1,u=(l,T,b,M=0,P={})=>{let R=ke[l],w=jn(h,{k:l,id:c++,x:T,z:b,r:M,a:P.a||(R.A==="#b98a57"||R.A==="#8c5a34"||R.A==="#8a4f2d"?o[4]:e([o[2],o[3],R.A])),b:P.b||(R.B==="#b98a57"?o[4]:R.B||"#888888"),y:R.at,...R.kind==="wall"?{wall:"back"}:{}});return w&&h.items.push(w),w},f=s.W/2,p=s.D/2,d=s.run?-f+s.run*.7:-f;u(t(.5)?"ruground":"rugrect",.2,.5);let g=t(.6);if(g?u("bed",f-.95,-p+1.1):u("sofa",.5,-p+.5),g){let l=u("bedside",f-2.2,-p+.25);l&&u(e(["tablelamp","candle","plant"]),l.x,l.z)}else{let l=u("coffee",.4,.1);l&&(u("mug",l.x-.1,l.z),u(e(["flowers","books","candle"]),l.x+.12,l.z))}let _=e(["bookcase","sideboard","wardrobe","desk"]),m=u(_,d+.6,-p+.3);return _==="desk"&&u("chair",m?m.x:0,(m?m.z:0)+.6,180),_==="sideboard"&&m&&(u("records",m.x-.2,m.z),u("flowers",m.x+.35,m.z)),u(e(["armchair","pouf","monstera"]),d+.8,p-.8,60),t(.7)&&u("monstera",d+.5,-p+.5),u(e(["printsun","printpet","mirror"]),.2,-p),t(.6)&&u(e(["printsun","printpet","shelf","stringlights"]),1.1,-p),u(e(["lantern","floorlamp"]),d+.5,.2),u("petbed",.1,p-.5),h.pet.kind==="cat"&&t(.8)&&u("cattree",f-.4,p-.5,-50),u("bowls",f-.8,p-.4,180),t(.7)&&u("ball",0,p-.8),h}var ad={title:["Homebody","Homebody"],tag:["Build a room. Move your pet in.","\u642D\u4E00\u4E2A\u5C0F\u623F\u95F4\uFF0C\u8BA9\u4F60\u7684\u5BA0\u7269\u4F4F\u8FDB\u6765\u3002"],room:["Room","\u623F\u95F4"],things:["Things","\u5BB6\u5177"],pet:["Pet","\u5BA0\u7269"],shape:["Shape","\u623F\u578B"],square:["Box room","\u65B9\u5F62\u5C0F\u5C4B"],long:["Long room","\u957F\u6761\u623F"],attic:["Attic","\u9601\u697C"],walls:["Wall paint","\u5899\u9762\u989C\u8272"],paper:["Wallpaper","\u5899\u7EB8"],second:["Second colour","\u7B2C\u4E8C\u79CD\u989C\u8272"],floor:["Floor","\u5730\u677F"],floorc:["Floor colour","\u5730\u677F\u989C\u8272"],curtains:["Curtains","\u7A97\u5E18"],p0:["Plain","\u7EAF\u8272"],p1:["Stripes","\u6761\u7EB9"],p2:["Daisies","\u5C0F\u96CF\u83CA"],p3:["Panelling","\u62A4\u5899\u677F"],p4:["Gingham","\u683C\u5B50"],f0:["Boards","\u6728\u5730\u677F"],f1:["Herringbone","\u4EBA\u5B57\u62FC"],f2:["Tiles","\u65B9\u7816"],f3:["Carpet","\u5730\u6BEF"],f4:["Straw mats","\u69BB\u69BB\u7C73"],none:["None","\u4E0D\u8981"],in_room:["In this room","\u623F\u95F4\u91CC\u6709"],empty:["Empty the room","\u6E05\u7A7A\u623F\u95F4"],add:["Add something","\u6DFB\u52A0\u5BB6\u5177"],c_rest:["Rest","\u4F11\u606F"],c_work:["Tables","\u684C\u6905"],c_store:["Storage","\u6536\u7EB3"],c_light:["Light","\u706F"],c_green:["Plants","\u690D\u7269"],c_wall:["Wall","\u5899\u9970"],c_floor:["Rugs","\u5730\u6BEF"],c_small:["Little things","\u5C0F\u7269\u4EF6"],c_pet:["For the pet","\u5BA0\u7269\u7528\u54C1"],turn:["Turn","\u8F6C\u4E00\u8F6C"],remove:["Take away","\u62FF\u8D70"],done:["Done","\u597D\u4E86"],send:["Send {n} here","\u53EB{n}\u8FC7\u6765"],colour:["Colour","\u989C\u8272"],colour2:["Second colour","\u7B2C\u4E8C\u79CD\u989C\u8272"],movehint:["Drag it to move it.","\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u3002"],kind:["Who lives here?","\u8C01\u4F4F\u5728\u8FD9\u91CC\uFF1F"],cat:["Cat","\u732B"],shiba:["Curly tail","\u5377\u5C3E\u72D7"],corgi:["Short legs","\u77ED\u817F\u72D7"],spaniel:["Floppy ears","\u5782\u8033\u72D7"],name:["Name","\u540D\u5B57"],type:["Kind","\u79CD\u7C7B"],build:["Shape and fur","\u4F53\u578B\u548C\u6BDB"],about:["About","\u5173\u4E8E"],hint:["Tap a thing to change it. Hold and drag to move it.","\u70B9\u4E00\u4E0B\u5C31\u80FD\u4FEE\u6539\uFF0C\u6309\u4F4F\u62D6\u52A8\u5C31\u80FD\u79FB\u52A8\u3002"],coats:["Coat","\u6BDB\u8272"],own:["Mix your own","\u81EA\u5DF1\u8C03"],base:["Fur","\u5E95\u8272"],mark:["Markings","\u82B1\u7EB9\u989C\u8272"],pattern:["Pattern","\u82B1\u7EB9"],n0:["Plain","\u7EAF\u8272"],n1:["Tabby","\u864E\u6591"],n2:["Patches","\u8272\u5757"],n3:["Points","\u91CD\u70B9\u8272"],n4:["Blanket","\u80CC\u6BEF"],n5:["Spots","\u6591\u70B9"],white:["White","\u767D\u8272\u90E8\u5206"],pale:["Pale underneath","\u6D45\u8272\u809A\u76AE"],fur:["Fur length","\u6BDB\u957F"],chub:["Roundness","\u5706\u6DA6\u5EA6"],eyes:["Eyes","\u773C\u775B"],odd:["Odd eyes","\u5F02\u77B3"],shuffle:["Move the markings","\u6362\u4E2A\u82B1\u7EB9\u4F4D\u7F6E"],undo:["Undo","\u64A4\u9500"],dice:["Surprise me","\u968F\u673A\u4E00\u4E2A"],photo:["Take a picture","\u62CD\u7167"],share:["Copy link","\u590D\u5236\u94FE\u63A5"],copied:["Link copied. Anyone who opens it sees this room.","\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u6253\u5F00\u5C31\u80FD\u770B\u5230\u8FD9\u4E2A\u623F\u95F4\u3002"],copythis:["Copy this link","\u590D\u5236\u8FD9\u4E2A\u94FE\u63A5"],save:["Save picture","\u4FDD\u5B58\u56FE\u7247"],sendpic:["Share picture","\u5206\u4EAB\u56FE\u7247"],wholeroom:["Whole room","\u6574\u4E2A\u623F\u95F4"],closeup:["Close-up","\u7279\u5199"],close:["Close","\u5173\u95ED"],sound:["Sound","\u58F0\u97F3"],morning:["Morning","\u65E9\u6668"],night:["Night","\u665A\u4E0A"],time:["Time of day","\u65F6\u95F4"],hide:["Just watch","\u53EA\u770B\u770B"],show:["Decorate","\u5E03\u7F6E"],full:["There is no space left for that.","\u653E\u4E0D\u4E0B\u5566\u3002"],lost:["Some things did not fit: {n}","\u6709\u4E9B\u4E1C\u897F\u653E\u4E0D\u4E0B\uFF1A{n}"],cannot:["{n} cannot get there.","{n}\u8FC7\u4E0D\u53BB\u3002"],stuck:["{n} needs a bit of floor.","\u7ED9{n}\u7559\u70B9\u5730\u65B9\u5427\u3002"],visiting:["You're visiting {n}","\u4F60\u5728{n}\u5BB6\u505A\u5BA2"],mine:["Make my own","\u6211\u4E5F\u8981\u505A\u4E00\u4E2A"],roomof:["{n}'s room","{n}\u7684\u623F\u95F4"],concept:["A concept by Tidewright. The brand is invented and nothing is for sale. Your room stays on this device unless you share its link.","Tidewright \u7684\u6982\u5FF5\u4F5C\u54C1\u3002\u54C1\u724C\u662F\u865A\u6784\u7684\uFF0C\u4E0D\u51FA\u552E\u4EFB\u4F55\u4E1C\u897F\u3002\u4F60\u7684\u623F\u95F4\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\uFF0C\u9664\u975E\u4F60\u5206\u4EAB\u94FE\u63A5\u3002"],starter:["Start from","\u4ECE\u8FD9\u91CC\u5F00\u59CB"],bare:["Empty room","\u7A7A\u623F\u95F4"],no3d:["This device can't draw the 3D room, so here is a picture of one.","\u8FD9\u53F0\u8BBE\u5907\u65E0\u6CD5\u663E\u793A 3D \u623F\u95F4\uFF0C\u5148\u770B\u4E00\u5F20\u56FE\u7247\u5427\u3002"],loading:["Moving in","\u6B63\u5728\u642C\u5BB6"],failed:["The room didn't load. Check your connection and try again.","\u623F\u95F4\u6CA1\u6709\u52A0\u8F7D\u51FA\u6765\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002"],retry:["Try again","\u518D\u8BD5\u4E00\u6B21"],lang:["\u4E2D\u6587","English"],stroke:["Stroke {n}","\u6478\u6478{n}"],bed:["Bed","\u5E8A"],sofa:["Sofa","\u6C99\u53D1"],armchair:["Teddy armchair","\u7F8A\u7F94\u7ED2\u5355\u6905"],pouf:["Knitted pouf","\u9488\u7EC7\u5750\u58A9"],chair:["Chair","\u6905\u5B50"],desk:["Desk","\u4E66\u684C"],coffee:["Low table","\u8336\u51E0"],bedside:["Bedside table","\u5E8A\u5934\u67DC"],sideboard:["Sideboard","\u8FB9\u67DC"],bookcase:["Bookcase","\u4E66\u67B6"],wardrobe:["Wardrobe","\u8863\u67DC"],ruground:["Round rug","\u5706\u5730\u6BEF"],rugrect:["Fringed rug","\u6D41\u82CF\u5730\u6BEF"],floorlamp:["Floor lamp","\u843D\u5730\u706F"],tablelamp:["Mushroom lamp","\u8611\u83C7\u706F"],lantern:["Paper lantern","\u7EB8\u706F\u7B3C"],stringlights:["String lights","\u4E32\u706F"],candle:["Candle","\u8721\u70DB"],monstera:["Monstera","\u9F9F\u80CC\u7AF9"],plant:["Little plant","\u5C0F\u76C6\u683D"],flowers:["Flowers","\u82B1\u74F6"],mirror:["Arched mirror","\u62F1\u5F62\u955C"],printsun:["Sunrise print","\u65E5\u51FA\u6302\u753B"],printpet:["Bear print","\u5C0F\u718A\u6302\u753B"],shelf:["Shelf","\u7F6E\u7269\u67B6"],books:["Books","\u4E66"],mug:["Mug","\u9A6C\u514B\u676F"],records:["Record player","\u5531\u7247\u673A"],petbed:["Pet bed","\u5BA0\u7269\u7A9D"],bowls:["Food and water","\u98DF\u76C6\u6C34\u7897"],cattree:["Cat tree","\u732B\u722C\u67B6"],ball:["Ball of wool","\u6BDB\u7EBF\u7403"]},Mh=0,bh=i=>{Mh=i?1:0},vs=()=>Mh===1,de=(i,e)=>(ad[i]?ad[i][Mh]:i).replace("{n}",e??"");function ld(i,e=5){let t=e,n=()=>(t=t*16807%2147483647)/2147483647,s=()=>(n()+n()+n()-1.5)*1.15,r=[];for(let p=0;p<6;p++)r.push({len:.76+.08*s(),f:23.4,vol:.8,air:1,bright:1,gap:.07},{len:.7+.08*s(),f:21.8,vol:1,air:.55,bright:.72,gap:.13+.05*n()});let o=Math.round(r.reduce((p,d)=>p+d.len+d.gap,0)*i),a=new Float32Array(o),h=[[62,.55,.05],[118,1,.046],[187,.95,.038],[262,.62,.032],[371,.34,.024],[540,.15,.016]],c=(p,d)=>{a[(p%o+o)%o]+=d},u=0;for(let p of r){let d=u+p.len,g=R=>{let w=(R-u)/p.len;return w<=0||w>=1?0:Math.pow(Math.sin(Math.PI*Math.pow(w,.8)),.55)},_=u+.01,m=0;for(;_<d;){m=.86*m+.14*s();let R=g(_)*p.vol*(1+.16*s()),w=p.f*(1+.05*Math.sin((_-u)/p.len*Math.PI)+.1*m),I=Math.round(_*i),S=Math.round(.17*i),y=.006*i;for(let D=0;D<h.length;D++){let[O,W,q]=h[D],E=2*Math.PI*O*(1+.02*s())/i,C=(D>2?p.bright:1)*W*R*(1+.2*s()),F=n()*.9;for(let N=0;N<S;N++){let H=N<y?.5-.5*Math.cos(Math.PI*N/y):1;c(I+N,C*H*Math.exp(-N/(q*i))*Math.sin(E*N+F))}}_+=1/w*(1+.035*s())}let l=0,T=0,b=0,M=1-Math.exp(-2*Math.PI*900/i),P=1-Math.exp(-2*Math.PI*220/i);for(let R=Math.round(u*i),w=Math.round(d*i);R<w;R++){let I=n()*2-1;l+=M*(I-l),b+=M*(l-b),T+=P*(b-T),c(R,(b-T)*.85*p.air*g(R/i))}u=d+p.gap}let f=0;for(let p of a)f=Math.max(f,Math.abs(p));for(let p=0;p<o;p++)a[p]*=.9/f;return a}function cd(){let i=null,e,t=!1,n,s=2,r=0,o,a=()=>{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=0,e.connect(i.destination);let d=i.sampleRate*2;o=i.createBuffer(1,d,i.sampleRate);let g=o.getChannelData(0),_=0;for(let w=0;w<d;w++)_=_*.97+(Math.random()*2-1)*.03,g[w]=_*6;let m=16e3,l=ld(m),T=i.createBuffer(1,l.length,m);T.getChannelData(0).set(l);let b=i.createBufferSource();b.buffer=T,b.loop=!0,n=i.createGain(),n.gain.value=0,b.connect(n).connect(e),b.start();let M=i.createBufferSource(),P=i.createBiquadFilter(),R=i.createGain();M.buffer=o,M.loop=!0,P.type="lowpass",P.frequency.value=420,R.gain.value=.03,M.connect(P).connect(R).connect(e),M.start()},h=(d,g,_,m,l,T="sine",b=0)=>{let M=i.currentTime+b,P=i.createOscillator(),R=i.createGain();return P.type=T,P.frequency.setValueAtTime(d,M),P.frequency.linearRampToValueAtTime(g,M+m*.35),P.frequency.linearRampToValueAtTime(_,M+m),R.gain.setValueAtTime(0,M),R.gain.linearRampToValueAtTime(l,M+m*.2),R.gain.linearRampToValueAtTime(0,M+m),T==="sine"&&P.connect(R),P.start(M),P.stop(M+m+.05),[P,R,M]},c=(d,g)=>{let _=i.createBiquadFilter();return _.type="bandpass",_.frequency.value=d,_.Q.value=g,_},u=(d,g=180,_=.08)=>{let m=i.currentTime,l=i.createBufferSource(),T=i.createBiquadFilter(),b=i.createGain();l.buffer=o,T.type="lowpass",T.frequency.value=g,b.gain.setValueAtTime(d,m),b.gain.exponentialRampToValueAtTime(1e-4,m+_),l.connect(T).connect(b).connect(e),l.start(m,Math.random()*1.5,_+.02)},f=()=>{let[d,g,_]=h(430,640,390,.42,.16,"sawtooth"),m=c(700,4),l=c(2500,6),T=i.createGain();m.frequency.linearRampToValueAtTime(1300,_+.19),m.frequency.linearRampToValueAtTime(800,_+.42),T.gain.value=.35,d.connect(m).connect(g),d.connect(l).connect(T).connect(g),g.connect(e)},p=()=>{let[d,g]=h(290,340,170,.15,.3,"sawtooth"),_=c(620,2.2),m=c(1250,4),l=i.createGain();l.gain.value=.5,d.connect(_).connect(g),d.connect(m).connect(l).connect(g),g.connect(e),u(.35,900,.09)};return{get on(){return t},toggle(){return i||a(),t=!t,i.resume(),e.gain.linearRampToValueAtTime(t?.28:0,i.currentTime+.25),t},pause(d){i&&(d?i.suspend():t&&i.resume())},play(d,g){t&&(d==="voice"&&(g?p():f()),d==="land"&&u(.5,150,.12),d==="jump"&&u(.16,300,.09),d==="tap"&&u(.2,500,.06))},run(d,g){if(!t)return;n.gain.setTargetAtTime(g.dog?0:g.purr*1.2,i.currentTime,.8);let _=Math.floor(g.phase*4);if(_!==r&&(r=_,g.walk>.6&&u(.05,g.dog?420:220,.05)),s-=d,s<=0)if(g.night<.4){let m=2300+Math.random()*1500,l=2+Math.floor(Math.random()*4);for(let T=0;T<l;T++){let[,b]=h(m*1.05,m,m*.82,.07,.012,"sine",T*.12);b.connect(e)}s=2+Math.random()*7}else{for(let m=0;m<3;m++){let[,l]=h(4300,4300,4300,.03,.006,"sine",m*.055);l.connect(e)}s=.7+Math.random()*.9}}}}var qe=i=>document.querySelector(i),xo=i=>[...document.querySelectorAll(i)],gn=new URLSearchParams(location.search),Vn=(i,e,t)=>Math.min(t,Math.max(e,i)),hd=window.STAMP?"?v="+window.STAMP:"",lo=matchMedia("(prefers-reduced-motion: reduce)").matches,bs=gn.has("film"),_o=gn.get("tier")?gn.get("tier")==="s":Math.min(screen.width,screen.height)<820||(navigator.deviceMemory||8)<=4,Oi=Math.PI/180,Ts={get(i){try{return localStorage.getItem("homebody."+i)}catch{return null}},set(i,e){try{localStorage.setItem("homebody."+i,e)}catch{}}};bh(gn.get("lang")?gn.get("lang")==="zh":Ts.get("lang")?Ts.get("lang")==="zh":/^zh/i.test(navigator.language));var m_={undo:'<path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12"transform="translate(0 -4)"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01" stroke-width="3"/>',photo:'<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.4"/>',share:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1"/>',on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'},ud=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${m_[i]}</svg>`,fd={square:'<path d="M26 4 6 12v18l20 8 20-8V12zM6 12l20 7 20-7M26 19v19"/>',long:'<path d="M20 5 4 11v17l28 9 16-6V14zM4 11l28 9 16-6M32 20v17"/>',attic:'<path d="M20 4 6 19v13l20 6 20-7V11zM6 19l20 7V12M20 4l6 8 20-1M26 26v12"/>'},se,mn="room",xt=null,Sh="rest",xn=!1,Ne,nt,bt=null,dd="",co=[];var As=cd(),ho=i=>de(i),vi=()=>se.name||de(se.pet.kind==="cat"?"cat":"pet"),pd,zi=(i,e=2600)=>{let t=qe("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(pd),pd=setTimeout(()=>t.classList.remove("on"),e)},Bl=()=>{xn||Ts.set("room",vr(se))};function Sr(){co.push(vr(se)),co.length>60&&co.shift()}function Rs(i="room"){Bl(),i!=="pet"&&nt.replan(se,se.pet.kind),Ne.sync(se).then(()=>Ne.touch()),i!=="room"&&Eh(),Ph(),nt.pet.out&&zi(de("stuck",vi()))}function ki(i,e){Sr(),i(),Rs(e)}function Cs(i,e){e||Sr(),se=i,xt=null,Ne.select(null),kn=se.hour,qe("#hour").value=se.hour*100,nt.replan(se,se.pet.kind),Rs("all"),wr(),ft()}var Ph=()=>{qe("#roomname").textContent=de("roomof",vi()),document.title=de("roomof",vi())+" \xB7 Homebody"},md=0;async function Eh(){let i=se.pet.kind;if(dd!==i){dd=i;let e=++md,t=await ed(i,"./assets/pets/",{px:900,hairs:_o?42e3:1e5,shells:_o?6:12,v:window.STAMP});if(e!==md)return;t.kind=i,bt&&Ne.scene.remove(bt.group),bt=t,Ne.lit(t.group),t.group.traverse(n=>{n.isMesh&&(n.frustumCulled=!1)}),t.full={h:t.hair.geometry.instanceCount,f:t.fur.geometry.instanceCount},t.group.scale.setScalar(t.scale),Ne.scene.add(t.group),Mr()}bt&&bt.dress(se.pet)}var en=()=>innerWidth>=900||innerWidth>=640&&innerHeight<=520,Ss=()=>!document.body.classList.contains("watch")&&!xn,Mt={t:[0,.9,0],a:44,e:24,d:11},at={...Mt,t:[0,.9,0]},Wt="room",ws=0,ti=0,Dl=1,Nt=null,Ol=()=>{let i=yt[se.shape],e=Math.hypot(i.W,i.D)/2+.12,t=bd(),n=t.w/t.h,s=Math.tan(Ne.cam.fov*Oi/2);return Math.max(e*(Nt?1.04:.985)/(s*n),(e*.5+1.52)/s)*.97+e*.2},bd=()=>{if(Nt)return Nt.pet?{x:0,y:40,w:Nt.w,h:Nt.h-250}:{x:0,y:Nt.h*.1,w:Nt.w,h:Nt.h*.84};let i=innerWidth,e=innerHeight,t=Ss()?qe("#panel").offsetHeight:xn?90:70,n=bs&&window.FRAME?FRAME.top:Wt==="pet"?56:92,s=en()&&Ss()?qe("#panel").offsetWidth:0,r=e<=520;return en()&&!(bs&&window.FRAME)?{x:s,y:r?44:70,w:i-s,h:e-(r?96:130)}:{x:0,y:n,w:i,h:e-n-t-(Ss()?46:0)}};function Lh(i,e){Wt="pet";let t=nt.pet,n=Ni[se.pet.kind].scale,s=Vn(((t.ry/Oi+22+225)%360+360)%360-180,2,88),r=new os,o=[...Ne.things.values()].map(c=>c.mesh),a=yt[se.shape],h=null;for(let c of[11,20,32,46])for(let u of[s,s-16,s+16,s-34,s+34,s-54,s+54,s-80,s+80])if(u>=-4&&u<=94){let f=u*Oi,p=c*Oi,d=[Math.sin(f)*Math.cos(p),Math.sin(p),Math.cos(f)*Math.cos(p)],g=0;for(let[m,l]of[[0,.3],[0,.16],[.12,.05],[-.12,.05],[.16,.2],[-.16,.2]]){let T=An(t.x+Math.cos(f)*m*n,t.y+l*n,t.z-Math.sin(f)*m*n);r.set(T,An(t.x+d[0]*i,t.y+.17*n+d[1]*i,t.z+d[2]*i).sub(T).normalize()),r.near=.05,r.far=i,r.intersectObjects(o,!1).length&&(g+=l>.25?3:1)}let _=g*40+Math.abs(u-s)*.5+(c-11)*.7;(!h||_<h.c)&&(h={c:_,a:u,e:c})}if(at.d=i,at.a=h?.a??44,at.e=h?.e??20,!e){for(;at.a-Mt.a>180;)at.a-=360;for(;at.a-Mt.a<-180;)at.a+=360}}function wr(){Wt="room",at={t:[0,yt[se.shape].H*.36,0],a:44,e:25,d:Ol()}}function Mr(){ws=innerWidth,ti=innerHeight,Dl=gn.has("pr")?+gn.get("pr"):Math.min(devicePixelRatio||1,_o?1.75:2)*Nl,Ne.r.setPixelRatio(Dl),Ne.r.setSize(ws,ti,!1),Ne.cam.aspect=ws/ti,bt?.setPx(ti*Dl)}var Nl=1;function uo(i,e){let t=e?1:1-Math.exp(-i*(lo?20:4.5*yr));if(yr<1&&(yr=Math.min(1,yr+i*.16)),document.body.classList.toggle("close",Wt==="pet"&&!xn),Wt==="pet"&&nt&&!nt.pet.out){let u=nt.pet,f=Ni[se.pet.kind].scale;at.t=[u.x,u.y+.17*f,u.z]}for(let u=0;u<3;u++)Mt.t[u]+=(at.t[u]-Mt.t[u])*t;for(let u of["a","e","d"])Mt[u]+=(at[u]-Mt[u])*t;let n=Ne.cam,s=Mt.a*Oi,r=Mt.e*Oi;n.position.set(Mt.t[0]+Math.sin(s)*Math.cos(r)*Mt.d,Math.max(.12,Mt.t[1]+Math.sin(r)*Mt.d),Mt.t[2]+Math.cos(s)*Math.cos(r)*Mt.d),n.lookAt(...Mt.t);let o=Nt?Nt.w:ws,a=Nt?Nt.h:ti,h=bd(),c=h.h/a;fo+=(o/2-(h.x+h.w/2)-fo)*(e||Nt?1:t),po+=(a/2-(h.y+h.h/2)-po)*(e||Nt?1:t),Es+=(c-Es)*(e||Nt?1:t),n.zoom=Es,n.setViewOffset(o,a,fo,po,o,a),n.updateProjectionMatrix()}var fo=0,po=0,Es=1,yr=1,_n=qe("#cv"),_i=new Map,Bi=0,mo=0,Sd=0,Ft=null,Fl,wd=(i,e)=>[i/ws*2-1,1-e/ti*2],Th=()=>Ne.cam.position.toArray(),Gn=i=>se.items.find(e=>e.id===i),An=(i,e,t)=>new z(i,e,t);function g_(i){if(!bt||nt.pet.out)return null;let e=nt.pet,t=Ni[se.pet.kind].scale,n=[Math.sin(e.ry),Math.cos(e.ry)],s=e.b==="curl"?.07:e.b==="sit"?.19:.17,r=Ne.cam.position.distanceTo(An(e.x,e.y,e.z))*2*Math.tan(Ne.cam.fov*Oi/2)/Es/ti,o=Math.max((Wt==="pet"?.13:.17)*t,24*r),a=null;for(let h of[-.05,.08]){let c=i.intersectSphere(new Dn(An(e.x+n[0]*h*t,e.y+s*t,e.z+n[1]*h*t),o),An());if(c){let u=c.distanceTo(Ne.cam.position);a=a===null?u:Math.min(a,u)}}return a}function Dh(i,e){let t=Ne.pick(...wd(i,e)),n=g_(t.ray);return n!==null&&(t.distance===void 0||n<t.distance+.15)?{pet:!0,ray:t.ray}:t}var ao=(i,e,t)=>{let n=An();return i.intersectPlane(new bn(An(...e),-t),n)?n:null};function x_(i,e,t,n){let s=ke[i.k],r=yt[se.shape],o=Ne.pick(...wd(e+(n?.[0]||0),t+(n?.[1]||0)),()=>!1).ray,a={...i};if(s.kind==="wall"){let c=null;for(let[u,f,p,d]of[["back",[0,0,1],-r.D/2,g=>[g.x,r.W/2]],["left",[1,0,0],-r.W/2,g=>[g.z,r.D/2]],["right",[1,0,0],r.W/2,g=>[g.z,r.D/2]],["front",[0,0,1],r.D/2,g=>[g.x,r.W/2]]]){let g=Ne.cam.position;if(u==="back"?g.z<p:u==="left"?g.x<p:u==="right"?g.x>p:g.z>p)continue;let m=ao(o,f,p);if(!m)continue;let[l,T]=d(m),b=Math.max(0,Math.abs(l)-T)+Math.max(0,-m.y,m.y-r.H);(!c||b<c.over)&&(c={over:b,w:u,p:m})}return c&&(a.wall=c.w,a.x=c.p.x,a.z=c.p.z,a.y=s.at===0?0:c.p.y+(s.at-1.5>.3,0)),a}if(s.kind==="ceiling"){let c=ao(o,[0,1,0],r.H);return c&&(a.x=c.x,a.z=c.z),a}if(s.kind==="top"){let c=[...new Set(se.items.flatMap(u=>(ke[u.k].tops||[]).map(f=>+((u.y||0)+f[4]).toFixed(3))))].sort((u,f)=>f-u);for(let u of c){let f=ao(o,[0,1,0],u);if(f){let p=uh(se,f.x,f.z,s);if(p&&Math.abs(p.y-u)<.002)return a.x=f.x,a.z=f.z,a.on=p.id,a}}delete a.on}let h=ao(o,[0,1,0],0);return h&&(a.x=Vn(h.x,-4,4),a.z=Vn(h.z,-4,4)),a}var __=i=>{let e=An(i.x,ke[i.k].kind==="wall"?i.y:i.y||0,i.z).project(Ne.cam);return[(e.x+1)/2*ws,(1-e.y)/2*ti]};function Ed(i,e,t){let n=__(i);Ft={id:i.id,from:{...i},snap:vr(se),off:[n[0]-e,n[1]-t],good:{...i},did:!1},_n.style.cursor="grabbing"}function v_(i,e){let t=Gn(Ft.id);if(!t)return;let n=ms(se,x_(t,i,e,Ft.off)),s={...t},r=gr(se,n).length>0;if(n.x===t.x&&n.z===t.z&&n.y===t.y&&n.on===t.on&&n.wall===t.wall)return;Ft.did=!0,xr(se,s,n),Object.assign(t,n),n.on||delete t.on,n.wall||delete t.wall;let o=Ne.things.get(t.id);o&&(o.o.uBad.value=r?1:0),r||(Ft.good={...t}),Ne.sync(se)}function y_(){let i=Ft;Ft=null,_n.style.cursor="";let e=Gn(i.id);if(!e||!i.did)return;let t=Ne.things.get(e.id);if(t&&(t.o.uBad.value=0),gr(se,e).length){let n={...e},s=jn(se,e)||i.good;xr(se,n,s),Object.assign(e,s),s.on||delete e.on,s.wall||delete e.wall}co.push(i.snap),Rs(),As.play("land"),ft()}_n.addEventListener("pointerdown",i=>{if(!Ne)return;if(_n.setPointerCapture(i.pointerId),_i.set(i.pointerId,[i.clientX,i.clientY]),mo=0,_i.size>1){Bi=99,clearTimeout(Fl),Ft&&!Ft.did&&(Ft=null);return}if(Bi=0,yr=1,Sd=performance.now(),xn)return;let e=Dh(i.clientX,i.clientY);if(i.pointerType!=="mouse"&&e.id!==xt&&xt&&Ne.things.get(xt)){let t=Ne.things.get(xt).mesh;t.geometry.boundingBox||t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.getCenter(An()).applyMatrix4(t.matrixWorld).project(Ne.cam);if(Math.hypot((n.x+1)/2*ws-i.clientX,(1-n.y)/2*ti-i.clientY)<34){Ft={wait:xt,x:i.clientX,y:i.clientY};return}}if(e.id&&!e.pet)if(e.id===xt||i.pointerType==="mouse"){let t=i.clientX,n=i.clientY;Ft={wait:e.id,x:t,y:n}}else{let t=e.id;Fl=setTimeout(()=>{if(Bi<8&&_i.size===1){zn(t);let n=[..._i.values()][0];Ed(Gn(t),...n),navigator.vibrate?.(12)}},340)}});_n.addEventListener("pointermove",i=>{let e=_i.get(i.pointerId);if(!e){if(i.pointerType==="mouse"&&Ne&&!xn){let s=Dh(i.clientX,i.clientY);_n.style.cursor=s.pet||s.id?"pointer":"grab"}return}let t=i.clientX-e[0],n=i.clientY-e[1];if(e[0]=i.clientX,e[1]=i.clientY,Bi+=Math.abs(t)+Math.abs(n),Bi>8&&clearTimeout(Fl),_i.size===1)if(Ft){if(Ft.wait){if(Bi<=7)return;let s=Ft;zn(s.wait),Ed(Gn(s.wait),s.x,s.y)}v_(...e)}else Bi>7&&(at.a-=t*.34,at.e=Vn(at.e+n*.24,5,72));else{let[s,r]=[..._i.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);mo&&Uh(mo/o),mo=o}});var Uh=i=>{at.d=Vn(at.d*i,Wt==="pet"?1.1:2.2,Ol()*1.35)},Td=i=>{if(clearTimeout(Fl),!_i.delete(i.pointerId))return;mo=0;let e=Ft;Ft&&!Ft.wait?y_():Ft=null,!_i.size&&Bi<8&&i.type==="pointerup"&&!(e&&!e.wait)&&performance.now()-Sd<600&&M_(i.clientX,i.clientY)};_n.addEventListener("pointerup",Td);_n.addEventListener("pointercancel",Td);_n.addEventListener("wheel",i=>{i.preventDefault(),Uh(Math.exp(i.deltaY*.0011))},{passive:!1});function M_(i,e){let t=Dh(i,e);if(t.pet){Nh();return}let n=t.id&&Gn(t.id);if(n&&ke[n.k].toy){nt.throwBall(n.id);return}if(n&&Ss()&&ke[n.k].kind!=="rug"){zn(n.id);return}if(xt&&Ss()){zn(null);return}if(n&&Ss()&&t.id){zn(n.id);return}let s=t.point||ao(t.ray,[0,1,0],0);s&&!nt.send(s.x,s.y,s.z,n&&ke[n.k].kind!=="rug"?n.id:null)&&n&&zi(de("cannot",vi()))}var Nh=()=>nt.stroke(Th());function zn(i){xt=i,Ne.select(i?new Set([i]):null),i&&(mn="things",Wt==="pet"&&wr()),ft()}_n.addEventListener("keydown",i=>{let e=i.key,t=xt&&Gn(xt),n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];t&&!xn?n?(i.preventDefault(),ki(()=>{let s={...t},r=ms(se,ke[t.k].kind==="wall"?{...t,x:t.x+n[0]*.1,z:t.wall==="back"?t.z:t.z+n[0]*.1,y:t.y-n[1]*.1}:{...t,x:t.x+n[0]*.1,z:t.z+n[1]*.1});gr(se,r).length||(xr(se,s,r),Object.assign(t,r))})):e==="r"?Ad():e==="Delete"||e==="Backspace"?Rd():e==="Escape"&&zn(null):n?(i.preventDefault(),at.a+=n[0]*10,at.e=Vn(at.e-n[1]*6,5,72)):e==="+"||e==="-"?Uh(e==="+"?.9:1.1):e==="Enter"&&Nh()});function Ad(){let i=Gn(xt);if(!i||ke[i.k].kind==="wall")return;Sr();let e={...i},t=ke[i.k].kind==="top"?30:45;for(let s=1;s<=8;s++){let r=ms(se,{...e,r:(e.r+t*s)%360});if(!gr(se,r).length){xr(se,e,r),Object.assign(i,r),Rs();return}}let n=jn(se,{...e,r:(e.r+90)%360});n?(xr(se,e,n),Object.assign(i,n),Rs()):zi(de("full"))}function Rd(){let i=Gn(xt);i&&(ki(()=>{let e=se.items.filter(t=>t.on===i.id);se.items=se.items.filter(t=>t.id!==i.id);for(let t of e){delete t.on;let n=jn(se,t);n?(Object.assign(t,n),n.on||delete t.on):se.items=se.items.filter(s=>s!==t)}}),zn(null))}function b_(i){let e=ke[i],t=Math.max(0,...se.items.map(r=>r.id))+1,n={k:i,id:t,x:e.kind==="top"?0:.2,z:.3,r:0,a:e.A,b:e.B||"#888888",y:e.at};e.kind==="wall"&&(n.wall="back");let s=se.items.length<60?jn(se,n):null;if(!s){zi(de("full"));return}ki(()=>se.items.push(s)),zn(t)}var Ke=(i,e,t="",n={})=>{let s=document.createElement(i);e&&(s.className=e),s.innerHTML=t;for(let r in n)r.startsWith("on")?s.addEventListener(r.slice(2),n[r]):s.setAttribute(r,n[r]);return s},Tt=(i,...e)=>{let t=Ke("section","g");return i&&t.append(Ke("h2","",i)),t.append(...e),t},ni=i=>{let e=Ke("div","strip");return e.append(...i),e},Hn=i=>({"aria-pressed":!!i}),gd=(i,e)=>ni(rd.map(([t,n,s])=>Ke("button","paint",`<i style="--c:${n}"></i><span>${vs()?s:t}</span>`,{...Hn(i===n),onclick:()=>e(n)}))),br=(i,e,t,n)=>ni(i.map((s,r)=>Ke("button","dot",`<i style="--c:${s}"></i>`,{...Hn(e===s),"aria-label":(n||de("colour"))+" "+(r+1),onclick:()=>t(s)}))),Ah=["bed","sofa","armchair","pouf","chair","desk","coffee","bedside","sideboard","bookcase","wardrobe","ruground","rugrect","floorlamp","tablelamp","lantern","stringlights","candle","monstera","plant","flowers","mirror","printsun","printpet","shelf","books","mug","records","petbed","bowls","cattree","ball",..._r.flatMap(i=>xi[i].map((e,t)=>i+t))],oo=8,Rh=i=>{let e=Ah.indexOf(i),t=Math.ceil(Ah.length/oo);return`<i style="--n:${oo*100}% ${t*100}%;background-position:${e%oo/(oo-1)*100}% ${Math.floor(e/oo)/(t-1)*100}%"></i>`},S_=i=>{let e="var(--a)",t="var(--b)";return[`background:${e}`,`background:repeating-linear-gradient(90deg,${e} 0 7px,${t} 7px 14px)`,`background:radial-gradient(circle,${t} 0 3px,transparent 3.5px) 0 0/14px 14px,radial-gradient(circle,${t} 0 3px,transparent 3.5px) 7px 7px/14px 14px,${e}`,`background:linear-gradient(${e} 0 52%,${t} 52%)`,`background:repeating-linear-gradient(90deg,color-mix(in srgb,${t} 50%,transparent) 0 7px,transparent 7px 14px),repeating-linear-gradient(color-mix(in srgb,${t} 50%,transparent) 0 7px,transparent 7px 14px),${e}`][i]},w_=i=>["background:repeating-linear-gradient(90deg,transparent 0 12px,rgb(0 0 0/.25) 12px 13px),var(--a)","background:repeating-linear-gradient(45deg,transparent 0 8px,rgb(0 0 0/.22) 8px 9px),repeating-linear-gradient(-45deg,transparent 0 8px,rgb(0 0 0/.22) 8px 9px),var(--a)","background:conic-gradient(var(--a) 25%,#ece6d8 0 50%,var(--a) 0 75%,#ece6d8 0) 0 0/20px 20px","background:var(--a)","background:linear-gradient(90deg,transparent 48%,#26301f 48% 52%,transparent 52%),repeating-linear-gradient(transparent 0 2px,rgb(0 0 0/.12) 2px 3px),var(--a)"][i],xd=(i,e,t,n,s)=>ni(Array.from({length:i},(r,o)=>Ke("button","opt",`<i class="pat" style="${n(o)}"></i>${de(e+o)}`,{...Hn(t===o),onclick:()=>s(o)}))),Pl=(i,e,t,n,s)=>{let r=Ke("label","sl",`<span>${i}</span>`),o=Ke("input","","",{type:"range",min:0,max:100,value:(e-t)/(n-t)*100}),a=null;return o.addEventListener("input",()=>{a===null&&(a=1,Sr()),s(t+(n-t)*o.value/100),Rs("pet")}),o.addEventListener("change",()=>{a=null}),r.append(o),r};function E_(){let i=[],e=(r,o)=>ki(()=>{se[r]=o}),t=se.paper>0;i.push(Tt(de("starter"),ni([...Cl.map(r=>Ke("button","opt",`<svg viewBox="0 0 52 42">${fd[r.shape]}</svg>${de("roomof",r.name)}`,{onclick:()=>{let o=se.pet,a=se.name,h=Il(r);Cs({...h,pet:Is?o:h.pet,name:Is?a:h.name})}})),Ke("button","opt",`<svg viewBox="0 0 52 42"><path d="M26 10v22M15 21h22"/></svg>${de("bare")}`,{onclick:()=>{Cs({...se,items:[]})}})]))),i.push(Tt(de("shape"),ni(Object.keys(yt).map(r=>Ke("button","opt",`<svg viewBox="0 0 52 42">${fd[r]}</svg>${de(r)}`,{...Hn(se.shape===r),onclick:()=>{if(r===se.shape)return;Sr(),se.shape=r;let o=Vf(se);xt=null,r==="attic"&&(se.curtain=0),nt.replan(se),Rs(),wr(),o.length&&zi(de("lost",o.map(a=>ho(a.k)).join(vs()?"\u3001":", "))),ft()}}))))),i.push(Tt(de("walls"),gd(se.wall,r=>{e("wall",r),ft()})));let n=Tt(de("paper"),xd(5,"p",se.paper,S_,r=>{e("paper",r),ft()}));n.style.cssText=`--a:${se.wall};--b:${se.wall2}`,i.push(n),t&&i.push(Tt(de("second"),gd(se.wall2,r=>{e("wall2",r),ft()})));let s=Tt(de("floor"),xd(5,"f",se.floor,w_,r=>{ki(()=>{se.floor=r,ro[r].includes(se.floorc)||(se.floorc=ro[r][1])}),ft()}));return s.style.cssText=`--a:${se.floorc}`,i.push(s,Tt(de("floorc"),br(ro[se.floor],se.floorc,r=>{e("floorc",r),ft()},de("floorc")))),se.shape!=="attic"&&i.push(Tt(de("curtains"),ni([Ke("button","opt",de("none"),{...Hn(!se.curtain),style:"justify-content:center;min-width:64px",onclick:()=>{e("curtain",0),ft()}}),...br(Al.slice(0,12),se.curtain,r=>{e("curtain",r),ft()},de("curtains")).children]))),i.push(Tt(de("about"),Ke("p","small",de("concept")))),i}var T_=["rest","work","store","light","green","wall","floor","small","pet"],ys=!1;function A_(){if(xt&&Gn(xt))return R_(Gn(xt));let i=[],e=Ke("div","tags");e.append(...T_.map(n=>Ke("button","",de("c_"+n),{...Hn(Sh===n&&!(ys&&!en())),onclick:()=>{Sh=n,ys=!1,ft()}}))),i.push(e),se.items.length||(ys=!1),!en()&&se.items.length&&e.append(Ke("button","",de("in_room"),{...Hn(ys),onclick:()=>{ys=!0,ft()}}));let t=Ke("div","grid");if(t.append(...Object.keys(ke).filter(n=>ke[n].cat===Sh).map(n=>Ke("button","tile",Rh(n)+ho(n),{"aria-label":de("add")+": "+ho(n),onclick:()=>b_(n)}))),(en()||!ys)&&i.push(Tt("",t)),se.items.length&&(en()||ys)){let n=Ke("div","list");n.append(...se.items.map(s=>Ke("button","",ho(s.k),{onclick:()=>zn(s.id)}))),i.push(Tt(en()?de("in_room"):"",n),Tt("",Ke("button","line",de("empty"),{onclick:()=>{Cs({...se,items:[]}),mn="things",ft()}})))}return i}function R_(i){let e=ke[i.k],t=[],n=Ke("div","edit",`<h2>${ho(i.k)}</h2>`);n.append(Ke("button","solid",de("done"),{onclick:()=>zn(null)})),t.push(n);let s=Ke("div","row");e.kind!=="wall"&&!(e.round&&!["armchair","pouf","monstera","plant","petbed","coffee"].includes(i.k))&&s.append(Ke("button","line",de("turn"),{onclick:()=>{Ad(),ft()}})),(e.rest||e.feed)&&s.append(Ke("button","line",de("send",vi()),{onclick:()=>{nt.send(i.x,(i.y||0)+(e.mount||0),i.z,i.id)||zi(de("cannot",vi()))}})),e.toy&&s.append(Ke("button","line",de("send",vi()),{onclick:()=>nt.throwBall(i.id)})),s.append(Ke("button","line",de("remove"),{onclick:Rd})),t.push(Tt("",s));let r=a=>Rl.includes(a)||a==="#8a4f2d",o=(a,h)=>{let c=r(a)?[...Rl,...Al]:[...Al,...Rl];return[...new Set([a,...c])]};return t.push(Tt(de("colour"),br(o(e.A),i.a,a=>{ki(()=>{i.a=a}),ft()}))),e.B&&t.push(Tt(de("colour2"),br(o(e.B),i.b,a=>{ki(()=>{i.b=a}),ft()},de("colour2")))),t.push(Ke("p","small",de("movehint"))),t}var _d=["#f4efe6","#ecdcc0","#dcb37c","#c98a3c","#a8622c","#7a5c44","#4f3022","#26221f","#8d8274","#a7a39b","#71767e"],C_=["#c79a30","#c96f2a","#a9b04a","#6f9440","#5f93c4","#7a5526","#3b2012"],Is=!1,Fi=i=>{Is=!0,ki(i,"pet")};function I_(){let i=se.pet,e=[],t=Ke("input","field","",{maxlength:18,value:se.name,"aria-label":de("name"),autocomplete:"off",spellcheck:"false"}),n=!0;t.addEventListener("input",()=>{n&&(Sr(),n=!1),Is=!0,se.name=t.value,Bl(),Ph()}),e.push(Tt(en()?de("kind"):de("type"),ni(_r.map(r=>Ke("button","tile",Rh(r+"0")+de(r),{...Hn(i.kind===r),onclick:()=>{r!==i.kind&&(Fi(()=>{se.pet={...xi[r][0][2]}}),nt.replan(se,r),nt.step(.01),ft())}}))))),e.push(Tt(de("coats"),ni(xi[i.kind].map(([r,o,a],h)=>Ke("button","tile",Rh(i.kind+h)+(vs()?o:r),{style:"width:96px",onclick:()=>{Fi(()=>{se.pet={...a}}),ft()}}))))),e.push(Tt(de("name"),t));let s=(r,o)=>Tt(de(r==="wh"?"white":r),br([...new Set([i[r],...o])].sort((a,h)=>o.indexOf(a)-o.indexOf(h)),i[r],a=>{Fi(()=>{i[r]=a}),ft()},de(r)));return e.push(Ke("div","edit",`<h2>${de("own")}</h2>`),s("base",_d)),e.push(Tt(de("pattern"),ni([0,1,2,3,4,5].map(r=>Ke("button","opt",de("n"+r),{...Hn(i.pattern===r),style:"justify-content:center;min-width:70px",onclick:()=>{Fi(()=>{i.pattern=r,i.mark===i.base&&(i.mark="#26221f")}),ft()}})).concat(i.pattern||i.wh?Ke("button","opt",de("shuffle"),{style:"justify-content:center;text-decoration:underline",onclick:()=>Fi(()=>{i.seed=1+Math.floor(Math.random()*400)})}):[])))),i.pattern&&e.push(s("mark",_d)),e.push(Tt(de("build"),Pl(de("white"),i.wh,0,1,r=>{Is=!0,i.wh=Math.round(r*100)/100}),Pl(de("pale"),i.under,0,1,r=>{i.under=r}),Pl(de("fur"),i.fur,.7,2,r=>{i.fur=r}),Pl(de("chub"),i.chub,0,1.3,r=>{i.chub=r}))),e.push(Tt(de("eyes"),br(C_,i.eye,r=>{Fi(()=>{i.eye=r}),ft()},de("eyes")),ni([Ke("button","opt",de("odd"),{...Hn(i.eye2),style:"justify-content:center",onclick:()=>{Fi(()=>{i.eye2=i.eye2?null:i.eye==="#5f93c4"?"#c79a30":"#5f93c4"}),ft()}})]))),e}var vd={};function P_(i){let e=i.filter(r=>r.matches(".g")&&r.querySelector("h2")),t=e.map(r=>r.querySelector("h2").textContent),n=Math.max(0,t.indexOf(vd[mn])),s=Ke("div","tags");return s.append(...t.map((r,o)=>Ke("button","",r,{...Hn(o===n),onclick:()=>{vd[mn]=r,ft()}}))),e[n].removeChild(e[n].querySelector("h2")),[s,e[n]]}var yd="";function ft(){let i=qe("#body"),e=yd===mn+(xt||""),t=o=>o.className+(o.previousElementSibling?.textContent||o.parentNode.className),n=new Map(e?xo("#body .strip,#body .tags,#body .grid").map(o=>[t(o),o.scrollLeft]):[]),s=e?i.scrollTop:0;yd=mn+(xt||""),qe("#tabs").replaceChildren(...["room","things","pet"].map(o=>Ke("button","",de(o),{role:"tab","aria-selected":mn===o,onclick:()=>{mn=o,xt&&(xt=null,Ne.select(null)),o==="pet"?(Lh((en()?2.5:2.3)*Ni[se.pet.kind].scale**.6),Nh()):Wt==="pet"&&wr(),ft()}})));let r=mn==="room"?E_():mn==="things"?A_():I_();i.replaceChildren(...en()||mn==="things"?r:P_(r)),i.scrollTop=s,xo("#body .strip,#body .tags,#body .grid").forEach(o=>{o.scrollLeft=n.get(t(o))||0;let a=o.querySelector("[aria-pressed=true]");if(a){let h=a.getBoundingClientRect(),c=o.getBoundingClientRect();(h.right>c.right-20||h.left<c.left)&&(o.scrollLeft+=h.left-c.left-(c.width-h.width)/2)}})}function vo(){document.documentElement.lang=vs()?"zh-CN":"en",qe("#lang").textContent=de("lang");for(let e of["undo","dice","photo","share"])qe("#"+e).innerHTML=ud(e),qe("#"+e).title=de(e),qe("#"+e).setAttribute("aria-label",de(e));let i=qe("#sound");i.innerHTML=ud(As.on?"on":"off"),i.setAttribute("aria-label",de("sound")),i.setAttribute("aria-pressed",As.on),qe("#hour").setAttribute("aria-label",de("time")),qe("#toggle").textContent=de(document.body.classList.contains("watch")?"show":"hide"),qe("#mine").textContent=de("mine"),qe("#visit p").textContent=de("visiting",vi()),qe("[data-s=room]").textContent=de("wholeroom"),qe("[data-s=pet]").textContent=de("closeup"),qe("#savepic").textContent=de("save"),qe("#sendpic").textContent=de("sendpic"),qe("#closepic").textContent=de("close"),Ph(),xn||ft()}qe("#lang").onclick=()=>{bh(!vs()),Ts.set("lang",vs()?"zh":"en"),vo()};qe("#sound").onclick=()=>{As.toggle(),vo()};qe("#undo").onclick=()=>{let i=co.pop();if(!i)return;let e=so(i);e&&Cs(e,!0)};qe("#dice").onclick=()=>{if(mn==="pet"){Fi(()=>{se.pet=yh()}),nt.replan(se,se.pet.kind),ft();return}let i=od();Is&&(i.pet=se.pet,i.name=se.name),Cs(i)};qe("#toggle").onclick=()=>{document.body.classList.toggle("watch"),xt&&(xt=null,Ne.select(null),ft());let i=Wt;wr(),i==="pet"&&Ss()&&mn==="pet"&&Lh(2.3),vo()};{let i=null,e=qe("#panel");e.addEventListener("touchstart",t=>{let n=t.touches[0];i=en()||t.target.closest("#bar,input")||qe("#body").scrollTop>0?null:[n.clientX,n.clientY]},{passive:!0}),e.addEventListener("touchmove",t=>{if(!i)return;let n=t.touches[0],s=n.clientX-i[0],r=n.clientY-i[1];Math.abs(s)>14&&Math.abs(s)>r?i=null:r>54&&(i=null,qe("#toggle").click())},{passive:!0})}var kn=.4;qe("#hour").oninput=i=>{kn=i.target.value/100,se.hour=kn,Bl()};var L_=()=>location.origin+location.pathname+"#r="+vr(se);qe("#share").onclick=async()=>{let i=L_();try{await navigator.clipboard.writeText(i),zi(de("copied"))}catch{prompt(de("copythis"),i)}};qe("#mine").onclick=()=>{xn=!1,document.body.classList.remove("guest"),qe("#visit").hidden=!0,history.replaceState(null,"",location.pathname+location.search);let i=so(Ts.get("room")||"");Cs(i||Il(Cl[0]),!0),vo()};var Fh=null;function Bh(i){let n={c:{...Mt,t:[...Mt.t]},g:{...at,t:[...at.t]},view:Wt,fx:fo,fy:po,fz:Es,sel:xt,lod:Nl};if(Ne.select(null),Nt={w:1080,h:1440,pet:i==="pet"},nt.look(Th()),Ne.r.setPixelRatio(1),Ne.r.setSize(1080,1440,!1),Ne.cam.aspect=1080/1440,bt?.setPx(1440),i==="pet")Lh(1.75*Ni[se.pet.kind].scale**.8+.1,!0);else{Wt="room";let p=yt[se.shape];at.t=[0,p.H*.36,0],at.a=Vn(((n.view==="room"?n.g.a:44)%360+360)%360,0,360),at.e=n.view==="room"?Vn(n.g.e,14,48):25,at.d=Ol()*.98}uo(1,!0),nt.stroke(Th());for(let p=0;p<24;p++)nt.step(.05);nt.events.length=0;let s=0;do Ch(.02),uo(1,!0),Ne.frame(.1,60);while(Ne.busy&&s++<40);nt.pet.shut=0,Ch(.02),Cd(!0),uo(1,!0),Ne.frame(.3,60);let r=document.createElement("canvas");r.width=1080,r.height=1440;let o=r.getContext("2d");o.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--bg"),o.fillRect(0,0,1080,1440),o.drawImage(Ne.r.domElement,0,0,1080,1440);let a=i==="pet",h=getComputedStyle(document.documentElement).getPropertyValue("--on");a&&(o.fillStyle="#fbfaf3",o.fillRect(0,1250,1080,190),h="#561a24"),o.fillStyle=h,o.textBaseline="alphabetic";let c='Caprasimo,"PingFang SC","Noto Sans SC",serif',u=de("roomof",vi()),f=112;do o.font=`400 ${f}px ${c}`,f-=4;while(o.measureText(u).width>1080-(a?330:130)&&f>40);return o.fillText(u,62,a?1345+f*.32:150),o.font=`400 34px ${c}`,o.textAlign="right",o.fillText("Homebody",1018,a?1357:1382),Nt=null,Mt=n.c,at=n.g,Wt=n.view,fo=n.fx,po=n.fy,Es=n.fz,Mr(),xt&&Ne.select(new Set([xt])),xo(".shots button").forEach(p=>p.setAttribute("aria-pressed",p.dataset.s===i)),new Promise(p=>r.toBlob(d=>{Fh=d;let g=qe("#pic img");g.src&&URL.revokeObjectURL(g.src),g.src=URL.createObjectURL(d),g.alt=u,p()},"image/jpeg",.93))}qe("#photo").onclick=async()=>{await Bh(Wt==="pet"?"pet":"room"),qe("#pic").showModal()};xo(".shots button").forEach(i=>i.onclick=()=>Bh(i.dataset.s));qe("#closepic").onclick=()=>qe("#pic").close();var D_=()=>new File([Fh],"homebody.jpg",{type:"image/jpeg"});qe("#savepic").onclick=()=>{let i=document.createElement("a");i.href=URL.createObjectURL(Fh),i.download="homebody.jpg",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),4e3)};try{qe("#sendpic").hidden=!navigator.canShare?.({files:[new File([""],"a.jpg",{type:"image/jpeg"})]})}catch{qe("#sendpic").hidden=!0}qe("#sendpic").onclick=()=>navigator.share({files:[D_()]}).catch(()=>{});var pn=0,_1=new z;function Ch(i){if(!bt)return;pn+=i;let e=nt.pet;if(bt.group.visible=!e.out,e.out)return;let t=se.pet.kind!=="cat",n={},s=e.look[0],r=e.look[1],o=Math.min(1,e.joy*1.4),a=1-e.walk,h=e.b==="curl";n.neck=[r*.4,s*.42,0],n.head=[r*.6,s*.58,o*(t?13:7)*Math.sin(pn*(t?.9:.8)+.6)],n.spine=[(h?1.3:.8)*Math.sin(pn*(h?1.5:2.2))*a,0,0];let c=t?o*24+(e.walk>.3?7:0)+(e.fast||e.pose==="play"?16:0)+(h?0:2.5):0;for(let d=0;d<6;d++)n["t"+d]=t?[0,c*Math.sin(pn*13-d*.5)*(d<3?1:.5),0]:[0,d<2?0:(o>.3?14:6)*Math.sin(pn*(o>.3?1.5:.9)-d*.7)*a*(h?.12:1),0];let u=Math.max(0,Math.sin(pn*.73)*Math.sin(pn*2.9)-.86)*90;if(n.earL=[0,u,-u*.6],n.earR=[0,-u*.4,u*.3],se.pet.kind==="spaniel"){let d=e.walk*5*Math.sin(e.phase*12.57);n.earL=[d,0,e.walk*4+o*4],n.earR=[d,0,-e.walk*4-o*4]}let f=e.mode==="rest"?1:e.mode==="pose"?e.t:0;if(e.pose==="eat"&&f&&(n.neck=[(38+3*Math.sin(pn*7))*f,0,0],n.head=[(20+5*Math.sin(pn*7+1))*f,0,0]),e.pose==="play"&&f&&(n.root=[0,5*Math.sin(pn*11)*f,0]),e.b==="groom"&&e.mode==="rest"&&(n.head=[7*Math.sin(pn*5.2),2*Math.sin(pn*2.6),0],n.pfL=[9*Math.sin(pn*5.2+1),0,0]),e.pitch&&(n.root=[e.pitch,0,0]),e.walk>0&&e.b==="stand"&&e.t>=1)bt.mix("stand",{walk:e.phase},e.walk,n,e.shut);else{let d=e.t*e.t*(3-2*e.t);bt.mix(e.a,e.b,e.mode==="jump"||e.mode==="land"?e.t:d,n,e.shut)}let p=bt.scale;bt.group.position.set(e.x,e.y,e.z),bt.group.rotation.y=e.ry,Ne.petLight([e.x,e.y+.16*p,e.z]),Ne.S.uPet.value.set(e.x,e.y,e.z,e.ry),Ne.S.uPetR.value.set((e.b==="curl"?.15:.085)*p,(e.b==="curl"?.15:.17)*p);for(let[d,g]of nt.balls){let _=Ne.things.get(d);if(_){if(_.mesh.position.set(g.x,0,g.z),g.vx||g.vz){_.mesh.position.y=0;let m=An(Math.cos(g.ax),0,-Math.sin(g.ax)),l=new qt().setFromAxisAngle(m,Math.hypot(g.vx,g.vz)*i/.055);_.mesh.quaternion.premultiply(l);let T=An(0,.055,0).applyQuaternion(_.mesh.quaternion);_.mesh.position.set(g.x-T.x,.055-T.y,g.z-T.z),_.rolling=!0}else if(_.rolling){let m=An(0,.055,0).applyQuaternion(_.mesh.quaternion);if(_.mesh.position.set(g.x-m.x,.055-m.y,g.z-m.z),_.wasRoll!==d+g.x){_.wasRoll=d+g.x;let l=Gn(d);l&&(l.x=g.x,l.z=g.z,Bl()),Ne.touch()}}}}}function Cd(i){if(!bt)return;let e=(Nt?Nt.h:ti*Dl)*Es/(2*Math.tan(Ne.cam.fov*Oi/2)),t=e/Ne.cam.position.distanceTo(bt.group.position)*.25*bt.scale,n=Vn(t/(_o&&!i?300:360),.16,1);bt.hair.geometry.instanceCount=Math.floor(bt.full.h*n)}var Ms=[[0,"#d9e0b4","#561a24"],[.42,"#cdd8a0","#561a24"],[.6,"#e9bf94","#561a24"],[.74,"#a8636a","#fdf3e2"],[.88,"#47192a","#f6e6cf"],[1,"#36121f","#f6e6cf"]],Md=-1;function U_(i){if(Math.abs(i-Md)<.002)return;Md=i;let e=0;for(;e<Ms.length-2&&Ms[e+1][0]<i;)e++;let t=Vn((i-Ms[e][0])/(Ms[e+1][0]-Ms[e][0]),0,1),n="#"+new Pe(Ms[e][1]).lerp(new Pe(Ms[e+1][1]),t).getHexString(),s=document.documentElement.style;s.setProperty("--bg",n),s.setProperty("--on",i>.7?"#fbeeda":"#561a24"),qe("meta[name=theme-color]").content=n}var Tn=-1,go=0,wh=0,Ll=0;function Ul(i,e=!0){nt.night=Tn>.7?1:0,nt.sun=Ne.S.uSunDir.value.toArray(),Math.abs(kn-Tn)>5e-4&&(Tn=Tn<0||lo?kn:Tn+(kn-Tn)*(1-Math.exp(-i*7)),Math.abs(kn-Tn)<.001&&(Tn=kn),Ne.setHour(Tn),U_(Tn)),nt.step(i),Ch(i),uo(i),Cd();for(let n of nt.events.splice(0))As.play(n,se.pet.kind!=="cat");let t=nt.pet;As.run(i,{purr:t.purr,night:Tn,walk:t.walk,phase:t.phase,dog:se.pet.kind!=="cat"}),e&&Ne.frame(i)}function Ih(i){requestAnimationFrame(Ih);let e=Math.min(.1,(i-go)/1e3);go=i,!(document.hidden||qe("#pic").open)&&(Ul(e),!bs&&!Ne.busy&&(Ll++,wh+=e,Ll>=50&&(wh/Ll>.034&&Nl>.55&&(Nl*=.82,Mr()),Ll=0,wh=0)))}async function N_(){let i=qe("#load"),e=n=>{i.querySelector(".msg").textContent=de(n)},t=n=>{i.querySelector("b").style.transform=`scaleX(${n})`};e("loading");try{let n=document.createElement("canvas").getContext("webgl2");if(!n||gn.has("flat")||!n.getExtension("EXT_color_buffer_float")&&!n.getExtension("EXT_color_buffer_half_float"))throw 0;n.getExtension("WEBGL_lose_context")?.loseContext()}catch{e("no3d"),i.querySelector("i").remove();let n=new Image;n.src="assets/still.jpg",n.alt=de("roomof","Biscuit"),i.append(n,Ke("p","small",de("concept"))),xo("header nav,#toggle,#panel").forEach(s=>s.hidden=!0);return}try{zf(await(await fetch("./assets/items.json"+hd)).json()),t(.15);let n=location.hash.match(/#r=([\w-]+)/),s=n&&so(n[1]),r=so(Ts.get("room")||"");se=s||r||Il(Cl[Vn(+(gn.get("start")||0),0,2)]),Is=!!r,xn=!!s&&vr(s)!==Ts.get("room"),nt=id({room:se,kind:se.pet.kind,seed:gn.has("seed")?+gn.get("seed"):Date.now()&65535,calm:lo}),Ne=await Jf(_n,{small:_o,film:bs,v:hd}),t(.35),kn=gn.has("hour")?+gn.get("hour"):se.hour,qe("#hour").value=kn*100,document.body.classList.toggle("guest",xn),qe("#visit").hidden=!xn,vo();let o=0;if(await Promise.all([Ne.sync(se),Eh(),document.fonts.load("400 40px Caprasimo"),...se.items.map(h=>Ne.model(h.k).then(()=>t(.35+.6*++o/se.items.length)))]),nt.replan(se),wr(),Mt={...at,t:[...at.t]},Mr(),!lo&&!bs&&!nt.pet.out){let h=nt.pet;Mt={t:[h.x,h.y+.2,h.z],a:62,e:12,d:3.4},yr=.1}uo(1,!0),Mt.d+=0,t(1);let a=en();addEventListener("resize",()=>{Mr(),en()!==a&&(a=en(),xn||ft()),Wt==="room"&&(at.d=Ol())}),_n.addEventListener("webglcontextlost",h=>h.preventDefault()),_n.addEventListener("webglcontextrestored",()=>location.reload()),addEventListener("pageshow",h=>{h.persisted&&location.reload()}),document.addEventListener("visibilitychange",()=>{As.pause(document.hidden),go=performance.now(),document.hidden||(Mr(),Ne.touch())}),addEventListener("hashchange",()=>location.reload()),bs?Object.assign(window,{THUMBS:Ah,COATS:xi,CAT:ke,hb:{findSpace:jn,setHour(h){kn=h,Tn=-1},ready:async()=>{for(await Ne.sync(se),await Eh();!bt||bt.kind!==se.pet.kind;)await new Promise(h=>setTimeout(h,20))},world:Ne,life:nt,get room(){return se},get pet(){return bt},petKind:()=>bt?.kind,tick:Ul,replace:Cs,choose:zn,c:Mt,snap:Bh,cam(h){Object.assign(at,h),Mt={...at,t:[...at.t]},Wt=h.view||"free"},settle(h=12){for(let c=0;c<h;c++)Ul(.09,!1);Ne.settleNow(),Ul(.01)},go(){go=performance.now(),requestAnimationFrame(Ih)}}}):(go=performance.now(),requestAnimationFrame(Ih)),bs?i.remove():setTimeout(()=>i.classList.add("off"),250),window.ready=!0,!r&&!s&&setTimeout(()=>zi(de("hint"),5200),lo?800:3200)}catch(n){console.error(n),e("failed");let s=i.querySelector("button");s.hidden=!1,s.textContent=de("retry"),s.onclick=()=>location.reload()}}N_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
