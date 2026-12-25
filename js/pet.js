import * as THREE from 'three';import{KK,strands,hairMaterial}from'./hair.js';
const gun=async u=>{const b=await (await fetch(u)).arrayBuffer(),h=new Uint8Array(b,0,2);if(h[0]!==31||h[1]!==139)return b;return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
const T={i2:Int16Array,i1:Int8Array,f4:Float32Array,u4:Uint32Array,u1:Uint8Array};
const lin=h=>{const c=new THREE.Color(h);return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`};
// a rounder tummy: the body swells, the legs, face and tail hardly do
export const CHUB=`vec3 chub(vec3 p,vec3 n,vec4 m){float k=(1.-smoothstep(0.,.6,m.x))*(1.-smoothstep(0.,.7,m.y))*(1.-smoothstep(.1,.7,m.z));vec3 d=n*uChub*(.022*k*(1.-.45*smoothstep(0.,1.,n.y))+.0035*m.x+.004*smoothstep(.5,1.,m.z)*step(p.z,.17));d.y-=uChub*.006*k*smoothstep(.2,.14,p.y);return d;}`;
const NOISE=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export async function loadPet(kind='cat',base='./',opt={}){
 const meta=await (await fetch(base+kind+'.json'+(opt.v?'?v='+opt.v:''))).json(), buf=await gun(base+kind+'.bin'+(opt.v?'?v='+opt.v:''));
 const part=k=>{const[o,n,t]=meta.parts[k];return new T[t](buf,o,n)};
 const attr=(g)=>{g.setIndex(new THREE.BufferAttribute(part('index'),1));for(const[k,n]of[['position',3],['normal',3],['skinIndex',4],['skinWeight',4],['fur',4],['mask',4]])g.setAttribute(k,new THREE.BufferAttribute(part(k),n));
  skins.push(g);return g};
 const names=Object.keys(meta.poses),nil=[new THREE.BufferAttribute(new Int16Array(meta.n*4),4,true),new THREE.BufferAttribute(new Int8Array(meta.n*4),4,true)],mor={},skins=[];for(const p of names)mor[p]=meta.parts['m_'+p]?[new THREE.BufferAttribute(part('m_'+p),4,true),new THREE.BufferAttribute(part('n_'+p),4,true)]:nil;
 const U=meta.U,H=meta.H;
 const V3=()=>({value:new THREE.Color()}),shared={uA:{value:0},uB:{value:0},uPx:{value:opt.px||1000},uBase:V3(),uMark:V3(),uPale:V3(),uWhite:V3(),uNose:V3(),uSkin:V3(),uSeed:{value:new THREE.Vector3()},uPat:{value:new THREE.Vector2()},uWh:{value:0},uUnder:{value:0},uLen:{value:1},uChub:{value:0}};
 const vert=(sh,shell)=>{Object.assign(sh.uniforms,shared);
  sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
   attribute vec4 fur;attribute vec4 mask;attribute vec3 mA,nA,mB,nB;uniform float uA,uB,uLen,uChub;${CHUB}${shell?'attribute float shell;':''}
   varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;${shell?'varying vec3 vT;varying float vTh;':''}`)
  .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(normal+(nA*uA+nB*uB)*2.);\n#ifdef USE_TANGENT\nvec3 objectTangent=tangent.xyz;\n#endif')
  .replace('#include <begin_vertex>',`float hh=${shell?'shell':'0.'};vec3 nn=normalize(normal+(nA*uA+nB*uB)*2.);vec3 transformed=position+(mA*uA+mB*uB)*${meta.MS}+chub(position,normal,mask);
   float fL=fur.w*mix(uLen,mix(1.,uLen,.22),mask.z);transformed+=(nn*hh*.40+fur.xyz*(hh*.22+hh*hh*.42))*fL;${shell?'vT=normalize(normalMatrix*normalize(nn*.5+fur.xyz));vTh=.5;':''}vRest=position;vMask=mask;vH=hh;vL=fur.w;vRN=normal;`)};
 const M3=p=>`vec3(${p.map(x=>(+x).toFixed(4)).join(',')})`,dog=meta.dog,mo=meta.mouth;
 // the coat: every colour and marking is a setting, so any pet can be made from the same shape
 const pattern=`
 ${NOISE}
 varying vec3 vRest;varying vec4 vMask;varying float vH,vL;varying vec3 vRN;
 uniform vec3 uBase,uMark,uPale,uWhite,uNose,uSkin,uSeed;uniform vec2 uPat;uniform float uWh,uUnder;
 float sg(vec3 p,vec3 a,vec3 b){vec3 d=b-a;return length(p-a-clamp(dot(p-a,d)/dot(d,d),0.,1.)*d);}
 vec4 coat(vec3 p,vec4 m,out float bare){
  float leg=m.x,tail=m.y,hd=m.z,cup=m.w;vec3 h=(p-${M3(H)})/${U.toFixed(4)};p.y+=${(meta.dy||0).toFixed(4)}*smoothstep(0.,.085,p.y);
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
   float f=smoothstep(1.25,.25,length((h-vec3(0.,-.12,${dog?'1.2':'.95'}))/vec3(.95,.92,.8))+.25*(w2-.5));s=max(hs*max(f,earm*.95),max(tail*smoothstep(.25,.7,tail),leg*smoothstep(.135,.045,p.y+.02*(w1-.5))));s=s*.95+.05*back;}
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
  un=max(un,smoothstep(.052,.075,p.z)*smoothstep(.225,.19,p.y)*(1.-hs)*(1.-leg)*.9*${dog?'1.':'0.'});
  float mz=smoothstep(.10,-.12,h.y+.24*(1.-smoothstep(.2,.9,X))*${dog?'smoothstep(1.35,.7,h.z)-.12*step(1.2,h.z)*0.':'0.'}+.10*(w2-.5)+max(0.,${dog?'.14-.10*h.z':'.35-.4*h.z'}))*smoothstep(-.35,.35,h.z);
  float br=smoothstep(.34,.20,distance(vec3(X,h.y,h.z*.6),vec3(${dog?'.34,.37,.42':'.37,.36,.45'})));
  un=mix(un,max(mz*${dog?'1.':'.25'},br*${dog?'.75':'.35/.5'}),hs*(1.-cup));un=max(un,leg*smoothstep(.022,.014,ax+.02*(w2-.5))*.6);un=max(un,tail*${meta.tail==='curl'?'smoothstep(.206,.192,p.y)':'0.'});
  c=mix(c,PL,clamp(un*uUnder,0.,1.));
  // white: spreads from paws, chest and muzzle up to the back, the way it does on real animals
  float n1=vn(p*vec3(19.,17.,15.)+uSeed*2.3),nn_=(n1-.5)*.55+(w2-.5)*.10+(w3-.5)*.05;
  float dB=.30+.62*smoothstep(.115,.235,p.y)+.42*smoothstep(.028,.056,ax);dB=min(dB,.20+9.*max(0.,ax-.016+.5*max(0.,.2-p.y)*.2)+6.*max(0.,.085-p.z)+3.*max(0.,p.y-.235));dB=mix(dB,1.,smoothstep(.10,.20,-p.z)*.25);
  float neck=smoothstep(.225,.26,p.y)*(1.-hs);dB+=neck*.05;
  float dL=.13+6.2*max(0.,p.y-.030);dL=mix(dL,max(dL,dB),smoothstep(.09,.125,p.y));float dT=.30+.62*smoothstep(-.36,-.21,p.z);
  float nh=(vn(h*vec3(1.3,1.1,1.)+uSeed*4.1)-.5)*.5+(w2-.5)*.07+(w3-.5)*.05;
  float lean=(vn(uSeed*9.7+.5)-.5)*.16;float dH=.20+.42*smoothstep(.10,.62,abs(h.x-lean*smoothstep(-.3,.4,h.y)))+.33*smoothstep(-.2,.75,h.y)+.12*smoothstep(.5,-.5,h.z);dH=min(dH,.15+1.5*max(0.,distance(vec3(X*.80,h.y,h.z*.75),vec3(.04,${dog?'-.42,1.02':'-.62,.70'}))-${dog?'.46':'.34'}));dH=mix(dH,1.02,earm);
  float dW=mix(mix(mix(dB+nn_*.9,dL+nn_*.55,smoothstep(.35,.65,leg)),dT+nn_*.4,smoothstep(.4,.6,tail)),dH+nh*.6,hs);
  float wh=uWh<.01?0.:smoothstep(.022,-.022,dW-uWh*1.04);wh*=1.-cup*.8;if(uWh>.99)wh=1.;
  c=mix(c,WH,clamp(wh,0.,1.));
  ${meta.ears==='flop'?'':`c=mix(c,PK*.95,cup*.8*smoothstep(.45,.7,h.y)*smoothstep(1.75,1.3,h.y));c*=1.-.62*cup*smoothstep(1.25,.6,h.y);`}
  bare=0.;vec3 NC=${M3(meta.nose)};
  ${dog?`float nd=length((h-NC-vec3(0.,.0,-.02))/vec3(.165,.120,.13));float no=smoothstep(1.10,.95,nd);c=mix(c,uNose,no);bare=no;c=mix(c,uNose*.18,.9*no*smoothstep(.045,.020,length(vec2(X-.080,(h.y-NC.y+.030)*1.3))));c=mix(c,uNose*.3,no*smoothstep(.014,.004,X)*step(h.y,NC.y+.02)*.7);`
  :`float nd=length((h-NC)/vec3(.165*clamp(1.+(h.y+.375)*7.,.30,1.12),.095,.13));c=mix(c,uSkin*1.08,.35*smoothstep(.20,.10,X)*smoothstep(-.10,-.24,h.y)*smoothstep(-.52,-.40,h.y)*step(.8,h.z)*step(-.40,h.y+.6*max(0.,X-.1)));float no=smoothstep(1.12,.92,nd);c=mix(c,uNose,no);bare=no;c=mix(c,uNose*.12,.85*no*smoothstep(.045,.020,length(vec2(X-.095,(h.y+.425)*1.5))));`}
  vec2 eo=vec2(X,h.y)-vec2(${meta.open[0].toFixed(3)},${meta.open[1].toFixed(3)});eo=mat2(${Math.cos(meta.open[4]).toFixed(4)},${(-Math.sin(meta.open[4])).toFixed(4)},${Math.sin(meta.open[4]).toFixed(4)},${Math.cos(meta.open[4]).toFixed(4)})*eo;eo.y+=.16*eo.x;eo.y*=eo.y>0.?1.26:1.;
  float ey=h.z>.25?length(eo/vec2(${meta.open[2].toFixed(3)},${meta.open[3].toFixed(3)})):9.;float er=smoothstep(1.22,1.10,ey);c=mix(c,${lin('#1a0d09')},er);bare=max(bare,er*.7);
  c=mix(c,PL,.5*uUnder*smoothstep(1.8,1.2,ey)*smoothstep(.30,.05,h.y)*(1.-er)*(1.-wh));
  ${dog?`vec3 q=vec3(X,h.y,h.z);float ml=min(min(sg(q,${M3(mo[0])},${M3(mo[1])}),sg(q,${M3(mo[1])},${M3(mo[2])})),sg(q,${M3(mo[2])},${M3(mo[3])}));ml=min(ml,sg(q,vec3(0.,-.24,${(mo[0][2]+.02).toFixed(3)}),${M3(mo[0])}));c=mix(c,${lin('#2a1512')},smoothstep(.040,.016,ml)*.85*(1.-no));`
  :`float ml=smoothstep(.022,.006,abs(h.x))*step(h.y,-.48)*step(-.66,h.y)*step(.8,h.z);ml=max(ml,smoothstep(.028,.008,abs(h.y+mix(.635,.700,smoothstep(0.,.13,X))-.035*smoothstep(.13,.32,X))*1.)*smoothstep(.27,.18,X)*step(.6,h.z));c=mix(c,${lin('#5a2c22')},ml*.75*(1.-no));`}
  return vec4(c,clamp(max(wh,un*uUnder*.7),0.,1.));}`;
 const skinMat=new THREE.MeshStandardMaterial({roughness:.75});
 skinMat.onBeforeCompile=sh=>{vert(sh,false);sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+pattern).replace('#include <color_fragment>','float bare;vec4 ct=coat(vRest,vMask,bare);diffuseColor.rgb=ct.rgb*mix(.55,1.,bare);').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.95,.38,smoothstep(.75,.95,bare));')};
 const furMat=new THREE.MeshStandardMaterial({roughness:.62,side:THREE.FrontSide,alphaToCoverage:false});
 furMat.onBeforeCompile=sh=>{vert(sh,true);sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+pattern).replace('#include <color_fragment>',`
   if(vL<.0004)discard;float bare;vec4 ct=coat(vRest,vMask,bare);if(bare>.6)discard;
   vec3 an=abs(vRN);vec2 q=an.y>an.x&&an.y>an.z?vRest.xz:(an.x>an.z?vRest.zy:vRest.xy);
   vec2 g=q*${(1/.00062).toFixed(1)};vec2 id=floor(g);float rr=h21(id),r2=h21(id+71.3);vec2 ctr=vec2(.5)+(vec2(rr,r2)-.5)*.5;float dd=length(fract(g)-ctr);
   float len=.45+.55*h21(id+13.7);len*=.72+.28*vn(vRest*420.);float hh=vH/len;if(hh>1.)discard;
   if(dd>.62*pow(1.-hh,.55)+.02)discard;
   vec3 col=ct.rgb*(.80+.42*r2);col*=mix(mix(.42,.66,ct.a),.92,pow(vH,.8));
   diffuseColor.rgb=col;`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
   normal=normalize(normal+(vec3(h21(id+3.1),h21(id+5.7),h21(id+9.2))-.5)*.25);`).replace('#include <lights_physical_pars_fragment>','#include <lights_physical_pars_fragment>\n'+KK)};
 [skinMat,furMat].forEach((m,i)=>m.customProgramCacheKey=()=>kind+i);
 const bones=meta.bones.map(b=>{const o=new THREE.Bone();o.name=b.name;return o});
 meta.bones.forEach((b,i)=>{const p=b.parent<0?[0,0,0]:meta.bones[b.parent].p;bones[i].position.set(b.p[0]-p[0],b.p[1]-p[1],b.p[2]-p[2]);if(b.parent>=0)bones[b.parent].add(bones[i])});
 const group=new THREE.Group();const skeleton=()=>new THREE.Skeleton(bones);
 const skin=new THREE.SkinnedMesh(attr(new THREE.BufferGeometry()),skinMat);skin.add(bones[0]);group.add(skin);skin.updateMatrixWorld(true);const sk=skeleton();skin.bind(sk);skin.castShadow=skin.receiveShadow=true;skin.frustumCulled=false;
 const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});dm.onBeforeCompile=sh=>vert(sh,false);dm.customProgramCacheKey=()=>kind+'d';skin.customDepthMaterial=dm;
 const N=opt.shells||14,ig=attr(new THREE.InstancedBufferGeometry());ig.instanceCount=N;ig.setAttribute('shell',new THREE.InstancedBufferAttribute(new Float32Array(N).map((_,i)=>(i+1)/N),1));
 const fur=new THREE.SkinnedMesh(ig,furMat);fur.bind(sk,skin.bindMatrix);fur.receiveShadow=true;fur.frustumCulled=false;group.add(fur);
 // hairs
 let hairM=null;if(opt.hairs!==0){const hair=hairM=new THREE.SkinnedMesh(strands(part,meta,opt.hairs||140000),hairMaterial(shared,pattern,kind));hair.bind(sk,skin.bindMatrix);hair.receiveShadow=true;hair.frustumCulled=false;group.add(hair)}
 // eyes
 const B=Object.fromEntries(bones.map(b=>[b.name,b])),head=B.head;const mkEye=()=>{const u={a:V3(),b:V3()},eyeM=new THREE.MeshPhysicalMaterial({roughness:.12,clearcoat:1,clearcoatRoughness:.03});
 eyeM.onBeforeCompile=sh=>{sh.uniforms.uIa=u.a;sh.uniforms.uIb=u.b;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vE,vEx,vEy;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=normalize(position);vEx=normalMatrix*vec3(1.,0.,0.);vEy=normalMatrix*vec3(0.,1.,0.);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vE,vEx,vEy;uniform vec3 uIa,uIb;float eyeHL=0.;'+NOISE).replace('#include <opaque_fragment>','outgoingLight+=vec3(.85,.87,.9)*eyeHL;\n#include <opaque_fragment>').replace('#include <color_fragment>',`vec3 vd=normalize(vViewPosition);vec3 Ex=normalize(vEx),Ey=normalize(vEy);vec2 par=vec2(dot(vd,Ex),dot(vd,Ey));vec2 e2=vE.xy-par*.17*(1.-dot(vE.xy,vE.xy));
   float r=length(e2),a=atan(e2.y,e2.x);float f=vn(vec3(cos(a)*26.,sin(a)*26.,r*3.)),f2=vn(vec3(cos(a)*9.,sin(a)*9.,r*9.+4.));
   vec3 ir=mix(uIa,uIa*.55,smoothstep(.45,.86,r));ir=mix(ir,uIb,smoothstep(.60,.36,r)*.6);ir*=.52+.62*f+.30*f2;
   float pr=length(e2*${dog?'vec2(.86,.86)':'vec2(1.30,.94)'});ir*=1.-.45*smoothstep(.56,.40,pr);float pu=smoothstep(.425,.395,pr);
   diffuseColor.rgb=mix(ir,vec3(.0015),pu);diffuseColor.rgb*=1.-.90*smoothstep(.74,.90,r);diffuseColor.rgb*=mix(.25,1.,smoothstep(.52,.10,vE.y))*mix(.65,1.,smoothstep(-.62,-.35,vE.y));vec3 rv=reflect(-vd,normalize(vNormal));float hl=smoothstep(.115,.085,length((normalize(rv).xy-vec2(-.42,.62))*vec2(1.,.85)))+.35*smoothstep(.09,.05,length(normalize(rv).xy-vec2(.45,-.40)));eyeHL=hl;`)};eyeM.userData.u=u;eyeM.customProgramCacheKey=()=>kind+'eye';return eyeM};
 const eyes=[],lm=new THREE.MeshStandardMaterial({color:'#8a5527',roughness:.8});for(const s of[1,-1]){const e=new THREE.Mesh(new THREE.SphereGeometry(meta.eyer*U,40,30),mkEye());e.position.set(s*meta.eye[0]*U,meta.eye[1]*U,meta.eye[2]*U);e.rotation.set(-meta.aim[1]*.8,s*meta.aim[0]*.85,0);head.add(e);eyes.push(e);
  // eyelids
  const lo0=false,cap=(a,b)=>new THREE.SphereGeometry(meta.eyer*U*1.02,36,14,0,Math.PI*2,a,b);
  const up=new THREE.Mesh(cap(0,.90),lm);up.visible=lo0;up.rotation.set(.22,0,s*.22);up.position.copy(e.position);head.add(up);
  const lo=new THREE.Mesh(cap(Math.PI-.84,.84),lm);lo.visible=lo0;lo.rotation.set(-.16,0,s*.26);lo.position.copy(e.position);head.add(lo);e.userData={up,lo}}
 // the dark wet edge of the eyelids
 const rimM=new THREE.MeshPhysicalMaterial({color:'#1c0f0a',roughness:.5});
 for(const s of[1,-1]){const c=new THREE.CatmullRomCurve3(meta.rim.map(p=>new THREE.Vector3(s*p[0]*U,p[1]*U,p[2]*U)),true),g=new THREE.TubeGeometry(c,96,.008*U,8,true);head.add(new THREE.Mesh(g,rimM))}
 // whiskers
 const wm=new THREE.MeshStandardMaterial({color:'#fffaf0',roughness:.4,emissive:'#6b655c'});let seed=4;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 if(!dog)for(const s of[1,-1])for(let i=0;i<9;i++){const r=Math.floor(i/4),a=(i%4)/3;const p0=new THREE.Vector3(s*(.24+.07*a),-.50-.075*r,1.06-.14*a),l=1.25+.55*rnd(),dy=.20-.26*r+.12*(rnd()-.5);
  const p1=p0.clone().add(new THREE.Vector3(s*.55*l,dy*.5+.05,.10-.25*a)),p2=p0.clone().add(new THREE.Vector3(s*l,dy-.18,-.05-.5*a));
  const c=new THREE.QuadraticBezierCurve3(p0,p1,p2),g=new THREE.TubeGeometry(c,20,.0062,5),P=g.attributes.position,q=new THREE.Vector3();for(let k=0;k<=20;k++){c.getPointAt(k/20,q);for(let j=0;j<=5;j++){const x=k*6+j;const f=1-.88*k/20;P.setXYZ(x,q.x+(P.getX(x)-q.x)*f,q.y+(P.getY(x)-q.y)*f,q.z+(P.getZ(x)-q.z)*f)}}
  const m=new THREE.Mesh(g,wm);m.scale.setScalar(U);head.add(m)}
 // poses: any two can be mixed, and the walk is a loop of its own
 const RD=Math.PI/180,Q=new THREE.Quaternion(),q2=new THREE.Quaternion(),E=new THREE.Euler(),Z=[0,0,0],r0=meta.bones[0].p,cur={};let hairSlot=null;
 if(hairM)hairSlot=hairM.geometry.userData.morph;
 const slot=(k,p)=>{if(cur[k]===p)return;cur[k]=p;for(const g of skins){g.setAttribute('m'+k,mor[p][0]);g.setAttribute('n'+k,mor[p][1])}hairSlot?.(k,p)};
 const get=(p,b)=>{const e=p[b]||Z;return E.set(e[0]*RD,e[1]*RD,e[2]*RD,'XYZ')},frame=(p,ph)=>p;
 slot('A','stand');slot('B','stand');
 /** a, b: a pose name or {walk:phase}; t: how far from a to b; add: extra degrees per bone; shut: eyelids 0..1 */
 const qs=(src,b,out)=>{if(typeof src==='string')return out.setFromEuler(get(meta.poses[src],b));const n=meta.walk.length,x=((src.walk%1)+1)%1*n,i=Math.floor(x)%n;out.setFromEuler(get(meta.walk[i],b));return out.slerp(q3.setFromEuler(get(meta.walk[(i+1)%n],b)),x-Math.floor(x))},q3=new THREE.Quaternion();
 const mv=src=>{if(typeof src==='string')return meta.poses[src].move||Z;const n=meta.walk.length,x=((src.walk%1)+1)%1*n,i=Math.floor(x)%n,f=x-Math.floor(x),a=meta.walk[i].move,b=meta.walk[(i+1)%n].move;return a.map((v,j)=>v+(b[j]-v)*f)};
 const mix=(a,b,t,add={},shut=0)=>{const an=typeof a==='string'?a:'stand',bn=typeof b==='string'?b:'stand';slot('A',an);slot('B',bn);shared.uA.value=1-t;shared.uB.value=t;
  for(const{name}of meta.bones){qs(a,name,Q);if(t>0)Q.slerp(qs(b,name,q2),t);const e=add[name];if(e)Q.multiply(q2.setFromEuler(E.set(e[0]*RD,e[1]*RD,e[2]*RD,'XYZ')));B[name].quaternion.copy(Q)}
  const m=mv(a),n=mv(b),ex=add.move||Z;B.root.position.set(...r0.map((v,i)=>v+m[i]*(1-t)+n[i]*t+ex[i]));
  for(const e of eyes){const{up,lo}=e.userData,k=Math.min(1,shut);up.visible=lo.visible=k>.02;up.rotation.x=-.55+k*1.27;lo.rotation.x=.25-k*.41;const sc=1+.0*k;e.scale.setScalar(sc)}};
 const pose=(name,extra={},shut=0)=>mix(name,name,0,extra,shut);pose('stand');
 /** Dress the pet: colours as hex, pattern 0-5, white 0-1. */
 const C=(u,h)=>u.value.set(h),dress=o=>{C(shared.uBase,o.base);C(shared.uMark,o.mark);C(shared.uPale,o.pale);C(shared.uWhite,o.white||'#efe9e2');C(shared.uNose,o.nose);C(shared.uSkin,o.skin||'#c79a82');shared.uPat.value.set(o.pattern,o.strength??1);shared.uWh.value=o.wh;shared.uUnder.value=o.under;const s=o.seed||0;shared.uSeed.value.set((s*7.13)%11,(s*3.71)%13,(s*5.37)%17);shared.uLen.value=o.fur??1;shared.uChub.value=o.chub??0;
  eyes.forEach((e,i)=>{const u=e.material.userData.u,c=i&&o.eye2?o.eye2:o.eye;u.a.value.set(c);u.b.value.set(o.eyeIn||c)});lm.color.set(o.wh>.8?o.white||'#efe9e2':o.pattern===3||o.pattern===4?o.mark:o.base).multiplyScalar(.8)};
 return{dress,scale:meta.scale,setPx:x=>{shared.uPx.value=x},group,pose,mix,bones:B,eyes,meta,hair:hairM,fur}}
